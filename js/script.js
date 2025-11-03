// Smooth scroll para botões de cadastro
document.addEventListener('DOMContentLoaded', function() {
    
    // Adicionar evento de clique aos botões de cadastro
    const cadastroButtons = document.querySelectorAll('.btn-primary');
    cadastroButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Aqui você pode adicionar a lógica de redirecionamento ou modal
            alert('Redirecionando para página de cadastro...');
            // window.location.href = 'cadastro.html';
        });
    });

    // Animação de scroll suave para elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    const animatedElements = document.querySelectorAll('.requisito-item, .step, .benefit-card');
    animatedElements.forEach(el => observer.observe(el));

    // Efeito parallax removido para manter fidelidade ao original

    // Contador animado para idade mínima (exemplo)
    const ageIcon = document.querySelector('.requisito-icon svg text');
    if (ageIcon) {
        let count = 0;
        const target = 18;
        const duration = 1000;
        const increment = target / (duration / 16);
        
        const counter = setInterval(() => {
            count += increment;
            if (count >= target) {
                count = target;
                clearInterval(counter);
            }
            ageIcon.textContent = Math.floor(count);
        }, 16);
    }

    // Adicionar efeito de ripple nos botões
    function createRipple(event) {
        const button = event.currentTarget;
        const ripple = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;

        ripple.style.width = ripple.style.height = `${diameter}px`;
        ripple.style.left = `${event.clientX - button.offsetLeft - radius}px`;
        ripple.style.top = `${event.clientY - button.offsetTop - radius}px`;
        ripple.classList.add('ripple');

        const rippleElement = button.getElementsByClassName('ripple')[0];
        if (rippleElement) {
            rippleElement.remove();
        }

        button.appendChild(ripple);
    }

    const buttons = document.querySelectorAll('.btn-primary');
    buttons.forEach(button => {
        button.addEventListener('click', createRipple);
    });

    // Adicionar estilo para o ripple
    const style = document.createElement('style');
    style.textContent = `
        .btn-primary {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    // Lazy loading para imagens
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // Adicionar animação de entrada aos steps
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        step.style.animationDelay = `${index * 0.1}s`;
    });

    // Scroll suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // Adicionar classe active ao header no scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
            header.style.borderBottom = 'none';
        } else {
            header.style.boxShadow = 'none';
            header.style.borderBottom = '1px solid #E5E5E5';
        }
    });

    console.log('Site Magalog carregado com sucesso!');
});
