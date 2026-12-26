const AO_VIVO = {
    aoVivo:    true,
    titulo:    "Santa Missa — Domingo — 19:00h",
    youtubeId: "DXllwiIyA20"   /* Substitua pelo ID real do YouTube */
};

/* ---------- BASE DE TRANSMISSÕES ---------- */
const TRANSMISSOES = [
    {
        titulo:    "Santa Missa — Festa de São José",
        descricao: "Celebração solene da festa de São José, padroeiro dos trabalhadores, na Matriz de Santo Antônio.",
        data:      "19/03/2026",
        tipo:      "missa",
        youtubeId: "XXXXXXXXXXX"   /* Substitua pelo ID real */
    },

    {
        titulo:     "Santa Missa - Oitava de Páscoa | Domingo da Divína Misericórdia",
        descriacao: "Celebração Solene da Divina Misericórdia",
        data:       "12/04/2026",
        tipo:       "missa",
        youtubeId:  "a2IDtS--g70"

    },
    {
        titulo:    "Ação Social no Hospital Regional",
        descricao: "O EJC leva música, conforto e fé para os pacientes e funcionários do Hospital Regional de Guarabira.",
        data:      "08/03/2026",
        tipo:      "evento",
        youtubeId: "XXXXXXXXXXX"
    },
    {
        titulo:    "Quarta-Feira de Cinzas",
        descricao: "Missa de Cinzas.",
        data:      "18/02/2026",
        tipo:      "missa",
        youtubeId: "N50wE79K4FY"
    },
    {
        titulo:    "Missa Solene — Santa Maria Mãe de Deus",
        descricao: "Celebração de abertura do ano litúrgico, honrando a maternidade divina de Maria.",
        data:      "01/01/2026",
        tipo:      "missa",
        youtubeId: "XXXXXXXXXXX"
    },
    {
        titulo:    "Benção do Santíssimo Sacramento",
        descricao: "Momento de adoração ao Santíssimo Sacramento na virada do ano.",
        data:      "01/01/2026",
        tipo:      "evento",
        youtubeId: "XXXXXXXXXXX"
    },
    {
        titulo:    "Missa de Ano Novo",
        descricao: "Em ação de graças pelo ano vivido e consagração do ano que se inicia.",
        data:      "31/12/2025",
        tipo:      "missa",
        youtubeId: "LM598O5AUV8"
    },
    {
        titulo:    "Novena de Santo Antônio — Dia 1",
        descricao: "Início da novena em honra ao nosso padroeiro, com cantos e ladainha.",
        data:      "04/06/2025",
        tipo:      "novena",
        youtubeId: "XXXXXXXXXXX"
    },
    {
        titulo:    "Santa Missa — Domingo — 19:00h",
        descricao: "Missa dominical transmitida ao vivo da Matriz de Santo Antônio.",
        data:      "18/05/2025",
        tipo:      "missa",
        youtubeId: "XXXXXXXXXXX"
    },
    {
        titulo:    "Retiro da Pastoral da Família",
        descricao: "Retiro espiritual voltado às famílias da paróquia, com momentos de oração e partilha.",
        data:      "10/05/2025",
        tipo:      "retiro",
        youtubeId: "XXXXXXXXXXX"
    },
    {
        titulo:    "Celebração de Páscoa",
        descricao: "Vigília Pascal e Missa da Ressurreição — o ponto alto do ano litúrgico.",
        data:      "20/04/2025",
        tipo:      "missa",
        youtubeId: "XXXXXXXXXXX"
    },
    {
        titulo:    "Novena de Santo Antônio — Dia 9",
        descricao: "Encerramento da novena com missa solene e procissão do padroeiro.",
        data:      "12/06/2025",
        tipo:      "novena",
        youtubeId: "XXXXXXXXXXX"
    },
    {
        titulo:    "Festa de Santo Antônio 2025 — Show",
        descricao: "Transmissão do show cultural e religioso durante as festividades do padroeiro.",
        data:      "13/06/2025",
        tipo:      "evento",
        youtubeId: "XXXXXXXXXXX"
    },
];

/* ---------- CONFIGURAÇÕES ---------- */
const POR_PAGINA_ARQUIVO = 6;

const LABELS_TIPO = {
    missa:  "Missa",
    evento: "Evento",
    novena: "Novena",
    retiro: "Retiro",
    geral:  "Geral"
};

/* ==========================================================
   UTILITÁRIOS
   ========================================================== */

/** Converte "DD/MM/AAAA" em objeto Date */
function parsearData(str) {
    const [d, m, a] = str.split('/').map(Number);
    return new Date(a, m - 1, d);
}

