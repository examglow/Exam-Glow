import { isSupabaseConfigured, dbSelect, dbUpsert, dbUpdate, dbDelete } from "./supabase";

export type PlanLabel = "free" | "weekly" | "monthly" | "termly" | "yearly" | "exam-pass";

export type AdminAccount = {
  id: string;
  name: string;
  email: string;
  picture: string;
  plan: PlanLabel;
  role: string;
  goal: string;
  signedInAt: string;
  sessionActive: boolean;
  renewalDue?: number | undefined;
  authMethod?: string | undefined;
  orderId?: string | undefined;
};

const ADMIN_KEY = "examglow-admin-2026";
const LOCAL_KEY = "examglow.accounts";

function localRead(): AdminAccount[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_KEY);
    return raw ? (JSON.parse(raw) as AdminAccount[]) : [];
  } catch {
    return [];
  }
}

function localWrite(accounts: AdminAccount[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_KEY, JSON.stringify(accounts));
  } catch {
    /* storage unavailable */
  }
}

type DbRow = {
  id: string;
  name: string;
  email: string;
  picture: string;
  plan: string;
  role: string;
  goal: string;
  signed_in_at: string;
  session_active: boolean;
};

function rowToAccount(r: DbRow): AdminAccount {
  return {
    id: r.id,
    name: r.name,
    email: r.email,
    picture: r.picture ?? "",
    plan: (r.plan as PlanLabel) || "free",
    role: r.role ?? "",
    goal: r.goal ?? "",
    signedInAt: r.signed_in_at,
    sessionActive: r.session_active,
  };
}

export async function registerAccount(
  account: Omit<AdminAccount, "signedInAt" | "sessionActive">
) {
  const row = {
    id: account.id,
    name: account.name,
    email: account.email,
    picture: account.picture,
    plan: account.plan,
    role: account.role,
    goal: account.goal,
    signed_in_at: new Date().toISOString(),
    session_active: true,
  };

  // Persist to server database (Cloudflare D1 / KV) so /admin sees all Google & email users
  if (typeof window !== "undefined") {
    try {
      await fetch("/api/account-plan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          action: "register",
          email: account.email,
          sub: account.id,
          name: account.name,
          picture: account.picture,
          authMethod: account.authMethod || "google",
          plan: account.plan,
        }),
      });
    } catch {}
  }

  if (isSupabaseConfigured()) {
    await dbUpsert("examglow_accounts", row);
  } else {
    const accounts = localRead();
    const idx = accounts.findIndex((a) => a.id === account.id || (account.email && a.email === account.email));
    const entry: AdminAccount = { ...account, signedInAt: row.signed_in_at, sessionActive: true };
    if (idx >= 0) accounts[idx] = { ...accounts[idx], ...entry };
    else accounts.push(entry);
    localWrite(accounts);
  }
}

export async function fetchAccounts(): Promise<AdminAccount[]> {
  const map = new Map<string, AdminAccount>();

  // 1. Fetch from server (/api/account-plan?list=all)
  if (typeof window !== "undefined") {
    try {
      const res = await fetch(`/api/account-plan?list=all&adminKey=${encodeURIComponent(ADMIN_KEY)}`);
      if (res.ok) {
        const data = (await res.json()) as {
          accounts?: Array<{
            email?: string;
            sub?: string;
            name?: string;
            picture?: string;
            authMethod?: string;
            plan: PlanLabel;
            renewalDue?: number;
            orderId?: string;
            updatedAt: number;
          }>;
        };
        for (const r of data.accounts ?? []) {
          const email = r.email?.toLowerCase() ?? "";
          const id = r.sub || email;
          if (!id) continue;
          const key = email || id;
          map.set(key, {
            id,
            name: r.name || (email ? email.split("@")[0]! : "Student"),
            email,
            picture: r.picture ?? "",
            plan: r.plan || "free",
            role: r.authMethod === "email" ? "Email" : "Google",
            goal: r.orderId ? `Order ${r.orderId}` : "",
            signedInAt: new Date(r.updatedAt || Date.now()).toISOString(),
            sessionActive: true,
            renewalDue: r.renewalDue,
            authMethod: r.authMethod,
            orderId: r.orderId,
          });
        }
      }
    } catch {}
  }

  // 2. Merge Supabase or localStorage
  if (isSupabaseConfigured()) {
    try {
      const rows = await dbSelect<DbRow>("examglow_accounts", "signed_in_at");
      for (const r of rows) {
        const acc = rowToAccount(r);
        const key = acc.email?.toLowerCase() || acc.id;
        const existing = map.get(key);
        if (!existing) {
          map.set(key, acc);
        } else {
          map.set(key, {
            ...acc,
            ...existing,
            name: existing.name || acc.name,
            picture: existing.picture || acc.picture,
          });
        }
      }
    } catch {}
  } else {
    for (const acc of localRead()) {
      const key = acc.email?.toLowerCase() || acc.id;
      if (!map.has(key)) map.set(key, acc);
    }
  }

  return Array.from(map.values()).sort(
    (a, b) => new Date(b.signedInAt).getTime() - new Date(a.signedInAt).getTime()
  );
}

export async function logoutAccount(id: string) {
  if (isSupabaseConfigured()) {
    await dbUpdate("examglow_accounts", { id }, { session_active: false });
  } else {
    localWrite(localRead().map((a) => (a.id === id ? { ...a, sessionActive: false } : a)));
  }
}

export async function updateAccountPlan(
  id: string,
  plan: PlanLabel,
  email?: string,
  renewalDue?: number
) {
  if (typeof window !== "undefined") {
    try {
      await fetch("/api/account-plan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          action: "admin_update",
          adminKey: ADMIN_KEY,
          email: email || undefined,
          sub: id,
          plan,
          renewalDue,
        }),
      });
    } catch {}
  }

  if (isSupabaseConfigured()) {
    await dbUpdate("examglow_accounts", { id }, { plan });
  } else {
    localWrite(
      localRead().map((a) =>
        a.id === id || (email && a.email === email) ? { ...a, plan, renewalDue } : a
      )
    );
  }
}

export async function deleteAccount(id: string, email?: string) {
  if (typeof window !== "undefined") {
    try {
      await fetch("/api/account-plan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          action: "admin_delete",
          adminKey: ADMIN_KEY,
          email: email || undefined,
          sub: id,
        }),
      });
    } catch {}
  }

  if (isSupabaseConfigured()) {
    await dbDelete("examglow_accounts", { id });
  } else {
    localWrite(localRead().filter((a) => a.id !== id && (!email || a.email !== email)));
  }
}

export const PLAN_LABELS: Record<PlanLabel, string> = {
  free: "Free",
  weekly: "Weekly",
  monthly: "Monthly",
  termly: "Term Pass",
  yearly: "Complete",
  "exam-pass": "Exam Pass",
};

export const PLAN_PRICES: Record<PlanLabel, string> = {
  free: "$0",
  weekly: "$2/wk",
  monthly: "$10/mo",
  termly: "$24/term",
  yearly: "$34/yr",
  "exam-pass": "$34",
};
