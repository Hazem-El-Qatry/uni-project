<?php
require_once __DIR__ . '/../index.php';

$user = current_user();
if (!$user['id']) {
  http_response_code(401);
  json_output(['ok' => false, 'message' => 'Not authenticated']);
  exit;
}
json_output(['ok' => true, 'user' => $user]);