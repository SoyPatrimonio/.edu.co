document.addEventListener('DOMContentLoaded', () => {
    
    initTypeWriterEffect();
    initAnimations();
    initNavigation();
    initMobileMenu();
    initSmoothScrolling();
    initHoverEffects();
    initPageLoadEffect();
    initCurrentYear();
});
function initTypeWriterEffect() {
    const heroTitle = document.getElementById('hero-title');
    if (!heroTitle) return;

    const originalText = heroTitle.textContent.trim();
    heroTitle.textContent = '';
    heroTitle.style.borderRight = '3px solid #ffd166';
    
    let charIndex = 0;
    
    function typeWriter() {
        if (charIndex < originalText.length) {
            heroTitle.textContent += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 50);
        } else {
            heroTitle.style.borderRight = 'none';
        }
    }
    
    // Iniciar después de un breve retraso
    setTimeout(typeWriter, 300);
}

/**
 * Inicializar animaciones de las tarjetas
 */
function initAnimations() {
    const cards = document.querySelectorAll('.proyecto-card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    // Usar Intersection Observer para animaciones al hacer scroll
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    } else {
    
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.2}s`;
            card.style.animation = 'fadeIn 0.8s ease-out forwards';
        });
    }
}


function initNavigation() {

    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === 'san-martin-menu.html' && href === 'rincon-estudiantil.html')) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        }
    });

    let scrollTimeout;
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.modern-header');
        if (!header) return;
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(() => {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(44, 62, 80, 0.95)';
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
            } else {
                header.style.background = '';
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
            }
        }, 10);
    });
}
function initMobileMenu() {
    const toggleButton = document.querySelector('.mobile-menu-toggle');
    const navContainer = document.querySelector('.nav-container');
    
    if (!toggleButton || !navContainer) return;

    toggleButton.addEventListener('click', (e) => {
        e.stopPropagation();
        const isExpanded = toggleButton.getAttribute('aria-expanded') === 'true';
        toggleButton.setAttribute('aria-expanded', !isExpanded);
        toggleButton.innerHTML = isExpanded ? '<i class="fas fa-bars"></i>' : '<i class="fas fa-times"></i>';
        navContainer.classList.toggle('active');
    });
    document.addEventListener('click', (e) => {
        if (!navContainer.contains(e.target) && !toggleButton.contains(e.target)) {
            toggleButton.setAttribute('aria-expanded', 'false');
            toggleButton.innerHTML = '<i class="fas fa-bars"></i>';
            navContainer.classList.remove('active');
        }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            toggleButton.setAttribute('aria-expanded', 'false');
            toggleButton.innerHTML = '<i class="fas fa-bars"></i>';
            navContainer.classList.remove('active');
        });
    });

    toggleButton.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            toggleButton.setAttribute('aria-expanded', 'false');
            toggleButton.innerHTML = '<i class="fas fa-bars"></i>';
            navContainer.classList.remove('active');
            toggleButton.focus();
        }
    });
}
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
           
            if (href === '#' || href.startsWith('javascript:')) return;
            
           
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.modern-header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Actualizar URL sin recargar
                    history.pushState(null, null, href);
                }
            }
        });
    });
}
function initHoverEffects() {
    const cards = document.querySelectorAll('.proyecto-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            if (window.matchMedia('(hover: hover)').matches) {
                card.style.transform = 'translateY(-10px)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (window.matchMedia('(hover: hover)').matches) {
                card.style.transform = 'translateY(0)';
            }
        });

    
        card.addEventListener('touchstart', () => {
            card.classList.add('hover');
        }, { passive: true });
        
        card.addEventListener('touchend', () => {
            setTimeout(() => card.classList.remove('hover'), 150);
        }, { passive: true });
    });
}


function initPageLoadEffect() {

    if (window.matchMedia && window.matchMedia('print').matches) return;
    
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
}

function initCurrentYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
       
        const toggleButton = document.querySelector('.mobile-menu-toggle');
        const navContainer = document.querySelector('.nav-container');
        
        if (window.innerWidth > 768 && navContainer) {
            toggleButton?.setAttribute('aria-expanded', 'false');
            toggleButton?.setAttribute('innerHTML', '<i class="fas fa-bars"></i>');
            navContainer.classList.remove('active');
        }
    }, 250);
});

document.addEventListener('keydown', (e) => {
   
    if (e.key === 'Escape') {
        const navContainer = document.querySelector('.nav-container.active');
        if (navContainer) {
            document.querySelector('.mobile-menu-toggle')?.click();
        }
    }
  
    if (e.key === 'Tab' && document.querySelector('.nav-container.active')) {
        const focusableElements = document.querySelectorAll('.nav-container a, .nav-container button');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    }
});