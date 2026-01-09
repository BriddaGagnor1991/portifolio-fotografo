// Dados da galeria
const galleryData = [
    {
        id: 1,
        category: 'natureza',
        title: 'Aurora Boreal',
        description: 'Capturada no extremo norte da Noruega, esta aurora boreal mostra a dança mágica das luzes no céu ártico.',
        image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/be/1a/eb/caption.jpg?w=1200&h=-1&s=1'
    },
    {
        id: 2,
        category: 'natureza',
        title: 'Floresta Nebulosa',
        description: 'Manhã de neblina em uma floresta antiga, criando uma atmosfera mística e onírica.',
        image: 'https://zonacuriosa.com/wp-content/uploads/2022/03/o-que-sao-florestas-nubladas-1.jpg'
    },
    {
        id: 3,
        category: 'natureza',
        title: 'Cachoeira Selvagem',
        description: 'A força e a beleza da natureza em uma cachoeira isolada no coração da mata.',
        image: 'https://media.tacdn.com/media/attractions-splice-spp-674x446/0f/c7/2f/34.jpg'
    },
    {
        id: 4,
        category: 'natureza',
        title: 'Pôr do Sol no Deserto',
        description: 'As cores vibrantes do entardecer pintam as dunas de ouro e fogo.',
        image: 'https://thumbs.dreamstime.com/b/por-do-sol-no-deserto-45829534.jpg'
    },
    {
        id: 5,
        category: 'retratos',
        title: 'Olhar Profundo',
        description: 'Retrato íntimo capturando a essência e emoção em um momento único.',
        image: 'https://www.dicasdemulher.com.br/wp-content/uploads/2013/01/aprenda-a-conquistar-com-o-olhar.jpg'
    },
    {
        id: 6,
        category: 'retratos',
        title: 'Sorriso Autêntico',
        description: 'A alegria genuína capturada em um momento espontâneo e natural.',
        image: 'https://img.freepik.com/fotos-premium/sorriso-sincero-retrato-de-uma-jovem-linda-com-sardas-no-rosto-sorrindo-e-mantendo-os-olhos-fechados-em-pe-contra-um-fundo-cinza_425904-19223.jpg'
    },
    {
        id: 7,
        category: 'retratos',
        title: 'Expressão Contemplativa',
        description: 'Um momento de introspecção e reflexão, revelando a profundidade humana.',
        image: 'https://images.pexels.com/photos/7588314/pexels-photo-7588314.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
        id: 8,
        category: 'retratos',
        title: 'Retrato em Preto e Branco',
        description: 'A simplicidade e elegância do preto e branco destacam a personalidade única.',
        image: 'https://fotografiacega.com.br/wp-content/uploads/2021/10/Portfolio-Retrato-em-preto-e-branco-Imagem-02-scaled.jpg'
    },
    {
        id: 9,
        category: 'urbano',
        title: 'Arquitetura Moderna',
        description: 'Linhas geométricas e formas arquitetônicas criando composições visuais impactantes.',
        image: 'https://followthecolours.com.br/wp-content/uploads/2025/03/capa-ftcmag-zaha-hadid-arch-1296x700.webp'
    },
    {
        id: 10,
        category: 'urbano',
        title: 'Ruas Iluminadas',
        description: 'A vida noturna da cidade capturada em suas cores e movimentos vibrantes.',
        image: 'https://www.tribunapr.com.br/wp-content/uploads/2022/08/26130706/rua-sao-francisco-Hully-Paiva-SMCS3-970x550.jpg'
    },
    {
        id: 11,
        category: 'urbano',
        title: 'Skyline Urbano',
        description: 'A grandiosidade das metrópoles vista do alto, mostrando a complexidade urbana.',
        image: 'https://images.unsplash.com/Ys-DBJeX0nE.JPG?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
        id: 12,
        category: 'urbano',
        title: 'Grafites e Arte Urbana',
        description: 'A expressão artística nas ruas, transformando muros em galerias a céu aberto.',
        image: 'https://www.quintoandar.com.br/guias/wp-content/uploads/2025/06/Arte-urbana-Beco-do-Batman-em-Sao-Paulo.webp'
    }
];

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initCustomCursor();
    initHeroSlides();
    initNavigation();
    initGallery();
    initModal();
    initContactForm();
    initScrollAnimations();
    initParallax();
    initTiltEffects();
    initParticles();
    initTextReveal();
    initScrollProgress();
    initWhatsAppButton();
    hideCameraIconOnMobile();
});

