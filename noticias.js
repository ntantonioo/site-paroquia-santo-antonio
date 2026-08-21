const NOTICIAS = [
    {
        titulo:    "Campanha do Ar-Condicionado",
        resumo:    "A paróquia Santo Antônio segue em processo de climatização para uma melhor ambientação para os fiéis. Faça sua oferta generosa para essa campanha.",
        data:      "28/01/2025",
        categoria: "comunicado",
        link:      "#"
    },
    {
        titulo:    "Comunicado da Festa de Santo Antônio 2026 — Programação completa",
        resumo:    "A festa do nosso padroeiro já tem data e programação definidas. São nove dias de celebrações, shows e missas solenes.",
        data:      "20/04/2026",
        categoria: "comunicado",
        imagem:    "Imagens/foto.igreja.png.jpeg",
        link:      "#"
    },
    {
        titulo:    "Pastoral da Criança retoma atividades",
        resumo:    "Ação Social para as crianças realizada pelo EJC nas redondezas de Pilõeszinhos traz alegria e doces para os pequenos.",
        data:      "15/01/2026",
        categoria: "pastoral",
        imagem:    "Imagens/diaDasCrianças.png.jpeg",
        link:      "#"
    },
    {
        titulo:    "Ação Social no Hospital Regional",
        resumo:    "Com música e alegria, a pastoral do EJC vai até o Hospital Regional de Guarabira para trazer palavras de conforto e fé para os hospitalizados e funcionários do Hospital",
        data:      "08/03/2026",
        categoria: "pastoral",
        imagem:    "Imagens/açaoSocial.png.jpeg",
        link:      "#"
    },
    {
        titulo:    "Campanha do Agasalho 2026",
        resumo:    "A paróquia está recolhendo agasalhos, cobertores e roupas de inverno para famílias em situação de vulnerabilidade.",
        data:      "03/01/2025",
        categoria: "pastoral",
        link:      "#"
    },
    {
        titulo:    "Mães Que Oram — toda quarta-feira",
        resumo:    "Convidamos todas as mães para um momento de oração e espiritualidade na Quarta-Feira às 19:30h.",
        data:      "02/01/2026",
        categoria: "comunicado",
        link:      "#"
    },
    {
        titulo:    "Retiro do Crisma Jovem",
        resumo:    "O Crisma jovem acaba de realizar seu retiro este final de semana. Com o intuito de buscar ainda mais o aprofundamento espiritual com Deus",
        data:      "29/01/2026",
        categoria: "evento",
        imagem:    "Imagens/retiroCrisma.png.jpeg",
        link:      "#"
    },
    {
        titulo:    "Site da paróquia no ar",
        resumo:    "A Paróquia Santo Antônio lança seu novo site oficial com informações, agenda e liturgia diária.",
        data:      "25/12/2024",
        categoria: "novidade",
        link:      "#"
    },
    {
        titulo:    "Festa de São José",
        resumo:    "No dia 19/03, nossa Igreja celebra a festa de São José. Será celebrado a missa de 19:00 na Matriz de Santo Antônio.",
        data:      "19/03/2026",
        categoria: "evento",
        imagem:    "Imagens/saoJose.png.jpeg",
        link:      "#"
    },
];

/*
   CONFIGURAÇÕES — ajustes
*/
const POR_PAGINA    = 6;   // quantos cards aparecem por vez
const LABELS_CAT = {
    comunicado: "Comunicado",
    evento:     "Evento",
    pastoral:   "Pastoral",
    novidade:   "Novidade",
    geral:      "Geral"
};

