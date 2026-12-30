<?php
require __DIR__ . '/layout.php';
require __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: admission.html');
    exit;
}

[$data, $errors] = read_admission();

if (!$errors) {
    $conn = db_connect();
    try {
        $stmt = $conn->prepare('INSERT INTO admissions (student_name, roll_number, email, dob, mobile, gender, course, hobbies, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
        $values = array_values($data);
        $stmt->bind_param('sssssssss', ...$values);
        $stmt->execute();
    } catch (mysqli_sql_exception $ex) {
        // 1062 = duplicate value in a UNIQUE column
        $errors[] = $ex->getCode() === 1062 ? 'This roll number has already applied.' : 'Could not save the form. Please try again.';
        error_log($ex->getMessage());
    }
}

page_start('Admission Result');
if ($errors) {
    show_errors($errors);
    echo '<p><a href="admission.html" onclick="history.back(); return false;">Go back to the form</a></p>';
} else {
    echo '<p><strong>Your application has been saved.</strong></p><div class="table-wrap"><table class="info-table">';
    $labels = ['student_name' => 'Name', 'roll_number' => 'Roll Number', 'email' => 'Email', 'dob' => 'Date of Birth', 'mobile' => 'Mobile', 'gender' => 'Gender', 'course' => 'Course', 'hobbies' => 'Hobbies', 'address' => 'Address'];
    $data['gender'] = GENDERS[$data['gender']];
    $data['course'] = COURSES[$data['course']];
    foreach ($labels as $key => $label) echo '<tr><th>' . $label . '</th><td>' . e($data[$key]) . '</td></tr>';
    echo '</table></div>';
}
page_end();
