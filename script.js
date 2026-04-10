document.addEventListener('DOMContentLoaded', () => {

    /* ---------- MENU HAMBÚRGUER (mobile) ---------- */
    const toggle   = document.querySelector('.menu-toggle');
    const nav      = document.getElementById('nav-principal');

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const aberto = toggle.classList.toggle('aberto');
            nav.classList.toggle('aberto', aberto);
            toggle.setAttribute('aria-expanded', aberto);
        });

        // Fechar ao clicar fora
        document.addEventListener('click', (e) => {
            if (!toggle.contains(e.target) && !nav.contains(e.target)) {
                toggle.classList.remove('aberto');
                nav.classList.remove('aberto');
                toggle.setAttribute('aria-expanded', false);
            }
        });
    }

    /* ---------- DROPDOWN MOBILE (toque) ---------- */
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dd => {
        const link = dd.querySelector(':scope > a');
        if (!link) return;

        link.addEventListener('click', (e) => {
            // Só intercepta em telas pequenas (mobile/tablet)
            if (window.innerWidth <= 900) {
                e.preventDefault();
                const jaAberto = dd.classList.toggle('aberto');
                link.setAttribute('aria-expanded', jaAberto);

                // Fecha outros dropdowns
                dropdowns.forEach(outro => {
                    if (outro !== dd) {
                        outro.classList.remove('aberto');
                        const outroLink = outro.querySelector(':scope > a');
                        if (outroLink) outroLink.setAttribute('aria-expanded', false);
                    }
                });
            }
        });
    });

    /* ---------- CARROSSEL ---------- */
    const container    = document.querySelector('.carrossel-container');
    const btnPrev      = document.querySelector('.carrossel-prev');
    const btnNext      = document.querySelector('.carrossel-next');
    const dots         = document.querySelectorAll('.dot');
    const cards        = document.querySelectorAll('.aviso-card');

    if (!container || cards.length === 0) return;

    let indiceAtual = 0;

    function getCardWidth() {
        const card = cards[0];
        const gap  = parseFloat(getComputedStyle(container).gap) || 22;
        return card.offsetWidth + gap;
    }

    function irParaCard(indice) {
        indiceAtual = Math.max(0, Math.min(indice, cards.length - 1));
        container.scrollTo({ left: indiceAtual * getCardWidth(), behavior: 'smooth' });
        atualizarDots();
    }

    function atualizarDots() {
        dots.forEach((dot, i) => {
            const ativo = i === indiceAtual;
            dot.classList.toggle('ativo', ativo);
            dot.setAttribute('aria-selected', ativo);
        });
    }

    // Botões ← →
    if (btnPrev) btnPrev.addEventListener('click', () => irParaCard(indiceAtual - 1));
    if (btnNext) btnNext.addEventListener('click', () => irParaCard(indiceAtual + 1));

    // Dots clicáveis
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => irParaCard(i));
    });

    // Sincronizar dots com scroll manual (swipe nativo)
    let scrollTimer;
    container.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
            const largura   = getCardWidth();
            const scrollPos = container.scrollLeft;
            indiceAtual = Math.round(scrollPos / largura);
            atualizarDots();
        }, 80);
    });

    // Navegar com teclado (← →)
    container.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft')  irParaCard(indiceAtual - 1);
        if (e.key === 'ArrowRight') irParaCard(indiceAtual + 1);
    });

});