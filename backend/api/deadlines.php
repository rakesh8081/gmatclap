<?php
// GET /api/deadlines.php - official MBA deadlines that staff have verified and published.
// Visitors are always served saved data; nothing is fetched from schools while they wait.
declare(strict_types=1);
require __DIR__ . '/deadlines_lib.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    header('Allow: GET');
    json_out(405, ['ok' => false, 'error' => 'Use GET']);
}
try {
    $data = public_deadlines();
} catch (Throwable $e) {
    json_out(503, ['ok' => false, 'error' => 'unavailable']);
}
header('Cache-Control: public, max-age=300');
http_response_code(200);
header('Content-Type: application/json; charset=utf-8');
echo json_encode(['ok' => true] + $data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
