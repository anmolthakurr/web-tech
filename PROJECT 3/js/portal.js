// Fills every portal page with the details of the logged-in student.
const saved = sessionStorage.getItem('loggedInStudent');

// No session: send the visitor back to the login page.
if (!saved) window.location.replace('login.html');
else renderPortal(JSON.parse(saved));

function renderPortal(student) {
    const total = student.marks.reduce((sum, m) => sum + m[3] + m[4], 0);
    const credits = student.marks.reduce((sum, m) => sum + m[2], 0);
    const percent = total / student.marks.length;
    const results = [{ sem: student.semester, sgpa: student.sgpa, percent }, ...student.previous];
    const average = (key) => results.reduce((sum, r) => sum + r[key], 0) / results.length;

    const values = {
        ...student,
        firstName: student.name.split(' ')[0],
        courseCount: student.marks.length,
        percent: percent.toFixed(1) + '%',
        sgpa: student.sgpa.toFixed(1),
        attendance: student.attendance + '%',
        totalMarks: total + ' / ' + student.marks.length * 100,
        semesters: results.length,
        cgpa: average('sgpa').toFixed(2),
        overall: average('percent').toFixed(1) + '%'
    };
    // <span data-field="name"></span> gets the matching value.
    document.querySelectorAll('[data-field]').forEach((el) => {
        el.textContent = values[el.dataset.field];
    });

    // Profile picture: IMAGES/<roll number>.jpg, or the student's initials if there is none.
    const initials = student.name.split(' ').map((word) => word[0]).join('');
    const fallback = 'data:image/svg+xml,' + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="#f3d9da"/><text x="50" y="63" font-size="36" font-family="Arial" text-anchor="middle" fill="#7a0c12">${initials}</text></svg>`);
    document.querySelectorAll('.avatar').forEach((img) => {
        img.onerror = () => { img.onerror = null; img.src = fallback; };
        img.src = `IMAGES/${student.roll}.jpg`;
    });

    document.querySelectorAll('.marks-body').forEach((body) => {
        body.innerHTML = student.marks.map(([code, name, credit, internal, external], i) =>
            `<tr><td>${i + 1}</td><td>${code}</td><td class="left">${name}</td><td>${credit}</td><td>${internal}</td><td>${external}</td><td>${internal + external}</td></tr>`
        ).join('') + `<tr class="total"><td colspan="3">Total</td><td>${credits}</td><td>-</td><td>-</td><td>${total}</td></tr>`;
    });

    const list = document.getElementById('result-list');
    if (list) {
        const colours = ['red', 'blue', 'green'];
        list.innerHTML = results.map((r, i) =>
            `<div class="result"><div class="sem ${colours[i]}"><strong>${r.sem}</strong>Semester</div>
             <p>SGPA: <b>${r.sgpa.toFixed(1)}</b> &nbsp;|&nbsp; Percentage: <b>${r.percent.toFixed(1)}%</b></p>
             <span class="pass">Pass</span><button type="button" class="button small" data-index="${i}">View Details</button></div>`
        ).join('');
        list.addEventListener('click', (e) => {
            if (!e.target.dataset.index) return;
            if (e.target.dataset.index === '0') window.location.href = 'marks.html';
            else alert('Subject-wise marks for this semester have not been added yet.');
        });
    }

    // Welcome message once per login.
    const welcome = document.getElementById('welcome-popup');
    if (welcome && sessionStorage.getItem('welcomed') !== student.roll) {
        welcome.textContent = `Welcome, ${values.firstName}! You have logged in successfully.`;
        welcome.hidden = false;
        sessionStorage.setItem('welcomed', student.roll);
        setTimeout(() => { welcome.hidden = true; }, 4000);
    }
}

// Logout (header button and sidebar link) with a confirmation prompt.
document.querySelectorAll('.logout').forEach((button) =>
    button.addEventListener('click', (e) => {
        e.preventDefault();
        if (!confirm('Are you sure you want to logout?')) return;
        sessionStorage.removeItem('loggedInStudent');
        sessionStorage.removeItem('welcomed');
        window.location.href = 'login.html';
    }));

// Semester drop-down on the courses page.
document.getElementById('semester')?.addEventListener('change', (e) => {
    document.getElementById('sem-label').textContent = e.target.value;
    document.getElementById('course-data').hidden = e.target.value !== '3';
    document.getElementById('no-data').hidden = e.target.value === '3';
});

// Preview a new profile photo (not saved).
document.getElementById('photo-input')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) document.getElementById('profile-photo').src = URL.createObjectURL(file);
});

// Settings page.
document.getElementById('password-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const same = document.getElementById('np').value === document.getElementById('cp').value;
    const note = e.target.querySelector('.form-message');
    note.classList.toggle('error-text', !same);
    note.textContent = same
        ? 'Passwords match. Nothing was saved because no server is connected.'
        : 'The two passwords do not match.';
});
