import express from "express";
import pg from "pg";

const app = express();
app.use(express.json({ limit: "2mb" }));

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes("localhost") ? false : { rejectUnauthorized: false },
});

const API_KEY = process.env.RENDER_API_KEY || "examglow-render-2026";

async function ensureTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS paid_users (
      account_key TEXT PRIMARY KEY,
      email TEXT,
      sub TEXT,
      name TEXT,
      picture TEXT,
      auth_method TEXT,
      plan TEXT NOT NULL DEFAULT 'free',
      renewal_due BIGINT,
      auto_renew BOOLEAN DEFAULT TRUE,
      order_id TEXT,
      user_data TEXT,
      updated_at BIGINT NOT NULL
    );
  `);
  await pool.query(`ALTER TABLE paid_users ADD COLUMN IF NOT EXISTS user_data TEXT;`);
}

function authMiddleware(req, res, next) {
  const key = req.headers["x-api-key"] || req.query.apiKey;
  if (API_KEY && key !== API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

function parseUserData(raw) {
  if (!raw) return undefined;
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

app.get("/health", (_req, res) => res.json({ ok: true }));

app.get("/accounts", authMiddleware, async (_req, res) => {
  await ensureTable();
  const { rows } = await pool.query("SELECT * FROM paid_users ORDER BY updated_at DESC");
  res.json({
    accounts: rows.map((r) => ({
      email: r.email || undefined,
      sub: r.sub || undefined,
      name: r.name || undefined,
      picture: r.picture || undefined,
      authMethod: r.auth_method || undefined,
      plan: r.plan || "free",
      renewalDue: r.renewal_due ? Number(r.renewal_due) : undefined,
      autoRenew: r.auto_renew !== false,
      orderId: r.order_id || undefined,
      userData: parseUserData(r.user_data),
      updatedAt: Number(r.updated_at) || Date.now(),
    })),
  });
});

app.get("/account", authMiddleware, async (req, res) => {
  await ensureTable();
  const email = String(req.query.email || "").trim().toLowerCase();
  const sub = String(req.query.sub || "").trim();
  if (!email && !sub) return res.status(400).json({ error: "email or sub required" });

  const { rows } = await pool.query(
    "SELECT * FROM paid_users WHERE email = $1 OR sub = $2 LIMIT 1",
    [email || "", sub || ""]
  );
  const r = rows[0];
  if (!r) return res.json({ found: false, plan: "free" });
  res.json({
    found: true,
    account: {
      email: r.email || undefined,
      sub: r.sub || undefined,
      name: r.name || undefined,
      picture: r.picture || undefined,
      authMethod: r.auth_method || undefined,
      plan: r.plan || "free",
      renewalDue: r.renewal_due ? Number(r.renewal_due) : undefined,
      autoRenew: r.auto_renew !== false,
      orderId: r.order_id || undefined,
      userData: parseUserData(r.user_data),
      updatedAt: Number(r.updated_at) || Date.now(),
    },
  });
});

app.post("/account", authMiddleware, async (req, res) => {
  await ensureTable();
  const b = req.body || {};
  const email = b.email ? String(b.email).trim().toLowerCase() : null;
  const sub = b.sub ? String(b.sub).trim() : null;
  const accountKey = email || sub;
  if (!accountKey) return res.status(400).json({ error: "email or sub required" });

  const userDataStr = b.userData ? JSON.stringify(b.userData) : null;

  await pool.query(
    `INSERT INTO paid_users (account_key, email, sub, name, picture, auth_method, plan, renewal_due, auto_renew, order_id, user_data, updated_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
     ON CONFLICT (account_key) DO UPDATE SET
       email = COALESCE(EXCLUDED.email, paid_users.email),
       sub = COALESCE(EXCLUDED.sub, paid_users.sub),
       name = COALESCE(EXCLUDED.name, paid_users.name),
       picture = COALESCE(EXCLUDED.picture, paid_users.picture),
       auth_method = COALESCE(EXCLUDED.auth_method, paid_users.auth_method),
       plan = EXCLUDED.plan,
       renewal_due = EXCLUDED.renewal_due,
       auto_renew = EXCLUDED.auto_renew,
       order_id = COALESCE(EXCLUDED.order_id, paid_users.order_id),
       user_data = COALESCE(EXCLUDED.user_data, paid_users.user_data),
       updated_at = EXCLUDED.updated_at`,
    [
      accountKey,
      email,
      sub,
      b.name || null,
      b.picture || null,
      b.authMethod || null,
      b.plan || "free",
      b.renewalDue ?? null,
      b.autoRenew !== false,
      b.orderId || null,
      userDataStr,
      b.updatedAt || Date.now(),
    ]
  );
  res.json({ success: true });
});

app.delete("/account", authMiddleware, async (req, res) => {
  await ensureTable();
  const email = String(req.body?.email || req.query.email || "").trim().toLowerCase();
  const sub = String(req.body?.sub || req.query.sub || "").trim();
  await pool.query("DELETE FROM paid_users WHERE email = $1 OR sub = $2 OR account_key = $3", [
    email || "",
    sub || "",
    email || sub || "",
  ]);
  res.json({ success: true });
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`ExamGlow Render accounts API running on :${port}`));
