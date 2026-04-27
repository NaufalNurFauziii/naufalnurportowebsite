// ========== TYPING EFFECT ==========
const roles = ["Web Developer", "UI/UX Enthusiast", "IT Consultant", "QA Engineer",  "Sarjana Komputer", "Problem Solver"];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedElement = document.getElementById("typedOutput");

function typeEffect() {
    if (!typedElement) return;
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typedElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }
    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1800);
        return;
    }
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 300);
        return;
    }
    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

// ========== DARK MODE ==========
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });
}

// ========== MOBILE MENU ==========
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');
if (menuIcon && navLinks) {
    menuIcon.addEventListener('click', () => navLinks.classList.toggle('active'));
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('active'));
    });
}

// ========== SCROLL REVEAL ==========
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ========== CONTACT FORM SIMULASI ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name')?.value.trim();
        const email = document.getElementById('email')?.value.trim();
        const message = document.getElementById('message')?.value.trim();
        if (!name || !email || !message) {
            alert("Harap lengkapi semua field!");
            return;
        }
        if (!email.includes('@')) {
            alert("Email tidak valid!");
            return;
        }
        alert(`Terima kasih ${name}, pesan Anda telah terkirim! Saya akan membalas ke ${email} segera.`);
        contactForm.reset();
    });
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========== INITIALIZE ==========
document.addEventListener('DOMContentLoaded', () => {
    typeEffect();
});