<?php
// Shared helpers, so PHP pages look the same as the HTML pages.
require_once __DIR__ . '/fields.php';

function page_start($title)
{ ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GCET Jammu - <?= htmlspecialchars($title) ?></title>
    <link rel="stylesheet" href="style.css">
</head>
<body class="">
<header class="site-header">
    <a class="brand" href="index.html"><img class="logo" src="IMAGES/1000074567.jpg" alt="GCET Jammu Logo">
        <span><strong>GOVT. COLLEGE OF ENGINEERING AND TECHNOLOGY, JAMMU</strong><small>(Autonomous College)</small></span>
    </a>
    <form class="search" id="site-search">
        <input type="search" placeholder="Search..." aria-label="Search pages">
        <button type="submit" aria-label="Search"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/></svg></button>
    </form>
</header>
<button type="button" id="nav-toggle" aria-expanded="false"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg> Menu</button>
<nav class="site-nav">
<a href="index.html">Home</a>
<a href="about.html">About</a>
<a href="academics.html">Academics</a>
<a href="admission.html" class="active">Admissions</a>
<div class="dropdown"><a href="students.html">Students ▾</a>
<div class="dropdown-menu"><a href="students.html">Student Corner</a><a href="login.html">Student Portal</a><a href="notices.html">Notice Board</a></div></div>
<a href="faculty.html">Faculty</a>
<a href="gallery.html">Gallery</a>
<a href="contact.html">Contact</a>
<a class="login-link" href="login.html"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/></svg> Student Login</a>
<button type="button" id="theme-toggle">Dark</button>
</nav>
<main>
<section class="page">
<h2 class="page-title"><?= htmlspecialchars($title) ?></h2>
<?php }

function page_end()
{ ?>
</section>
</main>
<footer>
    <h3>Govt. College of Engineering and Technology, Jammu</h3>
    <p>© 2026 GCET Jammu. All Rights Reserved.</p>
    <p>College Website | Web Technology Project</p>
</footer>
<script src="js/script.js"></script>
</body>
</html>
<?php }
