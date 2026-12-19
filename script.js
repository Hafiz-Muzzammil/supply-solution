// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu — dropdown waale links ko choro
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        // Agar link dropdown ke andar span mein hai to band mat karo
        if (link.closest('.dropdown > span')) return;
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hero-dots .dot');
const heroArrowLeft = document.querySelector('.hero-arrow-left');
const heroArrowRight = document.querySelector('.hero-arrow-right');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Auto play hero slider
let heroInterval = setInterval(nextSlide, 5000);

// Hero arrow controls
heroArrowRight.addEventListener('click', () => {
    nextSlide();
    resetHeroInterval();
});

heroArrowLeft.addEventListener('click', () => {
    prevSlide();
    resetHeroInterval();
});

// Hero dots controls
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
        resetHeroInterval();
    });
});

function resetHeroInterval() {
    clearInterval(heroInterval);
    heroInterval = setInterval(nextSlide, 5000);
}

/* ================================================
   LUXURY PRODUCT LINES — JAVASCRIPT
   ================================================ */

(function () {
    'use strict';

    /* ── Elements ── */
    const track       = document.getElementById('carouselTrack');
    const prevBtn     = document.getElementById('prevBtn');
    const nextBtn     = document.getElementById('nextBtn');
    const dots        = document.querySelectorAll('.carousel-dots .dot');
    const slides      = document.querySelectorAll('.carousel-slide');

    if (!track || !slides.length) return;

    /* ── State ── */
    let currentIndex  = 0;
    const total       = slides.length;
    let autoTimer     = null;
    const AUTO_DELAY  = 4500;

    /* ── Core: move to slide ── */
    function goTo(index) {
        /* Wrap around */
        if (index >= total) index = 0;
        if (index < 0)      index = total - 1;

        currentIndex = index;

        /* Slide the track */
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        /* Update dots */
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    /* ── Auto-play ── */
    function startAuto() {
        stopAuto();
        autoTimer = setInterval(() => goTo(currentIndex + 1), AUTO_DELAY);
    }

    function stopAuto() {
        if (autoTimer) {
            clearInterval(autoTimer);
            autoTimer = null;
        }
    }

    function resetAuto() {
        stopAuto();
        startAuto();
    }

    /* ── Button clicks ── */
    prevBtn.addEventListener('click', () => { goTo(currentIndex - 1); resetAuto(); });
    nextBtn.addEventListener('click', () => { goTo(currentIndex + 1); resetAuto(); });

    /* ── Dot clicks ── */
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => { goTo(i); resetAuto(); });
    });

    /* ── Pause on hover ── */
    const outerEl = document.querySelector('.carousel-outer');
    if (outerEl) {
        outerEl.addEventListener('mouseenter', stopAuto);
        outerEl.addEventListener('mouseleave', startAuto);
    }

    /* ── Touch / swipe support ── */
    let touchStartX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        const delta = touchStartX - e.changedTouches[0].clientX;
        const threshold = 50;

        if (delta >  threshold) { goTo(currentIndex + 1); resetAuto(); }
        if (delta < -threshold) { goTo(currentIndex - 1); resetAuto(); }
    }, { passive: true });

    /* ── Mouse drag support ── */
    let isDragging = false;
    let dragStartX = 0;

    track.addEventListener('mousedown', (e) => {
        isDragging = true;
        dragStartX = e.clientX;
        stopAuto();
    });

    document.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;

        const delta = dragStartX - e.clientX;
        const threshold = 60;

        if (delta >  threshold) goTo(currentIndex + 1);
        if (delta < -threshold) goTo(currentIndex - 1);

        startAuto();
    });

    /* ── Keyboard support (when section focused) ── */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft')  { goTo(currentIndex - 1); resetAuto(); }
        if (e.key === 'ArrowRight') { goTo(currentIndex + 1); resetAuto(); }
    });

    /* ── Init ── */
    goTo(0);
    startAuto();

})();
// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
    
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    if (window.pageYOffset > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});


// Notification Function
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.market-text, .market-images, .product-card, .stat-item, .client-logo, .testimonial-card, .partnership-content, .partnership-image').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Animated Counter for Statistics
function animateCounter(element, target, duration = 2000) {
    const increment = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.statistics-banner');
if (statsSection) statsObserver.observe(statsSection);

// Scroll Reveal Animations
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

const animateElements = document.querySelectorAll('.profile-content, .profile-image, .team-card, .vm-card, .value-item');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

const valueItems = document.querySelectorAll('.value-item');
valueItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
});

