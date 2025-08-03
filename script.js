// ===== GSAP & SCROLLTRIGGER SETUP =====
gsap.registerPlugin(ScrollTrigger);

// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    
    // Fade out loading screen
    gsap.to(loadingScreen, {
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        onComplete: () => {
            loadingScreen.style.display = 'none';
            initAnimations();
        }
    });
});

// ===== INITIALIZE ANIMATIONS =====
function initAnimations() {
    // Hero section animations
    animateHero();
    
    // Navigation animations
    animateNavigation();
    
    // Section animations
    animateSections();
    
    // Skills animations
    animateSkills();
    
    // Stats counter animation
    animateStats();
    
    // Form animations
    animateForm();
    
    // Floating elements parallax
    initParallax();
    
    // Back to top button
    initBackToTop();
    
    // Theme toggle
    initThemeToggle();
    
    // Mobile menu
    initMobileMenu();
    
    // Smooth scrolling
    initSmoothScrolling();
}

// ===== HERO SECTION ANIMATIONS =====
function animateHero() {
    const tl = gsap.timeline();
    
    // Animate hero text elements
    tl.from('.title-line', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
    })
    .from('.title-name', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
    }, '-=0.4')
    .from('.title-role', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
    }, '-=0.4')
    .from('.hero-description', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
    }, '-=0.2')
    .from('.hero-buttons', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
    }, '-=0.4')
    .from('.hero-avatar', {
        scale: 0.5,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.7)'
    }, '-=0.6')
    .from('.float-element', {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        ease: 'back.out(1.7)',
        stagger: 0.2
    }, '-=0.4')
    .from('.bg-shape', {
        scale: 0,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        stagger: 0.3
    }, '-=0.8');
    
    // Animate scroll indicator
    gsap.from('.scroll-indicator', {
        y: 20,
        opacity: 0,
        duration: 1,
        delay: 2,
        ease: 'power2.out'
    });
}

// ===== NAVIGATION ANIMATIONS =====
function animateNavigation() {
    // Ensure navbar is always visible
    gsap.set('.navbar', {
        opacity: 1,
        visibility: 'visible',
        display: 'block'
    });
    
    // Animate navbar on scroll (but don't hide it)
    gsap.to('.navbar', {
        scrollTrigger: {
            trigger: 'body',
            start: 'top -100',
            end: 'bottom bottom',
            onEnter: () => {
                gsap.set('.navbar', { opacity: 1, visibility: 'visible' });
            },
            onLeave: () => {
                gsap.set('.navbar', { opacity: 1, visibility: 'visible' });
            }
        }
    });
    
    // Animate nav links with safety checks
    gsap.from('.nav-link', {
        y: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.5,
        onComplete: () => {
            gsap.set('.nav-link', { opacity: 1, visibility: 'visible' });
        }
    });
}

// ===== SECTION ANIMATIONS =====
function animateSections() {
    // About section
    gsap.from('.about-text', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
    });
    
    gsap.from('.about-image', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
    });
    
    // Projects section
    gsap.from('.project-card', {
        scrollTrigger: {
            trigger: '.projects',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        onComplete: () => {
            gsap.set('.project-card', { opacity: 1, visibility: 'visible' });
        }
    });
    
    // Skills section
    gsap.from('.skills-category', {
        scrollTrigger: {
            trigger: '.skills',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.3,
        ease: 'power2.out',
        onComplete: () => {
            gsap.set('.skills-category', { opacity: 1, visibility: 'visible' });
            gsap.set('.skill-item', { opacity: 1, visibility: 'visible' });
        }
    });
    
    // Contact section
    gsap.from('.contact-info', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
    });
    
    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
    });
}

// ===== SKILLS ANIMATIONS =====
function animateSkills() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        
        ScrollTrigger.create({
            trigger: bar,
            start: 'top 80%',
            onEnter: () => {
                gsap.to(bar, {
                    width: width + '%',
                    duration: 1.5,
                    ease: 'power2.out'
                });
            }
        });
    });
}

// ===== STATS COUNTER ANIMATION =====
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        
        ScrollTrigger.create({
            trigger: stat,
            start: 'top 80%',
            onEnter: () => {
                gsap.to(stat, {
                    innerHTML: target,
                    duration: 2,
                    ease: 'power2.out',
                    snap: { innerHTML: 1 },
                    onUpdate: function() {
                        stat.innerHTML = Math.ceil(stat.innerHTML);
                    }
                });
            }
        });
    });
}

