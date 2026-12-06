import { createFileRoute } from "@tanstack/react-router";

// In-memory fallback for environments without Cloudflare KV / D1 / Supabase
const memoryStore = new Map<string, string>();

interface AccountRecord {
  email?: string | undefined;
  sub?: string | undefined;
  plan: "weekly" | "termly" | "yearly" | "free";
  renewalDue?: number | undefined;
  autoRenew?: boolean | undefined;
  orderId?: string | undefined;
  updatedAt: number;
}

type KVLike = {
  get: (k: string) => Promise<string | null>;
  put: (k: string, v: string) => Promise<void>;
};

type D1Like = {
  prepare: (sql: string) => {
    bind: (...args: unknown[]) => {
      first: <T = Record<string, unknown>>() => Promise<T | null>;
      run: () => Promise<unknown>;
    };
    run: () => Promise<unknown>;
  };
};

async function getBindings(): Promise<{
  kv?: KVLike | undefined;
  db?: D1Like | undefined;
  supabaseUrl?: string | undefined;
  supabaseKey?: string | undefined;
}> {
  const g = globalThis as unknown as {
    __env__?: Record<string, unknown>;
    EXAMGLOW_ACCOUNTS?: KVLike;
    DB?: D1Like;
  };
  let cfEnv: Record<string, unknown> = g.__env__ ?? {};
  if (Object.keys(cfEnv).length === 0) {
    try {
      const cf = await import("cloudflare:workers");
      cfEnv = (cf.env as Record<string, unknown>) ?? {};
    } catch {}
  }

  const kv = (cfEnv["EXAMGLOW_ACCOUNTS"] as KVLike | undefined) ?? g.EXAMGLOW_ACCOUNTS;
  const db = (cfEnv["DB"] as D1Like | undefined) ?? g.DB;

  const supabaseUrl = (
    (cfEnv["SUPABASE_URL"] as string | undefined) ??
    (cfEnv["VITE_SUPABASE_URL"] as string | undefined) ??
    process.env["SUPABASE_URL"] ??
    process.env["VITE_SUPABASE_URL"]
  )?.trim();

  const supabaseKey = (
    (cfEnv["SUPABASE_SERVICE_ROLE_KEY"] as string | undefined) ??
    (cfEnv["VITE_SUPABASE_ANON_KEY"] as string | undefined) ??
    process.env["SUPABASE_SERVICE_ROLE_KEY"] ??
    process.env["VITE_SUPABASE_ANON_KEY"]
  )?.trim();

  return { kv, db, supabaseUrl, supabaseKey };
}

async function ensureD1Table(db: D1Like) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS paid_users (
        account_key TEXT PRIMARY KEY,
        email TEXT,
        sub TEXT,
        plan TEXT NOT NULL,
        renewal_due INTEGER,
        auto_renew INTEGER DEFAULT 1,
        order_id TEXT,
        updated_at INTEGER NOT NULL
      )`
    )
    .run();
}

async function readFromSupabase(
  url: string,
  key: string,
  email?: string,
  sub?: string
): Promise<AccountRecord | null> {
  try {
    const filter = email
      ? `email=eq.${encodeURIComponent(email)}`
      : `sub=eq.${encodeURIComponent(sub!)}`;
    const res = await fetch(`${url}/rest/v1/paid_users?${filter}&limit=1`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        Accept: "application/json",
      },
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{
      email?: string;
      sub?: string;
      plan?: AccountRecord["plan"];
      renewal_due?: number;
      auto_renew?: boolean;
      order_id?: string;
      updated_at?: number;
    }>;
    const r = rows[0];
    if (!r || !r.plan) return null;
    return {
      email: r.email,
      sub: r.sub,
      plan: r.plan,
      renewalDue: r.renewal_due,
      autoRenew: r.auto_renew ?? true,
      orderId: r.order_id,
      updatedAt: r.updated_at ?? Date.now(),
    };
  } catch {
    return null;
  }
}

async function writeToSupabase(url: string, key: string, record: AccountRecord) {
  const accountKey = record.email || record.sub;
  if (!accountKey) return;
  try {
    await fetch(`${url}/rest/v1/paid_users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify({
        account_key: accountKey,
        email: record.email ?? null,
        sub: record.sub ?? null,
        plan: record.plan,
        renewal_due: record.renewalDue ?? null,
        auto_renew: record.autoRenew ?? true,
        order_id: record.orderId ?? null,
        updated_at: record.updatedAt,
      }),
    });

    // Also update examglow_accounts if user has a Google sub or email row
    if (record.sub) {
      await fetch(`${url}/rest/v1/examglow_accounts?id=eq.${encodeURIComponent(record.sub)}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          apikey: key,
          Authorization: `Bearer ${key}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ plan: record.plan }),
      });
    }
  } catch (e) {
    console.warn("Supabase paid_users write failed:", e);
  }
}

