/* ============================================
   SUMO PARTY RENTALS - MAIN JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    // Hide loader after page loads
    window.addEventListener('load', function() {
        setTimeout(function() {
            var loader = document.querySelector('.loader-wrapper');
            if (loader) {
                loader.classList.add('hidden');
            }
        }, 1000);
    });

    initializeNavigation();
    initializeScrollEffects();
    initializeCounters();
    initializeTestimonialSlider();
    initializeFormValidation();
    initializeScrollToTop();
}

// Navigation
function initializeNavigation() {
    var navbar = document.getElementById('navbar');
    var hamburger = document.getElementById('hamburger');
    var navMenu = document.getElementById('navMenu');
    var navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateScrollProgress();
    });

    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close mobile menu on link click
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            if (hamburger) hamburger.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll progress bar
function updateScrollProgress() {
    var windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var scrolled = (window.scrollY / windowHeight) * 100;
    var progressBar = document.querySelector('.scroll-progress');
    if (progressBar) {
        progressBar.style.width = scrolled + '%';
    }
}

// Scroll reveal effects
function initializeScrollEffects() {
    var observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll, .stagger-animation').forEach(function(el) {
        observer.observe(el);
    });
}

// Counter animations
function initializeCounters() {
    var counters = document.querySelectorAll('.stat-number');
    var observerOptions = { threshold: 0.5 };

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);

    counters.forEach(function(counter) {
        observer.observe(counter);
    });
}

function animateCounter(element) {
    var target = parseInt(element.getAttribute('data-target'));
    var duration = 2000;
    var step = target / (duration / 16);
    var current = 0;

    function updateCounter() {
        current += step;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }

    updateCounter();
}

// Testimonial slider
function initializeTestimonialSlider() {
    var prevBtn = document.querySelector('.testimonial-prev');
    var nextBtn = document.querySelector('.testimonial-next');
    var cards = document.querySelectorAll('.testimonial-card');
    var currentIndex = 0;

    function showTestimonial(index) {
        if (window.innerWidth <= 768) {
            cards.forEach(function(card, i) {
                card.style.display = i === index ? 'block' : 'none';
            });
        } else {
            cards.forEach(function(card) {
                card.style.display = 'block';
            });
        }
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentIndex = (currentIndex - 1 + cards.length) % cards.length;
            showTestimonial(currentIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % cards.length;
            showTestimonial(currentIndex);
        });
    }

    showTestimonial(currentIndex);

    window.addEventListener('resize', function() {
        showTestimonial(currentIndex);
    });
}

// Form validation
function initializeFormValidation() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        var formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            eventType: document.getElementById('eventType').value,
            eventDate: document.getElementById('eventDate').value,
            location: document.getElementById('location').value,
            guests: document.getElementById('guests').value,
            message: document.getElementById('message').value
        };

        var submitBtn = form.querySelector('button[type="submit"]');
        var originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Simulate sending (replace with actual submission)
        setTimeout(function() {
            alert('Thank you! We\'ll get back to you within 2 hours.');
            form.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Optional: Open WhatsApp with the inquiry
            var whatsappMessage = 'New Event Inquiry:%0A' +
                'Name: ' + formData.name + '%0A' +
                'Phone: ' + formData.phone + '%0A' +
                'Event: ' + formData.eventType + '%0A' +
                'Date: ' + formData.eventDate + '%0A' +
                'Location: ' + formData.location + '%0A' +
                'Guests: ' + formData.guests + '%0A' +
                'Message: ' + formData.message;
            
            // Uncomment the line below to auto-open WhatsApp
            // window.open('https://wa.me/254798978459?text=' + whatsappMessage, '_blank');
        }, 2000);
    });
}

// Scroll to top button
function initializeScrollToTop() {
    var scrollTopBtn = document.getElementById('scrollTop');
    if (!scrollTopBtn) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Console branding
console.log('%c🎉 SUMO PARTY RENTALS 🎉', 'font-size: 24px; font-weight: bold; color: #FFD700; text-shadow: 2px 2px 4px #000;');
console.log('%cPremium Event Entertainment in Kenya', 'font-size: 14px; color: #b8b8b8;');
console.log('%cCall: 0798 978 459', 'font-size: 12px; color: #25D366;');