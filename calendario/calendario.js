document.addEventListener('DOMContentLoaded', () => {

    /* ===== CONSTANTES ===== */
    const MESES = [
        'Janeiro','Fevereiro','Março','Abril','Maio','Junho',
        'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'
    ];
    const MESES_ABREV = [
        'jan','fev','mar','abr','mai','jun',
        'jul','ago','set','out','nov','dez'
    ];

    /*
     * Usa LABELS_CAT_CALENDARIO de eventos.js se disponível,
     * caso contrário usa fallback.
     */
    const LABELS_CAT = (typeof LABELS_CAT_CALENDARIO !== 'undefined')
        ? LABELS_CAT_CALENDARIO
        : {
            missa:      'Missa',
            evento:     'Evento',
            pastoral:   'Pastoral',
            comunicado: 'Comunicado',
            novidade:   'Novidade',
            formacao:   'Formação',
            reuniao:    'Reunião',
            geral:      'Geral'
        };

    const CORES_CAT = (typeof CORES_CAT_CALENDARIO !== 'undefined')
        ? CORES_CAT_CALENDARIO
        : {};

    /* ===== FONTE DE DADOS =====
     *
     * Prioridade:
     *  1. EVENTOS_CALENDARIO (eventos.js do calendário) — eventos específicos
     *  2. NOTICIAS (noticias.js) — notícias gerais, como fallback
     *
     * Se quiser usar APENAS eventos.js, remova o trecho "|| NOTICIAS || []".
     */
    function fonteDeEventos() {
        const especificos = (typeof EVENTOS_CALENDARIO !== 'undefined') ? EVENTOS_CALENDARIO : [];
        const gerais      = (typeof NOTICIAS !== 'undefined')           ? NOTICIAS           : [];
        return [...especificos, ...gerais];
    }

    /* ===== ESTADO ===== */
    const hoje = new Date();
    let anoAtual       = hoje.getFullYear();
    let mesAtual       = hoje.getMonth();   // 0-based
    let filtroAtivo    = 'todos';
    let diaSelecionado = null;

    /* ===== UTILITÁRIOS ===== */

    /** Converte "DD/MM/AAAA" → objeto Date */
    function parsarData(str) {
        const [d, m, a] = str.split('/');
        return new Date(parseInt(a), parseInt(m) - 1, parseInt(d));
    }

    /**
     * Expande eventos recorrentes para o mês/ano visível.
     * Retorna array com todos os eventos (incluindo cópias recorrentes)
     * que ocorrem no mês anoAtual/mesAtual.
     */
    function expandirRecorrencias(eventos, mes, ano) {
        const resultado = [];
        const diasNoMes = new Date(ano, mes + 1, 0).getDate();

        eventos.forEach(n => {
            const base = parsarData(n.data);

            if (!n.recorrencia) {
                // Evento simples — inclui só se cair no mês visível
                if (base.getMonth() === mes && base.getFullYear() === ano) {
                    resultado.push({ ...n, _date: base });
                }
                return;
            }

            // Evento recorrente — gera ocorrências para o mês visível
            if (n.recorrencia === 'semanal') {
                const diaSemanaBase = base.getDay();
                for (let d = 1; d <= diasNoMes; d++) {
                    const candidato = new Date(ano, mes, d);
                    // Inclui somente a partir da data original
                    if (candidato >= base && candidato.getDay() === diaSemanaBase) {
                        resultado.push({ ...n, _date: candidato });
                    }
                }
            } else if (n.recorrencia === 'mensal') {
                const diaDoMes = base.getDate();
                if (diaDoMes <= diasNoMes) {
                    const candidato = new Date(ano, mes, diaDoMes);
                    if (candidato >= base) {
                        resultado.push({ ...n, _date: candidato });
                    }
                }
            } else if (n.recorrencia === 'anual') {
                if (base.getMonth() === mes) {
                    const candidato = new Date(ano, mes, base.getDate());
                    if (candidato >= base) {
                        resultado.push({ ...n, _date: candidato });
                    }
                }
            }
        });

        return resultado;
    }

    /** Retorna todos os eventos filtrados por categoria, ordenados por data */
    function eventosFiltrados() {
        const todos = fonteDeEventos()
            .map(n => ({ ...n, _date: parsarData(n.data) }))
            .sort((a, b) => a._date - b._date);

        return filtroAtivo === 'todos'
            ? todos
            : todos.filter(n => n.categoria === filtroAtivo);
    }

    /** Retorna os eventos de um dia específico (respeitando filtro de categoria) */
    function eventosDoDia(dia, mes, ano) {
        return eventosFiltrados().filter(n =>
            n._date.getDate()     === dia &&
            n._date.getMonth()    === mes &&
            n._date.getFullYear() === ano
        );
    }

    /* ===== RENDERIZA GRADE DO CALENDÁRIO ===== */
    function renderizarCalendario() {
        const corpo  = document.getElementById('cal-corpo');
        const titulo = document.getElementById('titulo-calendario');

        titulo.textContent = `${MESES[mesAtual]} ${anoAtual}`;

        const primeiroDia  = new Date(anoAtual, mesAtual, 1).getDay();
        const ultimoDia    = new Date(anoAtual, mesAtual + 1, 0).getDate();
        const ultimoMesAnt = new Date(anoAtual, mesAtual, 0).getDate();

        // Expande recorrências no mês visível
        const eventosDoMes = expandirRecorrencias(fonteDeEventos(), mesAtual, anoAtual);

        // Aplica filtro de categoria
        const eventosFiltradosMes = filtroAtivo === 'todos'
            ? eventosDoMes
            : eventosDoMes.filter(n => n.categoria === filtroAtivo);

        // Monta mapa { dia: [eventos] }
        const mapaEventos = {};
        eventosFiltradosMes.forEach(n => {
            const key = n._date.getDate();
            if (!mapaEventos[key]) mapaEventos[key] = [];
            mapaEventos[key].push(n);
        });

        let html = '';
        const totalCelulas = Math.ceil((primeiroDia + ultimoDia) / 7) * 7;

        for (let i = 0; i < totalCelulas; i++) {
            const pos = i - primeiroDia;

            if (pos < 0) {
                const d = ultimoMesAnt + pos + 1;
                html += `
                <div class="cal-celula outro-mes" role="gridcell" aria-label="Dia ${d} do mês anterior">
                    <span class="cal-num">${d}</span>
                </div>`;

            } else if (pos >= ultimoDia) {
                const d = pos - ultimoDia + 1;
                html += `
                <div class="cal-celula outro-mes" role="gridcell" aria-label="Dia ${d} do próximo mês">
                    <span class="cal-num">${d}</span>
                </div>`;

            } else {
                const d          = pos + 1;
                const ehHoje     = d === hoje.getDate() && mesAtual === hoje.getMonth() && anoAtual === hoje.getFullYear();
                const eventos    = mapaEventos[d] || [];
                const temEvento  = eventos.length > 0;
                const diaSemana  = (primeiroDia + pos) % 7;
                const ehDomingo  = diaSemana === 0;
                const selecionado = diaSelecionado === d;

                const classes = [
                    'cal-celula',
                    ehHoje      ? 'hoje'        : '',
                    temEvento   ? 'tem-evento'  : '',
                    selecionado ? 'selecionada' : ''
                ].filter(Boolean).join(' ');

                // Mini-etiquetas (máx. 2)
                const dots = eventos.slice(0, 2).map(n => {
                    const cat   = n.categoria || 'geral';
                    const cor   = CORES_CAT[cat] ? `style="background:${CORES_CAT[cat]}"` : '';
                    const label = (n.titulo || '').split(' ').slice(0, 2).join(' ');
                    return `<span class="cal-evento-mini cat-${cat}" ${cor} title="${n.titulo}">${label}</span>`;
                }).join('');

                html += `
                <div class="${classes}"
                     role="gridcell"
                     aria-label="${d} de ${MESES[mesAtual]}${ehHoje ? ', hoje' : ''}${temEvento ? ', tem eventos' : ''}"
                     ${temEvento ? `data-dia="${d}" tabindex="0"` : ''}>
                    <span class="cal-num${ehDomingo ? ' domingo-num' : ''}">${d}</span>
                    ${dots ? `<div class="cal-eventos-dots">${dots}</div>` : ''}
                </div>`;
            }
        }

        corpo.innerHTML = html;

        // Clique / teclado nos dias com evento
        corpo.querySelectorAll('.cal-celula.tem-evento').forEach(cel => {
            const d = parseInt(cel.dataset.dia);

            cel.addEventListener('click', () => {
                diaSelecionado = diaSelecionado === d ? null : d;
                renderizarCalendario();
                renderizarLista();
            });

            cel.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    cel.click();
                }
            });
        });
    }

    /* ===== RENDERIZA LISTA LATERAL ===== */
    function renderizarLista() {
        const lista  = document.getElementById('cal-lista');
        const titulo = document.getElementById('cal-lista-titulo');
        lista.scrollTop = 0;

        let eventos;

        if (diaSelecionado !== null) {
            // Expande recorrências e filtra pelo dia selecionado
            const expanded = expandirRecorrencias(fonteDeEventos(), mesAtual, anoAtual);
            eventos = (filtroAtivo === 'todos' ? expanded : expanded.filter(n => n.categoria === filtroAtivo))
                .filter(n => n._date.getDate() === diaSelecionado)
                .sort((a, b) => a._date - b._date);
            titulo.textContent = `${diaSelecionado} de ${MESES[mesAtual]}`;
        } else {
            eventos = eventosFiltrados();
            titulo.textContent = filtroAtivo === 'todos'
                ? 'Todos os eventos'
                : LABELS_CAT[filtroAtivo] || 'Eventos';
        }

        if (eventos.length === 0) {
            lista.innerHTML = `
            <div class="cal-vazio">
                <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                    <rect x="6" y="8" width="36" height="36" rx="3"/>
                    <path d="M16 4v8M32 4v8M6 20h36"/>
                    <path d="M18 30l8 8M26 30l-8 8" stroke-linecap="round"/>
                </svg>
                <p>Nenhum evento encontrado.</p>
            </div>`;
            return;
        }

        // Limite de caracteres a partir do qual o resumo é truncado e ganha o botão "Ler mais"
        const LIMITE_RESUMO = 110;

        lista.innerHTML = eventos.map((n, i) => {
            const d      = n._date;
            const cat    = n.categoria || 'geral';
            const lab    = LABELS_CAT[cat] || cat;
            const delay  = i * 50;
            const corBox = CORES_CAT[cat] ? `style="background:${CORES_CAT[cat]}"` : '';

            // Fallbacks seguros — evita cards "vazios"/quebrados quando algum
            // campo não existe (ex.: eventos vindos de NOTICIAS com outro formato)
            const titulo = (n.titulo && n.titulo.trim()) ? n.titulo : 'Evento sem título';
            const resumo = (n.resumo && n.resumo.trim()) ? n.resumo : '';
            const precisaExpandir = resumo.length > LIMITE_RESUMO;

            const recorrenciaTag = n.recorrencia
                ? `<span class="cal-badge" style="background:#f0f0f0;color:#555;font-size:.6rem">
                       ↻ ${n.recorrencia}
                   </span>`
                : '';

            const linkHTML = n.link && n.link !== '#'
                ? `<a href="${n.link}" class="cal-evento-link" aria-label="Ver mais sobre ${titulo}">
                       Ver mais
                       <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
                           <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                       </svg>
                   </a>`
                : '';

            const resumoHTML = resumo
                ? `<p class="cal-evento-resumo">${resumo}</p>`
                : '';

            const leiaMaisHTML = precisaExpandir
                ? `<button type="button" class="cal-evento-leiamais" aria-expanded="false">
                       Ler mais
                       <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true">
                           <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                       </svg>
                   </button>`
                : '';

            return `
            <article class="cal-evento-card${precisaExpandir ? ' expansivel' : ''}" style="animation-delay:${delay}ms">
                <div class="cal-evento-data-box" ${corBox}>
                    <span class="cal-evento-dia-num">${String(d.getDate()).padStart(2, '0')}</span>
                    <span class="cal-evento-mes-abrev">${MESES_ABREV[d.getMonth()]} ${d.getFullYear()}</span>
                </div>
                <div class="cal-evento-info">
                    <div class="cal-evento-topo">
                        <span class="cal-badge cat-${cat}">${lab}</span>
                        ${recorrenciaTag}
                    </div>
                    <div class="cal-evento-nome" title="${titulo}">${titulo}</div>
                    ${resumoHTML}
                    <div class="cal-evento-rodape">
                        ${leiaMaisHTML}
                        ${linkHTML}
                    </div>
                </div>
            </article>`;
        }).join('');

        // Alterna expandir/recolher o resumo de cada card
        lista.querySelectorAll('.cal-evento-leiamais').forEach(btn => {
            btn.addEventListener('click', () => {
                const card = btn.closest('.cal-evento-card');
                const expandido = card.classList.toggle('expandido');
                btn.setAttribute('aria-expanded', expandido ? 'true' : 'false');
                btn.innerHTML = expandido
                    ? `Ler menos
                       <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true">
                           <path d="M4 10l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                       </svg>`
                    : `Ler mais
                       <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true">
                           <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                       </svg>`;
            });
        });
    }

    /* ===== NAVEGAÇÃO DE MÊS ===== */
    document.getElementById('btn-mes-ant').addEventListener('click', () => {
        mesAtual--;
        if (mesAtual < 0) { mesAtual = 11; anoAtual--; }
        diaSelecionado = null;
        renderizarCalendario();
        renderizarLista();
    });

    document.getElementById('btn-mes-prox').addEventListener('click', () => {
        mesAtual++;
        if (mesAtual > 11) { mesAtual = 0; anoAtual++; }
        diaSelecionado = null;
        renderizarCalendario();
        renderizarLista();
    });

    /* ===== FILTROS DE CATEGORIA ===== */
    document.querySelectorAll('.cal-filtro-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.cal-filtro-btn').forEach(b => {
                b.classList.remove('ativo');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('ativo');
            btn.setAttribute('aria-pressed', 'true');
            filtroAtivo    = btn.dataset.cat;
            diaSelecionado = null;
            renderizarCalendario();
            renderizarLista();
        });
    });

    /* ===== INICIALIZAÇÃO ===== */
    renderizarCalendario();
    renderizarLista();

});