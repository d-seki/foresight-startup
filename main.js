// AIESG Inc. — Landing Page Scripts

(function () {
    'use strict';

    // Mobile nav toggle
    var toggle = document.getElementById('navToggle');
    var menu = document.getElementById('navMenu');

    if (toggle && menu) {
        toggle.addEventListener('click', function () {
            menu.classList.toggle('active');
            var spans = toggle.querySelectorAll('span');
            if (menu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            }
        });

        // Close menu on link click
        menu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                menu.classList.remove('active');
                var spans = toggle.querySelectorAll('span');
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            });
        });
    }

    // Navbar scroll effect
    var navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 60) {
            navbar.style.background = 'rgba(26, 26, 46, 0.98)';
        } else {
            navbar.style.background = 'rgba(26, 26, 46, 0.9)';
        }
    });

    // Smooth scroll for anchor links (fallback)
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                var offset = 64; // navbar height
                var pos = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: pos, behavior: 'smooth' });
            }
        });
    });

    // Intersection Observer for fade-in animations
    var observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    };

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add fade-in class and observe
    var animElements = document.querySelectorAll(
        '.stat-card, .solution-card, .foresight-stat, .track-card, .ceo-card'
    );
    animElements.forEach(function (el) {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Add CSS for animations dynamically
    var style = document.createElement('style');
    style.textContent =
        '.fade-in { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }' +
        '.fade-in.visible { opacity: 1; transform: translateY(0); }';
    document.head.appendChild(style);

    // Form submission feedback
    var form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            var btn = form.querySelector('.btn-submit');
            btn.textContent = '送信中...';
            btn.disabled = true;
        });
    }
})();
