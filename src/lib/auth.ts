/**
 * Shared auth helpers for ExamGlow.
 * Single source of truth for "is the user logged in?" logic.
 */

/** Returns true if user has an active session (not explicitly logged out). */
export function isLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  try {
    // If user deliberately logged out, never auto-login
    if (localStorage.getItem("examglow.logged_out") === "true") return false;

    const authMethod = localStorage.getItem("examglow.auth_method");
    if (!authMethod) return false;

    if (authMethod === "google") {
      // Google users need a picture URL stored
      return !!localStorage.getItem("examglow.google_picture");
    }

    if (authMethod === "email") {
      // Email users need a profile with an email
      const raw = localStorage.getItem("examglow.profile");
      if (!raw) return false;
      const profile = JSON.parse(raw) as { email?: string };
      return !!profile.email;
    }

    return false;
  } catch {
    return false;
  }
}

/** Call after every successful login or sign-up. */
export function markLoggedIn(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem("examglow.logged_out");
  } catch { /* storage unavailable */ }
}

/** Call on every explicit sign-out. Clears session and sets the logged-out flag. */
export function markLoggedOut(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("examglow.logged_out", "true");
    localStorage.removeItem("examglow.auth_method");
    localStorage.removeItem("examglow.google_picture");
    localStorage.removeItem("examglow.google_sub");
    localStorage.removeItem("examglow.profile");
    localStorage.removeItem("examglow.subscription");
    localStorage.removeItem("examglow.chat_sessions");
    localStorage.removeItem("examglow.active_chat_id");
    localStorage.removeItem("yumna_chat_sessions_v2");
    localStorage.removeItem("examglow.yumna_persona");
    localStorage.removeItem("examglow.syllabus_progress_v1");
    localStorage.removeItem("examglow.student_notes_v2");
    // Clear per-chapter mastery cache so next logged-in user only sees their own progress
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k && k.startsWith("chapter_mastery_")) {
        localStorage.removeItem(k);
      }
    }
    window.dispatchEvent(new CustomEvent("examglow:account-synced"));
  } catch { /* storage unavailable */ }
}
