import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Lock, ArrowRight, Sparkles } from "lucide-react";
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

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 sm:p-7 text-center shadow-2xl space-y-4">
        <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Lock className="size-6" />
        </div>

        <h2 className="text-xl font-bold tracking-tight text-foreground">
          {loggedIn ? "Upgrade to Continue" : "Free Preview Limit Reached"}
        </h2>

        <p className="text-sm text-muted-foreground leading-relaxed">
          {reason === "ai_limit"
            ? "You've used your 3 free AI tutor messages."
            : "You've viewed your 2 free syllabus study notes."}{" "}
          {loggedIn
            ? "Choose a plan to unlock unlimited Yumna AI, all 40+ subjects, and mock exams."
            : "Sign in or create an account and choose a plan to continue studying without limits."}
        </p>

        <div className="pt-2 space-y-2.5">
          {loggedIn ? (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                void navigate({ to: "/pricing" });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-sm font-semibold text-ink-foreground hover:opacity-90 transition cursor-pointer"
            >
              <Sparkles className="size-4" />
              <span>View Plans &amp; Upgrade</span>
              <ArrowRight className="size-4" />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  void navigate({ to: "/signup" });
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-sm font-semibold text-ink-foreground hover:opacity-90 transition cursor-pointer"
              >
                <span>Sign up &amp; Choose a Plan</span>
                <ArrowRight className="size-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  void navigate({ to: "/login" });
                }}
                className="w-full rounded-full border border-border bg-background py-3 text-xs font-semibold text-foreground hover:bg-muted transition cursor-pointer"
              >
                Already have an account? Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
