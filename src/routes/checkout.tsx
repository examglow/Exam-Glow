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
    name: "Weekly Plan",
    period: "billed every week",
    days: 7,
    features: [
      "Full Cambridge syllabus notes for all 40+ subjects",
      "Important Definitions chapters with exact marking criteria",
      "Unlimited Cambridge mock exams & past papers",
      "Flashcard generator & active recall revision",
      "Online tutor booking discounts",
      "Cancel anytime",
    ],
  },
  termly: {
    name: "3 Months (Term Pass)",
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
    name: "1 Year Complete Pass",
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
  const { plan: searchPlan } = useSearch({ from: "/checkout" });
  const planKey = PLANS[searchPlan] ? searchPlan : "termly";
  const plan = PLANS[planKey]!;

  const [currency, setCurrency] = useState<CurrencyInfo | null>(null);
  const [sdkReady, setSdkReady] = useState(false);
  const [sdkError, setSdkError] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const paypalContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    detectCurrency().then(setCurrency);
  }, []);

  const paypalCurrency =
    currency && PAYPAL_SUPPORTED_CURRENCIES.has(currency.code) ? currency.code : "USD";
  const paypalAmount =
    currency && PAYPAL_SUPPORTED_CURRENCIES.has(currency.code)
      ? convertPrice(planKey, currency)
      : convertPrice(planKey, CURRENCIES["USD"]);

  const activateSubscription = useCallback(
    (capturedOrderId?: string) => {
      const expiry = new Date(Date.now() + plan.days * 24 * 60 * 60 * 1000).toISOString();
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
      if (capturedOrderId) setOrderId(capturedOrderId);
      setIsCapturing(false);
      setSuccess(true);
    },
    [plan.days, plan.name, planKey]
  );

  const initPayPal = useCallback(async () => {
    if (!currency) return;
    setSdkError(null);
    setPaymentError(null);
    setSdkReady(false);

    try {
      await loadPayPalSDK(paypalCurrency);
      if (!window.paypal?.Buttons || !paypalContainerRef.current) {
        setSdkError("PayPal checkout could not be initialized. Please retry.");
        return;
      }

      paypalContainerRef.current.innerHTML = "";
      await window.paypal
        .Buttons({
          style: {
            layout: "vertical",
            color: "blue",
            shape: "pill",
            label: "paypal",
            height: 45,
          },
          createOrder: (_data, actions) =>
            actions.order.create({
              purchase_units: [
                {
                  description: `ExamGlow Premium — ${plan.name}`,
                  amount: {
                    currency_code: paypalCurrency,
                    value: paypalAmount,
                  },
                },
              ],
            }),
          onApprove: async (data, actions) => {
            setIsCapturing(true);
            setPaymentError(null);
            try {
              await actions.order.capture();
              activateSubscription(data.orderID);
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
        })
        .render(paypalContainerRef.current);

      setSdkReady(true);
    } catch (err) {
      console.error("Failed to load PayPal SDK:", err);
      setSdkError("Unable to load PayPal checkout. Check your connection or ad-blocker and retry.");
    }
  }, [activateSubscription, currency, paypalAmount, paypalCurrency, plan.name]);

  useEffect(() => {
    if (currency && !success) {
      void initPayPal();
    }
  }, [currency, initPayPal, success]);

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
    <div className="min-h-dvh bg-background px-4 py-6 text-foreground sm:px-6 lg:px-8">
      {/* Top Header */}
      <div className="mx-auto flex max-w-4xl items-center justify-between pb-6 border-b border-border/60">
        <Link
          to="/pricing"
          className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" /> Change Plan
        </Link>

        <div className="flex items-center gap-2">
          <img
            src={logoMark}
            alt="ExamGlow"
            width={28}
            height={28}
            className="size-7 rounded-full bg-primary/10 p-0.5"
          />
          <span className="font-bold text-sm text-foreground">Secure Checkout</span>
        </div>

        <span className="text-xs text-muted-foreground flex items-center gap-1">
          <Lock className="size-3 text-emerald-500" /> 256-bit SSL
        </span>
      </div>

      <div className="mx-auto grid max-w-4xl gap-8 py-8 sm:py-12 md:grid-cols-[1.1fr_0.9fr]">
        {/* Left: Real-Time PayPal & Card Checkout */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-border/60">
              <div>
                <h2 className="text-base font-bold text-foreground">
                  Complete Payment
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Pay securely with PayPal or Debit / Credit Card
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <CreditCard className="size-4 text-primary" />
                <span>PayPal &amp; Cards</span>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {paymentError && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-destructive/30 bg-destructive/10 p-3.5 text-xs text-destructive">
                  <AlertCircle className="size-4 shrink-0 mt-0.5" />
                  <span>{paymentError}</span>
                </div>
              )}

              {sdkError && (
                <div className="space-y-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-xs text-destructive">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="size-4 shrink-0 mt-0.5" />
                    <span>{sdkError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void initPayPal()}
                    className="rounded-xl bg-foreground px-4 py-2 text-xs font-semibold text-background hover:opacity-90 transition cursor-pointer"
                  >
                    Retry Loading PayPal
                  </button>
                </div>
              )}

              {(!sdkReady || isCapturing) && !sdkError && (
                <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-border/70 bg-muted/30 py-6 text-xs text-muted-foreground">
                  <Loader2 className="size-4 animate-spin text-primary" />
                  <span>
                    {isCapturing
                      ? "Finalizing your payment..."
                      : "Loading secure PayPal & Card checkout..."}
                  </span>
                </div>
              )}

              {/* Official PayPal JS SDK Buttons Container */}
              <div
                ref={paypalContainerRef}
                className={!sdkReady || isCapturing ? "hidden" : "min-h-[110px]"}
              />

              <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
                <Lock className="size-3 text-emerald-500" />
                <span>Encrypted checkout powered by PayPal · Instant Pro activation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Order Summary
            </h3>

            <div className="mt-4 pb-4 border-b border-border/60">
              <div className="flex items-baseline justify-between">
                <h4 className="text-base font-bold text-foreground">{plan.name}</h4>
                <span className="text-lg font-black text-foreground">
                  {currency ? formatPrice(planKey, currency) : "..."}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{plan.period}</p>
            </div>

            <div className="mt-4 space-y-2.5 text-xs text-foreground/80">
              <p className="font-semibold text-foreground text-[11px] uppercase tracking-wider">
                Included in your plan:
              </p>
              {plan.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-2">
                  <Check className="size-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-border/60 pt-4 flex items-center justify-between text-sm font-bold">
              <span>Total Due Today:</span>
              <span className="text-lg font-black text-foreground">
                {currency ? formatPrice(planKey, currency) : "..."}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-border/70 bg-muted/30 p-4 text-xs text-muted-foreground space-y-1.5">
            <p className="font-semibold text-foreground flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-emerald-500" /> 100% Risk-Free Guarantee
            </p>
            <p className="leading-relaxed">
              If ExamGlow doesn't help you understand your Cambridge topics faster and boost your test scores, contact support within 30 days for a full refund.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
