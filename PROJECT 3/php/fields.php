<?php
// Allowed values and server-side validation, used when adding and editing.
const COURSES = [
    'cse' => 'B.Tech Computer Science Engineering',
    'ece' => 'B.Tech Electronics and Communication',
    'ee' => 'B.Tech Electrical Engineering',
    'civil' => 'B.Tech Civil Engineering',
    'me' => 'B.Tech Mechanical Engineering',
];
const GENDERS = ['male' => 'Male', 'female' => 'Female', 'other' => 'Other'];
const HOBBIES = ['reading', 'sports', 'coding', 'music', 'photography'];

function e($text)
{
    return htmlspecialchars((string) $text, ENT_QUOTES, 'UTF-8');
}

// Reads one text value safely (ignores arrays sent in place of text).
function post($key)
{
    return isset($_POST[$key]) && is_string($_POST[$key]) ? trim($_POST[$key]) : '';
}

function read_admission()
{
    $hobbies = isset($_POST['hobbies']) && is_array($_POST['hobbies']) ? $_POST['hobbies'] : [];
    $data = [
        'student_name' => post('name'),
        'roll_number' => strtoupper(post('roll')),
        'email' => post('email'),
        'dob' => post('dob'),
        'mobile' => post('mobile'),
        'gender' => post('gender'),
        'course' => post('course'),
        'hobbies' => implode(', ', array_intersect(HOBBIES, $hobbies)),
        'address' => post('address'),
    ];

    $errors = [];
    if (!preg_match("/^[A-Za-z][A-Za-z .'-]{1,99}$/", $data['student_name'])) $errors[] = 'Enter a valid name.';
    if (!preg_match('/^[A-Z0-9]{1,20}$/', $data['roll_number'])) $errors[] = 'Enter a valid roll number.';
    if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL) || strlen($data['email']) > 100) $errors[] = 'Enter a valid email address.';
    $date = DateTime::createFromFormat('!Y-m-d', $data['dob']);
    if (!$date || $date->format('Y-m-d') !== $data['dob'] || $date >= new DateTime('today')) $errors[] = 'Enter a valid date of birth.';
    if (!preg_match('/^\d{10}$/', $data['mobile'])) $errors[] = 'Mobile number must be 10 digits.';
    if (!array_key_exists($data['gender'], GENDERS)) $errors[] = 'Select a gender.';
    if (!array_key_exists($data['course'], COURSES)) $errors[] = 'Select a course.';
    if (strlen($data['address']) < 10 || strlen($data['address']) > 500) $errors[] = 'Enter an address of 10 to 500 characters.';

    return [$data, $errors];
}

function show_errors($errors)
{
    if (!$errors) return;
    echo '<ul class="error-text">';
    foreach ($errors as $error) echo '<li>' . e($error) . '</li>';
    echo '</ul>';
}
