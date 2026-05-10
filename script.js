const form = document.getElementById('registrationForm');
const fullName = document.getElementById('full_name');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm_password');
const age = document.getElementById('age');

// Helper to show error
function showError(input, message) {
    const group = input.parentElement;
    const errorMsg = group.querySelector('.error-msg');
    input.classList.add('error');
    errorMsg.innerText = message;
    errorMsg.style.visibility = 'visible';
}

// Helper to show success
function showSuccess(input) {
    const group = input.parentElement;
    const errorMsg = group.querySelector('.error-msg');
    input.classList.remove('error');
    errorMsg.style.visibility = 'hidden';
}

// Email format check
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Password strength check: at least 8 chars, one uppercase, one number, one special char
function isValidPassword(password) {
    const re = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    return re.test(password);
}

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop form from refreshing page

    let isFormValid = true;
    var fullname = fullName.value.trim();


    if (fullname === '' || fullname.split(/\s+/).length <= 1) {
        showError(fullName, 'Please provide a valid full name');
        isFormValid = false;
    } else {
        showSuccess(fullName);
    }

    // Validate Email
    if (!isValidEmail(email.value.trim())) {
        showError(email, 'Please enter a valid email');
        isFormValid = false;
    } else {
        showSuccess(email);
    }

    // Validate Password
    if (!isValidPassword(password.value.trim())) {
        showError(password, 'Password must be at least 8 characters and include an uppercase letter, a number, and a special character');
        isFormValid = false;
    } else {
        showSuccess(password);
    }

    // Validate Confirm Password
    if (confirmPassword.value.trim() === '') {
        showError(confirmPassword, 'Please confirm your password');
        isFormValid = false;
    } else if (confirmPassword.value !== password.value) {
        showError(confirmPassword, 'Passwords do not match');
        isFormValid = false;
    } else {
        showSuccess(confirmPassword);
    }

    if (Number(age.value) < 18) {
        showError(age, 'You have to be 18 years or older');
        isFormValid = false;
    } else {
        showSuccess(age);
    }

    // If all valid, you can send data to a server
    if (isFormValid) {
        alert('Form Submitted Successfully!');
        form.reset();
        // Clear all error states after reset
        [fullName, email, password, confirmPassword, age].forEach(input => {
            showSuccess(input);
        });
    }
});
