// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
    });
});

// ========== HOW WE SERVE OUR CLIENTS SECTION ANIMATIONS ==========

const serveCardsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const cards = document.querySelectorAll('.serve-card');
            const cardIndex = Array.from(cards).indexOf(entry.target);
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, cardIndex * 100);
        }
    });
}, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

const serveCards = document.querySelectorAll('.serve-card');
serveCards.forEach((card) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    serveCardsObserver.observe(card);
});

const serveHeaderSection = document.querySelector('.serve-header-section');
if (serveHeaderSection) {
    serveHeaderSection.style.opacity = '0';
    serveHeaderSection.style.transform = 'translateY(-20px)';
    serveHeaderSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    const headerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.2 });
    headerObserver.observe(serveHeaderSection);
}

serveCards.forEach(card => {
    const icon = card.querySelector('.serve-icon');
    card.addEventListener('mouseenter', () => {
        icon.style.transform = 'scale(1.1) rotate(5deg)';
        icon.style.transition = 'transform 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
        icon.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Scroll Indicator Click
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        const firstSection = document.querySelector('.company-profile');
        if (firstSection) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = firstSection.offsetTop - navbarHeight;
            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
    });
}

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

// ========== CONTACT FORM - SINGLE HANDLER ONLY ==========
// NOTE: Koi duplicate handler nahi hai — sirf yeh ek hai

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const notification = document.getElementById("formNotification");

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const formData = new FormData(form);
        const name    = (formData.get("name")    || "").trim();
        const email   = (formData.get("email")   || "").trim();
        const phone   = (formData.get("phone")   || "").trim();
        const message = (formData.get("message") || "").trim();

        // Validation
        if (!name || !email || !phone || !message) {
            notification.innerHTML = "<p class='error-msg'>Please fill in all fields</p>";
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            notification.innerHTML = "<p class='error-msg'>Please enter a valid email address</p>";
            return;
        }

        const submitButton = form.querySelector("button[type='submit']");
        submitButton.disabled = true;
        submitButton.innerText = "Sending...";
        notification.innerHTML = "";

        try {
            const response = await fetch("https://formspree.io/f/xqedboaw", {
                method: "POST",
                body: formData,
                headers: { "Accept": "application/json" }
            });

            if (response.ok) {
                notification.innerHTML = "<p class='success-msg'>Message sent successfully! We will contact you soon.</p>";
                form.reset();
            } else {
                const data = await response.json();
                notification.innerHTML = "<p class='error-msg'>" +
                    (data?.errors?.[0]?.message || "Something went wrong. Please try again.") + "</p>";
            }
        } catch (err) {
            notification.innerHTML = "<p class='error-msg'>Network error. Please try again.</p>";
        }

        submitButton.disabled = false;
        submitButton.innerText = "Send Request";
    });
});

// ========== NOTIFICATIONS ==========
function showNotification(message, type) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed; top: 100px; right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white; padding: 1rem 2rem; border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2); z-index: 10000;
        animation: slideIn 0.3s ease; font-family: 'Poppins', sans-serif;
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideIn { from { transform: translateX(400px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(400px); opacity: 0; } }
`;
document.head.appendChild(notificationStyle);

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.15)';
        navbar.style.background = 'rgba(255,255,255,1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
        navbar.style.background = 'rgba(255,255,255,0.98)';
    }
});

// Parallax effect for statistics banner
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const statsBanner = document.querySelector('.statistics-banner');
    if (statsBanner) {
        const rect = statsBanner.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            statsBanner.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
        }
    }
});

// Button ripple effect
document.querySelectorAll('.btn-primary, .btn-submit, .btn-contact').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.cssText = `
            position: absolute; width: ${size}px; height: ${size}px;
            border-radius: 50%; background: rgba(255,255,255,0.5);
            left: ${e.clientX - rect.left - size/2}px;
            top: ${e.clientY - rect.top - size/2}px;
            transform: scale(0); animation: ripple 0.6s ease-out; pointer-events: none;
        `;
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes ripple { to { transform: scale(4); opacity: 0; } }`;
document.head.appendChild(rippleStyle);

// WhatsApp float pulse
const whatsappFloat = document.querySelector('.whatsapp-float');
if (whatsappFloat) {
    setInterval(() => {
        whatsappFloat.style.animation = 'pulse 1s ease';
        setTimeout(() => { whatsappFloat.style.animation = ''; }, 1000);
    }, 5000);
}

const pulseStyle = document.createElement('style');
pulseStyle.textContent = `@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }`;
document.head.appendChild(pulseStyle);

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// VM card tilt effect
document.querySelectorAll('.vm-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const rotateX = (e.clientY - rect.top - rect.height/2) / 20;
        const rotateY = (rect.width/2 - (e.clientX - rect.left)) / 20;
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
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
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}


// ================================================
// SUPPLY SOLUTIONS — ABOUT US PAGE TRANSLATION
// ================================================


// ══════════════════════════════════════════════
//  TRANSLATE FUNCTION
// ══════════════════════════════════════════════
// Console branding
console.log('%cSupply Solutions', 'color: #c9a55c; font-size: 32px; font-weight: bold; font-family: Playfair Display;');
console.log('%cBuilding Excellence Since 2005', 'color: #1a2f3d; font-size: 14px; font-family: Poppins;');



// ========== MOBILE NAV ==========
document.addEventListener('DOMContentLoaded', function() {
  const burger = document.querySelector('.hamburger');
  const menu   = document.querySelector('.nav-menu');

  if (!burger || !menu) return;

  burger.addEventListener('click', function(e) {
    e.stopPropagation();
    burger.classList.toggle('active');
    menu.classList.toggle('active');
  });

  menu.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 768) {
        // Agar link dropdown span ke andar hai to navbar band mat karo
        if (link.closest('.dropdown > span')) return;
        burger.classList.remove('active');
        menu.classList.remove('active');
      }
    });
  });

  document.querySelectorAll('.dropdown > span').forEach(function(span) {
    span.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        e.stopPropagation();
        var drop = span.closest('.dropdown');
        document.querySelectorAll('.dropdown.open').forEach(function(d) {
          if (d !== drop) d.classList.remove('open');
        });
        drop.classList.toggle('open');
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


const dropdownBtns = document.querySelectorAll(".dropdown-btn");

dropdownBtns.forEach(btn => {
    btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();

        const currentDropdown = this.closest(".dropdown");

        // Close all other dropdowns
        document.querySelectorAll(".dropdown").forEach(drop => {
            if (drop !== currentDropdown) {
                drop.classList.remove("active");
            }
        });

        // Toggle current dropdown
        currentDropdown.classList.toggle("active");
    });
});

// Close when clicking outside
document.addEventListener("click", function (e) {
    if (!e.target.closest(".dropdown")) {
        document.querySelectorAll(".dropdown").forEach(drop => {
            drop.classList.remove("active");
        });
    }
});




