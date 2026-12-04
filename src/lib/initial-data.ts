import { CompraCartao, ContaCasa, ContrachequeConfirmadoMes, MovimentacaoPoupanca, ParametrosSalario } from "./finance-engine";

export const INITIAL_SALARIO_VICTOR: ParametrosSalario = {
  subsídioBase: 6429.95,
  tipoSubstituicao: "1_SGT",
  diasSubstituicao: 30,
  horasExtrasQtd: 0,
  diasFerias: 0,
  diariasQtd: 0,
  descontoBanrisul: 1507.35, // Conforme contracheque 10/2026
  outrosDescontosFixos: 123.12, // GBOEX
  incluirValeRefeicao: true,
  dependentesIR: 0,
};

export const INITIAL_SALARIO_LETICIA: ParametrosSalario = {
  subsídioBase: 6429.95,
  tipoSubstituicao: "NENHUMA",
  diasSubstituicao: 0,
  horasExtrasQtd: 28, // ~R$ 1.350 a R$ 1.391 conforme contracheque 10/2026
  diasFerias: 0,
  diariasQtd: 0,
  descontoBanrisul: 1145.89, // Conforme contracheque 10/2026
  outrosDescontosFixos: 0,
  incluirValeRefeicao: true,
  dependentesIR: 0,
};

export const INITIAL_CONTRACHEQUES: Record<string, ContrachequeConfirmadoMes> = {
  "2026-10": {
    victorConfirmado: true,
    victorValorReal: 4713.87,
    victorSalarioLiquidoFinal: 5557.79, // Com Vale-Refeição R$ 843,92
    leticiaConfirmada: true,
    leticiaValorReal: 4810.73,
    leticiaSalarioLiquidoFinal: 5654.65, // Com Vale-Refeição R$ 843,92
  },
  "2026-11": {
    victorConfirmado: true,
    victorValorReal: 4573.57, // Líquido a Receber Folha Victor (Contracheque oficial)
    victorSalarioLiquidoFinal: 5417.49, // Líquido Total Oficial (Folha + Vale-Refeição)
    leticiaConfirmada: true,
    leticiaValorReal: 4657.44, // Líquido a Receber Folha Letícia (Contracheque oficial)
    leticiaSalarioLiquidoFinal: 5501.36, // Líquido Total Oficial (Folha + Vale-Refeição)
  },
  "2026-12": {
    victorConfirmado: true,
    victorValorReal: 3250.74,
    victorExtras: [
      { id: "ext-dez-diarias", descricao: "Extras / Diárias Operação Verão (Dezembro)", valor: 1702.00 },
    ],
    victorGanhosExtras: 1702.00,
    victorSalarioLiquidoFinal: 4952.74,
    leticiaConfirmada: true,
    leticiaValorReal: 3027.06,
    leticiaExtras: [
      { id: "ext-dez-diarias-le", descricao: "Extras / Diárias Operação Verão (Dezembro)", valor: 2397.00 },
    ],
    leticiaGanhosExtras: 2397.00,
    leticiaSalarioLiquidoFinal: 5424.06,
  },
};

