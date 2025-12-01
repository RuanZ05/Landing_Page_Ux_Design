// ============================================
// Variáveis Globais
// ============================================
const nav = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');
const scrollTopBtn = document.getElementById('scroll-top');
const registerForm = document.getElementById('register-form');
const testimonialsCarousel = document.getElementById('testimonials-carousel');
const testimonialsPrev = document.getElementById('testimonials-prev');
const testimonialsNext = document.getElementById('testimonials-next');
const testimonialsDots = document.getElementById('testimonials-dots');

// ============================================
// Header Scroll Effect
// ============================================
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Adiciona classe quando scrolla
    if (currentScroll > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    // Mostra/esconde botão de voltar ao topo
    if (currentScroll > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
    
    lastScroll = currentScroll;
});

// ============================================
// Menu Mobile Toggle
// ============================================
if (navToggle) {
    navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
        
        // Previne scroll do body quando menu está aberto
        if (!isExpanded) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
}

// Fecha menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });
});

// Fecha menu ao clicar fora
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
});

// ============================================
// Scroll to Top
// ============================================
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// Active Navigation Link
// ============================================
const sections = document.querySelectorAll('section[id]');

function setActiveNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', setActiveNavLink);

// ============================================
// Smooth Scroll para Links Internos
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Ignora links desabilitados ou links que apontam apenas para #
        if (this.getAttribute('aria-disabled') === 'true' || href === '#') {
            e.preventDefault();
            return;
        }
        
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============================================
// Validação e Envio do Formulário
// ============================================
if (registerForm) {
    // Máscara de telefone
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length <= 11) {
                if (value.length <= 10) {
                    value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
                } else {
                    value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
                }
                e.target.value = value;
            }
        });
    }
    
    // Validação em tempo real
    const inputs = registerForm.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });
    
    // Validação de campo individual
    function validateField(field) {
        const errorElement = document.getElementById(`${field.id}-error`);
        let isValid = true;
        let errorMessage = '';
        
        // Remove classes de erro anteriores
        field.classList.remove('error');
        if (errorElement) {
            errorElement.textContent = '';
        }
        
        // Validação de campo obrigatório
        if (field.hasAttribute('required') && !field.value.trim()) {
            isValid = false;
            errorMessage = 'Este campo é obrigatório';
        }
        
        // Validação de email
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                isValid = false;
                errorMessage = 'Por favor, insira um e-mail válido';
            }
        }
        
        // Validação de telefone
        if (field.type === 'tel' && field.value) {
            const phoneRegex = /^\(\d{2}\) \d{4,5}-\d{4}$/;
            if (!phoneRegex.test(field.value)) {
                isValid = false;
                errorMessage = 'Por favor, insira um telefone válido';
            }
        }
        
        // Validação de checkbox
        if (field.type === 'checkbox' && field.hasAttribute('required') && !field.checked) {
            isValid = false;
            errorMessage = 'Você precisa aceitar os termos';
        }
        
        // Mostra erro se inválido
        if (!isValid) {
            field.classList.add('error');
            if (errorElement) {
                errorElement.textContent = errorMessage;
            }
        }
        
        return isValid;
    }
    
    // Validação completa do formulário
    function validateForm() {
        let isFormValid = true;
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });
        
        return isFormValid;
    }
    
    // Envio do formulário
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Valida formulário
        if (!validateForm()) {
            // Foca no primeiro campo com erro
            const firstError = registerForm.querySelector('.error');
            if (firstError) {
                firstError.focus();
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }
        
        // Desabilita botão e mostra loading
        const submitBtn = document.getElementById('submit-btn');
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Coleta dados do formulário
        const formData = new FormData(registerForm);
        const data = Object.fromEntries(formData);
        
        // Simula envio (substitua por chamada real à API)
        try {
            // Simula delay de rede
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Aqui você faria a chamada real à API
            // const response = await fetch('/api/cadastro', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(data)
            // });
            
            // Mostra mensagem de sucesso
            const successMessage = document.getElementById('form-success');
            successMessage.textContent = 'Cadastro realizado com sucesso! Em breve entraremos em contato.';
            successMessage.classList.add('show');
            
            // Limpa formulário
            registerForm.reset();
            
            // Scroll para mensagem de sucesso
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Esconde mensagem após 5 segundos
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 5000);
            
        } catch (error) {
            // Mostra mensagem de erro
            const successMessage = document.getElementById('form-success');
            successMessage.textContent = 'Erro ao enviar cadastro. Por favor, tente novamente.';
            successMessage.style.backgroundColor = 'var(--color-error)';
            successMessage.classList.add('show');
            
            console.error('Erro ao enviar formulário:', error);
        } finally {
            // Reabilita botão
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}


