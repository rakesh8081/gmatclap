<?php
// Shared helpers for the gmatclap.com API. Not meant to be opened directly.
declare(strict_types=1);

date_default_timezone_set('Asia/Kolkata');

// Staging sets GC_NOTIFY_EMAIL (SetEnv in .htaccess) to a test inbox, so test requests never reach GMATclap.
define('NOTIFY_EMAIL', (getenv('GC_NOTIFY_EMAIL') ?: ($_SERVER['GC_NOTIFY_EMAIL'] ?? ($_SERVER['REDIRECT_GC_NOTIFY_EMAIL'] ?? ''))) ?: 'gmatclap@gmail.com');
const MAIL_FROM    = 'website@gmatclap.com';
const SITE_NAME    = 'GMATclap';

// Data lives one level above public_html, so it can never be downloaded from the web.
// public_html/api/lib.php -> /home/<user>/domains/gmatclap.com/gmatclap-data
function data_dir(): string
{
    // Staging can point this elsewhere with SetEnv GC_DATA_DIR (an absolute path outside the web root).
    $env = getenv('GC_DATA_DIR') ?: ($_SERVER['GC_DATA_DIR'] ?? ($_SERVER['REDIRECT_GC_DATA_DIR'] ?? ''));
    $dir = $env !== '' ? $env : dirname(__DIR__, 2) . '/gmatclap-data';
    if (!is_dir($dir)) {
        mkdir($dir, 0700, true);
    }
    // Belt and braces: if the folder ever ends up inside a web root, refuse to serve it.
    if (!is_file($dir . '/.htaccess')) {
        @file_put_contents($dir . '/.htaccess', "Require all denied\n");
    }
    return $dir;
}

// Lead source fields sent by the site's forms (UTM tags, first page of the visit, referring site).
const ATTRIBUTION_FIELDS = [
    'utm_source'   => 'UTM source',
    'utm_medium'   => 'UTM medium',
    'utm_campaign' => 'UTM campaign',
    'landing_page' => 'Landing page',
    'referrer'     => 'Referrer',
];

function attribution_from(array $in): array
{
    $a = [];
    foreach (ATTRIBUTION_FIELDS as $k => $_) $a[$k] = clean($in[$k] ?? '', 200);
    return $a;
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }
    $pdo = new PDO('sqlite:' . data_dir() . '/site.sqlite');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $pdo->exec('PRAGMA busy_timeout = 5000');
    $pdo->exec("CREATE TABLE IF NOT EXISTS enquiries (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        created_at  TEXT NOT NULL,
        name        TEXT NOT NULL,
        email       TEXT NOT NULL,
        phone       TEXT NOT NULL,
        city        TEXT,
        queries     TEXT,
        source      TEXT,
        ip          TEXT,
        user_agent  TEXT,
        status      TEXT NOT NULL DEFAULT 'new'
    )");
    $pdo->exec("CREATE TABLE IF NOT EXISTS profiles (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        created_at  TEXT NOT NULL,
        name        TEXT NOT NULL,
        email       TEXT NOT NULL,
        phone       TEXT NOT NULL,
        city        TEXT,
        data        TEXT NOT NULL,
        ip          TEXT,
        user_agent  TEXT,
        status      TEXT NOT NULL DEFAULT 'new'
    )");
    // Where the visitor came from (added Dec 2026). Older databases get the columns added here.
    $have = array_column($pdo->query('PRAGMA table_info(enquiries)')->fetchAll(), 'name');
    foreach (ATTRIBUTION_FIELDS as $col => $_) {
        if (!in_array($col, $have, true)) $pdo->exec("ALTER TABLE enquiries ADD COLUMN $col TEXT");
    }
    // Release 1 (Jan 2027): request IDs against double submits, service routing, consent record,
    // notification status. Older databases get the columns added here; old rows keep NULLs.
    $extra = [
        'enquiries' => ['request_id', 'form', 'service', 'queue', 'selections', 'preferred_contact', 'consent_version', 'notified'],
        'profiles'  => ['request_id', 'programme', 'service', 'queue', 'preferred_contact', 'consent_version', 'notified'],
    ];
    foreach ($extra as $table => $cols) {
        $have = array_column($pdo->query("PRAGMA table_info($table)")->fetchAll(), 'name');
        foreach ($cols as $col) {
            if (!in_array($col, $have, true)) $pdo->exec("ALTER TABLE $table ADD COLUMN $col TEXT");
        }
        $pdo->exec("CREATE UNIQUE INDEX IF NOT EXISTS {$table}_request_id ON $table(request_id) WHERE request_id IS NOT NULL");
    }
    $pdo->exec("CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT)");
    $pdo->exec("CREATE TABLE IF NOT EXISTS login_attempts (ip TEXT, at INTEGER)");
    return $pdo;
}

