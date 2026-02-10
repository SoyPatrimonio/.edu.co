// JavaScript para la página de Producción Científica

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar cargador
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
    }, 1000);

    // Inicializar gráficos
    initCharts();
    
    // Configurar funcionalidad de búsqueda
    setupSearch();
    
    // Configurar filtros
    setupFilters();
    
    // Configurar eventos de los botones
    setupButtons();
    
    // Configurar modal
    setupModal();
});

// Inicializar gráficos con Chart.js
function initCharts() {
    // Gráfico de publicaciones por año
    const publicationsCtx = document.getElementById('publicationsChart');
    if (publicationsCtx) {
        const publicationsChart = new Chart(publicationsCtx, {
            type: 'line',
            data: {
                labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
                datasets: [{
                    label: 'Publicaciones',
                    data: [12, 18, 25, 32, 45, 52],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Gráfico de temas principales
    const topicsCtx = document.getElementById('topicsChart');
    if (topicsCtx) {
        const topicsChart = new Chart(topicsCtx, {
            type: 'doughnut',
            data: {
                labels: ['Arqueología', 'Arquitectura', 'Historia', 'Antropología', 'Conservación', 'Educación'],
                datasets: [{
                    data: [25, 20, 18, 15, 12, 10],
                    backgroundColor: [
                        '#e74c3c',
                        '#3498db',
                        '#2ecc71',
                        '#f39c12',
                        '#9b59b6',
                        '#1abc9c'
                    ],
                    borderWidth: 2,
                    borderColor: 'white'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }
}

// Configurar funcionalidad de búsqueda
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    
    if (searchInput && searchButton) {
        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

function performSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (searchTerm.length === 0) {
        alert('Por favor, ingresa un término de búsqueda');
        return;
    }
    
    // Mostrar mensaje de búsqueda
    showSearchResults(searchTerm);
    
    // Aquí normalmente harías una llamada AJAX a tu servidor
    console.log('Buscando:', searchTerm);
}

function showSearchResults(searchTerm) {
    // Crear overlay de resultados
    const resultsOverlay = document.createElement('div');
    resultsOverlay.className = 'search-results-overlay';
    resultsOverlay.innerHTML = `
        <div class="search-results">
            <h3>Resultados de búsqueda: "${searchTerm}"</h3>
            <p>Mostrando resultados simulados. En una implementación real, estos serían obtenidos del servidor.</p>
            <div class="results-list">
                <div class="result-item">
                    <i class="fas fa-file-pdf"></i>
                    <div>
                        <h4>Documento encontrado: ${searchTerm}</h4>
                        <p>Relevancia: 95%</p>
                    </div>
                </div>
            </div>
            <button class="close-results">Cerrar</button>
        </div>
    `;
    
    document.body.appendChild(resultsOverlay);
    
    // Estilos para el overlay
    const style = document.createElement('style');
    style.textContent = `
        .search-results-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            padding: 20px;
        }
        
        .search-results {
            background: white;
            border-radius: 15px;
            padding: 30px;
            max-width: 600px;
            width: 100%;
            max-height: 80vh;
            overflow-y: auto;
        }
        
        .search-results h3 {
            color: var(--primary-color);
            margin-bottom: 15px;
        }
        
        .results-list {
            margin: 20px 0;
        }
        
        .result-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 10px;
            margin-bottom: 10px;
        }
        
        .result-item i {
            font-size: 1.5rem;
            color: var(--accent-color);
        }
        
        .result-item h4 {
            margin: 0;
            color: var(--primary-color);
        }
        
        .close-results {
            background: var(--gradient-primary);
            color: white;
            border: none;
            padding: 12px 25px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
            margin-top: 20px;
        }
    `;
    
    document.head.appendChild(style);
    
    // Cerrar resultados
    resultsOverlay.querySelector('.close-results').addEventListener('click', function() {
        document.body.removeChild(resultsOverlay);
        document.head.removeChild(style);
    });
}

// Configurar filtros
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const tagButtons = document.querySelectorAll('.tag-btn');
    const contentCards = document.querySelectorAll('.document-card, .image-card, .video-card');
    
    // Filtros por categoría
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover clase active de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            const category = this.dataset.category;
            filterContent(category);
        });
    });
    
    // Filtros por etiquetas
    tagButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('active');
            const activeTags = Array.from(document.querySelectorAll('.tag-btn.active'))
                .map(btn => btn.dataset.tag);
            
            filterByTags(activeTags);
        });
    });
    
    function filterContent(category) {
        contentCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
    
    function filterByTags(tags) {
        if (tags.length === 0) {
            contentCards.forEach(card => {
                card.style.display = 'block';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
            return;
        }
        
        contentCards.forEach(card => {
            const cardTags = card.dataset.tags.split(' ');
            const hasTag = tags.some(tag => cardTags.includes(tag));
            
            if (hasTag) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
}

// Configurar eventos de botones
function setupButtons() {
    // Botones de vista previa
    document.querySelectorAll('.preview-btn').forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.document-card, .image-card, .video-card');
            openPreview(card);
        });
    });
    
    // Botones de descarga
    document.querySelectorAll('.download-btn, .download-image-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            simulateDownload();
        });
    });
    
    // Botones de cita
    document.querySelectorAll('.cite-btn').forEach(button => {
        button.addEventListener('click', function() {
            showCitation();
        });
    });
    
    // Botones de play de video
    document.querySelectorAll('.video-play-btn').forEach(button => {
        button.addEventListener('click', function() {
            const videoCard = this.closest('.video-card');
            openVideo(videoCard);
        });
    });
}

// Simular descarga
function simulateDownload() {
    const downloadModal = document.createElement('div');
    downloadModal.className = 'download-modal';
    downloadModal.innerHTML = `
        <div class="download-content">
            <i class="fas fa-download fa-3x"></i>
            <h3>Descarga simulada</h3>
            <p>En una implementación real, el archivo comenzaría a descargarse.</p>
            <button class="close-download">Entendido</button>
        </div>
    `;
    
    document.body.appendChild(downloadModal);
    
    // Estilos
    const style = document.createElement('style');
    style.textContent = `
        .download-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
        }
        
        .download-content {
            background: white;
            padding: 40px;
            border-radius: 15px;
            text-align: center;
            max-width: 400px;
        }
        
        .download-content i {
            color: var(--accent-color);
            margin-bottom: 20px;
        }
        
        .download-content h3 {
            color: var(--primary-color);
            margin-bottom: 15px;
        }
        
        .close-download {
            background: var(--gradient-primary);
            color: white;
            border: none;
            padding: 12px 25px;
            border-radius: 8px;
            cursor: pointer;
            margin-top: 20px;
        }
    `;
    
    document.head.appendChild(style);
    
    downloadModal.querySelector('.close-download').addEventListener('click', function() {
        document.body.removeChild(downloadModal);
        document.head.removeChild(style);
    });
}

// Mostrar cita
function showCitation() {
    const citation = `Autor, A. (2023). Título del documento. En <i>Soy Patrimonio - Producción Científica</i>. Recuperado de https://soypatrimonio.org`;
    
    navigator.clipboard.writeText(citation.replace(/<[^>]*>/g, '')).then(() => {
        alert('Cita copiada al portapapeles:\n\n' + citation);
    }).catch(err => {
        console.error('Error al copiar: ', err);
        prompt('Copia la siguiente cita:', citation);
    });
}

// Configurar modal
function setupModal() {
    const modal = document.getElementById('previewModal');
    const modalClose = modal.querySelector('.modal-close');
    const modalBody = modal.querySelector('.modal-body');
    
    modalClose.addEventListener('click', function() {
        modal.classList.remove('active');
    });
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    // Cerrar con Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });
}

// Abrir vista previa
function openPreview(card) {
    const modal = document.getElementById('previewModal');
    const modalBody = modal.querySelector('.modal-body');
    
    let content = '';
    
    if (card.classList.contains('document-card')) {
        const title = card.querySelector('.document-title').textContent;
        const author = card.querySelector('.meta-item').textContent;
        const description = card.querySelector('.document-description').textContent;
        
        content = `
            <h2>${title}</h2>
            <p class="modal-author">${author}</p>
            <div class="modal-description">
                <p>${description}</p>
                <p>Esta es una vista previa simulada del documento. En una implementación real, se mostraría el documento completo o un extracto significativo.</p>
            </div>
            <div class="modal-preview">
                <div class="preview-placeholder">
                    <i class="fas fa-file-pdf fa-5x"></i>
                    <p>Vista previa del documento PDF</p>
                </div>
            </div>
        `;
    } else if (card.classList.contains('image-card')) {
        const imgSrc = card.querySelector('img').src;
        const title = card.querySelector('h3').textContent;
        
        content = `
            <h2>${title}</h2>
            <div class="modal-image">
                <img src="${imgSrc}" alt="${title}">
            </div>
            <p class="image-caption">Imagen de alta resolución para análisis científico</p>
        `;
    }
    
    modalBody.innerHTML = content;
    modal.classList.add('active');
}

// Abrir video
function openVideo(videoCard) {
    const modal = document.getElementById('previewModal');
    const modalBody = modal.querySelector('.modal-body');
    
    const title = videoCard.querySelector('h3').textContent;
    
    content = `
        <h2>${title}</h2>
        <div class="modal-video">
            <div class="video-placeholder">
                <i class="fas fa-play-circle fa-5x"></i>
                <p>Reproductor de video científico</p>
            </div>
        </div>
        <p>En una implementación real, aquí se cargaría el reproductor de video con el contenido científico.</p>
    `;
    
    modalBody.innerHTML = content;
    modal.classList.add('active');
}

// Navegación suave para la página
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            window.scrollTo({
                top: targetElement.offsetTop - 120,
                behavior: 'smooth'
            });
        }
    });
});