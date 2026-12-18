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
  ArrowUp,
  Menu,
  SquarePen,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  Image as ImageIcon,
} from "lucide-react";

import logoMark from "@/assets/logo-mark.png";
import { AdminTopicImages } from "@/components/admin-topic-images";
import { MessageResponse } from "@/components/ai-elements/message";
import { cleanUnnecessaryDollars } from "@/lib/ai-router";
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

const ADMIN_PASSWORD = "Yumna";
const ADMIN_AUTH_KEY = "examglow.admin_authed";
const PLANS = Object.keys(PLAN_LABELS) as PlanLabel[];

type AdminSection = "all" | "paid" | "free" | "revenue" | "images";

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
      <div className="absolute inset-0 bg-black/75 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-2xl border border-zinc-800 bg-[#18181b] text-zinc-100 shadow-2xl">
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
              className="w-full rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-2.5 text-sm text-white outline-none focus:border-pink-500"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">Message</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={5}
              placeholder="Write your message…"
              className="w-full resize-none rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-2.5 text-sm text-white outline-none focus:border-pink-500"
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
            className="flex items-center gap-2 rounded-full bg-pink-500 px-4 py-2 text-xs font-bold text-white hover:bg-pink-400 disabled:opacity-50 cursor-pointer"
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
  free: "bg-zinc-800 text-zinc-300 border border-zinc-700",
  weekly: "bg-sky-500/15 text-sky-300 border border-sky-500/30",
  monthly: "bg-violet-500/15 text-violet-300 border border-violet-500/30",
  termly: "bg-pink-500/15 text-pink-300 border border-pink-500/30",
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
            className="fixed z-[190] w-48 overflow-hidden rounded-2xl border border-zinc-700 bg-[#18181b] p-1.5 shadow-2xl"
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
                    active ? "bg-pink-500 text-white font-bold" : "text-zinc-200 hover:bg-zinc-800"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {p !== "free" && <Crown className={`size-3 ${active ? "text-white" : "text-pink-400"}`} />}
                    {PLAN_LABELS[p]}
                  </span>
                  <span className={active ? "text-pink-100" : "text-zinc-400"}>{PLAN_PRICES[p]}</span>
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
    <tr className="border-b border-zinc-800/80 transition-colors hover:bg-zinc-800/40">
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
            <p className="truncate text-sm font-semibold text-zinc-100">{account.name}</p>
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
            >
              +7d
            </button>
            <button
              type="button"
              onClick={() => onAdjustDays(30)}
              className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-semibold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
            >
              +30d
            </button>
            <button
              type="button"
              onClick={() => onAdjustDays(-7)}
              className="rounded-md bg-rose-500/15 px-1.5 py-0.5 font-semibold text-rose-300 hover:bg-rose-500/25 cursor-pointer"
            >
              -7d
            </button>
          </div>
        )}
      </td>

      <td className="px-3 py-3.5 text-xs text-zinc-300">
        <span className="rounded-full bg-zinc-800 px-2.5 py-1 text-[11px] font-medium text-zinc-200">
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
              className="flex size-8 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-pink-500/15 hover:text-pink-400 disabled:opacity-40 cursor-pointer"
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

type AgentAction = {
  type: "set_plan" | "adjust_days" | "delete" | "filter";
  email?: string;
  plan?: PlanLabel;
  days?: number;
  query?: string;
};