function setting_get(string $k): ?string
{
    $st = db()->prepare('SELECT v FROM settings WHERE k = ?');
    $st->execute([$k]);
    $v = $st->fetchColumn();
    return $v === false ? null : (string)$v;
}

function setting_set(string $k, string $v): void
{
    $st = db()->prepare('INSERT INTO settings (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v');
    $st->execute([$k, $v]);
}

function client_ip(): string
{
    // Behind Hostinger's CDN the visitor's address is the first one in X-Forwarded-For.
    $xff = trim(explode(',', (string)($_SERVER['HTTP_X_FORWARDED_FOR'] ?? ''))[0]);
    $ip = filter_var($xff, FILTER_VALIDATE_IP) ? $xff : (string)($_SERVER['REMOTE_ADDR'] ?? '');
    return substr($ip, 0, 45);
}

function clean(mixed $v, int $max): string
{
    $s = is_scalar($v) ? (string)$v : '';
    $s = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '');
    return mb_substr($s, 0, $max);
}

function h(?string $s): string
{
    return htmlspecialchars((string)$s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function json_out(int $code, array $body): never
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

const SERVICE_LABELS = [
    'admissions' => 'Admissions consulting', 'essay' => 'Essay review', 'interview' => 'Interview preparation',
    'demo' => 'GMAT demo class', 'general' => 'General enquiry',
];

function notify_new_enquiry(array $e): bool
{
    $queue = strtoupper($e['queue'] ?? 'general');
    $subject = '[' . $queue . '] New enquiry from ' . $e['name'] . ' (' . SITE_NAME . ' website)';
    $sel = '';
    foreach (($e['selections'] ?? []) as $k => $v) $sel .= ($sel ? ', ' : '') . $k . ': ' . $v;
    $lines = [
        'A new enquiry was submitted on gmatclap.com.',
        '',
        'Service: ' . (SERVICE_LABELS[$e['service'] ?? ''] ?? 'General enquiry') . ($sel !== '' ? ' (' . $sel . ')' : ''),
        'Name:    ' . $e['name'],
        'Email:   ' . $e['email'],
        'Phone:   ' . $e['phone'],
        'Reply by: ' . (($e['preferred_contact'] ?? '') !== '' ? $e['preferred_contact'] : 'email or phone'),
        'City:    ' . $e['city'],
        'Page:    ' . $e['source'],
        'Source:  ' . trim(($e['utm_source'] ?? '') . ' / ' . ($e['utm_medium'] ?? '') . ' / ' . ($e['utm_campaign'] ?? ''), ' /'),
        'Landed:  ' . ($e['landing_page'] ?? '') . (($e['referrer'] ?? '') !== '' ? ' (from ' . $e['referrer'] . ')' : ''),
        'Time:    ' . $e['created_at'] . ' IST',
        '',
        'Message:',
        $e['queries'] !== '' ? $e['queries'] : '(none)',
        '',
        'All enquiries: https://www.gmatclap.com/api/admin.php',
    ];
    return send_mail($subject, $lines, $e['email']);
}

// Labels for the profile-evaluation fields, in display order (used by email and admin).
const PROFILE_FIELDS = [
    'name' => 'Name', 'email' => 'Email', 'phone' => 'Phone', 'preferred_contact' => 'Reply by', 'city' => 'City',
    'degree' => 'Degree / qualification', 'college' => 'College', 'grad_year' => 'Graduation year', 'grades' => 'Grades (with scale)',
    'work_years' => 'Work experience (years)', 'role' => 'Current role', 'employer' => 'Employer', 'industry' => 'Industry',
    'test_status' => 'Test status', 'gmat_status' => 'GMAT status (old form)', 'gmat_edition' => 'GMAT edition', 'gmat_score' => 'GMAT score', 'gre_score' => 'GRE score', 'other_test' => 'Other test',
    'retake' => 'Planning another attempt', 'target_score' => 'Target score', 'test_date' => 'Planned test month',
    'programme' => 'Programme', 'programs' => 'Programmes (old form)', 'intake' => 'Intended intake', 'countries' => 'Destinations',
    'schools' => 'Target schools', 'school' => 'School chosen on site', 'career_goal' => 'Career goal',
    'services' => 'Help needed', 'previous_apps' => 'Applied before', 'next_deadline' => 'Next deadline', 'concern' => 'Main concern', 'notes' => 'Notes',
];

function notify_new_profile(array $p, string $created): bool
{
    $subject = '[ADMISSIONS] New profile evaluation request from ' . $p['name'] . ' (' . SITE_NAME . ' website)';
    $lines = ['A visitor asked for a free profile evaluation on gmatclap.com.', ''];
    foreach (PROFILE_FIELDS as $k => $label) {
        if (($p[$k] ?? '') !== '') {
            $lines[] = str_pad($label . ':', 26) . $p[$k];
        }
    }
    $lines[] = '';
    $lines[] = 'Submitted: ' . $created . ' IST';
    $lines[] = 'All requests: https://www.gmatclap.com/api/admin.php?view=profiles';
    return send_mail($subject, $lines, $p['email']);
}

// Re-sends notification emails that failed earlier (oldest first, a few at a time).
function retry_failed_notifications(int $max = 5): int
{
    $sent = 0;
    foreach (['enquiries', 'profiles'] as $table) {
        $rows = db()->query("SELECT * FROM $table WHERE notified = 'failed' ORDER BY id LIMIT " . (int)$max)->fetchAll();
        foreach ($rows as $r) {
            if ($table === 'enquiries') {
                $r['selections'] = json_decode((string)($r['selections'] ?? ''), true) ?: [];
                $ok = notify_new_enquiry($r);
            } else {
                $p = json_decode((string)$r['data'], true) ?: [];
                $ok = notify_new_profile($p + ['name' => $r['name'], 'email' => $r['email']], (string)$r['created_at']);
            }
            mark_notified($table, (int)$r['id'], $ok);
            if ($ok) $sent++;
        }
    }
    return $sent;
}

// ---------- Release 1 helpers ----------

const CONSENT_VERSION = '2027-01-v1'; // change when the consent sentence on the forms changes

// A request ID made by the browser when the visitor first presses Submit. Retries and double-clicks
// send the same ID, so they never create a second record.
function request_id_from(array $in): ?string
{
    $id = clean($in['request_id'] ?? '', 64);
    return preg_match('/^[A-Za-z0-9-]{16,64}$/', $id) ? $id : null;
}

// Returns the existing row id when this request was already saved.
function already_saved(string $table, ?string $rid): ?int
{
    if ($rid === null) return null;
    $st = db()->prepare("SELECT id FROM $table WHERE request_id = ?");
    $st->execute([$rid]);
    $id = $st->fetchColumn();
    return $id === false ? null : (int)$id;
}

// Contact rules shared by the enquiry and evaluation forms: phone for calls or WhatsApp,
// email for email replies. Phone numbers may start with + and a country code.
function contact_errors(string $pref, string $email, string $phone): array
{
    $e = [];
    if (!in_array($pref, ['email', 'phone', 'whatsapp'], true)) $e[] = 'Choose how we should reply.';
    if ($pref === 'email' && !filter_var($email, FILTER_VALIDATE_EMAIL)) $e[] = 'A valid email is required for email replies.';
    if (in_array($pref, ['phone', 'whatsapp'], true) && !preg_match('/^\+?[0-9][0-9 ()\-]{6,24}$/', $phone)) $e[] = 'A valid phone number is required for calls or WhatsApp.';
    if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) $e[] = 'The email address does not look right.';
    if ($phone !== '' && !preg_match('/^\+?[0-9][0-9 ()\-]{6,24}$/', $phone)) $e[] = 'The phone number does not look right.';
    return $e;
}

// Who handles a request: GMAT classes or admissions consulting.
function queue_for(string $service): string
{
    return in_array($service, ['demo', 'gmat'], true) ? 'gmat' : ($service === 'general' || $service === '' ? 'general' : 'admissions');
}

// Notification emails are sent after the record is saved. A failed email is marked and retried
// later (next request, or "Retry emails" in admin) without creating another record.
function mark_notified(string $table, int $id, bool $ok): void
{
    db()->prepare("UPDATE $table SET notified = ? WHERE id = ?")->execute([$ok ? 'yes' : 'failed', $id]);
}

function send_mail(string $subject, array $lines, string $replyTo = ''): bool
{
    if (NOTIFY_EMAIL === 'none') return true; // staging: never email
    $headers = ['From: ' . SITE_NAME . ' Website <' . MAIL_FROM . '>', 'Content-Type: text/plain; charset=UTF-8'];
    if (filter_var($replyTo, FILTER_VALIDATE_EMAIL)) $headers[] = 'Reply-To: ' . $replyTo;
    return @mail(NOTIFY_EMAIL, '=?UTF-8?B?' . base64_encode($subject) . '?=', implode("\r\n", $lines), implode("\r\n", $headers));
}
