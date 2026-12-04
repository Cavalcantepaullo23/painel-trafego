// Segura: dados do Meta Ads Manager (conta CA - Segura App), atualizados à mão.
// Para atualizar: troque os números, a data em "atualizado" e os dias novos em "dias".
window.PAINEL = window.PAINEL || [];
window.PAINEL.push({
  id: "segura",
  nome: "Segura",
  cor: "#F2B705",
  listras: true,
  descricao: "App de segurança do trabalho (SST) para gestores. Meta do tráfego: cadastro no app.",
  atualizado: "04/12/2026, dia ainda em andamento",
  periodo: "17/11 a 04/12/2026",

  noAr: {
    orcamentoDia: 32,
    campanhas: [
      { nome: "Virada Segura", detalhe: "cadastro · R$ 26/dia · semana 1 (01 a 06/12) com 9 anúncios · semana 2 programada para 07/12" },
      { nome: "Perfil do Instagram", detalhe: "visitas ao perfil · R$ 6/dia" }
    ]
  },

  kpis: [
    { rotulo: "Investido no período", valor: "R$ 914", nota: "17/11 a 04/12" },
    { rotulo: "Cadastros", valor: "46", nota: "R$ 17,49 por cadastro" },
    { rotulo: "Visitas ao perfil", valor: "218", nota: "R$ 0,50 por visita" },
    { rotulo: "No ar hoje", valor: "R$ 32/dia", nota: "2 campanhas ativas" }
  ],

  // Séries do gráfico de investimento diário (ordem fixa de cores).
  series: [
    { id: "bn", nome: "Black November" },
    { id: "bng", nome: "Black November Gestor" },
    { id: "perfil", nome: "Perfil do Instagram" },
    { id: "vs", nome: "Virada Segura" }
  ],
  dias: [
    { d: "17/11", gasto: { bn: 31.36, perfil: 10.03 }, cadastros: 1, visitas: 16 },
    { d: "18/11", gasto: { bn: 60.05, perfil: 7.44 }, cadastros: 2, visitas: 11 },
    { d: "19/11", gasto: { bn: 57.03, perfil: 5.84 }, cadastros: 5, visitas: 6 },
    { d: "20/11", gasto: { bn: 41.83, perfil: 3.72 }, cadastros: 2, visitas: 4 },
    { d: "21/11", gasto: { bn: 43.39, bng: 9.30, perfil: 6.71 }, cadastros: 4, visitas: 11 },
    { d: "22/11", gasto: { bn: 43.61, bng: 18.93, perfil: 8.38 }, cadastros: 5, visitas: 29 },
    { d: "23/11", gasto: { bn: 31.27, bng: 19.14, perfil: 5.04 }, cadastros: 1, visitas: 16 },
    { d: "24/11", gasto: { bn: 34.91, bng: 16.07, perfil: 6.50 }, cadastros: 3, visitas: 18 },
    { d: "25/11", gasto: { bn: 32.92, bng: 19.88, perfil: 5.83 }, cadastros: 5, visitas: 14 },
    { d: "26/11", gasto: { bn: 28.07, bng: 29.65, perfil: 4.99 }, cadastros: 1, visitas: 12 },
    { d: "27/11", gasto: { bn: 16.18, bng: 19.72, perfil: 5.33 }, cadastros: 2, visitas: 11 },
    { d: "28/11", gasto: { bn: 22.20, bng: 23.74, perfil: 5.80 }, cadastros: 3, visitas: 14 },
    { d: "29/11", gasto: { bn: 31.58, bng: 36.19, perfil: 7.92 }, cadastros: 5, visitas: 21 },
    { d: "30/11", gasto: { bn: 15.15, bng: 31.09, perfil: 6.34 }, cadastros: 5, visitas: 13 },
    { d: "01/12", gasto: { bng: 7.35, perfil: 5.56, vs: 14.65 }, cadastros: 1, visitas: 5 },
    { d: "02/12", gasto: { perfil: 6.15, vs: 36.83 }, cadastros: 0, visitas: 9 },
    { d: "03/12", gasto: { perfil: 5.47, vs: 27.26 }, cadastros: 1, visitas: 7 },
    { d: "04/12", gasto: { perfil: 1.87, vs: 5.40 }, cadastros: 0, visitas: 1, parcial: true }
  ],
  resultados: [
    { campo: "cadastros", rotulo: "Cadastros por dia" },
    { campo: "visitas", rotulo: "Visitas ao perfil por dia" }
  ],

  leitura: [
    "A Black November trouxe 45 cadastros com R$ 721, a R$ 16 cada. Quase 8 em cada 10 vieram de dois criativos: a paródia do carro de som e a planilha como vilã.",
    "A Virada Segura entrou no ar em 01/12. Até 04/12 gastou R$ 84, teve 18 cliques e trouxe o primeiro cadastro em 03/12, a R$ 84. Em 02/12 gastou R$ 37, acima dos R$ 26/dia, porque a Meta distribui o orçamento entre os dias.",
    "Em 02/12 entraram na Virada 5 anúncios novos, feitos com os criativos que mais trouxeram cadastro na Black November. Saíram 3 dos anúncios originais. A verba continua R$ 26/dia e o resultado será lido por perfil: dono, gestor e os dois.",
    "Dezembro roda em uma fase por semana, sempre R$ 26/dia, sem sobrepor: Retrospectiva (01 a 06/12, 9 anúncios), Presente de Natal (07 a 13/12, 9 anúncios já programados), Natal (14 a 23/12) e Ano Novo (26 a 31/12). Em 24 e 25/12 não há anúncio. Quem for muito bem numa semana pode seguir na próxima; a leitura é diária.",
    "O Perfil do Instagram segue barato: R$ 0,51 por visita. As histórias de donos de pequenos negócios (Rosa, Salão da Carla) são as mais eficientes.",
    "O orçamento diário total não sobe. Para dar mais verba a uma campanha, tiramos de outra."
  ],

  campanhas: [
    { nome: "Virada Segura", objetivo: "Cadastro", status: "ativa", quando: "desde 01/12 · R$ 26/dia · uma fase por semana", gasto: 84.14, resultado: "1 cadastro", custo: 84.14, alcance: 5789, freq: 1.14 },
    { nome: "Perfil do Instagram", objetivo: "Visita ao perfil", status: "ativa", quando: "contínua · R$ 6/dia", gasto: 104.80, resultado: "206 visitas", custo: 0.51, alcance: 4832, freq: 1.23 },
    { nome: "Black November", objetivo: "Cadastro", status: "encerrada", quando: "17/11 a 30/11", gasto: 489.55, resultado: "29 cadastros", custo: 16.88, alcance: 34921, freq: 1.21 },
    { nome: "Black November Gestor", objetivo: "Cadastro", status: "encerrada", quando: "21/11 a 01/12", gasto: 231.06, resultado: "16 cadastros", custo: 14.44, alcance: 7163, freq: 1.43 },
    { nome: "Perfil IG Black November", objetivo: "Visita ao perfil", status: "encerrada", quando: "17/11", gasto: 4.12, resultado: "12 visitas", custo: 0.34, alcance: 255, freq: 1.07 }
  ],

  criativos: [
    {
      titulo: "Trouxeram cadastro",
      tom: "bom",
      itens: [
        { nome: "Carro de som (paródia)", valor: "18 cadastros", nota: "R$ 16 cada · 3 versões" },
        { nome: "Planilha, a vilã (gestor)", valor: "13 cadastros", nota: "R$ 8,56 cada" },
        { nome: "Da planilha pro Segura", valor: "4 cadastros", nota: "R$ 10,50 cada" },
        { nome: "Abertura da Rosa", valor: "3 cadastros", nota: "R$ 12,82 cada" },
        { nome: "Segura peão", valor: "2 cadastros", nota: "R$ 3,18 cada" }
      ]
    },
    {
      titulo: "Mais baratos por visita ao perfil",
      tom: "bom",
      itens: [
        { nome: "Abertura da Rosa", valor: "50 visitas", nota: "R$ 0,34 cada" },
        { nome: "Salão da Carla", valor: "38 visitas", nota: "R$ 0,36 cada" },
        { nome: "Oficina do Marcão", valor: "47 visitas", nota: "R$ 0,56 cada" }
      ]
    },
    {
      titulo: "Gastaram sem trazer cadastro",
      tom: "ruim",
      itens: [
        { nome: "Supermercado", valor: "R$ 21,67", nota: "0 cadastros · pausado" },
        { nome: "Previsão do tempo", valor: "R$ 17,45", nota: "6.303 pessoas, 0 cadastros · pausado" },
        { nome: "Oficina do Marcão (versão cadastro)", valor: "R$ 13,28", nota: "0 cadastros · pausado" },
        { nome: "Laboratório", valor: "R$ 11,21", nota: "0 cadastros · pausado" },
        { nome: "Construtora do Rafael", valor: "R$ 10,60", nota: "0 cadastros · pausado" }
      ]
    }
  ],

  fonte: "Meta Ads Manager, conta CA - Segura App. Cadastro = evento Lead do pixel (janela de atribuição: 7 dias após o clique)."
});
