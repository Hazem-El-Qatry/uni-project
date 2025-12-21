<?php
require_once __DIR__ . '/../index.php';

// Public list of blogs
$res = $mysqli->query('SELECT b.id, b.title, b.body, b.slug, b.image_url, b.created_at, u.username AS author FROM blogs b JOIN users u ON u.id = b.author_id ORDER BY b.created_at DESC');
$blogs = [];
while ($row = $res->fetch_assoc()) {
  $row['id'] = (int)$row['id'];
  $blogs[] = $row;
}
json_output(['ok' => true, 'blogs' => $blogs]);