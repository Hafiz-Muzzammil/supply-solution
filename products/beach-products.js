// ==================== //
// Mobile Menu Toggle
// ==================== //

const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
}

// ==================== //
// Smooth Scrolling
// ==================== //

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== //
// Statistics Counter Animation
// ==================== //

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const isPercentage = element.textContent.includes('%');
    const prefix = element.textContent.includes('+') ? '+' : '';
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (isPercentage) {
            element.textContent = `%${Math.floor(current)}`;
        } else {
            element.textContent = `${prefix}${Math.floor(current)}`;
        }
    }, 16);
}

// Intersection Observer for Statistics
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
        }
    });
}, observerOptions);

// Observe all stat numbers
const statNumbers = document.querySelectorAll('.stat-number');
statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// ==================== //
// Product Circles Hover Effect
// ==================== //

const circleItems = document.querySelectorAll('.circle-item');
circleItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.zIndex = '10';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.zIndex = '1';
    });
});

// ============================================ //
// CAROUSEL JAVASCRIPT - REPLACEMENT CODE
// ============================================ //
/*
INSTRUCTIONS:
Apni existing JS file mein ye karna hai:
1. Purane carousel code ko DHUNDO (class Carousel {...} ya carousel related code)
2. Wo PURA carousel code DELETE karo
3. Is NAYE code ko wahan paste kar do
4. Agar koi aur functionality hai (like mobile menu, form validation) wo REHNE DO
*/

// ==================== //
// IMPROVED CAROUSEL - COMPLETE CODE
// ==================== //

document.addEventListener('DOMContentLoaded', function() {
    initImprovedCarousel();
});

