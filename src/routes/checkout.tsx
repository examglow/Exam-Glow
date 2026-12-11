import { createFileRoute, useNavigate, useSearch, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  Lock,
  ShieldCheck,
  Loader2,
  CreditCard,
  AlertCircle,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import logoMark from "@/assets/logo-mark.png";
import {
  saveProfile,
  readProfile,
  getActiveSubscription,
} from "@/lib/onboarding";
import { isLoggedIn } from "@/lib/auth";
import {
  CURRENCIES,
  detectCurrency,
  formatPrice,
  convertPrice,
  loadPayPalSDK,
  PAYPAL_SUPPORTED_CURRENCIES,
  type CurrencyInfo,
} from "@/lib/paypal";

export const Route = createFileRoute("/checkout")({
  validateSearch: (s: Record<string, unknown>) => ({
    plan: (s["plan"] as string) || "termly",
    token: (s["token"] as string) || "",
    cancelled: (s["cancelled"] as string) || "",
  }),
  head: () => ({
    meta: [
      { title: "Checkout — ExamGlow Premium" },
      { name: "description", content: "Complete your ExamGlow Premium subscription." },
    ],
  }),
  component: CheckoutPage,
});

const PLANS: Record<string, { name: string; period: string; days: number; features: string[] }> = {
  weekly: {
    name: "Weekly",
    period: "billed every week",
    days: 7,
    features: [
      "Full Cambridge syllabus notes for all 40+ subjects",
      "Important Definitions chapters with exact marking criteria",
      "Unlimited Cambridge mock exams & past papers",
      "Flashcard generator & active recall revision",
      "Yumna AI study assistant",
      "Cancel anytime",
    ],
  },
  monthly: {
    name: "Monthly",
    period: "billed every month",
    days: 30,
    features: [
      "Full Cambridge syllabus notes for all 40+ subjects",
      "Important Definitions chapters with exact marking criteria",
      "Unlimited Cambridge mock exams & past papers",
      "Flashcard generator & active recall revision",
      "Yumna AI voice masterclasses & chat",
      "Cancel anytime",
    ],
  },
  termly: {
    name: "Term Pass",
    period: "billed once per 3 months",
    days: 90,
    features: [
      "Full Cambridge syllabus notes for all 40+ subjects",
      "Important Definitions chapters with exact marking criteria",
      "Unlimited Cambridge mock exams & past papers",
      "Flashcard generator & active recall revision",
      "Yumna AI voice masterclasses",
      "Online tutor booking discounts",
      "Cancel anytime",
    ],
  },
  yearly: {
    name: "Complete",
    period: "billed annually",
    days: 365,
    features: [
      "Full Cambridge syllabus notes for all 40+ subjects",
      "Important Definitions chapters with exact marking criteria",
      "Unlimited Cambridge mock exams & past papers",
      "Full exam season protection for IGCSE & A-Levels",
      "Flashcard generator & active recall revision",
      "Yumna AI voice masterclasses",
      "Online tutor booking discounts",
      "Cancel anytime",
    ],
  },
};

function CheckoutPage() {
  const navigate = useNavigate();
  const { plan: searchPlan, token: returnToken, cancelled } = useSearch({ from: "/checkout" });
  const planKey = PLANS[searchPlan] ? searchPlan : "termly";
  const plan = PLANS[planKey]!;

  const [currency, setCurrency] = useState<CurrencyInfo>(CURRENCIES["USD"]);
  const [sdkReady, setSdkReady] = useState(false);
  const [sdkError, setSdkError] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const paypalContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isLoggedIn()) {
      try {
        window.sessionStorage.setItem("examglow.pending_checkout_plan", planKey);
      } catch {}
      void navigate({ to: "/signup", replace: true });
      return;
    }
    detectCurrency().then((detected) => {
      if (detected.code !== "USD") setCurrency(detected);
    });
  }, [navigate, planKey]);

  const paypalCurrency = PAYPAL_SUPPORTED_CURRENCIES.has(currency.code) ? currency.code : "USD";
  const paypalAmount = PAYPAL_SUPPORTED_CURRENCIES.has(currency.code)
    ? convertPrice(planKey, currency)
    : convertPrice(planKey, CURRENCIES["USD"]);

  const activateSubscription = useCallback(
    async (capturedOrderId?: string) => {
      const renewalDue = Date.now() + plan.days * 24 * 60 * 60 * 1000;
      const expiry = new Date(renewalDue).toISOString();
      saveProfile({ plan: planKey as Parameters<typeof saveProfile>[0]["plan"] });
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(
            "examglow.subscription",
            JSON.stringify({
              plan: planKey,
              planName: plan.name,
              expiresAt: expiry,
              active: true,
              orderId: capturedOrderId ?? null,
            })
          );
        } catch {}
      }

      // Persist paid plan in the backend database so the user never loses it
      try {
        const prof = readProfile();
        const sub =
          typeof window !== "undefined" ? window.localStorage.getItem("examglow.google_sub") : null;
        if (prof.email || sub) {
          await fetch("/api/account-plan", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              email: prof.email || undefined,
              sub: sub || undefined,
              plan: planKey,
              renewalDue,
              autoRenew: true,
              orderId: capturedOrderId ?? undefined,
            }),
          });
        }
      } catch (err) {
        console.warn("Failed to persist paid plan to database:", err);
      }

      if (capturedOrderId) setOrderId(capturedOrderId);
      setIsCapturing(false);
      setSuccess(true);
    },
    [plan.days, plan.name, planKey]
  );

  const initPayPal = useCallback(async () => {
    setSdkError(null);
    setPaymentError(null);
    setSdkReady(false);

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    try {
      let runtimeClientId: string | undefined;
      if (!import.meta.env["VITE_PAYPAL_CLIENT_ID"]) {
        try {
          const cfgRes = await fetch("/api/paypal-order");
          if (cfgRes.ok) {
            const cfg = (await cfgRes.json()) as { clientId?: string };
            if (cfg.clientId) runtimeClientId = cfg.clientId;
          }
        } catch {}
      }

      const timeoutPromise = new Promise<never>((_, reject) => {
        timeoutId = setTimeout(() => {
          if (paypalContainerRef.current && paypalContainerRef.current.children.length > 0) {
            return;
          }
          reject(new Error("PAYPAL_TIMEOUT"));
        }, 25000);
      });

      await Promise.race([loadPayPalSDK(paypalCurrency, runtimeClientId), timeoutPromise]);
      if (!window.paypal?.Buttons || !paypalContainerRef.current) {
        setSdkError("PayPal checkout could not be initialized. Please retry.");
        return;
      }

      paypalContainerRef.current.innerHTML = "";
      const buttons = window.paypal.Buttons({
        style: {
          layout: "vertical",
          color: "blue",
          shape: "pill",
          label: "paypal",
          height: 45,
        },
        createOrder: async (_data, actions) => {
          try {
            const res = await fetch("/api/paypal-order", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({
                planId: planKey,
                currency: paypalCurrency,
                amount: paypalAmount,
              }),
            });
            if (res.ok) {
              const json = (await res.json()) as { id?: string };
              if (json.id) return json.id;
            }
          } catch {}
          return actions.order.create({
            purchase_units: [
              {
                description: `ExamGlow Premium — ${plan.name}`,
                amount: {
                  currency_code: paypalCurrency,
                  value: paypalAmount,
                },
              },
            ],
          });
        },
        onApprove: async (data, actions) => {
          setIsCapturing(true);
          setPaymentError(null);
          try {
            const capRes = await fetch("/api/paypal-capture", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ orderId: data.orderID }),
            });
            if (capRes.ok) {
              await activateSubscription(data.orderID);
              return;
            }
            await actions.order.capture();
            await activateSubscription(data.orderID);
          } catch (err) {
            console.error("PayPal capture failed:", err);
            setIsCapturing(false);
            setPaymentError("Payment could not be captured. Please try again.");
          }
        },
        onCancel: () => {
          setIsCapturing(false);
          setPaymentError("Payment was cancelled. You can try again whenever you're ready.");
        },
        onError: (err) => {
          console.error("PayPal error:", err);
          setIsCapturing(false);
          setPaymentError("PayPal encountered an error processing your payment. Please try again.");
        },
      });

      // Mark ready as soon as PayPal injects its iframe into the container
      const renderObserver = new MutationObserver(() => {
        if (paypalContainerRef.current && paypalContainerRef.current.children.length > 0) {
          setSdkReady(true);
          setSdkError(null);
        }
      });
      renderObserver.observe(paypalContainerRef.current, { childList: true });

      try {
        await Promise.race([buttons.render(paypalContainerRef.current), timeoutPromise]);
        setSdkReady(true);
      } finally {
        renderObserver.disconnect();
      }
    } catch (err) {
      if (paypalContainerRef.current && paypalContainerRef.current.children.length > 0) {
        setSdkReady(true);
        setSdkError(null);
        return;
      }
      console.error("Failed to load PayPal SDK:", err);
      const code = err instanceof Error ? err.message : "";
      if (code === "MISSING_CLIENT_ID") {
        setSdkError("PayPal Client ID is not configured. Set VITE_PAYPAL_CLIENT_ID in your environment variables.");
      } else if (code === "SECRET_USED_AS_CLIENT_ID") {
        setSdkError("VITE_PAYPAL_CLIENT_ID is set to a PayPal Secret (starts with 'E'). Please use your PayPal Client ID instead.");
      } else if (code === "PAYPAL_TIMEOUT") {
        setSdkError("PayPal took too long to respond. Please check your connection or ad-blocker and retry.");
      } else {
        setSdkError("Unable to load PayPal checkout. Check your connection or ad-blocker and retry.");
      }
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }, [activateSubscription, paypalAmount, paypalCurrency, plan.name]);

  useEffect(() => {
    if (cancelled) {
      setPaymentError("Payment was cancelled. You can try again whenever you're ready.");
    }
  }, [cancelled]);

  // Handle return from full-page PayPal / Card redirect (?token=ORDER_ID)
  useEffect(() => {
    if (!returnToken || success) return;
    let active = true;
    setIsCapturing(true);
    setPaymentError(null);
    fetch("/api/paypal-capture", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ orderId: returnToken }),
    })
      .then(async (res) => {
        if (!active) return;
        if (res.ok) {
          await activateSubscription(returnToken);
        } else {
          const data = (await res.json().catch(() => ({}))) as { error?: string };
          setIsCapturing(false);
          setPaymentError(data.error || "Payment could not be completed. Please try again.");
        }
      })
      .catch(() => {
        if (!active) return;
        setIsCapturing(false);
        setPaymentError("Network error while confirming payment. Please try again.");
      });
    return () => {
      active = false;
    };
  }, [activateSubscription, returnToken, success]);

  const handleFullPagePayPal = async () => {
    setIsRedirecting(true);
    setPaymentError(null);
    try {
      const res = await fetch("/api/paypal-order", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          planId: planKey,
          currency: paypalCurrency,
          amount: paypalAmount,
          returnUrl: `${window.location.origin}/checkout?plan=${planKey}`,
          cancelUrl: `${window.location.origin}/checkout?plan=${planKey}&cancelled=1`,
        }),
      });
      const data = (await res.json()) as { approveUrl?: string; error?: string };
      if (res.ok && data.approveUrl) {
        window.location.href = data.approveUrl;
        return;
      }
      setPaymentError(data.error || "Unable to open PayPal checkout. Please try again.");
    } catch {
      setPaymentError("Network error starting PayPal checkout. Please try again.");
    } finally {
      setIsRedirecting(false);
    }
  };

  useEffect(() => {
    if (!success && !returnToken) {
      void initPayPal();
    }
  }, [initPayPal, returnToken, success]);

  if (success) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-background px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-xl space-y-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="size-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="size-8" />
          </div>

          <h2 className="text-2xl font-black text-foreground">
            Payment Successful!
          </h2>

          <p className="text-xs text-muted-foreground leading-relaxed">
            Welcome to <strong className="text-foreground">ExamGlow Premium ({plan.name})</strong>. You now have full access to all Cambridge syllabus notes, definitions chapters, mock exams, and revision flashcards.
          </p>

          <div className="rounded-2xl border border-border/70 bg-muted/30 p-4 text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Plan:</span>
              <span className="font-bold text-foreground">{plan.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">Active (Pro)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Paid:</span>
              <span className="font-bold text-foreground">
                {currency ? formatPrice(planKey, currency) : "Paid"}
              </span>
            </div>
            {orderId && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">PayPal Order ID:</span>
                <span className="font-mono text-[11px] text-foreground">{orderId}</span>
              </div>
            )}
          </div>

          <div className="pt-2 space-y-2">
            <button
              type="button"
              onClick={() => navigate({ to: "/syllabus-notes" })}
              className="w-full rounded-2xl bg-ink py-3 text-xs font-bold text-ink-foreground shadow-sm hover:opacity-90"
            >
              Open Cambridge Notes &amp; Definitions →
            </button>
            <button
              type="button"
              onClick={() => navigate({ to: "/home" })}
              className="w-full rounded-2xl border border-border bg-background py-2.5 text-xs font-semibold text-foreground hover:bg-muted"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-white dark:bg-[#09090b] text-neutral-900 dark:text-neutral-100 px-4 py-8 sm:px-6">
      {/* Minimal Top Bar */}
      <header className="mx-auto flex max-w-3xl items-center justify-between pb-8">
        <Link
          to="/pricing"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back</span>
        </Link>

        <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
          <Lock className="size-3.5" />
          <span>Secure Checkout</span>
        </div>
      </header>

      <main className="mx-auto grid max-w-3xl gap-8 md:grid-cols-[1fr_1.15fr] items-start">
        {/* Order Summary */}
        <section className="space-y-6 pt-1">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
              ExamGlow Premium
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-semibold tracking-tight">
                {currency ? formatPrice(planKey, currency) : "..."}
              </span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                {plan.period}
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-neutral-700 dark:text-neutral-300">
              {plan.name}
            </p>
          </div>

          <ul className="space-y-2.5 border-t border-neutral-200 dark:border-neutral-800 pt-5 text-xs text-neutral-600 dark:text-neutral-400">
            {plan.features.slice(0, 4).map((feat, i) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="size-3.5 text-neutral-900 dark:text-white shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-neutral-200 dark:border-neutral-800 pt-4 text-sm font-medium">
            <span className="text-neutral-500 dark:text-neutral-400">Total due today</span>
            <span>{currency ? formatPrice(planKey, currency) : "..."}</span>
          </div>
        </section>

        {/* Payment Card */}
        <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#111113] p-6">
          <h1 className="text-sm font-semibold">Payment</h1>
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            Pay with PayPal or debit/credit card
          </p>

          <div className="mt-5 space-y-4">
            {paymentError && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 p-3 text-xs text-red-600 dark:text-red-400">
                <AlertCircle className="size-4 shrink-0 mt-0.5" />
                <span>{paymentError}</span>
              </div>
            )}

            {sdkError && (
              <div className="space-y-3 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 p-4 text-xs text-red-600 dark:text-red-400">
                <div className="flex items-start gap-2">
                  <AlertCircle className="size-4 shrink-0 mt-0.5" />
                  <span>{sdkError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => void initPayPal()}
                  className="rounded-lg bg-neutral-900 dark:bg-white px-3.5 py-2 text-xs font-medium text-white dark:text-neutral-900 hover:opacity-90 transition cursor-pointer"
                >
                  Retry
                </button>
              </div>
            )}

            {(!sdkReady || isCapturing) && !sdkError && (
              <div className="flex items-center justify-center gap-2 rounded-xl border border-neutral-200 dark:border-neutral-800 py-4 text-xs text-neutral-500">
                <Loader2 className="size-4 animate-spin" />
                <span>
                  {isCapturing ? "Confirming payment..." : "Loading PayPal..."}
                </span>
              </div>
            )}

            <div
              ref={paypalContainerRef}
              className={isCapturing ? "opacity-50 pointer-events-none min-h-[110px]" : "min-h-[110px]"}
            />

            <button
              type="button"
              disabled={isRedirecting || isCapturing}
              onClick={() => void handleFullPagePayPal()}
              className="w-full rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 py-2.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {isRedirecting ? "Opening PayPal..." : "Popup not loading? Pay on PayPal / Card (Full Page)"}
            </button>

            {currency.code !== paypalCurrency && (
              <p className="text-center text-[11px] text-neutral-500">
                Displayed in {currency.code} · Processed as {paypalAmount} {paypalCurrency} via PayPal
              </p>
            )}

            <p className="pt-1 text-center text-[11px] text-neutral-400">
              Cancel anytime · 30-day money-back guarantee
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
