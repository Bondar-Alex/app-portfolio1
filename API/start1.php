<?php
//include_once '../system/cookie.php';
//require_once '../system/db.php';

header('Content-Type: application/json; charset=utf-8');
error_reporting(E_ALL);
ini_set('display_errors', 1);


$data = [
    'status' => "OK"
];

echo json_encode($data, JSON_UNESCAPED_UNICODE);