import { createFileRoute, Link } from "@tanstack/react-router";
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
  ArrowLeft,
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
      <div className="relative w-full max-w-lg rounded-2xl border border-zinc-800 bg-[#1c1c1f] text-zinc-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
          <div>
            <p className="text-sm font-semibold">Send email to {account.name}</p>
            <p className="text-xs text-zinc-400">{account.email}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="space-y-3 p-5">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Subject</label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject line…"
              className="w-full rounded-xl border border-zinc-800 bg-[#121214] px-4 py-2.5 text-sm text-white outline-none focus:border-[#FFD634]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Message</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={5}
              placeholder="Write your message…"
              className="w-full resize-none rounded-xl border border-zinc-800 bg-[#121214] px-4 py-2.5 text-sm text-white outline-none focus:border-[#FFD634]"
            />
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-zinc-800 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800 cursor-pointer"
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
  free: "bg-zinc-800 text-zinc-300 border border-zinc-700/80",
  weekly: "bg-sky-500/15 text-sky-300 border border-sky-500/30",
  monthly: "bg-violet-500/15 text-violet-300 border border-violet-500/30",
  termly: "bg-[#FFD634]/15 text-[#FFD634] border border-[#FFD634]/30",
  yearly: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
  "exam-pass": "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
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
      const menuHeight = 230;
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
            className="fixed z-[190] w-48 overflow-hidden rounded-2xl border border-zinc-700/80 bg-[#1c1c1f] p-1.5 shadow-2xl"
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
                      : "text-zinc-200 hover:bg-zinc-800"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {p !== "free" && <Crown className={`size-3 ${active ? "text-zinc-950" : "text-[#FFD634]"}`} />}
                    {PLAN_LABELS[p]}
                  </span>
                  <span className={active ? "text-zinc-900" : "text-zinc-400"}>{PLAN_PRICES[p]}</span>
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
    <tr className="border-b border-zinc-800/80 transition-colors hover:bg-zinc-800/35">
      <td className="py-3.5 pl-5 pr-3">
        <div className="flex items-center gap-3">
          <img
            src={account.picture || logoMark}
            alt={account.name}
            referrerPolicy="no-referrer"
            width={36}
            height={36}
            className="size-9 shrink-0 rounded-full object-cover ring-1 ring-zinc-700"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{account.name}</p>
            <p className="truncate text-xs text-zinc-400">{account.email || "—"}</p>
          </div>
        </div>
      </td>

      <td className="px-3 py-3.5">
        <PlanSelector plan={account.plan} onChange={onPlanChange} />
        {account.plan !== "free" && (
          <div className="mt-1.5 flex items-center gap-1 text-[10px] text-zinc-400">
            <span>
              {account.renewalDue
                ? `Exp ${new Date(account.renewalDue).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`
                : "Active"}
            </span>
            <button
              type="button"
              onClick={() => onAdjustDays(7)}
              className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-semibold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
              title="Add 7 days"
            >
              +7d
            </button>
            <button
              type="button"
              onClick={() => onAdjustDays(30)}
              className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-semibold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
              title="Add 30 days"
            >
              +30d
            </button>
            <button
              type="button"
              onClick={() => onAdjustDays(-7)}
              className="rounded-md bg-rose-500/15 px-1.5 py-0.5 font-semibold text-rose-300 hover:bg-rose-500/25 cursor-pointer"
              title="Reduce 7 days"
            >
              -7d
            </button>
          </div>
        )}
      </td>

      <td className="px-3 py-3.5 text-xs text-zinc-300">
        <span className="rounded-full bg-zinc-800 px-2.5 py-1 text-[11px] font-medium text-zinc-300">
          {account.role || "Google"}
        </span>
        {account.goal && <p className="mt-1 text-[11px] text-zinc-500">{account.goal}</p>}
      </td>

      <td className="px-3 py-3.5">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
            account.sessionActive
              ? "bg-emerald-500/15 text-emerald-300"
              : "bg-zinc-800 text-zinc-400"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${account.sessionActive ? "bg-emerald-400" : "bg-zinc-500"}`}
          />
          {account.sessionActive ? "Active" : "Signed out"}
        </span>
      </td>

      <td className="px-3 py-3.5 text-xs text-zinc-400">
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
            className="flex size-8 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-zinc-800 hover:text-white cursor-pointer"
          >
            <Mail className="size-4" />
          </button>
          {account.sessionActive && (
            <button
              type="button"
              title="Force sign out"
              onClick={handleLogout}
              disabled={busy}
              className="flex size-8 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-amber-500/15 hover:text-amber-300 disabled:opacity-40 cursor-pointer"
            >
              {busy ? <Loader2 className="size-4 animate-spin" /> : <LogOut className="size-4" />}
            </button>
          )}
          <button
            type="button"
            title="Delete account"
            onClick={handleDelete}
            disabled={busy}
            className="flex size-8 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-rose-500/15 hover:text-rose-400 disabled:opacity-40 cursor-pointer"
          >
            {busy ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
          </button>
        </div>
      </td>
    </tr>
  );
}

function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState(false);

  const [accounts, setAccounts] = useState<AdminAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<PlanLabel | "all">("all");
  const [emailTarget, setEmailTarget] = useState<AdminAccount | null>(null);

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
    } else {
      setAuthError(true);
    }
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

  const filtered = accounts.filter((a) => {
    const q = search.trim().toLowerCase();
    return (
      (!q || a.name.toLowerCase().includes(q) || a.email.toLowerCase().includes(q)) &&
      (planFilter === "all" || a.plan === planFilter)
    );
  });

  const activeCount = accounts.filter((a) => a.sessionActive).length;
  const paidCount = accounts.filter((a) => a.plan !== "free").length;

  if (!authed) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#121214] px-4 text-zinc-100">
        <div className="w-full max-w-sm rounded-3xl border border-zinc-800 bg-[#1c1c1f] p-7 shadow-2xl">
          <div className="mb-6 text-center">
            <img src={logoMark} alt="ExamGlow" className="mx-auto mb-3 size-12 rounded-full" />
            <h1 className="text-xl font-bold text-white">ExamGlow Admin</h1>
            <p className="mt-1 text-xs text-zinc-400">Enter admin password to manage users &amp; plans</p>
          </div>
          <form onSubmit={login} className="space-y-3.5">
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Admin password"
              autoFocus
              className="w-full rounded-xl border border-zinc-700 bg-[#121214] px-4 py-3 text-sm text-white outline-none focus:border-[#FFD634]"
            />
            {authError && <p className="text-xs text-rose-400">Incorrect password.</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-[#FFD634] py-3 text-sm font-bold text-zinc-950 hover:bg-amber-300 transition cursor-pointer"
            >
              Sign in
            </button>
          </form>
          <p className="mt-5 text-center text-xs text-zinc-500">
            <Link to="/home" className="hover:text-zinc-300 underline">
              Back to ExamGlow
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {emailTarget && <EmailModal account={emailTarget} onClose={() => setEmailTarget(null)} />}

      <div className="min-h-dvh bg-[#121214] text-zinc-100">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-zinc-800/80 bg-[#18181b]/90 px-5 backdrop-blur">
          <Link to="/home" className="flex shrink-0 items-center gap-2.5 text-white">
            <img src={logoMark} alt="ExamGlow" className="size-7 rounded-full" />
            <span className="text-sm font-bold tracking-tight">ExamGlow</span>
            <span className="rounded-full bg-[#FFD634]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FFD634]">
              Admin
            </span>
          </Link>
          <div className="flex-1" />
          <Link
            to="/home"
            className="hidden sm:flex items-center gap-1.5 rounded-full border border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
          >
            <ArrowLeft className="size-3.5" />
            Dashboard
          </Link>
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="flex items-center gap-1.5 rounded-full border border-zinc-700 bg-[#1c1c1f] px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800 disabled:opacity-50 cursor-pointer"
          >
            {loading ? <Loader2 className="size-3.5 animate-spin" /> : <RefreshCw className="size-3.5" />}
            Refresh
          </button>
          <button
            type="button"
            onClick={() => setAuthed(false)}
            className="text-xs text-zinc-400 hover:text-white cursor-pointer"
          >
            Lock
          </button>
        </header>

        <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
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
              <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or email…"
                className="w-full rounded-full border border-zinc-800 bg-[#1c1c1f] py-2 pl-10 pr-4 text-xs text-white placeholder:text-zinc-500 outline-none focus:border-[#FFD634]"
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
                      : "border border-zinc-800 bg-[#1c1c1f] text-zinc-300 hover:bg-zinc-800"
                  }`}
                >
                  {p === "all" ? "All plans" : PLAN_LABELS[p]}
                </button>
              ))}
            </div>
          </div>

          {loadError && (
            <div className="mb-4 flex items-center gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
              <AlertCircle className="size-4 shrink-0" />
              {loadError}
              <button type="button" onClick={load} className="ml-auto underline cursor-pointer">
                Retry
              </button>
            </div>
          )}

          {/* Table */}
          <div className="rounded-2xl border border-zinc-800 bg-[#1c1c1f] shadow-xl overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center gap-3 py-20 text-zinc-400 text-sm">
                <Loader2 className="size-5 animate-spin" />
                Loading accounts…
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Users className="mb-3 size-10 text-zinc-600" />
                <p className="text-sm font-medium text-zinc-400">
                  {accounts.length === 0
                    ? "No accounts yet — users appear here automatically after signing in."
                    : "No accounts match your search."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-zinc-800 bg-[#18181b] text-left">
                      <th className="py-3 pl-5 pr-3 text-xs font-semibold text-zinc-400">User</th>
                      <th className="px-3 py-3 text-xs font-semibold text-zinc-400">Plan</th>
                      <th className="px-3 py-3 text-xs font-semibold text-zinc-400">Auth</th>
                      <th className="px-3 py-3 text-xs font-semibold text-zinc-400">Session</th>
                      <th className="px-3 py-3 text-xs font-semibold text-zinc-400">Signed in</th>
                      <th className="py-3 pl-3 pr-5 text-xs font-semibold text-zinc-400">Actions</th>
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

          <p className="mt-4 text-xs text-zinc-500">
            Showing {filtered.length} of {accounts.length} accounts · Synced with ExamGlow Render PostgreSQL
          </p>
        </main>
      </div>
    </>
  );
}

function StatCard({ value, label, dot }: { value: number; label: string; dot: string }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-[#1c1c1f] p-5">
      <div className="flex items-center gap-2.5">
        <span className={`size-2.5 rounded-full ${dot}`} />
        <span className="text-2xl font-bold text-white">{value}</span>
      </div>
      <p className="mt-1 text-xs text-zinc-400">{label}</p>
    </div>
  );
}
