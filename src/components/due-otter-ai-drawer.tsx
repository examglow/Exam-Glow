import { useState, useRef, useEffect } from "react";
import {
  SquarePen,
  Maximize2,
  Minimize2,
  X,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  ArrowUp,
  Loader2,
  Bot,
  Mic,
} from "lucide-react";
import { useAppLayout } from "@/lib/app-layout-context";
import { ThemeColorChooser } from "@/components/theme-color-chooser";
import { MessageResponse } from "@/components/ai-elements/message";
import { cleanUnnecessaryDollars } from "@/lib/ai-router";

/**
 * Chatbot SVG Button Trigger
 * Located at bottom-right of the screen:
 * - Shows a Chatbot SVG icon
 * - On click, opens the Yumna right drawer
 * - Once open, the chatbot SVG goes away (hides)
 * - Once the chatbot closes, the chatbot SVG comes back
 */
export function ChatbotSvgTrigger({ className = "" }: { className?: string }) {
  const { chatOpen, setChatOpen, themeMode } = useAppLayout();

  if (chatOpen) return null;

  return (
    <button
      type="button"
      onClick={() => setChatOpen(true)}
      title="Open Yumna"
      aria-label="Open Yumna"
      className={`size-12 rounded-full border shadow-xl flex items-center justify-center transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 animate-in fade-in zoom-in-75 ${
        themeMode === "dark"
          ? "bg-blue-600 border-blue-500 text-white hover:bg-blue-700"
          : themeMode === "pink"
          ? "bg-[#FFE3E7] border-[#FBCFE8] text-[#2A171C] hover:bg-[#FCD0D8]"
          : "bg-blue-600 border-blue-600 text-white hover:bg-blue-700"
      } ${className}`}
    >
      <svg
        className="size-6 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
      </svg>
    </button>
  );
}

/**
 * Bottom-right floating controls:
 * - Color choosing button
 * - Chatbot SVG button (hides when drawer is open)
 * - Shifts smoothly left of the resizable AI drawer when open
 */
export function BottomRightFloatingControls() {
  const { chatOpen, drawerWidth } = useAppLayout();

  return (
    <div
      style={chatOpen ? { right: `${drawerWidth + 16}px` } : undefined}
      className={`fixed bottom-6 z-50 flex items-center pointer-events-auto transition-all duration-200 ease-out ${
        chatOpen ? "left-6 sm:left-auto" : "right-6"
      }`}
      role="region"
      aria-label="Bottom screen controls"
    >
      <ThemeColorChooser />
      <ChatbotSvgTrigger className="ml-2" />
    </div>
  );
}