function initImprovedCarousel() {
    const slideTrack = document.querySelector('.carousel-slide-track');
    const slides = Array.from(document.querySelectorAll('.product-card'));
    const prevBtn = document.querySelector('.carousel-btn-prev');
    const nextBtn = document.querySelector('.carousel-btn-next');
    const indicators = Array.from(document.querySelectorAll('.indicator-dot'));
    
    if (!slideTrack || slides.length === 0) return;
    
    let currentIndex = 0;
    let slidesPerView = getSlidesPerView();
    let totalSlides = slides.length;
    let maxIndex = Math.max(0, totalSlides - slidesPerView);
    let isAnimating = false;
    let autoplayInterval;
    
    // Get number of slides to show based on screen width
    function getSlidesPerView() {
        const width = window.innerWidth;
        if (width >= 1200) return 3;
        if (width >= 768) return 2;
        return 1;
    }
    
    function getSlideWidth() {
    const firstSlide = slides[0];
    if (!firstSlide) return 0;
    
    const slideWidth = firstSlide.offsetWidth;
    const style = window.getComputedStyle(slideTrack);
    const gap = parseFloat(style.gap) || parseFloat(style.columnGap) || 0;
    
    return slideWidth + gap;
}
    
    // Update carousel position with smooth animation
    function updateCarousel(instant = false) {
        if (isAnimating && !instant) return;
        
        isAnimating = true;
        
        const slideWidth = getSlideWidth();
        const isRTL = document.documentElement.dir === 'rtl';
        const offset = isRTL ? (currentIndex * slideWidth) : -(currentIndex * slideWidth);
        
        if (instant) {
            slideTrack.style.transition = 'none';
        } else {
            slideTrack.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        }
        
        slideTrack.style.transform = `translateX(${offset}px)`;
        
        // Update dot indicators
        updateIndicators();
        
        // Update button states
        updateButtonStates();
        
        setTimeout(() => {
            isAnimating = false;
        }, instant ? 0 : 600);
    }
    
    // Update dot indicators
    function updateIndicators() {
        const totalDots = Math.ceil(totalSlides / slidesPerView);
        const activeDot = Math.floor(currentIndex / slidesPerView);
        
        indicators.forEach((dot, index) => {
            if (index === activeDot) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    // Update button states
    function updateButtonStates() {
        if (prevBtn) {
            prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
            prevBtn.style.cursor = currentIndex === 0 ? 'not-allowed' : 'pointer';
        }
        
        if (nextBtn) {
            nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
            nextBtn.style.cursor = currentIndex >= maxIndex ? 'not-allowed' : 'pointer';
        }
    }
    
    function goToNext() {
    const isRTL = document.documentElement.dir === 'rtl';
    if (isRTL) {
        if (currentIndex <= 0) currentIndex = maxIndex;
        else currentIndex--;
    } else {
        if (currentIndex >= maxIndex) currentIndex = 0;
        else currentIndex++;
    }
    updateCarousel();
    resetAutoplay();
}

function goToPrev() {
    const isRTL = document.documentElement.dir === 'rtl';
    if (isRTL) {
        if (currentIndex >= maxIndex) currentIndex = 0;
        else currentIndex++;
    } else {
        if (currentIndex <= 0) currentIndex = maxIndex;
        else currentIndex--;
    }
    updateCarousel();
    resetAutoplay();
}
    
    // Go to specific slide
    function goToSlide(index) {
        currentIndex = Math.max(0, Math.min(index * slidesPerView, maxIndex));
        updateCarousel();
        resetAutoplay();
    }
    
    // Event listeners for navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', goToPrev);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', goToNext);
    }
    
    // Event listeners for dot indicators
    indicators.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });
    
    // Touch/Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;
    let isDragging = false;
    let startTransform = 0;
    
    slideTrack.addEventListener('touchstart', handleTouchStart, { passive: true });
    slideTrack.addEventListener('touchmove', handleTouchMove, { passive: false });
    slideTrack.addEventListener('touchend', handleTouchEnd);
    
    // Mouse drag support
    slideTrack.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    
    function handleTouchStart(e) {
        touchStartX = e.touches[0].clientX;
        isDragging = true;
        startTransform = -(currentIndex * getSlideWidth());
        slideTrack.style.transition = 'none';
    }
    
    function handleTouchMove(e) {
        if (!isDragging) return;
        
        touchEndX = e.touches[0].clientX;
        const diff = touchEndX - touchStartX;
        const newTransform = startTransform + diff;
        
        slideTrack.style.transform = `translateX(${newTransform}px)`;
    }
    
    function handleTouchEnd() {
        if (!isDragging) return;
        
        const diff = touchEndX - touchStartX;
        const threshold = 50; // Minimum swipe distance
        
        const isRTL = document.documentElement.dir === 'rtl';
if (isRTL) {
    if (diff > 0) goToNext();
    else goToPrev();
} else {
    if (diff > 0) goToPrev();
    else goToNext();
}
        
        isDragging = false;
    }
    
    function handleMouseDown(e) {
        touchStartX = e.clientX;
        isDragging = true;
        startTransform = -(currentIndex * getSlideWidth());
        slideTrack.style.transition = 'none';
        slideTrack.style.cursor = 'grabbing';
        e.preventDefault();
    }
    
    function handleMouseMove(e) {
        if (!isDragging) return;
        
        touchEndX = e.clientX;
        const diff = touchEndX - touchStartX;
        const newTransform = startTransform + diff;
        
        slideTrack.style.transform = `translateX(${newTransform}px)`;
    }
    
    function handleMouseUp() {
        if (!isDragging) return;
        
        const diff = touchEndX - touchStartX;
        const threshold = 50;
        
        if (Math.abs(diff) > threshold) {
    const isRTL = document.documentElement.dir === 'rtl';
    if (isRTL) {
        if (diff > 0) goToNext();
        else goToPrev();
    } else {
        if (diff > 0) goToPrev();
        else goToNext();
    }
}
         else {
            updateCarousel();
        }
        
        isDragging = false;
        slideTrack.style.cursor = 'grab';
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            goToPrev();
        } else if (e.key === 'ArrowRight') {
            goToNext();
        }
    });
    
    // Autoplay functionality
    function startAutoplay() {
        autoplayInterval = setInterval(() => {
            goToNext();
        }, 5000); // Change slide every 5 seconds
    }
    
    function stopAutoplay() {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
        }
    }
    
    function resetAutoplay() {
        stopAutoplay();
        startAutoplay();
    }
    
    // Pause autoplay on hover
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    if (carouselWrapper) {
        carouselWrapper.addEventListener('mouseenter', stopAutoplay);
        carouselWrapper.addEventListener('mouseleave', startAutoplay);
    }
    
    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const newSlidesPerView = getSlidesPerView();
            
            if (newSlidesPerView !== slidesPerView) {
                slidesPerView = newSlidesPerView;
                maxIndex = Math.max(0, totalSlides - slidesPerView);
                
                // Adjust current index if needed
                if (currentIndex > maxIndex) {
                    currentIndex = maxIndex;
                }
                
                updateCarousel(true);
            }
        }, 250);
    });
    
    // Initialize
    updateCarousel(true);
    startAutoplay();
    
    // Add smooth entrance animation to cards
    slides.forEach((slide, index) => {
        slide.style.opacity = '0';
        slide.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            slide.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            slide.style.opacity = '1';
            slide.style.transform = 'translateY(0)';
        }, 100 + (index * 100));
    });
}

