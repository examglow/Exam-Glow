import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Code,
  Highlighter,
  List,
  ListOrdered,
  Undo2,
  Redo2,
  Plus,
  Trash2,
  Search,
  Maximize2,
  Minimize2,
  Printer,
  Download,
  Copy,
  Check,
  FolderOpen,
  FileText,
  CheckSquare,
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-page";
import { scheduleCloudSync, scopedKey, NOTES_BASE_KEY } from "@/lib/account-sync";

export const Route = createFileRoute("/notes")({
  head: () => ({
    meta: [
      { title: "Study Notes | ExamGlow" },
      { name: "description", content: "Clean study document editor and revision notes." },
    ],
  }),
  component: NotesEditorPage,
});

type NoteItem = {
  id: string;
  title: string;
  updatedAt: number;
  content: string;
  category?: string;
};

const DEFAULT_NOTE: NoteItem = {
  id: "note-1",
  title: "Untitled Note",
  updatedAt: Date.now(),
  category: "General",
  content: "",
};

const NOTE_TEMPLATES = [
  {
    name: "Cornell Note System",
    description: "Cues, detailed notes, and bottom summary",
    html: `<h1>Cornell Study Notes</h1>
<p>Subject: ____________ | Date: ____________ | Topic: ____________</p>
<hr/>
<h2>Recall Cues &amp; Questions</h2>
<ul>
  <li>What is the core definition?</li>
  <li>Key formula / rule?</li>
  <li>Common exam pitfall?</li>
</ul>
<h2>Detailed Notes</h2>
<p>Write your key points, mechanisms, and worked examples here.</p>
<div style="background-color: rgba(59, 130, 246, 0.12); border-left: 4px solid #3b82f6; padding: 12px 16px; border-radius: 8px; margin: 16px 0;">
  <strong>Summary (In your own words):</strong>
  <p style="margin: 4px 0 0 0;">Synthesize the main concept in 2–3 concise sentences.</p>
</div>`,
  },
  {
    name: "Past Paper Answer Plan",
    description: "Structured essay & exam question breakdown",
    html: `<h1>Exam Answer Plan</h1>
<p>Exam Board: Cambridge | Max Marks: 10–15 | Time: 20 mins</p>
<hr/>
<h2>1. Introduction &amp; Key Terms</h2>
<p>Define key terms from the question and state your main thesis.</p>
<h2>2. Primary Argument (Point, Explain, Evidence, Link)</h2>
<p><strong>Point:</strong> State your argument clearly.<br/><strong>Explanation:</strong> Explain cause-and-effect.<br/><strong>Evidence:</strong> Syllabus example or data.</p>
<h2>3. Evaluation &amp; Conclusion</h2>
<p>Weigh limitations and give a justified final verdict.</p>`,
  },
  {
    name: "Formula & Vocabulary Sheet",
    description: "Definitions, variables, units, and rules",
    html: `<h1>Formulae &amp; Definitions</h1>
<hr/>
<h2>Core Definitions</h2>
<p><strong>Term 1:</strong> Mark-scheme definition here.</p>
<p><strong>Term 2:</strong> Mark-scheme definition here.</p>
<h2>Formula Reference</h2>
<div style="background-color: rgba(168, 85, 247, 0.12); border-left: 4px solid #a855f7; padding: 12px 16px; border-radius: 8px; margin: 14px 0; font-family: monospace;">
  <strong>Equation:</strong> F = m &times; a<br/>
  <strong>Variables:</strong> F = Force (N), m = Mass (kg), a = Acceleration (m/s&sup2;)
</div>`,
  },
];

const STORAGE_KEY = "examglow.student_notes_v2";

function loadNotes(): NoteItem[] {
  if (typeof window === "undefined") return [DEFAULT_NOTE];
  try {
    const raw = window.localStorage.getItem(scopedKey(NOTES_BASE_KEY));
    if (!raw) return [DEFAULT_NOTE];
    const parsed = JSON.parse(raw) as NoteItem[];
    return parsed.length > 0 ? parsed : [DEFAULT_NOTE];
  } catch {
    return [DEFAULT_NOTE];
  }
}

function saveNotes(notes: NoteItem[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(scopedKey(NOTES_BASE_KEY), JSON.stringify(notes));
    scheduleCloudSync();
  } catch {}
}

