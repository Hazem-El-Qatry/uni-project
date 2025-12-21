<?php
require_once __DIR__ . '/../index.php';
require_admin();

$data = json_input();
$title = trim($data['title'] ?? '');
$body = trim($data['body'] ?? '');
$slug = trim($data['slug'] ?? '') ?: null;

// Handle optional image upload via multipart/form-data
$imageUrl = null;
if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
  $tmp = $_FILES['image']['tmp_name'];
  $name = $_FILES['image']['name'];
  $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
  $allowed = ['jpg','jpeg','png','gif','webp'];
  if (in_array($ext, $allowed, true)) {
    $root = dirname(__DIR__, 2); // project root
    $uploadDir = $root . '/public/uploads';
    if (!is_dir($uploadDir)) { @mkdir($uploadDir, 0777, true); }
    $target = $uploadDir . '/' . uniqid('blog_', true) . '.' . $ext;
    if (move_uploaded_file($tmp, $target)) {
      $imageUrl = '/uploads/' . basename($target);
    }
  }
}

if ($title === '' || $body === '') {
  http_response_code(400);
  json_output(['ok' => false, 'message' => 'Title and body required']);
  exit;
}

$author_id = (int)($_SESSION['user_id'] ?? 0);
if ($author_id <= 0) {
  http_response_code(401);
  json_output(['ok' => false, 'message' => 'Unauthorized']);
  exit;
}

if ($slug) {
  // ensure unique slug if provided
  $stmt = $mysqli->prepare('SELECT id FROM blogs WHERE slug = ? LIMIT 1');
  $stmt->bind_param('s', $slug);
  $stmt->execute();
  $stmt->store_result();
  if ($stmt->num_rows > 0) {
    http_response_code(409);
    json_output(['ok' => false, 'message' => 'Slug already exists']);
    exit;
  }
  $stmt->close();
}

if ($slug) {
  $stmt = $mysqli->prepare('INSERT INTO blogs (title, body, slug, author_id, image_url) VALUES (?, ?, ?, ?, ?)');
  $stmt->bind_param('sssis', $title, $body, $slug, $author_id, $imageUrl);
} else {
  $stmt = $mysqli->prepare('INSERT INTO blogs (title, body, author_id, image_url) VALUES (?, ?, ?, ?)');
  $stmt->bind_param('ssis', $title, $body, $author_id, $imageUrl);
}

if ($stmt->execute()) {
  json_output(['ok' => true, 'id' => $mysqli->insert_id]);
} else {
  http_response_code(500);
  json_output(['ok' => false, 'message' => 'Failed to create blog']);
}