// ==================== //
// END OF CAROUSEL CODE
// ==================== //

// ==================== //
// Contact Form Validation & Submission
// ==================== //

const contactForm = document.getElementById('contactForm');
const formNotification = document.getElementById('formNotification');


function showNotification(type, message) {
    formNotification.className = `form-notification ${type}`;
    formNotification.textContent = message;
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        formNotification.className = 'form-notification';
    }, 5000);
}

// ==================== //
// Lazy Loading Images
// ==================== //

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
}, {
    rootMargin: '50px'
});

// Observe all images
document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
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
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ==================== //
// Parallax Effect for Trust Section
// ==================== //

const trustSection = document.querySelector('.trust-section');

if (trustSection) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        
        if (trustSection.getBoundingClientRect().top < window.innerHeight) {
            trustSection.style.backgroundPositionY = `${rate}px`;
        }
    });
}

// ==================== //
// Scroll Reveal Animation
// ==================== //

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

// Add reveal class to elements
const revealElements = document.querySelectorAll('.carousel-card, .contact-form, .footer-column');
revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    
    revealObserver.observe(el);
});

// Add CSS for revealed state
document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});

// ==================== //
// Performance: Debounce Resize Events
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

// Apply debounce to resize handlers
window.addEventListener('resize', debounce(() => {
    console.log('Window resized');
}, 250));

// ==================== //
// Add Loading Animation
// ==================== //

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add fade-in animation to hero
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.opacity = '0';
        setTimeout(() => {
            hero.style.transition = 'opacity 1s ease';
            hero.style.opacity = '1';
        }, 100);
    }
});



//  Supports: English (en) | Arabic (ar)
//  NOTE: Navbar stays dir="ltr" always to prevent logo/btn flip
// ============================================================


// =============================================
//  NAVBAR RTL FIX
//  Inject a <style> that forces navbar to stay
//  in LTR layout no matter what the page dir is
// =============================================

const navbarFixCSS = `
  .nav-wrapper {
    direction: ltr !important;
  }

  @media (min-width: 769px) {
    [dir="rtl"] .nav-menu {
      flex-direction: row !important;
    }
    [dir="rtl"] .nav-menu > li > a {
      direction: rtl !important;
      justify-content: space-between !important;
    }
    [dir="rtl"] .dropdown > a::before {
      order: 2 !important;
      margin-left: 0 !important;
      margin-right: auto !important;
    }
    [dir="rtl"] .nav-menu > li:not(.dropdown) > a {
      text-align: right !important;
      justify-content: flex-end !important;
    }

  @media (max-width: 768px) {
    [dir="rtl"] .nav-menu {
      flex-direction: column !important;
      left: auto !important;
      right: -100% !important;
      transition: right 0.3s ease !important;
    }
    [dir="rtl"] .nav-menu.active {
      right: 0 !important;
      left: auto !important;
    }
    [dir="rtl"] .nav-menu > li > a {
      direction: rtl !important;
      text-align: right !important;
      justify-content: flex-end !important;
      gap: 10px !important;
    }
    [dir="rtl"] .dropdown > a::before {
      order: -1 !important;
      flex-shrink: 0 !important;
      margin: 0 !important;
    }
  }
`;
(function injectNavbarFix() {
  const style = document.createElement("style");
  style.id = "ss-navbar-rtl-fix";
  style.textContent = navbarFixCSS;
  document.head.appendChild(style);
})();


// =============================================
//  Core Translation Engine
// =============================================


// =============================================
//  Init on DOM Ready
// =============================================
document.addEventListener("DOMContentLoaded", () => {

      e.preventDefault();
    });
  }
});


document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Page reload stop karega

    let form = this;
    let formData = new FormData(form);

    fetch(form.action, {
        method: "POST",
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            document.getElementById("formNotification").innerHTML =
                "<p style='color: green;'>Message sent successfully!</p>";
            form.reset();
        } else {
            document.getElementById("formNotification").innerHTML =
                "<p style='color: red;'>Oops! Something went wrong.</p>";
        }
    })
    .catch(error => {
        document.getElementById("formNotification").innerHTML =
            "<p style='color: red;'>Network error!</p>";
    });
});



