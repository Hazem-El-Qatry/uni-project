<?php
require_once __DIR__ . '/../index.php';

session_unset();
session_destroy();
json_output(['ok' => true, 'message' => 'Logged out']);