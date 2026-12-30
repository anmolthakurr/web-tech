// Admission form validation.
const form = document.getElementById('admission-form');
const status = document.getElementById('form-status');
const value = (id) => document.getElementById(id).value.trim();

// Each rule returns an error message, or '' when the value is fine.
const rules = {
    name: () => /^[A-Za-z][A-Za-z .'-]{1,}$/.test(value('name')) ? '' : 'Enter your full name (letters only).',
    email: () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value('email')) ? '' : 'Enter a valid email, e.g. name@example.com.',
    roll: () => /^[A-Za-z0-9]{1,20}$/.test(value('roll')) ? '' : 'Enter your roll number (letters and digits only).',
    dob: () => value('dob') && new Date(value('dob')) < new Date() ? '' : 'Choose a date of birth in the past.',
    mobile: () => /^\d{10}$/.test(value('mobile')) ? '' : 'Mobile number must be exactly 10 digits.',
    gender: () => form.querySelector('input[name="gender"]:checked') ? '' : 'Select a gender.',
    course: () => value('course') ? '' : 'Select a course.',
    address: () => value('address').length >= 10 ? '' : 'Enter your full address (at least 10 characters).'
};

const check = (field) => {
    const error = rules[field]();
    document.getElementById(field + '-error').textContent = error;
    document.getElementById(field)?.classList.toggle('invalid', error !== '');
    return error === '';
};

form.addEventListener('submit', (e) => {
    const results = Object.keys(rules).map(check);   // check every field
    const passed = results.every(Boolean);
    status.classList.toggle('error-text', !passed);
    status.textContent = passed
        ? 'Success! All details are valid. Saving...'
        : 'Please correct the errors shown above.';

    // Stop the form only when something is wrong; otherwise PHP receives it.
    if (!passed) e.preventDefault();
});

// Re-check a field as soon as it is changed.
form.addEventListener('change', (e) => {
    if (rules[e.target.name]) check(e.target.name);
});

// The Reset button clears the values; this also clears the messages.
form.addEventListener('reset', () => {
    form.querySelectorAll('.error').forEach((el) => { el.textContent = ''; });
    form.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
    status.textContent = '';
});
