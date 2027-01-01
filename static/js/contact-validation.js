const form = document.getElementById('contact-form');

const fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    subject: document.getElementById('subject'),
    weight: document.getElementById('weight'),
    height: document.getElementById('height'),
    dob: document.getElementById('dob'),
    message: document.getElementById('message'),
};

const genderRadios = form.querySelectorAll('input[name="gender"]');
const genderGroup = genderRadios[0].closest('.radio-options');
const genderError = genderRadios[0].closest('fieldset').querySelector('.error-msg');

function getErrorElement(input) {
    return input.closest('.field').querySelector('.error-msg');
}

// error message
function setError(input, message) {
    const errorEl = getErrorElement(input);
    errorEl.textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    input.classList.toggle('invalid', Boolean(message));
    return !message;
}

// field validators
function validateName() {
    const value = fields.name.value.trim();
    const namePattern = /^[A-Za-z]+(?: [A-Za-z]+)*$/;

    if (!value) return setError(fields.name, 'Name is required.');
    if (value.length < 5 || value.length > 25) {
        return setError(fields.name, 'Name must be between 5 and 25 characters.');
    }
    if (!namePattern.test(value)) {
        return setError(fields.name, 'Name can only contain letters and single spaces.');
    }
    return setError(fields.name, '');
}

function validateEmail() {
    const value = fields.email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) return setError(fields.email, 'Email is required.');
    if (!emailPattern.test(value)) {
        return setError(fields.email, 'Please enter a valid email address.');
    }
    return setError(fields.email, '');
}

function validateSubject() {
    if (!fields.subject.value) {
        return setError(fields.subject, 'Please select a subject.');
    }
    return setError(fields.subject, '');
}

function validateGender() {
    const isChecked = Array.from(genderRadios).some((radio) => radio.checked);
    genderError.textContent = isChecked ? '' : 'Please select a gender option.';
    genderGroup.classList.toggle('invalid', !isChecked);
    return isChecked;
}

function validateWeight() {
    const raw = fields.weight.value.trim();
    const num = Number(raw);
    if (!raw) return setError(fields.weight, 'Weight is required.');
    if (Number.isNaN(num) || num < 25 || num > 250) {
        return setError(fields.weight, 'Weight must be between 25 and 250 kg.');
    }
    return setError(fields.weight, '');
}

function validateHeight() {
    const raw = fields.height.value.trim();
    const num = Number(raw);
    if (!raw) return setError(fields.height, 'Height is required.');
    if (!Number.isInteger(num) || num < 100 || num > 250) {
        return setError(fields.height, 'Height must be a whole number between 100 and 250 cm.');
    }
    return setError(fields.height, '');
}

function validateDob() {
    const value = fields.dob.value;
    if (!value) return setError(fields.dob, 'Date of birth is required.');

    const dob = new Date(value + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (dob >= today) {
        return setError(fields.dob, 'Date of birth must be in the past.');
    }

    const age = today.getFullYear() - dob.getFullYear() -
        (today < new Date(today.getFullYear(), dob.getMonth(), dob.getDate()) ? 1 : 0);

    if (age < 13) return setError(fields.dob, 'You must be at least 13 years old.');
    if (age > 120) return setError(fields.dob, 'Please enter a valid date of birth.');

    return setError(fields.dob, '');
}

function validateMessage() {
    const value = fields.message.value.trim();
    if (!value) return setError(fields.message, 'Message is required.');
    if (value.length < 10 || value.length > 1000) {
        return setError(fields.message, 'Message must be between 10 and 1000 characters.');
    }
    return setError(fields.message, '');
}

// live field interaction validation
fields.name.addEventListener('input', validateName);
fields.email.addEventListener('input', validateEmail);
fields.subject.addEventListener('change', validateSubject);
fields.weight.addEventListener('input', validateWeight);
fields.height.addEventListener('input', validateHeight);
fields.dob.addEventListener('change', validateDob);
fields.message.addEventListener('input', validateMessage);
genderRadios.forEach((radio) => radio.addEventListener('change', validateGender));

// submit handler
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const results = [
        validateName(),
        validateEmail(),
        validateSubject(),
        validateGender(),
        validateWeight(),
        validateHeight(),
        validateDob(),
        validateMessage(),
    ];

    const isFormValid = results.every(Boolean);

    if (!isFormValid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]') || genderRadios[0];
        firstInvalid.focus();
        return;
    }

    alert('Thank you! Your message has been submitted.');
    form.reset();
});