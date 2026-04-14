const PASTORAIS = [

    /* ──────── PASTORAIS ──────── */
    {
        nome:      "EJC — Encontro de Jovens com Cristo",
        descricao: "Voltado para a evangelização de jovens e serviços na comunidade. Focando no despertar da fé e na integração em comunidade",
        categoria: "pastoral",
        cor:       "verde",
        imagem:    "../Imagens/ejc.png.jpeg",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>`,
        detalhe:   "O EJC evangeliza por meio de ações sociais concretas: visitas ao Hospital Regional de Guarabira, ações em comunidades carentes e retiros espirituais. Um grupo que forma tanto na fé quanto no serviço ao próximo.",
        meta:      ["Jovens de 15 a 35 anos", "Pastoral e Juventude"]
    },
    {
        nome:      "ECC — Encontro de Casais com Cristo",
        descricao: "Movimento que fortalece a vida conjugal e familiar à luz da fé, promovendo o crescimento espiritual dos casais.",
        categoria: "pastoral",
        cor:       "verde",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>`,
        detalhe:   "O ECC é um movimento leigo que busca fortalecer os casamentos por meio de encontros, retiros e partilhas. Os casais são convidados a viver sua vocação matrimonial com mais profundidade e alegria.",
        meta:      ["Encontros mensais", "Aberto a casais de todas as idades"]
    },
    {
        nome:      "ECRI — Encontro de Crianças com Cristo",
        descricao: "Acompanhamento e ação social para crianças em situação de vulnerabilidade nas comunidades ao redor da paróquia.",
        categoria: "pastoral",
        cor:       "verde",
        imagem:    "../Imagens/ecri.png.jpeg",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="4"/>
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                </svg>`,
        detalhe:   "A pastoral leva alegria, doces e o amor de Deus para as crianças da região de Pilõeszinhos. Promove saúde, educação e espiritualidade junto às famílias vulneráveis.",
        meta:      ["Crianças de 0 a 12 anos"]
    },
    {
        nome:      "Pastoral de Rua",
        descricao: "Presença e acolhida junto às pessoas em situação de rua, levando comida, dignidade e o anúncio do Evangelho.",
        categoria: "pastoral",
        cor:       "laranja",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>`,
        detalhe:   "A Pastoral de Rua vai ao encontro das pessoas mais vulneráveis, oferecendo alimento, escuta e acolhida. Uma presença que humaniza e anuncia que ninguém está esquecido por Deus.",
        meta:      ["Saídas periódicas", "Centro de Guarabira"]
    },
    {
        nome:      "Sopão",
        descricao: "Distribuição de sopa e refeições para pessoas carentes, expressando a caridade concreta da comunidade.",
        categoria: "pastoral",
        cor:       "laranja",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
                    <line x1="6" y1="1" x2="6" y2="4"/>
                    <line x1="10" y1="1" x2="10" y2="4"/>
                    <line x1="14" y1="1" x2="14" y2="4"/>
                </svg>`,
        detalhe:   "A Sopa Solidária é uma das obras de misericórdia mais visíveis da paróquia. Voluntários se reúnem para preparar e distribuir refeições quentes, sendo presença de Cristo aos mais pobres.",
        meta:      ["Sábado às 15:00h", "Voluntários sempre bem-vindos"]
    },
    {
        nome:      "Pastoral Familiar",
        descricao: "Acompanhamento espiritual e humano das famílias da paróquia, fortalecendo os laços conjugais e a vida doméstica cristã.",
        categoria: "pastoral",
        cor:       "verde",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>`,
        detalhe:   "A Pastoral Familiar cuida das famílias em todas as fases da vida — do noivado à velhice. Oferece acompanhamento, encontros e formação para que o lar seja uma verdadeira Igreja doméstica.",
        meta:      ["Encontros mensais", "Aberto a todas as famílias"]
    },

    /* ──────── CATEQUESE ──────── */
    {
        nome:      "Catequese Infantil",
        descricao: "Iniciação à fé cristã para crianças, preparando-as para os sacramentos da Eucaristia e da Penitência.",
        categoria: "catequese",
        cor:       "dourado",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                </svg>`,
        detalhe:   "A Catequese Infantil acompanha as crianças na sua jornada de fé, preparando-as para receber com alegria os sacramentos da Primeira Eucaristia e da Reconciliação.",
        meta:      ["Encontros Semanais", "Crianças de 7 a 12 anos", "2 anos de formação"]
    },
    {
        nome:      "Crisma Jovem",
        descricao: "Formação sacramental para jovens que desejam receber o dom do Espírito Santo e confirmar sua fé batismal.",
        categoria: "catequese",
        cor:       "dourado",
        imagem:    "../Imagens/retiroCrisma.png.jpeg",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>`,
        detalhe:   "Por meio de encontros, retiros e vivências comunitárias, os crismandos aprofundam sua fé e assumem com maturidade sua identidade cristã.",
        meta:      ["Encontros Semanais","Jovens a partir de 15 anos", "Duração: 2 ano"]
    },
    {
        nome:      "Crisma Adulto",
        descricao: "Preparação para o sacramento da Confirmação destinada a adultos que ainda não receberam ou desejam aprofundar sua fé.",
        categoria: "catequese",
        cor:       "dourado",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>`,
        detalhe:   "O Crisma Adulto acolhe pessoas que, em qualquer fase da vida, desejam confirmar sua fé. Um caminho de formação que respeita a história e a maturidade de cada um.",
        meta:      ["Encontros semanais", "Aberto a adultos de qualquer idade, a partir de 18 anos"]
    },

    /* ──────── GRUPOS DE ORAÇÃO ──────── */
    {
        nome:      "Mães que Oram",
        descricao: "Encontro semanal de oração, partilha e espiritualidade para mães — toda quarta-feira às 19h30.",
        categoria: "oracao",
        cor:       "rosa",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>`,
        detalhe:   "Um espaço sagrado onde as mães se reúnem para orar pelos filhos e pela família. Acolhedor e aberto a todas as mães da comunidade.",
        meta:      ["Segundas-Feiras às 19h30", "Matriz de Santo Antônio", "Todas as mães são bem-vindas"]
    },
    {
        nome:      "Sagrada Família",
        descricao: "Grupo de oração que tem como modelo a família de Nazaré, promovendo a espiritualidade familiar e a intercessão.",
        categoria: "oracao",
        cor:       "azul",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>`,
        detalhe:   "Inspirado na família de Nazaré, o grupo ora pela santificação das famílias e pela paz nos lares. Um encontro de fé, partilha e intercessão.",
        meta:      ["Terça-Feira, Após a Missa do Pão", "Aberto a famílias e casais"]
    },
    {
        nome:      "#Ser Diferente",
        descricao: "Grupo de oração e espiritualidade juvenil, que busca viver o Evangelho de forma autêntica e corajosa no mundo atual.",
        categoria: "oracao",
        cor:       "lilas",
        imagem:    "../Imagens/serDiferente.jpeg",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>`,
        detalhe:   "Coordenado pela Comunidade Doce Mâe de Deus, o grupo Ser Diferente busca evangelização dos jovens. Por meio da oração, da Palavra e da comunidade, eles vivem uma fé viva e transformadora.",
        meta:      ["Sábado às 19:00h", "Jovens e jovens adultos", "Oração e Juventude"]
    },
    {
        nome:      "Martas, Marias e Lázaros",
        descricao: "Grupo inspirado nas figuras bíblicas de Marta, Maria e Lázaro — contemplação, serviço e amizade com Cristo.",
        categoria: "oracao",
        cor:       "azul",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>`,
        detalhe:   "Inspirado nas três figuras do Evangelho de João, o grupo une a contemplação de Maria, o serviço de Marta e a amizade fiel de Lázaro — um caminho de espiritualidade integral.",
        meta:      ["Quartas-Feiras às 19:30", "Renovação Carismática","Aberto a todos"]
    },
    {
        nome:      "Apostolado da Oração",
        descricao: "Movimento de oração universal que consagra cada dia ao Sagrado Coração de Jesus, unindo os fiéis pelo rosário e pela Eucaristia.",
        categoria: "oracao",
        cor:       "azul",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v6l4 2"/>
                </svg>`,
        detalhe:   "O Apostolado da Oração convida cada fiel a oferecer seu dia ao Coração de Jesus, unindo suas orações, trabalhos e sofrimentos às intenções do Papa. Uma espiritualidade simples e poderosa.",
        meta:      ["Oração diária", "Reuniões mensais", "Aberto a todos os fiéis"]
    },
    {
        nome:      "Grupo São Carlos Acutis",
        descricao: "Grupo de oração e formação juvenil inspirado no Beato Carlo Acutis, modelo de santidade para os jovens de hoje.",
        categoria: "oracao",
        cor:       "lilas",
        icone: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>`,
        detalhe:   "Inspirado no Beato Carlo Acutis, jovem italiano beatificado pela sua devoção eucarística, o grupo convida os jovens a viver a santidade no cotidiano moderno.",
        meta:      ["Encontros semanais", "Jovens e adolescentes"]
    }
];

/* ── Labels das categorias ── */
const LABELS_CAT = {
    pastoral:  "Pastoral",
    catequese: "Catequese",
    oracao:    "Grupo de Oração",
    juventude: "Juventude"
};

/* ── Classe CSS do badge por categoria ── */
const COR_CAT = {
    pastoral:  "tag-pastoral",
    catequese: "tag-catequese",
    oracao:    "tag-oracao",
    juventude: "tag-juventude"
};

/* LÓGICA */
document.addEventListener('DOMContentLoaded', () => {

    const grade         = document.getElementById('pastorais-grade');
    const destaqueWrap  = document.getElementById('pastorais-destaque');
    const destaqueInner = document.getElementById('pastorais-destaque-inner');
    const filtros       = document.querySelectorAll('.past-filtro');
    const contadorTag   = document.getElementById('pastorais-contador');

    if (!grade) return;

    let categoriaAtiva = 'todos';

    /* ── Atualiza o contador dinâmico no hero ── */
    function atualizarContador() {
        if (!contadorTag) return;
        contadorTag.textContent = `${PASTORAIS.length} grupos ativos`;
    }

    /* ── Renderiza a grade ── */
    function renderizar() {
        const lista = categoriaAtiva === 'todos'
            ? PASTORAIS
            : PASTORAIS.filter(p => p.categoria === categoriaAtiva);

        if (lista.length === 0) {
            grade.innerHTML = `
                <div class="pastorais-vazio">
                    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5">
                        <circle cx="24" cy="24" r="20"/>
                        <path d="M16 24h16M24 16v16" stroke-linecap="round"/>
                    </svg>
                    <p>Nenhum grupo nesta categoria ainda.</p>
                </div>`;
            fecharDestaque();
            return;
        }

        grade.innerHTML = lista.map((p, i) => criarCardHTML(p, i)).join('');

        grade.querySelectorAll('.past-card').forEach((card, i) => {
            card.addEventListener('click', () => abrirDestaque(i, lista));
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    abrirDestaque(i, lista);
                }
            });
        });

        fecharDestaque();
    }

    /* ── HTML de um card ── */
    function criarCardHTML(p, idx) {
        const label  = LABELS_CAT[p.categoria] || p.categoria;
        const tagCor = COR_CAT[p.categoria] || 'tag-pastoral';
        const delay  = idx * 50;

        /* TOPO DO CARD:*/
        const topoHTML = p.imagem
            ? `<div class="past-card-topo past-card-topo--foto">
                   <img src="${p.imagem}" alt="${p.nome}" loading="lazy">
               </div>`
            : `<div class="past-card-topo cor-${p.cor}">
                   <div class="past-card-icone cor-${p.cor}">
                       ${p.icone}
                   </div>
               </div>`;

        return `
        <article class="past-card" style="animation-delay:${delay}ms"
                 tabindex="0" role="listitem" aria-label="${p.nome}">
            ${topoHTML}
            <div class="past-card-corpo">
                <span class="past-card-tag ${tagCor}">${label}</span>
                <h3 class="past-card-nome">${p.nome}</h3>
                <p class="past-card-desc">${p.descricao}</p>
                <span class="past-card-link" aria-hidden="true">
                    Saiba mais
                    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor"
                         stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M3 8h10M9 4l4 4-4 4"/>
                    </svg>
                </span>
            </div>
        </article>`;
    }

    /* ── Abre destaque ── */
    function abrirDestaque(idx, lista) {
        const p      = lista[idx];
        const label  = LABELS_CAT[p.categoria] || p.categoria;
        const tagCor = COR_CAT[p.categoria] || 'tag-pastoral';

        grade.querySelectorAll('.past-card').forEach((card, i) => {
            card.classList.toggle('ativo', i === idx);
        });

        const metaHTML = p.meta && p.meta.length
            ? `<div class="destaque-meta">
                   ${p.meta.map(m => `
                   <div class="meta-item">
                       <div class="meta-dot"></div>${m}
                   </div>`).join('')}
               </div>`
            : '';

        /* FOTO NO DESTAQUE:*/
        const fotoDestaqueHTML = p.imagem
            ? `<div class="destaque-foto destaque-foto--img">
                   <img src="${p.imagem}" alt="${p.nome}" loading="lazy">
               </div>`
            : `<div class="destaque-foto cor-${p.cor}">
                   <div class="past-card-icone cor-${p.cor}" style="width:64px;height:64px;">
                       ${p.icone.replace('width="26" height="26"', 'width="32" height="32"')}
                   </div>
               </div>`;

        destaqueInner.innerHTML = `
            ${fotoDestaqueHTML}
            <div class="destaque-info">
                <span class="past-card-tag ${tagCor}">${label}</span>
                <h2>${p.nome}</h2>
                <p>${p.detalhe || p.descricao}</p>
                ${metaHTML}
                <button class="destaque-btn-fechar" aria-label="Fechar destaque">
                    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor"
                         stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M3 3l10 10M13 3L3 13"/>
                    </svg>
                    Fechar
                </button>
            </div>`;

        destaqueWrap.hidden = false;

        destaqueInner.querySelector('.destaque-btn-fechar')
            .addEventListener('click', fecharDestaque);

        setTimeout(() => {
            destaqueWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 60);
    }

    /* ── Fecha destaque ── */
    function fecharDestaque() {
        destaqueWrap.hidden = true;
        destaqueInner.innerHTML = '';
        grade.querySelectorAll('.past-card').forEach(c => c.classList.remove('ativo'));
    }

    /* ── Filtros ── */
    filtros.forEach(btn => {
        btn.addEventListener('click', () => {
            filtros.forEach(b => {
                b.classList.remove('ativo');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('ativo');
            btn.setAttribute('aria-pressed', 'true');
            categoriaAtiva = btn.dataset.filtro;
            renderizar();
        });
    });

    /* ── Init ── */
    atualizarContador();
    renderizar();
});