// JavaScript controlled login: no <form> and no action attribute.
const usernameBox = document.getElementById('username');
const passwordBox = document.getElementById('password');
const message = document.getElementById('login-message');

const showMessage = (text) => { message.textContent = text; };

const login = () => {
    const username = usernameBox.value.trim().toLowerCase();
    const password = passwordBox.value;

    if (username === '' || password === '') {
        showMessage('Please enter both fields.');
        return;
    }

    // Accept either the roll number or the college email.
    const student = students.find((s) =>
        (s.roll.toLowerCase() === username || s.email === username) && s.password === password);

    if (!student) {
        showMessage('Invalid username or password.');
        return;
    }

    // sessionStorage: cleared automatically when the tab is closed.
    const { password: _, ...details } = student;
    sessionStorage.setItem('loggedInStudent', JSON.stringify(details));

    // localStorage: only the roll number, and only if "Remember Me" is ticked.
    if (document.getElementById('remember').checked) localStorage.setItem('rememberedRoll', student.roll);
    else localStorage.removeItem('rememberedRoll');

    window.location.href = 'student-portal.html';
};

document.getElementById('loginBtn').addEventListener('click', login);
[usernameBox, passwordBox].forEach((box) =>
    box.addEventListener('keydown', (e) => { if (e.key === 'Enter') login(); }));

document.getElementById('toggle-password').addEventListener('click', () => {
    passwordBox.type = passwordBox.type === 'password' ? 'text' : 'password';
});

const remembered = localStorage.getItem('rememberedRoll');
if (remembered) {
    usernameBox.value = remembered;
    document.getElementById('remember').checked = true;
}