/* 
   LÓGICA 
*/
document.addEventListener('DOMContentLoaded', () => {

    const grade      = document.getElementById('noticias-grade');
    const btnVerMais = document.getElementById('btn-ver-mais');
    const filtros    = document.querySelectorAll('.filtro-btn');

    if (!grade) return;

    let categoriaAtiva = 'todos';
    let visiveis       = POR_PAGINA;
    let cardsAtuais     = [];   // notícias correspondentes aos cards renderizados agora

    /* Formata a data*/
    function formatarData(str) {
        const meses = ['jan.','fev.','mar.','abr.','mai.','jun.',
                       'jul.','ago.','set.','out.','nov.','dez.'];
        const partes = str.split('/');
        if (partes.length !== 3) return str;
        return `${parseInt(partes[0])} ${meses[parseInt(partes[1]) - 1]} ${partes[2]}`;
    }

    /* Constrói o HTML de um card */
    function criarCardHTML(n, idx) {
        const cat   = n.categoria || 'geral';
        const label = LABELS_CAT[cat] || cat;
        const delay = (idx % POR_PAGINA) * 60;

        const imagemHTML = n.imagem
            ? `<div class="noticia-img-wrap">
                   <img src="${n.imagem}" alt="${n.titulo}" loading="lazy">
               </div>`
            : `<div class="noticia-sem-img"></div>`;

        const linkHTML = `
               <button type="button" class="noticia-link" data-card-idx="${idx}" aria-label="Ler mais sobre ${n.titulo}">
                   Ler mais
                   <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                       <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                   </svg>
               </button>`;

        return `
        <article class="noticia-card" style="animation-delay:${delay}ms" data-categoria="${cat}" data-card-idx="${idx}">
            ${imagemHTML}
            <div class="noticia-corpo">
                <div class="noticia-topo">
                    <span class="noticia-categoria cat-${cat}">${label}</span>
                    <span class="noticia-data">${formatarData(n.data)}</span>
                </div>
                <h3 class="noticia-titulo">${n.titulo}</h3>
                <p class="noticia-resumo">${n.resumo}</p>
                ${linkHTML}
            </div>
        </article>`;
    }

    /* Constrói o HTML do conteúdo expandido (dentro do card "voador") */
    function criarConteudoExpandidoHTML(n) {
        const cat   = n.categoria || 'geral';
        const label = LABELS_CAT[cat] || cat;

        const imagemHTML = n.imagem
            ? `<div class="noticia-expandida-img-wrap">
                   <img src="${n.imagem}" alt="${n.titulo}">
               </div>`
            : `<div class="noticia-sem-img"></div>`;

        return `
            ${imagemHTML}
            <button type="button" class="noticia-fechar" aria-label="Fechar notícia">&times;</button>
            <div class="noticia-expandida-corpo">
                <div class="noticia-topo">
                    <span class="noticia-categoria cat-${cat}">${label}</span>
                    <span class="noticia-data">${formatarData(n.data)}</span>
                </div>
                <h3 class="noticia-titulo">${n.titulo}</h3>
                <p class="noticia-resumo">${n.resumo}</p>
            </div>`;
    }

    /* Renderiza a grade com filtro e paginação */
    function renderizar() {
        const filtradas = categoriaAtiva === 'todos'
            ? NOTICIAS
            : NOTICIAS.filter(n => n.categoria === categoriaAtiva);

        const pagina = filtradas.slice(0, visiveis);

        if (filtradas.length === 0) {
            grade.innerHTML = `
                <div class="noticias-vazio">
                    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5">
                        <circle cx="24" cy="24" r="20"/>
                        <path d="M16 24h16M24 16v16" stroke-linecap="round"/>
                    </svg>
                    <p>Nenhuma notícia nesta categoria ainda.</p>
                </div>`;
            if (btnVerMais) btnVerMais.classList.add('oculto');
            return;
        }

        cardsAtuais = pagina;
        grade.innerHTML = pagina.map((n, i) => criarCardHTML(n, i)).join('');

        if (btnVerMais) {
            if (visiveis >= filtradas.length) {
                btnVerMais.classList.add('oculto');
            } else {
                btnVerMais.classList.remove('oculto');
            }
        }
    }

    /* Filtros */
    filtros.forEach(btn => {
        btn.addEventListener('click', () => {
            filtros.forEach(b => {
                b.classList.remove('ativo');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('ativo');
            btn.setAttribute('aria-pressed', 'true');
            categoriaAtiva = btn.dataset.categoria;
            visiveis = POR_PAGINA;
            renderizar();
        });
    });

    /* ---------- Expansão do card "Ler mais" ---------- */
    let cardAberto = null; // evita cliques duplicados enquanto anima

    function abrirExpandido(cardEl, noticia) {
        if (cardAberto) return;
        cardAberto = cardEl;

        const rect = cardEl.getBoundingClientRect();

        // Torna o card original invisível (ele "virou" o elemento voador)
        cardEl.classList.add('noticia-origem-oculta');

        const backdrop = document.createElement('div');
        backdrop.className = 'noticia-backdrop';

        const clone = document.createElement('div');
        clone.className = 'noticia-card noticia-voando';
        clone.style.top    = rect.top    + 'px';
        clone.style.left   = rect.left   + 'px';
        clone.style.width  = rect.width  + 'px';
        clone.style.height = rect.height + 'px';
        clone.innerHTML = criarConteudoExpandidoHTML(noticia);

        document.body.appendChild(backdrop);
        document.body.appendChild(clone);
        document.body.style.overflow = 'hidden';

        const ehMobile = window.innerWidth <= 640;
        const alvo = ehMobile
            ? { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight, raio: 0 }
            : (() => {
                const w = Math.min(620, window.innerWidth - 48);
                const h = Math.min(560, window.innerHeight - 64);
                return {
                    top:  (window.innerHeight - h) / 2,
                    left: (window.innerWidth  - w) / 2,
                    width: w, height: h, raio: 20
                };
            })();

        // Força o navegador a registrar o estado inicial antes de animar
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                backdrop.classList.add('ativo');
                clone.classList.add('expandido');
                clone.style.top    = alvo.top    + 'px';
                clone.style.left   = alvo.left   + 'px';
                clone.style.width  = alvo.width  + 'px';
                clone.style.height = alvo.height + 'px';
                clone.style.borderRadius = alvo.raio + 'px';
            });
        });

        function fechar() {
            const rectAtual = cardEl.getBoundingClientRect();
            clone.classList.remove('expandido');
            backdrop.classList.remove('ativo');
            clone.style.top    = rectAtual.top    + 'px';
            clone.style.left   = rectAtual.left   + 'px';
            clone.style.width  = rectAtual.width  + 'px';
            clone.style.height = rectAtual.height + 'px';
            clone.style.borderRadius = '';

            clone.addEventListener('transitionend', () => {
                clone.remove();
                backdrop.remove();
                cardEl.classList.remove('noticia-origem-oculta');
                document.body.style.overflow = '';
                cardAberto = null;
            }, { once: true });

            document.removeEventListener('keydown', aoTeclar);
        }

        function aoTeclar(e) {
            if (e.key === 'Escape') fechar();
        }

        clone.querySelector('.noticia-fechar').addEventListener('click', fechar);
        backdrop.addEventListener('click', fechar);
        document.addEventListener('keydown', aoTeclar);
    }

    /* Delegação de clique nos botões "Ler mais" */
    grade.addEventListener('click', (e) => {
        const btn = e.target.closest('.noticia-link');
        if (!btn) return;
        const cardEl = btn.closest('.noticia-card');
        const idx = parseInt(cardEl.dataset.cardIdx, 10);
        const noticia = cardsAtuais[idx];
        if (noticia) abrirExpandido(cardEl, noticia);
    });

    /* Ver mais */
    if (btnVerMais) {
        btnVerMais.addEventListener('click', () => {
            visiveis += POR_PAGINA;
            renderizar();
            /* Rola suavemente para os novos cards */
            const novos = grade.querySelectorAll('.noticia-card');
            const alvo  = novos[visiveis - POR_PAGINA];
            if (alvo) alvo.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }

    /* Renderização inicial */
    renderizar();
});