// ============ NAVIGATION ACTIVE ============
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ============ PORTFOLIO FILTERS ============
function initPortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterButtons.length === 0) return; // Si no hay botones, salir

    // Set initial aria-pressed states
    filterButtons.forEach(button => {
        const isActive = button.classList.contains('active');
        button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button and aria-pressed attributes
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');

            // Filter gallery items
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
}

function initPortfolioModal() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('portfolioModal');
    const modalClose = document.getElementById('modalClose');
    const modalMedia = document.getElementById('modalMedia');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalCategory = document.getElementById('modalCategory');
    const modalType = document.getElementById('modalType');

    if (!modal || !galleryItems.length) return;

    const closeModal = () => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        modalMedia.innerHTML = '';
    };

    // Set initial aria-hidden state
    modal.setAttribute('aria-hidden', 'true');

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.dataset.title || 'Proyecto del portafolio';
            const description = this.dataset.description || 'Detalles del proyecto no disponibles.';
            const category = this.dataset.category || 'Portafolio';
            const type = this.dataset.type || 'image';
            const src = this.dataset.src || '';

            modalTitle.textContent = title;
            modalDescription.textContent = description;
            modalCategory.textContent = category;
            modalType.textContent = type === 'video' ? 'Video 16:9' : 'Imagen 16:9';

            if (src) {
                if (type === 'video') {
                    modalMedia.innerHTML = `<video controls autoplay muted playsinline><source src="${src}" type="video/mp4"></video>`;
                } else {
                    modalMedia.innerHTML = `<img src="${src}" alt="${title}">`;
                }
            } else {
                modalMedia.innerHTML = `<div class="modal-placeholder">Vista previa no disponible</div>`;
            }

            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
        });
    });

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });
}

function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (!navToggle || !navbar) return;

    // Update aria-label based on menu state
    const updateAriaLabel = () => {
        const isOpen = navbar.classList.contains('nav-open');
        navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    };

    navToggle.addEventListener('click', function() {
        navbar.classList.toggle('nav-open');
        updateAriaLabel();
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navbar.classList.remove('nav-open');
            updateAriaLabel();
        });
    });

    // Initialize with correct aria-label
    updateAriaLabel();
}

// ============ CONTACT FORM ============
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Simple validation
        if (!name || !email || !message) {
            alert('Por favor completa todos los campos requeridos');
            return;
        }

        // Show success message
        const successMessage = document.querySelector('.success-message');
        const formContainer = document.querySelector('.contact-form');
        
        if (successMessage && formContainer) {
            successMessage.classList.add('show');
            
            // Hide form
            formContainer.style.display = 'none';

            // Reset form for future use (but keep hidden)
            contactForm.reset();

            // Optional: Hide success message and show form again after 5 seconds
            setTimeout(() => {
                successMessage.classList.remove('show');
                formContainer.style.display = 'block';
            }, 5000);
        }
    });
}

// ============ SERVICE PACKAGE SELECTION ============
function initServicePackageSelection() {
    const packageButtons = document.querySelectorAll('.package-select');
    const packageCards = document.querySelectorAll('.package-card');
    const serviceModal = document.getElementById('serviceModal');
    const serviceModalClose = document.getElementById('serviceModalClose');
    const selectedPackageName = document.getElementById('selectedPackageName');
    const selectedPackagePrice = document.getElementById('selectedPackagePrice');
    const selectedPackageDesc = document.getElementById('selectedPackageDesc');
    const selectedPackageInput = document.getElementById('servicePackage');
    const selectedPackagePriceInput = document.getElementById('servicePrice');

    if (!packageButtons.length || !serviceModal) return;

    // Set initial aria-hidden state
    serviceModal.setAttribute('aria-hidden', 'true');

    const openModal = () => {
        serviceModal.classList.add('open');
        serviceModal.setAttribute('aria-hidden', 'false');
    };

    const closeModal = () => {
        serviceModal.classList.remove('open');
        serviceModal.setAttribute('aria-hidden', 'true');
    };

    packageButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.package-card');
            const title = card.dataset.title;
            const price = card.dataset.price;
            const description = card.dataset.description;

            packageCards.forEach(item => item.classList.remove('active'));
            card.classList.add('active');

            selectedPackageName.textContent = title;
            selectedPackagePrice.textContent = `${price} Bs`;
            selectedPackageDesc.textContent = description;
            selectedPackageInput.value = title;
            selectedPackagePriceInput.value = price;

            document.querySelector('.package-summary').classList.add('visible');
            document.querySelector('.services-form').classList.add('visible');
            openModal();
        });
    });

    if (serviceModalClose) {
        serviceModalClose.addEventListener('click', closeModal);
    }

    serviceModal.addEventListener('click', function(event) {
        if (event.target === serviceModal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && serviceModal.classList.contains('open')) {
            closeModal();
        }
    });
}

function initServicePackageForm() {
    const packageForm = document.getElementById('packageForm');
    if (!packageForm) return;

    packageForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const packageName = document.getElementById('servicePackage').value.trim();
        const clientName = document.getElementById('clientName').value.trim();
        const clientEmail = document.getElementById('clientEmail').value.trim();
        const cardNumber = document.getElementById('cardNumber').value.trim();
        const cardName = document.getElementById('cardName').value.trim();
        const cardExpiry = document.getElementById('cardExpiry').value.trim();
        const cardCvc = document.getElementById('cardCvc').value.trim();

        if (!packageName || !clientName || !clientEmail || !cardNumber || !cardName || !cardExpiry || !cardCvc) {
            alert('Por favor completa todos los campos obligatorios del pago.');
            return;
        }

        alert(`Gracias ${clientName}! Tu paquete ${packageName} ha sido seleccionado por ${document.getElementById('servicePrice').value}.

Nos pondremos en contacto pronto para finalizar el proceso.`);
        packageForm.reset();
        document.querySelectorAll('.package-card.active').forEach(card => card.classList.remove('active'));
        document.querySelector('.package-summary').classList.remove('visible');
        document.querySelector('.services-form').classList.remove('visible');
        if (serviceModal) {
            serviceModal.classList.remove('open');
        }
    });
}

// ============ SMOOTH SCROLL ============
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

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', function() {
    setActiveNav();
    initMobileMenu();
    initPortfolioFilters();
    initPortfolioModal();
    initContactForm();
    initServicePackageSelection();
    initServicePackageForm();

    // Add animation to elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.project-card, .team-member, .value-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
