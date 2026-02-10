// ✅ EFECTO DE ESCRITURA DEL TÍTULO HERO - IGUAL A SUGAMUXI
document.addEventListener('DOMContentLoaded', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let charIndex = 0;
        function typeWriter() {
            if (charIndex < originalText.length) {
                heroTitle.textContent += originalText.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 50);
            }
        }
        
        setTimeout(typeWriter, 500);
    }

    createFloatingElements();
    
   
    const cards = document.querySelectorAll('.colegio-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.3}s`;
    });
});


function createFloatingElements() {
    const container = document.getElementById('particlesContainer');
    if (!container) return;
    
    const colors = ['rgba(231, 76, 60, 0.05)', 'rgba(52, 152, 219, 0.05)', 'rgba(155, 89, 182, 0.05)'];
    
    for (let i = 0; i < 15; i++) {
        const element = document.createElement('div');
        element.className = 'floating-element';
        
        const size = Math.random() * 100 + 50;
        element.style.width = `${size}px`;
        element.style.height = `${size}px`;
        element.style.left = `${Math.random() * 100}%`;
        element.style.top = `${Math.random() * 100}%`;
        element.style.background = colors[Math.floor(Math.random() * colors.length)];
        element.style.animationDelay = `${Math.random() * 5}s`;
        element.style.animationDuration = `${Math.random() * 3 + 3}s`;
        
        container.appendChild(element);
    }
}


window.addEventListener('scroll', function() {
    const header = document.querySelector('.modern-header');
    if (!header) return;
    
    if (window.scrollY > 100) {
        header.style.background = 'rgba(44, 62, 80, 0.95)';
    } else {
        header.style.background = 'var(--gradient-primary)';
    }
});