<?php
// Admin page: view, edit and delete admission records.
session_start();
require __DIR__ . '/layout.php';
require __DIR__ . '/db.php';

if (empty($_SESSION['admin'])) {
    header('Location: admin_login.php');
    exit;
}

$errors = [];
$editId = (int) ($_GET['edit'] ?? 0);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // The token proves the request came from our own page.
    if (!hash_equals($_SESSION['token'], post('token'))) {
        http_response_code(403);
        exit('Invalid request.');
    }
    $action = post('action');

    if ($action === 'logout') {
        session_destroy();
        header('Location: admin_login.php');
        exit;
    }

    $conn = db_connect();
    $id = (int) post('id');

    if ($action === 'delete') {
        $stmt = $conn->prepare('DELETE FROM admissions WHERE id = ?');
        $stmt->bind_param('i', $id);
        $stmt->execute();
        header('Location: admin_admissions.php');
        exit;
    }

    if ($action === 'update') {
        [$data, $errors] = read_admission();
        $editId = $id;
        if (!$errors) {
            try {
                $stmt = $conn->prepare('UPDATE admissions SET student_name = ?, roll_number = ?, email = ?, dob = ?, mobile = ?, gender = ?, course = ?, hobbies = ?, address = ? WHERE id = ?');
                $values = array_values($data);
                $values[] = $id;
                $stmt->bind_param('sssssssssi', ...$values);
                $stmt->execute();
                header('Location: admin_admissions.php');
                exit;
            } catch (mysqli_sql_exception $ex) {
                $errors[] = $ex->getCode() === 1062 ? 'Another record already uses that roll number.' : 'Could not update the record.';
                error_log($ex->getMessage());
            }
        }
    }
}

$conn = $conn ?? db_connect();
$rows = $conn->query('SELECT * FROM admissions ORDER BY id DESC')->fetch_all(MYSQLI_ASSOC);
$edit = null;
foreach ($rows as $row) {
    if ((int) $row['id'] === $editId) $edit = $row;
}
$token = e($_SESSION['token']);

page_start('Admission Records');
show_errors($errors);

if ($edit) { ?>
<form method="post" class="admission-form">
    <input type="hidden" name="token" value="<?= $token ?>">
    <input type="hidden" name="action" value="update">
    <input type="hidden" name="id" value="<?= (int) $edit['id'] ?>">
    <div><label>Name</label><input type="text" name="name" value="<?= e($edit['student_name']) ?>" required></div>
    <div><label>Roll Number</label><input type="text" name="roll" value="<?= e($edit['roll_number']) ?>" required></div>
    <div><label>Email</label><input type="email" name="email" value="<?= e($edit['email']) ?>" required></div>
    <div><label>Date of Birth</label><input type="date" name="dob" value="<?= e($edit['dob']) ?>" required></div>
    <div><label>Mobile</label><input type="tel" name="mobile" value="<?= e($edit['mobile']) ?>" required></div>
    <div><label>Gender</label><select name="gender">
        <?php foreach (GENDERS as $key => $label) { ?><option value="<?= $key ?>" <?= $key === $edit['gender'] ? 'selected' : '' ?>><?= $label ?></option><?php } ?>
    </select></div>
    <div class="full"><label>Course</label><select name="course">
        <?php foreach (COURSES as $key => $label) { ?><option value="<?= $key ?>" <?= $key === $edit['course'] ? 'selected' : '' ?>><?= $label ?></option><?php } ?>
    </select></div>
    <div class="choices full"><span class="field-label">Hobbies</span>
        <?php foreach (HOBBIES as $hobby) { ?><label><input type="checkbox" name="hobbies[]" value="<?= $hobby ?>" <?= in_array($hobby, explode(', ', $edit['hobbies']), true) ? 'checked' : '' ?>> <?= ucfirst($hobby) ?></label><?php } ?>
    </div>
    <div class="full"><label>Address</label><textarea name="address" rows="3" required><?= e($edit['address']) ?></textarea></div>
    <div class="form-buttons"><input type="submit" value="Update"> <a href="admin_admissions.php">Cancel</a></div>
</form>
<?php } ?>

<form method="post">
    <input type="hidden" name="token" value="<?= $token ?>">
    <input type="hidden" name="action" value="logout">
    <p><?= count($rows) ?> record(s) <button type="submit" class="button small">Admin Logout</button></p>
</form>
<div class="table-wrap"><table>
<tr><th>Name</th><th>Roll No.</th><th>Email</th><th>DOB</th><th>Mobile</th><th>Gender</th><th>Course</th><th>Hobbies</th><th>Address</th><th>Actions</th></tr>
<?php foreach ($rows as $row) { ?>
<tr>
    <td><?= e($row['student_name']) ?></td><td><?= e($row['roll_number']) ?></td><td><?= e($row['email']) ?></td>
    <td><?= e($row['dob']) ?></td><td><?= e($row['mobile']) ?></td><td><?= e(GENDERS[$row['gender']] ?? $row['gender']) ?></td>
    <td><?= e(strtoupper($row['course'])) ?></td><td><?= e($row['hobbies']) ?></td><td><?= e($row['address']) ?></td>
    <td>
        <a href="admin_admissions.php?edit=<?= (int) $row['id'] ?>">Edit</a>
        <form method="post" onsubmit="return confirm('Delete this record?');">
            <input type="hidden" name="token" value="<?= $token ?>">
            <input type="hidden" name="action" value="delete">
            <input type="hidden" name="id" value="<?= (int) $row['id'] ?>">
            <button type="submit" class="button small">Delete</button>
        </form>
    </td>
</tr>
<?php } ?>
</table></div>
<?php page_end();
