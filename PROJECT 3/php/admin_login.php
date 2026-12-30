<?php
session_start();
require __DIR__ . '/layout.php';
require __DIR__ . '/config.php';

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (password_verify(post('password'), ADMIN_PASSWORD_HASH)) {
        session_regenerate_id(true);
        $_SESSION['admin'] = true;
        $_SESSION['token'] = bin2hex(random_bytes(16));
        header('Location: admin_admissions.php');
        exit;
    }
    $error = 'Wrong password.';
}

page_start('Admin Login');
?>
<form method="post" class="admission-form">
    <div class="full"><label for="password">Admin Password</label><input type="password" id="password" name="password" required></div>
    <div class="form-buttons"><input type="submit" value="Login"></div>
    <p class="error-text full"><?= e($error) ?></p>
</form>
<?php page_end();
