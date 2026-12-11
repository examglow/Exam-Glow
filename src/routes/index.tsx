import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/routes/home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Study Dashboard | ExamGlow" },
      {
        name: "description",
        content:
          "ExamGlow turns your notes, slides and syllabi into personalized study plans, tutoring, practice tests and games.",
      },
      { property: "og:title", content: "Study Dashboard | ExamGlow" },
      {
        property: "og:description",
        content:
          "Browse Cambridge IGCSE & A-Level syllabus notes, practice tests, flashcards, and chat with Yumna AI.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HomePage,
});
