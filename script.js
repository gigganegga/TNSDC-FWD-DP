// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
        // Close mobile menu after clicking a link
        document.getElementById('mobile-menu').classList.remove('open');
    });
});

// Mobile menu toggle with smooth transition
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});

// Typing effect for the hero title
const heroTitle = document.getElementById('hero-title');
const name = "Sanjay Kumar S";
let i = 0;
function typeWriter() {
    if (i < name.length) {
        heroTitle.textContent += name.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    } else {
        heroTitle.classList.remove('typing'); // Remove cursor after typing
    }
}

// Form submission logic with custom message box
const contactForm = document.getElementById('contactForm');
const messageBox = document.getElementById('messageBox');
const messageBoxText = document.getElementById('messageBoxText');
const closeMessageBoxBtn = document.getElementById('closeMessageBox');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); 
    
    const message = document.getElementById('message').value;
    
    if (message.trim() !== '') {
        console.log("Message received:", message);
        messageBoxText.textContent = "Thank you for your message! It has been noted.";
        messageBox.classList.add('show');
        document.getElementById('message').value = '';
        document.getElementById('email').value = '';
    } else {
        messageBoxText.textContent = "Please enter a message before sending.";
        messageBox.classList.add('show');
    }
});

closeMessageBoxBtn.addEventListener('click', function() {
    messageBox.classList.remove('show');
});

// Close message box when clicking outside of it
window.addEventListener('click', (event) => {
    if (event.target === messageBox) {
        messageBox.classList.remove('show');
    }
});

// Night mode logic
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

function initializeTheme() {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
        document.body.classList.add('dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        document.body.classList.remove('dark');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    if (document.body.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        localStorage.setItem('theme', 'light');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});

// Particle effect logic
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
const particleCount = 25;
const particleSize = 3;
const particleSpeed = 2;

// Resize canvas to window size and redraw on resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

function createParticles(x, y) {
    for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * particleSpeed + 0.5;
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;
        const color = document.body.classList.contains('dark') ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.8)';
        
        particles.push({
            x,
            y,
            vx,
            vy,
            size: particleSize,
            opacity: 1,
            color
        });
    }
}

function updateParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.opacity -= 0.02; // Fade out effect
        p.size -= 0.05; // Shrink effect
        
        if (p.opacity <= 0 || p.size <= 0) {
            particles.splice(i, 1);
        }
    }
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace('0.8', p.opacity);
        ctx.fill();
        ctx.closePath();
    }
}

function animateParticles() {
    updateParticles();
    drawParticles();
    requestAnimationFrame(animateParticles);
}

// Add the typing class and start the effect on load
window.onload = () => {
    heroTitle.classList.add('typing');
    typeWriter();
    // Also initialize theme and particles on load
    initializeTheme();
    
    // Re-render particle canvas on window load to ensure it's the correct size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Start the particle animation loop after the canvas is initialized
    animateParticles();
};

// Event listener for particle creation on click
document.addEventListener('click', (e) => {
    createParticles(e.clientX, e.clientY);
});