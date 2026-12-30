<?php
// POST /api/enquiry.php  - saves an enquiry from the website forms and emails a notification.
// Accepts JSON (what the Angular forms send) or a normal form post.
//
// Release 1: the /enquiry form sends service (admissions, essay, interview, demo, general),
// the selections made on the page (package, programme, course, school, deadline), the preferred
// reply channel, consent and a request_id. The Contact Us form still sends the older shape
// (name, email, phone, city, queries) and keeps working.
declare(strict_types=1);
require __DIR__ . '/lib.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'GET' && isset($_GET['health'])) {
    try {
        db()->query('SELECT 1');
        json_out(200, ['ok' => true]);
    } catch (Throwable $e) {
        json_out(500, ['ok' => false, 'error' => 'storage unavailable']);
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    json_out(405, ['ok' => false, 'error' => 'Use POST']);
}

$raw = file_get_contents('php://input', false, null, 0, 20000) ?: '';
$in = json_decode($raw, true);
if (!is_array($in)) {
    $in = $_POST;
}

// Hidden "website" field: real visitors leave it empty, simple spam bots fill it in.
if (clean($in['website'] ?? '', 200) !== '') {
    json_out(200, ['ok' => true]);
}

const SERVICES   = ['admissions', 'essay', 'interview', 'demo', 'general'];
const PROGRAMMES = ['mba', 'isb-pgp', 'isb-pgp-yl', 'iim-one-year', 'deferred-mba', 'masters', 'mim', 'finance', 'business-analytics', 'undecided'];
const PACKAGES   = ['1', '3', '5', '7'];
const COURSES    = ['live', 'tutoring', 'testplus'];

function only(array $in, string $k, array $allowed): string
{
    $v = clean($in[$k] ?? '', 40);
    return in_array($v, $allowed, true) ? $v : '';
}

$rid = request_id_from($in);
if (($id = already_saved('enquiries', $rid)) !== null) {
    // Same request sent again (double-click or retry after a timeout): report the saved one.
    json_out(200, ['ok' => true, 'id' => $id, 'duplicate' => true]);
}

$e = [
    'name'    => clean($in['name'] ?? '', 120),
    'email'   => clean($in['email'] ?? '', 160),
    'phone'   => clean($in['phone'] ?? '', 30),
    'city'    => clean($in['city'] ?? '', 80),
    'queries' => clean($in['queries'] ?? ($in['message'] ?? ''), 3000),
];

$isNew = isset($in['service']) || isset($in['preferred_contact']);
$errors = [];
if ($e['name'] === '') {
    $errors[] = 'Name is required.';
}
if ($isNew) {
    $e['service'] = only($in, 'service', SERVICES);
    $e['preferred_contact'] = only($in, 'preferred_contact', ['email', 'phone', 'whatsapp']);
    $consulting = in_array($e['service'], ['admissions', 'essay', 'interview'], true);
    $sel = array_filter([
        'package'   => $e['service'] === 'admissions' ? only($in, 'package', PACKAGES) : '',
        'programme' => $consulting ? only($in, 'programme', PROGRAMMES) : '',
        'course'    => $e['service'] === 'demo' ? only($in, 'course', COURSES) : '',
        'school'    => $consulting ? clean($in['school'] ?? '', 120) : '',
        'deadline'  => in_array($e['service'], ['essay', 'interview'], true) ? clean($in['deadline'] ?? '', 40) : '',
    ], fn($v) => $v !== '');
    if ($e['service'] === '') $errors[] = 'Choose what you need help with.';
    $errors = array_merge($errors, contact_errors($e['preferred_contact'], $e['email'], $e['phone']));
    if (empty($in['consent'])) $errors[] = 'Please agree that we may reply to you.';
} else {
    // Older forms (Contact Us): email and phone both required, as before.
    $sel = [];
    $e['service'] = 'general';
    $e['preferred_contact'] = '';
    if (!filter_var($e['email'], FILTER_VALIDATE_EMAIL)) $errors[] = 'A valid email is required.';
    if (!preg_match('/^\+?[0-9][0-9 ()\-]{6,24}$/', $e['phone'])) $errors[] = 'A valid phone number is required.';
}
if ($errors) {
    json_out(422, ['ok' => false, 'error' => implode(' ', array_unique($errors))]);
}

$ip = client_ip();
$pdo = db();

// Flood protection: at most 3 per email or phone and 10 per address in 10 minutes.
$since = date('Y-m-d H:i:s', time() - 600);
$st = $pdo->prepare("SELECT SUM(email = ? AND email <> ''), SUM(phone = ? AND phone <> ''), SUM(ip = ?) FROM enquiries WHERE created_at >= ?");
$st->execute([$e['email'], $e['phone'], $ip, $since]);
[$byEmail, $byPhone, $byIp] = array_map('intval', $st->fetch(PDO::FETCH_NUM) ?: [0, 0, 0]);
if ($byEmail >= 3 || $byPhone >= 3 || $byIp >= 10) {
    json_out(429, ['ok' => false, 'error' => 'Too many enquiries. Please try again later or call +91 63016 96274.']);
}

$ref = (string)($_SERVER['HTTP_REFERER'] ?? '');
$e['source'] = clean(parse_url($ref, PHP_URL_PATH) ?: ($in['source'] ?? ''), 200);
$e['created_at'] = date('Y-m-d H:i:s');
$e['form'] = clean($in['form'] ?? 'enquiry', 30);
$e['queue'] = queue_for($e['service']);
$e['selections'] = $sel;

$e += attribution_from($in);

try {
    $st = $pdo->prepare('INSERT INTO enquiries (created_at, name, email, phone, city, queries, source, ip, user_agent,
                         utm_source, utm_medium, utm_campaign, landing_page, referrer,
                         request_id, form, service, queue, selections, preferred_contact, consent_version)
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    $st->execute([
        $e['created_at'], $e['name'], $e['email'], $e['phone'], $e['city'], $e['queries'], $e['source'],
        $ip, clean($_SERVER['HTTP_USER_AGENT'] ?? '', 300),
        $e['utm_source'], $e['utm_medium'], $e['utm_campaign'], $e['landing_page'], $e['referrer'],
        $rid, $e['form'], $e['service'], $e['queue'], $sel ? json_encode($sel, JSON_UNESCAPED_UNICODE) : null,
        $e['preferred_contact'], $isNew ? CONSENT_VERSION : null,
    ]);
} catch (PDOException $ex) {
    // Two copies of the same request arrived at once: the unique request_id kept only one.
    if (($id = already_saved('enquiries', $rid)) !== null) json_out(200, ['ok' => true, 'id' => $id, 'duplicate' => true]);
    json_out(500, ['ok' => false, 'error' => 'save failed']);
}
$id = (int)$pdo->lastInsertId();

// The record is saved, so the visitor gets success even if the email fails; a failed email is retried.
mark_notified('enquiries', $id, notify_new_enquiry($e));
retry_failed_notifications(2);

json_out(200, ['ok' => true, 'id' => $id, 'queue' => $e['queue']]);
