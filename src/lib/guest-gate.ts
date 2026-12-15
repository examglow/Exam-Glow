import { isLoggedIn } from "@/lib/auth";
import { isPaidUser, readProfile } from "@/lib/onboarding";

const LOCAL_KEY = "examglow.guest_usage_v1";
const AI_LIMIT = 3;
const NOTES_LIMIT = 5;

export type TrialGateReason = "ai_limit" | "notes_limit";

function readLocalUsage(): { aiMessages: number; notesViewed: string[] } {
  if (typeof window === "undefined") return { aiMessages: 0, notesViewed: [] };
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { aiMessages?: number; notesViewed?: string[] };
      return {
        aiMessages: Number(parsed.aiMessages) || 0,
        notesViewed: Array.isArray(parsed.notesViewed) ? parsed.notesViewed : [],
      };
    }
  } catch {}
  return { aiMessages: 0, notesViewed: [] };
}

function writeLocalUsage(data: { aiMessages: number; notesViewed: string[] }) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
  } catch {}
}

// Identity for account-scoped track actions, following lockGoogleAccountPlan in onboarding.ts
function readAccountIdentity(): { email?: string | undefined; sub?: string | undefined } {
  if (typeof window === "undefined") return {};
  try {
    const email = readProfile().email?.trim().toLowerCase() || undefined;
    const sub = window.localStorage.getItem("examglow.google_sub")?.trim() || undefined;
    return { email, sub };
  } catch {}
  return {};
}

export function triggerTrialGate(reason: TrialGateReason) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("examglow:trial-gate", { detail: { reason } }));
}

export async function checkAndTrackAiMessage(): Promise<boolean> {
  if (isPaidUser()) return true;

  // Enforce by IP on server so incognito / cleared storage cannot bypass
  try {
    const identity = readAccountIdentity();
    const res = await fetch("/api/account-plan", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "track_ai", ...identity }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      allowed?: boolean;
      aiMessages?: number;
      plan?: string;
    };
    if (data.plan && data.plan !== "free") return true;
    if (typeof data.aiMessages === "number") {
      const local = readLocalUsage();
      writeLocalUsage({ ...local, aiMessages: data.aiMessages });
    }
    if (res.status === 402 || data.allowed === false) {
      triggerTrialGate("ai_limit");
      return false;
    }
    if (res.ok) return true;
  } catch {}

  // Offline / local fallback
  const local = readLocalUsage();
  if (local.aiMessages >= AI_LIMIT) {
    triggerTrialGate("ai_limit");
    return false;
  }
  writeLocalUsage({ ...local, aiMessages: local.aiMessages + 1 });
  return true;
}

export async function checkAndTrackNoteView(noteKey: string): Promise<boolean> {
  if (isPaidUser()) return true;

  try {
    const identity = readAccountIdentity();
    const res = await fetch("/api/account-plan", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "track_note", noteKey, ...identity }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      allowed?: boolean;
      notesCount?: number;
      plan?: string;
    };
    if (data.plan && data.plan !== "free") return true;
    if (res.status === 402 || data.allowed === false) {
      triggerTrialGate("notes_limit");
      return false;
    }
    if (res.ok) return true;
  } catch {}

  // Offline / local fallback
  const local = readLocalUsage();
  if (!local.notesViewed.includes(noteKey)) {
    if (local.notesViewed.length >= NOTES_LIMIT) {
      triggerTrialGate("notes_limit");
      return false;
    }
    writeLocalUsage({ ...local, notesViewed: [...local.notesViewed, noteKey] });
  }
  return true;
}

export function isGuestUser(): boolean {
  return !isLoggedIn();
}
