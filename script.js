/**
 * EL TIGRE BLOG — JavaScript Effects
 * Modern particle system, scroll animations, typing effect, and more.
 */

// =========================================
// PARTICLE SYSTEM
// =========================================
class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: null, y: null, radius: 150 };
        this.colors = ['#ff2d55', '#ff6b35', 'rgba(255,45,85,0.5)', 'rgba(255,107,53,0.5)'];
        this.init();
        this.animate();
        this.setupEvents();
    }

    init() {
        this.resize();
        const count = Math.min(80, Math.floor(window.innerWidth / 15));
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 0.5,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                color: this.colors[Math.floor(Math.random() * this.colors.length)],
                opacity: Math.random() * 0.5 + 0.1
            });
        }
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    setupEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.particles = [];
            this.init();
        });

        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        window.addEventListener('mouseout', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach((p, i) => {
            // Move
            p.x += p.speedX;
            p.y += p.speedY;

            // Bounce off edges
            if (p.x < 0 || p.x > this.canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.speedY *= -1;

            // Mouse interaction
            if (this.mouse.x !== null) {
                const dx = p.x - this.mouse.x;
                const dy = p.y - this.mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < this.mouse.radius) {
                    const force = (this.mouse.radius - dist) / this.mouse.radius;
                    p.x += dx * force * 0.03;
                    p.y += dy * force * 0.03;
                }
            }

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = p.opacity;
            this.ctx.fill();
            this.ctx.globalAlpha = 1;

            // Connect nearby particles
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(255, 45, 85, ${0.15 * (1 - dist / 120)})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}

// =========================================
// TYPING EFFECT
// =========================================
class TypingEffect {
    constructor(elementId, words, speed = 80, pauseDuration = 2000) {
        this.el = document.getElementById(elementId);
        if (!this.el) return;
        this.words = words;
        this.speed = speed;
        this.pauseDuration = pauseDuration;
        this.wordIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.type();
    }

    type() {
        const currentWord = this.words[this.wordIndex];
        const typeSpeed = this.isDeleting ? this.speed / 2 : this.speed;

        if (this.isDeleting) {
            this.el.textContent = currentWord.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.el.textContent = currentWord.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        if (!this.isDeleting && this.charIndex === currentWord.length) {
            this.isDeleting = true;
            setTimeout(() => this.type(), this.pauseDuration);
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.wordIndex = (this.wordIndex + 1) % this.words.length;
            setTimeout(() => this.type(), 500);
        } else {
            setTimeout(() => this.type(), typeSpeed);
        }
    }
}

// =========================================
// SCROLL REVEAL
// =========================================
class ScrollReveal {
    constructor() {
        this.items = document.querySelectorAll('.reveal-item');
        if (!this.items.length) return;
        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        this.observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );
        this.items.forEach((item) => this.observer.observe(item));
    }
}

// =========================================
// COUNTER ANIMATION
// =========================================
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number');
        if (!this.counters.length) return;
        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        this.animate(entry.target);
                        this.observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );
        this.counters.forEach((c) => this.observer.observe(c));
    }

    animate(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 2000;
        const start = performance.now();

        const step = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
    }
}

// =========================================
// MOBILE MENU
// =========================================
class MobileMenu {
    constructor() {
        this.toggle = document.getElementById('navToggle');
        this.menu = document.getElementById('mobileMenu');
        if (!this.toggle || !this.menu) return;
        this.isOpen = false;
        this.toggle.addEventListener('click', () => this.toggleMenu());
        this.menu.querySelectorAll('.mobile-link').forEach((link) => {
            link.addEventListener('click', () => this.closeMenu());
        });
    }

    toggleMenu() {
        this.isOpen = !this.isOpen;
        this.menu.classList.toggle('active', this.isOpen);
        this.toggle.setAttribute('aria-expanded', this.isOpen);
        document.body.style.overflow = this.isOpen ? 'hidden' : '';
    }

