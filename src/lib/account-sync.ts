import { isLoggedIn } from "@/lib/auth";

export interface SyncedAccountData {
  chatSessions?: unknown;
  yumnaPersona?: string;
  syllabusProgress?: Record<string, unknown>;
  notes?: unknown;
  updatedAt?: number;
}

const CHAT_KEY = "yumna_chat_sessions_v2";
const PERSONA_KEY = "examglow.yumna_persona";
const SYLLABUS_KEY = "examglow.syllabus_progress_v1";
const NOTES_KEY = "examglow.student_notes_v2";

let syncTimer: ReturnType<typeof setTimeout> | null = null;

function getIdentity(): { email?: string; sub?: string } {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem("examglow.profile");
    const email = raw ? ((JSON.parse(raw) as { email?: string }).email?.trim().toLowerCase() || undefined) : undefined;
    const sub = localStorage.getItem("examglow.google_sub") || undefined;
    return { ...(email ? { email } : {}), ...(sub ? { sub } : {}) };
  } catch {
    return {};
  }
}

export function readYumnaPersona(): string {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem(PERSONA_KEY) || "";
  } catch {
    return "";
  }
}

export function saveYumnaPersona(persona: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PERSONA_KEY, persona);
  } catch {}
  scheduleCloudSync();
}

export function scheduleCloudSync(): void {
  if (typeof window === "undefined" || !isLoggedIn()) return;
  const { email, sub } = getIdentity();
  if (!email && !sub) return;

  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    void pushAccountDataNow();
  }, 600);
}

export async function pushAccountDataNow(): Promise<void> {
  if (typeof window === "undefined" || !isLoggedIn()) return;
  const { email, sub } = getIdentity();
  if (!email && !sub) return;

  const userData: SyncedAccountData = { updatedAt: Date.now() };
  try {
    const chatRaw = localStorage.getItem(CHAT_KEY);
    if (chatRaw) {
      // Strip heavy base64 image payloads before cloud sync to keep payload lean
      const parsed = JSON.parse(chatRaw) as Array<{
        id: string;
        title: string;
        updatedAt: number;
        messages: Array<{ role: string; content: string }>;
      }>;
      userData.chatSessions = parsed.slice(0, 15).map((s) => ({
        ...s,
        messages: s.messages.slice(-30).map((m) => ({ role: m.role, content: m.content })),
      }));
    }
  } catch {}

  try {
    const persona = localStorage.getItem(PERSONA_KEY);
    if (persona !== null) userData.yumnaPersona = persona;
  } catch {}

  try {
    const sylRaw = localStorage.getItem(SYLLABUS_KEY);
    if (sylRaw) userData.syllabusProgress = JSON.parse(sylRaw) as Record<string, unknown>;
  } catch {}

  try {
    const notesRaw = localStorage.getItem(NOTES_KEY);
    if (notesRaw) userData.notes = JSON.parse(notesRaw);
  } catch {}

  try {
    await fetch("/api/account-plan", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        action: "sync_data",
        email,
        sub,
        userData,
      }),
    });
  } catch {}
}

export async function pullAccountData(email?: string, sub?: string): Promise<void> {
  if (typeof window === "undefined") return;
  const id = email || sub ? { email, sub } : getIdentity();
  if (!id.email && !id.sub) return;

  try {
    const qs = new URLSearchParams();
    if (id.email) qs.set("email", id.email);
    if (id.sub) qs.set("sub", id.sub);
    const res = await fetch(`/api/account-plan?${qs.toString()}`);
    if (!res.ok) return;
    const data = (await res.json()) as { found?: boolean; userData?: SyncedAccountData };
    const ud = data.userData;
    if (!ud) return;

    if (Array.isArray(ud.chatSessions)) {
      localStorage.setItem(CHAT_KEY, JSON.stringify(ud.chatSessions));
    }
    if (typeof ud.yumnaPersona === "string") {
      localStorage.setItem(PERSONA_KEY, ud.yumnaPersona);
    }
    if (ud.syllabusProgress && typeof ud.syllabusProgress === "object") {
      localStorage.setItem(SYLLABUS_KEY, JSON.stringify(ud.syllabusProgress));
    }
    if (Array.isArray(ud.notes)) {
      localStorage.setItem(NOTES_KEY, JSON.stringify(ud.notes));
    }
    window.dispatchEvent(new CustomEvent("examglow:account-synced"));
  } catch {}
}