function NotesEditorPage() {
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [fullscreen, setFullscreen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving">("saved");
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [fontFamily, setFontFamily] = useState<"sans" | "serif" | "mono">("sans");
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [activeFormats, setActiveFormats] = useState<Record<string, boolean>>({});

  const editorRef = useRef<HTMLDivElement>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const loaded = loadNotes();
    setNotes(loaded);
    setActiveId(loaded[0]?.id || DEFAULT_NOTE.id);
  }, []);

  const activeNote = notes.find((n) => n.id === activeId) || notes[0] || DEFAULT_NOTE;

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = activeNote.content || "";
      calculateStats();
    }
  }, [activeId]);

  const calculateStats = () => {
    if (!editorRef.current) return;
    const text = editorRef.current.innerText || "";
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    setWordCount(words);
    setCharCount(text.length);
  };

  const syncFormatState = () => {
    try {
      setActiveFormats({
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
        strikeThrough: document.queryCommandState("strikeThrough"),
        insertUnorderedList: document.queryCommandState("insertUnorderedList"),
        insertOrderedList: document.queryCommandState("insertOrderedList"),
        justifyLeft: document.queryCommandState("justifyLeft"),
        justifyCenter: document.queryCommandState("justifyCenter"),
        justifyRight: document.queryCommandState("justifyRight"),
      });
    } catch {}
  };

  const triggerAutoSave = () => {
    setSaveStatus("saving");
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      if (!editorRef.current) return;
      const html = editorRef.current.innerHTML;
      setNotes((prev) => {
        const next = prev.map((n) =>
          n.id === activeId ? { ...n, content: html, updatedAt: Date.now() } : n
        );
        saveNotes(next);
        return next;
      });
      setSaveStatus("saved");
    }, 350);
  };

  const exec = (command: string, value: string | undefined = undefined) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    syncFormatState();
    triggerAutoSave();
    calculateStats();
  };

  const handleTitleChange = (newTitle: string) => {
    setNotes((prev) => {
      const next = prev.map((n) =>
        n.id === activeId ? { ...n, title: newTitle, updatedAt: Date.now() } : n
      );
      saveNotes(next);
      return next;
    });
  };

  const createNote = () => {
    const newNote: NoteItem = {
      id: `note-${Date.now()}`,
      title: "Untitled Note",
      updatedAt: Date.now(),
      category: "General",
      content: "",
    };
    const next = [newNote, ...notes];
    setNotes(next);
    setActiveId(newNote.id);
    saveNotes(next);
    setTimeout(() => editorRef.current?.focus(), 0);
  };

  const deleteNote = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (notes.length <= 1) {
      const fresh: NoteItem[] = [{ ...DEFAULT_NOTE, id: `note-${Date.now()}`, updatedAt: Date.now() }];
      setNotes(fresh);
      setActiveId(fresh[0]!.id);
      saveNotes(fresh);
      if (editorRef.current) editorRef.current.innerHTML = "";
      calculateStats();
      return;
    }
    const next = notes.filter((n) => n.id !== id);
    setNotes(next);
    if (id === activeId) {
      setActiveId(next[0]!.id);
    }
    saveNotes(next);
  };

  const insertTemplate = (templateHtml: string) => {
    if (!editorRef.current) return;
    editorRef.current.innerHTML = templateHtml;
    editorRef.current.focus();
    triggerAutoSave();
    calculateStats();
  };

  const insertCallout = (type: "tip" | "warning" | "formula") => {
    editorRef.current?.focus();
    let html = "";
    if (type === "tip") {
      html = `<div style="background-color: rgba(34, 197, 94, 0.12); border-left: 4px solid #22c55e; padding: 12px 16px; border-radius: 8px; margin: 14px 0;"><strong>Examiner Tip:</strong> Write practical point here...</div><p><br/></p>`;
    } else if (type === "warning") {
      html = `<div style="background-color: rgba(239, 68, 68, 0.12); border-left: 4px solid #ef4444; padding: 12px 16px; border-radius: 8px; margin: 14px 0;"><strong>Common Mistake:</strong> Avoid confusing these terms...</div><p><br/></p>`;
    } else {
      html = `<div style="background-color: rgba(168, 85, 247, 0.12); border-left: 4px solid #a855f7; padding: 12px 16px; border-radius: 8px; margin: 14px 0;"><strong>Formula:</strong> Insert equation and variable units...</div><p><br/></p>`;
    }
    document.execCommand("insertHTML", false, html);
    triggerAutoSave();
    calculateStats();
  };

  const insertChecklist = () => {
    editorRef.current?.focus();
    const html = `<div style="margin: 8px 0;"><label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" /> <span>Key learning objective</span></label></div><p><br/></p>`;
    document.execCommand("insertHTML", false, html);
    triggerAutoSave();
    calculateStats();
  };

  const copyAsPlainText = async () => {
    if (!editorRef.current) return;
    try {
      await navigator.clipboard.writeText(editorRef.current.innerText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const downloadNote = () => {
    if (!editorRef.current) return;
    const text = `${activeNote.title || "Untitled Note"}\n${"=".repeat(32)}\n\n${editorRef.current.innerText}`;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(activeNote.title || "note").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toolbarBtn = (active?: boolean) =>
    `size-7 rounded-md flex items-center justify-center transition cursor-pointer ${
      active
        ? "bg-foreground text-background"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    }`;

  return (
    <DashboardLayout crumbs={[{ label: "Notes" }, { label: activeNote.title || "Untitled Note" }]}>
      <div
        className={`flex flex-col bg-card text-foreground rounded-3xl border border-border shadow-xs overflow-hidden transition-all ${
          fullscreen ? "fixed inset-0 z-50 rounded-none h-dvh w-dvw" : "min-h-[820px]"
        }`}
      >
        {/* ================= TOP HEADER ================= */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-lg border border-border bg-muted/50 px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-muted transition cursor-pointer"
              title="Toggle Notes Navigator"
            >
              <FolderOpen className="size-3.5 text-muted-foreground" />
              <span className="hidden sm:inline">Notes ({notes.length})</span>
            </button>

            <input
              type="text"
              value={activeNote.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              className="font-bold text-base sm:text-lg text-foreground bg-transparent focus:outline-none border-b border-transparent focus:border-border transition truncate max-w-xs sm:max-w-md"
              placeholder="Document Title..."
            />
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Auto-save Status Pill */}
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
              {saveStatus === "saving" ? (
                <>
                  <span className="size-2 rounded-full bg-amber-400 animate-pulse" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Check className="size-3.5 text-emerald-500" />
                  <span>Saved</span>
                </>
              )}
            </div>

            {/* Reading stats */}
            <div className="hidden md:flex items-center gap-2 text-xs text-muted-foreground border-l border-border pl-3">
              <span>{wordCount} words</span>
              <span>&bull;</span>
              <span>{Math.max(1, Math.ceil(wordCount / 200))} min read</span>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-1 border-l border-border pl-3">
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value as "sans" | "serif" | "mono")}
                aria-label="Font style"
                className="hidden sm:block rounded-lg border border-border bg-muted/50 px-2 py-1 text-xs text-foreground outline-none cursor-pointer"
              >
                <option value="sans">Sans</option>
                <option value="serif">Serif</option>
                <option value="mono">Mono</option>
              </select>
              <button
                type="button"
                onClick={copyAsPlainText}
                className="size-8 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground flex items-center justify-center transition cursor-pointer"
                title="Copy text"
              >
                {copied ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
              </button>
              <button
                type="button"
                onClick={downloadNote}
                className="size-8 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground flex items-center justify-center transition cursor-pointer"
                title="Download .txt"
              >
                <Download className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="size-8 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground flex items-center justify-center transition cursor-pointer"
                title="Print or Export PDF"
              >
                <Printer className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setFullscreen((v) => !v)}
                className="size-8 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground flex items-center justify-center transition cursor-pointer"
                title={fullscreen ? "Exit Fullscreen" : "Fullscreen Focus"}
              >
                {fullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
              </button>
              <button
                type="button"
                onClick={createNote}
                className="flex items-center gap-1 rounded-lg bg-foreground px-3 py-1.5 text-xs font-semibold text-background hover:opacity-90 transition cursor-pointer shadow-xs ml-1"
              >
                <Plus className="size-3.5" />
                <span>New</span>
              </button>
            </div>
          </div>
        </div>

        {/* ================= RICH TEXT FORMATTING TOOLBAR ================= */}
        <div
          onMouseDown={(e) => e.preventDefault()}
          className="flex flex-wrap items-center gap-1 border-b border-border bg-muted/40 px-4 py-1.5 text-foreground select-none"
        >
          {/* History */}
          <div className="flex items-center gap-0.5 pr-1.5 border-r border-border">
            <button type="button" onClick={() => exec("undo")} className={toolbarBtn()} title="Undo (Ctrl+Z)">
              <Undo2 className="size-3.5" />
            </button>
            <button type="button" onClick={() => exec("redo")} className={toolbarBtn()} title="Redo (Ctrl+Y)">
              <Redo2 className="size-3.5" />
            </button>
          </div>

          {/* Heading Blocks */}
          <div className="flex items-center gap-0.5 px-1.5 border-r border-border">
            <button
              type="button"
              onClick={() => exec("formatBlock", "p")}
              className="px-2 py-1 rounded-md text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
              title="Paragraph"
            >
              Paragraph
            </button>
            <button type="button" onClick={() => exec("formatBlock", "h1")} className={`${toolbarBtn()} font-bold text-xs`} title="Heading 1">
              H1
            </button>
            <button type="button" onClick={() => exec("formatBlock", "h2")} className={`${toolbarBtn()} font-bold text-xs`} title="Heading 2">
              H2
            </button>
            <button type="button" onClick={() => exec("formatBlock", "h3")} className={`${toolbarBtn()} font-bold text-xs`} title="Heading 3">
              H3
            </button>
          </div>

          {/* Basic Formats */}
          <div className="flex items-center gap-0.5 px-1.5 border-r border-border">
            <button type="button" onClick={() => exec("bold")} className={toolbarBtn(activeFormats["bold"])} title="Bold (Ctrl+B)">
              <Bold className="size-3.5" />
            </button>
            <button type="button" onClick={() => exec("italic")} className={toolbarBtn(activeFormats["italic"])} title="Italic (Ctrl+I)">
              <Italic className="size-3.5" />
            </button>
            <button type="button" onClick={() => exec("underline")} className={toolbarBtn(activeFormats["underline"])} title="Underline (Ctrl+U)">
              <Underline className="size-3.5" />
            </button>
            <button type="button" onClick={() => exec("strikeThrough")} className={toolbarBtn(activeFormats["strikeThrough"])} title="Strikethrough">
              <Strikethrough className="size-3.5" />
            </button>
            <button type="button" onClick={() => exec("formatBlock", "pre")} className={toolbarBtn()} title="Code block">
              <Code className="size-3.5" />
            </button>
          </div>

          {/* Color & Highlight */}
          <div className="flex items-center gap-1 px-1.5 border-r border-border">
            <button
              type="button"
              onClick={() => exec("hiliteColor", "rgba(250, 204, 21, 0.35)")}
              className="flex items-center gap-1 px-1.5 py-1 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 hover:bg-amber-500/30 text-xs font-medium cursor-pointer"
              title="Highlight Yellow"
            >
              <Highlighter className="size-3" />
            </button>
            <button
              type="button"
              onClick={() => exec("hiliteColor", "rgba(34, 197, 94, 0.25)")}
              className="size-6 rounded bg-emerald-500/25 hover:bg-emerald-500/35 border border-emerald-500/40 cursor-pointer"
              title="Highlight Green"
            />
            <button
              type="button"
              onClick={() => exec("hiliteColor", "rgba(56, 189, 248, 0.25)")}
              className="size-6 rounded bg-sky-500/25 hover:bg-sky-500/35 border border-sky-500/40 cursor-pointer"
              title="Highlight Blue"
            />
            <button
              type="button"
              onClick={() => exec("removeFormat")}
              className="px-1.5 py-1 rounded hover:bg-muted text-[11px] text-muted-foreground hover:text-foreground font-medium cursor-pointer"
              title="Clear Formatting"
            >
              Clear
            </button>
          </div>

          {/* Alignment */}
          <div className="flex items-center gap-0.5 px-1.5 border-r border-border">
            <button type="button" onClick={() => exec("justifyLeft")} className={toolbarBtn(activeFormats["justifyLeft"])} title="Align Left">
              <AlignLeft className="size-3.5" />
            </button>
            <button type="button" onClick={() => exec("justifyCenter")} className={toolbarBtn(activeFormats["justifyCenter"])} title="Align Center">
              <AlignCenter className="size-3.5" />
            </button>
            <button type="button" onClick={() => exec("justifyRight")} className={toolbarBtn(activeFormats["justifyRight"])} title="Align Right">
              <AlignRight className="size-3.5" />
            </button>
          </div>

          {/* Lists & Checklists */}
          <div className="flex items-center gap-0.5 px-1.5 border-r border-border">
            <button type="button" onClick={() => exec("insertUnorderedList")} className={toolbarBtn(activeFormats["insertUnorderedList"])} title="Bullet List">
              <List className="size-3.5" />
            </button>
            <button type="button" onClick={() => exec("insertOrderedList")} className={toolbarBtn(activeFormats["insertOrderedList"])} title="Numbered List">
              <ListOrdered className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={insertChecklist}
              className="flex items-center gap-1 px-1.5 py-1 rounded hover:bg-muted text-xs text-muted-foreground hover:text-foreground cursor-pointer"
              title="Insert Checklist item"
            >
              <CheckSquare className="size-3.5 text-blue-500" />
              <span className="hidden sm:inline text-[11px]">Checklist</span>
            </button>
          </div>

          {/* Callout Inserts */}
          <div className="flex items-center gap-1 pl-1.5">
            <button
              type="button"
              onClick={() => insertCallout("tip")}
              className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-500/25 transition cursor-pointer"
            >
              + Tip
            </button>
            <button
              type="button"
              onClick={() => insertCallout("warning")}
              className="px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-700 dark:text-rose-300 text-xs font-semibold hover:bg-rose-500/25 transition cursor-pointer"
            >
              + Pitfall
            </button>
            <button
              type="button"
              onClick={() => insertCallout("formula")}
              className="px-2 py-0.5 rounded-md bg-purple-500/15 text-purple-700 dark:text-purple-300 text-xs font-semibold hover:bg-purple-500/25 transition cursor-pointer"
            >
              + Formula
            </button>
          </div>
        </div>

        {/* ================= WORKSPACE BODY: DRAWER + WRITING CANVAS ================= */}
        <div className="flex flex-1 min-h-0 overflow-hidden">
          {/* Notes Navigator Drawer */}
          {sidebarOpen && (
            <aside className="w-64 sm:w-72 shrink-0 border-r border-border bg-muted/20 flex flex-col justify-between">
              <div className="p-3 border-b border-border">
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search documents..."
                    className="w-full rounded-lg border border-border bg-background pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
              </div>

              {/* Note List */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {filteredNotes.map((note) => {
                  const isActive = note.id === activeId;
                  const dateStr = new Date(note.updatedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  });
                  return (
                    <div
                      key={note.id}
                      onClick={() => setActiveId(note.id)}
                      className={`group flex items-start justify-between gap-2 p-2.5 rounded-xl cursor-pointer transition ${
                        isActive
                          ? "bg-card text-foreground shadow-xs border border-border font-semibold"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <FileText className={`size-3.5 shrink-0 ${isActive ? "text-foreground" : "text-muted-foreground"}`} />
                          <h4 className="text-xs truncate">{note.title || "Untitled Note"}</h4>
                        </div>
                        <p className="mt-1 text-[10px] text-muted-foreground font-normal pl-5">Edited {dateStr}</p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => deleteNote(note.id, e)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-rose-500 rounded transition cursor-pointer"
                        title="Delete document"
                      >
                        <Trash2 className="size-3" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Study Templates Section */}
              <div className="p-3 border-t border-border bg-card/60">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                  Document Templates
                </span>
                <div className="space-y-1.5">
                  {NOTE_TEMPLATES.map((tmpl) => (
                    <button
                      key={tmpl.name}
                      type="button"
                      onClick={() => insertTemplate(tmpl.html)}
                      className="w-full text-left p-2 rounded-lg border border-border/60 hover:border-border bg-background/60 hover:bg-muted/60 transition cursor-pointer text-xs"
                    >
                      <span className="font-semibold text-foreground block leading-tight">{tmpl.name}</span>
                      <span className="text-[10px] text-muted-foreground block mt-0.5 truncate">{tmpl.description}</span>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          )}

          {/* Center Paper Canvas */}
          <main className="flex-1 overflow-y-auto bg-background/50 p-4 sm:p-8 flex justify-center">
            <div className="w-full max-w-[840px] bg-card rounded-2xl border border-border shadow-xs min-h-[720px] p-8 sm:p-14 relative flex flex-col">
              {/* Document Editor Area */}
              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onKeyUp={syncFormatState}
                onMouseUp={syncFormatState}
                onInput={() => {
                  triggerAutoSave();
                  calculateStats();
                }}
                data-placeholder="Start writing your study notes, or choose a template on the left..."
                className={`prose dark:prose-invert max-w-none flex-1 focus:outline-none min-h-[600px] text-foreground leading-relaxed text-[15px] empty:before:content-[attr(data-placeholder)] empty:before:text-muted-foreground/60 ${
                  fontFamily === "serif" ? "font-serif" : fontFamily === "mono" ? "font-mono" : "font-sans"
                }`}
                style={{
                  wordBreak: "break-word",
                }}
              />

              {/* Document Footer */}
              <div className="mt-12 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-3">
                  <span>{wordCount} Words</span>
                  <span>&bull;</span>
                  <span>{charCount} Characters</span>
                </div>
                <div>Auto-saved locally</div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </DashboardLayout>
  );
}
