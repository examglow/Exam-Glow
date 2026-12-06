import { createFileRoute } from "@tanstack/react-router";

const PAYPAL_API = "https://api-m.paypal.com";

async function getAccessToken(clientId: string, secret: string): Promise<string> {
  const res = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${btoa(`${clientId}:${secret}`)}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  const data = (await res.json()) as { access_token?: string; error_description?: string };
  if (!res.ok || !data.access_token) {
    throw new Error(data.error_description ?? "PayPal auth failed");
  }
  return data.access_token;
}

/**
 * POST /api/paypal-order
 * Creates a PayPal order server-side and returns the order ID to the frontend.
 * The frontend uses this ID to initialise PayPal Card Fields.
 */
async function getEnvVar(key: string): Promise<string> {
  const gEnv = (globalThis as { __env__?: Record<string, unknown> }).__env__;
  const fromGlobal = gEnv?.[key];
  if (typeof fromGlobal === "string" && fromGlobal.trim()) return fromGlobal.trim();
  const fromProcess = (process.env[key] as string | undefined)?.trim();
  if (fromProcess) return fromProcess;
  try {
    const cf = await import("cloudflare:workers");
    const val = (cf.env as Record<string, unknown> | undefined)?.[key];
    if (typeof val === "string" && val.trim()) return val.trim();
  } catch {}
  return "";
}

export const Route = createFileRoute("/api/paypal-order")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const clientId = await getEnvVar("VITE_PAYPAL_CLIENT_ID");
        const country = request.headers.get("cf-ipcountry") ?? "";
        return new Response(JSON.stringify({ clientId, country }), {
          headers: { "content-type": "application/json", "cache-control": "no-store" },
        });
      },
      POST: async ({ request }) => {
        const headers = { "content-type": "application/json" };

        const clientId = await getEnvVar("VITE_PAYPAL_CLIENT_ID");
        const secret = await getEnvVar("PAYPAL_CLIENT_SECRET");

        if (!clientId || !secret) {
          return new Response(
            JSON.stringify({
              error: "PayPal secret not configured. Add PAYPAL_CLIENT_SECRET to Cloudflare environment variables.",
            }),
            { status: 500, headers },
          );
        }

        let body: { amount?: string; currency?: string; planId?: string; returnUrl?: string; cancelUrl?: string };
        try {
          body = (await request.json()) as typeof body;
        } catch {
          return new Response(JSON.stringify({ error: "Invalid request body" }), {
            status: 400,
            headers,
          });
        }

        const { amount, currency, planId, returnUrl, cancelUrl } = body;
        if (!amount || !currency || !planId) {
          return new Response(
            JSON.stringify({ error: "Missing required fields: amount, currency, planId" }),
            { status: 400, headers },
          );
        }

        try {
          const accessToken = await getAccessToken(clientId, secret);
          const origin = new URL(request.url).origin;

          const orderRes = await fetch(`${PAYPAL_API}/v2/checkout/orders`, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
              "PayPal-Request-Id": `EG-${planId}-${Date.now()}`,
            },
            body: JSON.stringify({
              intent: "CAPTURE",
              purchase_units: [
                {
                  description: `ExamGlow ${planId} plan`,
                  amount: {
                    currency_code: currency.toUpperCase(),
                    value: amount,
                  },
                },
              ],
              payment_source: {
                paypal: {
                  experience_context: {
                    brand_name: "ExamGlow",
                    landing_page: "GUEST_CHECKOUT",
                    user_action: "PAY_NOW",
                    return_url: returnUrl || `${origin}/checkout?plan=${planId}`,
                    cancel_url: cancelUrl || `${origin}/checkout?plan=${planId}&cancelled=1`,
                  },
                },
              },
            }),
          });

          const orderData = (await orderRes.json()) as {
            id?: string;
            links?: { rel: string; href: string }[];
            details?: { description?: string }[];
          };

          if (!orderRes.ok || !orderData.id) {
            const msg =
              orderData.details?.[0]?.description ?? "Failed to create PayPal order";
            return new Response(JSON.stringify({ error: msg }), {
              status: orderRes.status,
              headers,
            });
          }

          const approveUrl =
            orderData.links?.find((l) => l.rel === "payer-action" || l.rel === "approve")?.href ??
            null;

          return new Response(
            JSON.stringify({ id: orderData.id, orderId: orderData.id, approveUrl }),
            { headers },
          );
        } catch (err: unknown) {
          const msg = err instanceof Error ? err.message : "PayPal order creation failed";
          return new Response(JSON.stringify({ error: msg }), { status: 500, headers });
        }
      },
    },
  },
});
