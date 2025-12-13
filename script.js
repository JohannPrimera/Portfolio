// ============================================
// Portfolio Website - Interactive JavaScript
// Johann Primera - Full Stack Developer & Graphic Designer
// ============================================

// ============================================
// Navbar Scroll Effect
// ============================================
const navbar = document.getElementById('navbar');
const navbarToggle = document.getElementById('navbar-toggle');
const navbarNav = document.getElementById('navbar-nav');

// Add scrolled class to navbar on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ============================================
// Mobile Menu Toggle
// ============================================
navbarToggle.addEventListener('click', () => {
  navbarNav.classList.toggle('active');
  const isOpen = navbarNav.classList.contains('active');
  navbarToggle.textContent = isOpen ? '✕' : '☰';
  navbarToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.navbar-nav a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navbarNav.classList.remove('active');
    navbarToggle.textContent = '☰';
    navbarToggle.setAttribute('aria-expanded', 'false');
  });
});

// ============================================
// Smooth Scroll for Navigation Links
// ============================================
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      const navbarHeight = navbar.offsetHeight;
      const targetPosition = targetSection.offsetTop - navbarHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ============================================
// Intersection Observer for Fade-in Animations
// ============================================
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observerCallback = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Optional: stop observing after animation
      // observer.unobserve(entry.target);
    }
  });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);

// Observe all elements with fade-in class
const fadeElements = document.querySelectorAll('.fade-in');
fadeElements.forEach(element => {
  observer.observe(element);
});

// ============================================
// Active Navigation Link Highlighting
// ============================================
const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.scrollY >= (sectionTop - navbar.offsetHeight - 100)) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ============================================
// Typing Animation for Hero Tagline (Optional Enhancement)
// ============================================
const initTypingAnimation = () => {
  const heroTitle = document.querySelector('.hero-title');
  if (!heroTitle) return;
  
  // Add data attribute to identify if animation should run
  if (heroTitle.dataset.animated) return;
  
  const originalHTML = heroTitle.innerHTML;
  heroTitle.style.opacity = '0';
  
  setTimeout(() => {
    heroTitle.style.opacity = '1';
    heroTitle.style.transition = 'opacity 0.6s ease';
    heroTitle.dataset.animated = 'true';
  }, 200);
};

// ============================================
// Project Cards Hover Effect Enhancement
// ============================================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-8px) scale(1.02)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// ============================================
// Parallax Effect for Hero Background (Subtle) - Desactivado para evitar sobreposición
// ============================================
// El efecto de parallax se desactivó para evitar que el hero se sobreponga al contenido al hacer scroll
// Si se desea reactivar, ajustar el z-index y overflow de las secciones

// ============================================
// Button Ripple Effect
// ============================================
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    this.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// Add ripple styles dynamically
const style = document.createElement('style');
style.textContent = `
  .btn {
    position: relative;
    overflow: hidden;
  }
  
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: scale(0);
    animation: rippleEffect 0.6s ease-out;
    pointer-events: none;
  }
  
  @keyframes rippleEffect {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ============================================
// Initialize Functions on Page Load
// ============================================
window.addEventListener('DOMContentLoaded', () => {
  initTypingAnimation();
  
  // Add smooth reveal to hero content
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    setTimeout(() => {
      heroContent.classList.add('visible');
    }, 100);
  }

  // ============================================
  // Scroll to Top Button
  // ============================================
  const heroSection = document.getElementById('home');
  const scrollToTopBtn = document.getElementById('scroll-top-button');

  if (scrollToTopBtn && heroSection) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        // If hero section is NOT intersecting (is off-screen)
        if (!entry.isIntersecting) {
          scrollToTopBtn.classList.remove('hidden');
        } else {
          scrollToTopBtn.classList.add('hidden');
        }
      });
    }, { threshold: 0.1 }); // Trigger when 10% of the hero is visible

    observer.observe(heroSection);

    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'auto' // Use 'auto' for instant scrolling in tests
      });
    });
  }
});

// ============================================
// Easter Egg: Konami Code
// ============================================
let konamiCode = [];
const pattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
  konamiCode.push(e.key);
  konamiCode.splice(-pattern.length - 1, konamiCode.length - pattern.length);
  
  if (konamiCode.join('').includes(pattern.join(''))) {
    document.body.style.animation = 'rainbow 2s linear infinite';
    
    const congratsStyle = document.createElement('style');
    congratsStyle.textContent = `
      @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
      }
    `;
    document.head.appendChild(congratsStyle);
    
    setTimeout(() => {
      document.body.style.animation = '';
      congratsStyle.remove();
    }, 5000);
  }
});

// ============================================
// Performance Optimization: Debounce Scroll Events
// ============================================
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

// Apply debounce to scroll-heavy functions if needed
// Example: window.addEventListener('scroll', debounce(updateActiveNav, 100));


console.log('🎨 Portfolio loaded successfully! Diseño + Código = ❤️');
