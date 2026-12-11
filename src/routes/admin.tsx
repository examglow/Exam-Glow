import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useCallback, useRef } from "react";
import {
  Users,
  Mail,
  LogOut,
  Trash2,
  Search,
  Crown,
  RefreshCw,
  X,
  Send,
  ChevronDown,
  Loader2,
  AlertCircle,
  Bot,
  Sparkles,
  ArrowUp,
} from "lucide-react";

import logoMark from "@/assets/logo-mark.png";
import { DashboardLayout } from "@/components/dashboard-page";
import {
  fetchAccounts,
  logoutAccount,
  updateAccountPlan,
  deleteAccount,
  PLAN_LABELS,
  PLAN_PRICES,
  type AdminAccount,
  type PlanLabel,
} from "@/lib/admin-store";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — ExamGlow" }] }),
  component: AdminPage,
});

const ADMIN_PASSWORD = "examglow-admin-2026";
const ADMIN_AUTH_KEY = "examglow.admin_authed";
const PLANS = Object.keys(PLAN_LABELS) as PlanLabel[];

function EmailModal({ account, onClose }: { account: AdminAccount; onClose: () => void }) {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  function send() {
    if (!subject.trim() || !body.trim()) return;
    const link = `mailto:${account.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(link, "_blank");
    setSent(true);
    setTimeout(onClose, 1400);
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card text-foreground shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="text-sm font-semibold">Send email to {account.name}</p>
            <p className="text-xs text-muted-foreground">{account.email}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="space-y-3 p-5">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Subject</label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject line…"
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-[#FFD634]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Message</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={5}
              placeholder="Write your message…"
              className="w-full resize-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-[#FFD634]"
            />
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-border px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-border px-4 py-2 text-xs font-medium text-muted-foreground hover:bg-muted cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={send}
            disabled={sent || !subject.trim() || !body.trim()}
            className="flex items-center gap-2 rounded-full bg-[#FFD634] px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-300 disabled:opacity-50 cursor-pointer"
          >
            <Send className="size-3.5" />
            {sent ? "Opened mail client" : "Send email"}
          </button>
        </div>
      </div>
    </div>
  );
}

const planColor: Record<PlanLabel, string> = {
  free: "bg-muted text-muted-foreground border border-border",
  weekly: "bg-sky-500/15 text-sky-500 dark:text-sky-300 border border-sky-500/30",
  monthly: "bg-violet-500/15 text-violet-500 dark:text-violet-300 border border-violet-500/30",
  termly: "bg-amber-500/15 text-amber-600 dark:text-[#FFD634] border border-amber-500/30",
  yearly: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30",
  "exam-pass": "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30",
};

function PlanSelector({
  plan,
  onChange,
}: {
  plan: PlanLabel;
  onChange: (next: PlanLabel) => void;
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  function toggle() {
    if (!open && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      const menuHeight = 235;
      const openUp = rect.bottom + menuHeight > window.innerHeight;
      setPos({
        top: openUp ? Math.max(8, rect.top - menuHeight - 6) : rect.bottom + 6,
        left: Math.min(rect.left, window.innerWidth - 208),
      });
    }
    setOpen((v) => !v);
  }

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        onClick={toggle}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition hover:brightness-110 cursor-pointer ${planColor[plan]}`}
      >
        {plan !== "free" && <Crown className="size-3" />}
        <span>{PLAN_LABELS[plan]}</span>
        <span className="opacity-65">· {PLAN_PRICES[plan]}</span>
        <ChevronDown className="size-3 opacity-70" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-[180]" onClick={() => setOpen(false)} />
          <div
            style={{ top: pos.top, left: pos.left }}
            className="fixed z-[190] w-48 overflow-hidden rounded-2xl border border-border bg-card p-1.5 shadow-2xl"
          >
            {PLANS.map((p) => {
              const active = p === plan;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    onChange(p);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "bg-[#FFD634] text-zinc-950 font-bold"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {p !== "free" && <Crown className={`size-3 ${active ? "text-zinc-950" : "text-amber-500"}`} />}
                    {PLAN_LABELS[p]}
                  </span>
                  <span className={active ? "text-zinc-900" : "text-muted-foreground"}>{PLAN_PRICES[p]}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

function UserRow({
  account,
  onLogout,
  onDelete,
  onPlanChange,
  onAdjustDays,
  onEmail,
}: {
  account: AdminAccount;
  onLogout: () => void;
  onDelete: () => void;
  onPlanChange: (plan: PlanLabel) => void;
  onAdjustDays: (daysDelta: number) => void;
  onEmail: () => void;
}) {
  const [busy, setBusy] = useState(false);

  async function handleLogout() {
    setBusy(true);
    await onLogout();
    setBusy(false);
  }

  async function handleDelete() {
    setBusy(true);
    await onDelete();
    setBusy(false);
  }

  return (
    <tr className="border-b border-border/70 transition-colors hover:bg-muted/35">
      <td className="py-3.5 pl-5 pr-3">
        <div className="flex items-center gap-3">
          <img
            src={account.picture || logoMark}
            alt={account.name}
            referrerPolicy="no-referrer"
            width={36}
            height={36}
            className="size-9 shrink-0 rounded-full object-cover ring-1 ring-border"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{account.name}</p>
            <p className="truncate text-xs text-muted-foreground">{account.email || "—"}</p>
          </div>
        </div>
      </td>

      <td className="px-3 py-3.5">
        <PlanSelector plan={account.plan} onChange={onPlanChange} />
        {account.plan !== "free" && (
          <div className="mt-1.5 flex items-center gap-1 text-[10px] text-muted-foreground">
            <span>
              {account.renewalDue
                ? `Exp ${new Date(account.renewalDue).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`
                : "Active"}
            </span>
            <button
              type="button"
              onClick={() => onAdjustDays(7)}
              className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-semibold text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
              title="Add 7 days"
            >
              +7d
            </button>
            <button
              type="button"
              onClick={() => onAdjustDays(30)}
              className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-semibold text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
              title="Add 30 days"
            >
              +30d
            </button>
            <button
              type="button"
              onClick={() => onAdjustDays(-7)}
              className="rounded-md bg-rose-500/15 px-1.5 py-0.5 font-semibold text-rose-600 dark:text-rose-300 hover:bg-rose-500/25 cursor-pointer"
              title="Reduce 7 days"
            >
              -7d
            </button>
          </div>
        )}
      </td>

      <td className="px-3 py-3.5 text-xs text-muted-foreground">
        <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-foreground">
          {account.role || "Google"}
        </span>
        {account.goal && <p className="mt-1 text-[11px] text-muted-foreground">{account.goal}</p>}
      </td>

      <td className="px-3 py-3.5">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
            account.sessionActive
              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${account.sessionActive ? "bg-emerald-500" : "bg-muted-foreground"}`}
          />
          {account.sessionActive ? "Active" : "Signed out"}
        </span>
      </td>

      <td className="px-3 py-3.5 text-xs text-muted-foreground">
        {new Date(account.signedInAt).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })}
      </td>

      <td className="py-3.5 pl-3 pr-5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            title="Send email"
            onClick={onEmail}
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground cursor-pointer"
          >
            <Mail className="size-4" />
          </button>
          {account.sessionActive && (
            <button
              type="button"
              title="Force sign out"
              onClick={handleLogout}
              disabled={busy}
              className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-amber-500/15 hover:text-amber-500 disabled:opacity-40 cursor-pointer"
            >
              {busy ? <Loader2 className="size-4 animate-spin" /> : <LogOut className="size-4" />}
            </button>
          )}
          <button
            type="button"
            title="Delete account"
            onClick={handleDelete}
            disabled={busy}
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-rose-500/15 hover:text-rose-500 disabled:opacity-40 cursor-pointer"
          >
            {busy ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
          </button>
        </div>
      </td>
    </tr>
  );
}

type AgentMessage = {
  role: "user" | "assistant";
  content: string;
};

function AdminPage() {
  const [authed, setAuthed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem(ADMIN_AUTH_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState(false);

  const [accounts, setAccounts] = useState<AdminAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<PlanLabel | "all">("all");
  const [emailTarget, setEmailTarget] = useState<AdminAccount | null>(null);

  // Right Slide-Out Admin AI Agent
  const [agentOpen, setAgentOpen] = useState(false);
  const [agentInput, setAgentInput] = useState("");
  const [agentBusy, setAgentBusy] = useState(false);
  const [agentMessages, setAgentMessages] = useState<AgentMessage[]>([
    {
      role: "assistant",
      content:
        'Hi! I\'m your **Admin Agent**. Ask me to manage accounts or inspect data — e.g. `"show me all free users"`, `"delete all free users"`, or `"upgrade user@gmail.com to yearly"`.',
    },
  ]);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      setAccounts(await fetchAccounts());
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Failed to load accounts";
      setLoadError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authed) load();
  }, [authed, load]);

  function login(e: React.FormEvent) {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setAuthed(true);
      setAuthError(false);
      try {
        window.localStorage.setItem(ADMIN_AUTH_KEY, "1");
      } catch {}
    } else {
      setAuthError(true);
    }
  }

  function signOutAdmin() {
    setAuthed(false);
    try {
      window.localStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {}
  }

  async function handleLogout(id: string) {
    await logoutAccount(id);
    setAccounts((prev) => prev.map((a) => (a.id === id ? { ...a, sessionActive: false } : a)));
  }

  async function handleDelete(account: AdminAccount) {
    if (!window.confirm(`Permanently delete ${account.email || account.name}?`)) return;
    await deleteAccount(account.id, account.email);
    setAccounts((prev) => prev.filter((a) => a.id !== account.id));
  }

  async function handlePlanChange(account: AdminAccount, plan: PlanLabel) {
    const days =
      plan === "weekly" ? 7 : plan === "monthly" ? 30 : plan === "yearly" ? 365 : plan === "free" ? 0 : 90;
    const renewalDue = plan === "free" ? undefined : Date.now() + days * 24 * 60 * 60 * 1000;
    await updateAccountPlan(account.id, plan, account.email, renewalDue);
    setAccounts((prev) => prev.map((a) => (a.id === account.id ? { ...a, plan, renewalDue } : a)));
  }

  async function handleAdjustDays(account: AdminAccount, daysDelta: number) {
    const base = account.renewalDue && account.renewalDue > Date.now() ? account.renewalDue : Date.now();
    const nextRenewal = base + daysDelta * 24 * 60 * 60 * 1000;
    const nextPlan: PlanLabel = nextRenewal <= Date.now() ? "free" : account.plan;
    await updateAccountPlan(
      account.id,
      nextPlan,
      account.email,
      nextPlan === "free" ? undefined : nextRenewal
    );
    setAccounts((prev) =>
      prev.map((a) =>
        a.id === account.id
          ? { ...a, plan: nextPlan, renewalDue: nextPlan === "free" ? undefined : nextRenewal }
          : a
      )
    );
  }

  async function runAdminAgent(promptText: string) {
    const q = promptText.trim();
    if (!q || agentBusy) return;
    setAgentInput("");
    setAgentMessages((prev) => [...prev, { role: "user", content: q }]);
    setAgentBusy(true);

    try {
      const lower = q.toLowerCase();

      // 1. Delete all <plan> users
      const deleteAllMatch = lower.match(/delete\s+(?:all\s+)?(free|weekly|monthly|termly|yearly)\s+users?/i);
      if (deleteAllMatch) {
        const targetPlan = deleteAllMatch[1]!.toLowerCase() as PlanLabel;
        const targets = accounts.filter((a) => a.plan === targetPlan);
        if (targets.length === 0) {
          setAgentMessages((prev) => [
            ...prev,
            { role: "assistant", content: `There are 0 accounts on the **${PLAN_LABELS[targetPlan]}** plan.` },
          ]);
          return;
        }
        for (const acc of targets) {
          await deleteAccount(acc.id, acc.email);
        }
        setAccounts((prev) => prev.filter((a) => a.plan !== targetPlan));
        setAgentMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: `Deleted **${targets.length}** ${PLAN_LABELS[targetPlan]} account(s): ${targets
              .map((t) => t.email || t.name)
              .join(", ")}.`,
          },
        ]);
        return;
      }

      // 2. Upgrade / downgrade specific email
      const emailMatch = q.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
      const planMatch = lower.match(/\b(free|weekly|monthly|termly|yearly|complete|term\s*pass|exam-pass)\b/);
      if (emailMatch && planMatch && /\b(upgrade|downgrade|change|set|make|reduce|increase|give)\b/i.test(lower)) {
        const targetEmail = emailMatch[0].toLowerCase();
        const rawPlan = planMatch[1]!.replace(/\s+/g, "");
        const targetPlan: PlanLabel =
          rawPlan === "complete" ? "yearly" : rawPlan === "termpass" ? "termly" : (rawPlan as PlanLabel);
        const targetAcc = accounts.find((a) => a.email.toLowerCase() === targetEmail);
        if (!targetAcc) {
          setAgentMessages((prev) => [
            ...prev,
            { role: "assistant", content: `No account found with email **${targetEmail}**.` },
          ]);
          return;
        }
        await handlePlanChange(targetAcc, targetPlan);
        setAgentMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: `Updated **${targetAcc.name}** (${targetAcc.email}) to **${PLAN_LABELS[targetPlan]} (${PLAN_PRICES[targetPlan]})**.`,
          },
        ]);
        return;
      }

      // 3. Show / filter accounts
      if (/\b(show|list|find|filter|who)\b/i.test(lower)) {
        const filterPlanMatch = lower.match(/\b(free|weekly|monthly|termly|yearly|paid|google|email)\b/);
        let matched = accounts;
        if (filterPlanMatch) {
          const k = filterPlanMatch[1]!;
          if (k === "paid") {
            matched = accounts.filter((a) => a.plan !== "free");
          } else if (k === "google" || k === "email") {
            matched = accounts.filter((a) => (a.role || "google").toLowerCase() === k);
          } else {
            const p = k as PlanLabel;
            matched = accounts.filter((a) => a.plan === p);
            setPlanFilter(p);
          }
        } else {
          setPlanFilter("all");
        }

        const listText =
          matched.length === 0
            ? "No matching accounts found."
            : `Found **${matched.length}** account(s):\n` +
              matched
                .slice(0, 20)
                .map((a) => `• **${a.name}** (${a.email || "no email"}) — ${PLAN_LABELS[a.plan]} · ${a.role || "Google"}`)
                .join("\n");
        setAgentMessages((prev) => [...prev, { role: "assistant", content: listText }]);
        return;
      }

      // 4. General AI query over live accounts summary
      const summary = accounts
        .slice(0, 50)
        .map((a) => `${a.name} | ${a.email} | plan=${a.plan} | auth=${a.role || "Google"}`)
        .join("\n");

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          stream: false,
          customInstruction:
            "You are the ExamGlow Admin AI Agent. Answer concisely using ONLY the live user database rows provided. Never invent accounts.",
          messages: [
            {
              role: "user",
              content: `Live accounts (${accounts.length} total):\n${summary || "(none)"}\n\nAdmin request: ${q}`,
            },
          ],
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { text?: string };
      setAgentMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.text || `There are currently **${accounts.length}** accounts (${paidCount} paid, ${accounts.length - paidCount} free).`,
        },
      ]);
    } catch {
      setAgentMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Could not complete that action. Please try again." },
      ]);
    } finally {
      setAgentBusy(false);
    }
  }

  const filtered = accounts.filter((a) => {
    const q = search.trim().toLowerCase();
    return (
      (!q || a.name.toLowerCase().includes(q) || a.email.toLowerCase().includes(q)) &&
      (planFilter === "all" || a.plan === planFilter)
    );
  });

  const activeCount = accounts.filter((a) => a.sessionActive).length;
  const paidCount = accounts.filter((a) => a.plan !== "free").length;

  return (
    <DashboardLayout crumbs={[{ label: "Admin" }]}>
      {emailTarget && <EmailModal account={emailTarget} onClose={() => setEmailTarget(null)} />}

      {!authed ? (
        <div className="flex min-h-[75dvh] items-center justify-center px-4">
          <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-7 shadow-xl">
            <div className="mb-6 text-center">
              <img src={logoMark} alt="ExamGlow" className="mx-auto mb-3 size-12 rounded-full" />
              <h1 className="text-xl font-bold text-foreground">ExamGlow Admin</h1>
              <p className="mt-1 text-xs text-muted-foreground">
                Enter admin password to manage users &amp; plans
              </p>
            </div>
            <form onSubmit={login} className="space-y-3.5">
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Admin password"
                autoFocus
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-[#FFD634]"
              />
              {authError && <p className="text-xs text-rose-500">Incorrect password.</p>}
              <button
                type="submit"
                className="w-full rounded-full bg-[#FFD634] py-3 text-sm font-bold text-zinc-950 hover:bg-amber-300 transition cursor-pointer"
              >
                Sign in
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[1200px] py-1">
          {/* Top Action Bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-foreground">Accounts &amp; Plans</h1>
              <p className="text-xs text-muted-foreground">
                Manage Google &amp; email users, plans, and subscriptions
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAgentOpen(true)}
                className="flex items-center gap-1.5 rounded-full bg-[#FFD634] px-4 py-2 text-xs font-bold text-zinc-950 shadow-xs hover:bg-amber-300 transition cursor-pointer"
              >
                <Bot className="size-3.5" />
                <span>Admin Agent</span>
              </button>
              <button
                type="button"
                onClick={load}
                disabled={loading}
                className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-50 cursor-pointer"
              >
                {loading ? <Loader2 className="size-3.5 animate-spin" /> : <RefreshCw className="size-3.5" />}
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={signOutAdmin}
                className="rounded-full border border-border bg-card px-3.5 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
              >
                Sign out
              </button>
            </div>
          </div>

          {/* Stats Row */}
          <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatCard value={accounts.length} label="Total accounts" dot="bg-violet-400" />
            <StatCard value={activeCount} label="Active sessions" dot="bg-emerald-400" />
            <StatCard value={paidCount} label="Paid subscribers" dot="bg-[#FFD634]" />
            <StatCard value={accounts.length - paidCount} label="Free plan users" dot="bg-zinc-400" />
          </div>

          {/* Search & Plan Filters */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or email…"
                className="w-full rounded-full border border-border bg-card py-2 pl-10 pr-4 text-xs text-foreground placeholder:text-muted-foreground outline-none focus:border-[#FFD634]"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-0.5">
              {(["all", ...PLANS] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlanFilter(p)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    planFilter === p
                      ? "bg-[#FFD634] text-zinc-950"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {p === "all" ? "All plans" : PLAN_LABELS[p]}
                </button>
              ))}
            </div>
          </div>

          {loadError && (
            <div className="mb-4 flex items-center gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-500">
              <AlertCircle className="size-4 shrink-0" />
              {loadError}
              <button type="button" onClick={load} className="ml-auto underline cursor-pointer">
                Retry
              </button>
            </div>
          )}

          {/* Table */}
          <div className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center gap-3 py-20 text-muted-foreground text-sm">
                <Loader2 className="size-5 animate-spin" />
                Loading accounts…
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Users className="mb-3 size-10 text-muted-foreground/50" />
                <p className="text-sm font-medium text-muted-foreground">
                  {accounts.length === 0
                    ? "No accounts yet — users appear here automatically after signing in."
                    : "No accounts match your search."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40 text-left">
                      <th className="py-3 pl-5 pr-3 text-xs font-semibold text-muted-foreground">User</th>
                      <th className="px-3 py-3 text-xs font-semibold text-muted-foreground">Plan</th>
                      <th className="px-3 py-3 text-xs font-semibold text-muted-foreground">Auth</th>
                      <th className="px-3 py-3 text-xs font-semibold text-muted-foreground">Session</th>
                      <th className="px-3 py-3 text-xs font-semibold text-muted-foreground">Signed in</th>
                      <th className="py-3 pl-3 pr-5 text-xs font-semibold text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((account) => (
                      <UserRow
                        key={account.id}
                        account={account}
                        onLogout={() => handleLogout(account.id)}
                        onDelete={() => handleDelete(account)}
                        onPlanChange={(plan) => handlePlanChange(account, plan)}
                        onAdjustDays={(daysDelta) => handleAdjustDays(account, daysDelta)}
                        onEmail={() => setEmailTarget(account)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Showing {filtered.length} of {accounts.length} accounts · Synced with ExamGlow Render PostgreSQL
          </p>
        </div>
      )}

      {/* Right Slide-Out Admin AI Agent */}
      {agentOpen && (
        <div className="fixed inset-0 z-[150] flex justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150"
            onClick={() => setAgentOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full sm:w-[400px] flex-col border-l border-border bg-card text-foreground shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-xl bg-[#FFD634] text-zinc-950">
                  <Sparkles className="size-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-foreground">Admin AI Agent</h3>
                  <p className="text-[11px] text-muted-foreground">Manage users &amp; plans by chat</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAgentOpen(false)}
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {agentMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-[#1d4ed8] text-white"
                        : "border border-border bg-muted/50 text-foreground"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {agentBusy && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="size-3.5 animate-spin" />
                  <span>Working…</span>
                </div>
              )}
            </div>

            <div className="border-t border-border p-3 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {["Show all free users", "Show paid users", "Delete all free users"].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => void runAdminAgent(chip)}
                    className="rounded-full border border-border bg-muted/50 px-2.5 py-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void runAdminAgent(agentInput);
                }}
                className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5"
              >
                <input
                  value={agentInput}
                  onChange={(e) => setAgentInput(e.target.value)}
                  placeholder="Ask Admin Agent…"
                  className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none"
                />
                <button
                  type="submit"
                  disabled={!agentInput.trim() || agentBusy}
                  className="flex size-7 items-center justify-center rounded-full bg-[#FFD634] text-zinc-950 hover:bg-amber-300 disabled:opacity-40 cursor-pointer"
                >
                  <ArrowUp className="size-3.5" />
                </button>
              </form>
            </div>
          </aside>
        </div>
      )}
    </DashboardLayout>
  );
}

function StatCard({ value, label, dot }: { value: number; label: string; dot: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-2.5">
        <span className={`size-2.5 rounded-full ${dot}`} />
        <span className="text-2xl font-bold text-foreground">{value}</span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
