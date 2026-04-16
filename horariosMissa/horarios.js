const CELEBRACOES_ESPECIAIS = [
    {
        dia:    19,
        mes:    3,
        titulo: "Festa de São José",
        hora:   "19:00",
        obs:    "Missa solene na Matriz"
    },
    {
        dia:    5,
        mes:    4,
        titulo: "Festa da Divina Misericórdia",
        hora:   "06:00 - 19:00",
        obs:    "Missa Solene na Matriz"
    },
    {
        dia:    13,
        mes:    5,
        titulo: "Dia de Nossa Senhora de Fátima",
        hora:   "19:00",
        obs:    "Missa Solene na Matriz",
    },
    {
        dia:    13,
        mes:    6,
        titulo: "Festa de Santo Antônio — Padroeiro",
        hora:   "10:00",
        obs:    "Missa pontifical · Programação especial de 9 dias"
    },
    {
        dia:    24,
        mes:    6,
        titulo: "Festa de São João Batista",
        hora:   "19:00",
        obs:    ""
    },
    {
        dia:    29,
        mes:    6,
        titulo: "Solenidade de São Pedro e São Paulo",
        hora:   "19:00",
        obs:    ""
    },
    {
        dia:    15,
        mes:    8,
        titulo: "Assunção de Nossa Senhora",
        hora:   "19:00",
        obs:    "Dia de preceito"
    },
    {
        dia:    2,
        mes:    11,
        titulo: "Finados — Missa de Sufrágio",
        hora:   "9:00",
        obs:    "Celebração no Cemitério Municipal"
    },
    {
        dia:    25,
        mes:    12,
        titulo: "Natal do Senhor",
        hora:   "20:00",
        obs:    "Missa do Galo"
    }
];

/* ─── Horários por dia da semana (0 = Dom … 6 = Sáb) ─── */
const HORARIOS_SEMANA = {
    0: [ // Domingo
        { hora: "7h00",  desc: "Missa Matinal" },
        { hora: "9h00",  desc: "Missa das Famílias" },
        { hora: "19h00", desc: "Missa Vespertina" }
    ],
    1: [ // Segunda
        { hora: "7h00",  desc: "Missa Matinal" },
        { hora: "19h00", desc: "Missa Vespertina" }
    ],
    2: [ // Terça
        { hora: "7h00",  desc: "Missa Matinal" },
        { hora: "19h00", desc: "Missa Vespertina" }
    ],
    3: [ // Quarta
        { hora: "7h00",  desc: "Missa Matinal" },
        { hora: "19h00", desc: "Missa Vespertina" },
        { hora: "19h30", desc: "Mães que Oram" }
    ],
    4: [ // Quinta
        { hora: "7h00",  desc: "Missa Matinal" },
        { hora: "19h00", desc: "Missa Vespertina" }
    ],
    5: [ // Sexta
        { hora: "7h00",  desc: "Missa Matinal" },
        { hora: "19h00", desc: "Missa Vespertina" }
    ],
    6: [ // Sábado
        { hora: "7h00",  desc: "Missa Matinal" },
        { hora: "19h00", desc: "Missa Vespertina" }
    ]
};

const NOMES_DIA = ["Domingo","Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sábado"];
const MESES_ABREV = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const MESES_NOMES = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];

/*INIT */
document.addEventListener('DOMContentLoaded', () => {

    const hoje = new Date();
    const diaSemana = hoje.getDay();     // 0–6
    const diaNum    = hoje.getDate();
    const mesNum    = hoje.getMonth() + 1;

    destacarDiaAtual(diaSemana);
    renderizarBannerHoje(diaSemana, diaNum, mesNum);
    renderizarEspeciais(mesNum, diaNum);
    verificarAvisoProximo(hoje);
});

/* ─── 1. Destaca o card do dia atual ─── */
function destacarDiaAtual(diaSemana) {
    const card = document.querySelector(`.dia-card[data-dia="${diaSemana}"]`);
    if (card) {
        card.classList.add('hoje');
        // Rola o card para a vista (útil no mobile)
        card.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
}

/* ─── 2. Preenche o banner "Hoje" ─── */
function renderizarBannerHoje(diaSemana, diaNum, mesNum) {
    const banner  = document.getElementById('hoje-destaque');
    if (!banner) return;

    const horarios = HORARIOS_SEMANA[diaSemana] || [];

    const horariosHTML = horarios.map(h => `
        <li>
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.3"/>
                <path d="M8 4.5V8l2.5 2" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
            </svg>
            ${h.hora}
        </li>`).join('');

    banner.innerHTML = `
        <div class="hoje-icone" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <path d="M3 10h18M8 4v2M16 4v2" stroke-linecap="round"/>
            </svg>
        </div>
        <div class="hoje-info">
            <p class="hoje-rotulo">Hoje · ${diaNum} de ${MESES_NOMES[mesNum - 1]}</p>
            <p class="hoje-titulo">${NOMES_DIA[diaSemana]}</p>
            <ul class="hoje-horarios">${horariosHTML}</ul>
        </div>`;
}

/* ─── 3. Renderiza celebrações especiais do mês atual (e próximo) ─── */
function renderizarEspeciais(mesAtual, diaAtual) {
    const lista = document.getElementById('especiais-lista');
    if (!lista) return;

    // Mostra eventos do mês atual a partir de hoje, e do mês seguinte
    const mesProximo = mesAtual === 12 ? 1 : mesAtual + 1;

    const filtradas = CELEBRACOES_ESPECIAIS.filter(c => {
        if (c.mes === mesAtual)   return c.dia >= diaAtual;
        if (c.mes === mesProximo) return true;
        return false;
    });

    // Ordena por mês e dia
    filtradas.sort((a, b) => {
        if (a.mes !== b.mes) return a.mes - b.mes;
        return a.dia - b.dia;
    });

    if (filtradas.length === 0) {
        lista.innerHTML = `<p class="especiais-vazio">Nenhuma celebração especial prevista para os próximos dias.</p>`;
        return;
    }

    lista.innerHTML = filtradas.map(c => `
        <div class="especial-item">
            <div class="especial-data-box">
                <span class="especial-dia">${String(c.dia).padStart(2, '0')}</span>
                <span class="especial-mes">${MESES_ABREV[c.mes - 1]}</span>
            </div>
            <div class="especial-info">
                <h3>${c.titulo}</h3>
                <p>
                    <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true" style="vertical-align:-1px;margin-right:3px;">
                        <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.3"/>
                        <path d="M8 4.5V8l2.5 2" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
                    </svg>
                    ${c.hora}h${c.obs ? ` · ${c.obs}` : ''}
                </p>
            </div>
        </div>`).join('');
}

/* ─── 4. Exibe aviso se há missa especial nos próximos 3 dias ─── */
function verificarAvisoProximo(hoje) {
    const aviso  = document.getElementById('aviso-especial');
    const texto  = document.getElementById('aviso-especial-texto');
    if (!aviso || !texto) return;

    for (const c of CELEBRACOES_ESPECIAIS) {
        const dataEvento = new Date(hoje.getFullYear(), c.mes - 1, c.dia);
        const diff = Math.ceil((dataEvento - hoje) / (1000 * 60 * 60 * 24));

        if (diff >= 0 && diff <= 3) {
            const quando = diff === 0 ? 'Hoje' : diff === 1 ? 'Amanhã' : `Em ${diff} dias`;
            texto.textContent = `${quando}: ${c.titulo} — ${c.hora}h${c.obs ? ' · ' + c.obs : ''}`;
            aviso.removeAttribute('hidden');
            break;
        }
    }
}