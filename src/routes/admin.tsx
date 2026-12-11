import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, useCallback, useRef } from "react";
import {
  Users,
  Crown,
  UserCheck,
  DollarSign,
  Bot,
  RefreshCw,
  LogOut,
  ArrowLeft,
  Mail,
  Trash2,
  Search,
  X,
  Send,
  ChevronDown,
  Loader2,
  AlertCircle,
  Sparkles,
  ArrowUp,
  Menu,
} from "lucide-react";

import logoMark from "@/assets/logo-mark.png";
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

type AdminSection = "all" | "paid" | "free" | "revenue";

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
                    active ? "bg-[#FFD634] text-zinc-950 font-bold" : "text-foreground hover:bg-muted"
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
            >
              +7d
            </button>
            <button
              type="button"
              onClick={() => onAdjustDays(30)}
              className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-semibold text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
            >
              +30d
            </button>
            <button
              type="button"
              onClick={() => onAdjustDays(-7)}
              className="rounded-md bg-rose-500/15 px-1.5 py-0.5 font-semibold text-rose-600 dark:text-rose-300 hover:bg-rose-500/25 cursor-pointer"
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

type AgentAction = {
  type: "set_plan" | "adjust_days" | "delete" | "filter";
  email?: string;
  plan?: PlanLabel;
  days?: number;
  query?: string;
};

