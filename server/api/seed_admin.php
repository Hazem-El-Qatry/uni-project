<?php
require_once __DIR__ . '/../index.php';

$data = json_input();
$username = trim($data['username'] ?? '');
$password = trim($data['password'] ?? '');

if ($username === '' || $password === '') {
  http_response_code(400);
  json_output(['ok' => false, 'message' => 'Username and password required']);
  exit;
}

// Check if user exists
$stmt = $mysqli->prepare('SELECT id FROM users WHERE username = ? LIMIT 1');
$stmt->bind_param('s', $username);
$stmt->execute();
$stmt->store_result();
if ($stmt->num_rows > 0) {
  json_output(['ok' => false, 'message' => 'User already exists']);
  exit;
}
$stmt->close();

$hash = password_hash($password, PASSWORD_DEFAULT);
$stmt = $mysqli->prepare('INSERT INTO users (username, password_hash, role) VALUES (?, ?, "admin")');
$stmt->bind_param('ss', $username, $hash);
if ($stmt->execute()) {
  json_output(['ok' => true, 'message' => 'Admin user created']);
} else {
  http_response_code(500);
  json_output(['ok' => false, 'message' => 'Failed to create admin']);
}