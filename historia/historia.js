const MARCOS_HISTORICOS = [
    {
        ano:    "Séc. XIX – XX",
        titulo: "Fundação da Comunidade",
        desc:   "As primeiras comunidades de fé se organizam em Guarabira, com a devoção a Santo Antônio como elo central da vida espiritual da região."
    },
    {
        ano:    "c. 1960",
        titulo: "Primeiros Registros Fotográficos",
        desc:   "A Igreja Matriz de Santo Antônio aparece nos primeiros registros fotográficos documentados, evidenciando sua consolidação como referência religiosa do Bairro Novo."
    },
    {
        ano:    "c. 1970",
        titulo: "Centro de Pastoral Paulo VI",
        desc:   "A paróquia passa a funcionar em conjunto com o Centro de Pastoral Paulo VI, situado ao lado da Matriz, ampliando sua capacidade de formação e serviço à comunidade."
    },
    {
        ano:    "1980",
        titulo: "Criação da Diocese de Guarabira",
        desc:   "A Diocese de Guarabira é criada, desmembrada da Arquidiocese da Paraíba. A Paróquia Santo Antônio torna-se uma de suas comunidades integrantes."
    },
    {
        ano:    "27 dez. 1981",
        titulo: "Instalação Oficial da Diocese",
        desc:   "A Diocese de Guarabira é instalada oficialmente, consolidando a estrutura eclesiástica da região e inserindo definitivamente a paróquia num novo contexto diocesano."
    },
    {
        ano:    "Décadas 1990–2000",
        titulo: "Crescimento Comunitário",
        desc:   "A paróquia fortalece suas pastorais e grupos de apostolado, com destaque para as festas do padroeiro e a presença crescente dos jovens na vida comunitária."
    },
    {
        ano:    "Anos 2010",
        titulo: "Renovação e Expansão",
        desc:   "Reformas e melhorias na estrutura da Matriz, ampliação das atividades pastorais e consolidação de grupos como o EJC (Encontro de Jovens com Cristo)."
    },
    {
        ano:    "2024 – Hoje",
        titulo: "Paróquia na Era Digital",
        desc:   "Lançamento do site oficial, transmissões ao vivo das missas e fortalecimento da presença nas redes sociais — levando a fé além das fronteiras do Bairro Novo."
    },
];

/*LINHA DO TEMPO */

function criarItemTimeline(marco, idx) {
    const delay = idx * 80;
    return `
    <div class="tl-item" style="animation-delay:${delay}ms" role="listitem">
        <div class="tl-ponto" aria-hidden="true"></div>
        <span class="tl-ano">${marco.ano}</span>
        <h3 class="tl-titulo">${marco.titulo}</h3>
        <p class="tl-desc">${marco.desc}</p>
    </div>`;
}

function renderizarTimeline() {
    const container = document.getElementById('timeline');
    if (!container) return;

    container.innerHTML = MARCOS_HISTORICOS
        .map((m, i) => criarItemTimeline(m, i))
        .join('');
}

/*GALERIA — LUPA E LIGHTBOX */

/** Injeta o ícone de lupa em cada slot da galeria */
function injetarLupas() {
    document.querySelectorAll('.galeria-slot').forEach(slot => {
        if (!slot.querySelector('.lupa')) {
            const lupa = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            lupa.setAttribute('viewBox', '0 0 24 24');
            lupa.setAttribute('width', '32');
            lupa.setAttribute('height', '32');
            lupa.setAttribute('fill', 'none');
            lupa.setAttribute('stroke', 'currentColor');
            lupa.setAttribute('stroke-width', '2');
            lupa.setAttribute('aria-hidden', 'true');
            lupa.classList.add('lupa');
            lupa.innerHTML = `
                <circle cx="11" cy="11" r="7"/>
                <path d="M16.5 16.5l4 4" stroke-linecap="round"/>
            `;
            slot.appendChild(lupa);
        }
    });
}

/* ---------- LIGHTBOX ---------- */
let imagensLightbox = [];
let indiceAtual     = 0;

function coletarImagens() {
    const items = document.querySelectorAll('.galeria-item');
    imagensLightbox = [];

    items.forEach(item => {
        const img      = item.querySelector('img');
        const caption  = item.querySelector('figcaption');
        const src      = img ? img.src : '';
        const alt      = img ? img.alt : '';
        const legenda  = caption ? caption.textContent.trim() : alt;

        if (src && !item.querySelector('.galeria-slot.img-erro')) {
            imagensLightbox.push({ src, legenda });
        }
    });
}

function abrirLightbox(idx) {
    coletarImagens();
    if (imagensLightbox.length === 0) return;

    indiceAtual = Math.max(0, Math.min(idx, imagensLightbox.length - 1));
    atualizarLightbox();

    const lb = document.getElementById('lightbox');
    lb.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    document.getElementById('lightbox-fechar').focus();
}

