/* ============================================
   Liido Restaurant & Seafood - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // Preloader
    // ============================================
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('loaded');
        }, 1500);
    });
    // Fallback in case load event already fired
    setTimeout(() => {
        preloader.classList.add('loaded');
    }, 3000);

    // ============================================
    // Dark / Light Mode Toggle
    // ============================================
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;

    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        html.classList.toggle('dark');
        const isDark = html.classList.contains('dark');
        themeIcon.classList.toggle('fa-moon', !isDark);
        themeIcon.classList.toggle('fa-sun', isDark);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    // ============================================
    // Language Toggle (English / Somali)
    // ============================================
    const langEN = document.getElementById('langEN');
    const langSO = document.getElementById('langSO');
    let currentLang = localStorage.getItem('lang') || 'en';

    const updateLangButtons = () => {
        if (currentLang === 'en') {
            langEN.classList.add('bg-gold', 'text-white');
            langEN.classList.remove('text-white/60');
            langSO.classList.remove('bg-gold', 'text-white');
            langSO.classList.add('text-white/60');
        } else {
            langSO.classList.add('bg-gold', 'text-white');
            langSO.classList.remove('text-white/60');
            langEN.classList.remove('bg-gold', 'text-white');
            langEN.classList.add('text-white/60');
        }
    };

    const setLanguage = (lang) => {
        currentLang = lang;
        localStorage.setItem('lang', lang);
        updateLangButtons();

        document.querySelectorAll('[data-en]').forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = text;
                } else {
                    el.textContent = text;
                }
            }
        });
    };

    // Apply saved language on load
    setLanguage(currentLang);

    langEN.addEventListener('click', () => {
        setLanguage('en');
    });

    langSO.addEventListener('click', () => {
        setLanguage('so');
    });

    // ============================================
    // Navbar Scroll Effect
    // ============================================
    const navbar = document.getElementById('navbar');
    const handleNavScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();

    // ============================================
    // Mobile Menu
    // ============================================
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileIcon = document.getElementById('mobileIcon');
    let mobileOpen = false;

    mobileToggle.addEventListener('click', () => {
        mobileOpen = !mobileOpen;
        if (mobileOpen) {
            mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
            mobileIcon.classList.replace('fa-bars', 'fa-xmark');
        } else {
            mobileMenu.style.maxHeight = '0';
            mobileIcon.classList.replace('fa-xmark', 'fa-bars');
        }
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.style.maxHeight = '0';
            mobileIcon.classList.replace('fa-xmark', 'fa-bars');
            mobileOpen = false;
        });
    });

    // ============================================
    // Active Nav Link on Scroll
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const setActiveNav = () => {
        const scrollPos = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('text-gold');
                    link.classList.add('text-white/80');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('text-gold');
                        link.classList.remove('text-white/80');
                    }
                });
            }
        });
    };
    window.addEventListener('scroll', setActiveNav, { passive: true });

    // ============================================
    // Scroll Reveal Animation
    // ============================================
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const revealPoint = windowHeight - 100;
            if (elementTop < revealPoint) {
                el.classList.add('revealed');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll, { passive: true });
    revealOnScroll(); // Run on load

    // ============================================
    // Menu Category Filter
    // ============================================
    const categoryButtons = document.querySelectorAll('.menu-category');
    const menuItems = document.querySelectorAll('.menu-item');

    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            menuItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                    item.style.display = 'block';
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ============================================
    // Floating Particles
    // ============================================
    const particleContainer = document.querySelector('.particle-container');
    if (particleContainer) {
        const createParticle = () => {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.width = (Math.random() * 4 + 2) + 'px';
            particle.style.height = particle.style.width;
            particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
            particle.style.animationDelay = (Math.random() * 5) + 's';
            particleContainer.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 20000);
        };

        // Create initial particles
        for (let i = 0; i < 20; i++) {
            setTimeout(createParticle, i * 300);
        }

        // Continuously create particles
        setInterval(createParticle, 1500);
    }

    // ============================================
    // Back to Top Button
    // ============================================
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.opacity = '1';
            backToTop.style.pointerEvents = 'auto';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.pointerEvents = 'none';
        }
    }, { passive: true });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ============================================
    // Reservation Form
    // ============================================
    const reservationForm = document.getElementById('reservationForm');
    const successModal = document.getElementById('successModal');
    const closeModal = document.getElementById('closeModal');

    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show success modal
        successModal.style.opacity = '1';
        successModal.style.pointerEvents = 'auto';
        successModal.querySelector('div').style.transform = 'scale(1)';

        // Reset form
        reservationForm.reset();
    });

    closeModal.addEventListener('click', () => {
        successModal.style.opacity = '0';
        successModal.style.pointerEvents = 'none';
        successModal.querySelector('div').style.transform = 'scale(0.9)';
    });

    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            closeModal.click();
        }
    });

    // ============================================
    // Smooth Scroll for Anchor Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80; // Account for fixed navbar
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // Parallax Effect on Hero
    // ============================================
    const heroContent = document.querySelector('.hero-content');
    window.addEventListener('scroll', () => {
        if (heroContent && window.scrollY < window.innerHeight) {
            const speed = 0.3;
            heroContent.style.transform = `translateY(${window.scrollY * speed}px)`;
            heroContent.style.opacity = 1 - (window.scrollY / window.innerHeight) * 0.8;
        }
    }, { passive: true });

    // ============================================
    // Counter Animation
    // ============================================
    const counters = document.querySelectorAll('.text-3xl.font-bold.text-gold');
    let counterAnimated = false;

    const animateCounters = () => {
        if (counterAnimated) return;
        const firstCounter = counters[0];
        if (!firstCounter) return;

        const rect = firstCounter.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            counterAnimated = true;
            counters.forEach(counter => {
                const text = counter.textContent;
                const number = parseFloat(text);
                const suffix = text.replace(/[0-9.]/g, '');
                const isFloat = text.includes('.');
                let current = 0;
                const increment = number / 60;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= number) {
                        counter.textContent = text;
                        clearInterval(timer);
                    } else {
                        counter.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
                    }
                }, 30);
            });
        }
    };
    window.addEventListener('scroll', animateCounters, { passive: true });

    // ============================================
    // Tilt Effect on Menu Cards (desktop only)
    // ============================================
    if (window.innerWidth > 1024) {
        document.querySelectorAll('.menu-item .group').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }

});
