// Authentication JavaScript for ShopHub

// Login functionality
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (!ShopHub.validateForm('login-form')) {
            return;
        }
        
        const formData = new FormData(loginForm);
        const loginData = {
            email: formData.get('email'),
            password: formData.get('password')
        };
        
        const loginBtn = document.getElementById('login-btn');
        ShopHub.setLoading(loginBtn, true);
        
        try {
            const response = await ShopHub.apiRequest('/auth/login', {
                method: 'POST',
                body: JSON.stringify(loginData)
            });
            
            // Save token and user data
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            
            ShopHub.currentUser = response.user;
            ShopHub.showToast('Login successful!', 'success');
            
            // Redirect to home page
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
            
        } catch (error) {
            ShopHub.handleApiError(error, 'Login failed. Please check your credentials.');
        } finally {
            ShopHub.setLoading(loginBtn, false);
        }
    });
}

// Registration functionality
const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (!ShopHub.validateForm('register-form')) {
            return;
        }
        
        const formData = new FormData(registerForm);
        const registerData = {
            name: formData.get('name'),
            email: formData.get('email'),
            password: formData.get('password'),
            confirmPassword: formData.get('confirmPassword')
        };
        
        // Validate password confirmation
        if (registerData.password !== registerData.confirmPassword) {
            const errorElement = document.getElementById('confirmPassword-error');
            if (errorElement) {
                errorElement.textContent = 'Passwords do not match';
                errorElement.classList.add('show');
            }
            return;
        }
        
        // Validate terms acceptance
        const termsCheckbox = document.getElementById('terms');
        if (!termsCheckbox.checked) {
            ShopHub.showToast('Please accept the terms and conditions', 'error');
            return;
        }
        
        const registerBtn = document.getElementById('register-btn');
        ShopHub.setLoading(registerBtn, true);
        
        try {
            const response = await ShopHub.apiRequest('/auth/register', {
                method: 'POST',
                body: JSON.stringify(registerData)
            });
            
            // Save token and user data
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            
            ShopHub.currentUser = response.user;
            ShopHub.showToast('Registration successful!', 'success');
            
            // Redirect to home page
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
            
        } catch (error) {
            ShopHub.handleApiError(error, 'Registration failed. Please try again.');
        } finally {
            ShopHub.setLoading(registerBtn, false);
        }
    });
}

// Check authentication status on page load
document.addEventListener('DOMContentLoaded', function() {
    // Redirect if already logged in
    if (ShopHub.currentUser) {
        const currentPage = window.location.pathname.split('/').pop();
        if (currentPage === 'login.html' || currentPage === 'register.html') {
            window.location.href = 'index.html';
        }
    }
    
    // Add real-time validation
    addRealTimeValidation();
});

function addRealTimeValidation() {
    // Email validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !ShopHub.validateEmail(this.value)) {
                const errorElement = document.getElementById(`${this.id}-error`);
                if (errorElement) {
                    errorElement.textContent = 'Please enter a valid email address';
                    errorElement.classList.add('show');
                }
            } else {
                const errorElement = document.getElementById(`${this.id}-error`);
                if (errorElement) {
                    errorElement.classList.remove('show');
                }
            }
        });
    });
    
    // Password validation
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    passwordInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !ShopHub.validatePassword(this.value)) {
                const errorElement = document.getElementById(`${this.id}-error`);
                if (errorElement) {
                    errorElement.textContent = 'Password must be at least 6 characters long';
                    errorElement.classList.add('show');
                }
            } else {
                const errorElement = document.getElementById(`${this.id}-error`);
                if (errorElement) {
                    errorElement.classList.remove('show');
                }
            }
        });
    });
    
    // Confirm password validation
    const confirmPasswordInputs = document.querySelectorAll('input[id="confirmPassword"]');
    confirmPasswordInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const passwordInput = document.getElementById('password');
            if (passwordInput && this.value && this.value !== passwordInput.value) {
                const errorElement = document.getElementById(`${this.id}-error`);
                if (errorElement) {
                    errorElement.textContent = 'Passwords do not match';
                    errorElement.classList.add('show');
                }
            } else {
                const errorElement = document.getElementById(`${this.id}-error`);
                if (errorElement) {
                    errorElement.classList.remove('show');
                }
            }
        });
    });
    
    // Clear errors on input
    const allInputs = document.querySelectorAll('input, select, textarea');
    allInputs.forEach(input => {
        input.addEventListener('input', function() {
            const errorElement = document.getElementById(`${this.id}-error`);
            if (errorElement) {
                errorElement.classList.remove('show');
            }
        });
    });
}

// Forgot password functionality (placeholder)
const forgotPasswordLinks = document.querySelectorAll('.forgot-password');
forgotPasswordLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        ShopHub.showToast('Password reset functionality coming soon!', 'info');
    });
});

// Terms and conditions (placeholder)
const termsLinks = document.querySelectorAll('.terms-link');
termsLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        ShopHub.showToast('Terms and conditions will be displayed here', 'info');
    });
});
