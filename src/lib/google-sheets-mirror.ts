import { getSheetId, getAccessToken, isGoogleSheetsConfigured } from "./google-sheets-db";

/**
 * Utilitário para formatar números para visualização e fórmulas de planilha
 */
function toNum(v: any): number {
  if (typeof v === "number") return v;
  if (!v) return 0;
  const n = parseFloat(String(v).replace(/[^\d.-]/g, ""));
  return isNaN(n) ? 0 : n;
}

/**
 * Sincroniza todas as telas do sistema para abas legíveis e interligadas por fórmulas no Google Sheets
 */
export async function syncHumanReadableTabsToGoogleSheets(dbData: any): Promise<boolean> {
  if (!isGoogleSheetsConfigured()) {
    console.warn("Google Sheets não configurado para espelhamento.");
    return false;
  }

  const token = await getAccessToken();
  const sheetId = getSheetId();

  const data = dbData?.data || dbData || {};
  const comprasCartao: any[] = Array.isArray(data.comprasCartao) ? data.comprasCartao : [];
  const contasCasa: any[] = Array.isArray(data.contasCasa) ? data.contasCasa : [];
  const poupanca: any[] = Array.isArray(data.poupanca) ? data.poupanca : [];

  // ---------------------------------------------------------------------------
  // 1. ABA: Cartão Sicredi
  // ---------------------------------------------------------------------------
  const sicrediDez = comprasCartao
    .filter((c) => c.banco === "Sicredi" && c.mesFatura === "2026-12")
    .sort((a, b) => (b.dataCompra || "").localeCompare(a.dataCompra || ""));

  const sicrediNov = comprasCartao
    .filter((c) => c.banco === "Sicredi" && c.mesFatura === "2026-11")
    .sort((a, b) => (b.dataCompra || "").localeCompare(a.dataCompra || ""));

  const sicDezCount = sicrediDez.length;
  const sicDezStartRow = 11;
  const sicDezEndRow = sicDezCount > 0 ? sicDezStartRow + sicDezCount - 1 : sicDezStartRow;

  const rowsSicredi: (string | number)[][] = [
    ["FATURAS CARTÃO SICREDI - CONTROLE & RATEIO", "", "", "", "", "", "", ""],
    ["Mês em Destaque:", "Dezembro/2026", "Link da Aplicação:", "https://basci-victor.vercel.app", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["RESUMO DEZEMBRO/2026", "VALOR (R$)", "DETALHES / RATEIO", "", "", "", "", ""],
    [
      "Total Fatura Sicredi Dezembro",
      sicDezCount > 0 ? `=SOMA(F${sicDezStartRow}:F${sicDezEndRow})` : 0,
      "Soma de todos os lançamentos do mês",
    ],
    [
      "Parte Victor (Direto + 50% Dividido)",
      sicDezCount > 0
        ? `=SOMASE(G${sicDezStartRow}:G${sicDezEndRow}; "VIC"; F${sicDezStartRow}:F${sicDezEndRow}) + SOMASE(G${sicDezStartRow}:G${sicDezEndRow}; "DIV"; F${sicDezStartRow}:F${sicDezEndRow})/2`
        : 0,
      "Responsabilidade direta de Victor",
    ],
    [
      "Parte Letícia (Direto + 50% Dividido)",
      sicDezCount > 0
        ? `=SOMASE(G${sicDezStartRow}:G${sicDezEndRow}; "LE"; F${sicDezStartRow}:F${sicDezEndRow}) + SOMASE(G${sicDezStartRow}:G${sicDezEndRow}; "DIV"; F${sicDezStartRow}:F${sicDezEndRow})/2`
        : 0,
      "Responsabilidade direta de Letícia",
    ],
    [
      "Pago com a Poupança (POUP)",
      sicDezCount > 0
        ? `=SOMASE(G${sicDezStartRow}:G${sicDezEndRow}; "POUP"; F${sicDezStartRow}:F${sicDezEndRow})`
        : 0,
      "Compensado na Poupança (Jaqueline Casamento, Solar, etc.)",
    ],
    ["", "", "", "", "", "", "", ""],
    [
      "Mês Fatura",
      "Data Compra",
      "Titular",
      "Descrição",
      "Parcela",
      "Valor (R$)",
      "Quem Paga",
      "Status",
    ],
  ];

  sicrediDez.forEach((c) => {
    rowsSicredi.push([
      c.mesFatura || "2026-12",
      c.dataCompra || "",
      c.titularCartao || "Sicredi Master",
      c.descricao || "",
      c.parcelaInfo || "-",
      toNum(c.valor),
      c.quemPaga || "DIV",
      "CONFIRMADO",
    ]);
  });

  if (sicrediNov.length > 0) {
    const novStartRow = rowsSicredi.length + 5;
    const novEndRow = novStartRow + sicrediNov.length - 1;

    rowsSicredi.push(["", "", "", "", "", "", "", ""]);
    rowsSicredi.push(["FATURA ANTERIOR - NOVEMBRO/2026", "", "", "", "", "", "", ""]);
    rowsSicredi.push([
      "Total Fatura Novembro",
      `=SOMA(F${novStartRow}:F${novEndRow})`,
      "Fatura fechada e quitada",
    ]);
    rowsSicredi.push(["", "", "", "", "", "", "", ""]);
    rowsSicredi.push([
      "Mês Fatura",
      "Data Compra",
      "Titular",
      "Descrição",
      "Parcela",
      "Valor (R$)",
      "Quem Paga",
      "Status",
    ]);

    sicrediNov.forEach((c) => {
      rowsSicredi.push([
        c.mesFatura || "2026-11",
        c.dataCompra || "",
        c.titularCartao || "Sicredi Master",
        c.descricao || "",
        c.parcelaInfo || "-",
        toNum(c.valor),
        c.quemPaga || "DIV",
        "PAGO",
      ]);
    });
  }

  // ---------------------------------------------------------------------------
  // 2. ABA: Cartão C6 Bank
  // ---------------------------------------------------------------------------
  const c6Dez = comprasCartao
    .filter((c) => c.banco === "C6 Bank" && c.mesFatura === "2026-12")
    .sort((a, b) => (b.dataCompra || "").localeCompare(a.dataCompra || ""));

  const c6Nov = comprasCartao
    .filter((c) => c.banco === "C6 Bank" && c.mesFatura === "2026-11")
    .sort((a, b) => (b.dataCompra || "").localeCompare(a.dataCompra || ""));

  const c6DezCount = c6Dez.length;
  const c6DezStartRow = 11;
  const c6DezEndRow = c6DezCount > 0 ? c6DezStartRow + c6DezCount - 1 : c6DezStartRow;

  const rowsC6: (string | number)[][] = [
    ["FATURAS CARTÃO C6 BANK - CONTROLE & RATEIO", "", "", "", "", "", "", ""],
    ["Mês em Destaque:", "Dezembro/2026", "Link da Aplicação:", "https://basci-victor.vercel.app", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["RESUMO DEZEMBRO/2026", "VALOR (R$)", "DETALHES / RATEIO", "", "", "", "", ""],
    [
      "Total Fatura C6 Bank Dezembro",
      c6DezCount > 0 ? `=SOMA(F${c6DezStartRow}:F${c6DezEndRow})` : 0,
      "Soma de todos os lançamentos do mês",
    ],
    [
      "Parte Victor (Direto + 50% Dividido)",
      c6DezCount > 0
        ? `=SOMASE(G${c6DezStartRow}:G${c6DezEndRow}; "VIC"; F${c6DezStartRow}:F${c6DezEndRow}) + SOMASE(G${c6DezStartRow}:G${c6DezEndRow}; "DIV"; F${c6DezStartRow}:F${c6DezEndRow})/2`
        : 0,
      "Responsabilidade direta de Victor",
    ],
    [
      "Parte Letícia (Direto + 50% Dividido)",
      c6DezCount > 0
        ? `=SOMASE(G${c6DezStartRow}:G${c6DezEndRow}; "LE"; F${c6DezStartRow}:F${c6DezEndRow}) + SOMASE(G${c6DezStartRow}:G${c6DezEndRow}; "DIV"; F${c6DezStartRow}:F${c6DezEndRow})/2`
        : 0,
      "Responsabilidade direta de Letícia",
    ],
    [
      "Pago com a Poupança (POUP)",
      c6DezCount > 0
        ? `=SOMASE(G${c6DezStartRow}:G${c6DezEndRow}; "POUP"; F${c6DezStartRow}:F${c6DezEndRow})`
        : 0,
      "Compensado na Poupança",
    ],
    ["", "", "", "", "", "", "", ""],
    [
      "Mês Fatura",
      "Data Compra",
      "Titular",
      "Descrição",
      "Parcela",
      "Valor (R$)",
      "Quem Paga",
      "Status",
    ],
  ];

  c6Dez.forEach((c) => {
    rowsC6.push([
      c.mesFatura || "2026-12",
      c.dataCompra || "",
      c.titularCartao || "C6 Bank",
      c.descricao || "",
      c.parcelaInfo || "-",
      toNum(c.valor),
      c.quemPaga || "DIV",
      "CONFIRMADO",
    ]);
  });

  if (c6Nov.length > 0) {
    const c6NovStartRow = rowsC6.length + 5;
    const c6NovEndRow = c6NovStartRow + c6Nov.length - 1;

    rowsC6.push(["", "", "", "", "", "", "", ""]);
    rowsC6.push(["FATURA ANTERIOR - NOVEMBRO/2026", "", "", "", "", "", "", ""]);
    rowsC6.push([
      "Total Fatura Novembro",
      `=SOMA(F${c6NovStartRow}:F${c6NovEndRow})`,
      "Fatura fechada e quitada",
    ]);
    rowsC6.push(["", "", "", "", "", "", "", ""]);
    rowsC6.push([
      "Mês Fatura",
      "Data Compra",
      "Titular",
      "Descrição",
      "Parcela",
      "Valor (R$)",
      "Quem Paga",
      "Status",
    ]);

    c6Nov.forEach((c) => {
      rowsC6.push([
        c.mesFatura || "2026-11",
        c.dataCompra || "",
        c.titularCartao || "C6 Bank",
        c.descricao || "",
        c.parcelaInfo || "-",
        toNum(c.valor),
        c.quemPaga || "DIV",
        "PAGO",
      ]);
    });
  }

  // ---------------------------------------------------------------------------
  // 3. ABA: Contas Casa
  // ---------------------------------------------------------------------------
  const contasDez = contasCasa
    .filter((c) => c.mesAno === "2026-12" && c.categoria !== "Fatura Cartão")
    .sort((a, b) => (a.vencimento || "").localeCompare(b.vencimento || ""));

  const contasNov = contasCasa
    .filter((c) => c.mesAno === "2026-11" && c.categoria !== "Fatura Cartão")
    .sort((a, b) => (a.vencimento || "").localeCompare(b.vencimento || ""));

  const contasDezCount = contasDez.length;
  const contasDezStartRow = 11;
  const contasDezEndRow = contasDezCount > 0 ? contasDezStartRow + contasDezCount - 1 : contasDezStartRow;

  const rowsContas: (string | number)[][] = [
    ["CONTAS DA CASA - FIXAS & VARIÁVEIS", "", "", "", "", "", "", ""],
    ["Mês em Destaque:", "Dezembro/2026", "Link da Aplicação:", "https://basci-victor.vercel.app", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["RESUMO DAS CONTAS - DEZEMBRO/2026", "VALOR (R$)", "DETALHES / RATEIO", "", "", "", "", ""],
    [
      "Total Contas Casa Dezembro",
      contasDezCount > 0 ? `=SOMA(D${contasDezStartRow}:D${contasDezEndRow})` : 0,
      "Soma de todas as contas fixas/variáveis do mês",
    ],
    [
      "Parte Victor (Direto + 50% Dividido)",
      contasDezCount > 0
        ? `=SOMASE(F${contasDezStartRow}:F${contasDezEndRow}; "VIC"; D${contasDezStartRow}:D${contasDezEndRow}) + SOMASE(F${contasDezStartRow}:F${contasDezEndRow}; "DIV"; D${contasDezStartRow}:D${contasDezEndRow})/2`
        : 0,
      "Contas de responsabilidade de Victor",
    ],
    [
      "Parte Letícia (Direto + 50% Dividido)",
      contasDezCount > 0
        ? `=SOMASE(F${contasDezStartRow}:F${contasDezEndRow}; "LE"; D${contasDezStartRow}:D${contasDezEndRow}) + SOMASE(F${contasDezStartRow}:F${contasDezEndRow}; "DIV"; D${contasDezStartRow}:D${contasDezEndRow})/2`
        : 0,
      "Contas de responsabilidade de Letícia",
    ],
    [
      "Total Pago / Confirmado",
      contasDezCount > 0
        ? `=SOMASE(G${contasDezStartRow}:G${contasDezEndRow}; "CONFIRMADO"; D${contasDezStartRow}:D${contasDezEndRow}) + SOMASE(G${contasDezStartRow}:G${contasDezEndRow}; "PAGO"; D${contasDezStartRow}:D${contasDezEndRow})`
        : 0,
      "Contas já quitadas no mês",
    ],
    [
      "Total Pendente / Previsto",
      contasDezCount > 0
        ? `=SOMASE(G${contasDezStartRow}:G${contasDezEndRow}; "PREVISTO"; D${contasDezStartRow}:D${contasDezEndRow}) + SOMASE(G${contasDezStartRow}:G${contasDezEndRow}; "PENDENTE"; D${contasDezStartRow}:D${contasDezEndRow})`
        : 0,
      "Contas a vencer",
    ],
    ["", "", "", "", "", "", "", ""],
    ["Mês/Ano", "Categoria", "Descrição", "Valor (R$)", "Vencimento", "Quem Paga", "Status", ""],
  ];

  contasDez.forEach((c) => {
    rowsContas.push([
      c.mesAno || "2026-12",
      c.categoria || "Outros",
      c.descricao || "",
      toNum(c.valor),
      c.vencimento ? c.vencimento.split("-").reverse().join("/") : "",
      c.quemPaga || "DIV",
      c.status || (c.pago ? "CONFIRMADO" : "PREVISTO"),
      "",
    ]);
  });

  if (contasNov.length > 0) {
    const contasNovStartRow = rowsContas.length + 5;
    const contasNovEndRow = contasNovStartRow + contasNov.length - 1;

    rowsContas.push(["", "", "", "", "", "", "", ""]);
    rowsContas.push(["CONTAS ANTERIORES - NOVEMBRO/2026", "", "", "", "", "", "", ""]);
    rowsContas.push([
      "Total Contas Novembro",
      `=SOMA(D${contasNovStartRow}:D${contasNovEndRow})`,
      "Contas quitadas no mês anterior",
    ]);
    rowsContas.push(["", "", "", "", "", "", "", ""]);
    rowsContas.push(["Mês/Ano", "Categoria", "Descrição", "Valor (R$)", "Vencimento", "Quem Paga", "Status", ""]);

    contasNov.forEach((c) => {
      rowsContas.push([
        c.mesAno || "2026-11",
        c.categoria || "Outros",
        c.descricao || "",
        toNum(c.valor),
        c.vencimento ? c.vencimento.split("-").reverse().join("/") : "",
        c.quemPaga || "DIV",
        c.status || "CONFIRMADO",
        "",
      ]);
    });
  }

  // ---------------------------------------------------------------------------
  // 4. ABA: Salários
  // ---------------------------------------------------------------------------
  const ccDez = data.contracheques?.["2026-12"] || {};
  const vicExt = ccDez.victorGanhosExtras || 1702.0;
  const leExt = ccDez.leticiaGanhosExtras || 2397.0;

  const rowsSalarios: (string | number)[][] = [
    ["CONTRACHEQUES & RENDIMENTOS LÍQUIDOS - VICTOR & LETÍCIA", "", "", ""],
    ["Mês em Destaque:", "Dezembro/2026", "Link da Aplicação:", "https://basci-victor.vercel.app"],
    ["", "", "", ""],
    ["RENDIMENTOS VICTOR (BOMBEIROS)", "VALOR (R$)", "DETALHES / BASE", ""],
    ["Subsídio / Salário Bruto", 6429.95, "Contracheque oficial Nov/Dez", ""],
    ["Descontos Obrigatórios (Previdência RS / IPE / IRRF)", -1477.21, "Descontos compulsórios em folha", ""],
    ["Outros Descontos em Folha", -1702.0, "Empréstimos consignados ou outros", ""],
    ["LÍQUIDO REGULAR VICTOR", "=SOMA(B5:B7)", "Salário líquido creditado em conta", ""],
    ["Extras / Diárias Operação Verão (Dezembro)", vicExt, "Previsão Diárias Op. Verão Dezembro", ""],
    ["TOTAL LÍQUIDO VICTOR (COM EXTRAS)", "=B8+B9", "Total de renda disponível de Victor", ""],
    ["", "", "", ""],
    ["RENDIMENTOS LETÍCIA (BRIGADA MILITAR)", "VALOR (R$)", "DETALHES / BASE", ""],
    ["Subsídio / Salário Bruto", 6429.95, "Contracheque oficial Nov/Dez", ""],
    ["Descontos Obrigatórios (Previdência RS / IPE / IRRF)", -2257.0, "Descontos compulsórios em folha", ""],
    ["Outros Descontos em Folha", -1145.89, "Empréstimos consignados ou outros", ""],
    ["Extras / Diárias Operação Verão (Dezembro)", leExt, "Previsão Diárias Op. Verão Dezembro", ""],
    ["LÍQUIDO LETÍCIA", "=SOMA(B13:B16)", "Salário líquido creditado em conta", ""],
    ["", "", "", ""],
    ["CONSOLIDAÇÃO DA RENDA FAMILIAR", "VALOR (R$)", "PROPORÇÃO (%)", ""],
    ["Renda Líquida Victor", "=B10", "=B20/B22", ""],
    ["Renda Líquida Letícia", "=B17", "=B21/B22", ""],
    ["RENDA TOTAL LÍQUIDA DO CASAL", "=B20+B21", "100%", ""],
  ];

  // ---------------------------------------------------------------------------
  // 5. ABA: Poupança & Metas
  // ---------------------------------------------------------------------------
  // Inclui movimentações diretas da poupança + compras de cartão marcadas como POUP
  const comprasPoupancaAuto = comprasCartao
    .filter((c) => c.quemPaga === "POUP")
    .map((c) => ({
      id: `poup-cartao-${c.id}`,
      data: c.mesFatura ? `${c.mesFatura}-05` : "2026-12-05",
      descricao: `[Cartão ${c.banco}] ${c.descricao}${c.parcelaInfo ? ` (${c.parcelaInfo})` : ""}`,
      tipo: "SAIDA",
      valor: toNum(c.valor),
      categoria: "Cartão / Casamento",
      status: "CONFIRMADO",
      origem: `Fatura ${c.banco} ${c.mesFatura || "2026-12"}`,
    }));

  const movsPoupancaGeral = [
    ...poupanca.map((p) => ({ ...p, origem: "Lançamento Poupança" })),
    ...comprasPoupancaAuto,
  ].sort((a, b) => (b.data || "").localeCompare(a.data || ""));

  const poupStartRow = 16;
  const poupEndRow = movsPoupancaGeral.length > 0 ? poupStartRow + movsPoupancaGeral.length - 1 : poupStartRow;

  const rowsPoupanca: (string | number)[][] = [
    ["POUPANÇA, RESERVA DE EMERGÊNCIA & METAS", "", "", "", "", "", ""],
    ["Data de Atualização:", "=HOJE()", "Link da Aplicação:", "https://basci-victor.vercel.app", "", "", ""],
    ["", "", "", "", "", "", ""],
    ["STATUS DA RESERVA DE EMERGÊNCIA (INTOCÁVEL)", "VALOR (R$)", "DETALHES", "", "", "", ""],
    ["Meta da Reserva Intocável", 5000.0, "Fundo mínimo de segurança familiar", "", "", "", ""],
    ["Saldo Alocado na Reserva", 5000.0, "100% atingido e preservado", "", "", "", ""],
    ["Progresso da Reserva", "=B6/B5", "Meta atingida", "", "", "", ""],
    ["", "", "", "", "", "", ""],
    ["SALDO TOTAL & SALDO LIVRE (PROJETOS / CASAMENTO)", "VALOR (R$)", "DETALHES", "", "", "", ""],
    [
      "Total Entradas Acumuladas",
      movsPoupancaGeral.length > 0 ? `=SOMASE(C${poupStartRow}:C${poupEndRow}; "ENTRADA"; D${poupStartRow}:D${poupEndRow})` : 0,
      "Soma de todas as entradas na conta poupança",
    ],
    [
      "Total Saídas Acumuladas (inclui parcelas POUP)",
      movsPoupancaGeral.length > 0 ? `=SOMASE(C${poupStartRow}:C${poupEndRow}; "SAIDA"; D${poupStartRow}:D${poupEndRow})` : 0,
      "Soma de saídas e compras de cartão com Poupança",
    ],
    ["Saldo Atual em Conta Poupança", "=B10-B11", "Saldo real na conta poupança"],
    ["Saldo Disponível Livre (descontando Reserva)", "=B12-B6", "Disponível para projetos / casamento / metas"],
    ["", "", "", "", "", "", ""],
    ["Data", "Descrição", "Tipo", "Valor (R$)", "Categoria", "Status", "Origem"],
  ];

  movsPoupancaGeral.forEach((p) => {
    rowsPoupanca.push([
      p.data ? p.data.split("-").reverse().join("/") : "",
      p.descricao || "",
      p.tipo || "SAIDA",
      toNum(p.valor),
      p.categoria || "Outros",
      p.status || "CONFIRMADO",
      p.origem || "Manual",
    ]);
  });

  // ---------------------------------------------------------------------------
  // 6. ABA: Dashboard Geral
  // ---------------------------------------------------------------------------
  const rowsDashboard: (string | number)[][] = [
    ["PAINEL GERAL FINANCEIRO - VICTOR & LETÍCIA", "", "", ""],
    ["Mês Selecionado:", "Dezembro/2026", "Link da Aplicação:", "https://basci-victor.vercel.app"],
    ["", "", "", ""],
    ["1. RESUMO GERAL DO MÊS (DEZEMBRO/2026)", "VALOR (R$)", "FONTE / VÍNCULO COM AS ABAS", ""],
    ["(+) Renda Líquida Victor (Salário + Diárias)", "='Salários'!B10", "Aba 'Salários'", ""],
    ["(+) Renda Líquida Letícia", "='Salários'!B17", "Aba 'Salários'", ""],
    ["(=) TOTAL RECEITAS DO CASAL", "=B5+B6", "Soma das rendas líquidas do casal", ""],
    ["", "", "", ""],
    ["(-) Total Contas da Casa (Dezembro)", "='Contas Casa'!B5", "Aba 'Contas Casa'", ""],
    ["(-) Fatura Cartão Sicredi (Dezembro)", "='Cartão Sicredi'!B5", "Aba 'Cartão Sicredi'", ""],
    ["(-) Fatura Cartão C6 Bank (Dezembro)", "='Cartão C6 Bank'!B5", "Aba 'Cartão C6 Bank'", ""],
    [
      "(-) Parcelas de Cartão Pagas pela Poupança",
      "='Cartão Sicredi'!B8 + 'Cartão C6 Bank'!B8",
      "Compensadas na Poupança (não saem do salário)",
      "",
    ],
    ["(=) TOTAL DESPESAS COMPROMETIDAS (RENDA)", "=B9+B10+B11-B12", "Despesas pagas com o salário do mês", ""],
    ["(=) SOBRA / SALDO LIVRE DO MÊS", "=B7-B13", "Economia mensal da família", ""],
    ["", "", "", ""],
    ["2. RATEIO INDIVIDUAL DAS DESPESAS", "VICTOR", "LETÍCIA", "POUPANÇA"],
    ["Contas da Casa", "='Contas Casa'!B6", "='Contas Casa'!B7", 0],
    ["Fatura Cartão Sicredi", "='Cartão Sicredi'!B6", "='Cartão Sicredi'!B7", "='Cartão Sicredi'!B8"],
    ["Fatura Cartão C6 Bank", "='Cartão C6 Bank'!B6", "='Cartão C6 Bank'!B7", "='Cartão C6 Bank'!B8"],
    ["TOTAL GASTOS INDIVIDUAIS", "=B17+B18+B19", "=C17+C18+C19", "=D17+D18+D19"],
    ["Renda Líquida de Cada Um", "=B5", "=B6", "-"],
    ["Sobra Individual no Mês", "=B21-B20", "=C21-C20", "-"],
    ["", "", "", ""],
    ["3. RESERVA & POUPANÇA", "VALOR (R$)", "DETALHES", ""],
    ["Reserva de Emergência Intocável", "='Poupança & Metas'!B6", "Meta de R$ 5.000 atingida", ""],
    ["Saldo Total Poupança", "='Poupança & Metas'!B12", "Saldo acumulado na conta", ""],
    ["Saldo Livre Poupança (Projetos / Casamento)", "='Poupança & Metas'!B13", "Disponível para novos projetos", ""],
  ];

  // ---------------------------------------------------------------------------
  // Envia todas as abas em uma chamada batchUpdate consolidada
  // ---------------------------------------------------------------------------
  const valueData = [
    {
      range: "'Cartão Sicredi'!A1:H" + Math.max(rowsSicredi.length, 150),
      values: rowsSicredi,
    },
    {
      range: "'Cartão C6 Bank'!A1:H" + Math.max(rowsC6.length, 100),
      values: rowsC6,
    },
    {
      range: "'Contas Casa'!A1:H" + Math.max(rowsContas.length, 60),
      values: rowsContas,
    },
    {
      range: "'Salários'!A1:D" + Math.max(rowsSalarios.length, 25),
      values: rowsSalarios,
    },
    {
      range: "'Poupança & Metas'!A1:G" + Math.max(rowsPoupanca.length, 60),
      values: rowsPoupanca,
    },
    {
      range: "'Dashboard Geral'!A1:D" + Math.max(rowsDashboard.length, 30),
      values: rowsDashboard,
    },
  ];

  try {
    const res = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values:batchUpdate`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          valueInputOption: "USER_ENTERED",
          data: valueData,
        }),
      }
    );

    if (!res.ok) {
      const errText = await res.text();
      console.error(`Erro ao sincronizar abas do Google Sheets: ${res.status} - ${errText}`);
      return false;
    }

    console.log("Abas legíveis sincronizadas com sucesso no Google Sheets!");
    return true;
  } catch (err) {
    console.error("Exceção ao sincronizar abas no Google Sheets:", err);
    return false;
  }
}
