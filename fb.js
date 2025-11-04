/**
 * Facebook Login Page JavaScript
 * Clean, optimized, and accessible implementation
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Cache DOM elements
    const elements = {
        emailPhone: document.getElementById('emailPhone'),
        password: document.getElementById('password'),
        loginForm: document.getElementById('loginForm'),
        showPassBtn: document.getElementById('showPassBtn'),
        createAccountBtn: document.getElementById('createAccountBtn'),
        forgotLink: document.querySelector('.forgot-link'),
        emailError: document.getElementById('email-error'),
        passwordError: document.getElementById('password-error')
    };

    // Validation patterns
    const patterns = {
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^[0-9]{10,11}$/
    };

    /**
     * Input validation and formatting
     */
    function handleEmailPhoneInput() {
        const value = elements.emailPhone.value.trim();
        
        // If input starts with number, treat as phone
        if (value.match(/^[0-9]/)) {
            // Remove non-numeric characters
            const cleanValue = value.replace(/[^0-9]/g, '');
            
            // Limit to 11 digits
            if (cleanValue.length > 11) {
                elements.emailPhone.value = cleanValue.slice(0, 11);
            } else {
                elements.emailPhone.value = cleanValue;
            }
        }
        
        // Clear error when user starts typing
        hideError('email-error');
    }

    /**
     * Password input handler
     */
    function handlePasswordInput() {
        hideError('password-error');
    }

    /**
     * Toggle password visibility
     */
    function togglePasswordVisibility() {
        const isPassword = elements.password.type === 'password';
        
        elements.password.type = isPassword ? 'text' : 'password';
        elements.showPassBtn.textContent = isPassword ? '🙈' : '👁️';
        elements.showPassBtn.setAttribute('aria-label', 
            isPassword ? 'Hide password' : 'Show password'
        );
    }

    /**
     * Validate email or phone number
     */
    function validateEmailPhone(value) {
        if (!value) {
            return { isValid: false, message: 'Email or phone number is required' };
        }

        // Check if it's a phone number (starts with digit)
        if (value.match(/^[0-9]/)) {
            if (patterns.phone.test(value)) {
                return { isValid: true };
            } else {
                return { isValid: false, message: 'Please enter a valid phone number (10-11 digits)' };
            }
        } else {
            // Treat as email
            if (patterns.email.test(value)) {
                return { isValid: true };
            } else {
                return { isValid: false, message: 'Please enter a valid email address' };
            }
        }
    }

    /**
     * Validate password
     */
    function validatePassword(value) {
        if (!value) {
            return { isValid: false, message: 'Password is required' };
        }
        
        if (value.length < 6) {
            return { isValid: false, message: 'Password must be at least 6 characters' };
        }
        
        return { isValid: true };
    }

    /**
     * Show error message
     */
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
    }

    /**
     * Hide error message
     */
    function hideError(elementId) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.classList.remove('show');
        }
    }

    /**
     * Handle form submission
     */
    function handleFormSubmit(event) {
        event.preventDefault();
        
        const emailPhone = elements.emailPhone.value.trim();
        const password = elements.password.value;
        
        // Validate inputs
        const emailPhoneValidation = validateEmailPhone(emailPhone);
        const passwordValidation = validatePassword(password);
        
        let isFormValid = true;
        
        // Show validation errors
        if (!emailPhoneValidation.isValid) {
            showError('email-error', emailPhoneValidation.message);
            isFormValid = false;
        }
        
        if (!passwordValidation.isValid) {
            showError('password-error', passwordValidation.message);
            isFormValid = false;
        }
        
        // If form is valid, simulate login
        if (isFormValid) {
            // Add loading state
            const loginBtn = event.target.querySelector('.fb-login-btn');
            const originalText = loginBtn.textContent;
            loginBtn.textContent = 'Logging in...';
            loginBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                alert(`Welcome to Facebook!\n\nEmail/Phone: ${emailPhone}\nLogging you in...`);
                
                // Reset button
                loginBtn.textContent = originalText;
                loginBtn.disabled = false;
            }, 1000);
        }
    }

    /**
     * Handle create account button
     */
    function handleCreateAccount() {
        alert('Redirecting to Sign Up page...');
    }

    /**
     * Handle forgot password link
     */
    function handleForgotPassword(event) {
        event.preventDefault();
        alert('Redirecting to password recovery...');
    }

    // Event listeners
    elements.emailPhone.addEventListener('input', handleEmailPhoneInput);
    elements.password.addEventListener('input', handlePasswordInput);
    elements.loginForm.addEventListener('submit', handleFormSubmit);
    elements.showPassBtn.addEventListener('click', togglePasswordVisibility);
    elements.createAccountBtn.addEventListener('click', handleCreateAccount);
    elements.forgotLink.addEventListener('click', handleForgotPassword);

    // Keyboard accessibility for show password button
    elements.showPassBtn.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            togglePasswordVisibility();
        }
    });

    // Form auto-focus
    elements.emailPhone.focus();

});

/**
 * Legacy DOM manipulation examples (kept for reference)
 */

// Change text content example
function changeText() {
    const textElement = document.getElementById("text");
    if (textElement) {
        textElement.textContent = "following";
    }
}

// Change style example  
function changeStyle() {
    const heading = document.querySelector(".title");
    if (heading) {
        heading.style.color = "red";
        heading.style.fontSize = "32px";
    }
}

// Change content with querySelector
function changeContent() {
    const para = document.querySelector(".text");
    const heading = document.querySelector(".heading");
    
    if (para) {
        para.textContent = "This paragraph was modified using querySelector.";
    }
    
    if (heading) {
        heading.style.color = "green";
        heading.style.fontSize = "28px";
    }
}

// Add new line with innerHTML
function addLine() {
    const container = document.getElementById("container");
    if (container) {
        container.innerHTML = "this is a new line added with innerHTML";
    }
}

// Change background color
function changeColor() {
    const box = document.getElementById("box");
    if (box) {
        box.style.backgroundColor = "skyblue";
    }
}