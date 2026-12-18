import { createFileRoute } from "@tanstack/react-router";

const memoryImages = new Map<string, {
  imageKey: string;
  subjectId: string;
  chapterNumber: number;
  topicTitle: string;
  imageData: string;
  updatedAt: number;
}>();

type KVLike = {
  get: (k: string) => Promise<string | null>;
  put: (k: string, v: string) => Promise<void>;
  delete?: (k: string) => Promise<void>;
  list?: (opts?: { prefix?: string }) => Promise<{ keys: Array<{ name: string }> }>;
};

async function getBindings(): Promise<{
  kv?: KVLike | undefined;
  renderUrl: string;
  renderKey: string;
}> {
  const g = globalThis as unknown as {
    __env__?: Record<string, unknown>;
    EXAMGLOW_ACCOUNTS?: KVLike;
  };
  let cfEnv: Record<string, unknown> = g.__env__ ?? {};
  if (Object.keys(cfEnv).length === 0) {
    try {
      const cf = await import("cloudflare:workers");
      cfEnv = (cf.env as Record<string, unknown>) ?? {};
    } catch {}
  }

  const kv = (cfEnv["EXAMGLOW_ACCOUNTS"] as KVLike | undefined) ?? g.EXAMGLOW_ACCOUNTS;
  const renderUrl = (
    (cfEnv["RENDER_API_URL"] as string | undefined) ??
    process.env["RENDER_API_URL"] ??
    "https://exam-glow.onrender.com"
  )
    .trim()
    .replace(/\/+$/, "");

  const renderKey = (
    (cfEnv["RENDER_API_KEY"] as string | undefined) ??
    process.env["RENDER_API_KEY"] ??
    "examglow-render-2026"
  ).trim();

  return { kv, renderUrl, renderKey };
}

export const Route = createFileRoute("/api/topic-images")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const subject = url.searchParams.get("subject")?.trim() || "";
        const { kv, renderUrl, renderKey } = await getBindings();
        const map = new Map<string, string>();

        // 1. Render Postgres
        if (renderUrl) {
          try {
            const qs = subject ? `?subject=${encodeURIComponent(subject)}` : "";
            const rRes = await fetch(`${renderUrl}/topic-images${qs}`, {
              headers: renderKey ? { "x-api-key": renderKey } : {},
              signal: AbortSignal.timeout(30000),
            });
            if (rRes.ok) {
              const rData = (await rRes.json()) as {
                images?: Array<{ imageKey: string; imageData: string }>;
              };
              for (const img of rData.images ?? []) {
                if (img.imageKey && img.imageData) map.set(img.imageKey, img.imageData);
              }
            }
          } catch {}
        }

        // 2. KV fallback
        if (kv?.list) {
          try {
            const prefix = subject ? `topic_img:${subject}:` : "topic_img:";
            const listed = await kv.list({ prefix });
            for (const k of listed.keys) {
              const key = k.name.replace(/^topic_img:/, "");
              if (map.has(key)) continue;
              const raw = await kv.get(k.name);
              if (raw) map.set(key, raw);
            }
          } catch {}
        }

        // 3. Memory fallback
        for (const [k, v] of memoryImages.entries()) {
          if (subject && v.subjectId !== subject) continue;
          if (!map.has(k)) map.set(k, v.imageData);
        }

        return new Response(
          JSON.stringify({ images: Object.fromEntries(map.entries()) }),
          { headers: { "content-type": "application/json", "cache-control": "no-store" } }
        );
      },

      POST: async ({ request }) => {
        let body: {
          action?: "save" | "delete";
          adminKey?: string;
          imageKey?: string;
          subjectId?: string;
          chapterNumber?: number;
          topicTitle?: string;
          imageData?: string;
        };
        try {
          body = (await request.json()) as typeof body;
        } catch {
          return new Response(JSON.stringify({ error: "Invalid JSON" }), {
            status: 400,
            headers: { "content-type": "application/json" },
          });
        }

        if (body.adminKey !== "examglow-admin-2026") {
          return new Response(JSON.stringify({ error: "Unauthorized" }), {
            status: 401,
            headers: { "content-type": "application/json" },
          });
        }

        const imageKey = (body.imageKey ?? "").trim();
        if (!imageKey) {
          return new Response(JSON.stringify({ error: "imageKey required" }), {
            status: 400,
            headers: { "content-type": "application/json" },
          });
        }

        const { kv, renderUrl, renderKey } = await getBindings();

        if (body.action === "delete") {
          memoryImages.delete(imageKey);
          if (kv?.delete) {
            try { await kv.delete(`topic_img:${imageKey}`); } catch {}
          }
          if (renderUrl) {
            try {
              await fetch(`${renderUrl}/topic-images`, {
                method: "DELETE",
                headers: {
                  "content-type": "application/json",
                  ...(renderKey ? { "x-api-key": renderKey } : {}),
                },
                body: JSON.stringify({ imageKey }),
                signal: AbortSignal.timeout(30000),
              });
            } catch {}
          }
          return new Response(JSON.stringify({ success: true }), {
            headers: { "content-type": "application/json" },
          });
        }

        const subjectId = (body.subjectId ?? "").trim();
        const chapterNumber = Number(body.chapterNumber) || 0;
        const topicTitle = (body.topicTitle ?? "").trim();
        const imageData = (body.imageData ?? "").trim();

        if (!subjectId || !topicTitle || !imageData) {
          return new Response(
            JSON.stringify({ error: "subjectId, topicTitle, and imageData required" }),
            { status: 400, headers: { "content-type": "application/json" } }
          );
        }

        memoryImages.set(imageKey, {
          imageKey,
          subjectId,
          chapterNumber,
          topicTitle,
          imageData,
          updatedAt: Date.now(),
        });

        if (kv) {
          try { await kv.put(`topic_img:${imageKey}`, imageData); } catch {}
        }

        if (renderUrl) {
          try {
            await fetch(`${renderUrl}/topic-images`, {
              method: "POST",
              headers: {
                "content-type": "application/json",
                ...(renderKey ? { "x-api-key": renderKey } : {}),
              },
              body: JSON.stringify({ imageKey, subjectId, chapterNumber, topicTitle, imageData }),
              signal: AbortSignal.timeout(30000),
            });
          } catch {}
        }

        return new Response(JSON.stringify({ success: true, imageKey }), {
          headers: { "content-type": "application/json" },
        });
      },
    },
  },
});