// ==================== //
// Console Welcome Message
// ==================== //

console.log('%c Welcome to Supply Solutions Global Industry ', 'background: #d4af37; color: white; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Premium Bathroom Products Showcase ', 'background: #0f1419; color: white; font-size: 14px; padding: 5px;');

document.addEventListener('DOMContentLoaded', function() {
  var burger = document.querySelector('.hamburger');
  var menu = document.querySelector('.nav-menu');
  if (!burger || !menu) return;

  burger.addEventListener('click', function(e) {
    e.stopPropagation();
    burger.classList.toggle('active');
    menu.classList.toggle('active');
  });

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

// ══ IP CAROUSEL (Intro Products) — RTL FIXED ══
(function () {
    const track = document.querySelector('.ip-carousel-track');
    const cards = Array.from(document.querySelectorAll('.ip-card'));
    const prevBtn = document.querySelector('.ip-carousel-prev');
    const nextBtn = document.querySelector('.ip-carousel-next');
    const wrapper = document.querySelector('.ip-carousel-wrapper');
    const dotsContainer = document.querySelector('.ip-carousel-dots');
    if (!track || !cards.length) return;

    let currentIdx = 0;
    let autoTimer = null;

    function isRTL() {
        return document.documentElement.dir === 'rtl';
    }

    function perView() {
        if (window.innerWidth >= 1024) return 3;
        if (window.innerWidth >= 768) return 2;
        return 1;
    }

    function maxIdx() {
        return Math.max(0, cards.length - perView());
    }

    function getSlideWidth() {
        const gap = perView() === 1 ? 0 : 30;
        return cards[0].offsetWidth + gap;
    }

    function buildDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        const total = maxIdx() + 1;
        for (let i = 0; i < total; i++) {
            const dot = document.createElement('button');
            dot.classList.add('ip-dot');
            if (i === currentIdx) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentIdx = i;
                update();
                stopAuto();
                startAuto();
            });
            dotsContainer.appendChild(dot);
        }
    }

    function updateDots() {
        if (!dotsContainer) return;
        Array.from(dotsContainer.querySelectorAll('.ip-dot')).forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIdx);
        });
    }

    function update() {
        const offset = currentIdx * getSlideWidth();
        // RTL mein positive translateX, LTR mein negative
        const translateValue = isRTL() ? offset : -offset;
        track.style.transform = `translateX(${translateValue}px)`;
        updateDots();
    }

    function next() {
        if (isRTL()) {
            // RTL mein next matlab left side — index badhta hai
            currentIdx = currentIdx >= maxIdx() ? 0 : currentIdx + 1;
        } else {
            currentIdx = currentIdx >= maxIdx() ? 0 : currentIdx + 1;
        }
        update();
    }

    function prev() {
        if (isRTL()) {
            currentIdx = currentIdx <= 0 ? maxIdx() : currentIdx - 1;
        } else {
            currentIdx = currentIdx <= 0 ? maxIdx() : currentIdx - 1;
        }
        update();
    }

    function startAuto() {
        if (autoTimer) clearInterval(autoTimer);
        autoTimer = setInterval(next, 3000);
    }

    function stopAuto() {
        if (autoTimer) {
            clearInterval(autoTimer);
            autoTimer = null;
        }
    }

    // Prev/Next button click — RTL mein swap
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (isRTL()) next(); else prev();
            stopAuto(); startAuto();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (isRTL()) prev(); else next();
            stopAuto(); startAuto();
        });
    }

    wrapper && wrapper.addEventListener('mouseenter', stopAuto);
    wrapper && wrapper.addEventListener('mouseleave', startAuto);

    // Touch swipe support — RTL aware
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) < 40) return;
        if (isRTL()) {
            if (diff > 0) prev(); else next();
        } else {
            if (diff > 0) next(); else prev();
        }
        stopAuto(); startAuto();
    });

    window.addEventListener('resize', () => {
        currentIdx = Math.min(currentIdx, maxIdx());
        buildDots();
        update();
    });

    // Language change observer — agar RTL/LTR switch ho toh carousel reset ho
    const observer = new MutationObserver(() => {
        currentIdx = 0;
        update();
    });
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['dir']
    });

    buildDots();
    update();
    startAuto();
})();
