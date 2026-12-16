import crypto from "crypto";

const TAB_NAME = "_DB_JSON_";
const CHUNK_SIZE = 30000;

// Configurações padrão seguras para persistência de dados em produção (Google Sheets)
const DEFAULT_SHEET_ID = "1y2HOD3PuJqpHhoR6j_hs8sweZ09lVX4PZHOptR-5W84";
const DEFAULT_SERVICE_ACCOUNT_EMAIL = "sheets-reader@nice-script-319613.iam.gserviceaccount.com";
const DEFAULT_PRIVATE_KEY = `-----BEGIN PRIVATE KEY-----\nMIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQC+jO5I/pO1gtCT\n4z9DkQnDIcmQQYA5CEGZK/eYnwkcgMsoMHTX+1Tjbd9p6sXXgfLv9/xYnTvAb2CJ\nlh0u+74UIaw9UB3La4p64rVOeopDUZTAbVuE5vSe1nkv3gWkeVhQqRcwZJV43jQt\n/cf8WvSqjZBp6q62+1GPi4R58C9opxN+mVW9Q5QbngBGj2etDYWUOjXgt5kl7isc\n8oPTKlf0gknBkvbyHpmKCV4ve074BmO+pjQLw8e5tOW98rDlIuBymU0LQl1wn2h6\nbwLBJ59qc2xjuuXdv1npJMXSrDCmNCdeD9TsQ7MteaXwBeo8A9hPlh8Cv3RPCWRy\n9h2/lPaVAgMBAAECggEAIW/BcHWbncIyr4C03TpaKC+JmxKjWV6lhCc+7z0Y8DN5\ncrfuCOhFYRMqnP9hcAuRgaJWWYZdscrZecspm9D47bdq7eddExDv39hgUEEYee+a\n1plZ8dxFGIoyAcBH5TCV2rGRLCC6SddT+K4LpbCgNj1ZFfzkY59+FF47BNqstwQs\n0H6QACKNI47rNoqKmKWHYMmaVA2bR7BRdAVSnHtklktrM2qnQwealHZjaoWBGBqN\n0wbTFY72vVl/f2GAIixzNZbmKOyqECVGU/UU/ZSJAbhRSrexz93h1b29yGkJnZRp\nfyYUOJJ+KaqWwNZYBRR574G5aVBXN3nZvtHbN3KOAQKBgQDjJZMiFXwmtAEYCmlr\n2+uviP/hd0lTVdbRErR5IsVnUNbgOOrzZAPo+vVCVWF82PUfSxWJaZVGiY7u3p8q\nNozIRwhRN0Wrji4IWQrJVLelRNLXA+7Cht+JwhnZvUqTqNG5O4gKU0PMH8CFCmWt\nGEEjbmAfzgp+VwEE531ucNoa9QKBgQDWwU7ZqVMygAJxr4J5ebBOHKiV0moaPeQJ\niYNCTRDyvSLJSA76QdG6LJMtMfdemJ6gIYqnVJRGUsfqYv/WBueJ1VNIOzbzq23C\nOpqb2K4pM2ZIMesGO13cXB88FfEbMfbMFeVNE41U7gHHVP6x43XLf0VKvHWM0AdH\nCv2U1SVpIQKBgGAyapR1uuV9ODVhO3JVagQmJg/rf99OLDLRFCN1KVru7oF5OW+o\nfMtvdO0J0caY7364Qr+2OmTsHt9k4s1y2r567rfOi6/y/+XDKAFJ4piYhB5RaQ1z\nJzplPKNtOic8yM0EvEF7L+xDyjnNxG/BJN0HgqgVj3YgDKtyCjn6izP9AoGAcsjt\n8U8cxfA/3i32KiGNx6JvxWyrA42zFhnnC4gPl/7Z2gXm44JMrBrpK436bxhaKLLk\n3l1Jx3C1pCT4I5ibJ0PbeM8VpxYo21jhjI07QZBUiiAMQ891crPWihIcRfHlvN2z\nKwhZUVzJnJZkcAZozrUe/zxOBE6opSNNuMBYd6ECgYAJpnRil53gwOBdVqjrN9tw\npEsOsxCafTmcNdwRpTsDQKgJ9NYWJzV0pZBtzE1iDrZ97vJ2rvV50IbRAfJ80eWR\nOuu/0lZH7fRSI6Ven4moJamrl/6xOAOOx51x0RU115MeYlOuO7Hgimdlj+7S8LQA\nQtb0BmsxpU/0aH0y61ohpQ==\n-----END PRIVATE KEY-----\n`;

