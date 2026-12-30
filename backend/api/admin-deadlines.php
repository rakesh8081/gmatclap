<?php
// https://www.gmatclap.com/api/admin-deadlines.php - review and publish official MBA deadlines.
// Uses the same login as admin.php. Workflow per round: draft -> verified (checked on the official
// page, evidence pasted) -> published. A school's dates show on the site only when its source has
// "Publish" switched on. Disputed rounds are hidden until checked again.
declare(strict_types=1);
require __DIR__ . '/deadlines_lib.php';

header('X-Robots-Tag: noindex, nofollow');
header('X-Frame-Options: DENY');
header('Cache-Control: no-store');
session_name('gcadmin');
session_set_cookie_params(['lifetime' => 0, 'path' => '/api/', 'secure' => (($_SERVER['HTTPS'] ?? 'off') !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https'), 'httponly' => true, 'samesite' => 'Strict']);
session_start();
$hash = setting_get('admin_password_hash');
if (empty($_SESSION['admin']) || $hash === null || !hash_equals((string)$_SESSION['admin'], substr($hash, -16))) {
    header('Location: /api/admin.php');
    exit;
}
if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(16));
$csrf = $_SESSION['csrf'];
$pdo = ddb();
$msg = '';
$err = '';
$now = date('Y-m-d H:i:s');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    if (!hash_equals($csrf, (string)($_POST['csrf'] ?? ''))) { http_response_code(400); exit('Session expired. Reload the page.'); }
    $a = (string)($_POST['action'] ?? '');
    $sid = clean($_POST['school_id'] ?? '', 80);
    if ($a === 'import') {
        [$s, $r] = import_seed();
        $msg = "Imported $s sources and $r example dates (all unpublished drafts).";
    } elseif ($a === 'toggle') {
        $on = (int)!empty($_POST['on']);
        if ($on) {
            $chk = $pdo->prepare("SELECT COUNT(*) FROM deadline_rounds WHERE school_id = ? AND status = 'published'");
            $chk->execute([$sid]);
            if (!(int)$chk->fetchColumn()) $err = 'Publish at least one verified date for this school first.';
        }
        if (!$err) {
            $pdo->prepare('UPDATE deadline_sources SET publish_enabled = ?, updated_at = ? WHERE school_id = ?')->execute([$on, $now, $sid]);
            dlog($sid, null, $on ? 'publish_on' : 'publish_off');
            $msg = $on ? 'Dates for this school now show on the site.' : 'Dates for this school are hidden from the site.';
        }
    } elseif ($a === 'reviewed') {
        $pdo->prepare('UPDATE deadline_sources SET needs_review = 0, review_note = NULL WHERE school_id = ?')->execute([$sid]);
        dlog($sid, null, 'reviewed');
        $msg = 'Marked as reviewed.';
    } elseif ($a === 'save_round') {
        $id = (int)($_POST['id'] ?? 0);
        $f = [
            'programme' => clean($_POST['programme'] ?? '', 80), 'intake' => clean($_POST['intake'] ?? '', 60),
            'applicant_group' => clean($_POST['applicant_group'] ?? '', 80), 'round' => clean($_POST['round'] ?? '', 80),
            'date' => clean($_POST['date'] ?? '', 10), 'time' => clean($_POST['time'] ?? '', 5), 'tz' => clean($_POST['tz'] ?? '', 40),
            'source_url' => clean($_POST['source_url'] ?? '', 300), 'source_text' => clean($_POST['source_text'] ?? '', 1000),
            'note' => clean($_POST['note'] ?? '', 300),
        ];
        $next = in_array($_POST['status'] ?? '', ROUND_STATUSES, true) ? $_POST['status'] : 'draft';
        if (!preg_match('/^20\d\d-\d\d-\d\d$/', $f['date']) || !checkdate((int)substr($f['date'], 5, 2), (int)substr($f['date'], 8, 2), (int)substr($f['date'], 0, 4))) $err = 'Date must be a real date.';
        elseif ($f['time'] !== '' && !preg_match('/^([01]\d|2[0-3]):[0-5]\d$/', $f['time'])) $err = 'Time must look like 17:00, or be empty.';
        elseif ($f['time'] !== '' && !in_array($f['tz'], timezone_identifiers_list(), true)) $err = 'A published time needs its time zone, e.g. America/New_York.';
        elseif ($f['round'] === '') $err = 'Name the round.';
        elseif (in_array($next, ['verified', 'published'], true) && ($f['source_text'] === '' || !str_starts_with($f['source_url'], 'https://'))) $err = 'To verify, paste the line from the official page and its https link.';
        else {
            $dup = $pdo->prepare("SELECT id FROM deadline_rounds WHERE school_id = ? AND programme = ? AND IFNULL(intake,'') = ? AND IFNULL(applicant_group,'') = ? AND round = ? AND status <> 'archived' AND id <> ?");
            $dup->execute([$sid, $f['programme'], $f['intake'], $f['applicant_group'], $f['round'], $id]);
            if ($dup->fetchColumn()) $err = 'This school already has that round for the same programme, intake and applicant group.';
        }
        if (!$err) {
            $verified = in_array($next, ['verified', 'published'], true) ? $now : null;
            if ($id) {
                $old = $pdo->prepare('SELECT * FROM deadline_rounds WHERE id = ?');
                $old->execute([$id]);
                $prev = $old->fetch();
                $pdo->prepare('UPDATE deadline_rounds SET programme=?, intake=?, applicant_group=?, round=?, date=?, time=?, tz=?, source_url=?, source_text=?, note=?, status=?, verified_at=COALESCE(?, CASE WHEN ? IN (\'draft\',\'disputed\') THEN NULL ELSE verified_at END), updated_at=? WHERE id=? AND school_id=?')
                    ->execute([$f['programme'], $f['intake'], $f['applicant_group'], $f['round'], $f['date'], $f['time'], $f['tz'], $f['source_url'], $f['source_text'], $f['note'], $next, $verified, $next, $now, $id, $sid]);
                dlog($sid, $id, 'round_' . $next, ['before' => $prev, 'after' => $f]);
            } else {
                $pdo->prepare('INSERT INTO deadline_rounds (school_id, programme, intake, applicant_group, round, date, time, tz, source_url, source_text, note, status, verified_at, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
                    ->execute([$sid, $f['programme'], $f['intake'], $f['applicant_group'], $f['round'], $f['date'], $f['time'], $f['tz'], $f['source_url'], $f['source_text'], $f['note'], $next, $verified, $now, $now]);
                dlog($sid, (int)$pdo->lastInsertId(), 'round_added_' . $next, $f);
            }
            $msg = 'Saved as ' . $next . '.';
        }
    }
}

$sources = $pdo->query('SELECT * FROM deadline_sources ORDER BY needs_review DESC, school_name')->fetchAll();
$roundsBy = [];
foreach ($pdo->query("SELECT * FROM deadline_rounds WHERE status <> 'archived' ORDER BY date") as $r) $roundsBy[$r['school_id']][] = $r;
$cands = [];
foreach ($pdo->query('SELECT school_id, snippet FROM deadline_candidates ORDER BY id') as $c) $cands[$c['school_id']][] = $c['snippet'];
$open = clean($_GET['school'] ?? '', 80);

$h = 'h';
echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>MBA deadlines | GMATclap admin</title><style>
*{box-sizing:border-box}body{margin:0;font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#f6f6f7;color:#1d1d1f}
header{background:#a41212;color:#fff;padding:12px 20px;display:flex;gap:16px;align-items:center}header h1{font-size:18px;margin:0;flex:1}header a{color:#fff}
main{max-width:1200px;margin:0 auto;padding:20px}.card{background:#fff;border-radius:10px;box-shadow:0 1px 3px rgba(0,0,0,.08);padding:16px;margin-bottom:12px}
.msg{background:#e8f5e9;padding:10px 14px;border-radius:6px;margin-bottom:12px}.err{background:#fdecea;padding:10px 14px;border-radius:6px;margin-bottom:12px}
button{font:inherit;background:#a41212;color:#fff;border:0;border-radius:6px;padding:7px 14px;cursor:pointer}button.light{background:#fff;color:#a41212;border:1px solid #a41212}
input,select,textarea{font:inherit;padding:7px 9px;border:1px solid #ccc;border-radius:6px;width:100%}label{font-size:13px;font-weight:600;display:block;margin-top:6px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.muted{color:#777;font-size:13px}.pill{font-size:12px;padding:2px 8px;border-radius:99px;background:#eee;margin-left:6px}
.p-published{background:#d4edda}.p-verified{background:#d6e9ff}.p-draft{background:#fff3cd}.p-disputed{background:#fdecea}
summary{cursor:pointer;font-weight:600}table{width:100%;border-collapse:collapse;font-size:14px}td,th{padding:6px;border-bottom:1px solid #eee;text-align:left;vertical-align:top}
.flag{color:#8a1c12;font-weight:600}
</style></head><body><header><h1>MBA deadlines</h1><a href="/api/admin.php">Enquiries</a></header><main>';
if ($msg) echo '<div class="msg">' . h($msg) . '</div>';
if ($err) echo '<div class="err">' . h($err) . '</div>';
echo '<div class="card"><b>How this works.</b> Open the school\'s official page, check the date, paste the line you saw, then save as <i>published</i>. Switch on <i>Publish</i> for the school to show its dates on the site. Dates with no time show "Check cutoff" on the day. The daily check flags schools whose official page changed; it never changes dates by itself.';
echo '<form method="post" style="margin-top:10px"><input type="hidden" name="csrf" value="' . h($csrf) . '"><input type="hidden" name="action" value="import"><button>' . ($sources ? 'Add any new official sources' : 'Import the official sources') . '</button></form>';
echo '</div>';

$blank = ['id' => 0, 'programme' => '', 'intake' => '', 'applicant_group' => '', 'round' => '', 'date' => '', 'time' => '', 'tz' => '', 'source_url' => '', 'source_text' => '', 'note' => '', 'status' => 'draft'];
$form = function (array $s, array $r) use ($csrf) {
    $r += ['programme' => $s['programme'], 'source_url' => $s['official_url']];
    if ($r['programme'] === '') $r['programme'] = $s['programme'];
    if ($r['source_url'] === '') $r['source_url'] = $s['official_url'];
    $o = '<form method="post" class="card" style="background:#fafafa"><input type="hidden" name="csrf" value="' . h($csrf) . '"><input type="hidden" name="action" value="save_round"><input type="hidden" name="school_id" value="' . h($s['school_id']) . '"><input type="hidden" name="id" value="' . (int)$r['id'] . '"><div class="grid">';
    foreach (['programme' => 'Programme', 'intake' => 'Intake', 'applicant_group' => 'Applicant group', 'round' => 'Round', 'date' => 'Date (school\'s local date)', 'time' => 'Time (24h, if published)', 'tz' => 'Time zone (if time given)'] as $k => $l) {
        $type = $k === 'date' ? 'date' : 'text';
        $o .= '<div><label>' . $l . '</label><input type="' . $type . '" name="' . $k . '" value="' . h((string)$r[$k]) . '"' . ($k === 'tz' ? ' placeholder="America/New_York"' : '') . '></div>';
    }
    $o .= '<div><label>Status</label><select name="status">';
    foreach (ROUND_STATUSES as $st) if ($st !== 'archived') $o .= '<option' . ($r['status'] === $st ? ' selected' : '') . '>' . $st . '</option>';
    $o .= '</select></div></div><label>Official link</label><input name="source_url" value="' . h((string)$r['source_url']) . '"><label>Line seen on the official page (evidence)</label><textarea name="source_text" rows="2">' . h((string)$r['source_text']) . '</textarea><label>Note</label><input name="note" value="' . h((string)$r['note']) . '"><p><button>Save</button></p></form>';
    return $o;
};

foreach ($sources as $s) {
    $rs = $roundsBy[$s['school_id']] ?? [];
    $pub = count(array_filter($rs, fn($r) => $r['status'] === 'published'));
    echo '<details class="card"' . ($open === $s['school_id'] || $s['needs_review'] ? ' open' : '') . '><summary>' . h($s['school_name']) . ' <span class="muted">' . h($s['programme']) . '</span>';
    echo $s['publish_enabled'] ? '<span class="pill p-published">on site</span>' : '<span class="pill">hidden</span>';
    echo '<span class="pill">' . count($rs) . ' rounds, ' . $pub . ' published</span>';
    if ($s['needs_review']) echo ' <span class="flag">needs review</span>';
    echo '</summary>';
    echo '<p><a href="' . h($s['official_url']) . '" target="_blank" rel="noopener">Open official page</a> · <span class="muted">Last check: ' . h($s['last_fetch_at'] ?: 'never') . ' ' . h($s['last_fetch_status'] ?: '') . '</span></p>';
    if ($s['needs_review']) echo '<p class="flag">' . h($s['review_note']) . '</p><form method="post"><input type="hidden" name="csrf" value="' . h($csrf) . '"><input type="hidden" name="action" value="reviewed"><input type="hidden" name="school_id" value="' . h($s['school_id']) . '"><button class="light">Mark reviewed</button></form>';
    echo '<form method="post" style="margin:8px 0"><input type="hidden" name="csrf" value="' . h($csrf) . '"><input type="hidden" name="action" value="toggle"><input type="hidden" name="school_id" value="' . h($s['school_id']) . '"><input type="hidden" name="on" value="' . ($s['publish_enabled'] ? '' : '1') . '"><button' . ($s['publish_enabled'] ? ' class="light"' : '') . '>' . ($s['publish_enabled'] ? 'Hide this school\'s dates' : 'Publish this school\'s dates') . '</button></form>';
    if (!empty($cands[$s['school_id']])) {
        echo '<details><summary class="muted">Lines on the official page that look like deadlines (' . count($cands[$s['school_id']]) . ')</summary><ul>';
        foreach ($cands[$s['school_id']] as $c) echo '<li>' . h($c) . '</li>';
        echo '</ul></details>';
    }
    foreach ($rs as $r) {
        echo '<p><b>' . h($r['round']) . '</b> ' . h($r['date']) . ($r['time'] ? ' ' . h($r['time']) . ' ' . h($r['tz']) : '') . ' <span class="pill p-' . h($r['status']) . '">' . h($r['status']) . '</span>' . ($r['intake'] ? ' <span class="muted">' . h($r['intake']) . '</span>' : '') . ($r['verified_at'] ? ' <span class="muted">verified ' . h($r['verified_at']) . '</span>' : '') . '</p>';
        if ($r['note']) echo '<p class="muted">' . h($r['note']) . '</p>';
        echo '<details><summary class="muted">Edit</summary>' . $form($s, $r) . '</details>';
    }
    echo '<details><summary class="muted">Add a round</summary>' . $form($s, $blank) . '</details>';
    echo '</details>';
}
echo '</main></body></html>';
