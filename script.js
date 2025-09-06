// Navegação suave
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

// Portfolio Carousel Functionality
class PortfolioCarousel {
    constructor() {
        this.carousel = document.querySelector('.portfolio-carousel');
        this.track = document.querySelector('.carousel-track');
        this.items = document.querySelectorAll('.portfolio-item');
        this.prevBtn = document.querySelector('.carousel-prev');
        this.nextBtn = document.querySelector('.carousel-next');
        this.indicators = document.querySelectorAll('.carousel-indicators .indicator');
        
        this.currentIndex = 0;
        this.itemsPerView = this.getItemsPerView();
        this.maxIndex = Math.max(0, this.items.length - this.itemsPerView);
        
        this.init();
    }
    
    getItemsPerView() {
        const width = window.innerWidth;
        if (width <= 480) return 1;
        if (width <= 768) return 1;
        return 2;
    }
    
    init() {
        if (!this.carousel) return;
        
        this.updateIndicators();
        this.updateCarousel();
        this.bindEvents();
        
        // Update on resize
        window.addEventListener('resize', () => {
            this.itemsPerView = this.getItemsPerView();
            this.maxIndex = Math.max(0, this.items.length - this.itemsPerView);
            this.currentIndex = Math.min(this.currentIndex, this.maxIndex);
            this.updateIndicators();
            this.updateCarousel();
        });
    }
    
    bindEvents() {
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.next());
        }
        
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goTo(index));
        });
        
        // Touch/swipe support
        let startX = 0;
        let isDragging = false;
        
        this.track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        });
        
        this.track.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
        });
        
        this.track.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            
            const endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.next();
                } else {
                    this.prev();
                }
            }
            
            isDragging = false;
        });
    }
    
    updateCarousel() {
        const containerWidth = this.carousel.offsetWidth;
        const itemWidth = this.items[0].offsetWidth;
        const gap = 20;
        
        let offset;
        
        if (this.itemsPerView === 1) {
            // Para mobile (1 item por vez), centralizar o item atual
            const centerPosition = (containerWidth - itemWidth) / 2;
            offset = (this.currentIndex * (itemWidth + gap)) - centerPosition;
            offset = Math.max(0, offset); // Não permitir valores negativos
        } else {
            // Para desktop (múltiplos itens), usar offset simples
            offset = this.currentIndex * (itemWidth + gap);
        }
        
        this.track.style.transform = `translateX(-${offset}px)`;
        
        // Update indicators
        this.indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentIndex);
        });
        
        // Update button states
        if (this.prevBtn) {
            this.prevBtn.disabled = this.currentIndex === 0;
        }
        if (this.nextBtn) {
            this.nextBtn.disabled = this.currentIndex >= this.maxIndex;
        }
    }
    
    updateIndicators() {
        // Create indicators based on actual number of slides needed
        const indicatorContainer = document.querySelector('.carousel-indicators');
        const totalSlides = Math.ceil(this.items.length / this.itemsPerView);
        
        // Clear existing indicators
        indicatorContainer.innerHTML = '';
        
        // Create new indicators
        for (let i = 0; i < totalSlides; i++) {
            const indicator = document.createElement('button');
            indicator.className = 'indicator';
            indicator.setAttribute('data-slide', i);
            if (i === this.currentIndex) {
                indicator.classList.add('active');
            }
            indicator.addEventListener('click', () => this.goTo(i));
            indicatorContainer.appendChild(indicator);
        }
        
        // Update indicators reference
        this.indicators = document.querySelectorAll('.carousel-indicators .indicator');
    }
    
    prev() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateCarousel();
        }
    }
    
    next() {
        if (this.currentIndex < this.maxIndex) {
            this.currentIndex++;
            this.updateCarousel();
        }
    }
    
    goTo(index) {
        this.currentIndex = Math.min(index, this.maxIndex);
        this.updateCarousel();
    }
}

