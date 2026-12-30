// Features shared by every page.
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* ---------- Light / Dark mode (localStorage: stays after the browser is closed) ---------- */
const applyTheme = (theme) => {
    document.body.classList.toggle('dark', theme === 'dark');
    const button = document.getElementById('theme-toggle');
    if (button) button.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
};
applyTheme(localStorage.getItem('theme') || 'light');

$('#theme-toggle')?.addEventListener('click', () => {
    const theme = document.body.classList.contains('dark') ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
    applyTheme(theme);
});

/* ---------- Mobile navigation and portal sidebar ---------- */
$('#nav-toggle')?.addEventListener('click', (e) => {
    const open = $('.site-nav').classList.toggle('open');
    e.currentTarget.setAttribute('aria-expanded', open);
});
$('#menu-toggle')?.addEventListener('click', () => document.body.classList.toggle('menu-toggled'));

/* ---------- Back to Top ---------- */
const topButton = document.createElement('button');
topButton.id = 'back-to-top';
topButton.type = 'button';
topButton.textContent = '↑ Top';
topButton.hidden = true;
document.body.appendChild(topButton);
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
window.addEventListener('scroll', () => { topButton.hidden = window.scrollY < 250; });

/* ---------- Homepage: current date and time ---------- */
const clock = document.getElementById('date-time');
if (clock) {
    const showTime = () => {
        clock.textContent = new Date().toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'medium' });
    };
    showTime();
    setInterval(showTime, 1000);
}

/* ---------- Homepage: show / hide college information ---------- */
$('#info-toggle')?.addEventListener('click', (e) => {
    const info = document.getElementById('more-info');
    info.hidden = !info.hidden;
    e.currentTarget.textContent = info.hidden ? 'Show More About the College' : 'Hide Information';
});

/* ---------- Homepage: highlight a feature card on mouseover ---------- */
$$('.features .feature').forEach((card) => {
    card.addEventListener('mouseover', () => card.classList.add('highlight'));
    card.addEventListener('mouseout', () => card.classList.remove('highlight'));
});

/* ---------- Photo gallery: click an image to view it larger ---------- */
const lightbox = document.getElementById('lightbox');
if (lightbox) {
    const pictures = Array.from($$('.gallery img'));
    let current = 0;
    const show = (index) => {
        current = (index + pictures.length) % pictures.length;
        document.getElementById('lightbox-image').src = pictures[current].src;
        document.getElementById('lightbox-image').alt = pictures[current].alt;
        document.getElementById('lightbox-caption').textContent = pictures[current].alt;
        lightbox.hidden = false;
    };
    pictures.forEach((picture, index) => {
        picture.tabIndex = 0;
        picture.addEventListener('click', () => show(index));
        picture.addEventListener('keydown', (e) => { if (e.key === 'Enter') show(index); });
    });
    $('#lightbox-close').addEventListener('click', () => { lightbox.hidden = true; });
    $('#lightbox-prev').addEventListener('click', () => show(current - 1));
    $('#lightbox-next').addEventListener('click', () => show(current + 1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.hidden = true; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.hidden = true; });
}

/* ---------- Buttons that need a server ---------- */
$$('[data-note]').forEach((el) =>
    el.addEventListener('click', (e) => {
        e.preventDefault();
        alert(el.dataset.note);
    }));

/* ---------- Search box ---------- */
$('#site-search')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = e.target.querySelector('input').value.trim().toLowerCase();
    const pages = {
        'about.html': 'about vision mission values',
        'academics.html': 'academics courses branches btech',
        'admission.html': 'admission apply form',
        'faculty.html': 'faculty teachers professor principal',
        'gallery.html': 'gallery photos hostel',
        'students.html': 'students activities clubs',
        'contact.html': 'contact phone email address',
        'login.html': 'login portal results marks'
    };
    const match = Object.keys(pages).find((page) => query && pages[page].includes(query));
    if (match) window.location.href = match;
    else alert('No matching page found.');
});