    closeMenu() {
        this.isOpen = false;
        this.menu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// =========================================
// MOUSE PARALLAX (Hero visual elements)
// =========================================
class MouseParallax {
    constructor() {
        this.el = document.getElementById('heroVisual');
        if (!this.el) return;
        this.orb = this.el.querySelectorAll('.orb');
        this.floatingCards = this.el.querySelectorAll('.floating-card');
        window.addEventListener('mousemove', (e) => this.move(e));
    }

    move(e) {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const deltaX = (clientX - centerX) / centerX;
        const deltaY = (clientY - centerY) / centerY;

        this.orb.forEach((orb, i) => {
            const depth = (i + 1) * 15;
            orb.style.transform = `translate(${deltaX * depth}px, ${deltaY * depth}px)`;
        });

        this.floatingCards.forEach((card, i) => {
            const depth = (i + 1) * 8;
            card.style.transform = `translate(${deltaX * -depth}px, ${deltaY * -depth}px)`;
        });
    }
}

// =========================================
// NAV SCROLL EFFECT
// =========================================
class NavScroll {
    constructor() {
        this.nav = document.querySelector('.glass-nav');
        if (!this.nav) return;
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                this.nav.style.background = 'rgba(0, 0, 0, 0.9)';
                this.nav.style.borderBottomColor = 'rgba(255, 45, 85, 0.3)';
            } else {
                this.nav.style.background = 'rgba(0, 0, 0, 0.6)';
                this.nav.style.borderBottomColor = 'var(--glass-border)';
            }
        });
    }
}

// =========================================
// SMOOTH ANCHOR LINKS
// =========================================
class SmoothAnchors {
    constructor() {
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }
}

// =========================================
// GSAP ANIMATIONS (Enhanced with GSAP CDN)
// =========================================
function initGSAP() {
    if (typeof gsap === 'undefined') return;

    // Hero title animation
    gsap.from('.hero-title', {
        opacity: 0,
        y: 80,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.3
    });

    // Hero badge
    gsap.from('.hero-badge', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1
    });

    // Floating cards stagger
    gsap.from('.floating-card', {
        opacity: 0,
        scale: 0.5,
        rotation: -10,
        duration: 1,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        delay: 0.5
    });

    // Cards section
    gsap.utils.toArray('.main-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
            },
            opacity: 0,
            y: 60,
            rotateX: 15,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out'
        });
    });

    // Review cards
    gsap.utils.toArray('.review-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
            },
            opacity: 0,
            y: 50,
            duration: 0.7,
            delay: i * 0.15,
            ease: 'power3.out'
        });
    });

    // CTA
    gsap.from('.cta-content', {
        scrollTrigger: {
            trigger: '.cta-content',
            start: 'top 80%',
        },
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'power3.out'
    });
}

// =========================================
// INIT ALL
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    // Load GSAP from CDN if not present
    if (typeof gsap === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
        script.onload = () => {
            const scrollTriggerScript = document.createElement('script');
            scrollTriggerScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js';
            scrollTriggerScript.onload = initGSAP;
            document.head.appendChild(scrollTriggerScript);
        };
        document.head.appendChild(script);
    } else {
        initGSAP();
    }

    // Core systems
    new ParticleSystem('particles-canvas');
    new TypingEffect('typingText', [
        'Desarrollador de Software',
        'Contador de Historias',
        'Guía Tecnológico',
        'Creador de Experiencias',
        'Entusiasta del Código'
    ], 60, 2500);
    new ScrollReveal();
    new CounterAnimation();
    new MobileMenu();
    new MouseParallax();
    new NavScroll();
    new SmoothAnchors();
});

// =========================================
// CONSOLE EASTER EGG
// =========================================
console.log('%c🐯 El Tigre Blog', 'font-size: 24px; font-weight: bold; color: #ff2d55;');
console.log('%cModerno, rápido y listo para deploy.', 'font-size: 14px; color: #888;');
