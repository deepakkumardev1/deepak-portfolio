/* ========================================
   DEEPAK RAJPUT - PREMIUM PORTFOLIO
   JavaScript - Professional Interactions
   ======================================== */

// ==================== 
// 1. STATE MANAGEMENT
// ==================== 

const portfolioState = {
    scrolled: false,
    menuOpen: false,
    animations: true,
};

// ==================== 
// 2. DOM ELEMENTS - CACHED
// ==================== 

const elements = {
    navbar: document.getElementById('navbar'),
    hamburgerMenu: document.getElementById('hamburge-menu'),
    navbarNav: document.getElementById('navbar-nav'),
    navLinks: document.querySelectorAll('.nav-link'),
    scrollIndicator: document.getElementById('scroll-indicator'),
    contactForm: document.getElementById('contact-form'),
    sections: document.querySelectorAll('section'),
    yearSpan: document.getElementById('year'),
};

// ==================== 
// 3. UTILITY FUNCTIONS
// ==================== 

/**
 * Debounce function for scroll events
 */
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Throttle function for performance-critical events
 */
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

/**
 * Check if device is mobile
 */
function isMobile() {
    return window.innerWidth <= 768;
}

/**
 * Get scroll percentage
 */
function getScrollPercentage() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    return (scrollTop / docHeight) * 100;
}

/**
 * Smooth scroll to element
 */
function smoothScrollTo(element) {
    const offsetTop = element.offsetTop - 90;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
    });
}

// ==================== 
// 4. NAVBAR MANAGEMENT
// ==================== 

/**
 * Toggle mobile hamburger menu
 */
function toggleHamburgerMenu() {
    const isActive = elements.hamburgerMenu.classList.toggle('active');
    elements.navbarNav.classList.toggle('active', isActive);
    elements.hamburgerMenu.setAttribute('aria-expanded', isActive);
    portfolioState.menuOpen = isActive;
}

/**
 * Close mobile menu
 */
function closeMenu() {
    elements.hamburgerMenu.classList.remove('active');
    elements.navbarNav.classList.remove('active');
    elements.hamburgerMenu.setAttribute('aria-expanded', 'false');
    portfolioState.menuOpen = false;
}

/**
 * Handle navbar scroll effect
 */
function handleNavbarScroll() {
    const shouldBeScrolled = window.scrollY > 50;
    
    if (shouldBeScrolled && !portfolioState.scrolled) {
        elements.navbar.classList.add('scrolled');
        portfolioState.scrolled = true;
    } else if (!shouldBeScrolled && portfolioState.scrolled) {
        elements.navbar.classList.remove('scrolled');
        portfolioState.scrolled = false;
    }
}

/**
 * Update active nav link based on scroll position
 */
function updateActiveNavLink() {
    let current = '';

    elements.sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const offset = 200;

        if (window.pageYOffset >= sectionTop - offset) {
            current = section.getAttribute('id');
        }
    });

    elements.navLinks.forEach((link) => {
        const isActive = link.getAttribute('data-section') === current;
        link.classList.toggle('active', isActive);
        link.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
}

// ==================== 
// 5. SCROLL ANIMATIONS
// ==================== 

/**
 * Reveal elements on scroll using Intersection Observer
 */
function setupIntersectionObserver() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    elements.sections.forEach((section) => {
        observer.observe(section);
    });
}

/**
 * Handle scroll indicator fade out
 */
function handleScrollIndicator() {
    if (!elements.scrollIndicator) return;
    
    const fadeOutPoint = window.innerHeight * 0.5;
    const shouldHide = window.scrollY > fadeOutPoint;
    
    elements.scrollIndicator.style.opacity = shouldHide ? '0' : '1';
    elements.scrollIndicator.style.pointerEvents = shouldHide ? 'none' : 'auto';
}

/**
 * Parallax effect on hero shapes
 */
function handleParallax() {
    if (isMobile()) return;
    
    const shapes = document.querySelectorAll('.hero-bg-shape');
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.4;
        shape.style.transform = `translateY(${window.scrollY * speed}px)`;
    });
}

// ==================== 
// 6. SMOOTH SCROLL NAVIGATION
// ==================== 

/**
 * Setup smooth scroll for navigation links
 */
function setupSmoothScroll() {
    elements.navLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            closeMenu();

            const targetId = link.getAttribute('href').slice(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                smoothScrollTo(targetSection);
            }
        });
    });
}

// ==================== 
// 7. FORM HANDLING - ROBUST
// ==================== 

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate form inputs
 */