function atualizarLightbox() {
    const { src, legenda } = imagensLightbox[indiceAtual];
    const img  = document.getElementById('lightbox-img');
    const leg  = document.getElementById('lightbox-legenda');

    img.src = src;
    img.alt = legenda;
    if (leg) leg.textContent = legenda;

    // Atualiza estado dos botões nav
    const prev = document.getElementById('lightbox-prev');
    const next = document.getElementById('lightbox-next');
    if (prev) prev.style.opacity = indiceAtual === 0 ? '0.3' : '1';
    if (next) next.style.opacity = indiceAtual === imagensLightbox.length - 1 ? '0.3' : '1';
}

function fecharLightbox() {
    const lb = document.getElementById('lightbox');
    lb.setAttribute('hidden', '');
    document.body.style.overflow = '';
}

function navegar(direcao) {
    const novo = indiceAtual + direcao;
    if (novo < 0 || novo >= imagensLightbox.length) return;
    indiceAtual = novo;
    atualizarLightbox();
}

/* ANIMAÇÃO DE ENTRADA NA TIMELINE (Intersection Observer) */

function observarTimeline() {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity    = '1';
                entry.target.style.transform  = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.tl-item').forEach(item => {
        item.style.opacity   = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(item);
    });
}

/* IMAGENS — esconder placeholder quando a imagem carrega */

function configurarImagens() {
    document.querySelectorAll('.galeria-slot img, .hist-img-slot img').forEach(img => {
        const slot = img.parentElement;
        const placeholder = slot.querySelector('.img-slot-placeholder');
        if (!placeholder) return;

        function esconderPlaceholder() {
            placeholder.style.display = 'none';
        }

        // Se a imagem já carregou (cache do navegador)
        if (img.complete && img.naturalWidth > 0) {
            esconderPlaceholder();
        } else {
            img.addEventListener('load', esconderPlaceholder);
        }

        // Se falhar, mantém o placeholder
        img.addEventListener('error', () => {
            slot.classList.add('img-erro');
        });
    });
}

/* INICIALIZAÇÃO*/

document.addEventListener('DOMContentLoaded', () => {

    /* Linha do tempo */
    renderizarTimeline();
    observarTimeline();

    /* Imagens */
    configurarImagens();

    /* Galeria — lupas */
    injetarLupas();

    /* Galeria — abrir lightbox ao clicar */
    const galerias = document.querySelectorAll('.galeria-grade');
    galerias.forEach(grade => {
        grade.addEventListener('click', e => {
            const item = e.target.closest('.galeria-item');
            if (!item) return;
            const slot = item.querySelector('.galeria-slot');
            if (slot && slot.classList.contains('img-erro')) return; // sem imagem real

            coletarImagens();
            // Descobrir índice global
            const todosItems = [...document.querySelectorAll('.galeria-item')];
            const idx = todosItems.indexOf(item);
            // Mapear para índice dentro de imagensLightbox
            let acumulado = 0;
            for (let i = 0; i < todosItems.length; i++) {
                const s = todosItems[i].querySelector('.galeria-slot');
                const hasImg = s && !s.classList.contains('img-erro');
                if (i === idx) {
                    if (hasImg) abrirLightbox(acumulado);
                    break;
                }
                if (hasImg) acumulado++;
            }
        });

        // Acessibilidade: Enter/Espaço
        grade.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                const item = e.target.closest('.galeria-item');
                if (item) { e.preventDefault(); item.click(); }
            }
        });
    });

    /* Tornar galeria-items focáveis */
    document.querySelectorAll('.galeria-item').forEach(item => {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
    });

    /* Lightbox — fechar e navegar */
    const lbFechar = document.getElementById('lightbox-fechar');
    const lbPrev   = document.getElementById('lightbox-prev');
    const lbNext   = document.getElementById('lightbox-next');
    const lbOverlay = document.getElementById('lightbox');

    if (lbFechar)  lbFechar.addEventListener('click', fecharLightbox);
    if (lbPrev)    lbPrev.addEventListener('click', () => navegar(-1));
    if (lbNext)    lbNext.addEventListener('click', () => navegar(1));

    if (lbOverlay) {
        lbOverlay.addEventListener('click', e => {
            if (e.target === lbOverlay) fecharLightbox();
        });
    }

    document.addEventListener('keydown', e => {
        const lb = document.getElementById('lightbox');
        if (!lb || lb.hasAttribute('hidden')) return;
        if (e.key === 'Escape')      fecharLightbox();
        if (e.key === 'ArrowLeft')   navegar(-1);
        if (e.key === 'ArrowRight')  navegar(1);
    });

});