import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check, ShieldCheck, Layers } from "lucide-react";
import { useEffect, useState } from "react";

import {
  readProfile,
  getActiveSubscription,
  syncGoogleAccountPlan,
} from "@/lib/onboarding";
import { isLoggedIn } from "@/lib/auth";
import { CURRENCIES, detectCurrency, formatPrice, type CurrencyInfo } from "@/lib/paypal";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Select plan — ExamGlow Premium" },
      {
        name: "description",
        content:
          "Plans starting at $2. Choose Weekly, Monthly, Term Pass, or Complete for full Cambridge IGCSE & A-Level notes, mock exams, and Yumna AI.",
      },
    ],
  }),
  component: PricingPage,
});

type PlanId = "weekly" | "monthly" | "termly" | "yearly";

interface PlanCardDef {
  id: PlanId;
  name: string;
  subtitle: string;
  badge?: string;
  per: string;
  cta: string;
  features: string[];
}

const PLANS: PlanCardDef[] = [
  {
    id: "weekly",
    name: "Weekly",
    subtitle: "For quick exam cramming",
    badge: "Exam cram",
    per: "/wk",
    cta: "Select Weekly",
    features: [
      "Full syllabus notes for 40+ subjects",
      "Important Definitions with marking keywords",
      "Unlimited Cambridge mock exams",
      "Built-in Yumna AI tutor",
      "Flashcards & active recall",
    ],
  },
  {
    id: "monthly",
    name: "Monthly",
    subtitle: "For steady monthly prep",
    badge: "Popular",
    per: "/mo",
    cta: "Select Monthly",
    features: [
      "Everything in Weekly",
      "Yumna AI voice masterclasses",
      "Step-by-step past paper workings",
      "Custom study plan generator",
      "Priority AI response speed",
    ],
  },
  {
    id: "termly",
    name: "Term Pass",
    subtitle: "For full term mastery",
    badge: "Best value",
    per: "/3mo",
    cta: "Select Term Pass",
    features: [
      "Everything in Monthly",
      "3 full months of uninterrupted prep",
      "Save 20% vs monthly billing",
      "Full topic & syllabus progress tracking",
      "Online tutor booking discounts",
      "Cancel anytime",
    ],
  },
  {
    id: "yearly",
    name: "Complete",
    subtitle: "For year-round excellence",
    per: "/yr",
    cta: "Select Complete",
    features: [
      "Everything in Term Pass",
      "12 months full IGCSE & A-Level coverage",
      "Save 72% vs monthly billing",
      "Full exam season protection",
      "Unlimited PDF & image AI problem solving",
      "All future syllabus updates included",
      "Priority 24/7 support",
    ],
  },
];

type CompareRow = {
  label: string;
  values: Record<PlanId, boolean | string> | ((c: CurrencyInfo) => Record<PlanId, string>);
};

const COMPARE_GROUPS: { title: string; rows: CompareRow[] }[] = [
  {
    title: "Pricing",
    rows: [
      {
        label: "Pay per period",
        values: (c) => ({
          weekly: `${formatPrice("weekly", c).replace(/\.00$/, "")}/wk`,
          monthly: `${formatPrice("monthly", c).replace(/\.00$/, "")}/mo`,
          termly: `${formatPrice("termly", c).replace(/\.00$/, "")}/3mo`,
          yearly: `${formatPrice("yearly", c).replace(/\.00$/, "")}/yr`,
        }),
      },
      {
        label: "Effective monthly cost",
        values: (c) => ({
          weekly: `${c.symbol}${(8 * c.rate).toLocaleString(undefined, { maximumFractionDigits: c.decimals })}/mo`,
          monthly: `${formatPrice("monthly", c).replace(/\.00$/, "")}/mo`,
          termly: `${c.symbol}${(8 * c.rate).toLocaleString(undefined, { maximumFractionDigits: c.decimals })}/mo`,
          yearly: `${c.symbol}${((34 / 12) * c.rate).toLocaleString(undefined, { maximumFractionDigits: c.decimals })}/mo`,
        }),
      },
    ],
  },
  {
    title: "Core features",
    rows: [
      {
        label: "Cambridge syllabus notes",
        values: {
          weekly: "40+ subjects",
          monthly: "40+ subjects",
          termly: "40+ subjects",
          yearly: "40+ subjects",
        },
      },
      {
        label: "Important Definitions chapters",
        values: { weekly: true, monthly: true, termly: true, yearly: true },
      },
      {
        label: "Timed mock exams & past papers",
        values: { weekly: true, monthly: true, termly: true, yearly: true },
      },
      {
        label: "Flashcard deck generator",
        values: { weekly: true, monthly: true, termly: true, yearly: true },
      },
      {
        label: "Yumna AI chat & problem solver",
        values: { weekly: true, monthly: true, termly: true, yearly: true },
      },
      {
        label: "Yumna AI voice masterclasses",
        values: { weekly: false, monthly: true, termly: true, yearly: true },
      },
      {
        label: "Online tutor booking discounts",
        values: { weekly: false, monthly: false, termly: true, yearly: true },
      },
      {
        label: "Full exam season updates",
        values: { weekly: false, monthly: false, termly: true, yearly: true },
      },
    ],
  },
];

function BlackCheck() {
  return (
    <span className="inline-flex size-5 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
      <Check className="size-3 stroke-[3]" />
    </span>
  );
}