export function ExamGlowAiDrawer() {
  const {
    chatOpen,
    setChatOpen,
    messages,
    sendMessage,
    clearMessages,
    isAiLoading,
    themeMode,
    drawerWidth,
    setDrawerWidth,
  } = useAppLayout();
  const [input, setInput] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isDictating, setIsDictating] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; width: number } | null>(null);
  const recoRef = useRef<any>(null);

  useEffect(() => {
    if (chatOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, chatOpen]);

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: MouseEvent) => {
      if (!dragStartRef.current) return;
      const delta = dragStartRef.current.x - e.clientX;
      setDrawerWidth(dragStartRef.current.width + delta);
    };
    const onUp = () => {
      setIsDragging(false);
      dragStartRef.current = null;
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [isDragging, setDrawerWidth]);

  if (!chatOpen) return null;

  const startResize = (e: React.MouseEvent) => {
    e.preventDefault();
    dragStartRef.current = { x: e.clientX, width: drawerWidth };
    setIsDragging(true);
    document.body.style.userSelect = "none";
    document.body.style.cursor = "ew-resize";
  };

  const handleSend = () => {
    if (!input.trim() || isAiLoading) return;
    const text = input;
    setInput("");
    void sendMessage(text);
  };

  const handleCopy = (id: string, text: string) => {
    void navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const toggleDictation = () => {
    if (isDictating) {
      recoRef.current?.stop();
      setIsDictating(false);
      return;
    }
    if (typeof window === "undefined") return;
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const reco = new SpeechRecognition();
    reco.continuous = true;
    reco.interimResults = true;
    reco.lang = "en-US";
    reco.onresult = (event: any) => {
      let text = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        text += event.results[i][0].transcript;
      }
      setInput((prev) => (prev ? `${prev} ${text}` : text));
    };
    reco.onerror = () => setIsDictating(false);
    reco.onend = () => setIsDictating(false);
    recoRef.current = reco;
    reco.start();
    setIsDictating(true);
  };

  const isExpanded = drawerWidth >= 560;
  const firstUserMsg = messages.find((m) => m.role === "user")?.text;
  const headerTitle = firstUserMsg
    ? firstUserMsg.length > 32
      ? `${firstUserMsg.slice(0, 32)}…`
      : firstUserMsg
    : "Yumna AI";

  const timeLabel = new Date().toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <aside
      aria-label="Yumna AI Assistant"
      style={{ width: undefined }}
      className="relative w-full sm:w-auto shrink-0 h-full py-1.5 pr-1.5 pl-0 flex z-30"
    >
      {/* Left-edge Drag Handle (Desktop) */}
      <div
        onMouseDown={startResize}
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize AI panel"
        title="Drag to resize panel width"
        className="hidden sm:flex w-2 -ml-1 items-center justify-center cursor-ew-resize group select-none"
      >
        <div
          className={`h-12 w-1 rounded-full transition-colors ${
            isDragging
              ? "bg-blue-500"
              : "bg-transparent group-hover:bg-neutral-400/50 dark:group-hover:bg-neutral-500/60"
          }`}
        />
      </div>

      <div
        style={{ width: typeof window !== "undefined" && window.innerWidth >= 640 ? `${drawerWidth}px` : undefined }}
        className={`h-full w-full sm:w-[400px] rounded-2xl border flex flex-col overflow-hidden shadow-lg ${
          isDragging ? "" : "transition-[width] duration-150 ease-out"
        } ${
          themeMode === "dark"
            ? "border-neutral-800 bg-[#18181b] text-neutral-100"
            : themeMode === "pink"
            ? "border-[#FBCFE8] bg-white text-[#2A171C]"
            : "border-neutral-200 bg-white text-neutral-900"
        }`}
      >
        {/* Minimalist Shopify-style Header */}
        <div
          className={`flex items-center justify-between px-4 py-3 border-b ${
            themeMode === "dark"
              ? "border-neutral-800 bg-[#18181b]"
              : themeMode === "pink"
              ? "border-[#FCE7F3] bg-white"
              : "border-neutral-100 bg-white"
          }`}
        >
          <span className="text-[13px] font-medium truncate pr-2 text-neutral-700 dark:text-neutral-200">
            {headerTitle}
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={clearMessages}
              title="New chat"
              className="size-8 rounded-full border border-neutral-200/80 dark:border-neutral-700 flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <SquarePen className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setDrawerWidth(isExpanded ? 400 : 620)}
              title={isExpanded ? "Restore width" : "Expand width"}
              className="hidden sm:flex size-8 rounded-full border border-neutral-200/80 dark:border-neutral-700 items-center justify-center text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              {isExpanded ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              title="Close panel"
              className="size-8 rounded-full border border-neutral-200/80 dark:border-neutral-700 flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </div>

        {/* Clean Message Stream */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
          <div className="text-center text-[11px] font-medium text-neutral-400">
            {timeLabel}
          </div>

          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${
                m.role === "agent" ? "items-start" : "items-end"
              }`}
            >
              {m.role === "agent" ? (
                <div className="max-w-[92%] space-y-1.5">
                  <div
                    className={`rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed ${
                      themeMode === "dark"
                        ? "bg-neutral-800/85 text-neutral-100"
                        : themeMode === "pink"
                        ? "bg-[#FFF5F7] text-[#2A171C]"
                        : "bg-neutral-100 text-neutral-900"
                    }`}
                  >
                    <div className="ai-markdown-content overflow-x-auto">
                      <MessageResponse>{cleanUnnecessaryDollars(m.text)}</MessageResponse>
                    </div>
                  </div>

                  {/* Subtle icon-only actions under agent bubble */}
                  <div className="flex items-center gap-2 pl-1 text-neutral-400">
                    <button
                      type="button"
                      onClick={() => handleCopy(m.id, m.text)}
                      title="Copy"
                      className="p-1 rounded hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors cursor-pointer"
                    >
                      {copiedId === m.id ? (
                        <Check className="size-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="size-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      title="Helpful"
                      className="p-1 rounded hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors cursor-pointer"
                    >
                      <ThumbsUp className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Not helpful"
                      className="p-1 rounded hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors cursor-pointer"
                    >
                      <ThumbsDown className="size-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-[13.5px] leading-relaxed ${
                    themeMode === "dark"
                      ? "bg-neutral-800 text-neutral-100"
                      : themeMode === "pink"
                      ? "bg-[#FFE3E7] text-[#2A171C]"
                      : "bg-neutral-100 text-neutral-900"
                  }`}
                >
                  {m.text}
                </div>
              )}
            </div>
          ))}

          {isAiLoading && (
            <div className="flex items-center gap-2 text-xs text-neutral-400 pl-1">
              <Loader2 className="size-3.5 animate-spin" />
              <span>Thinking…</span>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Shopify Sidekick-style Bottom Composer */}
        <div className="p-3 pt-1">
          <div
            className={`rounded-2xl border p-3 transition-colors ${
              themeMode === "dark"
                ? "border-neutral-700 bg-[#222225] text-neutral-100"
                : themeMode === "pink"
                ? "border-[#FBCFE8] bg-white text-[#2A171C]"
                : "border-neutral-200 bg-white text-neutral-900 shadow-2xs"
            }`}
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              rows={2}
              placeholder="Work with Yumna"
              className="w-full resize-none border-0 bg-transparent text-[13.5px] placeholder:text-neutral-400 focus:outline-none"
            />

            <div className="mt-1.5 flex items-center justify-between">
              <div className="flex size-7 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200">
                <Bot className="size-4" />
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleDictation}
                  title={isDictating ? "Stop dictation" : "Voice input"}
                  className={`size-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    isDictating
                      ? "bg-rose-500 text-white animate-pulse"
                      : "text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-white"
                  }`}
                >
                  <Mic className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={!input.trim() || isAiLoading}
                  aria-label="Send message"
                  className={`size-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                    input.trim() && !isAiLoading
                      ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-90"
                      : "bg-neutral-200 dark:bg-neutral-700 text-neutral-400 cursor-not-allowed"
                  }`}
                >
                  <ArrowUp className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

// Backward-compatibility aliases
export const YumnaDrawer = ExamGlowAiDrawer;
export const DueOtterAiDrawer = ExamGlowAiDrawer;
export function DueOtterBottomTrigger() {
  return null;
}
