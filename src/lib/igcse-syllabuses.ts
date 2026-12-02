// ─── IGCSE Syllabuses ───────────────────────────────────────────────
// Every PDF URL verified directly from cambridgeinternational.org subject pages.
// URL pattern: https://www.cambridgeinternational.org/Images/{id}-{years}-syllabus.pdf

const BASE = "https://www.cambridgeinternational.org/Images";

export type SyllabusDoc = {
  label: string;
  url: string;
};

export type IgcseSubject = {
  id: string;
  name: string;
  code: string;
  category: string;
  color: string;
  syllabuses: SyllabusDoc[];
};

export const igcseSubjects: IgcseSubject[] = [

  // ── Sciences ─────────────────────────────────────────────────────────────────
  {
    id: "biology",
    name: "Biology",
    code: "0610",
    category: "Sciences",
    color: "bg-mint",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/595426-2023-2025-syllabus.pdf` },
      { label: "2026 – 2028 Syllabus", url: `${BASE}/697203-2026-2028-syllabus.pdf` },
    ],
  },
  {
    id: "biology-9-1",
    name: "Biology (9–1)",
    code: "0970",
    category: "Sciences",
    color: "bg-mint",
    syllabuses: [
      { label: "2026 – 2028 Syllabus (9–1)", url: `${BASE}/697234-2026-2028-syllabus.pdf` },
    ],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    code: "0620",
    category: "Sciences",
    color: "bg-lavender",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/595428-2023-2025-syllabus.pdf` },
      { label: "2026 – 2028 Syllabus", url: `${BASE}/697205-2026-2028-syllabus.pdf` },
    ],
  },
  {
    id: "chemistry-9-1",
    name: "Chemistry (9–1)",
    code: "0971",
    category: "Sciences",
    color: "bg-lavender",
    syllabuses: [
      { label: "2029 Syllabus (9–1)", url: `${BASE}/764365-2029-syllabus.pdf` },
    ],
  },
  {
    id: "physics",
    name: "Physics",
    code: "0625",
    category: "Sciences",
    color: "bg-lilac",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/595430-2023-2025-syllabus.pdf` },
      { label: "2026 – 2028 Syllabus", url: `${BASE}/697209-2026-2028-syllabus.pdf` },
    ],
  },
  {
    id: "physics-9-1",
    name: "Physics (9–1)",
    code: "0972",
    category: "Sciences",
    color: "bg-lilac",
    syllabuses: [
      { label: "2029 Syllabus (9–1)", url: `${BASE}/764368-2029-syllabus.pdf` },
    ],
  },
  {
    id: "combined-science",
    name: "Combined Science",
    code: "0653",
    category: "Sciences",
    color: "bg-mint",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662474-2025-2027-syllabus.pdf` },
      { label: "2028 – 2029 Syllabus", url: `${BASE}/745687-2028-2029-syllabus.pdf` },
    ],
  },
  {
    id: "co-ordinated-sciences-0654",
    name: "Co-ordinated Sciences (Double Award)",
    code: "0654",
    category: "Sciences",
    color: "bg-teal-500",
    syllabuses: [
      { label: "2028 – 2029 Syllabus", url: `${BASE}/745689-2028-2029-syllabus.pdf` },
    ],
  },
  {
    id: "co-ordinated-sciences",
    name: "Co-ordinated Sciences (Double Award) (9–1)",
    code: "0973",
    category: "Sciences",
    color: "bg-teal-600",
    syllabuses: [
      { label: "2028 – 2029 Syllabus (9–1)", url: `${BASE}/744836-2028-2029-syllabus.pdf` },
    ],
  },
  {
    id: "physical-science",
    name: "Physical Science",
    code: "0652",
    category: "Sciences",
    color: "bg-indigo-600",
    syllabuses: [
      { label: "2025 – 2026 Syllabus", url: `${BASE}/664641-2025-2026-syllabus.pdf` },
    ],
  },
  {
    id: "environmental-management",
    name: "Environmental Management",
    code: "0680",
    category: "Sciences",
    color: "bg-lavender",
    syllabuses: [
      { label: "2025 – 2026 Syllabus", url: `${BASE}/664643-2025-2026-syllabus.pdf` },
      { label: "2027 – 2029 Syllabus", url: `${BASE}/718156-2027-2029-syllabus.pdf` },
    ],
  },

  // ── Mathematics ──────────────────────────────────────────────────────────────
  {
    id: "mathematics",
    name: "Mathematics",
    code: "0580",
    category: "Mathematics",
    color: "bg-lavender",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/595434-2023-2025-syllabus.pdf` },
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662466-2025-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/745681-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "mathematics-9-1",
    name: "Mathematics (9–1)",
    code: "0980",
    category: "Mathematics",
    color: "bg-lavender",
    syllabuses: [
      { label: "2028 – 2030 Syllabus (9–1)", url: `${BASE}/744838-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "mathematics-us",
    name: "Mathematics (US)",
    code: "0444",
    category: "Mathematics",
    color: "bg-blue-500",
    syllabuses: [
      { label: "2025 Syllabus (US)", url: `${BASE}/706337-2025-syllabus.pdf` },
    ],
  },
  {
    id: "additional-mathematics",
    name: "Additional Mathematics",
    code: "0606",
    category: "Mathematics",
    color: "bg-lilac",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662470-2025-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/745683-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "international-mathematics",
    name: "International Mathematics",
    code: "0607",
    category: "Mathematics",
    color: "bg-sky-600",
    syllabuses: [
      { label: "2028 – 2030 Syllabus", url: `${BASE}/745685-2028-2030-syllabus.pdf` },
    ],
  },

  // ── English ───────────────────────────────────────────────────────────────────
  {
    id: "first-language-english",
    name: "First Language English",
    code: "0500",
    category: "English",
    color: "bg-mint",
    syllabuses: [
      { label: "2024 – 2026 Syllabus", url: `${BASE}/635230-2024-2026-syllabus.pdf` },
      { label: "2027 – 2029 Syllabus", url: `${BASE}/718783-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "first-language-english-9-1",
    name: "First Language English (9–1)",
    code: "0990",
    category: "English",
    color: "bg-mint",
    syllabuses: [
      { label: "2027 – 2029 Syllabus (9–1)", url: `${BASE}/718785-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "first-language-english-us",
    name: "First Language English (US)",
    code: "0524",
    category: "English",
    color: "bg-emerald-500",
    syllabuses: [
      { label: "2025 – 2026 Syllabus (US)", url: `${BASE}/664622-2025-2026-syllabus.pdf` },
    ],
  },
  {
    id: "english-second-language",
    name: "English as a Second Language",
    code: "0510 / 0511",
    category: "English",
    color: "bg-lavender",
    syllabuses: [
      { label: "2024 – 2026 Syllabus (0510)", url: `${BASE}/637160-2024-2026-syllabus.pdf` },
      { label: "2027 – 2029 Syllabus (Speaking Endorsement 0510)", url: `${BASE}/721337-2027-2029-syllabus.pdf` },
      { label: "2027 – 2029 Syllabus (Count-in Speaking 0511)", url: `${BASE}/721343-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "english-second-language-0991",
    name: "English as a Second Language (Count-in Speaking) (9–1)",
    code: "0991",
    category: "English",
    color: "bg-lavender",
    syllabuses: [
      { label: "2027 – 2029 Syllabus (9–1 - 0991)", url: `${BASE}/721375-2027-2029-syllabus.pdf` },
      { label: "2027 – 2029 Syllabus (9–1 - 0993)", url: `${BASE}/721392-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "core-english",
    name: "Core English as a Second Language",
    code: "0465",
    category: "English",
    color: "bg-sky-500",
    syllabuses: [
      { label: "2027 – 2029 Syllabus (Core only)", url: `${BASE}/721307-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "english-additional-language-0472",
    name: "English (as an Additional Language)",
    code: "0472",
    category: "English",
    color: "bg-cyan-400",
    syllabuses: [
      { label: "2029 – 2030 Syllabus", url: `${BASE}/764286-2029-2030-syllabus.pdf` },
    ],
  },
  {
    id: "english-additional-language",
    name: "English (as an Additional Language) (9–1)",
    code: "0772",
    category: "English",
    color: "bg-cyan-500",
    syllabuses: [
      { label: "2029 – 2030 Syllabus (9–1)", url: `${BASE}/764349-2029-2030-syllabus.pdf` },
    ],
  },
  {
    id: "literature-english",
    name: "Literature in English",
    code: "0475",
    category: "English",
    color: "bg-lilac",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/596436-2023-2025-syllabus.pdf` },
      { label: "2026 Syllabus",         url: `${BASE}/697163-2026-syllabus.pdf` },
      { label: "2027 Syllabus",         url: `${BASE}/721333-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus (9–1 - 0992)", url: `${BASE}/743323-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "world-literature",
    name: "World Literature",
    code: "0408",
    category: "English",
    color: "bg-purple-500",
    syllabuses: [
      { label: "2028 – 2030 Syllabus", url: `${BASE}/744009-2028-2030-syllabus.pdf` },
    ],
  },

  // ── Business & Economics ──────────────────────────────────────────────────────
  {
    id: "accounting",
    name: "Accounting",
    code: "0452",
    category: "Business & Economics",
    color: "bg-mint",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/596935-2023-2025-syllabus.pdf` },
      { label: "2026 Syllabus",         url: `${BASE}/697149-2026-syllabus.pdf` },
      { label: "2027 – 2029 Syllabus", url: `${BASE}/718141-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "accounting-9-1",
    name: "Accounting (9–1)",
    code: "0985",
    category: "Business & Economics",
    color: "bg-mint",
    syllabuses: [
      { label: "2027 – 2029 Syllabus (9–1)", url: `${BASE}/718200-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "business-studies",
    name: "Business Studies",
    code: "0450",
    category: "Business & Economics",
    color: "bg-lavender",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/596930-2023-2025-syllabus.pdf` },
      { label: "2026 Syllabus",         url: `${BASE}/697146-2026-syllabus.pdf` },
    ],
  },
  {
    id: "business-studies-9-1",
    name: "Business Studies (9–1)",
    code: "0986",
    category: "Business & Economics",
    color: "bg-lavender",
    syllabuses: [
      { label: "2026 Syllabus (9–1)", url: `${BASE}/697256-2026-syllabus.pdf` },
    ],
  },
  {
    id: "business",
    name: "Business",
    code: "0264 / 0774",
    category: "Business & Economics",
    color: "bg-amber-500",
    syllabuses: [
      { label: "2027 – 2029 Syllabus (0264)", url: `${BASE}/718123-2027-2029-syllabus.pdf` },
      { label: "2027 – 2029 Syllabus (0774)", url: `${BASE}/718158-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "commerce",
    name: "Commerce",
    code: "0715",
    category: "Business & Economics",
    color: "bg-teal-600",
    syllabuses: [
      { label: "2029 Syllabus", url: `${BASE}/764336-2029-syllabus.pdf` },
    ],
  },
  {
    id: "economics",
    name: "Economics",
    code: "0455",
    category: "Business & Economics",
    color: "bg-lilac",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/596945-2023-2025-syllabus.pdf` },
      { label: "2026 Syllabus",         url: `${BASE}/697154-2026-syllabus.pdf` },
      { label: "2027 – 2029 Syllabus", url: `${BASE}/718148-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "economics-9-1",
    name: "Economics (9–1)",
    code: "0987",
    category: "Business & Economics",
    color: "bg-lilac",
    syllabuses: [
      { label: "2026 Syllabus (9–1)", url: `${BASE}/697258-2026-syllabus.pdf` },
    ],
  },

  // ── Humanities & Social Sciences ──────────────────────────────────────────────
  {
    id: "history",
    name: "History",
    code: "0470",
    category: "Humanities",
    color: "bg-mint",
    syllabuses: [
      { label: "2024 – 2026 Syllabus", url: `${BASE}/649636-2024-2026-syllabus.pdf` },
      { label: "2027 – 2028 Syllabus", url: `${BASE}/721327-2027-2028-syllabus.pdf` },
    ],
  },
  {
    id: "history-9-1",
    name: "History (9–1)",
    code: "0977",
    category: "Humanities",
    color: "bg-mint",
    syllabuses: [
      { label: "2027 – 2028 Syllabus (9–1)", url: `${BASE}/721357-2027-2028-syllabus.pdf` },
    ],
  },
  {
    id: "american-history",
    name: "American History (US)",
    code: "0409",
    category: "Humanities",
    color: "bg-blue-700",
    syllabuses: [
      { label: "2025 – 2027 Syllabus (US)", url: `${BASE}/664594-2025-2027-syllabus.pdf` },
    ],
  },
  {
    id: "geography",
    name: "Geography",
    code: "0460",
    category: "Humanities",
    color: "bg-lavender",
    syllabuses: [
      { label: "2025 – 2026 Syllabus", url: `${BASE}/664610-2025-2026-syllabus.pdf` },
      { label: "2027 – 2029 Syllabus", url: `${BASE}/718150-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "geography-9-1",
    name: "Geography (9–1)",
    code: "0976",
    category: "Humanities",
    color: "bg-lavender",
    syllabuses: [
      { label: "2027 – 2029 Syllabus (9–1)", url: `${BASE}/718939-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "sociology",
    name: "Sociology",
    code: "0495",
    category: "Humanities",
    color: "bg-lilac",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662464-2025-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/744795-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "pakistan-studies",
    name: "Pakistan Studies",
    code: "0448",
    category: "Humanities",
    color: "bg-emerald-700",
    syllabuses: [
      { label: "2027 Syllabus", url: `${BASE}/732847-2027-syllabus.pdf` },
    ],
  },
  {
    id: "psychology",
    name: "Psychology",
    code: "0266",
    category: "Humanities",
    color: "bg-violet-600",
    syllabuses: [
      { label: "2027 – 2029 Syllabus", url: `${BASE}/718092-2027-2029-syllabus.pdf` },
    ],
  },

  // ── Technology ────────────────────────────────────────────────────────────────
  {
    id: "computer-science",
    name: "Computer Science",
    code: "0478",
    category: "Technology",
    color: "bg-mint",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/595424-2023-2025-syllabus.pdf` },
      { label: "2026 – 2028 Syllabus", url: `${BASE}/697167-2026-2028-syllabus.pdf` },
      { label: "2029 Syllabus (0265)", url: `${BASE}/763395-2029-syllabus.pdf` },
    ],
  },
  {
    id: "computer-science-9-1",
    name: "Computer Science (9–1)",
    code: "0984",
    category: "Technology",
    color: "bg-mint",
    syllabuses: [
      { label: "2029 – 2031 Syllabus (9–1)", url: `${BASE}/763435-2029-2031-syllabus.pdf` },
    ],
  },
  {
    id: "ict",
    name: "Information & Communication Technology",
    code: "0417",
    category: "Technology",
    color: "bg-lavender",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/595352-2023-2025-syllabus.pdf` },
      { label: "2026 – 2028 Syllabus", url: `${BASE}/697139-2026-2028-syllabus.pdf` },
    ],
  },
  {
    id: "ict-9-1",
    name: "Information & Communication Technology (9–1)",
    code: "0983",
    category: "Technology",
    color: "bg-lavender",
    syllabuses: [
      { label: "2026 – 2028 Syllabus (9–1)", url: `${BASE}/697246-2026-2028-syllabus.pdf` },
    ],
  },

  // ── Creative & Applied ────────────────────────────────────────────────────────
  {
    id: "art-and-design",
    name: "Art & Design",
    code: "0400",
    category: "Creative & Applied",
    color: "bg-mint",
    syllabuses: [
      { label: "2026 Syllabus", url: `${BASE}/697135-2026-syllabus.pdf` },
      { label: "2027 Syllabus", url: `${BASE}/729776-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/743279-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "art-and-design-9-1",
    name: "Art & Design (9–1)",
    code: "0989",
    category: "Creative & Applied",
    color: "bg-mint",
    syllabuses: [
      { label: "2028 – 2030 Syllabus (9–1)", url: `${BASE}/743322-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "music",
    name: "Music",
    code: "0410",
    category: "Creative & Applied",
    color: "bg-lavender",
    syllabuses: [
      { label: "2025 Syllabus", url: `${BASE}/664596-2025-syllabus.pdf` },
      { label: "2026 – 2028 Syllabus", url: `${BASE}/694052-2026-2028-syllabus.pdf` },
    ],
  },
  {
    id: "music-9-1",
    name: "Music (9–1)",
    code: "0978",
    category: "Creative & Applied",
    color: "bg-lavender",
    syllabuses: [
      { label: "2026 – 2028 Syllabus (9–1)", url: `${BASE}/694054-2026-2028-syllabus.pdf` },
    ],
  },
  {
    id: "design-technology",
    name: "Design & Technology",
    code: "0445",
    category: "Creative & Applied",
    color: "bg-lilac",
    syllabuses: [
      { label: "2024 – 2026 Syllabus", url: `${BASE}/635750-2024-2026-syllabus.pdf` },
      { label: "2027 Syllabus",         url: `${BASE}/721302-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/743280-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "design-technology-9-1",
    name: "Design & Technology (9–1)",
    code: "0979",
    category: "Creative & Applied",
    color: "bg-lilac",
    syllabuses: [
      { label: "2028 – 2030 Syllabus (9–1)", url: `${BASE}/743317-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "food-nutrition",
    name: "Food & Nutrition",
    code: "0648",
    category: "Creative & Applied",
    color: "bg-mint",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/597055-2023-2025-syllabus.pdf` },
      { label: "2026 – 2028 Syllabus", url: `${BASE}/697228-2026-2028-syllabus.pdf` },
    ],
  },
  {
    id: "physical-education",
    name: "Physical Education",
    code: "0413",
    category: "Creative & Applied",
    color: "bg-lavender",
    syllabuses: [
      { label: "2025 – 2026 Syllabus", url: `${BASE}/664604-2025-2026-syllabus.pdf` },
      { label: "2027 – 2028 Syllabus", url: `${BASE}/721298-2027-2028-syllabus.pdf` },
    ],
  },
  {
    id: "physical-education-9-1",
    name: "Physical Education (9–1)",
    code: "0995",
    category: "Creative & Applied",
    color: "bg-lavender",
    syllabuses: [
      { label: "2029 – 2031 Syllabus (9–1)", url: `${BASE}/766703-2029-2031-syllabus.pdf` },
    ],
  },
  {
    id: "travel-tourism",
    name: "Travel & Tourism",
    code: "0471",
    category: "Creative & Applied",
    color: "bg-lilac",
    syllabuses: [
      { label: "2024 – 2026 Syllabus", url: `${BASE}/634449-2024-2026-syllabus.pdf` },
      { label: "2027 – 2029 Syllabus", url: `${BASE}/721329-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "drama-0411",
    name: "Drama",
    code: "0411",
    category: "Creative & Applied",
    color: "bg-fuchsia-400",
    syllabuses: [
      { label: "2028 Syllabus", url: `${BASE}/744756-2028-syllabus.pdf` },
    ],
  },
  {
    id: "drama",
    name: "Drama (9–1)",
    code: "0994",
    category: "Creative & Applied",
    color: "bg-fuchsia-500",
    syllabuses: [
      { label: "2029 – 2031 Syllabus (9–1)", url: `${BASE}/763442-2029-2031-syllabus.pdf` },
    ],
  },

  // ── Additional Humanities ─────────────────────────────────────────────────────
  {
    id: "religious-studies",
    name: "Religious Studies",
    code: "0490",
    category: "Humanities",
    color: "bg-mint",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/663158-2025-2027-syllabus.pdf` },
      { label: "2028 Syllabus",         url: `${BASE}/744791-2028-syllabus.pdf` },
    ],
  },
  {
    id: "global-perspectives",
    name: "Global Perspectives",
    code: "0457",
    category: "Humanities",
    color: "bg-lavender",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/595436-2023-2025-syllabus.pdf` },
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662457-2025-2027-syllabus.pdf` },
      { label: "2028 Syllabus",         url: `${BASE}/744776-2028-syllabus.pdf` },
      { label: "2029 Syllabus",         url: `${BASE}/764255-2029-syllabus.pdf` },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    code: "0454",
    category: "Business & Economics",
    color: "bg-amber-500",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/595438-2023-2025-syllabus.pdf` },
      { label: "2028 Syllabus", url: `${BASE}/744767-2028-syllabus.pdf` },
    ],
  },
  {
    id: "agriculture",
    name: "Agriculture",
    code: "0600",
    category: "Sciences",
    color: "bg-green-600",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/595424-2023-2025-syllabus.pdf` },
      { label: "2027 – 2028 Syllabus", url: `${BASE}/721347-2027-2028-syllabus.pdf` },
    ],
  },
  {
    id: "marine-science",
    name: "Marine Science",
    code: "0697",
    category: "Sciences",
    color: "bg-cyan-600",
    syllabuses: [
      { label: "2027 – 2029 Syllabus", url: `${BASE}/721354-2027-2029-syllabus.pdf` },
      { label: "2023 – 2025 Syllabus", url: `${BASE}/597073-2023-syllabus.pdf` },
    ],
  },
  {
    id: "development-studies",
    name: "Development Studies",
    code: "0453",
    category: "Humanities",
    color: "bg-rose-500",
    syllabuses: [
      { label: "2023 – 2025 Syllabus", url: `${BASE}/595444-2023-2025-syllabus.pdf` },
    ],
  },
];

// ── Additional Languages (10 more subjects) ───────────────────────────────────

igcseSubjects.push(
  {
    id: "french",
    name: "French",
    code: "0520",
    category: "Languages",
    color: "bg-blue-400",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662476-2025-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus (0520)", url: `${BASE}/743340-2028-2030-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/745689-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "spanish",
    name: "Spanish",
    code: "0530",
    category: "Languages",
    color: "bg-red-400",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662478-2025-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/745691-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "arabic",
    name: "Arabic",
    code: "0508",
    category: "Languages",
    color: "bg-green-500",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/664580-2025-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus (0508)", url: `${BASE}/745661-2028-2030-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus (0544)", url: `${BASE}/743910-2028-2030-syllabus.pdf` },
      { label: "2029 – 2031 Key Info (7180 9–1)", url: `${BASE}/764384-2029-2031-key-information-arabic.pdf` },
      { label: "2026 Syllabus (First Language 7184 9–1)", url: `${BASE}/697270-2026-syllabus.pdf` },
    ],
  },
  {
    id: "german",
    name: "German",
    code: "0525",
    category: "Languages",
    color: "bg-yellow-500",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662480-2025-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/745693-2028-2030-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus (9–1 - 7159)", url: `${BASE}/743944-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "portuguese",
    name: "Portuguese",
    code: "0504",
    category: "Languages",
    color: "bg-emerald-500",
    syllabuses: [
      { label: "2025 – 2027 Syllabus (0540)", url: `${BASE}/662484-2025-2027-syllabus.pdf` },
      { label: "2028 – 2029 Syllabus (0504)", url: `${BASE}/744803-2028-2029-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus (0540)", url: `${BASE}/745697-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "malay",
    name: "Malay",
    code: "0546",
    category: "Languages",
    color: "bg-red-500",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662486-2025-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus (0546)", url: `${BASE}/743358-2028-2030-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/745699-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "first-language-malay",
    name: "First Language Malay",
    code: "0696",
    category: "Languages",
    color: "bg-red-700",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/664645-2025-2027-syllabus.pdf` },
    ],
  },
  {
    id: "latin",
    name: "Latin",
    code: "0480",
    category: "Languages",
    color: "bg-stone-600",
    syllabuses: [
      { label: "2026 – 2028 Syllabus", url: `${BASE}/697172-2026-2028-syllabus.pdf` },
    ],
  },
  {
    id: "sanskrit",
    name: "Sanskrit",
    code: "0499",
    category: "Languages",
    color: "bg-orange-700",
    syllabuses: [
      { label: "2026 – 2027 Syllabus", url: `${BASE}/711319-2026-2027-syllabus.pdf` },
    ],
  },
  {
    id: "hindi",
    name: "Hindi",
    code: "0549",
    category: "Languages",
    color: "bg-orange-500",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662488-2025-2027-syllabus.pdf` },
      { label: "2027 – 2029 Syllabus", url: `${BASE}/719328-2027-2029-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/745701-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "urdu",
    name: "Urdu",
    code: "0539",
    category: "Languages",
    color: "bg-teal-500",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662490-2025-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/745703-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "chinese",
    name: "Chinese",
    code: "0547",
    category: "Languages",
    color: "bg-rose-500",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662492-2025-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus (Mandarin 0547)", url: `${BASE}/743359-2028-2030-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/745705-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "chinese-second-language",
    name: "Chinese as a Second Language",
    code: "0523",
    category: "Languages",
    color: "bg-rose-600",
    syllabuses: [
      { label: "2028 – 2029 Syllabus", url: `${BASE}/744807-2028-2029-syllabus.pdf` },
    ],
  },
  {
    id: "first-language-chinese",
    name: "First Language Chinese",
    code: "0509",
    category: "Languages",
    color: "bg-red-700",
    syllabuses: [
      { label: "2028 – 2029 Syllabus", url: `${BASE}/744811-2028-2029-syllabus.pdf` },
    ],
  },
  {
    id: "japanese",
    name: "Japanese",
    code: "0716",
    category: "Languages",
    color: "bg-indigo-500",
    syllabuses: [
      { label: "2027 – 2029 Syllabus", url: `${BASE}/722865-2027-2029-syllabus.pdf` },
    ],
  },
  {
    id: "italian",
    name: "Italian",
    code: "0535",
    category: "Languages",
    color: "bg-emerald-600",
    syllabuses: [
      { label: "2028 – 2030 Syllabus", url: `${BASE}/743354-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "isizulu",
    name: "IsiZulu as a Second Language",
    code: "0531",
    category: "Languages",
    color: "bg-amber-600",
    syllabuses: [
      { label: "2028 – 2029 Syllabus", url: `${BASE}/745674-2028-2029-syllabus.pdf` },
    ],
  },
  {
    id: "bahasa-indonesia",
    name: "Bahasa Indonesia",
    code: "0538",
    category: "Languages",
    color: "bg-amber-700",
    syllabuses: [
      { label: "2028 – 2030 Syllabus", url: `${BASE}/745676-2028-2030-syllabus.pdf` },
    ],
  },
  {
    id: "turkish",
    name: "Turkish",
    code: "0513",
    category: "Languages",
    color: "bg-red-600",
    syllabuses: [
      { label: "2025 – 2027 Syllabus", url: `${BASE}/662494-2025-2027-syllabus.pdf` },
      { label: "2028 – 2030 Syllabus", url: `${BASE}/745707-2028-2030-syllabus.pdf` },
    ],
  },
);

export const igcseCategories = [...new Set(igcseSubjects.map((s) => s.category))];