export const Route = createFileRoute("/api/account-plan")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const email = url.searchParams.get("email")?.trim().toLowerCase();
        const sub = url.searchParams.get("sub")?.trim();

        if (!email && !sub) {
          return new Response(JSON.stringify({ error: "email or sub required" }), {
            status: 400,
            headers: { "content-type": "application/json" },
          });
        }

        const { kv, db, supabaseUrl, supabaseKey } = await getBindings();
        let record: AccountRecord | null = null;

        // 1. Check Supabase
        if (supabaseUrl && supabaseKey && !supabaseUrl.includes("YOUR_PROJECT")) {
          record = await readFromSupabase(supabaseUrl, supabaseKey, email, sub);
        }

        // 2. Check Cloudflare D1
        if (!record && db) {
          try {
            await ensureD1Table(db);
            const row = await db
              .prepare("SELECT * FROM paid_users WHERE email = ? OR sub = ? LIMIT 1")
              .bind(email ?? "", sub ?? "")
              .first<{
                email?: string;
                sub?: string;
                plan: AccountRecord["plan"];
                renewal_due?: number;
                auto_renew?: number;
                order_id?: string;
                updated_at: number;
              }>();
            if (row) {
              record = {
                email: row.email,
                sub: row.sub,
                plan: row.plan,
                renewalDue: row.renewal_due,
                autoRenew: row.auto_renew !== 0,
                orderId: row.order_id,
                updatedAt: row.updated_at,
              };
            }
          } catch (e) {
            console.warn("D1 read failed:", e);
          }
        }

        // 3. Check Cloudflare KV
        let recordRaw: string | null = null;
        if (!record && kv) {
          if (email) recordRaw = await kv.get(`account:${email}`);
          if (!recordRaw && sub) recordRaw = await kv.get(`account:${sub}`);
        }

        // 4. Fallback to memoryStore
        if (!record && !recordRaw) {
          if (email) recordRaw = memoryStore.get(`account:${email}`) ?? null;
          if (!recordRaw && sub) recordRaw = memoryStore.get(`account:${sub}`) ?? null;
        }

        if (!record && recordRaw) {
          try {
            record = JSON.parse(recordRaw) as AccountRecord;
          } catch {}
        }

        if (!record) {
          return new Response(JSON.stringify({ found: false, plan: "free" }), {
            headers: { "content-type": "application/json" },
          });
        }

        const isExpired =
          Boolean(record.renewalDue && Date.now() > record.renewalDue && record.autoRenew === false);

        return new Response(
          JSON.stringify({
            found: true,
            plan: isExpired ? "free" : record.plan,
            renewalDue: record.renewalDue,
            autoRenew: record.autoRenew,
            orderId: record.orderId,
            isExpired,
          }),
          { headers: { "content-type": "application/json" } }
        );
      },

      POST: async ({ request }) => {
        let body: {
          email?: string;
          sub?: string;
          plan?: "weekly" | "termly" | "yearly" | "free";
          renewalDue?: number;
          autoRenew?: boolean;
          orderId?: string;
        };

        try {
          body = (await request.json()) as typeof body;
        } catch {
          return new Response(JSON.stringify({ error: "Invalid JSON" }), {
            status: 400,
            headers: { "content-type": "application/json" },
          });
        }

        const email = body.email?.trim().toLowerCase();
        const sub = body.sub?.trim();
        const plan = body.plan ?? "free";
        const renewalDue = body.renewalDue;
        const autoRenew = body.autoRenew ?? true;
        const orderId = body.orderId?.trim();

        if (!email && !sub) {
          return new Response(JSON.stringify({ error: "email or sub required" }), {
            status: 400,
            headers: { "content-type": "application/json" },
          });
        }

        const { kv, db, supabaseUrl, supabaseKey } = await getBindings();

        const record: AccountRecord = {
          email,
          sub,
          plan,
          renewalDue,
          autoRenew,
          orderId,
          updatedAt: Date.now(),
        };

        const jsonStr = JSON.stringify(record);

        // 1. Memory
        if (email) memoryStore.set(`account:${email}`, jsonStr);
        if (sub) memoryStore.set(`account:${sub}`, jsonStr);

        // 2. Cloudflare KV
        if (kv) {
          try {
            if (email) await kv.put(`account:${email}`, jsonStr);
            if (sub) await kv.put(`account:${sub}`, jsonStr);
          } catch (e) {
            console.error("KV put failed:", e);
          }
        }

        // 3. Cloudflare D1
        if (db) {
          try {
            await ensureD1Table(db);
            const accountKey = email || sub!;
            await db
              .prepare(
                `INSERT INTO paid_users (account_key, email, sub, plan, renewal_due, auto_renew, order_id, updated_at)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                 ON CONFLICT(account_key) DO UPDATE SET
                   email = COALESCE(excluded.email, paid_users.email),
                   sub = COALESCE(excluded.sub, paid_users.sub),
                   plan = excluded.plan,
                   renewal_due = excluded.renewal_due,
                   auto_renew = excluded.auto_renew,
                   order_id = COALESCE(excluded.order_id, paid_users.order_id),
                   updated_at = excluded.updated_at`
              )
              .bind(
                accountKey,
                email ?? null,
                sub ?? null,
                plan,
                renewalDue ?? null,
                autoRenew ? 1 : 0,
                orderId ?? null,
                record.updatedAt
              )
              .run();
          } catch (e) {
            console.error("D1 write failed:", e);
          }
        }

        // 4. Supabase
        if (supabaseUrl && supabaseKey && !supabaseUrl.includes("YOUR_PROJECT")) {
          await writeToSupabase(supabaseUrl, supabaseKey, record);
        }

        return new Response(
          JSON.stringify({ success: true, plan, renewalDue, autoRenew, orderId }),
          { headers: { "content-type": "application/json" } }
        );
      },
    },
  },
});