// ============================================
// Animações de Scroll (Intersection Observer)
// ============================================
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

// Observa elementos para animação
const animateElements = document.querySelectorAll('.feature-card, .module-card, .testimonial-card');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// ============================================
// Performance - Lazy Loading de Imagens
// ============================================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback para navegadores que não suportam lazy loading nativo
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ============================================
// Prevenção de Links Desabilitados
// ============================================
document.querySelectorAll('a[aria-disabled="true"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        // Feedback visual de clique
        link.style.transform = 'scale(0.95)';
        setTimeout(() => {
            link.style.transform = '';
        }, 150);
    });
});

// ============================================
// Feedback de Carregamento da Página
// ============================================
window.addEventListener('load', () => {
    // Remove qualquer loader se existir
    document.body.classList.add('loaded');
    
    // Log de performance (apenas em desenvolvimento)
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Tempo de carregamento: ${(pageLoadTime / 1000).toFixed(2)}s`);
    }
});

// ============================================
// Acessibilidade - Navegação por Teclado
// ============================================
// Melhora navegação por teclado em elementos customizados
document.querySelectorAll('.btn, .nav__toggle').forEach(element => {
    element.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            element.click();
        }
    });
});

// ============================================
// Prevenção de Múltiplos Envios
// ============================================
let isSubmitting = false;

if (registerForm) {
    registerForm.addEventListener('submit', () => {
        if (isSubmitting) {
            return false;
        }
        isSubmitting = true;
        
        setTimeout(() => {
            isSubmitting = false;
        }, 3000);
    });
}

// ============================================
// Carrossel de Depoimentos
// ============================================
if (testimonialsCarousel) {
    const cards = testimonialsCarousel.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    
    // Criar dots de navegação
    function createDots() {
        if (!testimonialsDots) return;
        
        // Criar um dot para cada card
        cards.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('testimonials__dot');
            dot.setAttribute('aria-label', `Ir para depoimento ${index + 1}`);
            dot.setAttribute('role', 'tab');
            if (index === 0) {
                dot.classList.add('active');
            }
            dot.addEventListener('click', () => goToSlide(index));
            testimonialsDots.appendChild(dot);
        });
    }
    
    // Ir para slide específico
    function goToSlide(index) {
        currentIndex = index;
        
        // Remover classe active de todos os cards
        cards.forEach((card, i) => {
            card.classList.remove('active');
            card.style.order = '10';
        });
        
        // Adicionar classe active aos 3 cards visíveis (sempre 3 por vez)
        for (let i = 0; i < 3; i++) {
            const cardIndex = (currentIndex + i) % cards.length;
            cards[cardIndex].classList.add('active');
            cards[cardIndex].style.order = String(i + 1);
        }
        
        updateDots();
    }
    
    // Atualizar dots ativos
    function updateDots() {
        if (!testimonialsDots) return;
        const dots = testimonialsDots.querySelectorAll('.testimonials__dot');
        const numVisible = Math.min(3, cards.length);
        
        dots.forEach((dot, index) => {
            // Verificar se o card está visível
            let isVisible = false;
            for (let i = 0; i < numVisible; i++) {
                const cardIndex = (currentIndex + i) % cards.length;
                if (cardIndex === index) {
                    isVisible = true;
                    break;
                }
            }
            
            if (isVisible) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    // Próximo slide
    function nextSlide() {
        // Avança 1 posição (rotação suave)
        currentIndex = (currentIndex + 1) % cards.length;
        goToSlide(currentIndex);
    }
    
    // Slide anterior
    function prevSlide() {
        // Volta 1 posição (rotação suave)
        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
        goToSlide(currentIndex);
    }
    
    // Inicializar cards visíveis
    function initVisibleCards() {
        // Mostrar apenas os 3 primeiros cards
        cards.forEach((card, index) => {
            if (index < 3) {
                card.classList.add('active');
                card.style.order = String(index + 1);
            } else {
                card.classList.remove('active');
                card.style.order = '10';
            }
        });
    }
    
    // Event listeners para botões
    if (testimonialsNext) {
        testimonialsNext.addEventListener('click', () => {
            nextSlide();
        });
    }
    
    if (testimonialsPrev) {
        testimonialsPrev.addEventListener('click', () => {
            prevSlide();
        });
    }
    
    // Inicializar
    initVisibleCards();
    createDots();
}

