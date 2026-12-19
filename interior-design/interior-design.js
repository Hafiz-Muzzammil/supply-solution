

// Smooth Scrolling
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

// Animated Counter for Statistics
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Intersection Observer for Statistics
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
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Scroll Reveal Animations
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

// Observe elements for scroll animations
document.querySelectorAll('.service-card, .gallery-item, .services-content, .exterior-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Form Validation and Submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const phone = contactForm.querySelector('input[type="tel"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Basic validation
        if (!name || !email || !phone || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Phone validation
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(phone)) {
            showNotification('Please enter a valid phone number', 'error');
            return;
        }
        
        // Success
        showNotification('Message sent successfully! We will contact you soon.', 'success');
        contactForm.reset();
    });
}

// Notification Function
function showNotification(message, type) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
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
        font-family: 'Poppins', sans-serif;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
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

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Gallery item hover effects
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
        this.style.transform = 'scale(1.02)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
        this.style.transform = 'scale(1)';
    });
});

// Service card click tracking
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function(e) {
        if (!e.target.classList.contains('learn-more')) {
            const link = this.querySelector('.learn-more');
            if (link) {
                link.click();
            }
        }
    });
});

// Lazy loading for images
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

// WhatsApp float button pulse animation
const whatsappFloat = document.querySelector('.whatsapp-float');
if (whatsappFloat) {
    setInterval(() => {
        whatsappFloat.style.animation = 'pulse 1s ease';
        setTimeout(() => {
            whatsappFloat.style.animation = '';
        }, 1000);
    }, 5000);
}

// Add pulse animation
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.1);
        }
    }
