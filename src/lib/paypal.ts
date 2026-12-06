/**
 * PayPal integration — country detection, live FX exchange rates, + JS SDK loader.
 * Client ID is read from VITE_PAYPAL_CLIENT_ID env var (build-time or runtime).
 */

export const PAYPAL_CLIENT_ID =
  (import.meta.env["VITE_PAYPAL_CLIENT_ID"] as string | undefined)?.trim() || "";

// ─── Currency & Country Auto-Detection ────────────────────────────────────────

export type CurrencyCode =
  | "USD" | "GBP" | "EUR" | "GHS" | "NGN" | "ZAR" | "KES" | "EGP"
  | "AED" | "SAR" | "CAD" | "AUD" | "INR" | "PKR" | "BDT" | "LKR"
  | "SGD" | "MYR" | "NZD" | "JPY" | "CHF" | "SEK" | "NOK" | "DKK"
  | "BRL" | "MXN" | "TRY" | "PHP" | "THB" | "HKD";

export type CurrencyInfo = {
  code: CurrencyCode;
  symbol: string;
  rate: number; // units per 1 USD (fallback rate, updated live via FX API)
  decimals: number;
  countryName?: string;
};

export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  USD: { code: "USD", symbol: "$",     rate: 1,       decimals: 2 },
  GBP: { code: "GBP", symbol: "£",     rate: 0.79,    decimals: 2 },
  EUR: { code: "EUR", symbol: "€",     rate: 0.92,    decimals: 2 },
  GHS: { code: "GHS", symbol: "GH₵",   rate: 15.8,    decimals: 2 },
  NGN: { code: "NGN", symbol: "₦",     rate: 1620,    decimals: 0 },
  ZAR: { code: "ZAR", symbol: "R",     rate: 18.2,    decimals: 2 },
  KES: { code: "KES", symbol: "KSh ",  rate: 129,     decimals: 0 },
  EGP: { code: "EGP", symbol: "E£",    rate: 49.5,    decimals: 2 },
  AED: { code: "AED", symbol: "AED ",  rate: 3.67,    decimals: 2 },
  SAR: { code: "SAR", symbol: "SAR ",  rate: 3.75,    decimals: 2 },
  CAD: { code: "CAD", symbol: "CA$",   rate: 1.38,    decimals: 2 },
  AUD: { code: "AUD", symbol: "A$",    rate: 1.54,    decimals: 2 },
  INR: { code: "INR", symbol: "₹",     rate: 84.5,    decimals: 0 },
  PKR: { code: "PKR", symbol: "Rs ",   rate: 278,     decimals: 0 },
  BDT: { code: "BDT", symbol: "৳",     rate: 119.5,   decimals: 0 },
  LKR: { code: "LKR", symbol: "Rs ",   rate: 295,     decimals: 0 },
  SGD: { code: "SGD", symbol: "S$",    rate: 1.34,    decimals: 2 },
  MYR: { code: "MYR", symbol: "RM",    rate: 4.45,    decimals: 2 },
  NZD: { code: "NZD", symbol: "NZ$",   rate: 1.67,    decimals: 2 },
  JPY: { code: "JPY", symbol: "¥",     rate: 152,     decimals: 0 },
  CHF: { code: "CHF", symbol: "CHF ",  rate: 0.88,    decimals: 2 },
  SEK: { code: "SEK", symbol: "kr ",   rate: 10.7,    decimals: 2 },
  NOK: { code: "NOK", symbol: "kr ",   rate: 10.9,    decimals: 2 },
  DKK: { code: "DKK", symbol: "kr ",   rate: 6.95,    decimals: 2 },
  BRL: { code: "BRL", symbol: "R$",    rate: 5.75,    decimals: 2 },
  MXN: { code: "MXN", symbol: "MX$",   rate: 20.1,    decimals: 2 },
  TRY: { code: "TRY", symbol: "₺",     rate: 34.5,    decimals: 2 },
  PHP: { code: "PHP", symbol: "₱",     rate: 58.5,    decimals: 0 },
  THB: { code: "THB", symbol: "฿",     rate: 34.5,    decimals: 0 },
  HKD: { code: "HKD", symbol: "HK$",   rate: 7.78,    decimals: 2 },
};

const COUNTRY_CURRENCY: Record<string, CurrencyCode> = {
  US: "USD",
  GB: "GBP", UK: "GBP",
  IE: "EUR", DE: "EUR", FR: "EUR", IT: "EUR", ES: "EUR", NL: "EUR",
  BE: "EUR", AT: "EUR", PT: "EUR", FI: "EUR", GR: "EUR", LU: "EUR",
  GH: "GHS",
  NG: "NGN",
  ZA: "ZAR",
  KE: "KES",
  EG: "EGP",
  AE: "AED",
  SA: "SAR",
  CA: "CAD",
  AU: "AUD",
  IN: "INR",
  PK: "PKR",
  BD: "BDT",
  LK: "LKR",
  SG: "SGD",
  MY: "MYR",
  NZ: "NZD",
  JP: "JPY",
  CH: "CHF",
  SE: "SEK",
  NO: "NOK",
  DK: "DKK",
  BR: "BRL",
  MX: "MXN",
  TR: "TRY",
  PH: "PHP",
  TH: "THB",
  HK: "HKD",
};

const FX_CACHE_KEY = "examglow.fx_rates_v1";

