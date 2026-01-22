/* Navigation & Scroll Effects */
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky Header
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show');
    });
}

if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show');
    });
}

// Close menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
        
        // Active Link State
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

/* Simple Parallax Effect */
const parallaxBgs = document.querySelectorAll('.parallax-bg');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    parallaxBgs.forEach(bg => {
        const speed = 0.5;
        // Calculate offset based on section position relative to viewport could be better
        // but for fixed/absolute bg, simple translation works if constrained
        // Simple distinct parallax logic:
        const parent = bg.parentElement;
        const parentTop = parent.offsetTop;
        const parentHeight = parent.offsetHeight;
        
        if (scrollY + window.innerHeight > parentTop && scrollY < parentTop + parentHeight) {
            const yPos = (scrollY - parentTop) * speed;
            bg.style.transform = `translateY(${yPos}px)`;
        }
    });
});

/* Chat Widget Toggle */
const chatToggle = document.getElementById('chat-toggle');
const chatWidget = document.getElementById('chat-widget');
const chatClose = document.getElementById('chat-close');

if (chatToggle) {
    chatToggle.addEventListener('click', () => {
        chatWidget.classList.toggle('active');
    });
}

if (chatClose) {
    chatClose.addEventListener('click', () => {
        chatWidget.classList.remove('active');
    });
}

// Fade Up Animation on Scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-ui');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add animation classes to elements you want to animate
// This is a placeholder for future enhancements
