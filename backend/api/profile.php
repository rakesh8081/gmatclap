<?php
// POST /api/profile.php - saves a "Free profile evaluation" request and emails a notification.
// Release 1: three-step form (background, test and goals, request) with conditional test fields,
// preferred reply channel, consent record and a request_id against double submits.
// Requests in the older shape (gmat_status, programs[]) are still accepted.
declare(strict_types=1);
require __DIR__ . '/lib.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    json_out(405, ['ok' => false, 'error' => 'Use POST']);
}

$raw = file_get_contents('php://input', false, null, 0, 40000) ?: '';
$in = json_decode($raw, true);
if (!is_array($in)) {
    $in = $_POST;
}

if (clean($in['website'] ?? '', 200) !== '') { // bot trap
    json_out(200, ['ok' => true]);
}

function pick(array $in, string $k, array $allowed): string
{
    $v = clean($in[$k] ?? '', 60);
    return in_array($v, $allowed, true) ? $v : '';
}

function pick_many(array $in, string $k, array $allowed): string
{
    $v = $in[$k] ?? [];
    if (!is_array($v)) {
        return '';
    }
    $out = [];
    foreach ($v as $item) {
        $item = clean($item, 60);
        if (in_array($item, $allowed, true) && !in_array($item, $out, true)) {
            $out[] = $item;
        }
    }
    return implode(', ', $out);
}

$rid = request_id_from($in);
if (($id = already_saved('profiles', $rid)) !== null) {
    json_out(200, ['ok' => true, 'id' => $id, 'duplicate' => true]);
}

const WORK_YEARS = ['Student', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];
const TEST_STATUS = ['Not started', 'Preparing', 'GMAT taken', 'GRE taken', 'Other test taken', 'Undecided'];
const PROGRAMME = ['mba', 'deferred-mba', 'masters', 'mim', 'finance', 'business-analytics', 'undecided'];
const HELP = ['Choosing schools', 'Profile and career story', 'GMAT or GRE preparation', 'Essay and résumé review', 'Interview preparation'];

$y = (int)date('Y');
$intakes = array_merge(array_map('strval', range($y, $y + 4)), ['Not decided']);

$legacy = !isset($in['test_status']) && isset($in['gmat_status']);

$p = [
    'name'          => clean($in['name'] ?? '', 120),
    'email'         => clean($in['email'] ?? '', 160),
    'phone'         => clean($in['phone'] ?? '', 30),
    'preferred_contact' => pick($in, 'preferred_contact', ['email', 'phone', 'whatsapp']),
    'city'          => clean($in['city'] ?? '', 80),
    'degree'        => clean($in['degree'] ?? '', 80),
    'college'       => clean($in['college'] ?? '', 160),
    'grad_year'     => clean($in['grad_year'] ?? '', 4),
    'grades'        => clean($in['grades'] ?? '', 40),
    'work_years'    => pick($in, 'work_years', WORK_YEARS),
    'role'          => clean($in['role'] ?? '', 160),
    'employer'      => clean($in['employer'] ?? '', 160),
    'industry'      => clean($in['industry'] ?? '', 80),
    'test_status'   => pick($in, 'test_status', TEST_STATUS),
    'gmat_status'   => $legacy ? pick($in, 'gmat_status', ['Not started', 'Preparing', 'Taken']) : '',
    'gmat_edition'  => pick($in, 'gmat_edition', ['Focus Edition (205-805)', 'Earlier edition (200-800)']),
    'gmat_score'    => clean($in['gmat_score'] ?? '', 3),
    'gre_score'     => clean($in['gre_score'] ?? '', 3),
    'other_test'    => clean($in['other_test'] ?? '', 80),
    'retake'        => pick($in, 'retake', ['Yes', 'No', 'Not sure']),
    'target_score'  => clean($in['target_score'] ?? '', 3),
    'test_date'     => clean($in['test_date'] ?? '', 7),
    'programme'     => pick($in, 'programme', PROGRAMME),
    'programs'      => $legacy ? pick_many($in, 'programs', ['2-year MBA', '1-year MBA', 'Executive MBA', 'Masters in Management', 'Not sure yet']) : '',
    'intake'        => in_array(clean($in['intake'] ?? '', 20), $intakes, true) ? clean($in['intake'], 20) : '',
    'countries'     => pick_many($in, 'countries', ['India', 'USA', 'UK', 'Europe', 'Canada', 'Singapore', 'Other']),
    'schools'       => clean($in['schools'] ?? '', 300),
    'school'        => clean($in['school'] ?? '', 120),
    'career_goal'   => clean($in['career_goal'] ?? '', 500),
    'services'      => pick_many($in, 'services', array_merge(HELP, ['GMAT coaching', 'Profile evaluation', 'B-school shortlisting', 'Essays / SOP'])),
    'previous_apps' => pick($in, 'previous_apps', ['No', 'Yes']),
    'next_deadline' => clean($in['next_deadline'] ?? '', 40),
    'concern'       => clean($in['concern'] ?? '', 1000),
    'notes'         => clean($in['notes'] ?? '', 3000),
];