type AgentMessage = {
  id: string;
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

  // Right-Panel Full-Agentic Admin AI (matches ExamGlowAiDrawer UI)
  const [agentOpen, setAgentOpen] = useState(false);
  const [drawerWidth, setDrawerWidth] = useState(400);
  const [agentInput, setAgentInput] = useState("");
  const [agentBusy, setAgentBusy] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [agentMessages, setAgentMessages] = useState<AgentMessage[]>([
    {
      id: "init-1",
      role: "assistant",
      content:
        'Ready to help. Ask me about any user or tell me to run actions like `"show all free users"`, `"delete all free users"`, `"upgrade user@gmail.com to yearly"`, or `"give user@gmail.com +30 days"`.',
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [agentMessages, agentBusy]);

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
          applied.push(`Filtered: ${PLAN_LABELS[act.plan]}`);
        }
        if (typeof act.query === "string") {
          setSearch(act.query);
          if (act.query) applied.push(`Search: ${act.query}`);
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
    setAgentMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", content: q }]);
    setAgentBusy(true);

    try {
      const accountSnapshot = accounts.slice(0, 60).map((a) => ({
        id: a.id,
        name: a.name,
        email: a.email,
        plan: a.plan,
        price: PLAN_PRICES[a.plan],
        auth: a.role || "Google",
        sessionActive: a.sessionActive,
        signedInAt: a.signedInAt,
        renewalDue: a.renewalDue ? new Date(a.renewalDue).toISOString() : null,
        orderId: a.orderId || null,
        chatSessionsCount: Array.isArray(a.userData?.chatSessions) ? a.userData.chatSessions.length : 0,
        notesCount: Array.isArray(a.userData?.notes) ? a.userData.notes.length : 0,
        customPersona: a.userData?.yumnaPersona || null,
        syllabusChaptersMastered: a.userData?.syllabusProgress
          ? Object.keys(a.userData.syllabusProgress).length
          : 0,
      }));

      const systemAgentPrompt = `You are the ExamGlow Admin AI Agent with full authority to inspect and modify user accounts.
You MUST respond with valid JSON only (no markdown code fences around the JSON) in this exact shape:
{
  "actions": [
    { "type": "set_plan", "email": "user@example.com", "plan": "free|weekly|monthly|termly|yearly|exam-pass" },
    { "type": "adjust_days", "email": "user@example.com", "days": 30 },
    { "type": "delete", "email": "user@example.com" },
    { "type": "delete", "plan": "free" },
    { "type": "filter", "plan": "free", "query": "" }
  ],
  "reply": "Direct conversational answer with full details."
}
Rules:
- NEVER start your reply with a markdown heading (#, ##, ###). Just answer directly in clear prose or bullet points.
- You have FULL account data in the JSON below (including exact signedInAt timestamp, sessionActive, plan, price, auth, renewalDue, orderId, chatSessionsCount, notesCount, customPersona, syllabusChaptersMastered). Answer questions using ALL relevant fields.
- Only include actions in "actions" that the admin actually requested. For read-only questions, return "actions": [].
- For bulk deletes like "delete all free users", emit {"type":"delete","plan":"free"}.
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
              id: `a-${Date.now()}`,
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
        { id: `a-${Date.now()}`, role: "assistant", content: rawText || "Action completed." },
      ]);
    } catch {
      setAgentMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: "Could not complete that request. Please try again." },
      ]);
    } finally {
      setAgentBusy(false);
    }
  }

  function handleResizeMouseDown(e: React.MouseEvent) {
    e.preventDefault();
    const startX = e.clientX;
    const startW = drawerWidth;
    const onMove = (ev: MouseEvent) => {
      const next = Math.min(720, Math.max(320, startW + (startX - ev.clientX)));
      setDrawerWidth(next);
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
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
      <div className="dark flex min-h-dvh items-center justify-center bg-[#09090b] px-4 text-zinc-100">
        <div className="w-full max-w-sm rounded-3xl border border-zinc-800 bg-[#18181b] p-7 shadow-2xl">
          <div className="mb-6 text-center">
            <img src={logoMark} alt="ExamGlow" className="mx-auto mb-3 size-12 rounded-full" />
            <h1 className="text-xl font-bold text-white">ExamGlow Admin</h1>
            <p className="mt-1 text-xs text-zinc-400">Enter admin password to continue</p>
          </div>
          <form onSubmit={login} className="space-y-3.5">
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Admin password"
              autoFocus
              className="w-full rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-3 text-sm text-white outline-none focus:border-pink-500"
            />
            {authError && <p className="text-xs text-rose-400">Incorrect password.</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-pink-500 py-3 text-sm font-bold text-white hover:bg-pink-400 transition cursor-pointer"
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
          ? "flex h-full w-64 flex-col bg-[#121214] text-zinc-100"
          : "app-sidebar hidden md:flex shrink-0 flex-col w-60 bg-[#121214] text-zinc-100"
      }
    >
      <div className="flex h-14 items-center justify-between px-4">
        <Link to="/admin" className="flex items-center gap-2.5">
          <img src={logoMark} alt="ExamGlow" className="size-8 rounded-full" />
          <span className="text-[15px] font-bold tracking-tight text-white">ExamGlow</span>
          <span className="rounded-full bg-pink-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-pink-400">
            Admin
          </span>
        </Link>
        {mobile && (
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 cursor-pointer"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
        <div>
          <p className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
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
                  ? "bg-zinc-800/90 text-white font-semibold"
                  : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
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
                  ? "bg-zinc-800/90 text-white font-semibold"
                  : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Crown className="size-4 text-pink-400" />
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
                  ? "bg-zinc-800/90 text-white font-semibold"
                  : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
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
          <p className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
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
                  ? "bg-zinc-800/90 text-white font-semibold"
                  : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
              }`}
            >
              <DollarSign className="size-4" />
              <span>Plans &amp; Revenue</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSection("images");
                if (mobile) setMobileNavOpen(false);
              }}
              className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium transition cursor-pointer ${
                section === "images"
                  ? "bg-zinc-800/90 text-white font-semibold"
                  : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
              }`}
            >
              <ImageIcon className="size-4 text-pink-400" />
              <span>Topic Images</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAgentOpen(true);
                if (mobile) setMobileNavOpen(false);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100 transition cursor-pointer"
            >
              <Bot className="size-4 text-pink-400" />
              <span>Admin AI Agent</span>
            </button>

            <button
              type="button"
              onClick={() => {
                void load();
                if (mobile) setMobileNavOpen(false);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100 transition cursor-pointer"
            >
              <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
              <span>Sync Database</span>
            </button>
          </div>
        </div>

        <div>
          <p className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            Navigation
          </p>
          <div className="space-y-0.5">
            <Link
              to="/home"
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100 transition"
            >
              <ArrowLeft className="size-4" />
              <span>Back to ExamGlow</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="border-t border-zinc-800 p-3">
        <button
          type="button"
          onClick={signOutAdmin}
          className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
        >
          <LogOut className="size-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );

  const isExpanded = drawerWidth > 500;

  return (
    <div className="dark flex h-dvh overflow-hidden app-frame bg-[#121214] text-zinc-100">
      {emailTarget && <EmailModal account={emailTarget} onClose={() => setEmailTarget(null)} />}

      {renderSidebarContent(false)}

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileNavOpen(false)} />
          <div className="relative z-10">{renderSidebarContent(true)}</div>
        </div>
      )}

      <main className="app-panel min-w-0 flex-1 overflow-y-auto bg-[#09090b] text-zinc-100">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-zinc-800/80 bg-[#09090b]/85 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 md:hidden cursor-pointer"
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
                    : section === "images"
                      ? "Topic Images"
                      : "Plans & Revenue"}
            </span>
          </div>
        </header>

        <div className="mx-auto max-w-[1200px] px-4 pb-20 pt-5 sm:px-6 lg:px-8">
          {section === "images" ? (
            <AdminTopicImages />
          ) : section === "revenue" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PLANS.map((p) => {
                const count = accounts.filter((a) => a.plan === p).length;
                return (
                  <div key={p} className="rounded-2xl border border-zinc-800 bg-[#141416] p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">{PLAN_LABELS[p]}</span>
                      <span className="text-xs font-semibold text-zinc-400">{PLAN_PRICES[p]}</span>
                    </div>
                    <p className="mt-3 text-3xl font-bold text-white">{count}</p>
                    <p className="mt-1 text-xs text-zinc-400">registered account(s)</p>
                  </div>
                );
              })}
            </div>
          ) : (
            <>
              {/* Search & Plan Filters */}
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:max-w-xs">
                  <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name or email…"
                    className="w-full rounded-full border border-zinc-800 bg-[#141416] py-2 pl-10 pr-4 text-xs text-white placeholder:text-zinc-500 outline-none focus:border-pink-500"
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
                          ? "bg-pink-500 text-white"
                          : "border border-zinc-800 bg-[#141416] text-zinc-400 hover:text-white hover:bg-zinc-800"
                      }`}
                    >
                      {p === "all" ? "All plans" : PLAN_LABELS[p]}
                    </button>
                  ))}
                </div>
              </div>

              {loadError && (
                <div className="mb-4 flex items-center gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-400">
                  <AlertCircle className="size-4 shrink-0" />
                  {loadError}
                  <button type="button" onClick={load} className="ml-auto underline cursor-pointer">
                    Retry
                  </button>
                </div>
              )}

              {/* Table */}
              <div className="rounded-2xl border border-zinc-800 bg-[#141416] shadow-xl overflow-hidden">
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
                        : "No accounts match your filter."}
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
                Showing {filtered.length} of {accounts.length} accounts · Synced with Render PostgreSQL
              </p>
            </>
          )}
        </div>
      </main>

      {/* Bottom-Right Admin AI Trigger */}
      {!agentOpen && (
        <button
          type="button"
          onClick={() => setAgentOpen(true)}
          aria-label="Open Admin AI Agent"
          className="fixed bottom-5 right-5 z-40 flex size-12 items-center justify-center rounded-full bg-pink-500 text-white shadow-xl hover:scale-105 hover:bg-pink-400 transition cursor-pointer"
        >
          <Bot className="size-5" />
        </button>
      )}

      {/* Docked Right-Panel Full-Agentic Admin AI (Matches Normal Right AI Panel UI) */}
      {agentOpen && (
        <aside
          style={{ width: drawerWidth }}
          className="relative flex h-full shrink-0 flex-col border-l border-zinc-800 bg-[#141416] text-zinc-100 max-w-full"
        >
          {/* Draggable left resize handle */}
          <div
            onMouseDown={handleResizeMouseDown}
            className="absolute inset-y-0 left-0 w-1 cursor-col-resize hover:bg-pink-500/60 transition-colors"
            title="Drag to resize"
          />

          {/* Top Header */}
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-zinc-800 px-4">
            <span className="text-[13px] font-medium truncate pr-2 text-zinc-200">
              Admin AI Agent
            </span>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setAgentMessages([
                    {
                      id: `init-${Date.now()}`,
                      role: "assistant",
                      content: "Started a fresh admin session. What would you like me to check or update?",
                    },
                  ])
                }
                title="New chat"
                className="size-8 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-300 hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <SquarePen className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setDrawerWidth(isExpanded ? 400 : 620)}
                title={isExpanded ? "Restore width" : "Expand width"}
                className="hidden sm:flex size-8 rounded-full border border-zinc-700 items-center justify-center text-zinc-300 hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                {isExpanded ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setAgentOpen(false)}
                title="Close panel"
                className="size-8 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-300 hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Clean Message Stream with full Markdown formatting */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
            {agentMessages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === "assistant" ? "items-start" : "items-end"}`}
              >
                {m.role === "assistant" ? (
                  <div className="max-w-[92%] space-y-1.5">
                    <div className="rounded-2xl bg-zinc-800/85 px-4 py-3 text-[13.5px] leading-relaxed text-zinc-100">
                      <div className="ai-markdown-content overflow-x-auto [&_h1]:font-sans [&_h2]:font-sans [&_h3]:font-sans [&_h1]:text-sm [&_h2]:text-sm [&_h3]:text-sm [&_h1]:font-semibold [&_h2]:font-semibold [&_h3]:font-semibold [&_a]:text-pink-400 [&_[data-streamdown='table-wrapper']]:bg-zinc-900 [&_[data-streamdown='table-wrapper']]:border-zinc-700 [&_[data-streamdown='table-wrapper']]:rounded-xl [&_table]:bg-zinc-900 [&_table]:text-zinc-100 [&_thead]:bg-zinc-800 [&_th]:text-zinc-200 [&_th]:border-zinc-700 [&_td]:text-zinc-200 [&_td]:border-zinc-800 [&_tr]:bg-zinc-900 [&_tr]:border-zinc-800">
                        <MessageResponse>{cleanUnnecessaryDollars(m.content)}</MessageResponse>
                      </div>
                    </div>

                    {m.actionsApplied && m.actionsApplied.length > 0 && (
                      <div className="flex flex-wrap gap-1 pl-1">
                        {m.actionsApplied.map((a, k) => (
                          <span
                            key={k}
                            className="rounded-full bg-pink-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-pink-300 border border-pink-500/30"
                          >
                            ✓ {a}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-2 pl-1 text-zinc-400">
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard.writeText(m.content);
                          setCopiedId(m.id);
                          setTimeout(() => setCopiedId(null), 1800);
                        }}
                        title="Copy"
                        className="p-1 rounded hover:text-zinc-200 transition-colors cursor-pointer"
                      >
                        {copiedId === m.id ? (
                          <Check className="size-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="size-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="max-w-[82%] rounded-2xl bg-pink-500 px-3.5 py-2 text-[13.5px] leading-relaxed text-white">
                    {m.content}
                  </div>
                )}
              </div>
            ))}

            {agentBusy && (
              <div className="flex items-center gap-2 text-xs text-zinc-400 pl-1">
                <Loader2 className="size-3.5 animate-spin" />
                <span>Executing…</span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Bottom Composer matching normal right panel */}
          <div className="p-3 pt-1">
            <div className="rounded-2xl border border-zinc-700 bg-[#222225] p-3 text-zinc-100">
              <textarea
                value={agentInput}
                onChange={(e) => setAgentInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void runAdminAgent(agentInput);
                  }
                }}
                rows={2}
                placeholder="Work with Admin Agent"
                className="w-full resize-none border-0 bg-transparent text-[13.5px] text-white placeholder:text-zinc-400 focus:outline-none"
              />

              <div className="mt-1.5 flex items-center justify-between">
                <div className="flex size-7 items-center justify-center rounded-full bg-zinc-800 text-pink-400">
                  <Bot className="size-4" />
                </div>

                <button
                  type="button"
                  onClick={() => void runAdminAgent(agentInput)}
                  disabled={!agentInput.trim() || agentBusy}
                  aria-label="Send message"
                  className={`size-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                    agentInput.trim() && !agentBusy
                      ? "bg-pink-500 text-white hover:bg-pink-400"
                      : "bg-zinc-700 text-zinc-400 cursor-not-allowed"
                  }`}
                >
                  <ArrowUp className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
