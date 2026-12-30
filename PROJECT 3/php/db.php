<?php
// Connection settings (these are the XAMPP defaults).
$DB_HOST = 'localhost';
$DB_USER = 'root';
$DB_PASS = '';
$DB_NAME = 'gcet_website';

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

function db_connect()
{
    global $DB_HOST, $DB_USER, $DB_PASS, $DB_NAME;
    try {
        $conn = new mysqli($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);
        $conn->set_charset('utf8mb4');
        return $conn;
    } catch (mysqli_sql_exception $e) {
        error_log($e->getMessage());
        page_start('Database Error');
        echo '<p class="error-text">Could not connect to the database. Start MySQL and import database.sql.</p>';
        page_end();
        exit;
    }
}
