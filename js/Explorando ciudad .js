document.addEventListener('DOMContentLoaded', function() {
  
    setActiveNavLink();
    
    // Inicializar funcionalidades
    const mostrarCategoria = initCategorias(); // Obtener la función
    initTimeline();
    initImageHandling();
    
    // Mostrar la categoría de historia por defecto
    if (typeof mostrarCategoria === 'function') {
        mostrarCategoria('historia');
    }
});


function initCategorias() {
    const botonesCategoria = document.querySelectorAll('.ver-contenido');
    const tarjetasCategoria = document.querySelectorAll('.feature-card');
    let mostrarCategoriaFunction; // Variable para almacenar la función
    
    // Función para mostrar una categoría específica
    function mostrarCategoria(categoria) {
        // Ocultar todos los contenidos
        document.querySelectorAll('.contenido-estatico').forEach(contenido => {
            contenido.classList.remove('active');
        });
        
        const contenidoCategoria = document.getElementById(`${categoria}-content`);
        if (contenidoCategoria) {
            contenidoCategoria.classList.add('active');
            
            setTimeout(() => {
                contenidoCategoria.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 300);
        }
        
        // Actualizar la tarjeta activa
        actualizarTarjetaActiva(categoria);
    }
    
    // Función para actualizar la tarjeta activa
    function actualizarTarjetaActiva(categoriaActiva) {
        tarjetasCategoria.forEach(tarjeta => {
            if (tarjeta.dataset.category === categoriaActiva) {
                tarjeta.classList.add('active');
            } else {
                tarjeta.classList.remove('active');
            }
        });
    }
    
    // Agregar event listeners a los botones
    botonesCategoria.forEach(boton => {
        boton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const categoria = this.dataset.category;
            mostrarCategoria(categoria);
        });
    });
    
    // Agregar event listeners a las tarjetas
    tarjetasCategoria.forEach(tarjeta => {
        tarjeta.addEventListener('click', function(e) {
            if (!e.target.classList.contains('ver-contenido')) {
                const categoria = this.dataset.category;
                mostrarCategoria(categoria);
            }
        });
    });
    
    // Retornar la función para uso externo
    mostrarCategoriaFunction = mostrarCategoria;
    return mostrarCategoriaFunction;
}

function initTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    // Observer para animaciones al hacer scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
    
    // Ajustar automáticamente las imágenes después de cargar
    ajustarImagenesTimeline();
}

function ajustarImagenesTimeline() {
    const timelineImages = document.querySelectorAll('.timeline-image.adaptive');
    
    timelineImages.forEach(img => {
        // Ajustar el contenedor después de cargar la imagen
        img.onload = function() {
            const container = this.closest('.timeline-image-container');
            if (container) {
                container.style.height = 'auto';
            }
        };
        
        // Si ya está cargada, ajustar inmediatamente
        if (img.complete) {
            const container = img.closest('.timeline-image-container');
            if (container) {
                container.style.height = 'auto';
            }
        }
    });
}

function initImageHandling() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Manejar errores de carga de imágenes
        img.addEventListener('error', function() {
            console.warn(`Error cargando imagen: ${this.src}`);
            
            const parent = this.parentElement;
            if (parent && (parent.classList.contains('categoria-imagen') || 
                parent.classList.contains('timeline-image-container'))) {
                
                // Crear placeholder
                const placeholder = document.createElement('div');
                placeholder.className = 'image-placeholder';
                placeholder.textContent = 'Imagen no disponible';
                
                // Reemplazar la imagen con el placeholder
                parent.innerHTML = '';
                parent.appendChild(placeholder);
                
                // Para timeline, ajustar altura
                if (parent.classList.contains('timeline-image-container')) {
                    parent.style.height = '200px';
                }
            } else {
                // Para otras imágenes, ocultar simplemente
                this.style.display = 'none';
            }
        });
        
        // Agregar lazy loading si está disponible
        if ('loading' in HTMLImageElement.prototype) {
            img.loading = 'lazy';
        }
    });
}

function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

console.log('Explorando Ciudad - Script cargado correctamente');