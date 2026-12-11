import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  ListChecks,
  Layers,
  X,
  Mic,
  Volume2,
  VolumeX,
  Plus,
  FileText,
  Image as ImageIcon,
  FileUp,
  Paperclip,
  ArrowUp,
  ArrowUpRight,
  Trash2,
  Loader2,
  Video,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  History,
  Calculator,
  Atom,
  Dna,
  Globe2,
  Code2,
  PanelLeftClose,
  PanelLeftOpen,
  Square,
  Clock,
  Brain,
  SlidersHorizontal,
} from "lucide-react";

import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { MessageResponse } from "@/components/ai-elements/message";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { callGemini, cleanUnnecessaryDollars, type ChatMessage } from "@/lib/ai-router";
import { incrementAiMessageCount } from "@/lib/onboarding";
import { readYumnaPersona, saveYumnaPersona, scheduleCloudSync } from "@/lib/account-sync";
import { checkAndTrackAiMessage } from "@/lib/guest-gate";
import { playRealisticVoice, stopRealisticVoice } from "@/lib/gemini-tts";
import { extractPdfText } from "@/lib/pdf-extract";

type UploadedAttachment = {
  name: string;
  type: "pdf" | "image" | "doc";
  mimeType?: string | undefined;
  data?: string | undefined; // base64
  content?: string | undefined;
};

type ChatSession = {
  id: string;
  title: string;
  updatedAt: number;
  messages: ChatMessage[];
};

const CHAT_STORAGE_KEY = "examglow.chat_sessions";
const ACTIVE_SESSION_KEY = "examglow.active_chat_id";

function extractYouTubeId(text: string): string | null {
  if (!text) return null;
  const match = text.match(
    /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i
  );
  return match ? match[1]! : null;
}

