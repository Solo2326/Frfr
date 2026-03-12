// Initialize on load with performance optimizations
document.addEventListener('DOMContentLoaded', () => {
    initTranslations();
    initNavbar();
    initScrollAnimations();
    initFAQ();
    initMobileMenu();
});

// --- I18N Translation System ---
function initTranslations() {
    const langSwitcher = document.getElementById('lang-switcher');
    
    langSwitcher.addEventListener('change', (e) => {
        const lang = e.target.value;
        applyTranslations(lang);
        document.documentElement.lang = lang;
    });

    // Apply default (Italian is already in HTML, but this ensures consistency)
    // applyTranslations('it'); 
}

function applyTranslations(lang) {
    if (!window.translations || !window.translations[lang]) return;
    
    const dict = window.translations[lang];
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            // Use innerHTML to allow tags like <span class="text-gradient">
            el.innerHTML = dict[key];
        }
    });
}

// --- Navbar Scroll Effect ---
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true }); // Passive listener for better scroll performance

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }
}

// --- Scroll Animations (Optimized Intersection Observer) ---
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before element comes into view
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Crucial for performance: stop observing once animated to save memory
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => {
        if (!el.classList.contains('active')) {
            observer.observe(el);
        }
    });
    
    // Immediate fallback for elements already in viewport
    setTimeout(() => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && !el.classList.contains('active')) {
                el.classList.add('active');
            }
        });
    }, 100);
}

// --- FAQ Accordion ---
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items for a cleaner look
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });
            
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });
}

// --- Mobile Menu Toggle ---
function initMobileMenu() {
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navCtaGroup = document.querySelector('.nav-cta-group');
    
    mobileBtn.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(5, 5, 5, 0.95)';
            navLinks.style.padding = '2rem';
            navLinks.style.alignItems = 'center';
            navLinks.style.borderBottom = '1px solid var(--surface-border)';
            navLinks.style.backdropFilter = 'blur(12px)';
            
            // Also append or position the lang-switcher correctly if needed in mobile
        }
    });

    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        });
    });
    
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'row';
            navLinks.style.position = 'static';
            navLinks.style.background = 'transparent';
            navLinks.style.padding = '0';
            navLinks.style.borderBottom = 'none';
        } else {
            navLinks.style.display = 'none';
        }
    });
}
