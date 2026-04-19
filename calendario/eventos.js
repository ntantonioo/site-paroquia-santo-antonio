/**
 * ============================================================
 *  EVENTOS.JS — Calendário Paroquial · Paróquia Santo Antônio
 * ============================================================
 *
 *  Este arquivo centraliza TODOS os eventos exibidos no
 *  Calendário Paroquial (calendario.html / calendario.js).
 *
 *  Como adicionar um novo evento:
 *  ─────────────────────────────
 *  1. Copie um bloco { ... } da lista abaixo.
 *  2. Preencha os campos obrigatórios: titulo, data, categoria.
 *  3. Os campos resumo, link e recorrencia são opcionais.
 *  4. Salve o arquivo — o calendário atualiza automaticamente.
 *
 *  Categorias disponíveis:
 *  ───────────────────────
 *  "missa"       → Missas especiais e solenes
 *  "evento"      → Festas, shows, celebrações
 *  "pastoral"    → Ações pastorais e sociais
 *  "comunicado"  → Avisos e comunicados gerais
 *  "novidade"    → Lançamentos e novidades da paróquia
 *  "formacao"    → Retiros, cursos e encontros de formação
 *  "reuniao"     → Reuniões de grupos e pastorais
 *
 *  Formato da data: "DD/MM/AAAA"
 *
 *  Recorrência (opcional):
 *  ───────────────────────
 *  recorrencia: "semanal"   → repete toda semana (mesmo dia da semana)
 *  recorrencia: "mensal"    → repete todo mês (mesmo dia do mês)
 *  recorrencia: "anual"     → repete todo ano (mesma data)
 *  (omita o campo para eventos sem repetição)
 * ============================================================
 */

