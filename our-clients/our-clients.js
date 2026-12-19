// Image Slider/Carousel
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = n;
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function startSlideshow() {
    slideInterval = setInterval(nextSlide, 4000);
}

function stopSlideshow() {
    clearInterval(slideInterval);
}

// Initialize slideshow
if (slides.length > 0) {
    showSlide(0);
    startSlideshow();
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopSlideshow();
            showSlide(index);
            startSlideshow();
        });
    });
    
    // Pause on hover
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopSlideshow);
        sliderContainer.addEventListener('mouseleave', startSlideshow);
    }
}

function showNotification(message, type) {
    if (formNotification) {
        formNotification.textContent = message;
        formNotification.className = `form-notification ${type}`;
        
        setTimeout(() => {
            formNotification.className = 'form-notification';
        }, 5000);
    }
}

// Smooth Scroll for Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.intro-text, .journey-content, .testimonial-card, .logo-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Navbar Scroll Effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Enquiry Button Click
const enquiryBtn = document.querySelector('.enquiry-btn');
if (enquiryBtn) {
    enquiryBtn.addEventListener('click', () => {
        const contactSection = document.querySelector('.contact-section');
        if (contactSection) {
            contactSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Logo Cards Lazy Load Effect
const logoCards = document.querySelectorAll('.logo-card');
const logoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 50);
            logoObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

logoCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    logoObserver.observe(card);
});

// Page Load Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");
    const notification = document.getElementById("formNotification");

    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // 🔥 stop redirect

        const submitBtn = form.querySelector(".submit-btn");
        submitBtn.disabled = true;
        submitBtn.innerText = "Sending...";

        const formData = new FormData(form);

        fetch(form.action, {
            method: "POST",
            body: formData,
            headers: {
                "Accept": "application/json"
            }
        })
        .then(response => {
            if (response.ok) {
                notification.innerHTML = "Message sent successfully!";
                notification.style.color = "green";
                form.reset();
            } else {
                notification.innerHTML = "Something went wrong. Please try again.";
                notification.style.color = "red";
            }
        })
        .catch(() => {
            notification.innerHTML = "Network error. Please check connection.";
            notification.style.color = "red";
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.innerText = "Send Request";
        });

    });

});


// Console Branding
console.log('%cSupply Solutions - Our Clients', 'color: #c9a55c; font-size: 20px; font-weight: bold;');
console.log('%cQuality Hospitality Textiles', 'color: #1a3a4a; font-size: 14px;');


document.addEventListener('DOMContentLoaded', function() {
  var burger = document.querySelector('.hamburger');
  var menu = document.querySelector('.nav-menu');
  if (!burger || !menu) return;

  burger.addEventListener('click', function(e) {
    e.stopPropagation();
    burger.classList.toggle('active');
    menu.classList.toggle('active');
  });

  // Dropdown — is page mein <a> hai
  document.querySelectorAll('.dropdown > a').forEach(function(link) {
    link.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        e.stopPropagation();
        var drop = link.closest('.dropdown');
        document.querySelectorAll('.dropdown.open').forEach(function(d) {
          if (d !== drop) d.classList.remove('open');
        });
        drop.classList.toggle('open');
      }
    });
  });

  menu.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 768 && !link.closest('.dropdown')) {
        burger.classList.remove('active');
        menu.classList.remove('active');
      }
    });
  });

  document.addEventListener('click', function(e) {
    if (!menu.contains(e.target) && !burger.contains(e.target)) {
      menu.classList.remove('active');
      burger.classList.remove('active');
    }
  });
});


// ============================================================
//  TRANSLATIONS  —  Our Clients Page  |  EN | AR
//  Is code ko apni our-clients.js ke END mein paste karo
// ============================================================


// ============================================================
//  NAVBAR RTL FIX
// ============================================================
(function () {
    const style = document.createElement('style');
    style.textContent = `
        .nav-wrapper { direction: ltr !important; }
        [dir="rtl"] .dropdown-menu { right: auto !important; left: 0 !important; text-align: right !important; }
    `;
    document.head.appendChild(style);
})();

// ============================================================
//  Core Translation Engine
// ============================================================
let currentLang = localStorage.getItem('ss_lang') || 'en';