export const INITIAL_CONTAS_CASA: ContaCasa[] = [
  // ==========================================
  // NOVEMBRO / 2026
  // ==========================================
  { id: "c-2026-11-1", mesAno: "2026-11", categoria: "Outros", descricao: "nubank leticia", valor: 155.00, vencimento: "2026-11-01", quemPaga: "LE", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: false },
  { id: "c-2026-11-2", mesAno: "2026-11", categoria: "Outros", descricao: "Acordo Nubank (5/25)", valor: 124.31, vencimento: "2026-11-02", quemPaga: "VIC", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: true, parcelaAtual: 5, totalParcelas: 25 },
  { id: "c-2026-11-3", mesAno: "2026-11", categoria: "Aluguel", descricao: "Aluguel Residencial", valor: 1329.00, vencimento: "2026-11-05", quemPaga: "DIV", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: false },
  { id: "c-2026-11-4", mesAno: "2026-11", categoria: "Outros", descricao: "IPTU (9/10)", valor: 115.35, vencimento: "2026-11-05", quemPaga: "DIV", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: true, parcelaAtual: 9, totalParcelas: 10 },
  { id: "c-2026-11-5", mesAno: "2026-11", categoria: "Telefone", descricao: "Telefone Celular Vivo", valor: 64.00, vencimento: "2026-11-10", quemPaga: "VIC", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: false },
  { id: "c-2026-11-6", mesAno: "2026-11", categoria: "Outros", descricao: "Seguro Casa", valor: 113.00, vencimento: "2026-11-10", quemPaga: "VIC", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: false },
  { id: "c-2026-11-7", mesAno: "2026-11", categoria: "Internet", descricao: "Internet Residencial (Vero)", valor: 135.69, vencimento: "2026-11-15", quemPaga: "DIV", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: false },
  { id: "c-2026-11-8", mesAno: "2026-11", categoria: "Luz", descricao: "Energia Elétrica (CEEE Luz)", valor: 301.18, vencimento: "2026-11-20", quemPaga: "DIV", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: false },
  { id: "c-2026-11-9", mesAno: "2026-11", categoria: "Água", descricao: "Água / Saneamento (Corsan)", valor: 90.00, vencimento: "2026-11-20", quemPaga: "DIV", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: false },

  // ==========================================
  // DEZEMBRO / 2026 (Atualizado Conforme Contas Casa)
  // ==========================================
  { id: "c-2026-12-1", mesAno: "2026-12", categoria: "Outros", descricao: "Acordo Nubank (6/25)", valor: 124.31, vencimento: "2026-12-01", quemPaga: "VIC", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: true, parcelaAtual: 6, totalParcelas: 25 },
  { id: "c-2026-12-2", mesAno: "2026-12", categoria: "Outros", descricao: "Nubank Letícia", valor: 155.00, vencimento: "2026-12-01", quemPaga: "LE", pago: false, status: "PREVISTO", recorrente: true, parcelada: false },
  { id: "c-2026-12-3", mesAno: "2026-12", categoria: "Outros", descricao: "Passagem SP (6/6 Cris)", valor: 150.00, vencimento: "2026-12-01", quemPaga: "DIV", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: true, parcelaAtual: 6, totalParcelas: 6 },
  { id: "c-2026-12-4", mesAno: "2026-12", categoria: "Picpay", descricao: "fatura picpay dezembro", valor: 105.00, vencimento: "2026-12-01", quemPaga: "VIC", pago: true, status: "CONFIRMADO", recorrente: false, parcelada: false },
  { id: "c-2026-12-5", mesAno: "2026-12", categoria: "Picpay", descricao: "picpay fatura dezembro", valor: 295.00, vencimento: "2026-12-01", quemPaga: "LE", pago: true, status: "CONFIRMADO", recorrente: false, parcelada: false },
  { id: "c-2026-12-6", mesAno: "2026-12", categoria: "Outros", descricao: "nubank leticia", valor: 167.00, vencimento: "2026-12-01", quemPaga: "LE", pago: false, status: "PREVISTO", recorrente: false, parcelada: false },
  { id: "c-2026-12-7", mesAno: "2026-12", categoria: "Aluguel", descricao: "Aluguel Residencial", valor: 1329.00, vencimento: "2026-12-05", quemPaga: "DIV", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: false },
  { id: "c-2026-12-8", mesAno: "2026-12", categoria: "Outros", descricao: "IPTU (10/10)", valor: 115.35, vencimento: "2026-12-05", quemPaga: "DIV", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: true, parcelaAtual: 10, totalParcelas: 10 },
  { id: "c-2026-12-9", mesAno: "2026-12", categoria: "Telefone", descricao: "Telefone Celular Vivo", valor: 78.90, vencimento: "2026-12-10", quemPaga: "VIC", pago: false, status: "PREVISTO", recorrente: true, parcelada: false },
  { id: "c-2026-12-10", mesAno: "2026-12", categoria: "Internet", descricao: "Internet Residencial (Vero)", valor: 135.00, vencimento: "2026-12-15", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true, parcelada: false },
  { id: "c-2026-12-11", mesAno: "2026-12", categoria: "Água", descricao: "Água / Saneamento (Corsan)", valor: 125.00, vencimento: "2026-12-20", quemPaga: "DIV", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: false },
  { id: "c-2026-12-12", mesAno: "2026-12", categoria: "Luz", descricao: "Energia Elétrica (Luz)", valor: 319.00, vencimento: "2026-12-20", quemPaga: "DIV", pago: true, status: "CONFIRMADO", recorrente: true, parcelada: false },


  // ==========================================
  // JANEIRO / 2027 (Entrada do Carro R$ 1.750 em 12/01/2027)
  // ==========================================
  { id: "c-jan-aluguel", mesAno: "2027-01", descricao: "Aluguel Residencial", categoria: "Aluguel", valor: 1329.00, vencimento: "2027-01-05", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-jan-carro", mesAno: "2027-01", descricao: "Parcela do Carro", categoria: "Carro", valor: 1750.00, vencimento: "2027-01-12", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-jan-agua", mesAno: "2027-01", descricao: "Água / Saneamento (Corsan)", categoria: "Água", valor: 120.00, vencimento: "2027-01-20", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-jan-internet", mesAno: "2027-01", descricao: "Internet Residencial (Vero)", categoria: "Internet", valor: 135.00, vencimento: "2027-01-15", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-jan-luz", mesAno: "2027-01", descricao: "Energia Elétrica (Luz)", categoria: "Luz", valor: 350.00, vencimento: "2027-01-20", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-jan-tel", mesAno: "2027-01", descricao: "Telefone Celular Vivo", categoria: "Telefone", valor: 64.00, vencimento: "2027-01-10", quemPaga: "VIC", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-acordo-nubank-jan", mesAno: "2027-01", descricao: "Acordo Nubank (7/25)", categoria: "Outros", valor: 124.31, vencimento: "2027-01-02", quemPaga: "VIC", pago: false, status: "PREVISTO", recorrente: true, parcelada: true, parcelaAtual: 7, totalParcelas: 25 },

  // ==========================================
  // FEVEREIRO / 2027
  // ==========================================
  { id: "c-fev-aluguel", mesAno: "2027-02", descricao: "Aluguel Residencial", categoria: "Aluguel", valor: 1329.00, vencimento: "2027-02-05", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-fev-carro", mesAno: "2027-02", descricao: "Parcela do Carro", categoria: "Carro", valor: 1750.00, vencimento: "2027-02-12", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-fev-agua", mesAno: "2027-02", descricao: "Água / Saneamento (Corsan)", categoria: "Água", valor: 120.00, vencimento: "2027-02-20", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-fev-internet", mesAno: "2027-02", descricao: "Internet Residencial (Vero)", categoria: "Internet", valor: 135.00, vencimento: "2027-02-15", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-fev-luz", mesAno: "2027-02", descricao: "Energia Elétrica (Luz)", categoria: "Luz", valor: 350.00, vencimento: "2027-02-20", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-fev-tel", mesAno: "2027-02", descricao: "Telefone Celular Vivo", categoria: "Telefone", valor: 64.00, vencimento: "2027-02-10", quemPaga: "VIC", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-acordo-nubank-fev", mesAno: "2027-02", descricao: "Acordo Nubank (8/25)", categoria: "Outros", valor: 124.31, vencimento: "2027-02-02", quemPaga: "VIC", pago: false, status: "PREVISTO", recorrente: true, parcelada: true, parcelaAtual: 8, totalParcelas: 25 },

  // ==========================================
  // MARÇO / 2027
  // ==========================================
  { id: "c-mar-aluguel", mesAno: "2027-03", descricao: "Aluguel Residencial", categoria: "Aluguel", valor: 1329.00, vencimento: "2027-03-05", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-mar-carro", mesAno: "2027-03", descricao: "Parcela do Carro", categoria: "Carro", valor: 1750.00, vencimento: "2027-03-12", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-mar-agua", mesAno: "2027-03", descricao: "Água / Saneamento (Corsan)", categoria: "Água", valor: 120.00, vencimento: "2027-03-20", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-mar-internet", mesAno: "2027-03", descricao: "Internet Residencial (Vero)", categoria: "Internet", valor: 135.00, vencimento: "2027-03-15", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-mar-luz", mesAno: "2027-03", descricao: "Energia Elétrica (Luz)", categoria: "Luz", valor: 350.00, vencimento: "2027-03-20", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-mar-tel", mesAno: "2027-03", descricao: "Telefone Celular Vivo", categoria: "Telefone", valor: 64.00, vencimento: "2027-03-10", quemPaga: "VIC", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-acordo-nubank-mar", mesAno: "2027-03", descricao: "Acordo Nubank (9/25)", categoria: "Outros", valor: 124.31, vencimento: "2027-03-02", quemPaga: "VIC", pago: false, status: "PREVISTO", recorrente: true, parcelada: true, parcelaAtual: 9, totalParcelas: 25 },

  // ==========================================
  // ABRIL / 2027
  // ==========================================
  { id: "c-abr-aluguel", mesAno: "2027-04", descricao: "Aluguel Residencial", categoria: "Aluguel", valor: 1329.00, vencimento: "2027-04-05", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-abr-carro", mesAno: "2027-04", descricao: "Parcela do Carro", categoria: "Carro", valor: 1750.00, vencimento: "2027-04-12", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-abr-agua", mesAno: "2027-04", descricao: "Água / Saneamento (Corsan)", categoria: "Água", valor: 120.00, vencimento: "2027-04-20", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-abr-internet", mesAno: "2027-04", descricao: "Internet Residencial (Vero)", categoria: "Internet", valor: 135.00, vencimento: "2027-04-15", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-abr-luz", mesAno: "2027-04", descricao: "Energia Elétrica (Luz)", categoria: "Luz", valor: 350.00, vencimento: "2027-04-20", quemPaga: "DIV", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-abr-tel", mesAno: "2027-04", descricao: "Telefone Celular Vivo", categoria: "Telefone", valor: 64.00, vencimento: "2027-04-10", quemPaga: "VIC", pago: false, status: "PREVISTO", recorrente: true },
  { id: "c-acordo-nubank-abr", mesAno: "2027-04", descricao: "Acordo Nubank (10/25)", categoria: "Outros", valor: 124.31, vencimento: "2027-04-02", quemPaga: "VIC", pago: false, status: "PREVISTO", recorrente: true, parcelada: true, parcelaAtual: 10, totalParcelas: 25 },
];

export const INITIAL_POUPANCA: MovimentacaoPoupanca[] = [
  // Lançamentos Confirmados (Saldo Confirmado R$ 10.328,00)
  { id: "p-conf-1", data: "2026-10-01", descricao: "Reserva de Emergência Intocável", tipo: "ENTRADA", valor: 5000.00, categoria: "Reserva Emergência", status: "CONFIRMADO" },
  { id: "p-conf-2", data: "2026-10-15", descricao: "Sobra Venda HB20 / Caixa Veículo", tipo: "ENTRADA", valor: 29700.00, categoria: "Metas / Projetos", status: "CONFIRMADO" },
  { id: "p-conf-3", data: "2026-10-15", descricao: "Seguro Ar", tipo: "ENTRADA", valor: 2294.00, categoria: "Metas / Projetos", status: "CONFIRMADO" },
  { id: "p-conf-4", data: "2026-10-20", descricao: "99 Setembro", tipo: "ENTRADA", valor: 318.00, categoria: "Renda Extra", status: "CONFIRMADO" },
  { id: "p-conf-7", data: "2026-11-02", descricao: "Cartão Letícia", tipo: "SAIDA", valor: 499.00, categoria: "Cartão de Crédito", status: "CONFIRMADO" },
  { id: "p-conf-5", data: "2026-11-03", descricao: "13º Salário 90% Antecipado", tipo: "ENTRADA", valor: 9000.00, categoria: "Salário / 13º", status: "CONFIRMADO" },
  { id: "p-conf-6", data: "2026-11-03", descricao: "Diárias Op. Verão (03/11)", tipo: "ENTRADA", valor: 6000.00, categoria: "Diárias Op. Verão", status: "CONFIRMADO" },
  { id: "p-conf-8", data: "2026-11-10", descricao: "Diárias Op. Verão (10/11)", tipo: "ENTRADA", valor: 6200.00, categoria: "Diárias Op. Verão", status: "CONFIRMADO" },
  { id: "p-conf-ar-sala", data: "2026-11-12", descricao: "Instalação Ar Sala", tipo: "SAIDA", valor: 750.00, categoria: "Metas / Projetos", status: "CONFIRMADO" },
  { id: "p-conf-ar-quarto", data: "2026-11-12", descricao: "Instalação Ar Quarto", tipo: "SAIDA", valor: 750.00, categoria: "Metas / Projetos", status: "CONFIRMADO" },
  { id: "p-conf-creta", data: "2026-11-13", descricao: "Entrada Creta", tipo: "SAIDA", valor: 45000.00, categoria: "Metas / Projetos", status: "CONFIRMADO" },
  { id: "p-conf-uber-diana", data: "2026-11-13", descricao: "Uber Diana", tipo: "SAIDA", valor: 200.00, categoria: "Outros", status: "CONFIRMADO" },
  { id: "p-conf-jantar", data: "2026-11-18", descricao: "Jantar Casamento", tipo: "SAIDA", valor: 985.00, categoria: "Outros", status: "CONFIRMADO" },

  // Previsões Futuras (A Realizar)
  { id: "p-prev-1", data: "2026-11-30", descricao: "Compensação Acordo Banrisul (Difa Nov)", tipo: "SAIDA", valor: 1562.01, categoria: "Compensação Banrisul (Difa)", status: "PREVISTO" },
  { id: "p-prev-2", data: "2026-12-01", descricao: "Previsão Diárias Op. Verão (Dez)", tipo: "ENTRADA", valor: 6262.00, categoria: "Diárias Op. Verão", status: "PREVISTO" },
  { id: "p-conf-enquadramento", data: "2026-11-30", descricao: "Enquadramento", tipo: "SAIDA", valor: 286.00, categoria: "Metas / Projetos", status: "CONFIRMADO" },
  { id: "p-prev-creta-parc", data: "2026-12-17", descricao: "Parcela Creta", tipo: "SAIDA", valor: 1730.00, categoria: "Metas / Projetos", status: "CONFIRMADO" },
  { id: "p-prev-creta-ipva", data: "2026-12-20", descricao: "IPVA Creta", tipo: "SAIDA", valor: 2500.00, categoria: "Metas / Projetos", status: "PREVISTO" },
  { id: "p-prev-3", data: "2026-12-30", descricao: "Compensação Acordo Banrisul (Difa Dez)", tipo: "SAIDA", valor: 1562.01, categoria: "Compensação Banrisul (Difa)", status: "PREVISTO" },
  { id: "p-prev-pai", data: "2026-12-30", descricao: "Acordo / Devolução Pai", tipo: "SAIDA", valor: 6309.00, categoria: "Outros", status: "PREVISTO" },
  { id: "p-prev-4", data: "2027-01-01", descricao: "Previsão Diárias Op. Verão (Jan)", tipo: "ENTRADA", valor: 6262.00, categoria: "Diárias Op. Verão", status: "PREVISTO" },
  { id: "p-prev-5", data: "2027-01-30", descricao: "Compensação Acordo Banrisul (Difa Jan)", tipo: "SAIDA", valor: 1562.01, categoria: "Compensação Banrisul (Difa)", status: "PREVISTO" },
  { id: "p-prev-6", data: "2027-02-01", descricao: "Previsão Diárias Op. Verão (Fev)", tipo: "ENTRADA", valor: 5656.00, categoria: "Diárias Op. Verão", status: "PREVISTO" },
  { id: "p-prev-7", data: "2027-02-28", descricao: "Compensação Acordo Banrisul (Difa Fev)", tipo: "SAIDA", valor: 1562.01, categoria: "Compensação Banrisul (Difa)", status: "PREVISTO" },
  { id: "p-prev-8", data: "2027-03-01", descricao: "Previsão Diárias Op. Verão (Mar)", tipo: "ENTRADA", valor: 6060.00, categoria: "Diárias Op. Verão", status: "PREVISTO" },
  { id: "p-prev-9", data: "2027-03-30", descricao: "Compensação Acordo Banrisul (Difa Mar)", tipo: "SAIDA", valor: 1562.01, categoria: "Compensação Banrisul (Difa)", status: "PREVISTO" },
  { id: "p-prev-10", data: "2027-04-01", descricao: "Previsão Diárias Op. Verão (Abr)", tipo: "ENTRADA", valor: 3030.00, categoria: "Diárias Op. Verão", status: "PREVISTO" },
  { id: "p-prev-11", data: "2027-04-30", descricao: "Compensação Acordo Banrisul (Difa Abr)", tipo: "SAIDA", valor: 1562.01, categoria: "Compensação Banrisul (Difa)", status: "PREVISTO" },
];

export const INITIAL_COMPRAS_CARTAO: CompraCartao[] = [
  // =========================================================================
  // FATURA C6 BANK - NOVEMBRO/2026 (Pagamento 01/11/2026 - Total R$ 2.890,81)
  // =========================================================================
  { id: "c6-1", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "27/02/2026", descricao: "OTICAS CAROL", parcelaInfo: "8/10", valor: 156.10, quemPaga: "LE" },
  { id: "c6-2", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "04/07/2026", descricao: "JC COMERCIO DE CALCADO", parcelaInfo: "4/4", valor: 57.47, quemPaga: "LE" },
  { id: "c6-3", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "14/07/2026", descricao: "PANVEL*DIGITAL", parcelaInfo: "4/4", valor: 35.47, quemPaga: "DIV" },
  { id: "c6-4", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "18/08/2026", descricao: "HAVAN TRAMANDAI", parcelaInfo: "3/4", valor: 52.23, quemPaga: "DIV" },
  { id: "c6-5", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "09/09/2026", descricao: "63261442PAULO", parcelaInfo: "2/4", valor: 344.50, quemPaga: "DIV" },
  { id: "c6-6", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "12/09/2026", descricao: "2ASICS - LOJA NOVO HAM", parcelaInfo: "2/5", valor: 102.77, quemPaga: "LE" },
  { id: "c6-7", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "13/09/2026", descricao: "SHOPEE*PAPER OFFICE M", parcelaInfo: "2/2", valor: 26.51, quemPaga: "DIV" },
  { id: "c6-8", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "01/10/2026", descricao: "SUPERMERCADO ASUN", parcelaInfo: undefined, valor: 160.31, quemPaga: "DIV" },
  { id: "c6-9", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "11/10/2026", descricao: "HDI SEGUROS SA", parcelaInfo: undefined, valor: 80.76, quemPaga: "DIV" },
  { id: "c6-10", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "06/12/2025", descricao: "GLOBO PREMIERE", parcelaInfo: "11/12", valor: 29.90, quemPaga: "DIV" },
  { id: "c6-11", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "06/12/2025", descricao: "GLOBO GLOBOPLAY", parcelaInfo: "11/12", valor: 29.90, quemPaga: "DIV" },
  { id: "c6-12", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "27/02/2026", descricao: "OTICAS CAROL", parcelaInfo: "8/10", valor: 72.90, quemPaga: "VIC" },
  { id: "c6-13", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "08/04/2026", descricao: "RS ADVENTURE LTDA", parcelaInfo: "7/10", valor: 119.80, quemPaga: "VIC" },
  { id: "c6-14", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "10/06/2026", descricao: "HEMO CORD", parcelaInfo: "5/10", valor: 207.00, quemPaga: "DIV" },
  { id: "c6-15", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "10/06/2026", descricao: "HEMO CORD", parcelaInfo: "5/10", valor: 63.00, quemPaga: "DIV" },
  { id: "c6-16", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "05/07/2026", descricao: "63173484WILLIAM", parcelaInfo: "4/5", valor: 278.20, quemPaga: "DIV" },
  { id: "c6-17", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "07/08/2026", descricao: "AJJ GONSALVES DEWES LT", parcelaInfo: "3/12", valor: 374.08, quemPaga: "DIV" },
  { id: "c6-18", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "11/08/2026", descricao: "IMAGGI REDEMAC", parcelaInfo: "3/5", valor: 79.76, quemPaga: "DIV" },
  { id: "c6-19", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "12/09/2026", descricao: "ME.LINDA-N.HAMB.RINCAO", parcelaInfo: "2/4", valor: 53.14, quemPaga: "DIV" },
  { id: "c6-20", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "12/09/2026", descricao: "ADIDAS NOVO HAMBURGO", parcelaInfo: "2/5", valor: 84.02, quemPaga: "VIC" },
  { id: "c6-21", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "13/09/2026", descricao: "MERCADO*MERCADOLIVRE", parcelaInfo: "2/10", valor: 105.01, quemPaga: "DIV" },
  { id: "c6-22", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "29/09/2026", descricao: "AMAZON PRIME CANAIS - Estorno", parcelaInfo: undefined, valor: -59.90, quemPaga: "DIV" },
  { id: "c6-23", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "29/09/2026", descricao: "AMAZON PRIME CANAIS", parcelaInfo: undefined, valor: 59.90, quemPaga: "DIV" },
  { id: "c6-24", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "29/09/2026", descricao: "IFD*VERIDIANA MARQUES", parcelaInfo: undefined, valor: 39.20, quemPaga: "DIV" },
  { id: "c6-25", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "04/10/2026", descricao: "AMAZON BR *AMAZON BR", parcelaInfo: undefined, valor: 89.99, quemPaga: "VIC" },
  { id: "c6-26", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "04/10/2026", descricao: "RAIA3331", parcelaInfo: undefined, valor: 23.99, quemPaga: "VIC" },
  { id: "c6-27", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "04/10/2026", descricao: "EBN *PLAYSTATION", parcelaInfo: "1/4", valor: 87.25, quemPaga: "VIC", isNova: true },
  { id: "c6-28", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "05/10/2026", descricao: "APPLE.COM/BILL", parcelaInfo: undefined, valor: 64.90, quemPaga: "DIV" },
  { id: "c6-29", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "05/10/2026", descricao: "IFD*IFOOD CLUB", parcelaInfo: undefined, valor: 7.95, quemPaga: "VIC" },
  { id: "c6-30", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "11/10/2026", descricao: "UBER *ONE MEMBERSHIP U", parcelaInfo: undefined, valor: 12.90, quemPaga: "DIV" },
  { id: "c6-31", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "22/10/2026", descricao: "GOOGLE YOUTUBEPREMIUM", parcelaInfo: undefined, valor: 16.90, quemPaga: "VIC" },
  { id: "c6-32", mesFatura: "2026-11", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "27/10/2026", descricao: "AMAZON PRIME CANAIS", parcelaInfo: undefined, valor: 34.90, quemPaga: "DIV" },

  // =========================================================================
  // FATURA SICREDI - NOVEMBRO/2026 (Pagamento 03/11/2026 - Total R$ 3.609,22)
  // =========================================================================
  { id: "sic-1", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Virtual Letícia", dataCompra: "23/07/2026", descricao: "Raia Drogasil Sa", parcelaInfo: "3/3", valor: 43.89, quemPaga: "DIV" },
  { id: "sic-2", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Virtual Letícia", dataCompra: "27/07/2026", descricao: "Mercadolivre Mercad", parcelaInfo: "3/4", valor: 233.26, quemPaga: "DIV" },
  { id: "sic-3", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Virtual Letícia", dataCompra: "27/07/2026", descricao: "Mercadolivre Mercad", parcelaInfo: "3/3", valor: 128.40, quemPaga: "DIV" },
  { id: "sic-4", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "05/08/2026", descricao: "House Parts Com De", parcelaInfo: "3/6", valor: 162.98, quemPaga: "DIV" },
  { id: "sic-5", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "14/08/2026", descricao: "Lojas Reggla", parcelaInfo: "3/3", valor: 45.32, quemPaga: "LE" },
  { id: "sic-6", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Virtual Letícia", dataCompra: "09/09/2026", descricao: "Mais Saude", parcelaInfo: "2/12", valor: 36.90, quemPaga: "DIV" },
  { id: "sic-7", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "17/09/2026", descricao: "Uber Cash", parcelaInfo: undefined, valor: 100.00, quemPaga: "DIV" },
  { id: "sic-8", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "19/09/2026", descricao: "Jaja Supermercado", parcelaInfo: undefined, valor: 29.92, quemPaga: "DIV" },
  { id: "sic-9", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "20/09/2026", descricao: "Depositodogordo", parcelaInfo: undefined, valor: 6.00, quemPaga: "VIC" },
  { id: "sic-10", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "21/09/2026", descricao: "Panvel Filil 869", parcelaInfo: undefined, valor: 41.80, quemPaga: "DIV" },
  { id: "sic-11", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Virtual Letícia", dataCompra: "22/09/2026", descricao: "Dl Uberrides", parcelaInfo: undefined, valor: 6.82, quemPaga: "DIV" },
  { id: "sic-12", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "23/09/2026", descricao: "Vitor Rosa", parcelaInfo: undefined, valor: 117.90, quemPaga: "DIV" },
  { id: "sic-13", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "24/09/2026", descricao: "Adilso Pereira Dos San", parcelaInfo: undefined, valor: 58.91, quemPaga: "DIV" },
  { id: "sic-14", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "24/09/2026", descricao: "Pameladasilveira", parcelaInfo: undefined, valor: 15.40, quemPaga: "DIV" },
  { id: "sic-15", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "24/09/2026", descricao: "Comercial Samy Ltda", parcelaInfo: undefined, valor: 55.34, quemPaga: "DIV" },
  { id: "sic-16", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "24/09/2026", descricao: "Hospital Mae De Deus", parcelaInfo: undefined, valor: 343.83, quemPaga: "VIC" },
  { id: "sic-17", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "25/09/2026", descricao: "Serdil", parcelaInfo: undefined, valor: 49.43, quemPaga: "VIC" },
  { id: "sic-18", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "26/09/2026", descricao: "Embaixador Rod Poa", parcelaInfo: undefined, valor: 111.95, quemPaga: "LE" },
  { id: "sic-19", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "26/09/2026", descricao: "Paradouro Grill", parcelaInfo: undefined, valor: 38.00, quemPaga: "DIV" },
  { id: "sic-20", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Virtual Letícia", dataCompra: "27/09/2026", descricao: "Jaqueline Peter Cas", parcelaInfo: "1/2", valor: 74.95, quemPaga: "POUP", isNova: true },
  { id: "sic-21", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "28/09/2026", descricao: "Supermecado Dalpiaz", parcelaInfo: undefined, valor: 32.64, quemPaga: "DIV" },
  { id: "sic-22", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "01/10/2026", descricao: "Comercial Samy Ltda", parcelaInfo: undefined, valor: 235.57, quemPaga: "DIV" },
  { id: "sic-23", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "02/10/2026", descricao: "Supermercado Asun", parcelaInfo: undefined, valor: 120.94, quemPaga: "DIV" },
  { id: "sic-24", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "04/10/2026", descricao: "Distribuidorade", parcelaInfo: undefined, valor: 89.15, quemPaga: "DIV" },
  { id: "sic-25", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "04/10/2026", descricao: "Farmacia Sao Joao", parcelaInfo: undefined, valor: 12.98, quemPaga: "LE" },
  { id: "sic-26", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "04/10/2026", descricao: "Rd Saude Online", parcelaInfo: undefined, valor: 67.34, quemPaga: "DIV" },
  { id: "sic-27", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "06/10/2026", descricao: "Dl Uberrides", parcelaInfo: undefined, valor: 9.04, quemPaga: "DIV" },
  { id: "sic-28", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "06/10/2026", descricao: "Uber Cash", parcelaInfo: undefined, valor: 200.00, quemPaga: "DIV" },
  { id: "sic-29", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "07/10/2026", descricao: "Carlos Eduardo Nunes S", parcelaInfo: undefined, valor: 9.90, quemPaga: "LE" },
  { id: "sic-30", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "07/10/2026", descricao: "Agropecuaria E Ferr", parcelaInfo: "1/2", valor: 79.89, quemPaga: "DIV" },
  { id: "sic-31", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "08/10/2026", descricao: "App Edprea", parcelaInfo: "1/3", valor: 29.98, quemPaga: "LE" },
  { id: "sic-32", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "10/10/2026", descricao: "X Do Nei", parcelaInfo: undefined, valor: 59.00, quemPaga: "DIV" },
  { id: "sic-33", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "11/10/2026", descricao: "Distribuidorade", parcelaInfo: undefined, valor: 32.79, quemPaga: "DIV" },
  { id: "sic-34", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "11/10/2026", descricao: "Log Participacoes E In", parcelaInfo: undefined, valor: 80.72, quemPaga: "DIV" },
  { id: "sic-35", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "11/10/2026", descricao: "Comercial Samy Ltda", parcelaInfo: undefined, valor: 114.14, quemPaga: "DIV" },
  { id: "sic-36", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "13/10/2026", descricao: "Uber One Membership U", parcelaInfo: undefined, valor: 3.99, quemPaga: "DIV" },
  { id: "sic-37", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "13/10/2026", descricao: "Shein Shein Com", parcelaInfo: undefined, valor: 76.11, quemPaga: "DIV" },
  { id: "sic-38", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "14/10/2026", descricao: "Supermercados Dalpiaz", parcelaInfo: undefined, valor: 22.93, quemPaga: "DIV" },
  { id: "sic-39", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "14/10/2026", descricao: "Mp Kingeski", parcelaInfo: undefined, valor: 12.90, quemPaga: "DIV" },
  { id: "sic-40", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "15/10/2026", descricao: "Mais Saude", parcelaInfo: undefined, valor: 79.90, quemPaga: "LE" },
  { id: "sic-41", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "15/10/2026", descricao: "Alex Sandro Da Silva", parcelaInfo: undefined, valor: 41.43, quemPaga: "DIV" },
  { id: "sic-42", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "15/10/2026", descricao: "Bistek Supermercados L", parcelaInfo: undefined, valor: 26.20, quemPaga: "DIV" },
  { id: "sic-43", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "15/10/2026", descricao: "Vitor Rosa", parcelaInfo: undefined, valor: 87.00, quemPaga: "DIV" },
  { id: "sic-44", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "15/10/2026", descricao: "Jaja Supermercado", parcelaInfo: undefined, valor: 22.96, quemPaga: "DIV" },
  { id: "sic-45", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "16/10/2026", descricao: "Comercial Samy Ltda", parcelaInfo: undefined, valor: 20.78, quemPaga: "DIV" },
  { id: "sic-46", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "17/10/2026", descricao: "Pameladasilveira", parcelaInfo: undefined, valor: 72.60, quemPaga: "DIV" },
  { id: "sic-47", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Letícia", dataCompra: "17/10/2026", descricao: "Rd Saude Online", parcelaInfo: "1/3", valor: 44.29, quemPaga: "LE" },
  { id: "sic-48", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "18/10/2026", descricao: "Log Participacoes E In", parcelaInfo: undefined, valor: 131.86, quemPaga: "DIV" },
  { id: "sic-49", mesFatura: "2026-11", banco: "Sicredi", titularCartao: "Cartão Físico Victor", dataCompra: "18/10/2026", descricao: "Distribuidorade", parcelaInfo: undefined, valor: 91.19, quemPaga: "DIV" },

  // =========================================================================
  // DEZEMBRO/2026 - PARCELAS E COMPRAS DEZEMBRO SICREDI & C6
  // =========================================================================
  { id: "sic-dez-1", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "18/11", descricao: "Zp Greiciel 60332", parcelaInfo: undefined, valor: 170, quemPaga: "DIV" },
  { id: "sic-dez-2", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "18/11", descricao: "Mais Sexy Lingerie E S", parcelaInfo: undefined, valor: 198.8, quemPaga: "LE" },
  { id: "sic-dez-3", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "18/11", descricao: "Vanessa Leal Camargo L", parcelaInfo: undefined, valor: 105.25, quemPaga: "LE" },
  { id: "sic-dez-4", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "18/11", descricao: "57 21 23 Pamela Santos", parcelaInfo: undefined, valor: 100, quemPaga: "LE" },
  { id: "sic-dez-5", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "17/11", descricao: "C Engel Klein Calca", parcelaInfo: "01/10", valor: 14.99, quemPaga: "LE" },
  { id: "sic-dez-6", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "17/11", descricao: "Carlos Gasparini Ne", parcelaInfo: "01/04", valor: 64.74, quemPaga: "LE" },
  { id: "sic-dez-7", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "17/11", descricao: "Do S Online Panvel Digital", parcelaInfo: undefined, valor: 42.8, quemPaga: "DIV" },
  { id: "sic-dez-8", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "17/11", descricao: "Zp Sara Lope68219", parcelaInfo: undefined, valor: 92.87, quemPaga: "DIV" },
  { id: "sic-dez-9", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "17/11", descricao: "Bijuterias Osorio 2 Lt", parcelaInfo: undefined, valor: 50, quemPaga: "LE" },
  { id: "sic-dez-10", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "16/11", descricao: "Renner 479 Loja Traman", parcelaInfo: undefined, valor: 59.9, quemPaga: "LE" },
  { id: "sic-dez-11", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "14/11", descricao: "Alex Sandro Da Silv", parcelaInfo: "01/03", valor: 100.31, quemPaga: "DIV" },
  { id: "sic-dez-12", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "14/11", descricao: "Jaja Supermercado", parcelaInfo: undefined, valor: 49.44, quemPaga: "DIV" },
  { id: "sic-dez-13", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "13/11", descricao: "Buffon 70", parcelaInfo: undefined, valor: 93.74, quemPaga: "VIC" },
  { id: "sic-dez-14", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "13/11", descricao: "Alegre Presencial Viasul", parcelaInfo: undefined, valor: 6.9, quemPaga: "DIV" },
  { id: "sic-dez-15", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "13/11", descricao: "Pameladasilveira", parcelaInfo: undefined, valor: 68.18, quemPaga: "DIV" },
  { id: "sic-dez-16", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "11/11", descricao: "Solarredeconstrui", parcelaInfo: "01/04", valor: 199.31, quemPaga: "POUP" },
  { id: "sic-dez-17", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "05/11", descricao: "Asun Comercio De Gene", parcelaInfo: undefined, valor: 14.67, quemPaga: "DIV" },
  { id: "sic-dez-18", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "03/11", descricao: "Adilso Pereira Dos San", parcelaInfo: undefined, valor: 45.03, quemPaga: "DIV" },
  { id: "sic-dez-19", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "02/11", descricao: "Jaja Supermercado", parcelaInfo: undefined, valor: 42.96, quemPaga: "DIV" },
  { id: "sic-dez-20", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "31/10", descricao: "Catia Agliardi Montice", parcelaInfo: undefined, valor: 25, quemPaga: "DIV" },
  { id: "sic-dez-21", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "30/10", descricao: "Supermercado Asun", parcelaInfo: undefined, valor: 108.78, quemPaga: "DIV" },
  { id: "sic-dez-22", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "26/10", descricao: "Supermecado Dalpiaz", parcelaInfo: undefined, valor: 46.37, quemPaga: "DIV" },
  { id: "sic-dez-23", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "26/10", descricao: "Panvel Filil 869", parcelaInfo: undefined, valor: 46.97, quemPaga: "DIV" },
  { id: "sic-dez-24", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "25/10", descricao: "Supermecado Dalpiaz", parcelaInfo: undefined, valor: 28.97, quemPaga: "DIV" },
  { id: "sic-dez-25", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "25/10", descricao: "Comercial Samy Ltda", parcelaInfo: undefined, valor: 49.83, quemPaga: "DIV" },
  { id: "sic-dez-26", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "25/10", descricao: "Comercial Samy Ltda", parcelaInfo: undefined, valor: 12.4, quemPaga: "DIV" },
  { id: "sic-dez-27", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "24/10", descricao: "Adilso Pereira Dos San", parcelaInfo: undefined, valor: 42.02, quemPaga: "DIV" },
  { id: "sic-dez-28", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "19/10", descricao: "Bpg Cacaushow", parcelaInfo: undefined, valor: 142.06, quemPaga: "DIV" },
  { id: "sic-dez-29", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "19/10", descricao: "A Lenha Hamburgueria L", parcelaInfo: undefined, valor: 94.93, quemPaga: "DIV" },
  { id: "sic-dez-30", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "17/10", descricao: "Rd Saude Online", parcelaInfo: "02/03", valor: 44.29, quemPaga: "DIV" },
  { id: "sic-dez-31", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "08/10", descricao: "App Edprea", parcelaInfo: "02/03", valor: 29.96, quemPaga: "LE" },
  { id: "sic-dez-32", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "07/10", descricao: "Agropecuaria E Ferr", parcelaInfo: "02/02", valor: 79.89, quemPaga: "DIV" },
  { id: "sic-dez-33", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "05/08", descricao: "House Parts Com De", parcelaInfo: "04/06", valor: 162.98, quemPaga: "DIV" },
  { id: "sic-dez-34", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "18/11", descricao: "Paulo Online Dl Uberrides", parcelaInfo: undefined, valor: 8.12, quemPaga: "DIV" },
  { id: "sic-dez-35", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "17/11", descricao: "Paulo Online Dl Uberrides", parcelaInfo: undefined, valor: 2.21, quemPaga: "DIV" },
  { id: "sic-dez-36", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "16/11", descricao: "Comercial Samy Ltda", parcelaInfo: undefined, valor: 19.52, quemPaga: "DIV" },
  { id: "sic-dez-37", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "13/11", descricao: "Paulo Online Uber One Membership U", parcelaInfo: undefined, valor: 3.99, quemPaga: "DIV" },
  { id: "sic-dez-38", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "13/11", descricao: "Comercial Samy Ltda", parcelaInfo: undefined, valor: 110.03, quemPaga: "DIV" },
  { id: "sic-dez-39", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "12/11", descricao: "Mundo De Oz Pizzas E E", parcelaInfo: undefined, valor: 6.5, quemPaga: "DIV" },
  { id: "sic-dez-40", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "11/11", descricao: "Paulo Online Uber One Membership U", parcelaInfo: undefined, valor: 12.9, quemPaga: "DIV" },
  { id: "sic-dez-41", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "09/11", descricao: "Paulo Online Dl Uberrides", parcelaInfo: undefined, valor: 7.05, quemPaga: "DIV" },
  { id: "sic-dez-42", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "09/11", descricao: "Paulo Online Uber Cash", parcelaInfo: undefined, valor: 100, quemPaga: "DIV" },
  { id: "sic-dez-43", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "09/11", descricao: "Paulo Online Dl Uberrides", parcelaInfo: undefined, valor: 9.04, quemPaga: "DIV" },
  { id: "sic-dez-44", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "08/11", descricao: "Cappta Marcio De Oliv", parcelaInfo: undefined, valor: 164.89, quemPaga: "DIV" },
  { id: "sic-dez-45", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "08/11", descricao: "Distribuidora De Alime", parcelaInfo: undefined, valor: 47.9, quemPaga: "VIC" },
  { id: "sic-dez-46", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "08/11", descricao: "Mundo De Oz Pizzas E E", parcelaInfo: undefined, valor: 24.99, quemPaga: "DIV" },
  { id: "sic-dez-47", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "07/11", descricao: "Sao Joao Farmacias", parcelaInfo: undefined, valor: 39.8, quemPaga: "LE" },
  { id: "sic-dez-48", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "07/11", descricao: "Paulo Online Dl Uberrides", parcelaInfo: undefined, valor: 3.39, quemPaga: "DIV" },
  { id: "sic-dez-49", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "06/11", descricao: "Supermercados Dalpiaz", parcelaInfo: undefined, valor: 72.53, quemPaga: "DIV" },
  { id: "sic-dez-50", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "01/11", descricao: "Mundo De Oz Pizzas E E", parcelaInfo: undefined, valor: 15.99, quemPaga: "DIV" },
  { id: "sic-dez-51", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "26/10", descricao: "Alegre Presencial Star 213 Poa Galeria", parcelaInfo: undefined, valor: 52.8, quemPaga: "DIV" },
  { id: "sic-dez-52", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "26/10", descricao: "Alegre Presencial Restaurante Rima Sabor", parcelaInfo: undefined, valor: 128, quemPaga: "DIV" },
  { id: "sic-dez-53", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "24/10", descricao: "Supermercados Dalpiaz", parcelaInfo: undefined, valor: 34.17, quemPaga: "DIV" },
  { id: "sic-dez-54", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "22/10", descricao: "Paulo Online Uber Cash", parcelaInfo: undefined, valor: 200, quemPaga: "DIV" },
  { id: "sic-dez-55", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "22/10", descricao: "Paulo Online Dl Uberrides", parcelaInfo: undefined, valor: 2.58, quemPaga: "DIV" },
  { id: "sic-dez-56", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "21/10", descricao: "Comercial Samy Ltda", parcelaInfo: undefined, valor: 31.25, quemPaga: "DIV" },
  { id: "sic-dez-57", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "14/11", descricao: "Zp Renata Ko43839", parcelaInfo: undefined, valor: 100, quemPaga: "DIV" },
  { id: "sic-dez-58", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "03/11", descricao: "Mercadolivre Novidadbr", parcelaInfo: undefined, valor: 69.9, quemPaga: "DIV" },
  { id: "sic-dez-59", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "27/09", descricao: "Jaqueline Peter Cas", parcelaInfo: "02/02", valor: 74.95, quemPaga: "POUP" },
  { id: "sic-dez-60", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "09/09", descricao: "Mais Saude", parcelaInfo: "03/12", valor: 36.9, quemPaga: "DIV" },
  { id: "sic-dez-61", mesFatura: "2026-12", banco: "Sicredi", titularCartao: "Sicredi Master", dataCompra: "27/07", descricao: "Mercadolivre Mercad", parcelaInfo: "04/04", valor: 233.26, quemPaga: "DIV" },

  { id: "c6-dez-1", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "27/02/2026", descricao: "OTICAS CAROL", parcelaInfo: "9/10", valor: 156.10, quemPaga: "LE" },
  { id: "c6-dez-2", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "18/08/2026", descricao: "HAVAN TRAMANDAI", parcelaInfo: "4/4", valor: 52.23, quemPaga: "DIV" },
  { id: "c6-dez-3", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "09/09/2026", descricao: "63261442PAULO", parcelaInfo: "3/4", valor: 344.50, quemPaga: "DIV" },
  { id: "c6-dez-4", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "12/09/2026", descricao: "2ASICS - LOJA NOVO HAM", parcelaInfo: "3/5", valor: 102.75, quemPaga: "LE" },
  { id: "c6-dez-5", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "11/11/2026", descricao: "HDI SEGUROS SA", parcelaInfo: undefined, valor: 80.76, quemPaga: "DIV" },
  { id: "c6-dez-6", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Letícia Roque", dataCompra: "24/11/2026", descricao: "SHOPEE *GAMAATACADOEVA", parcelaInfo: undefined, valor: 17.90, quemPaga: "DIV" },
  { id: "c6-dez-7", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "06/12/2025", descricao: "GLOBO PREMIERE", parcelaInfo: "12/12", valor: 29.90, quemPaga: "DIV" },
  { id: "c6-dez-8", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "06/12/2025", descricao: "GLOBO GLOBOPLAY", parcelaInfo: "12/12", valor: 29.90, quemPaga: "DIV" },
  { id: "c6-dez-9", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "27/02/2026", descricao: "OTICAS CAROL", parcelaInfo: "9/10", valor: 72.90, quemPaga: "VIC" },
  { id: "c6-dez-10", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "08/04/2026", descricao: "RS ADVENTURE LTDA", parcelaInfo: "8/10", valor: 119.80, quemPaga: "VIC" },
  { id: "c6-dez-11", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "10/06/2026", descricao: "HEMO CORD", parcelaInfo: "6/10", valor: 207.00, quemPaga: "DIV" },
  { id: "c6-dez-12", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "10/06/2026", descricao: "HEMO CORD", parcelaInfo: "6/10", valor: 63.00, quemPaga: "DIV" },
  { id: "c6-dez-13", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "05/07/2026", descricao: "63173484WILLIAM", parcelaInfo: "5/5", valor: 278.20, quemPaga: "DIV" },
  { id: "c6-dez-14", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "07/08/2026", descricao: "AJJ GONSALVES DEWES LT", parcelaInfo: "4/12", valor: 374.08, quemPaga: "DIV" },
  { id: "c6-dez-15", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "11/08/2026", descricao: "IMAGGI REDEMAC", parcelaInfo: "4/5", valor: 79.76, quemPaga: "DIV" },
  { id: "c6-dez-16", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "12/09/2026", descricao: "ME.LINDA-N.HAMB.RINCAO", parcelaInfo: "3/4", valor: 53.12, quemPaga: "DIV" },
  { id: "c6-dez-17", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "12/09/2026", descricao: "ADIDAS NOVO HAMBURGO", parcelaInfo: "3/5", valor: 83.99, quemPaga: "VIC" },
  { id: "c6-dez-18", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "13/09/2026", descricao: "MERCADO*MERCADOLIVRE", parcelaInfo: "3/10", valor: 105.01, quemPaga: "DIV" },
  { id: "c6-dez-19", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "04/10/2026", descricao: "EBN *PLAYSTATION", parcelaInfo: "2/4", valor: 87.25, quemPaga: "VIC" },
  { id: "c6-dez-20", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "05/11/2026", descricao: "APPLE.COM/BILL", parcelaInfo: undefined, valor: 64.90, quemPaga: "DIV" },
  { id: "c6-dez-21", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "05/11/2026", descricao: "IFD*IFOOD CLUB", parcelaInfo: undefined, valor: 8.95, quemPaga: "VIC" },
  { id: "c6-dez-22", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "07/11/2026", descricao: "63261442PAULO", parcelaInfo: "1/4", valor: 265.00, quemPaga: "DIV" },
  { id: "c6-dez-23", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "13/11/2026", descricao: "GIONANE NUNES", parcelaInfo: undefined, valor: 55.60, quemPaga: "VIC" },
  { id: "c6-dez-24", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "14/11/2026", descricao: "COUTINHO BARBEARIA", parcelaInfo: undefined, valor: 41.00, quemPaga: "VIC" },
  { id: "c6-dez-25", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "16/11/2026", descricao: "MERCADO*MERCADOLIVRE", parcelaInfo: "1/6", valor: 63.01, quemPaga: "VIC" },
  { id: "c6-dez-26", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "16/11/2026", descricao: "PAGSEG", parcelaInfo: "1/10", valor: 288.00, quemPaga: "POUP" },
  { id: "c6-dez-27", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "17/11/2026", descricao: "MAPFRE*PCL1DE1", parcelaInfo: undefined, valor: 269.41, quemPaga: "POUP" },
  { id: "c6-dez-28", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "19/11/2026", descricao: "GAMBATTO H1 VEICULOS", parcelaInfo: "1/6", valor: 247.38, quemPaga: "POUP" },
  { id: "c6-dez-29", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "22/11/2026", descricao: "POSTO SANDER", parcelaInfo: undefined, valor: 268.01, quemPaga: "POUP" },
  { id: "c6-dez-30", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "22/11/2026", descricao: "GOOGLE YOUTUBEPREMIUM", parcelaInfo: undefined, valor: 16.90, quemPaga: "DIV" },
  { id: "c6-dez-31", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "22/11/2026", descricao: "DECATHLON", parcelaInfo: undefined, valor: 59.96, quemPaga: "VIC" },
  { id: "c6-dez-32", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "22/11/2026", descricao: "ESTACIONAMENTO IGUATEM", parcelaInfo: undefined, valor: 27.00, quemPaga: "DIV" },
  { id: "c6-dez-33", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "24/11/2026", descricao: "BUFFON 70", parcelaInfo: undefined, valor: 153.21, quemPaga: "POUP" },
  { id: "c6-dez-34", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "24/11/2026", descricao: "BUFFON 70", parcelaInfo: undefined, valor: 101.42, quemPaga: "POUP" },
  { id: "c6-dez-35", mesFatura: "2026-12", banco: "C6 Bank", titularCartao: "Victor Roque", dataCompra: "25/11/2026", descricao: "FERRAGEME", parcelaInfo: undefined, valor: 85.50, quemPaga: "POUP" },
];
