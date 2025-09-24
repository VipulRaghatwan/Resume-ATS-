// Application State
const App = {
    currentUser: null,
    uploadedFile: null,
    analysisResults: null,
    theme: localStorage.getItem('resumeATS_theme') || 'light'
};

// DOM Elements
const elements = {
    loader: document.getElementById('loader'),
    header: document.getElementById('header'),
    themeToggle: document.getElementById('themeToggle'),
    loginBtn: document.getElementById('loginBtn'),
    getStartedBtn: document.getElementById('getStartedBtn'),
    ctaBtn: document.getElementById('ctaBtn'),
    authModal: document.getElementById('authModal'),
    closeModal: document.getElementById('closeModal'),
    authTabs: document.querySelectorAll('.auth-tab'),
    loginForm: document.getElementById('loginForm'),
    signupForm: document.getElementById('signupForm'),
    logoutBtn: document.getElementById('logoutBtn'),
    userAvatar: document.getElementById('userAvatar'),
    userEmail: document.getElementById('userEmail')
};

// Initialize Application
function init() {
    // Apply saved theme
    document.documentElement.setAttribute('data-theme', App.theme);
    updateThemeIcon();

    // Check authentication
    checkAuth();

    // Hide loader
    setTimeout(() => {
        if (elements.loader) {
            elements.loader.classList.add('hidden');
        }
    }, 1000);

    // Add event listeners
    addEventListeners();

    // Header scroll effect
    window.addEventListener('scroll', handleScroll);

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Progress bar animations for hero
    setTimeout(() => {
        document.querySelectorAll('.progress-fill').forEach(bar => {
            bar.style.width = bar.style.width || '0%';
        });
    }, 2000);

    // Initialize intersection observer for animations
    initAnimations();
}

// Event Listeners
function addEventListeners() {
    // Theme toggle
    if (elements.themeToggle) {
        elements.themeToggle.addEventListener('click', toggleTheme);
    }

    // Authentication
    if (elements.loginBtn) {
        elements.loginBtn.addEventListener('click', showAuthModal);
    }
    if (elements.getStartedBtn) {
        elements.getStartedBtn.addEventListener('click', showAuthModal);
    }
    if (elements.ctaBtn) {
        elements.ctaBtn.addEventListener('click', showAuthModal);
    }
    if (elements.closeModal) {
        elements.closeModal.addEventListener('click', hideAuthModal);
    }
    if (elements.logoutBtn) {
        elements.logoutBtn.addEventListener('click', logout);
    }

    // Auth tabs
    if (elements.authTabs) {
        elements.authTabs.forEach(tab => {
            tab.addEventListener('click', () => switchAuthTab(tab.dataset.tab));
        });
    }

    // Password toggles
    document.querySelectorAll('.password-toggle').forEach(toggle => {
        toggle.addEventListener('click', togglePasswordVisibility);
    });

    // Modal close on outside click
    if (elements.authModal) {
        elements.authModal.addEventListener('click', (e) => {
            if (e.target === elements.authModal) {
                hideAuthModal();
            }
        });
    }
}

// Theme Management
function toggleTheme() {
    App.theme = App.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', App.theme);
    localStorage.setItem('resumeATS_theme', App.theme);
    updateThemeIcon();
}

function updateThemeIcon() {
    if (elements.themeToggle) {
        const icon = elements.themeToggle.querySelector('i');
        if (icon) {
            icon.className = App.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        }
    }
}

// Header Scroll Effect
function handleScroll() {
    const scrolled = window.scrollY > 50;
    if (elements.header) {
        elements.header.classList.toggle('scrolled', scrolled);
    }
}

// Authentication
function checkAuth() {
    const userData = localStorage.getItem('resumeATS_user');
    if (userData) {
        App.currentUser = JSON.parse(userData);
        updateUserInfo();
        return true;
    }
    return false;
}

function updateUserInfo() {
    if (App.currentUser) {
        if (elements.userAvatar) {
            elements.userAvatar.textContent = App.currentUser.name.charAt(0).toUpperCase();
        }
        if (elements.userEmail) {
            elements.userEmail.textContent = App.currentUser.email;
        }
    }
}

function showAuthModal() {
    if (elements.authModal) {
        elements.authModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function hideAuthModal() {
    if (elements.authModal) {
        elements.authModal.classList.remove('active');
        document.body.style.overflow = '';
        clearFormErrors();
    }
}

function switchAuthTab(tab) {
    if (elements.authTabs) {
        elements.authTabs.forEach(t => t.classList.remove('active'));
        document.querySelector(`[data-tab="${tab}"]`)?.classList.add('active');
    }
    
    const loginForm = elements.loginForm;
    const signupForm = elements.signupForm;
    
    if (tab === 'login') {
        if (loginForm) loginForm.style.display = 'block';
        if (signupForm) signupForm.style.display = 'none';
    } else {
        if (loginForm) loginForm.style.display = 'none';
        if (signupForm) signupForm.style.display = 'block';
    }
    clearFormErrors();
}

function logout() {
    App.currentUser = null;
    localStorage.removeItem('resumeATS_user');
    
    // Redirect to home page if on dashboard
    if (window.location.pathname.includes('dashboard.html')) {
        window.location.href = 'index.html';
    }
}

// Form Utilities
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFieldError(fieldId, message) {
    const errorElement = document.getElementById(fieldId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearFormErrors() {
    document.querySelectorAll('.form-error').forEach(error => {
        error.textContent = '';
    });
}

function togglePasswordVisibility(e) {
    const targetId = e.currentTarget.dataset.target;
    const passwordField = document.getElementById(targetId);
    const icon = e.currentTarget.querySelector('i');
    
    if (passwordField && icon) {
        if (passwordField.type === 'password') {
            passwordField.type = 'text';
            icon.className = 'fas fa-eye-slash';
        } else {
            passwordField.type = 'password';
            icon.className = 'fas fa-eye';
        }
    }
}

// Animations
function initAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.step-card, .result-card').forEach(el => {
        observer.observe(el);
    });
}

// Utility Functions
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        background: type === 'success' ? '#10b981' : '#ef4444',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '0.75rem',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        zIndex: '10001',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '0.95rem',
        fontWeight: '500',
        transform: 'translateX(400px)',
        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Escape key to close modal
    if (e.key === 'Escape' && elements.authModal?.classList.contains('active')) {
        hideAuthModal();
    }
    
    // Ctrl/Cmd + K for theme toggle
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        toggleTheme();
    }
});

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        // Page became visible - refresh auth state
        checkAuth();
    }
});

// Export for external use
window.ResumeATSApp = {
    App,
    init,
    showNotification,
    checkAuth
};