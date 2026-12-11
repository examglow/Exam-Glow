import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  GraduationCap,
  Search,
  X,
} from "lucide-react";

import { DashboardLayout } from "@/components/dashboard-page";

export const Route = createFileRoute("/home")({
  head: () => ({
    meta: [
      { title: "Study Dashboard | ExamGlow" },
      {
        name: "description",
        content: "Explore Cambridge IGCSE & A-Level notes, courses, upcoming study events, and Yumna AI.",
      },
      { property: "og:title", content: "Study Dashboard | ExamGlow" },
      {
        property: "og:description",
        content: "Explore new opportunities, courses, destinations and university partnerships.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HomePage,
});

const courses = [
  {
    title: "Cambridge IGCSE Chemistry (0620) — Extended",
    price: "29 Chapters",
    university: "Syllabus Notes & Diagrams",
    to: "/syllabus-notes" as const,
    subject: "chemistry",
  },
  {
    title: "Cambridge IGCSE Biology (0610) — Complete",
    price: "21 Chapters",
    university: "Illustrated Study Guide",
    to: "/syllabus-notes" as const,
    subject: "biology",
  },
  {
    title: "Cambridge IGCSE Physics (0625) & Mathematics",
    price: "Past Papers",
    university: "Timed Mock Exams & AI",
    to: "/test" as const,
    subject: "physics",
  },
];

const upcomingEvents = [
  {
    badge: "Live Revision",
    title: "IELTS Speaking - Part 3 - Two-way discussion",
    meta: "United Kingdom | 09am - 12pm",
    flyerTag: "Educare",
    flyerTitle: "Hello",
    flyerSub: "Feels Good to the EVENT",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=200&auto=format&fit=crop&q=80",
    description:
      "Interactive speaking workshop covering Part 3 follow-up questions, fluency strategies, and examiner band descriptors.",
    to: "/calendar" as const,
  },
  {
    badge: "Exam Prep",
    title: "IGCSE Chemistry Extended — Stoichiometry & Bonding",
    meta: "Cambridge 0620 | 04pm - 06pm",
    flyerTag: "ExamGlow",
    flyerTitle: "Chem 0620",
    flyerSub: "Paper 4 Extended Sprint",
    img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=200&auto=format&fit=crop&q=80",
    description:
      "Step-by-step walkthrough of mole calculations, ionic equations, and high-yield Paper 4 mark scheme points.",
    to: "/syllabus-notes" as const,
  },
  {
    badge: "Mock Clinic",
    title: "Timed Past Paper Practice — Physics & Maths",
    meta: "Cambridge 0625 / 0580 | 06pm - 08pm",
    flyerTag: "Mock Lab",
    flyerTitle: "A* Drill",
    flyerSub: "Instant AI Marking",
    img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=200&auto=format&fit=crop&q=80",
    description:
      "Attempt full timed Cambridge questions with instant examiner feedback and step-by-step worked solutions.",
    to: "/test" as const,
  },
];

const destinations = [
  {
    country: "Cambridge IGCSE",
    sub: "40+ illustrated subjects",
    img: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&auto=format&fit=crop&q=80",
    to: "/syllabus-notes" as const,
  },
  {
    country: "Oxford & UK A-Level",
    sub: "Exam-focused revision",
    img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=80",
    to: "/study-plan" as const,
  },
  {
    country: "Mock Exam Simulator",
    sub: "Real past-paper timing",
    img: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=600&auto=format&fit=crop&q=80",
    to: "/test" as const,
  },
  {
    country: "Flashcards & Recall",
    sub: "Active recall decks",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=80",
    to: "/flashcards" as const,
  },
];

const partnerships = [
  {
    name: "Yumna AI Study Tutor",
    location: "Instant step-by-step answers & image vision",
    img: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=100&auto=format&fit=crop&q=80",
    highlight: true,
    to: "/chat" as const,
  },
  {
    name: "Syllabus Notes Library",
    location: "Biology, Chemistry, Physics & 40+ subjects",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=100&auto=format&fit=crop&q=80",
    highlight: false,
    to: "/syllabus-notes" as const,
  },
  {
    name: "Personal Study Plan",
    location: "Daily revision targets & exam countdown",
    img: "https://images.unsplash.com/photo-1562774053-701939374585?w=100&auto=format&fit=crop&q=80",
    highlight: false,
    to: "/study-plan" as const,
  },
  {
    name: "My Document Notes",
    location: "Rich-text editor, callouts & checklists",
    img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=100&auto=format&fit=crop&q=80",
    highlight: false,
    to: "/notes" as const,
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [eventIdx, setEventIdx] = useState(0);
  const [eventModalOpen, setEventModalOpen] = useState(false);

  const currentEvent = upcomingEvents[eventIdx] ?? upcomingEvents[0]!;

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.university.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return destinations;
    return destinations.filter(
      (d) => d.country.toLowerCase().includes(q) || d.sub.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredPartnerships = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return partnerships;
    return partnerships.filter(
      (p) => p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    const lower = q.toLowerCase();
    if (lower.includes("chem")) {
      void navigate({ to: "/syllabus-notes", search: { subject: "chemistry" } as never });
    } else if (lower.includes("bio")) {
      void navigate({ to: "/syllabus-notes", search: { subject: "biology" } as never });
    } else if (lower.includes("phys")) {
      void navigate({ to: "/syllabus-notes", search: { subject: "physics" } as never });
    } else if (lower.includes("test") || lower.includes("mock") || lower.includes("exam")) {
      void navigate({ to: "/test" });
    } else {
      void navigate({ to: "/syllabus-notes" });
    }
  }

  return (
    <DashboardLayout crumbs={[{ label: "Home" }]}>
      <div className="mx-auto max-w-[1200px] py-1">
        {/* Top Bar: Search Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4">
          <form onSubmit={handleSearchSubmit} className="relative w-full max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search subjects, courses or chapters..."
              className="w-full bg-card rounded-full pl-9 pr-8 py-2 text-xs text-foreground placeholder:text-muted-foreground border border-border/80 focus:outline-none focus:ring-1 focus:ring-border transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            )}
          </form>
        </header>

        {/* Hero Banner Row: 2 Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-1">
          {/* Yellow Banner (7 cols) */}
          <div className="lg:col-span-7 bg-[#FFD634] rounded-[24px] p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between shadow-xs">
            {/* Decorative background student illustration */}
            <div className="absolute right-0 bottom-0 pointer-events-none opacity-90 translate-x-3 translate-y-3">
              <svg width="180" height="150" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="90" y="125" width="70" height="14" rx="3" fill="#333333" />
                <rect x="85" y="112" width="80" height="13" rx="3" fill="#FFFFFF" stroke="#333" strokeWidth="2" />
                <rect x="95" y="100" width="65" height="12" rx="3" fill="#333333" />
                <circle cx="130" cy="55" r="14" fill="#333333" />
                <path d="M120 70 C120 62 140 62 140 70 L145 105 L115 105 Z" fill="#FFFFFF" stroke="#333" strokeWidth="2" />
                <path d="M122 72 L112 50 L118 48 L126 68 Z" fill="#FFFFFF" stroke="#333" strokeWidth="1.5" />
                <path d="M112 50 C110 44 115 40 118 43 C120 45 118 50 112 50 Z" fill="#FFE2B8" stroke="#333" strokeWidth="1.5" />
                <path d="M165 40 L168 45 L173 48 L168 51 L165 56 L162 51 L157 48 L162 45 Z" fill="#FFFFFF" />
                <circle cx="175" cy="70" r="2" fill="#333333" />
                <circle cx="90" cy="65" r="1.5" fill="#333333" />
              </svg>
            </div>

            <div className="relative z-10 max-w-md">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-950">
                Explore new opportunities
              </h2>
              <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-gray-800 max-w-[320px]">
                Course search made smarter and simpler. Use Yumna to master your syllabus and boost exam scores.
              </p>
            </div>

            <div className="relative z-10 mt-6">
              <button
                type="button"
                onClick={() => void navigate({ to: "/chat" })}
                className="bg-white text-gray-950 font-bold text-xs px-5 py-2.5 rounded-full shadow-xs hover:bg-gray-50 transition cursor-pointer"
              >
                Try now
              </button>
            </div>
          </div>

          {/* Black Event Banner (5 cols) */}
          <div className="lg:col-span-5 bg-[#0D0D0D] rounded-[24px] p-5 sm:p-6 text-white flex items-center justify-between gap-3 relative shadow-xs">
            <div className="flex-1 min-w-0 pr-1">
              <span className="text-[11px] font-medium text-gray-400">Up-coming Events</span>
              <h3 className="mt-1 text-sm font-bold text-white leading-snug">
                {currentEvent.title}
              </h3>
              <p className="mt-1 text-[10px] text-gray-400">{currentEvent.meta}</p>
              <button
                type="button"
                onClick={() => setEventModalOpen(true)}
                className="mt-4 bg-[#FFD634] text-gray-950 font-bold text-xs px-4 py-2 rounded-full hover:bg-amber-300 transition cursor-pointer shadow-xs"
              >
                View Details
              </button>
            </div>

            {/* White Flyer Thumbnail Preview */}
            <div className="relative shrink-0 flex items-center">
              <div className="w-24 bg-white rounded-2xl p-2.5 text-gray-900 shadow-md text-center">
                <p className="text-[8px] font-bold text-gray-400 tracking-wider">✦ {currentEvent.flyerTag}</p>
                <p className="text-xs font-extrabold text-black mt-0.5">{currentEvent.flyerTitle}</p>
                <img
                  src={currentEvent.img}
                  alt={currentEvent.title}
                  className="size-11 mx-auto rounded-lg object-cover my-1"
                />
                <p className="text-[7px] text-gray-500 font-medium leading-none">{currentEvent.flyerSub}</p>
                <div className="flex justify-center gap-1 mt-1.5">
                  {upcomingEvents.map((_, i) => (
                    <span
                      key={i}
                      className={`size-1 rounded-full ${i === eventIdx ? "bg-black" : "bg-gray-300"}`}
                    />
                  ))}
                </div>
              </div>

              {/* Circular Floating Arrow Button */}
              <button
                type="button"
                onClick={() => setEventIdx((prev) => (prev + 1) % upcomingEvents.length)}
                className="absolute -right-3 top-1/2 -translate-y-1/2 size-7 rounded-full bg-white text-black shadow-md flex items-center justify-center hover:scale-105 transition cursor-pointer"
                aria-label="Next event"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Courses Section */}
        <div className="mt-7">
          <div className="flex items-center justify-between pb-3">
            <h3 className="text-sm sm:text-base font-bold text-foreground">Courses</h3>
            <button
              type="button"
              onClick={() => void navigate({ to: "/syllabus-notes" })}
              className="text-xs font-medium text-muted-foreground hover:text-foreground transition cursor-pointer"
            >
              See all
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCourses.map((course, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() =>
                  void navigate({
                    to: course.to,
                    search: course.to === "/syllabus-notes" ? ({ subject: course.subject } as never) : undefined,
                  })
                }
                className="text-left rounded-2xl border border-border/80 bg-card p-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-foreground/30 hover:shadow-sm transition cursor-pointer"
              >
                <h4 className="text-xs font-semibold text-card-foreground leading-snug line-clamp-2 min-h-[32px]">
                  {course.title}
                </h4>
                <p className="mt-2 text-sm font-bold text-foreground">{course.price}</p>
                <div className="mt-3 flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <span className="size-4 rounded-full bg-black text-[#FFD634] flex items-center justify-center shrink-0">
                    <GraduationCap className="size-2.5" />
                  </span>
                  <span className="truncate">{course.university}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom 2-Column: Study Tracks & Quick Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-7">
          {/* Destinations / Study Tracks Grid (7 cols) */}
          <div className="lg:col-span-7">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-foreground">Your destinations</h3>
              <p className="text-[11px] text-muted-foreground mt-0.5">40+ Cambridge subjects and exam practice modes</p>
            </div>

            <div className="grid grid-cols-2 gap-3.5 mt-3">
              {filteredDestinations.map((dest, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => void navigate({ to: dest.to })}
                  className="group relative rounded-2xl overflow-hidden aspect-[16/10] bg-muted shadow-xs cursor-pointer text-left"
                >
                  <img
                    src={dest.img}
                    alt={dest.country}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-3">
                    <h4 className="text-xs font-bold text-white leading-tight">{dest.country}</h4>
                    <p className="text-[10px] text-gray-300 leading-tight mt-0.5">{dest.sub}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Partnerships / Study Tools List (5 cols) */}
          <div className="lg:col-span-5">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-foreground">Study Tools</h3>
              <p className="text-[11px] text-muted-foreground mt-0.5">Jump straight into your revision workspace</p>
            </div>

            <div className="mt-3 space-y-2">
              {filteredPartnerships.map((partner, idx) => (
                <div
                  key={idx}
                  onClick={() => void navigate({ to: partner.to })}
                  className="flex items-center justify-between p-2 rounded-2xl hover:bg-muted/50 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={partner.img}
                      alt={partner.name}
                      className="size-10 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs font-semibold text-foreground truncate">{partner.name}</h4>
                      <p className="text-[10px] text-muted-foreground truncate">{partner.location}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      void navigate({ to: partner.to });
                    }}
                    className={`size-7 rounded-full flex items-center justify-center shrink-0 transition cursor-pointer ${
                      partner.highlight
                        ? "bg-foreground text-background hover:opacity-90"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                    aria-label={`Open ${partner.name}`}
                  >
                    <ArrowUpRight className="size-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Event Details Modal */}
      {eventModalOpen && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setEventModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-block rounded-full bg-[#FFD634]/20 text-amber-700 dark:text-amber-300 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                  {currentEvent.badge}
                </span>
                <h3 className="mt-2 text-base font-bold text-foreground">{currentEvent.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{currentEvent.meta}</p>
              </div>
              <button
                type="button"
                onClick={() => setEventModalOpen(false)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">{currentEvent.description}</p>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setEventModalOpen(false);
                  void navigate({ to: currentEvent.to });
                }}
                className="flex-1 rounded-xl bg-foreground py-2.5 text-xs font-semibold text-background hover:opacity-90 transition cursor-pointer"
              >
                Open Session
              </button>
              <button
                type="button"
                onClick={() => {
                  setEventModalOpen(false);
                  void navigate({ to: "/calendar" });
                }}
                className="rounded-xl border border-border px-4 py-2.5 text-xs font-medium text-foreground hover:bg-muted transition cursor-pointer"
              >
                Calendar
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
