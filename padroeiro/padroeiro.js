document.addEventListener('DOMContentLoaded', () => {

    /* ── ANIMAÇÃO DE ENTRADA DOS ELEMENTOS AO SCROLL ── */
    const observarElementos = (seletores, classeAtiva = 'visivel') => {
        const elementos = document.querySelectorAll(seletores);
        if (!elementos.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(classeAtiva);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        elementos.forEach(el => observer.observe(el));
    };

    /* Adiciona a classe base de transição antes de observar */
    const aplicarAnimacaoScroll = (seletores, delayBase = 0, delayPasso = 80) => {
        const elementos = document.querySelectorAll(seletores);
        elementos.forEach((el, i) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = `opacity 0.55s ease ${delayBase + i * delayPasso}ms, transform 0.55s ease ${delayBase + i * delayPasso}ms`;
        });

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
        );

        elementos.forEach(el => observer.observe(el));
    };

    /* Aplica animação escalonada nos cards e itens */
    aplicarAnimacaoScroll('.atributo-card', 0, 70);
    aplicarAnimacaoScroll('.milagre-item', 0, 90);
    aplicarAnimacaoScroll('.festa-info-card', 0, 100);
    aplicarAnimacaoScroll('.momento', 0, 120);

    /* ── FITA ORNAMENTAL: LOOP INFINITO SUAVE ──────── */
    const fita = document.querySelector('.fita-ornamental');
    if (fita) {
        // Duplica o conteúdo para loop contínuo sem pular
        const conteudoOriginal = fita.innerHTML;
        fita.innerHTML = conteudoOriginal + conteudoOriginal;
    }

    /* ── TOOLTIP DE CONTEXTO NA LINHA DO TEMPO ──────── */
    const momentos = document.querySelectorAll('.momento');
    momentos.forEach(momento => {
        const marcador = momento.querySelector('.marcador-icone');
        if (!marcador) return;

        marcador.setAttribute('tabindex', '0');
        marcador.setAttribute('role', 'button');
        marcador.title = momento.querySelector('h3')?.textContent || '';

        // Pulsa suavemente ao entrar na viewport
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        marcador.style.animation = 'pulsarMarcador 0.6s ease';
                        setTimeout(() => { marcador.style.animation = ''; }, 700);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );
        observer.observe(momento);
    });

    /* ── BOTÃO VOLTAR AO TOPO (aparece após scroll) ── */
    const criarBotaoTopo = () => {
        const btn = document.createElement('button');
        btn.className = 'btn-voltar-topo';
        btn.setAttribute('aria-label', 'Voltar ao topo');
        btn.innerHTML = `
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M18 15l-6-6-6 6" fill="none" stroke="currentColor" stroke-width="2" 
                      stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;

        btn.style.cssText = `
            position: fixed;
            bottom: 28px;
            right: 28px;
            width: 46px;
            height: 46px;
            border-radius: 50%;
            background: var(--azul-marinho);
            color: #fff;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 20px rgba(0,0,0,0.25);
            opacity: 0;
            transform: translateY(12px);
            transition: opacity 0.3s ease, transform 0.3s ease, background 0.2s ease;
            z-index: 999;
        `;

        document.body.appendChild(btn);

        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                btn.style.opacity = '1';
                btn.style.transform = 'translateY(0)';
            } else {
                btn.style.opacity = '0';
                btn.style.transform = 'translateY(12px)';
            }
        });

        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        btn.addEventListener('mouseenter', () => {
            btn.style.background = 'var(--marrom)';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.background = 'var(--azul-marinho)';
        });
    };

    criarBotaoTopo();

    /* ── KEYFRAME DINÂMICO PARA MARCADORES ──────────── */
    const estilo = document.createElement('style');
    estilo.textContent = `
        @keyframes pulsarMarcador {
            0%   { transform: scale(1); }
            40%  { transform: scale(1.3); }
            70%  { transform: scale(0.92); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(estilo);

});