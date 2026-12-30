<?php
// MBA deadline records: official sources, rounds, review status and change log.
// One set of records feeds /universities, /admission and the programme pages (through /api/deadlines.php).
declare(strict_types=1);
require_once __DIR__ . '/lib.php';
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === basename(__FILE__)) { http_response_code(404); exit; }

const ROUND_STATUSES = ['draft', 'verified', 'published', 'disputed', 'archived'];

function ddb(): PDO
{
    static $ready = false;
    $pdo = db();
    if ($ready) return $pdo;
    $pdo->exec("CREATE TABLE IF NOT EXISTS deadline_sources (
        school_id TEXT PRIMARY KEY, school_name TEXT NOT NULL, programme TEXT NOT NULL,
        official_url TEXT NOT NULL, source_check TEXT, publish_enabled INTEGER NOT NULL DEFAULT 0,
        last_fetch_at TEXT, last_fetch_status TEXT, fail_count INTEGER NOT NULL DEFAULT 0,
        last_hash TEXT, needs_review INTEGER NOT NULL DEFAULT 0, review_note TEXT, updated_at TEXT
    )");
    $pdo->exec("CREATE TABLE IF NOT EXISTS deadline_rounds (
        id INTEGER PRIMARY KEY AUTOINCREMENT, school_id TEXT NOT NULL, programme TEXT NOT NULL,
        intake TEXT, applicant_group TEXT, round TEXT NOT NULL, date TEXT NOT NULL, time TEXT, tz TEXT,
        source_url TEXT, source_text TEXT, status TEXT NOT NULL DEFAULT 'draft',
        verified_at TEXT, note TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    )");
    $pdo->exec("CREATE TABLE IF NOT EXISTS deadline_candidates (
        id INTEGER PRIMARY KEY AUTOINCREMENT, school_id TEXT NOT NULL, found_at TEXT NOT NULL, snippet TEXT NOT NULL
    )");
    $pdo->exec("CREATE TABLE IF NOT EXISTS deadline_log (
        id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, school_id TEXT, round_id INTEGER, action TEXT NOT NULL, detail TEXT
    )");
    $ready = true;
    return $pdo;
}

function dlog(?string $school, ?int $round, string $action, $detail = null): void
{
    ddb()->prepare('INSERT INTO deadline_log (at, school_id, round_id, action, detail) VALUES (?, ?, ?, ?, ?)')
        ->execute([date('Y-m-d H:i:s'), $school, $round, $action, is_string($detail) || $detail === null ? $detail : json_encode($detail, JSON_UNESCAPED_UNICODE)]);
}

// Imports the official sources (54 in the 30 Dec 2026 registry) (publication off) and the brief's example dates (as drafts). Safe to run twice.
function import_seed(): array
{
    $seed = require __DIR__ . '/deadline_seed.php';
    $pdo = ddb();
    $s = $r = 0;
    foreach ($seed['sources'] as $x) {
        $st = $pdo->prepare('INSERT OR IGNORE INTO deadline_sources (school_id, school_name, programme, official_url, source_check, updated_at) VALUES (?, ?, ?, ?, ?, ?)');
        $st->execute([$x['school_id'], $x['school_name'], $x['programme'], $x['official_url'], $x['source_check'], date('Y-m-d H:i:s')]);
        $s += $st->rowCount();
        // A corrected official link replaces the old seed link, but never a link staff have edited since.
        if (!empty($x['replaces_url'])) {
            $up = $pdo->prepare('UPDATE deadline_sources SET official_url = ?, updated_at = ? WHERE school_id = ? AND official_url = ?');
            $up->execute([$x['official_url'], date('Y-m-d H:i:s'), $x['school_id'], $x['replaces_url']]);
            $s += $up->rowCount();
        }
    }
    foreach ($seed['examples'] as $x) {
        $chk = $pdo->prepare('SELECT 1 FROM deadline_rounds WHERE school_id = ? AND round = ? AND date = ?');
        $chk->execute([$x['school_id'], $x['round'], $x['date']]);
        if ($chk->fetchColumn()) continue;
        $src = $pdo->prepare('SELECT programme, official_url FROM deadline_sources WHERE school_id = ?');
        $src->execute([$x['school_id']]);
        $p = $src->fetch() ?: ['programme' => 'Full-time MBA', 'official_url' => ''];
        $now = date('Y-m-d H:i:s');
        $pdo->prepare("INSERT INTO deadline_rounds (school_id, programme, intake, applicant_group, round, date, time, tz, source_url, source_text, status, note, created_at, updated_at)
                       VALUES (?, ?, ?, '', ?, ?, ?, ?, ?, '', 'draft', 'Example date from the 28 Dec 2026 brief. Check the official page before verifying.', ?, ?)")
            ->execute([$x['school_id'], $p['programme'], $x['intake'], $x['round'], $x['date'], $x['time'], $x['tz'], $p['official_url'], $now, $now]);
        $r++;
    }
    if ($s || $r) dlog(null, null, 'import', ['sources' => $s, 'example_rounds' => $r]);
    return [$s, $r];
}

// What visitors may see: sources with publication on, and their published rounds not yet past.
function public_deadlines(): array
{
    $pdo = ddb();
    $sources = $pdo->query('SELECT school_id, school_name, programme, official_url, publish_enabled FROM deadline_sources ORDER BY school_name')->fetchAll();
    $rounds = $pdo->query("SELECT r.id, r.school_id, r.programme, r.intake, r.applicant_group, r.round, r.date, r.time, r.tz, r.source_url, r.verified_at
        FROM deadline_rounds r JOIN deadline_sources s ON s.school_id = r.school_id
        WHERE s.publish_enabled = 1 AND r.status = 'published' AND r.date >= date('now', '-2 day')
        ORDER BY r.date, r.school_id")->fetchAll();
    foreach ($sources as &$s) $s['publish_enabled'] = (bool)$s['publish_enabled'];
    return ['generated_at' => date('c'), 'sources' => $sources, 'rounds' => $rounds];
}