`;
document.head.appendChild(pulseStyle);

// Scroll indicator click
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        const firstSection = document.querySelector('.creative-services');
        if (firstSection) {
            firstSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Parallax effect for statistics banner
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const statsBanner = document.querySelector('.statistics-banner');
    
    if (statsBanner) {
        const speed = 0.5;
        statsBanner.style.backgroundPositionY = -(scrolled * speed) + 'px';
    }
});

// Button ripple effect
document.querySelectorAll('.btn-dark, .btn-gold').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Enquiry button click
const enquiryButton = document.querySelector('.enquiry-button');
if (enquiryButton) {
    enquiryButton.addEventListener('click', () => {
        const contactSection = document.querySelector('.contact-form-section');
        if (contactSection) {
            contactSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}


// ================================================
// INTERIOR DESIGN PAGE — TRANSLATION SYSTEM
// Load BEFORE interior-design.js
// ================================================

const interiorContent = {
    en: {
        // Navbar
        'nav-home': 'Home',
        'nav-about': 'About Us',
        'nav-services': 'Services',
        'nav-products': 'Product Lines',
        'nav-clients': 'Our Clients',
        'nav-contact': 'Contact Us',
        'dropdown-profile': 'Company Profile',
        'dropdown-serve': 'How We Serve Our Clients',
        'dropdown-mission': 'Mission & Vision',
        'dropdown-hotel': 'Hotel Supplies',
        'dropdown-interior': 'Interior Supplies',
        'dropdown-bathroom': 'Bathroom Products',
        'dropdown-bedroom': 'Bedroom Products',
        'dropdown-dining': 'Dining Products',
        'dropdown-beach': 'Beach Products',
        'dropdown-amenities': 'Amenities',
        'dropdown-other': 'Other Products',

        // Hero
        'header-title': 'Interior Supplies',
        'breadcrumb-interior': 'Interior Supplies',

        // Section 1
        'section-label': 'Supply Solutions Services In Interior Supplies',
        'section-heading': 'Quality Is Born From Dedication To Every Single Detail',
        'section-desc1': 'We specialize in providing high-quality interior essentials that maximize space efficiency while ensuring durability, comfort, and aesthetic elegance. Our diverse collection of premium furniture and decorative items seamlessly complements your hotel\'s style, bringing your vision to life through superior craftsmanship.',
        'section-desc2': 'Supply Solutions offers an extensive range of interior supplies, premium decor, and custom furniture tailored to the hospitality industry',
        'cta-button': 'Get your quote now!',

        // Cards
        'card1-title': 'Bathroom Supplies',
        'card2-title': 'Bedroom Supplies',
        'card3-title': 'Operational Equipments',
        'card4-title': 'Amenities Supplies',
        'card5-title': 'Other Products Supplies',
        'learn-more': 'Check More →',

        // Stats
        'stats-heading': 'Your Dependable Source For Comfort, Elegance, And Exclusive Textile Collections',
        'stats-subtitle': 'We have served 1000+ clients over the last years. We also kept them happy till now. The quality of our products is the guarantee that your customers will give you positive feedback on any of Supply Solutions products.',
        'stats-clients': 'Happy Clients',
        'stats-experience': 'Years Experience',
        'stats-quality': 'Quality',

        // Contact Form
        'contact-title': 'Ready To Start?',
        'contact-subtitle': 'You have reached Supply Solutions\'s team, please fill out the form below and we will contact you as soon as possible.',
        'form-name': 'Name',
        'form-email': 'Email Address',
        'form-phone': 'Phone number',
        'form-message': 'Your Message',
        'form-submit': 'Send Request',

        // Footer
        'footer-description': 'High-quality textile wholesale distributor that supplies linen fabrics and textiles in Saudi Arabia.',
        'footer-company': 'Our Company',
        'footer-about': 'About Us',
        'footer-services': 'Services',
        'footer-products': 'Product Linens',
        'footer-clients': 'Clients',
        'footer-touch': 'Get In Touch',
        'footer-address-line': 'Malla Nayazi Branch As Safa dist Jeddah Kingdom of Saudi Arabia',
        'footer-follow': 'Follow Us',
        'footer-copyright': '© 2026 Supply Solutions - All rights reserved',
         'footer-phone': '+966 50 667 5144'
    },

    ar: {
        // Navbar
        'nav-home': 'الرئيسية',
        'nav-about': 'من نحن',
        'nav-services': 'الخدمات',
        'nav-products': 'خطوط الإنتاج',
        'nav-clients': 'عملاؤنا',
        'nav-contact': 'اتصل بنا',
        'dropdown-profile': 'ملف الشركة',
        'dropdown-serve': 'كيف نخدم عملائنا',
        'dropdown-mission': 'الرؤية والرسالة',
        'dropdown-hotel': 'مستلزمات الفنادق',
        'dropdown-interior': 'العناصر الداخلية',
        'dropdown-bathroom': 'منتجات الحمام',
        'dropdown-bedroom': 'منتجات غرف النوم',
        'dropdown-dining': 'منتجات الطعام',
        'dropdown-beach': 'منتجات الشاطئ',
        'dropdown-amenities': 'المستلزمات',
        'dropdown-other': 'منتجات أخرى',

        // Hero
        'header-title': 'العناصر الداخلية',
        'breadcrumb-interior': 'العناصر الداخلية',

        // Section 1
        'section-label': 'خدمات سبلاي سوليوشنز في التصميم الداخلي',
        'section-heading': 'الجودة تولد من الاهتمام بكل تفصيلة صغيرة',
        'section-desc1': 'نتخصص في توفير عناصر داخلية عالية الجودة تعظّم كفاءة المساحة مع ضمان المتانة والراحة والأناقة الجمالية. تتكامل مجموعتنا المتنوعة من الأثاث الفاخر والقطع الزخرفية بسلاسة مع أسلوب فندقك لتحويل رؤيتك إلى واقع.',
        'section-desc2': 'تقدم سبلاي سوليوشنز مجموعة واسعة من العناصر الداخلية والديكور الراقي والأثاث المخصص لقطاع الضيافة',
        'cta-button': 'احصل على عرض أسعارك الآن!',

        // Cards
        'card1-title': 'مستلزمات الحمام',
        'card2-title': 'مستلزمات غرفة النوم',
        'card3-title': 'معدات التشغيل',
        'card4-title': 'مستلزمات الضيافة',
        'card5-title': 'منتجات أخرى',
        'learn-more':  'تحقق أكثر →',

        // Stats
        'stats-heading': 'مصدرك الموثوق للراحة والأناقة والمجموعات النسيجية الحصرية',
        'stats-subtitle': 'خدمنا أكثر من 1000 عميل خلال السنوات الماضية وحافظنا على رضاهم. جودة منتجاتنا هي الضمان الذي سيجعل عملاءك يمنحونك تقييمات إيجابية.',
        'stats-clients': 'عميل سعيد',
        'stats-experience': 'سنوات خبرة',
        'stats-quality': 'ضمان الجودة',

        // Contact Form
        'contact-title': 'هل أنت مستعد للبدء؟',
        'contact-subtitle': 'لقد تواصلت مع فريق سبلاي سوليوشنز، يرجى ملء النموذج أدناه وسنتواصل معك في أقرب وقت ممكن.',
        'form-name': 'الاسم',
        'form-email': 'البريد الإلكتروني',
        'form-phone': 'رقم الهاتف',
        'form-message': 'رسالتك',
        'form-submit': 'إرسال الطلب',

        // Footer
        'footer-description': 'موزع منسوجات بالجملة عالي الجودة يوفر أقمشة الكتان والمنسوجات في المملكة العربية السعودية.',
        'footer-company': 'شركتنا',
        'footer-about': 'من نحن',
        'footer-services': 'الخدمات',
        'footer-products': 'خطوط الإنتاج',
        'footer-clients': 'العملاء',
        'footer-touch': 'تواصل معنا',
        'footer-address-line': 'فرع ملا نيازي، حي الصفا، جدة، المملكة العربية السعودية',
        'footer-follow': 'تابعنا',
        'footer-copyright': '© ٢٠٢٦ سبلاي سوليوشنز - جميع الحقوق محفوظة',
         'footer-phone':'5144 667 50 966+'
    }
};

// ══════════════════════════════════════════════
//  TRANSLATE — direct child icons preserve hote hain
// ══════════════════════════════════════════════
function interiorTranslate(el, text) {
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
        return;
    }

    // Sirf direct child I / SVG save karo
    var directIcons = [];
    for (var i = 0; i < el.children.length; i++) {
        var child = el.children[i];
        if (child.tagName === 'I' || child.tagName === 'SVG') {
            directIcons.push(child.outerHTML);
        }
    }

    if (directIcons.length === 0) {
        el.textContent = text;
    } else {
        el.innerHTML = directIcons.join('') + ' ' + text;
    }
}

function applyInteriorTranslations(lang) {
    if (!map) return;

    // data-translate elements
    document.querySelectorAll('[data-translate]').forEach(function(el) {
        var key = el.getAttribute('data-translate');
        if (map[key] !== undefined) interiorTranslate(el, map[key]);
    });

    // data-translate-placeholder (form fields)
    document.querySelectorAll('[data-translate-placeholder]').forEach(function(el) {
        var key = el.getAttribute('data-translate-placeholder');
        if (map[key] !== undefined) el.placeholder = map[key];
    });
}

    if (!btn) return;
    var flag = btn.querySelector('.flag-icon');
    var span = btn.querySelector('span');
    if (lang === 'en') {
        if (flag) flag.src = 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Flag_of_Saudi_Arabia.svg';
        if (span) span.textContent = 'العربية';
    } else {
        if (flag) flag.src = 'https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg';
        if (span) span.textContent = 'English';
    }
}

// Console message
console.log('%cSupply Solutions Interior Design', 'color: #c9a55c; font-size: 24px; font-weight: bold;');
console.log('%cCreativity Is The Art Of Paying Attention To Details', 'color: #1a2f3d; font-size: 14px;');

document.addEventListener('DOMContentLoaded', function() {
  const burger = document.querySelector('.hamburger');
  const menu = document.querySelector('.nav-menu');
  if (!burger || !menu) return;

  burger.addEventListener('click', function(e) {
    e.stopPropagation();
    burger.classList.toggle('active');
    menu.classList.toggle('active');
  });

  // Dropdown toggle — is page mein <a> hai
  document.querySelectorAll('.dropdown > a').forEach(function(link) {
    // Arrow icon inject karo
    const arrow = document.createElement('span');
    arrow.className = 'arrow-icon';
    link.appendChild(arrow);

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

  menu.querySelectorAll('a:not(.dropdown > a)').forEach(function(link) {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 768) {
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