function YouTubeVideoCard({ videoId }: { videoId: string }) {
  return (
    <div className="my-4 overflow-hidden rounded-2xl border border-border bg-card shadow-sm max-w-2xl">
      <div className="flex items-center gap-2 border-b border-border bg-secondary/50 px-4 py-2.5 text-xs font-medium">
        <span className="flex size-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-foreground font-semibold">Video Study Session</span>
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground ml-auto">
          YouTube Player
        </span>
      </div>
      <div className="relative aspect-video w-full bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1`}
          title="YouTube Video Player"
          className="absolute inset-0 size-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
}

const subjectsList = [
  { name: "All Topics", icon: Sparkles },
  { name: "Mathematics", icon: Calculator },
  { name: "Physics", icon: Atom },
  { name: "Biology & Chem", icon: Dna },
  { name: "Computer Science", icon: Code2 },
  { name: "Humanities", icon: Globe2 },
];

const topicStarters = [
  {
    subject: "Mathematics",
    title: "Master Calculus Derivatives",
    prompt: "Explain the chain rule and product rule in calculus with 2 intuitive step-by-step examples.",
    badge: "Calculus",
  },
  {
    subject: "Physics",
    title: "Electromagnetic Induction",
    prompt: "Explain Faraday's Law and Lenz's Law with practical everyday diagrams and past paper tips.",
    badge: "Physics",
  },
  {
    subject: "Biology & Chem",
    title: "Cellular Respiration vs Photosynthesis",
    prompt: "Compare Cellular Respiration and Photosynthesis with a detailed comparison table and energy balance.",
    badge: "Biology",
  },
  {
    subject: "Computer Science",
    title: "Algorithms & Time Complexity",
    prompt: "Explain Big O notation (O(1), O(n), O(n log n), O(n^2)) using real-world sorting analogies.",
    badge: "Algorithms",
  },
  {
    subject: "Humanities",
    title: "Macroeconomics Inflation Models",
    prompt: "Explain Demand-Pull vs Cost-Push inflation and how central banks use interest rates to intervene.",
    badge: "Economics",
  },
  {
    subject: "All Topics",
    title: "Watch & Explain YouTube Lesson",
    prompt: "https://www.youtube.com/watch?v=",
    badge: "Video Tutor",
  },
];

function cleanSpeechText(text: string): string {
  return text
    .replace(
      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F1E6}-\u{1F1FF}]/gu,
      ""
    )
    .replace(/[*_#`$]/g, "")
    .replace(/\[.*?\]/g, "")
    .replace(/https?:\/\/\S+/g, "")
    .slice(0, 800);
}

export function StudyChat({
  className = "",
  onClose,
  isMini = false,
}: {
  className?: string;
  onClose?: () => void;
  isMini?: boolean;
}) {
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(CHAT_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [currentSessionId, setCurrentSessionId] = useState<string>(() => {
    if (typeof window === "undefined") return "initial";
    return localStorage.getItem(ACTIVE_SESSION_KEY) || `chat-${Date.now()}`;
  });

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState(() => {
    if (typeof window === "undefined") return "";
    const pending = localStorage.getItem("examglow.pending_ai_query");
    if (pending) {
      localStorage.removeItem("examglow.pending_ai_query");
      return pending;
    }
    return "";
  });
  const [status, setStatus] = useState<"ready" | "submitted" | "streaming">("ready");
  const [error, setError] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("All Topics");
  const [playingMsgIdx, setPlayingMsgIdx] = useState<number | null>(null);
  const [voiceLoadingIdx, setVoiceLoadingIdx] = useState<number | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  // Abort controller for in-flight requests
  const abortControllerRef = useRef<AbortController | null>(null);

  // Dictation Speech-to-Text
  const [isDictating, setIsDictating] = useState(false);
  const dictationRecoRef = useRef<any>(null);

  const [uploadOpen, setUploadOpen] = useState(false);
  const [attachment, setAttachment] = useState<UploadedAttachment | null>(null);
  const [thinkMode, setThinkMode] = useState(false);
  const [yumnaPersona, setYumnaPersona] = useState<string>(() => readYumnaPersona());
  const [personaOpen, setPersonaOpen] = useState(false);
  const [personaDraft, setPersonaDraft] = useState<string>("");

  useEffect(() => {
    const onSynced = () => {
      try {
        const raw = localStorage.getItem(CHAT_STORAGE_KEY);
        if (raw) setSessions(JSON.parse(raw));
      } catch {}
      setYumnaPersona(readYumnaPersona());
    };
    window.addEventListener("examglow:account-synced", onSynced);
    return () => window.removeEventListener("examglow:account-synced", onSynced);
  }, []);

  // Mobile virtual keyboard viewport offset
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [viewportBottomOffset, setViewportBottomOffset] = useState(0);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const imgInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.visualViewport) return;
    const updateViewport = () => {
      const vv = window.visualViewport;
      if (!vv) return;
      const offset = Math.max(0, window.innerHeight - (vv.offsetTop + vv.height));
      setViewportBottomOffset(offset);
    };

    window.visualViewport.addEventListener("resize", updateViewport);
    window.visualViewport.addEventListener("scroll", updateViewport);
    return () => {
      window.visualViewport?.removeEventListener("resize", updateViewport);
      window.visualViewport?.removeEventListener("scroll", updateViewport);
    };
  }, []);

  // Load session messages on mount or session switch
  useEffect(() => {
    const existing = sessions.find((s) => s.id === currentSessionId);
    if (existing) {
      setMessages(existing.messages);
    } else {
      setMessages([]);
    }
  }, [currentSessionId]);

  // Save active session to localStorage
  useEffect(() => {
    if (messages.length === 0) return;

    setSessions((prev) => {
      const existingIdx = prev.findIndex((s) => s.id === currentSessionId);
      const title =
        existingIdx >= 0 && prev[existingIdx]!.title !== "New Chat"
          ? prev[existingIdx]!.title
          : messages[0]?.content?.slice(0, 36) || "Study Session";

      const updatedSession: ChatSession = {
        id: currentSessionId,
        title,
        updatedAt: Date.now(),
        messages,
      };

      let next: ChatSession[];
      if (existingIdx >= 0) {
        next = [...prev];
        next[existingIdx] = updatedSession;
      } else {
        next = [updatedSession, ...prev];
      }

      try {
        localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(next));
        localStorage.setItem(ACTIVE_SESSION_KEY, currentSessionId);
        scheduleCloudSync();
      } catch {}

      return next;
    });
  }, [messages, currentSessionId]);

  function stopGenerating() {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setStatus("ready");
  }

  function toggleDictation() {
    if (isDictating) {
      dictationRecoRef.current?.stop();
      setIsDictating(false);
      return;
    }

    if (typeof window === "undefined") return;
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const baseInput = input.trim();
    const dictation = new SpeechRecognition();
    dictation.continuous = true;
    dictation.interimResults = true;
    dictation.lang = "en-US";

    dictation.onresult = (event: any) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; ++i) {
        transcript += event.results[i][0].transcript;
      }
      const cleaned = transcript.trim();
      setInput(baseInput ? `${baseInput} ${cleaned}`.trim() : cleaned);
    };

    dictation.onerror = () => setIsDictating(false);
    dictation.onend = () => setIsDictating(false);

    dictationRecoRef.current = dictation;
    dictation.start();
    setIsDictating(true);
  }

  async function send(text: string) {
    const trimmed = text.trim();
    if ((!trimmed && !attachment) || status !== "ready") return;
    const allowed = await checkAndTrackAiMessage();
    if (!allowed) return;

    let composedContent = trimmed;
    if (attachment?.content) {
      const label = attachment.type === "pdf" ? "Extracted PDF Content" : "Attached Document";
      composedContent = `${composedContent}\n\n[${label} from "${attachment.name}"]:\n${attachment.content}`;
    }

    const userMsg: ChatMessage = {
      role: "user",
      content: composedContent,
      ...(attachment?.data && attachment?.mimeType
        ? { attachment: { mimeType: attachment.mimeType, data: attachment.data } }
        : {}),
    };

    const next: ChatMessage[] = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setAttachment(null);
    setError(null);
    setIsInputFocused(false);
    inputRef.current?.blur();
    setStatus("submitted");
    incrementAiMessageCount();

    let studentContext = "";
    const isGreeting = /^(hey|hi|hello|yo|sup|greetings|good\s+(morning|afternoon|evening))\b/i.test(trimmed);
    if (!isGreeting && trimmed.length > 5) {
      try {
        const recentNotes = localStorage.getItem("examglow.student_notes");
        const profileRaw = localStorage.getItem("examglow.profile");
        if (recentNotes || profileRaw) {
          studentContext = `\n\n(Student Info: ${
            profileRaw ? `Curriculum: ${JSON.parse(profileRaw).curriculum || "IGCSE"}. ` : ""
          }${recentNotes ? `Recent notes written: ${recentNotes.slice(0, 180)}...` : ""})`;
        }
      } catch {}
    }

    const thinkHint = thinkMode
      ? "\n\n(Think deeply step-by-step before answering and show clear, thorough reasoning.)"
      : "";

    const fullMessages = [
      ...messages,
      {
        ...userMsg,
        content: `${userMsg.content}${studentContext}${thinkHint}`,
      },
    ];

    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          messages: fullMessages,
          stream: true,
          ...(yumnaPersona.trim() ? { customInstruction: yumnaPersona.trim() } : {}),
        }),
        signal: abortController.signal,
      });

      const contentType = res.headers.get("content-type") || "";

      if (contentType.includes("text/event-stream") && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let accumulatedText = "";
        let hasStartedContent = false;

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmedLine = line.trim();
            if (!trimmedLine || !trimmedLine.startsWith("data:")) continue;
            const dataStr = trimmedLine.slice(5).trim();
            if (dataStr === "[DONE]") continue;

            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.type === "thinking") {
                // Keep showing the thinking stopwatch
                continue;
              }
              if (parsed.type === "content" && parsed.delta) {
                accumulatedText += parsed.delta;
                if (!hasStartedContent) {
                  hasStartedContent = true;
                  setStatus("streaming");
                }
                setMessages([...next, { role: "assistant", content: accumulatedText }]);
              } else if (parsed.type === "done") {
                break;
              }
            } catch {}
          }
        }

        if (!accumulatedText) {
          const fallbackRes = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              messages: fullMessages,
              stream: false,
              ...(yumnaPersona.trim() ? { customInstruction: yumnaPersona.trim() } : {}),
            }),
          });
          let fallbackText: string | undefined;
          if (fallbackRes.ok) {
            const fallbackData = (await fallbackRes.json()) as { text?: string };
            fallbackText = fallbackData.text;
          }
          if (!fallbackText) {
            const clientRes = await callGemini(fullMessages);
            fallbackText = clientRes?.text;
          }
          if (fallbackText) {
            setMessages([...next, { role: "assistant", content: fallbackText }]);
          } else {
            setError("Yumna is taking a moment to reply. Please try again.");
          }
        }
      } else {
        const data = (await res.json()) as { text?: string; error?: string };
        let replyText = data.text;
        if (!replyText || data.error || replyText.trim().length < 20) {
          const clientRes = await callGemini(fullMessages);
          if (clientRes?.text) replyText = clientRes.text;
        }
        if (!replyText) {
          setError("Yumna is taking a moment to reply. Please try again.");
        } else {
          setMessages([...next, { role: "assistant", content: replyText }]);
        }
      }
    } catch (err: any) {
      if (err?.name === "AbortError") return;
      try {
        const directRes = await callGemini(fullMessages);
        if (directRes?.text) {
          setMessages([...next, { role: "assistant", content: directRes.text }]);
        } else {
          setError("Network connection issue. Please check your internet and try again.");
        }
      } catch {
        setError("Network connection issue. Please check your internet and try again.");
      }
    } finally {
      setStatus("ready");
      abortControllerRef.current = null;
      inputRef.current?.focus();
    }
  }

  function handleNewChat() {
    stopGenerating();
    const newId = `chat-${Date.now()}`;
    setCurrentSessionId(newId);
    setMessages([]);
    setInput("");
    setAttachment(null);
    setError(null);
    setShowHistory(false);
    if (typeof window !== "undefined") {
      localStorage.setItem(ACTIVE_SESSION_KEY, newId);
    }
  }

  function handleSelectSession(s: ChatSession) {
    stopGenerating();
    setCurrentSessionId(s.id);
    setMessages(s.messages);
    setShowHistory(false);
    if (typeof window !== "undefined") {
      localStorage.setItem(ACTIVE_SESSION_KEY, s.id);
    }
  }

  function handleDeleteSession(id: string, e: React.MouseEvent) {
    e.stopPropagation();
    const updated = sessions.filter((s) => s.id !== id);
    setSessions(updated);
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(updated));
    } catch {}
    if (currentSessionId === id) {
      handleNewChat();
    }
  }

  function handleCopy(text: string, idx: number) {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  }

  async function handleFileUpload(file: File, type: "pdf" | "image" | "doc") {
    setUploadOpen(false);
    if (file.size > 10_000_000) {
      setError("File is too large. Please upload files under 10MB.");
      return;
    }

    if (type === "image") {
      try {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = () => reject(new Error("Failed to read image"));
          reader.readAsDataURL(file);
        });

        const compressed = await new Promise<{ mimeType: string; data: string }>((resolve) => {
          const img = new Image();
          img.onload = () => {
            const maxDim = 1280;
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
              const jpegUrl = canvas.toDataURL("image/jpeg", 0.85);
              const match = jpegUrl.match(/^data:(.*?);base64,(.*)$/);
              if (match && match[2]) {
                resolve({ mimeType: "image/jpeg", data: match[2] });
                return;
              }
            }
            const fallbackMatch = dataUrl.match(/^data:(.*?);base64,(.*)$/);
            resolve({
              mimeType: fallbackMatch?.[1] || file.type || "image/jpeg",
              data: fallbackMatch?.[2] || "",
            });
          };
          img.onerror = () => {
            const fallbackMatch = dataUrl.match(/^data:(.*?);base64,(.*)$/);
            resolve({
              mimeType: fallbackMatch?.[1] || file.type || "image/jpeg",
              data: fallbackMatch?.[2] || "",
            });
          };
          img.src = dataUrl;
        });

        if (compressed.data) {
          setAttachment({
            name: file.name,
            type,
            mimeType: compressed.mimeType,
            data: compressed.data,
          });
        }
      } catch {
        setError("Could not process image. Please try another image.");
      }
      return;
    }

    if (type === "pdf") {
      const extractedText = await extractPdfText(file);
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        const match = result.match(/^data:(.*?);base64,(.*)$/);
        if (match && match[2]) {
          setAttachment({
            name: file.name,
            type,
            mimeType: match[1] || "application/pdf",
            data: match[2],
            ...(extractedText ? { content: extractedText } : {}),
          });
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    if (type === "doc") {
      try {
        const text = await file.text();
        setAttachment({
          name: file.name,
          type,
          content: text.slice(0, 5000),
        });
      } catch {}
    }
  }

  function handlePaste(e: React.ClipboardEvent<HTMLTextAreaElement>) {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          void handleFileUpload(file, "image");
          break;
        }
      }
    }
  }

  function formatVisibleUserContent(content: string): { text: string; docLabel?: string | undefined } {
    const marker = /\n\n\[(Extracted PDF Content|Attached Document) from "([^"]+)"\]:\n[\s\S]*$/;
    const match = content.match(marker);
    if (!match) return { text: content };
    return {
      text: content.replace(marker, "").trim(),
      docLabel: match[2],
    };
  }

  const currentSession = sessions.find((s) => s.id === currentSessionId);
  const isEmptyState = messages.length === 0 && status === "ready";

  const renderAttachmentPreview = () =>
    attachment ? (
      attachment.type === "image" && attachment.data && attachment.mimeType ? (
        <div className="mb-2 relative inline-block">
          <img
            src={`data:${attachment.mimeType};base64,${attachment.data}`}
            alt={attachment.name}
            className="size-16 rounded-2xl object-cover border border-border shadow-sm"
          />
          <button
            type="button"
            onClick={() => setAttachment(null)}
            className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm hover:bg-secondary transition cursor-pointer"
            title="Remove attachment"
          >
            <X className="size-3" />
          </button>
        </div>
      ) : (
        <div className="mb-2 inline-flex items-center gap-2.5 rounded-2xl border border-border bg-card/90 p-2 pr-2.5 text-xs text-foreground shadow-sm max-w-[240px]">
          <div className="flex size-10 items-center justify-center rounded-xl bg-secondary border border-border shrink-0">
            <FileText className="size-4 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-foreground text-xs">{attachment.name}</p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
              {attachment.type}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAttachment(null)}
            className="shrink-0 rounded-full p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition cursor-pointer"
            title="Remove attachment"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )
    ) : null;

  const renderUploadPopover = () =>
    uploadOpen ? (
      <>
        <div className="fixed inset-0 z-40" onClick={() => setUploadOpen(false)} />
        <div className="absolute bottom-full left-0 mb-2.5 z-50 w-60 rounded-2xl border border-border/80 bg-card/95 backdrop-blur-md p-1.5 shadow-2xl text-foreground animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="flex flex-col gap-0.5">
            <button
              type="button"
              onClick={() => imgInputRef.current?.click()}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium hover:bg-secondary/80 transition cursor-pointer"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                <ImageIcon className="size-3.5" />
              </span>
              <span className="font-medium text-foreground">Upload Image</span>
            </button>
            <button
              type="button"
              onClick={() => pdfInputRef.current?.click()}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium hover:bg-secondary/80 transition cursor-pointer"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-rose-500/15 text-rose-400">
                <FileText className="size-3.5" />
              </span>
              <span className="font-medium text-foreground">Upload PDF</span>
            </button>
            <button
              type="button"
              onClick={() => docInputRef.current?.click()}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium hover:bg-secondary/80 transition cursor-pointer"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                <FileUp className="size-3.5" />
              </span>
              <span className="font-medium text-foreground">Text Document</span>
            </button>
            <div className="my-1 border-t border-border/60" />
            <button
              type="button"
              onClick={() => {
                setUploadOpen(false);
                setPersonaDraft(yumnaPersona);
                setPersonaOpen(true);
              }}
              className="flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium hover:bg-secondary/80 transition cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                  <SlidersHorizontal className="size-3.5" />
                </span>
                <span className="font-medium text-foreground">Customize Yumna</span>
              </span>
              {yumnaPersona.trim() && (
                <span className="size-1.5 rounded-full bg-amber-400" title="Active" />
              )}
            </button>
          </div>
        </div>
      </>
    ) : null;

  const renderPillComposer = (centered = false) => (
    <div className={`relative w-full ${centered ? "max-w-[680px]" : "max-w-3xl"} mx-auto`}>
      {renderAttachmentPreview()}
      {renderUploadPopover()}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (status !== "ready") return;
          inputRef.current?.blur();
          setIsInputFocused(false);
          void send(input);
        }}
        className={`flex items-end gap-2 rounded-[28px] border bg-neutral-100 dark:bg-[#212121] px-3 py-2 transition ${
          isInputFocused
            ? "border-black/20 dark:border-white/20"
            : "border-black/10 dark:border-white/[0.08]"
        }`}
      >
        {!isMini && (
          <button
            type="button"
            onClick={() => setUploadOpen((v) => !v)}
            title="Attach PDF, image, or document"
            className={`mb-0.5 flex size-9 shrink-0 items-center justify-center rounded-full transition cursor-pointer ${
              uploadOpen
                ? "bg-black/10 dark:bg-white/10 text-foreground"
                : "text-muted-foreground hover:bg-black/5 dark:hover:bg-white/10 hover:text-foreground"
            }`}
          >
            <Plus className="size-5" />
          </button>
        )}

        <textarea
          ref={inputRef}
          rows={1}
          value={input}
          onFocus={() => setIsInputFocused(true)}
          onBlur={() => setIsInputFocused(false)}
          onPaste={handlePaste}
          onChange={(e) => {
            setInput(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`;
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (status !== "ready") return;
              inputRef.current?.blur();
              setIsInputFocused(false);
              void send(input);
            }
          }}
          placeholder="Ask Yumna"
          className="max-h-40 min-h-[36px] flex-1 resize-none bg-transparent py-1.5 px-1 text-sm sm:text-[15px] leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/80"
        />

        <div className="mb-0.5 flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={toggleDictation}
            title={isDictating ? "Stop dictation" : "Dictate"}
            className={`flex size-9 items-center justify-center rounded-full transition cursor-pointer ${
              isDictating
                ? "bg-rose-500 text-white animate-pulse"
                : "text-muted-foreground hover:bg-black/5 dark:hover:bg-white/10 hover:text-foreground"
            }`}
          >
            <Mic className="size-4" />
          </button>

          {status !== "ready" ? (
            <button
              type="button"
              onClick={stopGenerating}
              title="Stop generating"
              className="flex size-9 items-center justify-center rounded-full bg-[#1d4ed8] text-white hover:bg-[#1e40af] transition cursor-pointer"
            >
              <Square className="size-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim() && !attachment}
              title="Send message"
              className={`flex size-9 items-center justify-center rounded-full transition ${
                input.trim() || attachment
                  ? "bg-[#2563eb] text-white hover:bg-[#1d4ed8] cursor-pointer"
                  : "bg-[#1e3a8a]/55 text-white/60 cursor-not-allowed"
              }`}
            >
              <ArrowUp className="size-4" />
            </button>
          )}
        </div>
      </form>
    </div>
  );

  return (
    <div className={`relative flex h-full w-full flex-col bg-background dark:bg-black text-foreground ${className}`}>
      {/* Hidden file inputs */}
      <input
        ref={pdfInputRef}
        type="file"
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFileUpload(file, "pdf");
          e.target.value = "";
        }}
      />
      <input
        ref={imgInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFileUpload(file, "image");
          e.target.value = "";
        }}
      />
      <input
        ref={docInputRef}
        type="file"
        accept=".txt,.md,.doc,.docx"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFileUpload(file, "doc");
          e.target.value = "";
        }}
      />

      {/* ── MINIMALIST TOP BAR ── */}
      <header className="shrink-0 px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setShowHistory((v) => !v)}
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition cursor-pointer"
            title="Toggle Chat History"
          >
            {showHistory ? <PanelLeftClose className="size-4" /> : <PanelLeftOpen className="size-4" />}
          </button>

          <span className="font-semibold text-sm sm:text-base text-foreground truncate">
            {currentSession?.title && currentSession.title !== "New Chat"
              ? currentSession.title
              : "Yumna"}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleNewChat}
              className="flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 hover:bg-secondary px-3.5 py-1.5 text-xs font-medium text-foreground transition cursor-pointer"
            >
              <Plus className="size-3.5" />
              <span>New chat</span>
            </button>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition cursor-pointer"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </header>

      {/* ── MAIN CHAT AREA ── */}
      <div className="relative flex flex-1 min-h-0 w-full overflow-hidden">
        {/* Left Drawer / Sidebar: Chat History */}
        {showHistory && (
          <aside className="absolute inset-y-0 left-0 z-40 flex w-72 max-w-[85%] flex-col border-r border-border bg-card shadow-2xl animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
              <div className="flex items-center gap-2">
                <History className="size-4 text-muted-foreground" />
                <span className="text-sm font-semibold text-foreground">History</span>
              </div>
              <button
                type="button"
                onClick={() => setShowHistory(false)}
                className="size-7 flex items-center justify-center rounded-lg hover:bg-secondary text-muted-foreground transition cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
              {sessions.length === 0 ? (
                <div className="py-16 text-center text-xs text-muted-foreground">
                  No past conversations yet.
                </div>
              ) : (
                sessions.map((s) => {
                  const isActive = s.id === currentSessionId;
                  return (
                    <div
                      key={s.id}
                      onClick={() => handleSelectSession(s)}
                      className={`group flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                        isActive
                          ? "bg-secondary text-foreground font-medium"
                          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm truncate">{s.title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteSession(s.id, e)}
                        className="size-6 shrink-0 flex items-center justify-center rounded-lg transition opacity-0 group-hover:opacity-100 hover:bg-destructive/10 text-destructive"
                        title="Delete chat"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="border-t border-border p-3">
              <button
                type="button"
                onClick={handleNewChat}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition cursor-pointer"
              >
                <Plus className="size-3.5" />
                New chat
              </button>
            </div>
          </aside>
        )}

        {isEmptyState ? (
          /* ── CHATGPT-STYLE CENTERED EMPTY STATE ── */
          <div className="flex flex-1 flex-col items-center justify-center px-4 pb-16 animate-in fade-in duration-300">
            <h1 className="mb-7 text-center text-2xl sm:text-[28px] font-medium tracking-tight text-foreground">
              What&apos;s on your mind today?
            </h1>

            {renderPillComposer(true)}
          </div>
        ) : (
          /* ── ACTIVE CHAT STREAM + BOTTOM COMPOSER ── */
          <div className="flex flex-1 min-h-0 flex-col">
            <Conversation className="flex-1 overflow-y-auto">
              <ConversationContent className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 sm:px-6 py-6">
                {messages.map((m, i) => {
                  const isUser = m.role === "user";

                  if (isUser) {
                    const { text, docLabel } = formatVisibleUserContent(m.content);
                    return (
                      <div key={i} className="flex justify-end w-full">
                        <div className="flex max-w-[82%] sm:max-w-[75%] flex-col items-end gap-2">
                          {extractYouTubeId(m.content) && (
                            <YouTubeVideoCard videoId={extractYouTubeId(m.content)!} />
                          )}
                          {m.attachment?.mimeType?.startsWith("image/") && m.attachment.data && (
                            <img
                              src={`data:${m.attachment.mimeType};base64,${m.attachment.data}`}
                              alt="Uploaded attachment"
                              className="size-24 rounded-xl border border-border object-cover shadow-sm"
                            />
                          )}
                          {(m.attachment?.mimeType === "application/pdf" || docLabel) && (
                            <div className="flex items-center gap-2 rounded-xl border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground">
                              <FileText className="size-3.5 text-rose-500 shrink-0" />
                              <span className="truncate max-w-[220px]">
                                {docLabel || "Attached PDF"}
                              </span>
                            </div>
                          )}
                          {text && (
                            <div className="rounded-3xl bg-[#1d4ed8] dark:bg-[#1b498a] text-white px-4.5 py-2.5 text-sm sm:text-[15px] leading-relaxed">
                              <p className="whitespace-pre-wrap">{text}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  }

                  const isLastStreaming = status === "streaming" && i === messages.length - 1;

                  return (
                    <div key={i} className="w-full group">
                      <div className="ai-markdown-content text-sm sm:text-[15px] leading-relaxed text-foreground">
                        <MessageResponse>{cleanUnnecessaryDollars(m.content)}</MessageResponse>
                      </div>

                      {!isLastStreaming && (
                        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground opacity-80 group-hover:opacity-100 transition">
                          <button
                            type="button"
                            onClick={() => handleCopy(cleanUnnecessaryDollars(m.content), i)}
                            className="flex items-center gap-1 rounded-lg px-2 py-1 hover:bg-secondary hover:text-foreground transition cursor-pointer"
                            title="Copy"
                          >
                            {copiedIdx === i ? (
                              <>
                                <Check className="size-3.5 text-emerald-500" />
                                <span className="text-emerald-500">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="size-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>

                          {playingMsgIdx === i ? (
                            <button
                              type="button"
                              onClick={() => {
                                stopRealisticVoice();
                                setPlayingMsgIdx(null);
                                setVoiceLoadingIdx(null);
                              }}
                              className="flex items-center gap-1 rounded-lg bg-secondary px-2.5 py-1 text-foreground transition cursor-pointer"
                            >
                              <VolumeX className="size-3.5" />
                              <span>Stop</span>
                            </button>
                          ) : voiceLoadingIdx === i ? (
                            <button
                              type="button"
                              onClick={() => {
                                stopRealisticVoice();
                                setVoiceLoadingIdx(null);
                              }}
                              className="flex items-center gap-1 rounded-lg px-2 py-1 text-muted-foreground transition cursor-pointer"
                            >
                              <Loader2 className="size-3.5 animate-spin" />
                              <span>Preparing…</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setVoiceLoadingIdx(i);
                                playRealisticVoice(cleanSpeechText(cleanUnnecessaryDollars(m.content)), {
                                  onStart: () => {
                                    setVoiceLoadingIdx(null);
                                    setPlayingMsgIdx(i);
                                  },
                                  onEnd: () => {
                                    setVoiceLoadingIdx(null);
                                    setPlayingMsgIdx(null);
                                  },
                                  onError: () => {
                                    setVoiceLoadingIdx(null);
                                    setPlayingMsgIdx(null);
                                  },
                                });
                              }}
                              className="flex items-center gap-1 rounded-lg px-2 py-1 hover:bg-secondary hover:text-foreground transition cursor-pointer"
                              title="Listen"
                            >
                              <Volume2 className="size-3.5" />
                              <span>Listen</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {status === "submitted" && (
                  <div className="w-full py-1 animate-in fade-in duration-200">
                    <span className="thinking-glaze text-sm font-medium text-muted-foreground select-none">
                      Thinking
                    </span>
                  </div>
                )}

                {error && (
                  <div className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive flex items-center justify-between">
                    <span>{error}</span>
                    <button
                      type="button"
                      onClick={() => setError(null)}
                      className="font-bold cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </ConversationContent>
              <ConversationScrollButton />
            </Conversation>

            {/* Bottom Docked Pill Composer */}
            <div
              style={viewportBottomOffset > 0 ? { transform: `translateY(-${viewportBottomOffset}px)` } : undefined}
              className="z-30 shrink-0 px-4 pb-4 pt-1 transition-all duration-200"
            >
              {renderPillComposer(false)}
            </div>
          </div>
        )}
      </div>

      {/* Customize Yumna Slide-Out Drawer (Desktop Right / Mobile Full-Width Sheet) */}
      {personaOpen && (
        <div className="fixed inset-0 z-[140] flex justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150"
            onClick={() => setPersonaOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full sm:max-w-sm flex-col border-l border-border bg-card text-foreground shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                  <SlidersHorizontal className="size-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Customize Yumna</h3>
                  <p className="text-[11px] text-muted-foreground">Saved to your account</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPersonaOpen(false)}
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div>
                <p className="text-xs font-medium text-foreground mb-2">Quick Tone Presets</p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Strict Cambridge examiner: concise, mark-scheme keywords only",
                    "Super friendly & simple: explain like I'm 12 with everyday examples",
                    "Bullet points only: fast revision summary, no fluff",
                    "Step-by-step maths & science: show every working line clearly",
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setPersonaDraft(preset)}
                      className="rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-[11px] text-foreground hover:bg-secondary transition cursor-pointer text-left"
                    >
                      {preset.split(":")[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="yumna-persona-input" className="block text-xs font-medium text-foreground mb-1.5">
                  How should Yumna talk and teach you?
                </label>
                <textarea
                  id="yumna-persona-input"
                  rows={5}
                  value={personaDraft}
                  onChange={(e) => setPersonaDraft(e.target.value)}
                  placeholder="e.g. Keep answers short and direct, use bullet points, always give 1 past-paper tip at the end..."
                  className="w-full resize-none rounded-2xl border border-border bg-background px-3.5 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none focus:border-foreground/40"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-border p-4">
              {personaDraft.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setPersonaDraft("");
                    setYumnaPersona("");
                    saveYumnaPersona("");
                    setPersonaOpen(false);
                  }}
                  className="rounded-xl border border-border px-3.5 py-2.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition cursor-pointer"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const next = personaDraft.trim();
                  setYumnaPersona(next);
                  saveYumnaPersona(next);
                  setPersonaOpen(false);
                }}
                className="flex-1 rounded-xl bg-foreground py-2.5 text-xs font-semibold text-background hover:opacity-90 transition cursor-pointer"
              >
                Confirm
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
