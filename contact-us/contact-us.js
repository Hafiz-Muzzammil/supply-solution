// ==================== //
// Mobile Menu Toggle
// ==================== //

const mobileToggle = document.querySelector('.mobile-toggle');
const mainNav = document.querySelector('.main-nav');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            mobileToggle.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileToggle.contains(e.target) && !mainNav.contains(e.target)) {
            mainNav.classList.remove('active');
            mobileToggle.classList.remove('active');
        }
    });
}

// ==================== //
// Form Validation & Submission
// ==================== //

const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formNotification = document.getElementById('formNotification');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            organization: document.getElementById('organization').value.trim(),
            title: document.getElementById('title').value.trim(),
            message: document.getElementById('message').value.trim()
        };
        
        // Validate form
        if (!validateForm(formData)) {
            return;
        }
        
        // Show loading state
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        submitBtn.style.cursor = 'not-allowed';
        
        // Simulate form submission (replace with actual API call)
        try {
            await simulateFormSubmission(formData);
            
            // Success
            showNotification('success', 'Thank you! Your message has been sent successfully. We will contact you soon.');
            contactForm.reset();
            
            // Scroll to notification
            formNotification.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
        } catch (error) {
            // Error
            showNotification('error', 'Oops! Something went wrong. Please try again later or contact us directly.');
        } finally {
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
            submitBtn.style.cursor = 'pointer';
        }
    });
}

// Form validation function
function validateForm(data) {
    // Name validation
    if (data.name.length < 2) {
        showNotification('error', 'Please enter a valid name (at least 2 characters).');
        document.getElementById('name').focus();
        return false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('error', 'Please enter a valid email address.');
        document.getElementById('email').focus();
        return false;
    }
    
    // Phone validation
    const phoneRegex = /^[\d\s\+\-\(\)]+$/;
    if (!phoneRegex.test(data.phone) || data.phone.length < 8) {
        showNotification('error', 'Please enter a valid phone number (at least 8 digits).');
        document.getElementById('phone').focus();
        return false;
    }
    
    // Message validation
    if (data.message.length < 10) {
        showNotification('error', 'Please enter a message (at least 10 characters).');
        document.getElementById('message').focus();
        return false;
    }
    
    return true;
}

// Show notification
function showNotification(type, message) {
    formNotification.className = `form-notification ${type}`;
    formNotification.textContent = message;
    
    // Auto-hide after 6 seconds
    setTimeout(() => {
        formNotification.className = 'form-notification';
    }, 6000);
}

// Simulate form submission (replace with actual API call)
function simulateFormSubmission(data) {
    return new Promise((resolve) => {
        console.log('Form submitted:', data);
        setTimeout(resolve, 1500);
    });
}

// ==================== //
// Input Focus Animations
// ==================== //

const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.01)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// ==================== //
// Smooth Scroll
// ==================== //

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#facebook' && href !== '#messenger') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ==================== //
// Header Scroll Effect
// ==================== //

let lastScroll = 0;
const header = document.querySelector('.main-header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        header.style.boxShadow = 'none';
    } else {
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.15)';
    }
    
    lastScroll = currentScroll;
});

// ==================== //
// Scroll Reveal Animations
// ==================== //

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Add reveal animation to elements
const revealElements = document.querySelectorAll('.footer-column');
revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    
    revealObserver.observe(el);
});

// Add CSS for revealed state
const style = document.createElement('style');
style.textContent = `
    .revealed {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ==================== //
// WhatsApp Button Animation
// ==================== //

const whatsappBtn = document.querySelector('.whatsapp-float');

if (whatsappBtn) {
    whatsappBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.15) rotate(5deg)';
    });
    
    whatsappBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
}

// ==================== //
// Form Field Character Counter (Optional)
// ==================== //

const messageField = document.getElementById('message');

if (messageField) {
    messageField.addEventListener('input', function() {
        const length = this.value.length;
        const minLength = 10;
        
        // Optional: Add visual feedback when minimum length is reached
        if (length >= minLength) {
            this.style.borderColor = '#4caf50';
        } else if (length > 0) {
            this.style.borderColor = '#ff9800';
        } else {
            this.style.borderColor = '#e0e0e0';
        }
    });
}

// ==================== //
// Loading Animation
// ==================== //

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Fade in hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        setTimeout(() => {
            heroContent.style.transition = 'opacity 1s ease';
            heroContent.style.opacity = '1';
        }, 100);
    }
});

// ==================== //
// Enquiry Button Click
// ==================== //

const enquiryBtn = document.querySelector('.enquiry-btn');

if (enquiryBtn) {
    enquiryBtn.addEventListener('click', () => {
        // Scroll to form
        const formSection = document.querySelector('.form-section');
        if (formSection) {
            formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            
            // Focus on name field after scroll
            setTimeout(() => {
                document.getElementById('name').focus();
            }, 800);
        }
    });
}

// ==================== //
// Prevent Form Resubmission on Page Refresh
// ==================== //

if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ==================== //
// Console Welcome Message
// ==================== //

console.log('%c Welcome to Supply Solutions Global Industry ', 'background: #d4af37; color: white; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Contact Us - Premium Hospitality Textiles ', 'background: #0f1419; color: white; font-size: 14px; padding: 5px;');

// ==================== //
// Debounce Function for Performance
// ==================== //

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to resize handler if needed
window.addEventListener('resize', debounce(() => {
    // Handle responsive changes if needed
    console.log('Window resized');
}, 250));

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");
    if (!form) return;

    const notification = document.getElementById("formNotification");
    const submitBtn = document.getElementById("submitBtn");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // Stop Formspree redirect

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
            notification.innerHTML = "Network error. Please check your connection.";
            notification.style.color = "red";
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.innerText = "Send Request";
        });
    });

});

document.addEventListener('DOMContentLoaded', function() {
  var burger = document.querySelector('.hamburger');
  var menu = document.querySelector('.nav-menu');
  if (!burger || !menu) return;

  burger.addEventListener('click', function(e) {
    e.stopPropagation();
    burger.classList.toggle('active');
    menu.classList.toggle('active');
  });

  document.querySelectorAll('.dropdown > span, .dropdown > span > a, .dropdown > a').forEach(function(link) {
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
//  TRANSLATIONS  —  Contact Us Page  |  EN | AR
//  Is code ko apni contact-us.js ke END mein paste karo
// ============================================================





// ============================================================
//  Core Translation Engine
// ============================================================
let currentLang = localStorage.getItem('ss_lang') || 'en';

