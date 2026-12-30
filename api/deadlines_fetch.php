<?php
// Scheduled check of the official MBA deadline pages. Run from cron only (never from the web), e.g.
//   0 */6 * * *  /usr/bin/php /home/<user>/domains/gmatclap.com/public_html/api/deadlines_fetch.php
// Every source is checked once a day; a school whose next published date is within 7 days is checked
// every 6 hours. The job never publishes or changes a date by itself. It:
//  - saves a fingerprint of each official page and flags the school for review when the page changes,
//  - saves lines that look like deadlines as suggestions for staff,
//  - archives rounds whose date has passed,
//  - emails the site owner about changed pages and repeated failures.
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
require __DIR__ . '/deadlines_lib.php';

const UA = 'GMATclapDeadlineCheck/1.0 (+https://www.gmatclap.com/universities)';

function http_get(string $url): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => true, CURLOPT_MAXREDIRS => 4,
        CURLOPT_TIMEOUT => 25, CURLOPT_USERAGENT => UA, CURLOPT_PROTOCOLS => CURLPROTO_HTTPS, CURLOPT_REDIR_PROTOCOLS => CURLPROTO_HTTPS]);
    $body = curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    return [$code, is_string($body) ? $body : ''];
}

// Respect the school's robots.txt rules for all user agents.
function allowed_by_robots(string $url): bool
{
    static $cache = [];
    $p = parse_url($url);
    $host = $p['host'] ?? '';
    if (!isset($cache[$host])) {
        [$code, $txt] = http_get('https://' . $host . '/robots.txt');
        $rules = [];
        if ($code === 200) {
            $applies = false;
            foreach (preg_split('/\r?\n/', $txt) as $line) {
                $line = trim(preg_replace('/#.*/', '', $line));
                if (preg_match('/^user-agent:\s*(.+)$/i', $line, $m)) $applies = trim($m[1]) === '*';
                elseif ($applies && preg_match('/^disallow:\s*(\S+)/i', $line, $m)) $rules[] = $m[1];
            }
        }
        $cache[$host] = $rules;
    }
    $path = ($p['path'] ?? '/');
    foreach ($cache[$host] as $rule) {
        if ($rule !== '' && str_starts_with($path, rtrim($rule, '*'))) return false;
    }
    return true;
}

function page_text(string $html): string
{
    $html = preg_replace('#<(script|style|noscript|svg)[^>]*>.*?</\1>#si', ' ', $html);
    $html = preg_replace('#<(br|/p|/li|/tr|/h\d|/div)[^>]*>#i', "\n", $html);
    $t = html_entity_decode(strip_tags($html), ENT_QUOTES | ENT_HTML5, 'UTF-8');
    $t = preg_replace('/[ \t\xA0]+/u', ' ', $t);
    return trim(preg_replace('/\n\s*\n+/', "\n", $t));
}

// Lines that mention a round or deadline together with a date. Suggestions only.
function candidate_lines(string $text): array
{
    $month = '(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?';
    $out = [];
    foreach (explode("\n", $text) as $line) {
        $line = trim($line);
        if (mb_strlen($line) > 220 || mb_strlen($line) < 6) continue;
        if (preg_match("/($month\s+\d{1,2},?\s+20\d\d|\d{1,2}\s+$month\s+20\d\d|20\d\d-\d\d-\d\d)/i", $line)
            && preg_match('/(round|deadline|stage|application|submit|intake|R\d)/i', $line)
            && !preg_match('/(decision|interview|deposit|scholarship|event|webinar|notification)/i', $line)) {
            $out[] = $line;
        }
    }
    return array_slice(array_values(array_unique($out)), 0, 30);
}

$pdo = ddb();
$now = time();
$alerts = [];

// Archive rounds whose cutoff has passed (kept for the record, hidden from visitors).
$old = $pdo->query("SELECT id, school_id FROM deadline_rounds WHERE status IN ('published','verified','draft') AND date < date('now', '-1 day')")->fetchAll();
foreach ($old as $o) {
    $pdo->prepare("UPDATE deadline_rounds SET status = 'archived', updated_at = ? WHERE id = ?")->execute([date('Y-m-d H:i:s'), $o['id']]);
    dlog($o['school_id'], (int)$o['id'], 'expired');
}

foreach ($pdo->query('SELECT * FROM deadline_sources ORDER BY school_id')->fetchAll() as $s) {
    $soon = $pdo->prepare("SELECT 1 FROM deadline_rounds WHERE school_id = ? AND status = 'published' AND date BETWEEN date('now') AND date('now', '+7 day')");
    $soon->execute([$s['school_id']]);
    $interval = $soon->fetchColumn() ? 6 * 3600 : 24 * 3600;
    if ($s['last_fetch_at'] && $now - strtotime($s['last_fetch_at']) < $interval - 600) continue;

    $url = $s['official_url'];
    $status = 'ok';
    if (!allowed_by_robots($url)) {
        $status = 'blocked by robots.txt: check by hand';
    } else {
        [$code, $html] = http_get($url);
        if ($code === 200 && $html !== '') {
            $text = page_text($html);
            $hash = hash('sha256', $text);
            if ($s['last_hash'] && $s['last_hash'] !== $hash) {
                $pdo->prepare('UPDATE deadline_sources SET needs_review = 1, review_note = ? WHERE school_id = ?')
                    ->execute(['Official page changed on ' . date('d M Y H:i') . ' IST. Check the dates.', $s['school_id']]);
                dlog($s['school_id'], null, 'page_changed', ['old' => substr($s['last_hash'], 0, 12), 'new' => substr($hash, 0, 12)]);
                $alerts[] = $s['school_name'] . ': official page changed';
            }
            $pdo->prepare('DELETE FROM deadline_candidates WHERE school_id = ?')->execute([$s['school_id']]);
            foreach (candidate_lines($text) as $line) {
                $pdo->prepare('INSERT INTO deadline_candidates (school_id, found_at, snippet) VALUES (?, ?, ?)')->execute([$s['school_id'], date('Y-m-d H:i:s'), $line]);
            }
            $pdo->prepare('UPDATE deadline_sources SET last_hash = ?, fail_count = 0 WHERE school_id = ?')->execute([$hash, $s['school_id']]);
            if (candidate_lines($text) === []) $status = 'no dates found on page: layout may have changed';
        } else {
            $status = 'fetch failed (HTTP ' . $code . ')';
            $pdo->prepare('UPDATE deadline_sources SET fail_count = fail_count + 1 WHERE school_id = ?')->execute([$s['school_id']]);
            if ((int)$s['fail_count'] + 1 === 2) $alerts[] = $s['school_name'] . ': official page could not be read twice in a row';
        }
    }
    $pdo->prepare('UPDATE deadline_sources SET last_fetch_at = ?, last_fetch_status = ? WHERE school_id = ?')
        ->execute([date('Y-m-d H:i:s'), $status, $s['school_id']]);
    sleep(2); // be gentle with school servers
}

if ($alerts) {
    send_mail('MBA deadline sources need a look (' . count($alerts) . ')', array_merge(
        ['The daily check of official MBA deadline pages found:', ''], $alerts,
        ['', 'Review: https://www.gmatclap.com/api/admin-deadlines.php', 'Dates on the site stay as they are until someone verifies them.']
    ));
}
echo 'Checked. Alerts: ' . count($alerts) . PHP_EOL;