// ===== FORM ANIMATIONS =====
function animateForm() {
    const formInputs = document.querySelectorAll('.form-input, .form-textarea');
    
    formInputs.forEach(input => {
        // Focus animation
        input.addEventListener('focus', () => {
            gsap.to(input.nextElementSibling, {
                y: -20,
                scale: 0.9,
                color: '#667eea',
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        // Blur animation
        input.addEventListener('blur', () => {
            if (!input.value) {
                gsap.to(input.nextElementSibling, {
                    y: 0,
                    scale: 1,
                    color: '#718096',
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });
    });
    
    // Form submission animation
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('.form-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnIcon = submitBtn.querySelector('.btn-icon');
        
        // Animate button
        gsap.to(submitBtn, {
            scale: 0.95,
            duration: 0.1,
            ease: 'power2.out',
            onComplete: () => {
                gsap.to(submitBtn, {
                    scale: 1,
                    duration: 0.1,
                    ease: 'power2.out'
                });
            }
        });
        
        // Change button text
        btnText.textContent = 'Message Sent!';
        btnIcon.innerHTML = '<i class="fas fa-check"></i>';
        
        // Reset form
        setTimeout(() => {
            contactForm.reset();
            btnText.textContent = 'Send Message';
            btnIcon.innerHTML = '<i class="fas fa-paper-plane"></i>';
        }, 3000);
    });
}

// ===== PARALLAX EFFECTS =====
function initParallax() {
    const floatingElements = document.querySelectorAll('.float-element');
    
    floatingElements.forEach(element => {
        const speed = element.getAttribute('data-speed') || 0.5;
        
        gsap.to(element, {
            y: -50,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    });
    
    // Background shapes parallax
    const bgShapes = document.querySelectorAll('.bg-shape');
    
    bgShapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        
        gsap.to(shape, {
            y: -100 * speed,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    });
}

// ===== BACK TO TOP BUTTON =====
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    // Show/hide button on scroll
    ScrollTrigger.create({
        trigger: 'body',
        start: 'top -100',
        onEnter: () => {
            backToTopBtn.classList.add('show');
        },
        onLeave: () => {
            backToTopBtn.classList.remove('show');
        }
    });
    
    // Smooth scroll to top
    backToTopBtn.addEventListener('click', () => {
        gsap.to(window, {
            duration: 1,
            scrollTo: { y: 0 },
            ease: 'power2.out'
        });
    });
}

// ===== THEME TOGGLE =====
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        // Update icon
        if (body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: { y: targetSection, offsetY: 70 },
                    ease: 'power2.out'
                });
            }
        });
    });
}

// ===== PROJECT CARD INTERACTIONS =====
function initProjectInteractions() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                scale: 1.02,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

// ===== SKILL BAR INTERACTIONS =====
function initSkillInteractions() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item, {
                scale: 1.02,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        item.addEventListener('mouseleave', () => {
            gsap.to(item, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

// ===== SOCIAL LINK INTERACTIONS =====
function initSocialInteractions() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, {
                scale: 1.1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

// ===== UTILITY FUNCTIONS =====

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== WINDOW RESIZE HANDLER =====
window.addEventListener('resize', debounce(() => {
    // Refresh ScrollTrigger on resize
    ScrollTrigger.refresh();
}, 250));

// ===== SCROLL PERFORMANCE OPTIMIZATION =====
window.addEventListener('scroll', throttle(() => {
    // Optimize scroll performance
    requestAnimationFrame(() => {
        // Any scroll-based calculations can go here
    });
}, 16)); // ~60fps

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('Portfolio Error:', e.error);
});

// ===== SAFETY FUNCTION TO ENSURE VISIBILITY =====
function ensureElementsVisible() {
    // Force navbar visibility
    gsap.set('.navbar', {
        opacity: 1,
        visibility: 'visible',
        display: 'block'
    });
    
    // Force projects visibility
    gsap.set('.projects', {
        opacity: 1,
        visibility: 'visible',
        display: 'block'
    });
    
    gsap.set('.project-card', {
        opacity: 1,
        visibility: 'visible',
        display: 'block'
    });
    
    // Force skills visibility
    gsap.set('.skills', {
        opacity: 1,
        visibility: 'visible',
        display: 'block'
    });
    
    gsap.set('.skills-category', {
        opacity: 1,
        visibility: 'visible',
        display: 'block'
    });
    
    gsap.set('.skill-item', {
        opacity: 1,
        visibility: 'visible',
        display: 'block'
    });
    
    // Force nav links visibility
    gsap.set('.nav-link', {
        opacity: 1,
        visibility: 'visible'
    });
}

// ===== INITIALIZE ALL INTERACTIONS =====
document.addEventListener('DOMContentLoaded', () => {
    // Ensure elements are visible immediately
    ensureElementsVisible();
    
    // Initialize interactions after DOM is loaded
    setTimeout(() => {
        initProjectInteractions();
        initSkillInteractions();
        initSocialInteractions();
        ensureElementsVisible(); // Double-check visibility
    }, 1000);
    
    // Check visibility every 5 seconds
    setInterval(ensureElementsVisible, 5000);
});

// ===== PERFORMANCE MONITORING =====
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}

// ===== ACCESSIBILITY ENHANCEMENTS =====
document.addEventListener('keydown', (e) => {
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// ===== TOUCH DEVICE OPTIMIZATIONS =====
if ('ontouchstart' in window) {
    // Add touch-specific optimizations
    document.body.classList.add('touch-device');
    
    // Optimize hover effects for touch devices
    const hoverElements = document.querySelectorAll('.project-card, .skill-item, .social-link');
    hoverElements.forEach(element => {
        element.addEventListener('touchstart', () => {
            element.classList.add('touch-hover');
        });
        
        element.addEventListener('touchend', () => {
            setTimeout(() => {
                element.classList.remove('touch-hover');
            }, 300);
        });
    });
}

// ===== ANALYTICS (Optional) =====
function trackEvent(eventName, eventData = {}) {
    // Google Analytics or other analytics tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
    
    // Custom event tracking
    console.log('Event:', eventName, eventData);
}

// Track important user interactions
document.addEventListener('click', (e) => {
    if (e.target.matches('.nav-link')) {
        trackEvent('navigation_click', { section: e.target.getAttribute('href') });
    }
    
    if (e.target.closest('.project-card')) {
        trackEvent('project_click', { project: e.target.closest('.project-card').querySelector('.project-title').textContent });
    }
    
    if (e.target.closest('.social-link')) {
        trackEvent('social_click', { platform: e.target.closest('.social-link').querySelector('i').className });
    }
});

// ===== EXPORT FOR GLOBAL ACCESS =====
window.PortfolioApp = {
    initAnimations,
    animateHero,
    animateSkills,
    trackEvent
}; 