// script.js

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    gsap.to(loader, {
        opacity: 0,
        duration: 1,
        delay: 0.5,
        onComplete: () => {
            loader.style.display = 'none';
            initHeroAnimations();
        }
    });
});

// Cursor personalizado
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
const interactables = document.querySelectorAll('a, button, input, select, .cursor-pointer');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    if(cursorDot) {
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
    }
    if(cursorOutline) {
        gsap.to(cursorOutline, { x: posX, y: posY, duration: 0.15, ease: "power2.out" });
    }
});

interactables.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// Efecto Navbar y cierre de Menú Móvil correcto
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('nav-scrolled');
    } else {
        navbar.classList.remove('nav-scrolled');
    }
});

const mobileBtn = document.getElementById('mobile-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');
let isMenuOpen = false;

mobileBtn.addEventListener('click', () => {
    isMenuOpen = !isMenuOpen;
    mobileMenu.style.transform = isMenuOpen ? 'translateX(0)' : 'translateX(100%)';
    mobileBtn.innerHTML = isMenuOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

// Al hacer clic en un enlace móvil, llevar a la sección y cerrar el menú
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        isMenuOpen = false;
        mobileMenu.style.transform = 'translateX(100%)';
        mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Animaciones GSAP
gsap.registerPlugin(ScrollTrigger);

function initHeroAnimations() {
    gsap.from('.hero-content h2', { y: 30, opacity: 0, duration: 1, ease: 'power3.out' });
    gsap.from('.hero-content h1', { y: 50, opacity: 0, duration: 1.2, delay: 0.2, ease: 'power3.out' });
    gsap.from('.hero-content p', { y: 30, opacity: 0, duration: 1, delay: 0.4, ease: 'power3.out' });
    gsap.from('.hero-content a', { y: 20, opacity: 0, duration: 1, delay: 0.6, ease: 'power3.out' });
}

gsap.to('.parallax-bg', {
    yPercent: 30, ease: "none",
    scrollTrigger: { trigger: "#inicio", start: "top top", end: "bottom top", scrub: true }
});

const revealElements = document.querySelectorAll('.gs-reveal');
revealElements.forEach((el, i) => {
    gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
        y: 60, opacity: 0, duration: 0.8, ease: "power3.out"
    });
});

// Animación de conteo de números (Sobre Nosotros)
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    ScrollTrigger.create({
        trigger: counter,
        start: "top 80%",
        once: true,
        onEnter: () => {
            const target = +counter.getAttribute('data-target');
            gsap.to(counter, {
                innerHTML: target,
                duration: 2,
                snap: { innerHTML: 1 },
                ease: "power1.out"
            });
        }
    });
});

// Formulario
const form = document.getElementById('booking-form');
const successMsg = document.getElementById('success-msg');

if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        
        btn.innerText = 'Procesando...';
        btn.classList.add('opacity-70');
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.classList.remove('opacity-70');
            successMsg.classList.remove('hidden');
            form.reset();
            setTimeout(() => successMsg.classList.add('hidden'), 5000);
        }, 1500);
    });
}