function validateFormInputs(formData) {
    const errors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
        errors.name = 'Please enter a valid name (minimum 2 characters)';
    }

    if (!isValidEmail(formData.email)) {
        errors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
        errors.subject = 'Please enter a subject (minimum 3 characters)';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
        errors.message = 'Please enter a message (minimum 10 characters)';
    }

    return errors;
}

/**
 * Clear form errors
 */
function clearFormErrors() {
    const errorElements = document.querySelectorAll('.form-error');
    errorElements.forEach((error) => {
        error.textContent = '';
    });
}

/**
 * Display form errors
 */
function displayFormErrors(errors) {
    clearFormErrors();
    
    Object.keys(errors).forEach((field) => {
        const errorElement = document.getElementById(`${field}-error`);
        if (errorElement) {
            errorElement.textContent = errors[field];
            errorElement.setAttribute('role', 'alert');
        }
    });
}

/**
 * Handle contact form submission
 */
function handleFormSubmit(e) {
    e.preventDefault();
    clearFormErrors();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
    };

    // Validate
    const errors = validateFormInputs(formData);
    if (Object.keys(errors).length > 0) {
        displayFormErrors(errors);
        return;
    }

    // Submit
    submitForm(formData);
}

/**
 * Submit form with loading state
 */
function submitForm(formData) {
    const submitBtn = elements.contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.querySelector('.btn-text').textContent;

    // Disable and show loading
    submitBtn.disabled = true;
    submitBtn.setAttribute('aria-busy', 'true');

    // Simulate API call
    setTimeout(() => {
        showNotification('✓ Message sent successfully! I will get back to you soon.', 'success');
        
        // Reset form
        elements.contactForm.reset();
        
        // Enable button
        submitBtn.disabled = false;
        submitBtn.setAttribute('aria-busy', 'false');

        // Log (in production, send to server)
        console.log('📧 Form submitted:', formData);
    }, 1500);
}

// ==================== 
// 8. NOTIFICATIONS
// ==================== 

