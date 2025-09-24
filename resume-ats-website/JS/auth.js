// Authentication Management
const AuthManager = {
    // Handle login form submission
    handleLogin(e) {
        e.preventDefault();
        this.clearFormErrors();

        const email = document.getElementById('loginEmail')?.value.trim();
        const password = document.getElementById('loginPassword')?.value;

        // Validation
        if (!this.validateEmail(email)) {
            this.showFieldError('loginEmailError', 'Please enter a valid email address');
            return;
        }

        if (password.length < 6) {
            this.showFieldError('loginPasswordError', 'Password must be at least 6 characters');
            return;
        }

        // Check if user exists
        const users = JSON.parse(localStorage.getItem('resumeATS_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            App.currentUser = { email: user.email, name: user.name };
            localStorage.setItem('resumeATS_user', JSON.stringify(App.currentUser));
            hideAuthModal();
            
            // Redirect to dashboard
            if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
                window.location.href = 'dashboard.html';
            }
            
            showNotification('Welcome back! Login successful.', 'success');
        } else {
            this.showFieldError('loginPasswordError', 'Invalid email or password');
        }
    },

    // Handle signup form submission
    handleSignup(e) {
        e.preventDefault();
        this.clearFormErrors();

        const name = document.getElementById('signupName')?.value.trim();
        const email = document.getElementById('signupEmail')?.value.trim();
        const password = document.getElementById('signupPassword')?.value;
        const confirmPassword = document.getElementById('confirmPassword')?.value;

        // Validation
        if (name.length < 2) {
            this.showFieldError('signupNameError', 'Name must be at least 2 characters');
            return;
        }

        if (!this.validateEmail(email)) {
            this.showFieldError('signupEmailError', 'Please enter a valid email address');
            return;
        }

        if (password.length < 6) {
            this.showFieldError('signupPasswordError', 'Password must be at least 6 characters');
            return;
        }

        if (password !== confirmPassword) {
            this.showFieldError('confirmPasswordError', 'Passwords do not match');
            return;
        }

        // Check if user already exists
        const users = JSON.parse(localStorage.getItem('resumeATS_users') || '[]');
        if (users.find(u => u.email === email)) {
            this.showFieldError('signupEmailError', 'An account with this email already exists');
            return;
        }

        // Create user
        const newUser = { name, email, password, createdAt: new Date().toISOString() };
        users.push(newUser);
        localStorage.setItem('resumeATS_users', JSON.stringify(users));

        App.currentUser = { email, name };
        localStorage.setItem('resumeATS_user', JSON.stringify(App.currentUser));
        hideAuthModal();
        
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
        showNotification('Account created successfully! Welcome aboard.', 'success');
    },

    // Validate email format
    validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },

    // Show field error
    showFieldError(fieldId, message) {
        const errorElement = document.getElementById(fieldId);
        if (errorElement) {
            errorElement.textContent = message;
        }
    },

    // Clear all form errors
    clearFormErrors() {
        document.querySelectorAll('.form-error').forEach(error => {
            error.textContent = '';
        });
    }
};

// Initialize authentication event listeners
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => AuthManager.handleLogin(e));
    }

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => AuthManager.handleSignup(e));
    }
});