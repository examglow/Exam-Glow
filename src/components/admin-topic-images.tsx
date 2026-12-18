import { useEffect, useMemo, useRef, useState } from "react";
import { Upload, Trash2, Check, Loader2, Image as ImageIcon } from "lucide-react";
import { SYLLABUS_NOTES } from "@/lib/syllabus-notes";
import { BIOLOGY_CORE } from "@/lib/notes/biology-core";
import { CHEMISTRY_CORE } from "@/lib/notes/chemistry-core";
import { PHYSICS_CORE } from "@/lib/notes/physics-core";
import { MATHEMATICS_CORE } from "@/lib/notes/mathematics-core";
import type { Chapter } from "@/lib/notes/types";

const ADMIN_KEY = "examglow-admin-2026";

function extractFigureSrc(figure?: string): string | null {
  if (!figure) return null;
  const match = figure.match(/!\[[^\]]*\]\(([^)]+)\)/);
  return match?.[1] ?? null;
}

async function compressImageToDataUrl(file: File): Promise<string> {
  const rawUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });

  return new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 1400;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const scale = maxDim / Math.max(width, height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
        return;
      }
      resolve(rawUrl);
    };
    img.onerror = () => resolve(rawUrl);
    img.src = rawUrl;
  });
}

export function AdminTopicImages() {
  const [subjectId, setSubjectId] = useState<string>(SYLLABUS_NOTES[0]?.id || "chemistry");
  const [level, setLevel] = useState<"extended" | "core">("extended");
  const [uploaded, setUploaded] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [savedKey, setSavedKey] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const pendingTargetRef = useRef<{
    imageKey: string;
    chapterNumber: number;
    topicTitle: string;
  } | null>(null);

  const hasCore = useMemo(
    () => ["biology", "chemistry", "physics", "mathematics"].includes(subjectId),
    [subjectId]
  );

  const chapters: Chapter[] = useMemo(() => {
    if (hasCore && level === "core") {
      if (subjectId === "biology") return BIOLOGY_CORE.chapters;
      if (subjectId === "chemistry") return CHEMISTRY_CORE.chapters;
      if (subjectId === "physics") return PHYSICS_CORE.chapters;
      if (subjectId === "mathematics") return MATHEMATICS_CORE.chapters;
    }
    return SYLLABUS_NOTES.find((s) => s.id === subjectId)?.chapters ?? [];
  }, [subjectId, level, hasCore]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(`/api/topic-images?subject=${encodeURIComponent(subjectId)}`)
      .then((r) => (r.ok ? r.json() : { images: {} }))
      .then((data: { images?: Record<string, string> }) => {
        if (!cancelled && data.images) setUploaded(data.images);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [subjectId]);

  function triggerUpload(imageKey: string, chapterNumber: number, topicTitle: string) {
    pendingTargetRef.current = { imageKey, chapterNumber, topicTitle };
    fileInputRef.current?.click();
  }

  async function handleFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    const target = pendingTargetRef.current;
    if (!file || !target) return;

    setBusyKey(target.imageKey);
    try {
      const imageData = await compressImageToDataUrl(file);
      const res = await fetch("/api/topic-images", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          action: "save",
          adminKey: ADMIN_KEY,
          imageKey: target.imageKey,
          subjectId,
          chapterNumber: target.chapterNumber,
          topicTitle: target.topicTitle,
          imageData,
        }),
      });
      if (res.ok) {
        setUploaded((prev) => ({ ...prev, [target.imageKey]: imageData }));
        setSavedKey(target.imageKey);
        setTimeout(() => setSavedKey((k) => (k === target.imageKey ? null : k)), 2000);
      }
    } finally {
      setBusyKey(null);
      pendingTargetRef.current = null;
    }
  }

  async function handleDelete(imageKey: string) {
    setBusyKey(imageKey);
    try {
      const res = await fetch("/api/topic-images", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          action: "delete",
          adminKey: ADMIN_KEY,
          imageKey,
        }),
      });
      if (res.ok) {
        setUploaded((prev) => {
          const next = { ...prev };
          delete next[imageKey];
          return next;
        });
      }
    } finally {
      setBusyKey(null);
    }
  }

  return (
    <div className="space-y-5">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => void handleFileSelected(e)}
      />

      {/* Subject & Level Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={subjectId}
          onChange={(e) => {
            setSubjectId(e.target.value);
            setLevel("extended");
          }}
          className="rounded-full border border-zinc-800 bg-[#141416] px-4 py-2 text-xs font-semibold text-white outline-none focus:border-pink-500 cursor-pointer"
        >
          {SYLLABUS_NOTES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.chapters.length} ch)
            </option>
          ))}
        </select>

        {hasCore && (
          <div className="flex items-center gap-1 rounded-full border border-zinc-800 bg-[#141416] p-1">
            {(["extended", "core"] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevel(lvl)}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize transition cursor-pointer ${
                  level === lvl ? "bg-pink-500 text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        )}

        {loading && (
          <span className="flex items-center gap-1.5 text-xs text-zinc-400">
            <Loader2 className="size-3.5 animate-spin" />
            Loading saved images…
          </span>
        )}
      </div>

      {/* Chapters & Every Topic */}
      <div className="space-y-4">
        {chapters.map((ch) => (
          <div key={ch.number} className="rounded-2xl border border-zinc-800 bg-[#141416] overflow-hidden">
            <div className="border-b border-zinc-800 bg-[#18181b] px-4 py-3 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-pink-400">
                  Chapter {ch.number}
                </span>
                <h3 className="text-sm font-semibold text-white">{ch.title}</h3>
              </div>
              <span className="text-xs text-zinc-400">{ch.subheadings.length} topic(s)</span>
            </div>

            <div className="divide-y divide-zinc-800/80">
              {ch.subheadings.map((sub, idx) => {
                const effectiveLevel = hasCore ? level : "default";
                const imageKey = `${subjectId}::${effectiveLevel}::${ch.number}::${sub.title}`;
                const uploadedSrc = uploaded[imageKey];
                const builtInSrc = extractFigureSrc(sub.figure);
                const previewSrc = uploadedSrc || builtInSrc;
                const isBusy = busyKey === imageKey;
                const isSaved = savedKey === imageKey;

                return (
                  <div
                    key={`${ch.number}-${idx}-${sub.title}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 hover:bg-zinc-800/30 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {previewSrc ? (
                        <img
                          src={previewSrc}
                          alt={sub.title}
                          className="size-12 shrink-0 rounded-xl border border-zinc-700 object-cover bg-zinc-900"
                        />
                      ) : (
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-600">
                          <ImageIcon className="size-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-zinc-100 truncate">{sub.title}</p>
                        <p className="text-[11px] text-zinc-500">
                          {uploadedSrc ? "Custom uploaded image" : builtInSrc ? "Built-in image" : "No image yet"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => triggerUpload(imageKey, ch.number, sub.title)}
                        className="flex items-center gap-1.5 rounded-full bg-pink-500 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-pink-400 disabled:opacity-50 transition cursor-pointer"
                      >
                        {isBusy ? (
                          <Loader2 className="size-3.5 animate-spin" />
                        ) : isSaved ? (
                          <Check className="size-3.5" />
                        ) : (
                          <Upload className="size-3.5" />
                        )}
                        <span>{isSaved ? "Saved" : previewSrc ? "Replace" : "Upload"}</span>
                      </button>

                      {uploadedSrc && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDelete(imageKey)}
                          title="Remove uploaded image"
                          className="flex size-8 items-center justify-center rounded-full border border-zinc-700 text-zinc-400 hover:bg-rose-500/15 hover:text-rose-400 transition cursor-pointer"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
