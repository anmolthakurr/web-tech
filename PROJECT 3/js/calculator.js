// Marks calculator: total, percentage and grade for five subjects.
const gradeFor = (percentage) => {
    if (percentage >= 90) return 'A+';
    else if (percentage >= 80) return 'A';
    else if (percentage >= 70) return 'B+';
    else if (percentage >= 60) return 'B';
    else if (percentage >= 50) return 'C';
    else if (percentage >= 40) return 'D';
    return 'F (Fail)';
};

const inputs = document.querySelectorAll('.calc-input');
const output = document.getElementById('calc-result');

const show = (text, isError) => {
    output.textContent = text;
    output.classList.toggle('error-text', isError);
};

document.getElementById('calc-button').addEventListener('click', () => {
    let total = 0;
    let valid = true;

    inputs.forEach((input) => {
        const mark = Number(input.value);
        const wrong = input.value.trim() === '' || Number.isNaN(mark) || mark < 0 || mark > 100;
        input.classList.toggle('invalid', wrong);
        if (wrong) valid = false;
        else total += mark;
    });

    if (!valid) {
        show('Enter marks between 0 and 100 for all five subjects.', true);
        return;
    }

    const percentage = total / inputs.length;
    show(`Total: ${total} / ${inputs.length * 100} | Percentage: ${percentage.toFixed(2)}% | Grade: ${gradeFor(percentage)}`, false);
});

document.getElementById('calc-clear').addEventListener('click', () => {
    inputs.forEach((input) => { input.value = ''; input.classList.remove('invalid'); });
    show('', false);
});
