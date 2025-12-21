<?php
require_once __DIR__ . '/../index.php';
require_admin();

$data = json_input();
$id = (int)($data['id'] ?? 0);

if ($id <= 0) {
  http_response_code(400);
  json_output(['ok' => false, 'message' => 'Valid blog id required']);
  exit;
}

$stmt = $mysqli->prepare('DELETE FROM blogs WHERE id = ?');
$stmt->bind_param('i', $id);
if ($stmt->execute()) {
  json_output(['ok' => true]);
} else {
  http_response_code(500);
  json_output(['ok' => false, 'message' => 'Failed to delete blog']);
}