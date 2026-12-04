// Descontos VIP JJ (achadinhos): dados do Meta Ads Manager (conta 607091998670247), atualizados à mão.
// Para atualizar: troque os números, a data em "atualizado" e os dias novos em "dias".
window.PAINEL = window.PAINEL || [];
window.PAINEL.push({
  id: "descontos",
  nome: "Descontos VIP JJ",
  cor: "#E0457B",
  descricao: "Grupos de achadinhos no WhatsApp. Meta do tráfego: gente nova entrando nos grupos.",
  atualizado: "04/12/2026, dia ainda em andamento",
  periodo: "23/11 a 04/12/2026",

  noAr: {
    orcamentoDia: 15,
    campanhas: [
      { nome: "Perfil do Instagram: carrosséis", detalhe: "cliques pro perfil @descontosvipjj · R$ 15/dia · 10 carrosséis · desde 04/12 à noite" }
    ]
  },

  kpis: [
    { rotulo: "Investido no período", valor: "R$ 225", nota: "23/11 a 04/12" },
    { rotulo: "Cliques pro grupo", valor: "362", nota: "R$ 0,21 por clique · até 30/11" },
    { rotulo: "Leads e contatos", valor: "29", nota: "R$ 3,52 cada · desde 30/11" },
    { rotulo: "No ar hoje", valor: "R$ 15/dia", nota: "perfil do Instagram, desde 04/12" }
  ],

  // Séries do gráfico de investimento diário (ordem fixa de cores, máximo 4).
  series: [
    { id: "grupo", nome: "Clique pro grupo" },
    { id: "perfil", nome: "Perfil e Direct do Instagram" },
    { id: "site", nome: "Site toque no grupo" },
    { id: "contato", nome: "Captura de WhatsApp" }
  ],
  dias: [
    { d: "23/11", gasto: { grupo: 2.56, perfil: 2.97 }, cliques: 39, visitas: 15, leads: 0 },
    { d: "24/11", gasto: { grupo: 3.77, perfil: 5.88 }, cliques: 13, visitas: 31, leads: 0 },
    { d: "25/11", gasto: { grupo: 7.27, perfil: 6.84 }, cliques: 25, visitas: 0, leads: 0 },
    { d: "26/11", gasto: { grupo: 13.60, perfil: 2.21 }, cliques: 28, visitas: 11, leads: 0 },
    { d: "27/11", gasto: { grupo: 2.73 }, cliques: 5, visitas: 0, leads: 0 },
    { d: "28/11", gasto: { grupo: 5.08, perfil: 16.16 }, cliques: 28, visitas: 56, leads: 0 },
    { d: "29/11", gasto: { grupo: 12.21, perfil: 7.61 }, cliques: 72, visitas: 35, leads: 0 },
    { d: "30/11", gasto: { grupo: 27.58, perfil: 6.12, site: 1.12 }, cliques: 152, visitas: 27, leads: 0 },
    { d: "01/12", gasto: { perfil: 0.74, site: 32.17 }, cliques: 0, visitas: 1, leads: 14 },
    { d: "02/12", gasto: { site: 20.37, contato: 8.04 }, cliques: 0, visitas: 0, leads: 13 },
    { d: "03/12", gasto: { site: 10.94, contato: 22.20 }, cliques: 0, visitas: 0, leads: 2 },
    { d: "04/12", gasto: { site: 2.01, contato: 5.30 }, cliques: 0, visitas: 0, leads: 0, parcial: true }
  ],
  resultados: [
    { campo: "cliques", rotulo: "Cliques pro grupo por dia" },
    { campo: "visitas", rotulo: "Visitas ao perfil por dia" },
    { campo: "leads", rotulo: "Leads e contatos por dia" }
  ],

  leitura: [
    "De 23 a 30/11 o tráfego buscava clique no link e visita ao perfil. Saiu barato: 362 cliques pro grupo a R$ 0,21 e 176 visitas ao perfil a R$ 0,24.",
    "Clique barato não encheu o grupo. Os dois grupos tinham 448 pessoas em 23/11 e 440 em 01/12 (179 no Grupo 1, 261 no Grupo 2). Quem saiu compensou quem entrou.",
    "Em 30/11 a meta mudou para lead: a pessoa precisa tocar no botão do grupo no site. Vieram 24 leads a R$ 2,28. Mesmo assim, os leads de 01/12 não viraram membro, porque depois do toque o WhatsApp abre dentro do Instagram e pede mais dois toques.",
    "Por isso, desde 02/12 o teste é pegar o WhatsApp do interessado. O formulário da Meta trouxe 3 contatos a R$ 2,77. Ficou parado por falta de acesso à Página e voltou em 03/12 pela Página Forja Studio, com o carrossel: mais 2 contatos a R$ 4,33 no primeiro dia. O quiz no site entrou no ar em 03/12 e até 04/12 gastou R$ 16,60 sem nenhum contato. O site toque no grupo não trouxe lead em 03/12.",
    "Em 03/12 os vídeos antigos saíram do ar, porque pareciam comercial de TV. Ficaram só os carrosséis novos de achadinhos, com o tema trocado perto da data de cada post orgânico.",
    "Em 04/12 as campanhas que levavam gente pro grupo foram pausadas: o custo por contato subiu e o grupo não cresceu. O próximo foco é levar gente pro perfil do Instagram, que foi o resultado mais barato do período (R$ 0,26 por visita). A campanha nova entrou no ar na noite de 04/12, com R$ 15/dia e os 10 carrosséis de achadinhos. Ela leva para o perfil pelo link, porque o Instagram está ligado a outra Página do Facebook e a opção de visita ao perfil não fica disponível."
  ],

  campanhas: [
    { nome: "Perfil do Instagram: carrosséis", objetivo: "Clique pro perfil", status: "ativa", quando: "desde 04/12 · R$ 15/dia", gasto: 0, resultado: "começando", custo: null, alcance: 0, freq: null },
    { nome: "Site toque no grupo", objetivo: "Lead no site", status: "encerrada", quando: "30/11 a 04/12", gasto: 66.67, resultado: "24 leads", custo: 2.78, alcance: 1912, freq: 1.29 },
    { nome: "Quiz no site", objetivo: "Contato de WhatsApp", status: "encerrada", quando: "03 e 04/12", gasto: 16.60, resultado: "0 contatos", custo: null, alcance: 716, freq: 1.10 },
    { nome: "Formulário da Meta", objetivo: "Contato de WhatsApp", status: "encerrada", quando: "02 a 04/12", gasto: 18.94, resultado: "5 contatos", custo: 3.79, alcance: 903, freq: 1.04 },
    { nome: "Perfil do Instagram", objetivo: "Visita ao perfil", status: "encerrada", quando: "25/11 a 01/12", gasto: 33.26, resultado: "130 visitas", custo: 0.26, alcance: 3533, freq: 1.07 },
    { nome: "Clone do impulsionamento", objetivo: "Clique pro grupo", status: "encerrada", quando: "28 a 30/11", gasto: 28.99, resultado: "189 cliques", custo: 0.15, alcance: 4112, freq: 1.19 },
    { nome: "Site clique no link", objetivo: "Clique pro site", status: "encerrada", quando: "30/11", gasto: 15.88, resultado: "63 cliques", custo: 0.25, alcance: 2365, freq: 1.05 },
    { nome: "Grupo direto", objetivo: "Visita ao site", status: "encerrada", quando: "26 e 27/11", gasto: 15.40, resultado: "26 visitas", custo: 0.59, alcance: 766, freq: 1.04 },
    { nome: "Grupo WhatsApp diário", objetivo: "Clique pro grupo", status: "encerrada", quando: "24 e 25/11", gasto: 8.49, resultado: "29 cliques", custo: 0.29, alcance: 1364, freq: 1.06 },
    { nome: "POV academia", objetivo: "Visita ao perfil", status: "encerrada", quando: "23 a 25/11", gasto: 8.19, resultado: "46 visitas", custo: 0.18, alcance: 650, freq: 1.09 },
    { nome: "Direct com ManyChat", objetivo: "Conversa no Direct", status: "encerrada", quando: "24 e 25/11", gasto: 7.08, resultado: "1 conversa", custo: 7.08, alcance: 194, freq: 1.06 },
    { nome: "Achados VIP", objetivo: "Clique pro grupo", status: "encerrada", quando: "23 e 24/11", gasto: 5.11, resultado: "48 cliques", custo: 0.11, alcance: 990, freq: 1.16 },
    { nome: "Link wa.me", objetivo: "Clique pro grupo", status: "encerrada", quando: "26/11", gasto: 0.93, resultado: "3 cliques", custo: 0.31, alcance: 220, freq: 1.03 }
  ],

  criativos: [
    {
      titulo: "Trouxeram lead ou contato",
      tom: "bom",
      itens: [
        { nome: "Site toque no grupo", valor: "24 leads", nota: "R$ 2,78 cada" },
        { nome: "Formulário da Meta", valor: "5 contatos", nota: "R$ 3,79 cada · de volta desde 03/12" }
      ]
    },
    {
      titulo: "Cliques e visitas mais baratos",
      tom: "bom",
      itens: [
        { nome: "Achados VIP", valor: "48 cliques", nota: "R$ 0,11 cada" },
        { nome: "Clone do impulsionamento", valor: "189 cliques", nota: "R$ 0,15 cada" },
        { nome: "POV academia", valor: "46 visitas", nota: "R$ 0,18 cada" }
      ]
    },
    {
      titulo: "Saíram do ar",
      tom: "ruim",
      itens: [
        { nome: "Cliques baratos pro grupo", valor: "R$ 75", nota: "362 cliques, grupo não cresceu" },
        { nome: "Direct com ManyChat", valor: "R$ 7,08", nota: "1 conversa" },
        { nome: "Vídeos antigos", valor: "trocados", nota: "pareciam comercial de TV" }
      ]
    }
  ],

  fonte: "Meta Ads Manager, conta 607091998670247 (Descontos VIP JJ). Lead = toque no botão do grupo no site (pixel, 7 dias após o clique). Membros dos grupos contados no WhatsApp."
});