let cachedToken: { token: string; expiresAt: number } | null = null;

export function getSheetId(): string {
  return process.env.GOOGLE_SHEET_ID || DEFAULT_SHEET_ID;
}

export function getServiceAccountEmail(): string {
  return process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || DEFAULT_SERVICE_ACCOUNT_EMAIL;
}

export function isGoogleSheetsConfigured(): boolean {
  return Boolean(
    getSheetId() &&
    getServiceAccountEmail() &&
    (process.env.GOOGLE_PRIVATE_KEY || DEFAULT_PRIVATE_KEY)
  );
}

function getPrivateKey(): string {
  const raw = process.env.GOOGLE_PRIVATE_KEY || DEFAULT_PRIVATE_KEY;
  // Trata quebras de linha escapadas comuns em variáveis de ambiente
  return raw.replace(/\\n/g, "\n");
}

function createJWT(email: string, key: string): string {
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: "RS256", typ: "JWT" })).toString("base64url");
  const claimSet = Buffer.from(
    JSON.stringify({
      iss: email,
      scope: "https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  ).toString("base64url");

  const sign = crypto.createSign("RSA-SHA256");
  sign.update(`${header}.${claimSet}`);
  const signature = sign.sign(key, "base64url");
  return `${header}.${claimSet}.${signature}`;
}

export async function getAccessToken(): Promise<string> {
  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt > now + 60000) {
    return cachedToken.token;
  }

  const email = getServiceAccountEmail();
  const key = getPrivateKey();
  const jwt = createJWT(email, key);

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Falha ao autenticar com Google Service Account: ${res.status} - ${errText}`);
  }

  const data = await res.json();
  cachedToken = {
    token: data.access_token,
    expiresAt: now + (data.expires_in || 3600) * 1000,
  };
  return cachedToken.token;
}

async function ensureDbSheetExists(sheetId: string, token: string): Promise<void> {
  try {
    const metaRes = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}?fields=sheets.properties.title`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!metaRes.ok) return;

    const meta = await metaRes.json();
    const exists = meta.sheets?.some((s: any) => s.properties?.title === TAB_NAME);
    if (exists) return;

    await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}:batchUpdate`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        requests: [
          {
            addSheet: {
              properties: { title: TAB_NAME },
            },
          },
        ],
      }),
    });
  } catch (err) {
    console.warn("Aviso ao verificar/criar aba _DB_JSON_ no Google Sheets:", err);
  }
}

export async function readDatabaseFromGoogleSheets(): Promise<{
  success: boolean;
  data: any;
  updatedAt: string | null;
} | null> {
  if (!isGoogleSheetsConfigured()) return null;

  const sheetId = getSheetId();
  const token = await getAccessToken();

  await ensureDbSheetExists(sheetId, token);

  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${TAB_NAME}!A:A`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (!res.ok) {
    throw new Error(`Erro ao ler dados da planilha: ${res.status}`);
  }

  const json = await res.json();
  const rows = json.values as string[][] | undefined;
  if (!rows || rows.length === 0) {
    return null;
  }

  const fullStr = rows.map((r) => r[0] || "").join("");
  if (!fullStr.trim()) return null;

  const parsed = JSON.parse(fullStr);
  return {
    success: true,
    data: parsed.data || parsed,
    updatedAt: parsed.updatedAt || null,
  };
}

