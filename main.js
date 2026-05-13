/* ========================================
   TRATTORIA BELLA - MAIN JAVASCRIPT
   Animations, Interactions, Form Handling
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    /* ========================================
       NAVBAR SCROLL EFFECT
       ======================================== */
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleNavScroll() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });

    /* ========================================
       MOBILE MENU TOGGLE
       ======================================== */
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    /* ========================================
       SCROLL ANIMATIONS (Intersection Observer)
       ======================================== */
    const animateElements = document.querySelectorAll('[data-animate]');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const animateObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = parseFloat(entry.target.dataset.delay) || 0;

                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay * 1000);

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => animateObserver.observe(el));

    /* ========================================
       COUNTER ANIMATION
       ======================================== */
    const counters = document.querySelectorAll('[data-count]');

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.count);
                const duration = 2000;
                const start = 0;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    // Easing function (ease-out)
                    const easeOut = 1 - Math.pow(1 - progress, 3);
                    const current = Math.floor(easeOut * target);

                    entry.target.textContent = current + (target >= 1000 ? 'K+' : '+');

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.textContent = target + (target >= 1000 ? 'K+' : '+');
                    }
                }

                requestAnimationFrame(updateCounter);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    /* ========================================
       PARALLAX EFFECT FOR STORY SECTION
       ======================================== */
    const parallaxLayer = document.querySelector('.parallax-layer');

    if (parallaxLayer) {
        gsap.to(parallaxLayer, {
            yPercent: 30,
            ease: 'none',
            scrollTrigger: {
                trigger: '#story',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    }

    /* ========================================
       MENU CARDS STAGGER ANIMATION
       ======================================== */
    gsap.utils.toArray('.menu-card').forEach((card, i) => {
        gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });

    /* ========================================
       STORY FEATURES ANIMATION
       ======================================== */
    gsap.utils.toArray('.feature').forEach((feature, i) => {
        gsap.from(feature, {
            x: -40,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.2,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: feature,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });

    /* ========================================
       STORY IMAGES PARALLAX
       ======================================== */
    gsap.utils.toArray('.story-img').forEach((img, i) => {
        const direction = i % 2 === 0 ? 20 : -20;

        gsap.from(img, {
            y: direction,
            opacity: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: img,
                start: 'top 90%',
                toggleActions: 'play none none none'
            }
        });
    });

    /* ========================================
       3D CARD TILT EFFECT
       ======================================== */
    document.querySelectorAll('.card-3d').forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    /* ========================================
       SMOOTH SCROLL FOR NAV LINKS
       ======================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const offsetTop = target.offsetTop - 80;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ========================================
       RESERVATION FORM HANDLING
       ======================================== */
    const form = document.getElementById('reservationForm');
    const modal = document.getElementById('successModal');

    if (form) {
        // Set minimum date to today
        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Simulate form submission
            const submitBtn = form.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span class="loader-small"></span>
                <span>Processing...</span>
            `;

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                modal.classList.add('active');
                form.reset();
            }, 1500);
        });
    }

    // Modal close function (global scope)
    window.closeModal = function() {
        modal.classList.remove('active');
    };

    // Close modal on backdrop click
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    /* ========================================
       SCROLL INDICATOR HIDE
       ======================================== */
    const scrollIndicator = document.querySelector('.scroll-indicator');

    if (scrollIndicator) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 100) {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.pointerEvents = 'none';
            } else {
                scrollIndicator.style.opacity = '1';
                scrollIndicator.style.pointerEvents = 'auto';
            }
        }, { passive: true });
    }

    /* ========================================
       NAVBAR LINK ACTIVE STATE
       ======================================== */
    const sections = document.querySelectorAll('section[id]');
    const navLinkElements = document.querySelectorAll('.nav-link');

    function setActiveLink() {
        const scrollPos = window.pageYOffset + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinkElements.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', setActiveLink, { passive: true });

    /* ========================================
       HERO ENTRANCE ANIMATION
       ======================================== */
    gsap.from('.hero-subtitle', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
    });

    gsap.from('.hero-title', {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: 'power3.out'
    });

    gsap.from('.hero-description', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.7,
        ease: 'power3.out'
    });

    gsap.from('.hero-buttons', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.9,
        ease: 'power3.out'
    });

    gsap.from('.hero-stats', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 1.1,
        ease: 'power3.out'
    });

    /* ========================================
       RESERVATION FORM ENTRANCE
       ======================================== */
    gsap.from('.reservation-form', {
        x: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '#reservation',
            start: 'top 70%',
            toggleActions: 'play none none none'
        }
    });

    /* ========================================
       MENU SECTION HEADER ANIMATION
       ======================================== */
    gsap.from('.menu-section .section-header', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '#menu',
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });

    /* ========================================
       FOOTER ENTRANCE
       ======================================== */
    gsap.from('.footer-brand', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 90%',
            toggleActions: 'play none none none'
        }
    });

    gsap.utils.toArray('.footer-column').forEach((col, i) => {
        gsap.from(col, {
            y: 30,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.footer',
                start: 'top 90%',
                toggleActions: 'play none none none'
            }
        });
    });

    /* ========================================
       BACKGROUND CIRCLES FLOATING ANIMATION
       ======================================== */
    gsap.utils.toArray('.bg-circle').forEach((circle, i) => {
        gsap.to(circle, {
            y: `${20 + i * 10}`,
            x: `${10 + i * 5}`,
            duration: 4 + i,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });

    /* ========================================
       PERFORMANCE: REDUCE MOTION
       ======================================== */
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.globalTimeline.timeScale(0);
        document.querySelectorAll('[data-animate]').forEach(el => {
            el.classList.add('animated');
        });
    }

    /* ========================================
       LOADING SCREEN (if added)
       ======================================== */
    const loader = document.querySelector('.loading');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('hidden');
            }, 500);
        });
    }

});
