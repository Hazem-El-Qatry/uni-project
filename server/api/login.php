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

$stmt = $mysqli->prepare('SELECT id, username, password_hash, role FROM users WHERE username = ? LIMIT 1');
$stmt->bind_param('s', $username);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();
$stmt->close();

if (!$user || !password_verify($password, $user['password_hash'])) {
  http_response_code(401);
  json_output(['ok' => false, 'message' => 'Invalid credentials']);
  exit;
}

$_SESSION['user_id'] = (int)$user['id'];
$_SESSION['username'] = $user['username'];
$_SESSION['role'] = $user['role'];

json_output(['ok' => true, 'user' => ['id' => (int)$user['id'], 'username' => $user['username'], 'role' => $user['role']]]);