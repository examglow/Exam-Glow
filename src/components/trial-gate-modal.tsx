import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { isLoggedIn } from "@/lib/auth";
import type { TrialGateReason } from "@/lib/guest-gate";

export function TrialGateModal() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<TrialGateReason>("ai_limit");

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ reason?: TrialGateReason }>).detail;
      setReason(detail?.reason ?? "ai_limit");
      setOpen(true);
    };
    window.addEventListener("examglow:trial-gate", handler);
    return () => window.removeEventListener("examglow:trial-gate", handler);
  }, []);

  if (!open) return null;

  const loggedIn = isLoggedIn();

  const title =
    reason === "ai_limit"
      ? "You've reached 3 free AI messages"
      : reason === "assignment_limit"
        ? "Free assignment limit reached"
        : reason === "flashcard_limit"
          ? "Free flashcard limit reached"
          : "Free preview limit reached";

  const description =
    reason === "notes_limit"
      ? "You've viewed your 2 free chapters (4 topics). Upgrade to unlock all subjects, chapters, and topics."
      : "Upgrade your plan to continue using Yumna AI, assignments, flashcards, and all 40+ subjects without limits.";

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-left shadow-2xl space-y-5">
        <div className="space-y-2">
          <span className="inline-block rounded-full bg-muted px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Upgrade Required
          </span>

          <h2 className="text-lg font-semibold tracking-tight text-foreground">{title}</h2>

          <p className="text-[13px] leading-relaxed text-muted-foreground">{description}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex-1 rounded-xl border border-border bg-transparent py-2.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              void navigate({ to: loggedIn ? "/pricing" : "/signup" });
            }}
            className="flex-1 rounded-xl bg-foreground py-2.5 text-xs font-semibold text-background hover:opacity-90 transition cursor-pointer"
          >
            Upgrade
          </button>
        </div>
      </div>
    </div>
  );
}