type AgentMessage = {
  role: "user" | "assistant";
  content: string;
  actionsApplied?: string[];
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

  const [section, setSection] = useState<AdminSection>("all");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [accounts, setAccounts] = useState<AdminAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<PlanLabel | "all">("all");
  const [emailTarget, setEmailTarget] = useState<AdminAccount | null>(null);

  // Full-Agentic Admin AI (Right Slide-Out)
  const [agentOpen, setAgentOpen] = useState(false);
  const [agentInput, setAgentInput] = useState("");
  const [agentBusy, setAgentBusy] = useState(false);
  const [agentMessages, setAgentMessages] = useState<AgentMessage[]>([
    {
      role: "assistant",
      content:
        'I am your **ExamGlow Admin Agent**. I can inspect accounts and execute real database changes.\n\nTry: `"delete all free users"`, `"upgrade user@gmail.com to yearly"`, `"give user@gmail.com +30 days"`, or `"show all paid users"`.',
    },
  ]);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      setAccounts(await fetchAccounts());
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : "Failed to load accounts");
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

  async function executeAgentActions(actions: AgentAction[], currentAccounts: AdminAccount[]) {
    const applied: string[] = [];
    let working = [...currentAccounts];

    for (const act of actions) {
      if (act.type === "filter") {
        if (act.plan) {
          setSection(act.plan === "free" ? "free" : "all");
          setPlanFilter(act.plan);
          applied.push(`Filtered by ${PLAN_LABELS[act.plan]}`);
        }
        if (typeof act.query === "string") {
          setSearch(act.query);
          applied.push(`Search: "${act.query}"`);
        }
      } else if (act.type === "set_plan" && act.plan) {
        const targets = act.email
          ? working.filter((a) => a.email.toLowerCase() === act.email!.toLowerCase())
          : [];
        for (const acc of targets) {
          await handlePlanChange(acc, act.plan);
          applied.push(`${acc.email} → ${PLAN_LABELS[act.plan]}`);
        }
      } else if (act.type === "adjust_days" && typeof act.days === "number") {
        const targets = act.email
          ? working.filter((a) => a.email.toLowerCase() === act.email!.toLowerCase())
          : [];
        for (const acc of targets) {
          await handleAdjustDays(acc, act.days);
          applied.push(`${acc.email} (${act.days >= 0 ? "+" : ""}${act.days}d)`);
        }
      } else if (act.type === "delete") {
        const targets = act.email
          ? working.filter((a) => a.email.toLowerCase() === act.email!.toLowerCase())
          : act.plan
            ? working.filter((a) => a.plan === act.plan)
            : [];
        for (const acc of targets) {
          await deleteAccount(acc.id, acc.email);
          working = working.filter((w) => w.id !== acc.id);
          applied.push(`Deleted ${acc.email || acc.name}`);
        }
        setAccounts(working);
      }
    }
    return applied;
  }

  async function runAdminAgent(promptText: string) {
    const q = promptText.trim();
    if (!q || agentBusy) return;
    setAgentInput("");
    setAgentMessages((prev) => [...prev, { role: "user", content: q }]);
    setAgentBusy(true);

    try {
      const accountSnapshot = accounts.slice(0, 60).map((a) => ({
        name: a.name,
        email: a.email,
        plan: a.plan,
        auth: a.role || "Google",
        renewalDue: a.renewalDue ? new Date(a.renewalDue).toISOString().slice(0, 10) : null,
      }));

      const systemAgentPrompt = `You are the ExamGlow Admin AI Agent with full authority to inspect and modify user accounts.
You MUST respond with valid JSON only (no markdown fences) in this exact shape:
{
  "actions": [
    { "type": "set_plan", "email": "user@example.com", "plan": "free|weekly|monthly|termly|yearly|exam-pass" },
    { "type": "adjust_days", "email": "user@example.com", "days": 30 },
    { "type": "delete", "email": "user@example.com" },
    { "type": "delete", "plan": "free" },
    { "type": "filter", "plan": "free", "query": "" }
  ],
  "reply": "Clear concise summary of what you found or executed."
}
Rules:
- Only include actions in "actions" that the admin actually requested. If it's just a question, return "actions": [].
- For bulk deletes like "delete all free users", emit {"type":"delete","plan":"free"}.
- For specific user plan changes, match their exact email from the live database below.
- Never invent accounts not present in the live database.`;

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          stream: false,
          customInstruction: systemAgentPrompt,
          messages: [
            {
              role: "user",
              content: `Live accounts (${accounts.length} total):\n${JSON.stringify(accountSnapshot)}\n\nAdmin command: ${q}`,
            },
          ],
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { text?: string };
      const rawText = (data.text || "").trim();
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          const parsed = JSON.parse(jsonMatch[0]) as { actions?: AgentAction[]; reply?: string };
          const applied = Array.isArray(parsed.actions)
            ? await executeAgentActions(parsed.actions, accounts)
            : [];
          setAgentMessages((prev) => [
            ...prev,
            {
              role: "assistant",
              content: parsed.reply || "Done.",
              ...(applied.length > 0 ? { actionsApplied: applied } : {}),
            },
          ]);
          return;
        } catch {}
      }

      setAgentMessages((prev) => [
        ...prev,
        { role: "assistant", content: rawText || "Action completed." },
      ]);
    } catch {
      setAgentMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Could not complete that request. Please try again." },
      ]);
    } finally {
      setAgentBusy(false);
    }
  }

  const paidAccounts = accounts.filter((a) => a.plan !== "free");
  const freeAccounts = accounts.filter((a) => a.plan === "free");

  const filtered = accounts.filter((a) => {
    if (section === "paid" && a.plan === "free") return false;
    if (section === "free" && a.plan !== "free") return false;
    const q = search.trim().toLowerCase();
    return (
      (!q || a.name.toLowerCase().includes(q) || a.email.toLowerCase().includes(q)) &&
      (planFilter === "all" || a.plan === planFilter)
    );
  });

  if (!authed) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background px-4">
        <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-7 shadow-xl">
          <div className="mb-6 text-center">
            <img src={logoMark} alt="ExamGlow" className="mx-auto mb-3 size-12 rounded-full" />
            <h1 className="text-xl font-bold text-foreground">ExamGlow Admin</h1>
            <p className="mt-1 text-xs text-muted-foreground">Enter admin password to continue</p>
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
    );
  }

  const renderSidebarContent = (mobile = false) => (
    <aside
      className={
        mobile
          ? "flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground"
          : "app-sidebar hidden md:flex shrink-0 flex-col w-60"
      }
    >
      <div className="flex h-14 items-center justify-between px-4">
        <Link to="/admin" className="flex items-center gap-2.5">
          <img src={logoMark} alt="ExamGlow" className="size-8 rounded-full" />
          <span className="text-[15px] font-bold tracking-tight">ExamGlow</span>
          <span className="rounded-full bg-[#FFD634]/20 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-600 dark:text-[#FFD634]">
            Admin
          </span>
        </Link>
        {mobile && (
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="rounded-lg p-1 text-muted-foreground hover:bg-muted cursor-pointer"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
        <div>
          <p className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-sidebar-muted">
            Users
          </p>
          <div className="space-y-0.5">
            <button
              type="button"
              onClick={() => {
                setSection("all");
                setPlanFilter("all");
                if (mobile) setMobileNavOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-[13px] font-medium transition cursor-pointer ${
                section === "all"
                  ? "bg-sidebar-hover text-foreground font-semibold"
                  : "text-sidebar-muted hover:bg-sidebar-hover hover:text-foreground"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Users className="size-4" />
                <span>All Accounts</span>
              </span>
              <span className="text-[11px] opacity-70">{accounts.length}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSection("paid");
                setPlanFilter("all");
                if (mobile) setMobileNavOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-[13px] font-medium transition cursor-pointer ${
                section === "paid"
                  ? "bg-sidebar-hover text-foreground font-semibold"
                  : "text-sidebar-muted hover:bg-sidebar-hover hover:text-foreground"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Crown className="size-4 text-amber-500" />
                <span>Paid Users</span>
              </span>
              <span className="text-[11px] opacity-70">{paidAccounts.length}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSection("free");
                setPlanFilter("all");
                if (mobile) setMobileNavOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-[13px] font-medium transition cursor-pointer ${
                section === "free"
                  ? "bg-sidebar-hover text-foreground font-semibold"
                  : "text-sidebar-muted hover:bg-sidebar-hover hover:text-foreground"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <UserCheck className="size-4" />
                <span>Free Users</span>
              </span>
              <span className="text-[11px] opacity-70">{freeAccounts.length}</span>
            </button>
          </div>
        </div>

        <div>
          <p className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-sidebar-muted">
            Controls
          </p>
          <div className="space-y-0.5">
            <button
              type="button"
              onClick={() => {
                setSection("revenue");
                if (mobile) setMobileNavOpen(false);
              }}
              className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium transition cursor-pointer ${
                section === "revenue"
                  ? "bg-sidebar-hover text-foreground font-semibold"
                  : "text-sidebar-muted hover:bg-sidebar-hover hover:text-foreground"
              }`}
            >
              <DollarSign className="size-4" />
              <span>Plans &amp; Revenue</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAgentOpen(true);
                if (mobile) setMobileNavOpen(false);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-sidebar-muted hover:bg-sidebar-hover hover:text-foreground transition cursor-pointer"
            >
              <Bot className="size-4 text-[#FFD634]" />
              <span>Admin AI Agent</span>
            </button>

            <button
              type="button"
              onClick={() => {
                void load();
                if (mobile) setMobileNavOpen(false);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-sidebar-muted hover:bg-sidebar-hover hover:text-foreground transition cursor-pointer"
            >
              <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
              <span>Sync Database</span>
            </button>
          </div>
        </div>

        <div>
          <p className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-sidebar-muted">
            Navigation
          </p>
          <div className="space-y-0.5">
            <Link
              to="/home"
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-sidebar-muted hover:bg-sidebar-hover hover:text-foreground transition"
            >
              <ArrowLeft className="size-4" />
              <span>Back to ExamGlow</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <button
          type="button"
          onClick={signOutAdmin}
          className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-rose-500 hover:bg-rose-500/10 transition cursor-pointer"
        >
          <LogOut className="size-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-dvh overflow-hidden app-frame">
      {emailTarget && <EmailModal account={emailTarget} onClose={() => setEmailTarget(null)} />}

      {renderSidebarContent(false)}

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileNavOpen(false)} />
          <div className="relative z-10">{renderSidebarContent(true)}</div>
        </div>
      )}

      <main className="app-panel min-w-0 flex-1 overflow-y-auto">
        {/* Clean Top Bar */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border/60 bg-background/80 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted md:hidden cursor-pointer"
            >
              <Menu className="size-4" />
            </button>
            <span>
              {section === "all"
                ? "All Accounts"
                : section === "paid"
                  ? "Paid Users"
                  : section === "free"
                    ? "Free Users"
                    : "Plans & Revenue"}
            </span>
          </div>
        </header>

        <div className="mx-auto max-w-[1200px] px-4 pb-20 pt-5 sm:px-6 lg:px-8">
          {section === "revenue" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PLANS.map((p) => {
                const count = accounts.filter((a) => a.plan === p).length;
                return (
                  <div key={p} className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-foreground">{PLAN_LABELS[p]}</span>
                      <span className="text-xs font-semibold text-muted-foreground">{PLAN_PRICES[p]}</span>
                    </div>
                    <p className="mt-3 text-3xl font-bold text-foreground">{count}</p>
                    <p className="mt-1 text-xs text-muted-foreground">registered account(s)</p>
                  </div>
                );
              })}
            </div>
          ) : (
            <>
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
                        : "No accounts match your filter."}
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
                Showing {filtered.length} of {accounts.length} accounts · Synced with Render PostgreSQL
              </p>
            </>
          )}
        </div>
      </main>

      {/* Bottom-Right Admin Agent Trigger */}
      <button
        type="button"
        onClick={() => setAgentOpen(true)}
        aria-label="Open Admin AI Agent"
        className="fixed bottom-5 right-5 z-40 flex size-12 items-center justify-center rounded-full bg-[#FFD634] text-zinc-950 shadow-xl hover:scale-105 hover:bg-amber-300 transition cursor-pointer"
      >
        <Bot className="size-5" />
      </button>

      {/* Right Slide-Out Full-Agentic Admin AI */}
      {agentOpen && (
        <div className="fixed inset-0 z-[150] flex justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150"
            onClick={() => setAgentOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full sm:w-[410px] flex-col border-l border-border bg-card text-foreground shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-xl bg-[#FFD634] text-zinc-950">
                  <Sparkles className="size-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-foreground">Admin AI Agent</h3>
                  <p className="text-[11px] text-muted-foreground">Full agentic database control</p>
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
                <div key={idx} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-[#1d4ed8] text-white"
                        : "border border-border bg-muted/50 text-foreground"
                    }`}
                  >
                    {m.content}
                  </div>
                  {m.actionsApplied && m.actionsApplied.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1 max-w-[88%]">
                      {m.actionsApplied.map((a, k) => (
                        <span
                          key={k}
                          className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-300"
                        >
                          ✓ {a}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {agentBusy && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="size-3.5 animate-spin" />
                  <span>Executing…</span>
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
                  placeholder="Command Admin Agent…"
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
    </div>
  );
}
