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

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-left shadow-2xl space-y-5">
        <div className="space-y-2">
          <span className="inline-block rounded-full bg-muted px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {loggedIn ? "Plan Required" : "Free Preview"}
          </span>

          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {loggedIn
              ? "Upgrade to continue studying"
              : reason === "ai_limit"
                ? "You've reached 3 free messages"
                : "You've reached 5 free chapters"}
          </h2>

          <p className="text-[13px] leading-relaxed text-muted-foreground">
            {loggedIn
              ? "Unlock unlimited Yumna AI, all 40+ Cambridge subjects, and mock exams."
              : "Sign up or sign in and choose a plan to continue without limits."}
          </p>
        </div>

        <div className="space-y-2">
          {loggedIn ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  void navigate({ to: "/pricing" });
                }}
                className="w-full rounded-xl bg-foreground py-2.5 text-sm font-medium text-background hover:opacity-90 transition cursor-pointer"
              >
                View Plans
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-full rounded-xl border border-border bg-transparent py-2.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition cursor-pointer"
              >
                Close
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  void navigate({ to: "/pricing" });
                }}
                className="w-full rounded-xl bg-foreground py-2.5 text-sm font-medium text-background hover:opacity-90 transition cursor-pointer"
              >
                View Plans
              </button>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  void navigate({ to: "/login" });
                }}
                className="w-full rounded-xl border border-border bg-transparent py-2.5 text-xs font-medium text-foreground hover:bg-muted/50 transition cursor-pointer"
              >
                Sign In
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