// Hide camera icon on mobile
function hideCameraIconOnMobile() {
    let cameraIconClone = null;
    let cameraIconParent = null;
    let cameraIconNextSibling = null;
    
    function checkMobile() {
        const cameraIcon = document.querySelector('.camera-icon');
        
        if (window.innerWidth <= 640) {
            // Remove completamente o elemento do DOM se existir
            if (cameraIcon && cameraIcon.parentNode) {
                cameraIconClone = cameraIcon.cloneNode(true);
                cameraIconParent = cameraIcon.parentNode;
                cameraIconNextSibling = cameraIcon.nextSibling;
                cameraIcon.remove();
            }
            // Garantir que o gap seja 0
            const heroTitle = document.querySelector('.hero-title');
            if (heroTitle) {
                heroTitle.style.gap = '0';
            }
        } else {
            // Restaura o elemento se existir clone e não estiver no DOM
            if (cameraIconClone && !document.querySelector('.camera-icon') && cameraIconParent) {
                if (cameraIconNextSibling) {
                    cameraIconParent.insertBefore(cameraIconClone, cameraIconNextSibling);
                } else {
                    cameraIconParent.insertBefore(cameraIconClone, cameraIconParent.firstChild);
                }
                cameraIconClone = null;
                cameraIconParent = null;
                cameraIconNextSibling = null;
            }
            const heroTitle = document.querySelector('.hero-title');
            if (heroTitle) {
                heroTitle.style.gap = '';
            }
        }
    }
    
    // Verifica imediatamente
    checkMobile();
    
    // Escuta mudanças de tamanho
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(checkMobile, 100);
    });
    
    // Verifica novamente após carregamento completo
    setTimeout(checkMobile, 200);
    setTimeout(checkMobile, 500);
}

// Hero Slides
function initHeroSlides() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    let currentSlide = 0;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
        
        // Add zoom effect
        slides[currentSlide].style.transform = 'scale(1.1)';
        setTimeout(() => {
            slides[currentSlide].style.transform = 'scale(1)';
        }, 100);
    }

    // Initial zoom
    slides[0].style.transform = 'scale(1.1)';
    setTimeout(() => {
        slides[0].style.transform = 'scale(1)';
    }, 100);

    setInterval(nextSlide, 5000);
    
    // Add transition to slides
    slides.forEach(slide => {
        slide.style.transition = 'opacity 2s ease-in-out, transform 10s ease-in-out';
    });
}

// Navigation
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const menuOverlay = document.getElementById('menuOverlay');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    function toggleMenu() {
        const isActive = navMenu.classList.contains('active');
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        
        if (menuOverlay) {
            if (!isActive) {
                menuOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            } else {
                menuOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    }

    function closeMenu() {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        if (menuOverlay) {
            menuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', toggleMenu);
    }

    // Close menu on overlay click
    if (menuOverlay) {
        menuOverlay.addEventListener('click', closeMenu);
    }

    // Close menu on link click
    if (navMenu) {
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMenu();
            });
        });
    }

    // Close menu on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });
}

