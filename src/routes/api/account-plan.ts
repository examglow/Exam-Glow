import { createFileRoute } from "@tanstack/react-router";

// In-memory fallback for environments without Cloudflare KV / D1 / Supabase
const memoryStore = new Map<string, string>();

interface AccountRecord {
  email?: string | undefined;
  sub?: string | undefined;
  name?: string | undefined;
  picture?: string | undefined;
  authMethod?: string | undefined;
  plan: "weekly" | "monthly" | "termly" | "yearly" | "exam-pass" | "free";
  renewalDue?: number | undefined;
  autoRenew?: boolean | undefined;
  orderId?: string | undefined;
  userData?: Record<string, unknown> | undefined;
  updatedAt: number;
}

type KVLike = {
  get: (k: string) => Promise<string | null>;
  put: (k: string, v: string) => Promise<void>;
  delete?: (k: string) => Promise<void>;
  list?: (opts?: { prefix?: string }) => Promise<{ keys: Array<{ name: string }> }>;
};

type D1Like = {
  prepare: (sql: string) => {
    bind: (...args: unknown[]) => {
      first: <T = Record<string, unknown>>() => Promise<T | null>;
      all?: <T = Record<string, unknown>>() => Promise<{ results?: T[] }>;
      run: () => Promise<unknown>;
    };
    all?: <T = Record<string, unknown>>() => Promise<{ results?: T[] }>;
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

  const renderUrl = (
    (cfEnv["RENDER_API_URL"] as string | undefined) ??
    process.env["RENDER_API_URL"] ??
    "https://exam-glow.onrender.com"
  )?.trim().replace(/\/+$/, "");

  const renderKey = (
    (cfEnv["RENDER_API_KEY"] as string | undefined) ??
    process.env["RENDER_API_KEY"] ??
    "examglow-render-2026"
  )?.trim();

  return { kv, db, renderUrl, renderKey };
}

async function ensureD1Table(db: D1Like) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS paid_users (
        account_key TEXT PRIMARY KEY,
        email TEXT,
        sub TEXT,
        name TEXT,
        picture TEXT,
        auth_method TEXT,
        plan TEXT NOT NULL,
        renewal_due INTEGER,
        auto_renew INTEGER DEFAULT 1,
        order_id TEXT,
        user_data TEXT,
        updated_at INTEGER NOT NULL
      )`
    )
    .run();
  for (const col of ["name TEXT", "picture TEXT", "auth_method TEXT", "user_data TEXT"]) {
    try {
      await db.prepare(`ALTER TABLE paid_users ADD COLUMN ${col}`).run();
    } catch {}
  }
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

export const GUEST_AI_LIMIT = 3;
export const GUEST_NOTES_LIMIT = 5;

export interface GuestUsageRecord {
  aiMessages: number;
  notesViewed: string[];
  updatedAt: number;
}

export function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const xff = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (xff) return xff;
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

async function ensureGuestD1Table(db: D1Like) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS guest_usage_ip (
        ip TEXT PRIMARY KEY,
        ai_messages INTEGER NOT NULL DEFAULT 0,
        notes_viewed TEXT NOT NULL DEFAULT '[]',
        updated_at INTEGER NOT NULL
      )`
    )
    .run();
}

export async function readGuestUsage(ip: string): Promise<GuestUsageRecord> {
  const { kv, db } = await getBindings();
  const key = `ip:${ip}`;

  if (db) {
    try {
      await ensureGuestD1Table(db);
      const row = await db
        .prepare("SELECT ai_messages, notes_viewed, updated_at FROM guest_usage_ip WHERE ip = ? LIMIT 1")
        .bind(ip)
        .first<{ ai_messages: number; notes_viewed: string; updated_at: number }>();
      if (row) {
        return {
          aiMessages: Number(row.ai_messages) || 0,
          notesViewed: JSON.parse(row.notes_viewed || "[]") as string[],
          updatedAt: row.updated_at || Date.now(),
        };
      }
    } catch {}
  }

  if (kv) {
    try {
      const raw = await kv.get(key);
      if (raw) return JSON.parse(raw) as GuestUsageRecord;
    } catch {}
  }

  const memRaw = memoryStore.get(key);
  if (memRaw) {
    try {
      return JSON.parse(memRaw) as GuestUsageRecord;
    } catch {}
  }

  return { aiMessages: 0, notesViewed: [], updatedAt: Date.now() };
}