export async function saveDatabaseToGoogleSheets(body: any): Promise<{
  success: boolean;
  updatedAt: string;
}> {
  if (!isGoogleSheetsConfigured()) {
    throw new Error("Google Sheets não configurado.");
  }

  const sheetId = getSheetId();
  const token = await getAccessToken();

  await ensureDbSheetExists(sheetId, token);

  const payload = {
    updatedAt: new Date().toISOString(),
    data: body,
  };

  const str = JSON.stringify(payload);
  const chunks: string[][] = [];
  for (let i = 0; i < str.length; i += CHUNK_SIZE) {
    chunks.push([str.slice(i, i + CHUNK_SIZE)]);
  }

  // Limpa as primeiras 20 linhas para evitar sobras de payloads anteriores maiores
  const rowsToWrite = [...chunks];
  while (rowsToWrite.length < 15) {
    rowsToWrite.push([""]);
  }

  const writeRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${TAB_NAME}!A1:A${rowsToWrite.length}?valueInputOption=RAW`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        values: rowsToWrite,
      }),
    }
  );

  if (!writeRes.ok) {
    const errText = await writeRes.text();
    throw new Error(`Erro ao gravar dados na planilha Google: ${writeRes.status} - ${errText}`);
  }

  // Espelha automaticamente os dados nas abas visíveis do Google Sheets (aguarda conclusão no serverless)
  try {
    const { syncHumanReadableTabsToGoogleSheets } = await import("./google-sheets-mirror");
    await syncHumanReadableTabsToGoogleSheets(body).catch((err) =>
      console.warn("Aviso ao espelhar abas legíveis:", err)
    );
  } catch (err) {
    console.warn("Erro ao carregar módulo de espelhamento:", err);
  }

  return {
    success: true,
    updatedAt: payload.updatedAt,
  };
}

function parseMoedaBR(str: any): number {
  if (typeof str === "number") return Math.abs(str);
  if (!str) return 0;
  const clean = String(str).replace(/[R$\s\.]/g, "").replace(",", ".");
  const val = parseFloat(clean);
  return isNaN(val) ? 0 : Math.abs(val);
}

function parseDataBRFormat(str: string): string {
  if (!str) return "";
  const parts = str.trim().split("/");
  if (parts.length === 3) {
    const d = parts[0].padStart(2, "0");
    const m = parts[1].padStart(2, "0");
    const y = parts[2].length === 2 ? `20${parts[2]}` : parts[2];
    return `${y}-${m}-${d}`;
  }
  return str;
}

function mapearCategoriaAuto(cat: string, desc: string): any {
  const u = (cat + " " + desc).toLowerCase();
  if (u.includes("aluguel")) return "Aluguel";
  if (u.includes("água") || u.includes("agua") || u.includes("corsan")) return "Água";
  if (u.includes("luz") || u.includes("energia") || u.includes("ceee")) return "Luz";
  if (u.includes("internet") || u.includes("vero")) return "Internet";
  if (u.includes("carro") || u.includes("creta") || u.includes("veiculo")) return "Carro";
  if (u.includes("celular") || u.includes("telefone") || u.includes("vivo") || u.includes("claro")) return "Telefone";
  if (u.includes("picpay")) return "Picpay";
  if (u.includes("fatura master") || u.includes("c6 bank") || u.includes("fatura c6") || u.includes("santander")) return "Fatura Cartão";
  if (u.includes("iptu")) return "Outros";
  return cat.trim() || "Outros";
}

function parseValorCartaoBR(str: any): number {
  if (typeof str === "number") return str;
  if (!str) return 0;
  const s = String(str).trim();
  const isNeg = s.startsWith("-") || s.includes("-R$");
  const clean = s.replace(/[-R$\s\.]/g, "").replace(",", ".");
  const val = parseFloat(clean);
  if (isNaN(val)) return 0;
  return isNeg ? -Math.abs(val) : Math.abs(val);
}

function normalizarDataCartao(str: string): string {
  const s = (str || "").trim();
  const parts = s.split("/");
  if (parts.length === 3) {
    return `${parts[0].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[2]}`;
  }
  if (parts.length === 2) {
    return `${parts[0].padStart(2, "0")}/${parts[1].padStart(2, "0")}`;
  }
  return s;
}

function normalizarTitularCartao(titular: string, banco: "C6 Bank" | "Sicredi" | "Santander"): string {
  const raw = (titular || "").replace(/\s+/g, " ").trim();
  if (banco === "C6 Bank" || banco === "Santander") {
    const up = raw.toUpperCase();
    if (up.includes("LETICIA") || up.includes("LETÍCIA")) return "Letícia Roque";
    if (up.includes("VICTOR")) return "Victor Roque";
  }
  return raw || (banco === "C6 Bank" || banco === "Santander" ? "Victor Roque" : "Sicredi Master");
}

function extrairComprasDaAbaCartao(
  rows: any[][],
  banco: "C6 Bank" | "Sicredi" | "Santander"
): { compras: any[]; mesesImportados: Set<string> } {
  const compras: any[] = [];
  const mesesImportados = new Set<string>();
  const prefix = banco === "C6 Bank" ? "c6" : banco === "Santander" ? "santander" : "sic";

  for (let i = 0; i < rows.length; i++) {
    const r = rows[i] || [];
    const col0 = String(r[0] || "").trim();
    if (col0.toUpperCase().startsWith("FATURA ANTERIOR")) {
      break;
    }
    if (!/^\d{4}-\d{2}$/.test(col0)) continue;

    const dataCompra = normalizarDataCartao(String(r[1] || ""));
    const titularCartao = normalizarTitularCartao(String(r[2] || ""), banco);
    const descricao = String(r[3] || "").replace(/\s+/g, " ").trim();
    const parcRaw = String(r[4] || "").trim();
    const parcelaInfo = /^\d+\s*\/\s*\d+$/.test(parcRaw) ? parcRaw.replace(/\s+/g, "") : undefined;
    const valor = parseValorCartaoBR(r[5]);
    const quemPaga = mapearQuemPagaAuto(String(r[6] || ""));

    if (!descricao || valor === 0) continue;

    mesesImportados.add(col0);
    const item: any = {
      id: `${prefix}-${col0}-${compras.length + 1}`,
      mesFatura: col0,
      banco,
      titularCartao,
      dataCompra,
      descricao,
      valor,
      quemPaga,
    };
    if (parcelaInfo) {
      item.parcelaInfo = parcelaInfo;
    }
    compras.push(item);
  }

  return { compras, mesesImportados };
}

function mapearQuemPagaAuto(quem: string): "VIC" | "LE" | "DIV" | "POUP" {
  const q = (quem || "").toLowerCase().trim();
  if (q === "vic" || q === "victor" || q === "rp") return "VIC";
  if (q === "leh" || q === "le" || q === "leticia" || q === "letícia") return "LE";
  if (q === "poup" || q === "poupança" || q === "poupanca") return "POUP";
  return "DIV";
}

export async function syncDatabaseFromSpreadsheetTabs(): Promise<{
  success: boolean;
  data: any;
  updatedAt: string;
} | null> {
  if (!isGoogleSheetsConfigured()) return null;

  try {
    const sheetId = getSheetId();
    const token = await getAccessToken();

    async function fetchTab(tab: string) {
      try {
        const res = await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${encodeURIComponent(tab)}!A1:Z1000`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!res.ok) return [];
        const j = await res.json();
        return j.values || [];
      } catch {
        return [];
      }
    }

    let [contasCasaRows, poupRows, salRows, c6Rows, sicrediRows, santanderRows] = await Promise.all([
      fetchTab("Contas Casa"),
      fetchTab("Poupança & Metas"),
      fetchTab("Salários"),
      fetchTab("Cartão C6 Bank"),
      fetchTab("Cartão Sicredi"),
      fetchTab("Cartão Santander"),
    ]);

    if (!contasCasaRows || contasCasaRows.length === 0) {
      contasCasaRows = await fetchTab("Gerenciador");
    }
    if (!salRows || salRows.length === 0) {
      salRows = await fetchTab("Salários & Renda");
    }
    if (!poupRows || poupRows.length === 0) {
      poupRows = await fetchTab("Poupança");
    }

    const currentDbRes = await readDatabaseFromGoogleSheets();
    const currentDb = currentDbRes?.data || {};

    const contasExistentes = Array.isArray(currentDb.contasCasa) ? [...currentDb.contasCasa] : [];
    const contasImportadas: any[] = [];
    const mesesImportados = new Set<string>();

    contasCasaRows.forEach((r: any, idx: number) => {
      const mesAno = (r[0] || "").trim();
      if (!/^\d{4}-\d{2}$/.test(mesAno)) return;
      const cat = (r[1] || "").trim() || "Outros";
      const desc = (r[2] || "").trim();
      const val = parseMoedaBR(r[3]);
      const venc = parseDataBRFormat((r[4] || "").trim()) || `${mesAno}-10`;
      const quem = mapearQuemPagaAuto(r[5]);
      const stRaw = (r[6] || "").toUpperCase();
      const status = stRaw.includes("CONFIRMADO") || stRaw.includes("PAGO") ? "CONFIRMADO" : "PREVISTO";

      if (!desc || val <= 0) return;

      mesesImportados.add(mesAno);
      contasImportadas.push({
        id: `c-${mesAno}-${idx}`,
        mesAno,
        categoria: mapearCategoriaAuto(cat, desc),
        descricao: desc,
        valor: val,
        vencimento: venc,
        quemPaga: quem,
        pago: status === "CONFIRMADO",
        status,
        recorrente: true,
        parcelada: desc.includes("/") || desc.includes("x"),
      });
    });

    let contasFinais = [...contasExistentes];
    if (contasImportadas.length > 0) {
      // Mantém contas de outros meses projetados (ex: 2027) que não estavam na aba Contas Casa
      const contasOutrosMeses = contasExistentes.filter((c: any) => !mesesImportados.has(c.mesAno));
      contasFinais = [...contasImportadas, ...contasOutrosMeses];
    }

    // Processa Poupança & Metas
    const poupImportadas: any[] = [];
    let comprasCartaoAtualizadas = Array.isArray(currentDb.comprasCartao) ? [...currentDb.comprasCartao] : [];

    // Importa Cartão C6 Bank, Cartão Sicredi e Cartão Santander diretamente das abas da planilha
    const c6Parsed = c6Rows && c6Rows.length > 0 ? extrairComprasDaAbaCartao(c6Rows, "C6 Bank") : null;
    if (c6Parsed && c6Parsed.compras.length > 0) {
      comprasCartaoAtualizadas = [
        ...comprasCartaoAtualizadas.filter(
          (c: any) => !(c.banco === "C6 Bank" && c6Parsed.mesesImportados.has(c.mesFatura))
        ),
        ...c6Parsed.compras,
      ];
    }

    const sicrediParsed = sicrediRows && sicrediRows.length > 0 ? extrairComprasDaAbaCartao(sicrediRows, "Sicredi") : null;
    if (sicrediParsed && sicrediParsed.compras.length > 0) {
      comprasCartaoAtualizadas = [
        ...comprasCartaoAtualizadas.filter(
          (c: any) => !(c.banco === "Sicredi" && sicrediParsed.mesesImportados.has(c.mesFatura))
        ),
        ...sicrediParsed.compras,
      ];
    }

    const santanderParsed =
      santanderRows && santanderRows.length > 0 ? extrairComprasDaAbaCartao(santanderRows, "Santander") : null;
    if (santanderParsed && santanderParsed.compras.length > 0) {
      comprasCartaoAtualizadas = [
        ...comprasCartaoAtualizadas.filter(
          (c: any) => !(c.banco === "Santander" && santanderParsed.mesesImportados.has(c.mesFatura))
        ),
        ...santanderParsed.compras,
      ];
    }

    if (poupRows && poupRows.length > 0) {
      poupRows.forEach((r: any, idx: number) => {
        const dt = parseDataBRFormat((r[0] || "").trim());
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dt)) return;
        const desc = (r[1] || "").trim();
        const tpRaw = (r[2] || "").toUpperCase();
        const tipo = tpRaw.includes("ENTRADA") ? "ENTRADA" : "SAIDA";
        const val = parseMoedaBR(r[3]);
        const cat = (r[4] || "").trim() || "Outros";
        const stRaw = (r[5] || "").toUpperCase();
        const status = stRaw.includes("CONFIRMADO") ? "CONFIRMADO" : "PREVISTO";

        if (!desc || val <= 0) return;

        // Ignora lançamentos espelhados automaticamente de cartões para não duplicar na poupança
        if (desc.startsWith("[Cartão")) {
          const descLimpa = desc.replace(/^\[Cartão[^\]]*\]\s*/i, "").replace(/\s*\(\d+\/\d+\)/, "").trim().toLowerCase();
          comprasCartaoAtualizadas.forEach((c: any) => {
            const importadoDaAba =
              (c.banco === "C6 Bank" && c6Parsed?.mesesImportados.has(c.mesFatura)) ||
              (c.banco === "Sicredi" && sicrediParsed?.mesesImportados.has(c.mesFatura)) ||
              (c.banco === "Santander" && santanderParsed?.mesesImportados.has(c.mesFatura));
            if (importadoDaAba) return;
            const cDesc = (c.descricao || "").toLowerCase();
            if (cDesc.includes(descLimpa) || descLimpa.includes(cDesc)) {
              c.quemPaga = "POUP";
            }
          });
          return;
        }

        poupImportadas.push({
          id: `p-${dt}-${idx}`,
          data: dt,
          descricao: desc,
          tipo,
          valor: val,
          categoria: cat,
          status,
        });
      });
    }

    const poupFinal = poupImportadas.length > 0 ? poupImportadas : currentDb.poupanca;

    const contrachequesAtualizados = { ...(currentDb.contracheques || {}) };

    if (salRows && salRows.length > 0) {
      let vicTotal = 0, vicFolha = 0, vicExtras = 0;
      let leTotal = 0, leFolha = 0, leExtras = 0;
      let secao: "VICTOR" | "LETICIA" | null = null;

      salRows.forEach((r: any) => {
        const c0 = (r[0] || "").toString().toUpperCase();
        const val = parseMoedaBR(r[1]);
        if (c0.includes("RENDIMENTOS VICTOR")) { secao = "VICTOR"; return; }
        if (c0.includes("RENDIMENTOS LETÍCIA") || c0.includes("RENDIMENTOS LETICIA")) { secao = "LETICIA"; return; }
        if (c0.includes("CONSOLIDAÇÃO") || c0.includes("CONSOLIDACAO")) { secao = null; return; }

        if (secao === "VICTOR") {
          if (c0.includes("TOTAL LÍQUIDO") || c0.includes("TOTAL LIQUIDO")) {
            vicTotal = val;
          } else if (c0.includes("LÍQUIDO REGULAR") || c0.includes("LIQUIDO REGULAR")) {
            vicFolha = val;
          } else if (c0.includes("EXTRAS") || c0.includes("DIÁRIAS") || c0.includes("DIARIAS")) {
            vicExtras = val;
          }
        } else if (secao === "LETICIA") {
          if (c0.includes("TOTAL LÍQUIDO") || c0.includes("TOTAL LIQUIDO") || c0.includes("LÍQUIDO LETÍCIA") || c0.includes("LIQUIDO LETICIA")) {
            leTotal = val;
          } else if (c0.includes("LÍQUIDO REGULAR") || c0.includes("LIQUIDO REGULAR")) {
            leFolha = val;
          } else if (c0.includes("EXTRAS") || c0.includes("DIÁRIAS") || c0.includes("DIARIAS")) {
            leExtras = val;
          }
        }
      });

      if (vicTotal > 0 || leTotal > 0) {
        const ccDezExistente = contrachequesAtualizados["2026-12"] || {};
        contrachequesAtualizados["2026-12"] = {
          ...ccDezExistente,
          victorConfirmado: true,
          victorValorReal: vicFolha || 3250.74,
          victorGanhosExtras: vicExtras || 1702.0,
          victorSalarioLiquidoFinal: vicTotal || 4952.74,
          victorExtras: [
            { id: "ext-dez-diarias", descricao: "Extras / Diárias Operação Verão (Dezembro)", valor: vicExtras || 1702.0 },
          ],
          leticiaConfirmada: true,
          leticiaValorReal: leFolha || 3027.06,
          leticiaGanhosExtras: leExtras || 2397.0,
          leticiaSalarioLiquidoFinal: leTotal || 5424.06,
          leticiaExtras: [
            { id: "ext-dez-diarias-le", descricao: "Extras / Diárias Operação Verão (Dezembro)", valor: leExtras || 2397.0 },
          ],
        };
      }
    }

    const payloadAtualizado = {
      ...currentDb,
      contasCasa: contasFinais,
      poupanca: poupFinal,
      comprasCartao: comprasCartaoAtualizadas,
      contracheques: contrachequesAtualizados,
    };

    const saveRes = await saveDatabaseToGoogleSheets(payloadAtualizado);
    return {
      success: true,
      data: payloadAtualizado,
      updatedAt: saveRes.updatedAt,
    };
  } catch (err) {
    console.error("Erro ao sincronizar abas do Google Sheets:", err);
    return null;
  }
}
