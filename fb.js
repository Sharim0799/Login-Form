// Facebook Login JavaScript

// Wait for page to load completely
document.addEventListener('DOMContentLoaded', function () {

    // Get elements by ID
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');
    const submitBtn = document.getElementById('submit-btn');
    const createAccountBtn = document.getElementById('create-account-btn');
    const showPassBtn = document.getElementById('show-pass-btn');

    // Email/Phone validation (basic)
    phoneInput.addEventListener('input', function () {
        // Basic validation - allow email format or phone numbers
        const value = this.value;

        // If it looks like a phone number, only allow numbers
        if (value.match(/^[0-9]/)) {
            this.value = value.replace(/[^0-9]/g, '');

            // Limit to 11 digits for phone
            if (this.value.length > 11) {
                this.value = this.value.slice(0, 11);
            }
        }
    });

    // Form submission
    document.getElementById('loginForm').addEventListener('submit', function (e) {
        e.preventDefault();

        const email = phoneInput.value;
        const password = passwordInput.value;

        if (email && password) {
            alert('Welcome to Facebook!\n\nEmail/Phone: ' + email + '\nLogging you in...');
        } else {
            alert('Please enter your email/phone and password');
        }
    });

    // Create Account button
    createAccountBtn.addEventListener('click', function () {
        alert('Redirecting to Sign Up page...');
    });

    // Show/Hide Password functionality
    showPassBtn.addEventListener('click', function () {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            this.textContent = '🙈';
        } else {
            passwordInput.type = 'password';
            this.textContent = '👁️';
        }
    });

    // Forgot Password link
    document.querySelector('.forgot-link').addEventListener('click', function (e) {
        e.preventDefault();
        alert('Redirecting to password recovery...');
    });

});

// Change text content example
function changeText() {
    document.getElementById("text").textContent = "following";
}

// Change style example  
function changeStyle() {
    const heading = document.querySelector(".title");
    heading.style.color = "red";
    heading.style.fontSize = "32px";
}

// Change content with querySelector
function changeContent() {
    const para = document.querySelector(".text");
    para.textContent = "This paragraph was modified using querySelector.";

    const heading = document.querySelector(".heading");
    heading.style.color = "green";
    heading.style.fontSize = "28px";
}

// Add new line with innerHTML
function addLine() {
    document.getElementById("container").innerHTML = "this is a new line added with innerHTML";
}

// Change background color
function changeColor() {
    const box = document.getElementById("box");
    box.style.backgroundColor = "skyblue";
}