export async function writeGuestUsage(ip: string, record: GuestUsageRecord): Promise<void> {
  const { kv, db } = await getBindings();
  const key = `ip:${ip}`;
  const jsonStr = JSON.stringify(record);

  memoryStore.set(key, jsonStr);

  if (kv) {
    try {
      await kv.put(key, jsonStr);
    } catch {}
  }

  if (db) {
    try {
      await ensureGuestD1Table(db);
      await db
        .prepare(
          `INSERT INTO guest_usage_ip (ip, ai_messages, notes_viewed, updated_at)
           VALUES (?, ?, ?, ?)
           ON CONFLICT(ip) DO UPDATE SET
             ai_messages = excluded.ai_messages,
             notes_viewed = excluded.notes_viewed,
             updated_at = excluded.updated_at`
        )
        .bind(ip, record.aiMessages, JSON.stringify(record.notesViewed), record.updatedAt)
        .run();
    } catch {}
  }
}

type AccountUsage = {
  aiMessages: number;
  notesViewed: string[];
};

function readAccountUsage(record: AccountRecord | null | undefined): AccountUsage {
  const raw = record?.userData?.["usage"];
  if (raw && typeof raw === "object") {
    const usage = raw as { aiMessages?: unknown; notesViewed?: unknown };
    return {
      aiMessages: Number(usage.aiMessages) || 0,
      notesViewed: Array.isArray(usage.notesViewed)
        ? usage.notesViewed.filter((note): note is string => typeof note === "string")
        : [],
    };
  }
  return { aiMessages: 0, notesViewed: [] };
}

async function readAccountRecord(
  email?: string,
  sub?: string
): Promise<AccountRecord | null> {
  if (!email && !sub) return null;

  const { kv, db, renderUrl, renderKey } = await getBindings();
  let record: AccountRecord | null = null;

  // 1. Check Render backend
  if (renderUrl) {
    try {
      const qs = new URLSearchParams();
      if (email) qs.set("email", email);
      if (sub) qs.set("sub", sub);
      const rRes = await fetch(`${renderUrl}/account?${qs.toString()}`, {
        headers: renderKey ? { "x-api-key": renderKey } : {},
        signal: AbortSignal.timeout(30000),
      });
      if (rRes.ok) {
        const rData = (await rRes.json()) as { found?: boolean; account?: AccountRecord };
        if (rData.found && rData.account) record = rData.account;
      }
    } catch {}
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
          name?: string;
          picture?: string;
          auth_method?: string;
          plan: AccountRecord["plan"];
          renewal_due?: number;
          auto_renew?: number;
          order_id?: string;
          user_data?: string;
          updated_at: number;
        }>();
      if (row) {
        let parsedUd: Record<string, unknown> | undefined;
        if (row.user_data) {
          try { parsedUd = JSON.parse(row.user_data) as Record<string, unknown>; } catch {}
        }
        record = {
          email: row.email,
          sub: row.sub,
          name: row.name,
          picture: row.picture,
          authMethod: row.auth_method,
          plan: row.plan || "free",
          renewalDue: row.renewal_due,
          autoRenew: row.auto_renew !== 0,
          orderId: row.order_id,
          userData: parsedUd,
          updatedAt: Number(row.updated_at) || Date.now(),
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

  return record;
}

async function writeAccountRecord(record: AccountRecord): Promise<void> {
  const { kv, db, renderUrl, renderKey } = await getBindings();
  const { email, sub } = record;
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
      const accountKey = email || sub;
      if (accountKey) {
        await db
          .prepare(
            `INSERT INTO paid_users (account_key, email, sub, name, picture, auth_method, plan, renewal_due, auto_renew, order_id, user_data, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON CONFLICT(account_key) DO UPDATE SET
               email = COALESCE(excluded.email, paid_users.email),
               sub = COALESCE(excluded.sub, paid_users.sub),
               name = COALESCE(excluded.name, paid_users.name),
               picture = COALESCE(excluded.picture, paid_users.picture),
               auth_method = COALESCE(excluded.auth_method, paid_users.auth_method),
               plan = excluded.plan,
               renewal_due = excluded.renewal_due,
               auto_renew = excluded.auto_renew,
               order_id = COALESCE(excluded.order_id, paid_users.order_id),
               user_data = COALESCE(excluded.user_data, paid_users.user_data),
               updated_at = excluded.updated_at`
          )
          .bind(
            accountKey,
            email ?? null,
            sub ?? null,
            record.name ?? null,
            record.picture ?? null,
            record.authMethod ?? null,
            record.plan,
            record.renewalDue ?? null,
            record.autoRenew ? 1 : 0,
            record.orderId ?? null,
            record.userData ? JSON.stringify(record.userData) : null,
            record.updatedAt
          )
          .run();
      }
    } catch (e) {
      console.error("D1 write failed:", e);
    }
  }

  // 4. Render backend
  if (renderUrl) {
    try {
      await fetch(`${renderUrl}/account`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(renderKey ? { "x-api-key": renderKey } : {}),
        },
        body: jsonStr,
        signal: AbortSignal.timeout(30000),
      });
    } catch (e) {
      console.warn("Render write failed:", e);
    }
  }
}