async function fetchLiveRates(): Promise<Record<string, number> | null> {
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(FX_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { ts: number; rates: Record<string, number> };
        if (Date.now() - parsed.ts < 6 * 60 * 60 * 1000 && parsed.rates) {
          return parsed.rates;
        }
      }
    } catch {}
  }

  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { rates?: Record<string, number> };
    if (data.rates && typeof window !== "undefined") {
      try {
        localStorage.setItem(FX_CACHE_KEY, JSON.stringify({ ts: Date.now(), rates: data.rates }));
      } catch {}
    }
    return data.rates ?? null;
  } catch {
    return null;
  }
}

export async function detectCurrency(): Promise<CurrencyInfo> {
  let countryCode = "";

  // 1. Fast, reliable Cloudflare edge country header via /api/paypal-order
  try {
    const res = await fetch("/api/paypal-order", { signal: AbortSignal.timeout(3000) });
    if (res.ok) {
      const data = (await res.json()) as { country?: string };
      if (data.country) countryCode = data.country.toUpperCase();
    }
  } catch {}

  // 2. Fallback to ipapi.co if no CF country header (e.g. local dev)
  if (!countryCode) {
    try {
      const res = await fetch("https://ipapi.co/json/", { signal: AbortSignal.timeout(3500) });
      if (res.ok) {
        const data = (await res.json()) as { country_code?: string };
        if (data.country_code) countryCode = data.country_code.toUpperCase();
      }
    } catch {}
  }

  const code = COUNTRY_CURRENCY[countryCode] ?? "USD";
  const base = CURRENCIES[code];

  // Apply live exchange rate if available
  const liveRates = await fetchLiveRates();
  const liveRate = liveRates?.[code];
  if (typeof liveRate === "number" && liveRate > 0) {
    return { ...base, rate: liveRate };
  }

  return base;
}

const USD_PRICES: Record<string, number> = {
  weekly: 2.00,
  monthly: 10.00,
  termly: 24.00,
  "3months": 24.00,
  yearly: 34.00,
  "1year": 34.00,
  "exam-pass": 24.00,
};

export function convertPrice(planId: string, currency: CurrencyInfo): string {
  const converted = (USD_PRICES[planId] ?? 0) * currency.rate;
  return currency.decimals === 0
    ? Math.round(converted).toString()
    : converted.toFixed(currency.decimals);
}

export function formatPrice(planId: string, currency: CurrencyInfo): string {
  const numStr = convertPrice(planId, currency);
  const formatted = Number(numStr).toLocaleString(undefined, {
    minimumFractionDigits: currency.decimals,
    maximumFractionDigits: currency.decimals,
  });
  return `${currency.symbol}${formatted}`;
}

// ─── PayPal SDK loader ────────────────────────────────────────────────────────

declare global {
  interface Window {
    paypal?: {
      Buttons: (cfg: PayPalButtonConfig) => {
        render: (el: HTMLElement) => Promise<void>;
        isEligible: () => boolean;
      };
    };
  }
}

export type PayPalButtonConfig = {
  style?: {
    layout?: "vertical" | "horizontal";
    color?: "gold" | "blue" | "silver" | "white" | "black";
    shape?: "rect" | "pill";
    label?: "paypal" | "checkout" | "buynow" | "pay";
    height?: number;
    tagline?: boolean;
  };
  createOrder: (
    data: unknown,
    actions: { order: { create: (o: unknown) => Promise<string> } }
  ) => Promise<string>;
  onApprove: (
    data: { orderID: string },
    actions: { order: { capture: () => Promise<unknown> } }
  ) => Promise<void>;
  onError?: (err: unknown) => void;
  onCancel?: () => void;
};

export const PAYPAL_SUPPORTED_CURRENCIES = new Set<string>([
  "AUD", "BRL", "CAD", "CNY", "CZK", "DKK", "EUR", "HKD", "HUF", "ILS",
  "JPY", "MYR", "MXN", "TWD", "NZD", "NOK", "PHP", "PLN", "GBP", "SGD",
  "SEK", "CHF", "THB", "USD",
]);

let _sdkPromise: Promise<void> | null = null;
let _sdkCurrency: string | null = null;

export function loadPayPalSDK(currency: string = "USD", clientIdOverride?: string): Promise<void> {
  const clientId = (clientIdOverride ?? PAYPAL_CLIENT_ID).trim();
  if (!clientId) {
    return Promise.reject(new Error("MISSING_CLIENT_ID"));
  }
  if (clientId.startsWith("E")) {
    return Promise.reject(new Error("SECRET_USED_AS_CLIENT_ID"));
  }

  if (typeof window !== "undefined" && window.paypal?.Buttons) {
    return Promise.resolve();
  }

  const safeCurrency = PAYPAL_SUPPORTED_CURRENCIES.has(currency) ? currency : "USD";

  if (_sdkPromise && _sdkCurrency === safeCurrency) return _sdkPromise;

  if (typeof document !== "undefined") {
    document.getElementById("paypal-sdk")?.remove();
  }
  _sdkPromise = null;
  _sdkCurrency = safeCurrency;

  _sdkPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.id = "paypal-sdk";
    s.src = [
      `https://www.paypal.com/sdk/js`,
      `?client-id=${clientId}`,
      `&currency=${safeCurrency}`,
      `&intent=capture`,
      `&components=buttons`,
      `&enable-funding=card`,
    ].join("");
    s.async = true;
    s.onload = () => resolve();
    s.onerror = (err) => {
      _sdkPromise = null;
      reject(err);
    };
    document.head.appendChild(s);
  });

  return _sdkPromise;
}