/**
 * Show notification toast
 */
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'polite');
    notification.textContent = message;

    // Dynamic styling
    const bgColor = type === 'success' ? '#10b981' : '#ef4444';
    const textColor = '#ffffff';
    
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: ${bgColor};
        color: ${textColor};
        padding: 16px 24px;
        border-radius: 8px;
        font-weight: 600;
        font-size: 14px;
        z-index: 9999;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        animation: slideUp 0.3s ease-out;
        max-width: 90%;
        word-wrap: break-word;
    `;

    document.body.appendChild(notification);

    // Auto remove
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ==================== 
// 9. TEXT ANIMATIONS
// ==================== 

/**
 * Animate hero text on load
 */
function animateHeroText() {
    const heroParts = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-description');

    heroParts.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';

        setTimeout(() => {
            element.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

/**
 * Animate counter numbers on scroll
 */
function animateCounters() {
    const counters = document.querySelectorAll('.achievement-number');
    let hasAnimated = false;

    function startAnimation() {
        if (hasAnimated) return;

        const aboutSection = document.getElementById('about');
        if (!aboutSection) return;

        const rect = aboutSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75) {
            hasAnimated = true;

            counters.forEach((counter) => {
                const text = counter.textContent;
                const number = parseInt(text);
                const suffix = text.replace(number, '');
                const target = number;
                const increment = target / 50;
                let current = 0;

                const timer = setInterval(() => {
                    current += increment;

                    if (current >= target) {
                        counter.textContent = target + suffix;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current) + suffix;
                    }
                }, 30);
            });
        }
    }

    window.addEventListener('scroll', throttle(startAnimation, 200));
}

/**
 * Animate skill progress bars
 */
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    let hasAnimated = false;

    function startAnimation() {
        if (hasAnimated) return;

        const aboutSection = document.getElementById('about');
        if (!aboutSection) return;

        const rect = aboutSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75) {
            hasAnimated = true;

            skillBars.forEach((bar) => {
                const width = bar.style.width;
                bar.style.width = '0';

                setTimeout(() => {
                    bar.style.transition = 'width 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
                    bar.style.width = width;
                }, 100);
            });
        }
    }

    window.addEventListener('scroll', throttle(startAnimation, 200));
}

// ==================== 
// 10. KEYBOARD NAVIGATION
// ==================== 

/**
 * Enhanced keyboard navigation
 */
function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Close menu on Escape
        if (e.key === 'Escape' && portfolioState.menuOpen) {
            closeMenu();
        }

        // Quick navigation with number keys (1-5)
        const sectionMap = {
            '1': 'home',
            '2': 'about',
            '3': 'skills',
            '4': 'projects',
            '5': 'contact',
        };

        if (sectionMap[e.key] && !e.ctrlKey && !e.metaKey) {
            const section = document.getElementById(sectionMap[e.key]);
            if (section) {
                smoothScrollTo(section);
            }
        }
    });
}

// ==================== 
// 11. EXTERNAL LINKS
// ==================== 

/**
 * Handle external links
 */
function setupExternalLinks() {
    document.addEventListener('click', (e) => {
        if (
            e.target.tagName === 'A' &&
            e.target.getAttribute('href').startsWith('http')
        ) {
            e.target.setAttribute('target', '_blank');
            e.target.setAttribute('rel', 'noopener noreferrer');
        }
    });
}

// ==================== 
// 12. PRINT MANAGEMENT
// ==================== 

/**
 * Setup print mode
 */
function setupPrintMode() {
    window.addEventListener('beforeprint', () => {
        elements.navbar.style.display = 'none';
        if (elements.scrollIndicator) {
            elements.scrollIndicator.style.display = 'none';
        }
    });

    window.addEventListener('afterprint', () => {
        elements.navbar.style.display = 'block';
        if (elements.scrollIndicator) {
            elements.scrollIndicator.style.display = 'block';
        }
    });
}

// ==================== 
// 13. UTILITY EXPORTS
// ==================== 

window.portfolioUtils = {
    scrollToTop: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
    getScrollPercentage,
    toggleMenu: toggleHamburgerMenu,
    showNotification,
};

// ==================== 
// 14. EVENT LISTENERS SETUP
// ==================== 

function setupEventListeners() {
    // Hamburger menu
    elements.hamburgerMenu.addEventListener('click', toggleHamburgerMenu);
    
    // Nav links click
    elements.navLinks.forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    // Window scroll with throttle
    window.addEventListener('scroll', throttle(() => {
        handleNavbarScroll();
        updateActiveNavLink();
        handleScrollIndicator();
        
        if (!isMobile()) {
            handleParallax();
        }
    }, 16));

    // Form submission
    if (elements.contactForm) {
        elements.contactForm.addEventListener('submit', handleFormSubmit);
    }

    // Smooth scroll
    setupSmoothScroll();
    
    // External links
    setupExternalLinks();
    
    // Keyboard navigation
    setupKeyboardNavigation();
    
    // Print mode
    setupPrintMode();

    // Ripple effect for buttons (delegated)
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn');
        if (!btn) return;

        // Create ripple element
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        btn.appendChild(ripple);

        // Remove after animation
        setTimeout(() => {
            ripple.remove();
        }, 700);
    }, { passive: true });

    // Theme toggle (accessible) - bind if present
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', (e) => {
            const isLight = document.documentElement.classList.toggle('theme-light');
            themeToggleBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
            try { localStorage.setItem('theme', isLight ? 'light' : 'dark'); } catch (err) { /* ignore */ }
        });
    }
}

// ==================== 
// 15. DYNAMIC CONTENT
// ==================== 

/**
 * Update year in footer
 */
function updateFooterYear() {
    if (elements.yearSpan) {
        elements.yearSpan.textContent = new Date().getFullYear();
    }
}

// ==================== 
// 16. INITIALIZATION
// ==================== 

function initialize() {
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes fadeOut {
            from {
                opacity: 1;
                transform: translateX(-50%);
            }
            to {
                opacity: 0;
                transform: translateX(-50%);
            }
        }

        .reveal-active {
            animation: fadeInUp 0.8s ease-out forwards !important;
        }
    `;
    document.head.appendChild(style);

    // Initialize features
    setupEventListeners();
    animateHeroText();
    animateCounters();
    animateSkillBars();
    setupIntersectionObserver();
    updateFooterYear();

    // Theme initialization: apply saved preference or system preference
    (function initTheme() {
        try {
            const saved = localStorage.getItem('theme');
            const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
            const theme = saved || (prefersLight ? 'light' : 'dark');
            if (theme === 'light') {
                document.documentElement.classList.add('theme-light');
                const tbtn = document.getElementById('theme-toggle');
                if (tbtn) tbtn.setAttribute('aria-pressed', 'true');
            } else {
                document.documentElement.classList.remove('theme-light');
                const tbtn = document.getElementById('theme-toggle');
                if (tbtn) tbtn.setAttribute('aria-pressed', 'false');
            }
        } catch (err) {
            // localStorage may be disabled; proceed silently
        }
    })();

    // Initial state
    handleNavbarScroll();
    updateActiveNavLink();

    // Log initialization
    console.log('🎨 Deepak Rajput Portfolio - Initialized Successfully');
    console.log('💡 Tips: Press 1-5 for quick navigation, Esc to close menu');
}

// Wait for DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
} else {
    initialize();
}