// Modal and Image Carousel Functionality
class ModalCarousel {
    constructor() {
        this.modal = document.querySelector('.modal');
        this.modalContent = document.querySelector('.modal-content');
        this.modalClose = document.querySelector('.modal-close');
        this.modalTitle = document.querySelector('.modal-header h3');
        this.modalDescription = document.querySelector('.modal-header p');
        this.modalTrack = document.querySelector('.modal-carousel-track');
        this.modalPrevBtn = document.querySelector('.modal-carousel-prev');
        this.modalNextBtn = document.querySelector('.modal-carousel-next');
        this.modalIndicators = document.querySelector('.modal-carousel-indicators');
        
        this.currentImageIndex = 0;
        this.currentProject = null;
        
        this.projectData = {
            'design-grafico': {
                title: 'Design Gráfico',
                description: 'Criação de identidades visuais, logotipos e materiais gráficos únicos.',
                images: [
                    './src/imagens/texteImagem.jpg','./src/imagens/texteImagem.jpg','./src/imagens/texteImagem.jpg','./src/imagens/texteImagem.jpg'
                    
                ]
            },
            'desenvolvimento-web': {
                title: 'Desenvolvimento Web',
                description: 'Sites responsivos e aplicações web modernas com as melhores tecnologias.',
                images: [
                    './src/imagens/texteImagem.jpg','./src/imagens/texteImagem.jpg','./src/imagens/texteImagem.jpg'
                    
                ]
            },
            'marketing-digital': {
                title: 'Marketing Digital',
                description: 'Estratégias digitais para aumentar sua presença online e engajamento.',
                images: [
                    './src/imagens/texteImagem.jpg','./src/imagens/texteImagem.jpg','./src/imagens/texteImagem.jpg'
                ]
            },
            'consultoria': {
                title: 'Consultoria',
                description: 'Orientação especializada para otimizar seus processos e estratégias.',
                images: [
                    './src/imagens/texteImagem.jpg','./src/imagens/texteImagem.jpg','./src/imagens/texteImagem.jpg'
                ]
            }
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        // Portfolio item clicks
        document.querySelectorAll('.portfolio-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const projectId = item.getAttribute('data-project');
                this.openModal(projectId);
            });
        });
        
        // Modal close events
        if (this.modalClose) {
            this.modalClose.addEventListener('click', () => this.closeModal());
        }
        
        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) {
                    this.closeModal();
                }
            });
        }
        
        // Modal carousel navigation
        if (this.modalPrevBtn) {
            this.modalPrevBtn.addEventListener('click', () => this.prevImage());
        }
        
        if (this.modalNextBtn) {
            this.modalNextBtn.addEventListener('click', () => this.nextImage());
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.modal.classList.contains('active')) return;
            
            switch(e.key) {
                case 'Escape':
                    this.closeModal();
                    break;
                case 'ArrowLeft':
                    this.prevImage();
                    break;
                case 'ArrowRight':
                    this.nextImage();
                    break;
            }
        });
    }
    
    openModal(projectId) {
        const project = this.projectData[projectId];
        if (!project) return;
        
        this.currentProject = project;
        this.currentImageIndex = 0;
        
        // Update modal content
        if (this.modalTitle) this.modalTitle.textContent = project.title;
        if (this.modalDescription) this.modalDescription.textContent = project.description;
        
        // Create carousel items
        this.createCarouselItems(project.images);
        
        // Show modal
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        this.updateModalCarousel();
    }
    
    closeModal() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
        this.currentProject = null;
    }
    
    createCarouselItems(images) {
        // Clear existing items
        this.modalTrack.innerHTML = '';
        this.modalIndicators.innerHTML = '';
        
        // Create carousel items
        images.forEach((imageSrc, index) => {
            const item = document.createElement('div');
            item.className = 'modal-carousel-item';
            
            const img = document.createElement('img');
            img.src = imageSrc;
            img.alt = `${this.currentProject.title} - Imagem ${index + 1}`;
            
            item.appendChild(img);
            this.modalTrack.appendChild(item);
            
            // Create indicator
            const indicator = document.createElement('div');
            indicator.className = 'indicator';
            indicator.addEventListener('click', () => this.goToImage(index));
            this.modalIndicators.appendChild(indicator);
        });
    }
    
    updateModalCarousel() {
        if (!this.currentProject) return;
        
        const translateX = -this.currentImageIndex * 100;
        this.modalTrack.style.transform = `translateX(${translateX}%)`;
        
        // Update indicators
        const indicators = this.modalIndicators.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentImageIndex);
        });
        
        // Update button states
        const images = this.currentProject.images;
        if (this.modalPrevBtn) {
            this.modalPrevBtn.style.opacity = this.currentImageIndex === 0 ? '0.5' : '1';
        }
        
        if (this.modalNextBtn) {
            this.modalNextBtn.style.opacity = this.currentImageIndex >= images.length - 1 ? '0.5' : '1';
        }
    }
    
    prevImage() {
        if (!this.currentProject || this.currentImageIndex === 0) return;
        
        this.currentImageIndex--;
        this.updateModalCarousel();
    }
    
    nextImage() {
        if (!this.currentProject) return;
        
        const maxIndex = this.currentProject.images.length - 1;
        if (this.currentImageIndex >= maxIndex) return;
        
        this.currentImageIndex++;
        this.updateModalCarousel();
    }
    
    goToImage(index) {
        if (!this.currentProject) return;
        
        this.currentImageIndex = index;
        this.updateModalCarousel();
    }
}

// Initialize portfolio carousel and modal
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioCarousel();
    new ModalCarousel();
});

// Menu mobile toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// Efeito de scroll no header
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(10, 3, 54, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(219, 0, 126, 0.3)';
    } else {
        header.style.background = 'rgba(10, 3, 54, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Animação de entrada dos elementos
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

// Aplicar animação aos elementos
document.querySelectorAll('.service-card, .portfolio-item, .stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Formulário de contato
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simular envio do formulário
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = 'Mensagem Enviada!';
            submitBtn.style.background = '#48bb78';
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                contactForm.reset();
            }, 2000);
        }, 1500);
    });
}

// Adicionar estilos CSS para menu mobile via JavaScript
const mobileMenuStyles = `
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 70px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 70px);
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(10px);
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            padding-top: 2rem;
            transition: left 0.3s ease;
            z-index: 999;
        }
        
        .nav-menu.active {
            left: 0;
        }
        
        .nav-menu li {
            margin: 1rem 0;
        }
        
        .nav-menu a {
            font-size: 1.2rem;
            font-weight: 500;
        }
        
        .nav-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .nav-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .nav-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
`;

// Adicionar os estilos ao documento
const styleSheet = document.createElement('style');
styleSheet.textContent = mobileMenuStyles;
document.head.appendChild(styleSheet);

// Efeito de digitação no título
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Aplicar efeito de digitação quando a página carregar
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-text h2 .highlight');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 150);
        }, 1000);
    }
});