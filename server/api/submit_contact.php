<?php
require_once __DIR__ . '/../index.php';

$data = json_input();
$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$phone = trim($data['phone'] ?? '');
$message = trim($data['message'] ?? '');

if ($name === '' || $email === '' || $message === '') {
  http_response_code(400);
  json_output(['ok' => false, 'message' => 'Missing required fields']);
  exit;
}

$stmt = $mysqli->prepare('INSERT INTO leads (name, email, phone, message) VALUES (?, ?, ?, ?)');
$stmt->bind_param('ssss', $name, $email, $phone, $message);
if ($stmt->execute()) {
  json_output(['ok' => true, 'message' => 'Thanks! We will be in touch.']);
} else {
  http_response_code(500);
  json_output(['ok' => false, 'message' => 'Could not save your request']);
}
