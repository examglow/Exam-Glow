import { isPaidUser } from "@/lib/onboarding";

const LOCAL_KEY = "examglow.guest_usage_v2";
const AI_LIMIT = 3;
const CHAPTERS_LIMIT = 2;
const TOPICS_LIMIT = 4;
const ASSIGNMENT_LIMIT = 1;
const FLASHCARD_LIMIT = 1;

export type TrialGateReason = "ai_limit" | "notes_limit" | "assignment_limit" | "flashcard_limit";

interface LocalUsage {
  aiMessages: number;
  notesViewed: string[];
  topicsViewed: string[];
  assignmentsUsed: number;
  flashcardsUsed: number;
}

function readLocalUsage(): LocalUsage {
  if (typeof window === "undefined") {
    return { aiMessages: 0, notesViewed: [], topicsViewed: [], assignmentsUsed: 0, flashcardsUsed: 0 };
  }
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocalUsage>;
      return {
        aiMessages: Number(parsed.aiMessages) || 0,
        notesViewed: Array.isArray(parsed.notesViewed) ? parsed.notesViewed : [],
        topicsViewed: Array.isArray(parsed.topicsViewed) ? parsed.topicsViewed : [],
        assignmentsUsed: Number(parsed.assignmentsUsed) || 0,
        flashcardsUsed: Number(parsed.flashcardsUsed) || 0,
      };
    }
  } catch {}
  return { aiMessages: 0, notesViewed: [], topicsViewed: [], assignmentsUsed: 0, flashcardsUsed: 0 };
}

function writeLocalUsage(data: LocalUsage) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
  } catch {}
}

export function triggerTrialGate(reason: TrialGateReason) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("examglow:trial-gate", { detail: { reason } }));
}

export async function checkAndTrackAiMessage(): Promise<boolean> {
  if (isPaidUser()) return true;

  try {
    const res = await fetch("/api/account-plan", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "track_ai" }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      allowed?: boolean;
      aiMessages?: number;
    };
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

  const local = readLocalUsage();
  if (local.aiMessages >= AI_LIMIT) {
    triggerTrialGate("ai_limit");
    return false;
  }
  writeLocalUsage({ ...local, aiMessages: local.aiMessages + 1 });
  return true;
}

export async function checkAndTrackNoteView(noteKey: string, topicKeys: string[] = []): Promise<boolean> {
  if (isPaidUser()) return true;

  const local = readLocalUsage();
  const alreadyViewedChapter = local.notesViewed.includes(noteKey);

  if (!alreadyViewedChapter) {
    if (local.notesViewed.length >= CHAPTERS_LIMIT) {
      triggerTrialGate("notes_limit");
      return false;
    }
    const newTopics = topicKeys.filter((t) => !local.topicsViewed.includes(t));
    if (local.topicsViewed.length + newTopics.length > TOPICS_LIMIT && local.topicsViewed.length >= TOPICS_LIMIT) {
      triggerTrialGate("notes_limit");
      return false;
    }
  }

  try {
    const res = await fetch("/api/account-plan", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "track_note", noteKey }),
    });
    const data = (await res.json().catch(() => ({}))) as { allowed?: boolean };
    if (res.status === 402 || data.allowed === false) {
      triggerTrialGate("notes_limit");
      return false;
    }
  } catch {}

  if (!alreadyViewedChapter) {
    const mergedTopics = Array.from(new Set([...local.topicsViewed, ...topicKeys]));
    writeLocalUsage({
      ...local,
      notesViewed: [...local.notesViewed, noteKey],
      topicsViewed: mergedTopics,
    });
  }
  return true;
}

export async function checkAndTrackAiFeature(feature: "assignment" | "flashcard"): Promise<boolean> {
  if (isPaidUser()) return true;

  const local = readLocalUsage();
  if (feature === "assignment") {
    if (local.assignmentsUsed >= ASSIGNMENT_LIMIT) {
      triggerTrialGate("assignment_limit");
      return false;
    }
    writeLocalUsage({ ...local, assignmentsUsed: local.assignmentsUsed + 1 });
    return true;
  }

  if (local.flashcardsUsed >= FLASHCARD_LIMIT) {
    triggerTrialGate("flashcard_limit");
    return false;
  }
  writeLocalUsage({ ...local, flashcardsUsed: local.flashcardsUsed + 1 });
  return true;
}