const EVENTOS_CALENDARIO = [

    /* ──────────────────────────────────
       JANEIRO
    ────────────────────────────────── */
    {
        titulo:    "Campanha do Agasalho 2026",
        resumo:    "A paróquia está recolhendo agasalhos, cobertores e roupas de inverno para famílias em situação de vulnerabilidade. Deixe sua contribuição na secretaria paroquial.",
        data:      "03/01/2026",
        categoria: "pastoral",
        link:      "#"
    },
    {
        titulo:    "Mães Que Oram",
        resumo:    "Encontro semanal de oração para todas as mães da comunidade. Toda quarta-feira às 19h30 na Matriz de Santo Antônio.",
        data:      "07/01/2026",
        categoria: "reuniao",
        recorrencia: "semanal",
        link:      "#"
    },
    {
        titulo:    "Pastoral da Criança — Ação Social em Pilõeszinhos",
        resumo:    "Ação Social para as crianças realizada pelo EJC nas redondezas de Pilõeszinhos, trazendo alegria e doces para os pequenos.",
        data:      "15/01/2026",
        categoria: "pastoral",
        imagem:    "../Imagens/diaDasCrianças.png.jpeg",
        link:      "#"
    },
    {
        titulo:    "Retiro do Crisma Jovem",
        resumo:    "O Crisma Jovem realiza seu retiro de aprofundamento espiritual. Um fim de semana de encontro com Deus e com a comunidade.",
        data:      "29/01/2026",
        categoria: "formacao",
        imagem:    "../Imagens/retiroCrisma.png.jpeg",
        link:      "#"
    },

    /* ──────────────────────────────────
       FEVEREIRO
    ────────────────────────────────── */
    {
        titulo:    "Missa de Cinzas — Início da Quaresma",
        resumo:    "Celebração da Quarta-feira de Cinzas, marcando o início do tempo quaresmal. Missas às 7h, 12h e 19h.",
        data:      "18/02/2026",
        categoria: "missa",
        link:      "#"
    },
    {
        titulo:    "Via-Sacra Quaresmal — 1ª Sexta-feira",
        resumo:    "Primeiro encontro de Via-Sacra do período quaresmal. Toda sexta-feira da Quaresma às 19h.",
        data:      "20/02/2026",
        categoria: "missa",
        recorrencia: "semanal",
        link:      "#"
    },

    /* ──────────────────────────────────
       MARÇO
    ────────────────────────────────── */
    {
        titulo:    "Ação Social no Hospital Regional",
        resumo:    "Com música e alegria, o EJC vai até o Hospital Regional de Guarabira para levar palavras de conforto e fé aos hospitalizados e funcionários.",
        data:      "08/03/2026",
        categoria: "pastoral",
        imagem:    "../Imagens/açaoSocial.png.jpeg",
        link:      "#"
    },
    {
        titulo:    "Festa de São José",
        resumo:    "Celebração da solenidade de São José. Missa festiva às 19h na Matriz de Santo Antônio.",
        data:      "19/03/2026",
        categoria: "evento",
        imagem:    "../Imagens/saoJose.png.jpeg",
        link:      "#"
    },
    {
        titulo:    "Domingo de Ramos",
        resumo:    "Celebração da entrada triunfal de Jesus em Jerusalém. Início da Semana Santa. Missas com procissão de ramos.",
        data:      "29/03/2026",
        categoria: "missa",
        link:      "#"
    },

    /* ──────────────────────────────────
       ABRIL
    ────────────────────────────────── */
    {
        titulo:    "Quinta-Feira Santa — Missa da Ceia do Senhor",
        resumo:    "Celebração da instituição da Eucaristia e do sacerdócio ministerial. Missa às 19h com lavagem dos pés.",
        data:      "02/04/2026",
        categoria: "missa",
        link:      "#"
    },
    {
        titulo:    "Sexta-Feira Santa — Celebração da Paixão",
        resumo:    "Celebração da Paixão do Senhor às 15h e Via-Sacra às 19h.",
        data:      "03/04/2026",
        categoria: "missa",
        link:      "#"
    },
    {
        titulo:    "Vigília Pascal",
        resumo:    "A maior celebração do ano litúrgico. Vigília Pascal às 20h com bênção do fogo, proclamação do Êxodo e batizados.",
        data:      "04/04/2026",
        categoria: "missa",
        link:      "#"
    },
    {
        titulo:    "Domingo de Páscoa",
        resumo:    "Solenidade da Ressurreição do Senhor. Missas às 7h, 9h e 19h.",
        data:      "05/04/2026",
        categoria: "missa",
        link:      "#"
    },
    {
        titulo:    "Comunicado — Festa de Santo Antônio 2026",
        resumo:    "A festa do nosso padroeiro já tem data e programação definidas. São nove dias de celebrações, shows e missas solenes. Confira a programação completa.",
        data:      "20/04/2026",
        categoria: "comunicado",
        imagem:    "../Imagens/foto.igreja.png.jpeg",
        link:      "#"
    },

    /* ──────────────────────────────────
       MAIO
    ────────────────────────────────── */
    {
        titulo:    "Mês de Maria — Terço e Missa",
        resumo:    "Durante todo o mês de maio, terço às 18h30 seguido de missa às 19h em honra a Nossa Senhora.",
        data:      "01/05/2026",
        categoria: "missa",
        recorrencia: "mensal",
        link:      "#"
    },
    {
        titulo:    "Dia das Mães — Missa Especial",
        resumo:    "Missa especial em homenagem a todas as mães da comunidade. Às 10h na Matriz de Santo Antônio.",
        data:      "10/05/2026",
        categoria: "missa",
        link:      "#"
    },

    /* ──────────────────────────────────
       JUNHO — FESTA DO PADROEIRO
    ────────────────────────────────── */
    {
        titulo:    "Abertura da Festa de Santo Antônio",
        resumo:    "Início das comemorações em honra ao padroeiro Santo Antônio. Missa de abertura e queima de fogos.",
        data:      "04/06/2026",
        categoria: "evento",
        link:      "#"
    },
    {
        titulo:    "Festa de Santo Antônio — Noite Cultural",
        resumo:    "Segunda noite das festividades com apresentações culturais e show.",
        data:      "05/06/2026",
        categoria: "evento",
        link:      "#"
    },
    {
        titulo:    "Festa de Santo Antônio — Missa Solene do Padroeiro",
        resumo:    "Grande missa solene em honra a Santo Antônio, padroeiro de Guarabira. Às 19h com procissão pelas ruas do centro.",
        data:      "13/06/2026",
        categoria: "evento",
        link:      "#"
    },

    /* ──────────────────────────────────
       AGOSTO
    ────────────────────────────────── */
    {
        titulo:    "Festa de Nossa Senhora da Assunção",
        resumo:    "Celebração da solenidade da Assunção de Nossa Senhora. Missa às 19h.",
        data:      "15/08/2026",
        categoria: "missa",
        link:      "#"
    },

    /* ──────────────────────────────────
       OUTUBRO
    ────────────────────────────────── */
    {
        titulo:    "Mês do Rosário — Terço das Famílias",
        resumo:    "Durante todo outubro, o terço das famílias é rezado às 19h antes da missa.",
        data:      "01/10/2026",
        categoria: "missa",
        recorrencia: "mensal",
        link:      "#"
    },
    {
        titulo:    "Festa de Nossa Senhora do Rosário",
        resumo:    "Celebração em honra a Nossa Senhora do Rosário com missa solene e procissão.",
        data:      "07/10/2026",
        categoria: "evento",
        link:      "#"
    },

    /* ──────────────────────────────────
       NOVEMBRO
    ────────────────────────────────── */
    {
        titulo:    "Missa de Finados",
        resumo:    "Missa em sufrágio por todos os fiéis falecidos. Às 7h, 10h e 19h. Visita ao cemitério às 16h.",
        data:      "02/11/2026",
        categoria: "missa",
        link:      "#"
    },

    /* ──────────────────────────────────
       DEZEMBRO
    ────────────────────────────────── */
    {
        titulo:    "Início do Advento",
        resumo:    "Primeiro domingo do Advento, tempo de preparação para o Natal.",
        data:      "29/11/2026",
        categoria: "missa",
        link:      "#"
    },
    {
        titulo:    "Missa do Galo",
        resumo:    "Celebração solene da Natividade do Senhor. Missa da meia-noite às 24h.",
        data:      "24/12/2026",
        categoria: "missa",
        link:      "#"
    },
    {
        titulo:    "Natal do Senhor — Missas",
        resumo:    "Solenidade do Natal. Missas às 8h, 10h e 19h na Matriz de Santo Antônio.",
        data:      "25/12/2026",
        categoria: "missa",
        link:      "#"
    },

];

/*
 * ============================================================
 *  CONFIGURAÇÕES DO CALENDÁRIO
 * ============================================================
 */

/** Rótulos exibidos na interface para cada categoria */
const LABELS_CAT_CALENDARIO = {
    missa:      "Missa",
    evento:     "Evento",
    pastoral:   "Pastoral",
    comunicado: "Comunicado",
    novidade:   "Novidade",
    formacao:   "Formação",
    reuniao:    "Reunião",
    geral:      "Geral"
};

/** Cores de fundo para os mini-rótulos na grade do calendário */
const CORES_CAT_CALENDARIO = {
    missa:      "#7a1a2e",   /* vinho */
    evento:     "#b85c10",   /* laranja escuro */
    pastoral:   "#2a7a40",   /* verde */
    comunicado: "#2a5abf",   /* azul */
    novidade:   "#9a7010",   /* dourado */
    formacao:   "#5a2a7a",   /* roxo */
    reuniao:    "#2a7a7a",   /* verde-azulado */
    geral:      "#777777"    /* cinza */
};