function PricingPage() {
  const navigate = useNavigate();
  const [currency, setCurrency] = useState<CurrencyInfo>(CURRENCIES["USD"]);
  const [activeSub, setActiveSub] = useState(() => getActiveSubscription());

  useEffect(() => {
    detectCurrency().then(setCurrency);
    const prof = readProfile();
    const email = prof.email;
    const sub =
      typeof window !== "undefined" ? window.localStorage.getItem("examglow.google_sub") : null;
    if (email || sub) {
      syncGoogleAccountPlan(email || "", sub || undefined).then((synced) => {
        if (synced) {
          const s = getActiveSubscription(synced);
          if (s) setActiveSub(s);
        }
      });
    }
  }, []);

  const goCheckout = (planId: PlanId) => {
    if (!isLoggedIn()) {
      try {
        window.sessionStorage.setItem("examglow.pending_checkout_plan", planId);
      } catch {}
      void navigate({ to: "/signup" });
      return;
    }
    void navigate({ to: "/checkout", search: { plan: planId } });
  };

  return (
    <div className="min-h-dvh bg-[#f8f8f8] dark:bg-[#09090b] text-neutral-900 dark:text-neutral-100">
      {/* Top Breadcrumb Header */}
      <header className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 pt-5 pb-3 sm:px-8">
        <button
          type="button"
          onClick={() => navigate({ to: "/home" })}
          aria-label="Back to dashboard"
          className="flex size-8 items-center justify-center rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer shadow-2xs"
        >
          <ArrowLeft className="size-4" />
        </button>

        <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <Layers className="size-3.5" />
          <span>Plan</span>
          <span>/</span>
          <span className="font-medium text-neutral-900 dark:text-white">Select plan</span>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 pb-20 pt-4 sm:px-8">
        <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-neutral-900 dark:text-white">
          Plans starting at {formatPrice("weekly", currency)}
        </h1>

        {activeSub && (
          <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-800 dark:text-emerald-300">
            <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              Active <strong>{activeSub.planName}</strong> plan until{" "}
              <strong>{activeSub.formattedExpiry}</strong> ({activeSub.daysRemaining} days remaining).
            </span>
          </div>
        )}

        {/* 4-Column Cards */}
        <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className="flex flex-col rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#141416] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
            >
              {/* Title + Green Badge */}
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-[22px] font-semibold tracking-tight leading-tight">
                  {plan.name}
                </h2>
                {plan.badge && (
                  <span className="shrink-0 rounded-md bg-[#b6f47e] px-2 py-0.5 text-[11px] font-semibold text-[#1a3a05]">
                    {plan.badge}
                  </span>
                )}
              </div>

              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                {plan.subtitle}
              </p>

              {/* Price */}
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-3xl font-semibold tracking-tight">
                  {formatPrice(plan.id, currency).replace(/\.00$/, "")}
                </span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  {plan.per}
                </span>
              </div>

              {/* Black Glossy Pill CTA */}
              <button
                type="button"
                onClick={() => goCheckout(plan.id)}
                className="mt-4 w-full rounded-full bg-gradient-to-b from-neutral-800 to-neutral-950 dark:from-white dark:to-neutral-200 py-2.5 text-xs font-semibold text-white dark:text-neutral-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_1px_3px_rgba(0,0,0,0.2)] hover:opacity-90 transition-opacity cursor-pointer"
              >
                {plan.cta}
              </button>

              {/* Divider-separated features */}
              <ul className="mt-5 divide-y divide-neutral-100 dark:divide-neutral-800/80 text-xs text-neutral-700 dark:text-neutral-300">
                {plan.features.map((feat, i) => (
                  <li key={i} className="py-2.5 leading-snug">
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Compare Plans Table */}
        <section className="mt-14 overflow-x-auto">
          <div className="min-w-[720px]">
            {/* Table Header */}
            <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] items-center gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-4">
              <h2 className="text-xl font-semibold tracking-tight">Compare plans</h2>
              {PLANS.map((plan) => (
                <div key={plan.id} className="flex flex-col items-center gap-2.5 text-center">
                  <span className="text-base font-semibold">{plan.name}</span>
                  <button
                    type="button"
                    onClick={() => goCheckout(plan.id)}
                    className="w-full max-w-[140px] rounded-full bg-gradient-to-b from-neutral-800 to-neutral-950 dark:from-white dark:to-neutral-200 py-2 text-xs font-semibold text-white dark:text-neutral-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_1px_3px_rgba(0,0,0,0.2)] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    {plan.cta}
                  </button>
                </div>
              ))}
            </div>

            {/* Groups */}
            {COMPARE_GROUPS.map((group) => (
              <div key={group.title} className="mt-6">
                <div className="border-b border-neutral-200 dark:border-neutral-800 pb-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                  {group.title}
                </div>
                <div className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80">
                  {group.rows.map((row) => {
                    const rowValues =
                      typeof row.values === "function" ? row.values(currency) : row.values;
                    return (
                      <div
                        key={row.label}
                        className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] items-center gap-4 py-4 text-[13px]"
                      >
                        <span className="text-neutral-700 dark:text-neutral-300">{row.label}</span>
                        {PLANS.map((plan) => {
                          const val = rowValues[plan.id];
                          return (
                            <div key={plan.id} className="flex items-center justify-center text-center">
                              {val === true ? (
                                <BlackCheck />
                              ) : val === false ? (
                                <span className="text-neutral-400">—</span>
                              ) : (
                                <span className="font-medium text-neutral-800 dark:text-neutral-200">
                                  {val}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