// Add loading animation on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Parallax Effect for Background Images
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.services, .statistics');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.backgroundPositionY = -(scrolled * speed) + 'px';
    });
});

// Product Card Hover Effect Enhancement
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Lazy Loading for Images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add active state to navigation based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// Add hover effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Console message
console.log('%cSupply Solutions', 'color: #c9a55c; font-size: 24px; font-weight: bold;');
console.log('%cPremium Quality Since 1945', 'color: #1a2332; font-size: 14px;');


// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

console.log('%cHotel Supplies - Naveed Textiles', 'color: #c9a55c; font-size: 20px; font-weight: bold;');
console.log('%cQuality Products for Hospitality Services', 'color: #1a2332; font-size: 14px;');

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");
    if (!form) return;

    const notification = document.getElementById("formNotification");

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const submitBtn = form.querySelector(".btn-submit");
        submitBtn.disabled = true;
        submitBtn.innerText = "Sending...";

        try {
            const formData = new FormData(form);

            const response = await fetch(form.action, {
                method: "POST",
                body: formData,
                headers: { "Accept": "application/json" }
            });

            if (response.ok) {
                notification.innerHTML =
                    "<p class='success-msg'>Message sent successfully!</p>";
                form.reset();
            } else {
                const data = await response.json();
                notification.innerHTML =
                    "<p class='error-msg'>" +
                    (data?.errors?.[0]?.message || "Something went wrong!") +
                    "</p>";
            }

        } catch (err) {
            notification.innerHTML =
                "<p class='error-msg'>Network error</p>";
        }

        submitBtn.disabled = false;
        submitBtn.innerText = "Send Request";
    });

});

// ── MOBILE DROPDOWN — FINAL CLEAN VERSION ──
document.querySelectorAll('.dropdown > span').forEach(function(trigger) {
    trigger.addEventListener('click', function (e) {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            e.stopPropagation();

            const dropdown = this.closest('.dropdown');
            const isOpen = dropdown.classList.contains('open');

            document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('open'));

            if (!isOpen) {
                dropdown.classList.add('open');
            }
        }
    });
});



// Bahar click karne par dropdown band ho
document.addEventListener('click', function (e) {
    if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('open'));
    }
});

// Nav menu bahar click par band ho
document.addEventListener('click', function (e) {
    if (navMenu && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});


// About Section Scroll Animation
document.querySelectorAll('.about-text-content, .image-stack').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});


// Testimonial section scroll animation
(function () {
    const testimonialImage   = document.querySelector('.testimonial-image');
    const testimonialContent = document.querySelector('.testimonial-content');

    if (!testimonialImage || !testimonialContent) return;

    // Start hidden
    [testimonialImage, testimonialContent].forEach((el, i) => {
        el.style.opacity    = '0';
        el.style.transform  = i === 0 ? 'translateX(-30px)' : 'translateX(30px)';
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                testimonialImage.style.opacity   = '1';
                testimonialImage.style.transform = 'translateX(0)';
                testimonialContent.style.opacity   = '1';
                testimonialContent.style.transform = 'translateX(0)';
                observer.disconnect();
            }
        });
    }, { threshold: 0.15 });

    const section = document.querySelector('.testimonials');
    if (section) observer.observe(section);
})();

window.addEventListener('scroll', () => {
    const servicesSection = document.querySelector('.services-parallax');
    
    if (servicesSection) {
        const scrolled = window.pageYOffset;
        const sectionTop = servicesSection.offsetTop;
        const sectionHeight = servicesSection.offsetHeight;
        
        // Only apply parallax when section is in view
        if (scrolled + window.innerHeight > sectionTop && scrolled < sectionTop + sectionHeight) {
            const parallaxSpeed = 0.3;
            const yPos = -(scrolled - sectionTop) * parallaxSpeed;
            servicesSection.style.backgroundPositionY = `${yPos}px`;
        }
    }
});

// ─── BUTTON HOVER EFFECT ENHANCEMENT ───
const servicesBtn = document.querySelector('.btn-services');
if (servicesBtn) {
    servicesBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    servicesBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
}


// ─── FADE IN ANIMATION ON SCROLL ───
const servicesObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
});

const servicesContent = document.querySelector('.services-content');
if (servicesContent) {
    servicesContent.style.opacity = '0';
    servicesContent.style.transform = 'translateY(30px)';
    servicesContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    servicesObserver.observe(servicesContent);
}

