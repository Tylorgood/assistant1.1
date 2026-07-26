import express from "express";
import { google } from "googleapis";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 3000;

const spreadsheetId = process.env.GOOGLE_SHEET_ID || "1t8ul3MeqNSi-0TEdfmSZR9tqBAexryUiKmaCZR211GQ";
const defaultTabs = [
  "WORK DARK",
  "LIFE LIGHT",
  "CURRENT STATE",
  "WAITING ON",
  "AI HANDOFFS",
  "BRIDGE CHECK INS",
];

function getServiceAccountCredentials() {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return JSON.parse(raw.replace(/\\n/g, "\n"));
  }
}

async function getSheetsClient() {
  const credentials = getServiceAccountCredentials();
  if (!credentials) {
    const error = new Error("Missing GOOGLE_SERVICE_ACCOUNT_JSON");
    error.status = 501;
    throw error;
  }

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  return google.sheets({ version: "v4", auth });
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    sheetConfigured: Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_JSON),
    spreadsheetId,
  });
});

app.get("/api/sheets", async (req, res) => {
  try {
    const sheets = await getSheetsClient();
    const tabs = String(req.query.tabs || "")
      .split(",")
      .map(tab => tab.trim())
      .filter(Boolean);
    const requestedTabs = tabs.length ? tabs : defaultTabs;

    const ranges = requestedTabs.map(tab => `'${tab.replaceAll("'", "''")}'!A1:H100`);
    const result = await sheets.spreadsheets.values.batchGet({
      spreadsheetId,
      ranges,
      valueRenderOption: "FORMATTED_VALUE",
    });

    const values = {};
    for (const range of result.data.valueRanges || []) {
      const match = /^'((?:[^']|'')+)'!/.exec(range.range || "");
      const tabName = match ? match[1].replaceAll("''", "'") : range.range;
      values[tabName] = range.values || [];
    }

    res.json({
      ok: true,
      spreadsheetId,
      fetchedAt: new Date().toISOString(),
      sheets: values,
    });
  } catch (error) {
    res.status(error.status || 500).json({
      ok: false,
      error: error.message || "Sheet sync failed",
    });
  }
});

app.use(express.static(path.join(__dirname, "dashboard"), { index: false }));

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "dashboard", "visual-ops.html"));
});

app.listen(port, () => {
  console.log(`Personal Ops Dashboard listening on ${port}`);
});