export const Route = createFileRoute("/api/account-plan")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        if (url.searchParams.get("list") === "all") {
          const adminKey =
            url.searchParams.get("adminKey") ?? request.headers.get("x-admin-key") ?? "";
          if (adminKey !== "Yumna") {
            return new Response(JSON.stringify({ error: "Unauthorized" }), {
              status: 401,
              headers: { "content-type": "application/json" },
            });
          }

          const { kv, db, renderUrl, renderKey } = await getBindings();
          const map = new Map<string, AccountRecord>();

          if (renderUrl) {
            try {
              const rRes = await fetch(`${renderUrl}/accounts`, {
                headers: renderKey ? { "x-api-key": renderKey } : {},
                signal: AbortSignal.timeout(30000),
              });
              if (rRes.ok) {
                const rData = (await rRes.json()) as { accounts?: AccountRecord[] };
                for (const rec of rData.accounts ?? []) {
                  const key = rec.email?.toLowerCase() || rec.sub;
                  if (key) map.set(key, rec);
                }
              }
            } catch (e) {
              console.warn("Render accounts list failed:", e);
            }
          }

          if (db) {
            try {
              await ensureD1Table(db);
              const stmt = db.prepare("SELECT * FROM paid_users ORDER BY updated_at DESC");
              const res = stmt.all ? await stmt.all<Record<string, unknown>>() : null;
              for (const row of res?.results ?? []) {
                const email = (row["email"] as string | undefined)?.toLowerCase();
                const sub = row["sub"] as string | undefined;
                const key = email || sub || (row["account_key"] as string);
                if (!key) continue;
                map.set(key, {
                  email,
                  sub,
                  name: row["name"] as string | undefined,
                  picture: row["picture"] as string | undefined,
                  authMethod: row["auth_method"] as string | undefined,
                  plan: (row["plan"] as AccountRecord["plan"]) || "free",
                  renewalDue: row["renewal_due"] as number | undefined,
                  autoRenew: row["auto_renew"] !== 0,
                  orderId: row["order_id"] as string | undefined,
                  updatedAt: Number(row["updated_at"]) || Date.now(),
                });
              }
            } catch (e) {
              console.warn("D1 list failed:", e);
            }
          }

          if (kv?.list) {
            try {
              const listed = await kv.list({ prefix: "account:" });
              for (const k of listed.keys) {
                const raw = await kv.get(k.name);
                if (!raw) continue;
                try {
                  const rec = JSON.parse(raw) as AccountRecord;
                  const key = rec.email?.toLowerCase() || rec.sub || k.name.replace(/^account:/, "");
                  if (!map.has(key)) map.set(key, rec);
                } catch {}
              }
            } catch {}
          }

          for (const [k, raw] of memoryStore.entries()) {
            if (!k.startsWith("account:")) continue;
            try {
              const rec = JSON.parse(raw) as AccountRecord;
              const key = rec.email?.toLowerCase() || rec.sub || k.replace(/^account:/, "");
              if (!map.has(key)) map.set(key, rec);
            } catch {}
          }

          const accounts = Array.from(map.values()).sort((a, b) => b.updatedAt - a.updatedAt);
          return new Response(JSON.stringify({ accounts }), {
            headers: { "content-type": "application/json", "cache-control": "no-store" },
          });
        }

        if (url.searchParams.get("usage") === "1") {
          const ip = getClientIp(request);
          const usage = await readGuestUsage(ip);
          return new Response(
            JSON.stringify({
              aiMessages: usage.aiMessages,
              notesCount: usage.notesViewed.length,
              notesViewed: usage.notesViewed,
              aiLimit: GUEST_AI_LIMIT,
              notesLimit: GUEST_NOTES_LIMIT,
            }),
            { headers: { "content-type": "application/json", "cache-control": "no-store" } }
          );
        }

        const email = url.searchParams.get("email")?.trim().toLowerCase();
        const sub = url.searchParams.get("sub")?.trim();

        if (!email && !sub) {
          return new Response(JSON.stringify({ error: "email or sub required" }), {
            status: 400,
            headers: { "content-type": "application/json" },
          });
        }

        const record = await readAccountRecord(email, sub);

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
            userData: record.userData,
            isExpired,
          }),
          { headers: { "content-type": "application/json" } }
        );
      },

      POST: async ({ request }) => {
        let body: {
          action?: "track_ai" | "track_note" | "register" | "sync_data" | "admin_update" | "admin_delete";
          adminKey?: string;
          noteKey?: string;
          email?: string;
          sub?: string;
          name?: string;
          picture?: string;
          authMethod?: string;
          plan?: AccountRecord["plan"];
          renewalDue?: number;
          autoRenew?: boolean;
          orderId?: string;
          userData?: Record<string, unknown>;
        };

        try {
          body = (await request.json()) as typeof body;
        } catch {
          return new Response(JSON.stringify({ error: "Invalid JSON" }), {
            status: 400,
            headers: { "content-type": "application/json" },
          });
        }

        if (body.action === "track_ai" || body.action === "track_note") {
          const email = body.email?.trim().toLowerCase();
          const sub = body.sub?.trim();

          if (email || sub) {
            const account = await readAccountRecord(email, sub);
            const isExpired = Boolean(
              account?.renewalDue && Date.now() > account.renewalDue && account.autoRenew === false
            );

            if (account && account.plan !== "free" && !isExpired) {
              return new Response(
                JSON.stringify({
                  allowed: true,
                  unlimited: true,
                  plan: account.plan,
                  aiLimit: GUEST_AI_LIMIT,
                  notesLimit: GUEST_NOTES_LIMIT,
                }),
                { headers: { "content-type": "application/json" } }
              );
            }

            const usage = readAccountUsage(account);
            const base: AccountRecord = account ?? {
              email,
              sub,
              plan: "free",
              updatedAt: Date.now(),
            };
            const persistUsage = async (nextUsage: typeof usage) => {
              await writeAccountRecord({
                ...base,
                userData: { ...(account?.userData ?? {}), usage: nextUsage },
                updatedAt: Date.now(),
              });
            };

            if (body.action === "track_ai") {
              if (usage.aiMessages >= GUEST_AI_LIMIT) {
                return new Response(
                  JSON.stringify({
                    allowed: false,
                    reason: "ai_limit",
                    aiMessages: usage.aiMessages,
                    notesCount: usage.notesViewed.length,
                    aiLimit: GUEST_AI_LIMIT,
                    notesLimit: GUEST_NOTES_LIMIT,
                  }),
                  { status: 402, headers: { "content-type": "application/json" } }
                );
              }
              usage.aiMessages += 1;
              await persistUsage(usage);
              return new Response(
                JSON.stringify({
                  allowed: true,
                  aiMessages: usage.aiMessages,
                  notesCount: usage.notesViewed.length,
                  aiLimit: GUEST_AI_LIMIT,
                  notesLimit: GUEST_NOTES_LIMIT,
                }),
                { headers: { "content-type": "application/json" } }
              );
            }

            const noteKey = (body.noteKey ?? "").trim();
            const alreadyViewed = noteKey ? usage.notesViewed.includes(noteKey) : false;
            if (!alreadyViewed && usage.notesViewed.length >= GUEST_NOTES_LIMIT) {
              return new Response(
                JSON.stringify({
                  allowed: false,
                  reason: "notes_limit",
                  aiMessages: usage.aiMessages,
                  notesCount: usage.notesViewed.length,
                  aiLimit: GUEST_AI_LIMIT,
                  notesLimit: GUEST_NOTES_LIMIT,
                }),
                { status: 402, headers: { "content-type": "application/json" } }
              );
            }
            if (noteKey && !alreadyViewed) {
              usage.notesViewed.push(noteKey);
              await persistUsage(usage);
            }
            return new Response(
              JSON.stringify({
                allowed: true,
                aiMessages: usage.aiMessages,
                notesCount: usage.notesViewed.length,
                aiLimit: GUEST_AI_LIMIT,
                notesLimit: GUEST_NOTES_LIMIT,
              }),
              { headers: { "content-type": "application/json" } }
            );
          }

          const ip = getClientIp(request);
          const usage = await readGuestUsage(ip);

          if (body.action === "track_ai") {
            if (usage.aiMessages >= GUEST_AI_LIMIT) {
              return new Response(
                JSON.stringify({
                  allowed: false,
                  reason: "ai_limit",
                  aiMessages: usage.aiMessages,
                  notesCount: usage.notesViewed.length,
                  aiLimit: GUEST_AI_LIMIT,
                  notesLimit: GUEST_NOTES_LIMIT,
                }),
                { status: 402, headers: { "content-type": "application/json" } }
              );
            }
            usage.aiMessages += 1;
            usage.updatedAt = Date.now();
            await writeGuestUsage(ip, usage);
            return new Response(
              JSON.stringify({
                allowed: true,
                aiMessages: usage.aiMessages,
                notesCount: usage.notesViewed.length,
                aiLimit: GUEST_AI_LIMIT,
                notesLimit: GUEST_NOTES_LIMIT,
              }),
              { headers: { "content-type": "application/json" } }
            );
          }

          if (body.action === "track_note") {
            const noteKey = (body.noteKey ?? "").trim();
            const alreadyViewed = noteKey ? usage.notesViewed.includes(noteKey) : false;
            if (!alreadyViewed && usage.notesViewed.length >= GUEST_NOTES_LIMIT) {
              return new Response(
                JSON.stringify({
                  allowed: false,
                  reason: "notes_limit",
                  aiMessages: usage.aiMessages,
                  notesCount: usage.notesViewed.length,
                  aiLimit: GUEST_AI_LIMIT,
                  notesLimit: GUEST_NOTES_LIMIT,
                }),
                { status: 402, headers: { "content-type": "application/json" } }
              );
            }
            if (noteKey && !alreadyViewed) {
              usage.notesViewed.push(noteKey);
              usage.updatedAt = Date.now();
              await writeGuestUsage(ip, usage);
            }
            return new Response(
              JSON.stringify({
                allowed: true,
                aiMessages: usage.aiMessages,
                notesCount: usage.notesViewed.length,
                aiLimit: GUEST_AI_LIMIT,
                notesLimit: GUEST_NOTES_LIMIT,
              }),
              { headers: { "content-type": "application/json" } }
            );
          }
        }

        const email = body.email?.trim().toLowerCase();
        const sub = body.sub?.trim();

        if (body.action === "admin_delete") {
          if (body.adminKey !== "Yumna") {
            return new Response(JSON.stringify({ error: "Unauthorized" }), {
              status: 401,
              headers: { "content-type": "application/json" },
            });
          }
          const { kv, db, renderUrl, renderKey } = await getBindings();
          if (renderUrl) {
            try {
              await fetch(`${renderUrl}/account`, {
                method: "DELETE",
                headers: {
                  "content-type": "application/json",
                  ...(renderKey ? { "x-api-key": renderKey } : {}),
                },
                body: JSON.stringify({ email, sub }),
                signal: AbortSignal.timeout(30000),
              });
            } catch {}
          }
          if (email) memoryStore.delete(`account:${email}`);
          if (sub) memoryStore.delete(`account:${sub}`);
          if (kv?.delete) {
            try {
              if (email) await kv.delete(`account:${email}`);
              if (sub) await kv.delete(`account:${sub}`);
            } catch {}
          }
          if (db) {
            try {
              await ensureD1Table(db);
              await db
                .prepare("DELETE FROM paid_users WHERE email = ? OR sub = ? OR account_key = ?")
                .bind(email ?? "", sub ?? "", email || sub || "")
                .run();
            } catch {}
          }
          return new Response(JSON.stringify({ success: true }), {
            headers: { "content-type": "application/json" },
          });
        }

        if (body.action === "admin_update" && body.adminKey !== "Yumna") {
          return new Response(JSON.stringify({ error: "Unauthorized" }), {
            status: 401,
            headers: { "content-type": "application/json" },
          });
        }

        let plan = body.plan ?? "free";
        let renewalDue = body.renewalDue;
        let autoRenew = body.autoRenew ?? true;
        let orderId = body.orderId?.trim();
        let name = body.name?.trim();
        let picture = body.picture?.trim();
        let authMethod = body.authMethod?.trim();

        if (!email && !sub) {
          return new Response(JSON.stringify({ error: "email or sub required" }), {
            status: 400,
            headers: { "content-type": "application/json" },
          });
        }

        // Preserve existing paid plan when action === "register"
        const existing = await readAccountRecord(email, sub);

        if ((body.action === "register" || body.action === "sync_data") && existing) {
          if (existing.plan && existing.plan !== "free") {
            plan = existing.plan;
            renewalDue = existing.renewalDue;
            autoRenew = existing.autoRenew ?? true;
            orderId = existing.orderId;
          } else if (body.action === "sync_data") {
            plan = existing.plan ?? "free";
          }
        }
        let userData = existing?.userData;
        if (body.userData && typeof body.userData === "object") {
          userData = { ...(existing?.userData ?? {}), ...body.userData };
        }
        if (existing) {
          if (!name) name = existing.name;
          if (!picture) picture = existing.picture;
          if (!authMethod) authMethod = existing.authMethod;
        }

        if (body.action === "admin_update") {
          if (plan === "free") {
            renewalDue = undefined;
          } else if (!renewalDue) {
            const days = plan === "weekly" ? 7 : plan === "monthly" ? 30 : plan === "yearly" ? 365 : 90;
            renewalDue = Date.now() + days * 24 * 60 * 60 * 1000;
          }
        }

        const record: AccountRecord = {
          email,
          sub,
          name,
          picture,
          authMethod,
          plan,
          renewalDue,
          autoRenew,
          orderId,
          userData,
          updatedAt: Date.now(),
        };

        await writeAccountRecord(record);

        return new Response(
          JSON.stringify({ success: true, plan, renewalDue, autoRenew, orderId }),
          { headers: { "content-type": "application/json" } }
        );
      },
    },
  },
});
