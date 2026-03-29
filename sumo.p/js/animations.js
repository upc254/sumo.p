/* ============================================
   SUMO PARTY RENTALS - ANIMATIONS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
});

function initializeAnimations() {
    initializeScrollReveal();
    initializeHoverEffects();
    initializeParticles();
}

// Scroll reveal for cards
function initializeScrollReveal() {
    var elements = document.querySelectorAll('.service-card, .package-card, .event-card, .gallery-item, .testimonial-card, .stat-box, .feature-item');

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry, index) {
            if (entry.isIntersecting) {
                setTimeout(function() {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(function(el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Hover effects for cards
function initializeHoverEffects() {
    var cards = document.querySelectorAll('.service-card, .package-card, .event-card');

    cards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Button ripple effect
    var buttons = document.querySelectorAll('.btn');

    buttons.forEach(function(button) {
        button.addEventListener('click', function(e) {
            var ripple = document.createElement('span');
            ripple.classList.add('ripple');

            var rect = this.getBoundingClientRect();
            var size = Math.max(rect.width, rect.height);

            ripple.style.width = size + 'px';
            ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

            this.appendChild(ripple);

            setTimeout(function() {
                ripple.remove();
            }, 600);
        });
    });
}

// Particle effects in hero
function initializeParticles() {
    var particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    var colors = ['#FFD700', '#667eea', '#00F0FF', '#FF006E'];

    for (var i = 0; i < 30; i++) {
        createParticle(particlesContainer, colors);
    }
}

function createParticle(container, colors) {
    var particle = document.createElement('div');
    var size = Math.random() * 4 + 2;

    particle.style.position = 'absolute';
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.opacity = '0.5';
    particle.style.animation = 'float ' + (Math.random() * 10 + 10) + 's ease-in-out infinite';
    particle.style.animationDelay = Math.random() * 5 + 's';

    container.appendChild(particle);
}