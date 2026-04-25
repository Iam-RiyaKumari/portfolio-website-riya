// Typing Animation
const typingElement = document.querySelector('.typing');
const text = 'Security Analyst';
let index = 0;

function typeWriter() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    }
}

// Smooth Scrolling
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
    });
});

// Mobile Menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Skill Search
function searchSkill(skill) {
    const query = encodeURIComponent(skill + ' definition');
    window.open(`https://www.google.com/search?q=${query}`, '_blank');
}

// Contact Form
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // Static form - just show alert
    alert('Thank you for your message! (This is a static form - no backend configured)');
    this.reset();
});

// AOS Initialization
AOS.init({
    duration: 1000,
    once: true,
});

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside the modal-content
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (modal.style.display === 'block') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
});

// Certificate Modal Functions
function openCertModal(certId) {
    const modal = document.getElementById(certId + '-modal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeCertModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close certificate modal when clicking outside the modal-content
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('cert-modal')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close certificate modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const certModals = document.querySelectorAll('.cert-modal');
        certModals.forEach(modal => {
            if (modal.style.display === 'block') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
});

// Start typing animation
window.addEventListener('load', () => {
    setTimeout(typeWriter, 1000);
});

