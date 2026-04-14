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
    const LABELS_CAT = {
        comunicado: 'Comunicado',
        evento:     'Evento',
        pastoral:   'Pastoral',
        novidade:   'Novidade',
        geral:      'Geral'
    };

    /* ===== ESTADO ===== */
    const hoje = new Date();
    let anoAtual       = hoje.getFullYear();
    let mesAtual       = hoje.getMonth();   // 0-based
    let filtroAtivo    = 'todos';
    let diaSelecionado = null;              // null = exibir todos do mês

    /* ===== UTILITÁRIOS ===== */

    /** Converte "DD/MM/AAAA" → objeto Date */
    function parsarData(str) {
        const [d, m, a] = str.split('/');
        return new Date(parseInt(a), parseInt(m) - 1, parseInt(d));
    }

    /** Retorna todos os eventos de NOTICIAS filtrados por categoria, ordenados por data */
    function eventosFiltrados() {
        return (typeof NOTICIAS !== 'undefined' ? NOTICIAS : [])
            .map(n => ({ ...n, _date: parsarData(n.data) }))
            .filter(n => filtroAtivo === 'todos' || n.categoria === filtroAtivo)
            .sort((a, b) => a._date - b._date);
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

        const primeiroDia  = new Date(anoAtual, mesAtual, 1).getDay();       // 0 = Domingo
        const ultimoDia    = new Date(anoAtual, mesAtual + 1, 0).getDate();
        const ultimoMesAnt = new Date(anoAtual, mesAtual, 0).getDate();

        // Monta mapa { dia: [eventos] } apenas para o mês visível
        const mapaEventos = {};
        (typeof NOTICIAS !== 'undefined' ? NOTICIAS : []).forEach(n => {
            const d = parsarData(n.data);
            if (d.getMonth() === mesAtual && d.getFullYear() === anoAtual) {
                const key = d.getDate();
                if (!mapaEventos[key]) mapaEventos[key] = [];
                mapaEventos[key].push(n);
            }
        });

        let html = '';
        const totalCelulas = Math.ceil((primeiroDia + ultimoDia) / 7) * 7;

        for (let i = 0; i < totalCelulas; i++) {
            const pos = i - primeiroDia;

            if (pos < 0) {
                // Dias do mês anterior
                const d = ultimoMesAnt + pos + 1;
                html += `
                <div class="cal-celula outro-mes" role="gridcell" aria-label="Dia ${d} do mês anterior">
                    <span class="cal-num">${d}</span>
                </div>`;

            } else if (pos >= ultimoDia) {
                // Dias do mês seguinte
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

                // Mini-etiquetas (máx. 2) respeitando o filtro ativo
                const dotsFiltrados = eventos
                    .filter(n => filtroAtivo === 'todos' || n.categoria === filtroAtivo)
                    .slice(0, 2)
                    .map(n => {
                        const cat   = n.categoria || 'geral';
                        const label = (n.titulo || '').split(' ').slice(0, 2).join(' ');
                        return `<span class="cal-evento-mini cat-${cat}" title="${n.titulo}">${label}</span>`;
                    }).join('');

                html += `
                <div class="${classes}"
                     role="gridcell"
                     aria-label="${d} de ${MESES[mesAtual]}${ehHoje ? ', hoje' : ''}${temEvento ? ', tem eventos' : ''}"
                     ${temEvento ? `data-dia="${d}" tabindex="0"` : ''}>
                    <span class="cal-num${ehDomingo ? ' domingo-num' : ''}">${d}</span>
                    ${dotsFiltrados ? `<div class="cal-eventos-dots">${dotsFiltrados}</div>` : ''}
                </div>`;
            }
        }

        corpo.innerHTML = html;

        // Clique / teclado nos dias com evento
        corpo.querySelectorAll('.cal-celula.tem-evento').forEach(cel => {
            const d = parseInt(cel.dataset.dia);

            cel.addEventListener('click', () => {
                // Segundo clique no mesmo dia deseleciona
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

        let eventos;

        if (diaSelecionado !== null) {
            eventos = eventosDoDia(diaSelecionado, mesAtual, anoAtual);
            titulo.textContent = `${diaSelecionado} de ${MESES[mesAtual]}`;
        } else {
            // Sem dia selecionado → exibe todos os eventos filtrados por categoria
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

        lista.innerHTML = eventos.map((n, i) => {
            const d      = n._date;
            const cat    = n.categoria || 'geral';
            const lab    = LABELS_CAT[cat] || cat;
            const delay  = i * 50;
            const linkHTML = n.link
                ? `<a href="${n.link}" class="cal-evento-link" aria-label="Ver mais sobre ${n.titulo}">
                       Ver mais
                       <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
                           <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                       </svg>
                   </a>`
                : '';

            return `
            <article class="cal-evento-card" style="animation-delay:${delay}ms">
                <div class="cal-evento-data-box">
                    <span class="cal-evento-dia-num">${String(d.getDate()).padStart(2, '0')}</span>
                    <span class="cal-evento-mes-abrev">${MESES_ABREV[d.getMonth()]} ${d.getFullYear()}</span>
                </div>
                <div class="cal-evento-info">
                    <div class="cal-evento-topo">
                        <span class="cal-badge cat-${cat}">${lab}</span>
                    </div>
                    <div class="cal-evento-nome" title="${n.titulo}">${n.titulo}</div>
                    <p class="cal-evento-resumo">${n.resumo}</p>
                    ${linkHTML}
                </div>
            </article>`;
        }).join('');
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