<?php
session_start();
$DB_HOST = getenv('DB_HOST') ?: 'localhost';
$DB_NAME = getenv('DB_NAME') ?: 'npoinfo';
$DB_USER = getenv('DB_USER') ?: 'root';
$DB_PASS = getenv('DB_PASS') ?: '';

$mysqli = new mysqli($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);
if ($mysqli->connect_error) {
  http_response_code(500);
  header('Content-Type: application/json');
  echo json_encode(['ok' => false, 'error' => 'Database connection failed']);
  exit;
}

function json_input() {
  $raw = file_get_contents('php://input');
  $data = json_decode($raw, true);
  if (!$data) {
    $data = $_POST; // fallback for form-encoded
  }
  return $data ?? [];
}

function json_output($payload) {
  header('Content-Type: application/json');
  echo json_encode($payload);
}

function current_user() {
  return [
    'id' => $_SESSION['user_id'] ?? null,
    'username' => $_SESSION['username'] ?? null,
    'role' => $_SESSION['role'] ?? null,
  ];
}

function require_admin() {
  $role = $_SESSION['role'] ?? null;
  if ($role !== 'admin') {
    http_response_code(401);
    json_output(['ok' => false, 'message' => 'Unauthorized']);
    exit;
  }
}