/** Formata "DD/MM/AAAA" → "19 mar. 2026" */
function formatarData(str) {
    const meses = ['jan.','fev.','mar.','abr.','mai.','jun.',
                   'jul.','ago.','set.','out.','nov.','dez.'];
    const [d, m, a] = str.split('/');
    return `${parseInt(d)} ${meses[parseInt(m) - 1]} ${a}`;
}

/** Retorna a URL da thumbnail do YouTube */
function thumbYT(id) {
    return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

/** Retorna o início e o fim da semana atual (Dom → Sáb) */
function semanaAtual() {
    const hoje = new Date();
    const diaSemana = hoje.getDay(); // 0=Dom … 6=Sáb
    const inicio = new Date(hoje);
    inicio.setDate(hoje.getDate() - diaSemana);
    inicio.setHours(0, 0, 0, 0);
    const fim = new Date(inicio);
    fim.setDate(inicio.getDate() + 6);
    fim.setHours(23, 59, 59, 999);
    return { inicio, fim };
}

/** Verifica se uma data (string "DD/MM/AAAA") está na semana atual */
function estaNaSemana(dataStr) {
    const { inicio, fim } = semanaAtual();
    const data = parsearData(dataStr);
    return data >= inicio && data <= fim;
}

/* ==========================================================
   CONSTRUTORES DE HTML
   ========================================================== */

function criarThumbHTML(t, titulo) {
    const src = t.imagem || (t.youtubeId !== 'XXXXXXXXXXX' ? thumbYT(t.youtubeId) : null);

    const imgHTML = src
        ? `<img src="${src}" alt="${titulo}" loading="lazy">`
        : `<div class="semana-thumb-placeholder">
               <svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                   <rect x="4" y="8" width="40" height="28" rx="4"/>
                   <path d="M16 40h16M24 36v4" stroke-linecap="round"/>
                   <path d="M19 20l7-4 7 4-7 4-7-4z"/>
               </svg>
           </div>`;

    const playHTML = `
        <div class="play-overlay" aria-hidden="true">
            <div class="play-btn">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 4l14 8-14 8V4z"/></svg>
            </div>
        </div>`;

    return imgHTML + playHTML;
}

function criarCardSemana(t, idx) {
    const tipo  = t.tipo || 'geral';
    const label = LABELS_TIPO[tipo] || tipo;
    const delay = idx * 70;

    return `
    <article class="semana-card" style="animation-delay:${delay}ms"
             data-youtube-id="${t.youtubeId}"
             data-titulo="${t.titulo}"
             data-data="${t.data}"
             role="button" tabindex="0"
             aria-label="Assistir: ${t.titulo}">
        <div class="semana-thumb">
            ${criarThumbHTML(t, t.titulo)}
        </div>
        <div class="semana-corpo">
            <div class="semana-topo">
                <span class="semana-tipo tipo-${tipo}">${label}</span>
                <span class="semana-data">${formatarData(t.data)}</span>
            </div>
            <h3 class="semana-titulo">${t.titulo}</h3>
            <p class="semana-desc">${t.descricao}</p>
        </div>
    </article>`;
}

function criarCardArquivo(t, idx) {
    const tipo  = t.tipo || 'geral';
    const label = LABELS_TIPO[tipo] || tipo;
    const delay = (idx % POR_PAGINA_ARQUIVO) * 50;

    return `
    <article class="arquivo-card" style="animation-delay:${delay}ms"
             data-youtube-id="${t.youtubeId}"
             data-titulo="${t.titulo}"
             data-data="${t.data}"
             role="button" tabindex="0"
             aria-label="Assistir: ${t.titulo}">
        <div class="arquivo-thumb">
            ${criarThumbHTML(t, t.titulo).replace('semana-thumb-placeholder', 'arquivo-thumb-placeholder')}
        </div>
        <div class="arquivo-corpo">
            <div class="arquivo-topo">
                <span class="semana-tipo tipo-${tipo}">${label}</span>
                <span class="arquivo-data">${formatarData(t.data)}</span>
            </div>
            <h3 class="arquivo-titulo">${t.titulo}</h3>
        </div>
    </article>`;
}

/* ==========================================================
   MODAL
   ========================================================== */

function abrirModal(youtubeId, titulo, dataStr) {
    const modal  = document.getElementById('modal-video');
    const player = document.getElementById('modal-player');
    const tituloEl = document.getElementById('modal-titulo');
    const dataEl   = document.getElementById('modal-data');

    tituloEl.textContent = titulo;
    dataEl.textContent   = formatarData(dataStr);

    player.innerHTML = `
        <iframe
            src="https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0"
            title="${titulo}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen>
        </iframe>`;

    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';

    // Foco no botão fechar (acessibilidade)
    document.getElementById('modal-fechar').focus();
}

function fecharModal() {
    const modal  = document.getElementById('modal-video');
    const player = document.getElementById('modal-player');

    modal.setAttribute('hidden', '');
    player.innerHTML = '';
    document.body.style.overflow = '';
}

/* ==========================================================
   INICIALIZAÇÃO
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ------ AO VIVO ------ */
    const secaoAoVivo = document.getElementById('secao-ao-vivo');
    const playerAoVivo = document.getElementById('ao-vivo-player');

    if (AO_VIVO.aoVivo && AO_VIVO.youtubeId && secaoAoVivo && playerAoVivo) {
        secaoAoVivo.classList.remove('oculto');
        playerAoVivo.innerHTML = `
            <iframe
                src="https://www.youtube.com/embed/${AO_VIVO.youtubeId}?autoplay=1&rel=0"
                title="${AO_VIVO.titulo}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
            </iframe>`;
    } else if (secaoAoVivo) {
        secaoAoVivo.classList.add('oculto');
    }

    /* ------ TRANSMISSÕES DA SEMANA ------ */
    const semanaGrade = document.getElementById('semana-grade');
    const semanaVazio = document.getElementById('semana-vazio');

    // Ordenar do mais recente para o mais antigo
    const ordenadas = [...TRANSMISSOES].sort((a, b) => parsearData(b.data) - parsearData(a.data));
    const daSemana  = ordenadas.filter(t => estaNaSemana(t.data));

    if (semanaGrade) {
        if (daSemana.length === 0) {
            semanaGrade.innerHTML = '';
            if (semanaVazio) semanaVazio.classList.remove('oculto');
        } else {
            if (semanaVazio) semanaVazio.classList.add('oculto');
            semanaGrade.innerHTML = daSemana.map((t, i) => criarCardSemana(t, i)).join('');
        }
    }

    /* ------ ARQUIVO ------ */
    const arquivoGrade  = document.getElementById('arquivo-grade');
    const btnVerMais    = document.getElementById('btn-ver-mais-trans');
    const filtros       = document.querySelectorAll('.trans-filtros .filtro-btn');

    let tipoAtivo  = 'todos';
    let visiveis   = POR_PAGINA_ARQUIVO;

    function renderizarArquivo() {
        if (!arquivoGrade) return;

        const filtradas = tipoAtivo === 'todos'
            ? ordenadas
            : ordenadas.filter(t => t.tipo === tipoAtivo);

        const pagina = filtradas.slice(0, visiveis);

        if (filtradas.length === 0) {
            arquivoGrade.innerHTML = `
                <div class="trans-vazio">
                    <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5">
                        <rect x="4" y="8" width="40" height="28" rx="4"/>
                        <path d="M16 40h16M24 36v4" stroke-linecap="round"/>
                        <path d="M19 20l7-4 7 4-7 4-7-4z"/>
                    </svg>
                    <p>Nenhuma transmissão nesta categoria ainda.</p>
                </div>`;
            if (btnVerMais) btnVerMais.classList.add('oculto');
            return;
        }

        arquivoGrade.innerHTML = pagina.map((t, i) => criarCardArquivo(t, i)).join('');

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
            tipoAtivo = btn.dataset.tipo;
            visiveis  = POR_PAGINA_ARQUIVO;
            renderizarArquivo();
        });
    });

    /* Ver mais */
    if (btnVerMais) {
        btnVerMais.addEventListener('click', () => {
            visiveis += POR_PAGINA_ARQUIVO;
            renderizarArquivo();
        });
    }

    renderizarArquivo();

    /* ------ ABRIR MODAL AO CLICAR NOS CARDS ------ */
    function delegarClique(container) {
        if (!container) return;
        container.addEventListener('click', e => {
            const card = e.target.closest('[data-youtube-id]');
            if (!card) return;
            const { youtubeId, titulo, data } = card.dataset;
            if (youtubeId && youtubeId !== 'XXXXXXXXXXX') {
                abrirModal(youtubeId, titulo, data);
            }
        });

        // Acessibilidade: Enter / Espaço nos cards
        container.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                const card = e.target.closest('[data-youtube-id]');
                if (!card) return;
                e.preventDefault();
                const { youtubeId, titulo, data } = card.dataset;
                if (youtubeId && youtubeId !== 'XXXXXXXXXXX') {
                    abrirModal(youtubeId, titulo, data);
                }
            }
        });
    }

    delegarClique(semanaGrade);
    delegarClique(arquivoGrade);

    /* ------ FECHAR MODAL ------ */
    const modalFechar = document.getElementById('modal-fechar');
    const modalOverlay = document.getElementById('modal-video');

    if (modalFechar) modalFechar.addEventListener('click', fecharModal);

    if (modalOverlay) {
        modalOverlay.addEventListener('click', e => {
            if (e.target === modalOverlay) fecharModal();
        });
    }

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') fecharModal();
    });

});