// Gallery
function initGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    let currentFilter = 'all';

    // Render gallery
    function renderGallery(filter = 'all') {
        // Add loading state
        galleryGrid.classList.add('loading');
        
        // Fade out existing items
        const existingItems = galleryGrid.querySelectorAll('.gallery-item');
        existingItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8) rotateY(90deg)';
            }, index * 50);
        });
        
        setTimeout(() => {
            galleryGrid.innerHTML = '';
            const filteredData = filter === 'all' 
                ? galleryData 
                : galleryData.filter(item => item.category === filter);

            filteredData.forEach((item, index) => {
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item';
                galleryItem.dataset.category = item.category;
                galleryItem.style.animationDelay = `${index * 0.08}s`;
                
                // Add random rotation variations
                const randomRotation = (Math.random() - 0.5) * 10;
                const randomScale = 0.7 + Math.random() * 0.2;
                
                galleryItem.innerHTML = `
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <div class="gallery-item-info">
                        <h3>${item.title}</h3>
                        <p>${item.category}</p>
                    </div>
                `;

                galleryItem.addEventListener('click', () => {
                    openModal(item);
                });
                
                // Add ripple effect on click
                galleryItem.addEventListener('click', function(e) {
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
                        background: rgba(212, 175, 55, 0.5);
                        left: ${x}px;
                        top: ${y}px;
                        transform: scale(0);
                        animation: ripple 0.6s ease-out;
                        pointer-events: none;
                        z-index: 10;
                    `;
                    
                    this.appendChild(ripple);
                    
                    setTimeout(() => {
                        ripple.remove();
                    }, 600);
                });

                // Add mouse move parallax effect
                galleryItem.addEventListener('mousemove', function(e) {
                    const rect = this.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const moveX = (x - centerX) / 10;
                    const moveY = (y - centerY) / 10;
                    
                    this.style.transform = `scale(1.08) translate(${moveX}px, ${moveY}px) rotateY(-8deg) rotateX(5deg)`;
                });

                galleryItem.addEventListener('mouseleave', function() {
                    this.style.transform = '';
                });

                galleryGrid.appendChild(galleryItem);
            });

            // Remove loading state and animate items
            setTimeout(() => {
                galleryGrid.classList.remove('loading');
                const items = galleryGrid.querySelectorAll('.gallery-item');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate');
                    }, index * 80);
                });
            }, 200);
        }, 300);
    }

    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderGallery(currentFilter);
        });
    });

    // Initial render
    renderGallery();
    
    // Add floating particles to gallery section
    initGalleryParticles();
}

// Gallery Particles Effect
function initGalleryParticles() {
    const galeria = document.getElementById('galeria');
    if (!galeria) return;
    
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'gallery-particle';
        const size = Math.random() * 3 + 1;
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(212, 175, 55, ${Math.random() * 0.3 + 0.1});
            border-radius: 50%;
            left: ${startX}%;
            top: ${startY}%;
            pointer-events: none;
            z-index: 0;
            animation: floatParticle ${duration}s ease-in-out ${delay}s infinite;
            box-shadow: 0 0 ${size * 3}px rgba(212, 175, 55, 0.5);
        `;
        
        galeria.appendChild(particle);
    }
    
    // Add particle animation style
    if (!document.getElementById('galleryParticleStyles')) {
        const style = document.createElement('style');
        style.id = 'galleryParticleStyles';
        style.textContent = `
            @keyframes floatParticle {
                0%, 100% {
                    transform: translate(0, 0) scale(1);
                    opacity: 0.3;
                }
                25% {
                    transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.2);
                    opacity: 0.6;
                }
                50% {
                    transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0.8);
                    opacity: 0.4;
                }
                75% {
                    transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.1);
                    opacity: 0.5;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Modal
function initModal() {
    const modal = document.getElementById('modal');
    const modalClose = document.getElementById('modalClose');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');

    function openModal(item) {
        modalImage.src = item.image;
        modalImage.alt = item.title;
        modalTitle.textContent = item.title;
        modalDescription.textContent = item.description;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Close on X click
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Make openModal available globally
    window.openModal = openModal;
    
    // Add ripple animation style
    if (!document.getElementById('rippleStyles')) {
        const style = document.createElement('style');
        style.id = 'rippleStyles';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Contact Form
function initContactForm() {
    const form = document.getElementById('contatoForm');
    const formSuccess = document.getElementById('formSuccess');
    const inputs = form.querySelectorAll('input, textarea');

    // Remove error class on input
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('error');
            const errorMsg = input.parentElement.querySelector('.error-message');
            if (errorMsg) {
                errorMsg.textContent = '';
            }
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;

        inputs.forEach(input => {
            const errorMsg = input.parentElement.querySelector('.error-message');
            
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('error');
                if (errorMsg) {
                    errorMsg.textContent = 'Este campo é obrigatório';
                }
            } else if (input.type === 'email' && !isValidEmail(input.value)) {
                isValid = false;
                input.classList.add('error');
                if (errorMsg) {
                    errorMsg.textContent = 'Email inválido';
                }
            } else {
                input.classList.remove('error');
                if (errorMsg) {
                    errorMsg.textContent = '';
                }
            }
        });

        if (isValid) {
            // Get form values
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();
            
            // Format message for WhatsApp
            const whatsappMessage = `Olá! Meu nome é *${nome}*\n\nEmail: ${email}\n\nMensagem:\n${mensagem}`;
            
            // Encode message for URL
            const encodedMessage = encodeURIComponent(whatsappMessage);
            
            // WhatsApp number (substitua pelo seu número com código do país, sem + e espaços)
            // Exemplo: 5511999999999 (55 = Brasil, 11 = DDD, 999999999 = número)
            // Formato: código do país + DDD + número (sem espaços, sem +, sem parênteses)
            const whatsappNumber = '5511999999999'; // ⚠️ ALTERE AQUI COM SEU NÚMERO DO WHATSAPP
            
            // Create WhatsApp URL
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            
            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');
            
            // Show success message
            formSuccess.classList.add('active');
            form.reset();
            
            // Scroll to success message
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            // Add confetti effect
            createConfetti();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                formSuccess.classList.remove('active');
            }, 5000);
        }
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// WhatsApp Button
function initWhatsAppButton() {
    const whatsappFloat = document.getElementById('whatsappFloat');
    if (!whatsappFloat) return;
    
    // WhatsApp number (mesmo número usado no formulário)
    // Formato: código do país + DDD + número (sem espaços, sem +, sem parênteses)
    const whatsappNumber = '5511999999999'; // ⚠️ ALTERE AQUI COM SEU NÚMERO DO WHATSAPP
    
    // Update href
    whatsappFloat.href = `https://wa.me/${whatsappNumber}`;
    
    // Add click animation
    whatsappFloat.addEventListener('click', function() {
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
}

// Scroll Progress Bar
function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    if (!progressBar) return;
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Confetti Effect
function createConfetti() {
    const confettiCount = 50;
    const colors = ['#D4AF37', '#ffffff', '#ffd700'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 10 + 5;
        const startX = Math.random() * window.innerWidth;
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 0.5;
        
        confetti.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            left: ${startX}px;
            top: -10px;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            pointer-events: none;
            z-index: 9999;
            animation: confettiFall ${duration}s ease-in ${delay}s forwards;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, (duration + delay) * 1000);
    }
    
    // Add confetti animation style
    if (!document.getElementById('confettiStyles')) {
        const style = document.createElement('style');
        style.id = 'confettiStyles';
        style.textContent = `
            @keyframes confettiFall {
                to {
                    transform: translateY(${window.innerHeight + 100}px) rotate(720deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Custom Cursor
function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursorDot');
    
    if (!cursor || !cursorDot) return;
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        // Smooth cursor movement
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        // Smooth dot movement (faster)
        dotX += (mouseX - dotX) * 0.2;
        dotY += (mouseY - dotY) * 0.2;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .gallery-item, .filter-btn, .skill-item');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
        el.addEventListener('mousedown', () => {
            cursor.classList.add('click');
        });
        el.addEventListener('mouseup', () => {
            cursor.classList.remove('click');
        });
    });
}

// Parallax Effect
function initParallax() {
    const hero = document.getElementById('hero');
    const sobreImage = document.querySelector('.sobre-image');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        if (hero) {
            const heroContent = hero.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                heroContent.style.opacity = 1 - (scrolled / 500);
            }
        }
        
        if (sobreImage) {
            const rect = sobreImage.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const offset = (rect.top - window.innerHeight / 2) * 0.1;
                sobreImage.style.transform = `translateY(${offset}px)`;
            }
        }
    });
}

// 3D Tilt Effects
function initTiltEffects() {
    const tiltElements = document.querySelectorAll('.skill-item, .gallery-item, .sobre-image');
    
    tiltElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
}

// Particles Effect
function initParticles() {
    const hero = document.getElementById('hero');
    if (!hero) return;
    
    const particleCount = 50;
    const particles = [];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(212, 175, 55, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            pointer-events: none;
            z-index: 1;
            animation: floatParticle ${Math.random() * 20 + 10}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
        `;
        hero.appendChild(particle);
        particles.push(particle);
    }
    
    // Add CSS animation
    if (!document.getElementById('particleStyles')) {
        const style = document.createElement('style');
        style.id = 'particleStyles';
        style.textContent = `
            @keyframes floatParticle {
                0%, 100% {
                    transform: translate(0, 0) scale(1);
                    opacity: 0.3;
                }
                25% {
                    transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.2);
                    opacity: 0.6;
                }
                50% {
                    transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0.8);
                    opacity: 0.4;
                }
                75% {
                    transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.1);
                    opacity: 0.5;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Text Reveal Animation
function initTextReveal() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        observer.observe(title);
        // Also observe wrapper
        const wrapper = title.parentElement;
        if (wrapper && wrapper.classList.contains('section-title-wrapper')) {
            observer.observe(wrapper);
        }
    });
    
    // Observe text elements
    const textElements = document.querySelectorAll('.sobre-text, .sobre-intro, p');
    textElements.forEach(el => {
        observer.observe(el);
    });
    
    // Observe contato section
    const contatoContent = document.querySelector('.contato-content');
    if (contatoContent) {
        const contatoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    // Animate social links
                    const socialLinks = entry.target.querySelector('.social-links');
                    if (socialLinks) {
                        socialLinks.classList.add('animate');
                    }
                    // Animate form groups individually
                    const formGroups = entry.target.querySelectorAll('.form-group');
                    formGroups.forEach((group, index) => {
                        setTimeout(() => {
                            group.classList.add('animate');
                        }, index * 100);
                    });
                }
            });
        }, { threshold: 0.2 });
        contatoObserver.observe(contatoContent);
    }
    
    // Observe footer
    const footer = document.querySelector('.footer');
    const footerContent = document.querySelector('.footer-content');
    if (footer && footerContent) {
        const footerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    footerContent.classList.add('animate');
                    const footerBottom = footer.querySelector('.footer-bottom');
                    if (footerBottom) {
                        setTimeout(() => {
                            footerBottom.classList.add('animate');
                        }, 500);
                    }
                }
            });
        }, { threshold: 0.1 });
        footerObserver.observe(footer);
    }
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 100);
            }
        });
    }, observerOptions);

    // Observe sobre-content
    const sobreContent = document.querySelector('.sobre-content');
    if (sobreContent) {
        const contentObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, { threshold: 0.2 });
        contentObserver.observe(sobreContent);
    }

    // Observe elements
    const animateElements = document.querySelectorAll('.sobre-text, .skill-item, .gallery-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add stagger animation to skill items
    const skillItems = document.querySelectorAll('.skill-item');
    if (skillItems.length > 0) {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('animate');
                    }, index * 150);
                }
            });
        }, { threshold: 0.2 });
        skillItems.forEach(item => skillObserver.observe(item));
    }
}

