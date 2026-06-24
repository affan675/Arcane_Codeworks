// script.js – Theme toggle, hamburger menu, form validation, scroll reveal

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ===== Theme Toggle =====
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const themeKey = 'ancient-scroll-theme';

    function applyTheme(theme) {
        body.setAttribute('data-theme', theme);
        localStorage.setItem(themeKey, theme);
        themeToggleBtn.textContent = theme === 'day' ? '🌙' : '☀️';
        themeToggleBtn.setAttribute('aria-label', `Switch to ${theme === 'day' ? 'night' : 'day'} theme`);
    }

    const savedTheme = localStorage.getItem(themeKey) || 'day';
    applyTheme(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const current = body.getAttribute('data-theme');
        applyTheme(current === 'day' ? 'night' : 'day');
    });

    // ===== Hamburger Menu =====
    const hamburger = document.getElementById('hamburger');
    const mainNav = document.getElementById('main-nav');

    hamburger.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a link is clicked (mobile)
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('open');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    // ===== Active Navigation Link on Scroll =====
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        let current = '';
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 150) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink(); // initial

    // ===== Scroll Reveal (with reduced motion check) =====
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
        const revealItems = document.querySelectorAll(
            '.hero-content, .service-card, .about-text, .about-image, .contact-form, .section-title, .contact-intro'
        );
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );
        revealItems.forEach(item => {
            item.classList.add('reveal-item');
            item.style.transitionDelay = `${Math.random() * 0.15}s`;
            observer.observe(item);
        });
        // Header and footer always visible
        document.querySelectorAll('.main-header, .main-footer').forEach(el => {
            el.classList.add('revealed');
        });
    } else {
        // If reduced motion, reveal everything immediately
        document.querySelectorAll('.reveal-item').forEach(el => el.classList.add('revealed'));
    }

    // ===== Form Validation =====
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const successDiv = document.getElementById('form-success');

    // Hide errors on input
    [nameInput, emailInput, messageInput].forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('error');
            const errorEl = document.getElementById(`${input.id}-error`);
            if (errorEl) errorEl.classList.remove('visible');
        });
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        let isValid = true;

        // Name
        if (nameInput.value.trim().length < 2) {
            nameInput.classList.add('error');
            nameError.classList.add('visible');
            isValid = false;
        } else {
            nameInput.classList.remove('error');
            nameError.classList.remove('visible');
        }

        // Email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.value.trim())) {
            emailInput.classList.add('error');
            emailError.classList.add('visible');
            isValid = false;
        } else {
            emailInput.classList.remove('error');
            emailError.classList.remove('visible');
        }

        // Message
        if (messageInput.value.trim().length < 10) {
            messageInput.classList.add('error');
            messageError.classList.add('visible');
            isValid = false;
        } else {
            messageInput.classList.remove('error');
            messageError.classList.remove('visible');
        }

        if (isValid) {
            // Simulate sending
            successDiv.style.display = 'block';
            form.reset();
            // Hide success after 5 seconds
            setTimeout(() => {
                successDiv.style.display = 'none';
            }, 5000);
        }
    });
});