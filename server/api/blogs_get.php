<?php
require_once __DIR__ . '/../index.php';

$slug = trim($_GET['slug'] ?? '');
$id = (int)($_GET['id'] ?? 0);

if ($slug !== '') {
  $stmt = $mysqli->prepare('SELECT b.id, b.title, b.body, b.slug, b.image_url, b.created_at, u.username AS author FROM blogs b JOIN users u ON u.id = b.author_id WHERE b.slug = ? LIMIT 1');
  $stmt->bind_param('s', $slug);
} elseif ($id > 0) {
  $stmt = $mysqli->prepare('SELECT b.id, b.title, b.body, b.slug, b.image_url, b.created_at, u.username AS author FROM blogs b JOIN users u ON u.id = b.author_id WHERE b.id = ? LIMIT 1');
  $stmt->bind_param('i', $id);
} else {
  http_response_code(400);
  json_output(['ok' => false, 'message' => 'Provide slug or id']);
  exit;
}

$stmt->execute();
$result = $stmt->get_result();
$blog = $result->fetch_assoc();
$stmt->close();

if (!$blog) {
  http_response_code(404);
  json_output(['ok' => false, 'message' => 'Blog not found']);
  exit;
}

$blog['id'] = (int)$blog['id'];
json_output(['ok' => true, 'blog' => $blog]);