// Keep only the test fields that belong to the chosen status, so hidden answers are never stored.
$ts = $legacy ? 'GMAT taken' : $p['test_status'];
if ($ts !== 'GMAT taken') { $p['gmat_score'] = ''; $p['gmat_edition'] = ''; }
if ($ts !== 'GRE taken') $p['gre_score'] = '';
if ($ts !== 'Other test taken') $p['other_test'] = '';
if ($legacy || !in_array($ts, ['GMAT taken', 'GRE taken', 'Other test taken'], true)) $p['retake'] = '';
$planning = $ts === 'Preparing' || $p['retake'] === 'Yes' || $legacy;
if (!$planning) { $p['target_score'] = ''; $p['test_date'] = ''; }

$errors = [];
if ($p['name'] === '') $errors[] = 'Name is required.';
if ($legacy) {
    if (!filter_var($p['email'], FILTER_VALIDATE_EMAIL)) $errors[] = 'A valid email is required.';
    if (!preg_match('/^\+?[0-9][0-9 ()\-]{6,24}$/', $p['phone'])) $errors[] = 'A valid phone number is required.';
} else {
    if ($p['degree'] === '') $errors[] = 'Tell us your degree or current qualification.';
    if ($p['work_years'] === '') $errors[] = 'Tell us your years of full-time work.';
    if ($p['test_status'] === '') $errors[] = 'Tell us where you are with the GMAT or GRE.';
    if ($p['programme'] === '') $errors[] = 'Choose a programme type, or Undecided.';
    if ($p['intake'] === '') $errors[] = 'Choose an intake, or Not decided.';
    if ($p['services'] === '') $errors[] = 'Choose at least one kind of help.';
    $errors = array_merge($errors, contact_errors($p['preferred_contact'], $p['email'], $p['phone']));
}
$maxGmat = str_starts_with($p['gmat_edition'], 'Earlier') ? 800 : 805;
if ($p['gmat_score'] !== '' && (!ctype_digit($p['gmat_score']) || (int)$p['gmat_score'] < 200 || (int)$p['gmat_score'] > $maxGmat)) {
    $errors[] = 'Check the GMAT score.';
}
if ($p['gre_score'] !== '' && (!ctype_digit($p['gre_score']) || (int)$p['gre_score'] < 260 || (int)$p['gre_score'] > 340)) {
    $errors[] = 'GRE scores run from 260 to 340.';
}
if ($p['target_score'] !== '' && (!ctype_digit($p['target_score']) || (int)$p['target_score'] < 200 || (int)$p['target_score'] > 805)) {
    $errors[] = 'Check the target score.';
}
if ($p['grad_year'] !== '' && !preg_match('/^(19|20)\d\d$/', $p['grad_year'])) $errors[] = 'Graduation year should look like 2022.';
if ($p['test_date'] !== '' && !preg_match('/^20\d\d-(0[1-9]|1[0-2])$/', $p['test_date'])) $p['test_date'] = '';
if (empty($in['consent'])) $errors[] = 'Please agree that we may contact you about this evaluation.';
if ($errors) {
    json_out(422, ['ok' => false, 'error' => implode(' ', array_unique($errors))]);
}

$ip = client_ip();
$pdo = db();
$since = date('Y-m-d H:i:s', time() - 600);
$st = $pdo->prepare("SELECT SUM(email = ? AND email <> ''), SUM(phone = ? AND phone <> ''), SUM(ip = ?) FROM profiles WHERE created_at >= ?");
$st->execute([$p['email'], $p['phone'], $ip, $since]);
[$byEmail, $byPhone, $byIp] = array_map('intval', $st->fetch(PDO::FETCH_NUM) ?: [0, 0, 0]);
if ($byEmail >= 3 || $byPhone >= 3 || $byIp >= 10) {
    json_out(429, ['ok' => false, 'error' => 'Too many submissions. Please try again later or call +91 63016 96274.']);
}

$p = array_filter($p, fn($v) => $v !== '') + ['name' => $p['name'], 'email' => $p['email'], 'phone' => $p['phone']];
$p += attribution_from($in);
$created = date('Y-m-d H:i:s');
$service = str_contains($p['services'] ?? '', 'Choosing schools') ? 'shortlist' : 'evaluation';
try {
    $st = $pdo->prepare('INSERT INTO profiles (created_at, name, email, phone, city, data, ip, user_agent,
                         request_id, programme, service, queue, preferred_contact, consent_version)
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    $st->execute([
        $created, $p['name'], $p['email'], $p['phone'], $p['city'] ?? '',
        json_encode($p, JSON_UNESCAPED_UNICODE), $ip, clean($_SERVER['HTTP_USER_AGENT'] ?? '', 300),
        $rid, $p['programme'] ?? null, $service, 'admissions', $p['preferred_contact'] ?? null, $legacy ? null : CONSENT_VERSION,
    ]);
} catch (PDOException $ex) {
    if (($id = already_saved('profiles', $rid)) !== null) json_out(200, ['ok' => true, 'id' => $id, 'duplicate' => true]);
    json_out(500, ['ok' => false, 'error' => 'save failed']);
}
$id = (int)$pdo->lastInsertId();

mark_notified('profiles', $id, notify_new_profile($p, $created));
retry_failed_notifications(2);

json_out(200, ['ok' => true, 'id' => $id, 'programme' => $p['programme'] ?? '']);
