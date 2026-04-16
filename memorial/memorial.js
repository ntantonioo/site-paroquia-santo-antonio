document.addEventListener('DOMContentLoaded', () => {

    /* ---------- ANIMAÇÃO POR SCROLL (Intersection Observer) ---------- */
    const observerOpcoes = {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
    };

    const animarAoEntrar = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                animarAoEntrar.unobserve(entrada.target); // anima só uma vez
            }
        });
    }, observerOpcoes);

    /* Seleciona todos os elementos animáveis */
    const elementos = document.querySelectorAll(
        '.atracao-card, .timeline-item, .admin-card, .memorial-destaque-box, .memorial-texto-bloco, .local-info, .local-mapa-placeholder, .galeria-item, .missas-bloco, .evento-item, .missa-item'
    );

    elementos.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = `opacity 0.55s ease ${i * 0.06}s, transform 0.55s ease ${i * 0.06}s`;
        animarAoEntrar.observe(el);
    });

    /* Classe que torna o elemento visível */
    document.head.insertAdjacentHTML('beforeend', `
        <style>
            .visivel {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        </style>
    `);

    /* ---------- CONTADOR ANIMADO NOS DADOS DO HERO ---------- */
    const dadosHero = document.querySelector('.memorial-hero-dados');

    if (dadosHero) {
        const observerHero = new IntersectionObserver((entradas) => {
            if (entradas[0].isIntersecting) {
                animarContadores();
                observerHero.disconnect();
            }
        }, { threshold: 0.5 });

        observerHero.observe(dadosHero);
    }

    function animarContadores() {
        const numeros = document.querySelectorAll('.dado-numero');
        const metas = ['34m', '3ª', '50mil'];

        numeros.forEach((el, i) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(10px)';

            setTimeout(() => {
                el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                el.textContent = metas[i];
            }, i * 180 + 400);
        });
    }

    /* ---------- DESTAQUE DO ITEM ATIVO DA TIMELINE AO SCROLL ---------- */
    const timelineItens = document.querySelectorAll('.timeline-item');

    if (timelineItens.length > 0) {
        const observerTimeline = new IntersectionObserver((entradas) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('timeline-destacado');
                }
            });
        }, { threshold: 0.4 });

        timelineItens.forEach(item => observerTimeline.observe(item));
    }

    /* ---------- TOOLTIP DE ACESSIBILIDADE NO MAPA ---------- */
    const mapaFrame = document.querySelector('.local-mapa-placeholder');

    if (mapaFrame) {
        const aviso = document.createElement('div');
        aviso.setAttribute('role', 'note');
        aviso.style.cssText = `
            position: absolute;
            bottom: 10px;
            right: 10px;
            background: rgba(0,0,0,0.65);
            color: #fff;
            font-size: 0.72rem;
            padding: 5px 10px;
            border-radius: 6px;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s;
        `;
        aviso.textContent = 'Use Ctrl + Scroll para zoom no mapa';
        mapaFrame.style.position = 'relative';
        mapaFrame.appendChild(aviso);

        mapaFrame.addEventListener('mouseenter', () => { aviso.style.opacity = '1'; });
        mapaFrame.addEventListener('mouseleave', () => { aviso.style.opacity = '0'; });
    }

    /* ---------- PARALLAX SUAVE NO HERO ---------- */
    const heroBg = document.querySelector('.memorial-hero-bg');

    if (heroBg && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const scrollY = window.scrollY;
                    const limite = window.innerHeight;
                    if (scrollY < limite) {
                        heroBg.style.transform = `scale(1.06) translateY(${scrollY * 0.28}px)`;
                    }
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    /* ---------- BOTÃO "VOLTAR AO TOPO" ---------- */
    const btnTopo = document.createElement('button');
    btnTopo.setAttribute('aria-label', 'Voltar ao topo da página');
    btnTopo.innerHTML = `
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M18 15l-6-6-6 6"/>
        </svg>
    `;
    btnTopo.style.cssText = `
        position: fixed;
        bottom: 32px;
        right: 32px;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: #5a3010;
        color: #fff;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 20px rgba(90,48,16,0.35);
        opacity: 0;
        transform: translateY(12px);
        transition: opacity 0.3s ease, transform 0.3s ease, background 0.2s;
        z-index: 900;
    `;

    btnTopo.addEventListener('mouseenter', () => { btnTopo.style.background = '#7a4820'; });
    btnTopo.addEventListener('mouseleave', () => { btnTopo.style.background = '#5a3010'; });
    btnTopo.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.body.appendChild(btnTopo);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btnTopo.style.opacity = '1';
            btnTopo.style.transform = 'translateY(0)';
        } else {
            btnTopo.style.opacity = '0';
            btnTopo.style.transform = 'translateY(12px)';
        }
    }, { passive: true });

});