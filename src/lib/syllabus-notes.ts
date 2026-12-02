// Syllabus Notes — full document-style notes matching IGCSE syllabus
// Re-exports all subjects from modular note collections

export * from "./notes/types";
import { BIOLOGY } from "./notes/biology";
import { BIOLOGY_CORE } from "./notes/biology-core";
import { CHEMISTRY, CHEMISTRY_CORE, CHEMISTRY_EXTENDED } from "./notes/chemistry";
import { PHYSICS, PHYSICS_CORE, PHYSICS_EXTENDED } from "./notes/physics";
import { ENVIRONMENTAL_MANAGEMENT } from "./notes/environmental-management";
import { MATHEMATICS, MATHEMATICS_CORE, MATHEMATICS_EXTENDED } from "./notes/mathematics";
import { ADDITIONAL_MATHEMATICS } from "./notes/additional-mathematics";
import { FIRST_LANGUAGE_ENGLISH } from "./notes/first-language-english";
import { ENGLISH_SECOND_LANGUAGE } from "./notes/english-second-language";
import { CORE_ENGLISH } from "./notes/core-english";
import { LITERATURE_IN_ENGLISH } from "./notes/literature-in-english";
import { ACCOUNTING } from "./notes/accounting";
import { AGRICULTURE } from "./notes/agriculture";
import { ART_DESIGN } from "./notes/art-design";
import { BUSINESS_STUDIES } from "./notes/business-studies";
import { ECONOMICS } from "./notes/economics";
import { HISTORY } from "./notes/history";
import { GEOGRAPHY } from "./notes/geography";
import { SOCIOLOGY } from "./notes/sociology";
import { RELIGIOUS_STUDIES } from "./notes/religious-studies";
import { COMPUTER_SCIENCE } from "./notes/computer-science";
import { ICT } from "./notes/ict";
import { ART_AND_DESIGN } from "./notes/art-and-design";
import { MUSIC } from "./notes/music";
import { DESIGN_AND_TECHNOLOGY } from "./notes/design-and-technology";
import { FOOD_AND_NUTRITION } from "./notes/food-and-nutrition";
import { PHYSICAL_EDUCATION } from "./notes/physical-education";
import { TRAVEL_AND_TOURISM } from "./notes/travel-and-tourism";
import { PSYCHOLOGY } from "./notes/psychology";
import { MARINE_SCIENCE } from "./notes/marine-science";
import { GLOBAL_PERSPECTIVES } from "./notes/global-perspectives";
import { MEDIA_STUDIES } from "./notes/media-studies";
import { DRAMA } from "./notes/drama";
import { BUSINESS } from "./notes/business";
import { COMMERCE } from "./notes/commerce";
// New subjects — 5 additional IGCSE syllabuses
import { FRENCH } from "./notes/french";
import { SPANISH } from "./notes/spanish";
import { PORTUGUESE } from "./notes/portuguese";
import { DEVELOPMENT_STUDIES } from "./notes/development-studies";
import { ENTERPRISE } from "./notes/enterprise";
import {
  CO_ORDINATED_SCIENCES,
  CO_ORDINATED_SCIENCES_CORE,
  CO_ORDINATED_SCIENCES_EXTENDED,
} from "./notes/co-ordinated-sciences";
import {
  COMBINED_SCIENCE,
  COMBINED_SCIENCE_CORE,
  COMBINED_SCIENCE_EXTENDED,
} from "./notes/combined-science";
import {
  PHYSICAL_SCIENCE,
  PHYSICAL_SCIENCE_CORE,
  PHYSICAL_SCIENCE_EXTENDED,
} from "./notes/physical-science";
import {
  INTERNATIONAL_MATHEMATICS,
  INTERNATIONAL_MATHEMATICS_CORE,
  INTERNATIONAL_MATHEMATICS_EXTENDED,
} from "./notes/international-mathematics";
import { SANSKRIT } from "./notes/sanskrit";
import { FIRST_LANGUAGE_MALAY } from "./notes/first-language-malay";
import { MALAY } from "./notes/malay";
import { PAKISTAN_STUDIES } from "./notes/pakistan-studies";
// 5 more new subjects
import { ASTRONOMY } from "./notes/astronomy";
import { GERMAN } from "./notes/german";
import { JAPANESE } from "./notes/japanese";
import { ITALIAN } from "./notes/italian";
import { ISIZULU } from "./notes/isizulu";
import { HINDI } from "./notes/hindi";
import { ENGLISH_SECOND_LANGUAGE_9_1 } from "./notes/english-second-language-9-1";
import { ENGLISH_ADDITIONAL_LANGUAGE } from "./notes/english-additional-language";
import { ARABIC_SECOND_LANGUAGE } from "./notes/arabic-second-language";
import { LATIN } from "./notes/latin";
import { WORLD_LITERATURE } from "./notes/world-literature";
import { CHINESE_SECOND_LANGUAGE } from "./notes/chinese-second-language";
import { FIRST_LANGUAGE_CHINESE } from "./notes/first-language-chinese";
import { MANDARIN_CHINESE } from "./notes/mandarin-chinese";
import { BAHASA_INDONESIA } from "./notes/bahasa-indonesia";
import { ARABIC_0544 } from "./notes/arabic-0544";
import { ARABIC_7180 } from "./notes/arabic-7180";
import { FIRST_LANGUAGE_ARABIC } from "./notes/first-language-arabic";
import { AMERICAN_HISTORY } from "./notes/american-history";
import { URDU } from "./notes/urdu";
import { TURKISH } from "./notes/turkish";
import {
  MATHEMATICS_US,
  MATHEMATICS_US_CORE,
  MATHEMATICS_US_EXTENDED,
} from "./notes/mathematics-us";
import type { SubjectNotes } from "./notes/types";
export * from "./notes/definitions-store";

export {
  BIOLOGY,
  BIOLOGY_CORE,
  CHEMISTRY,
  CHEMISTRY_CORE,
  CHEMISTRY_EXTENDED,
  PHYSICS,
  PHYSICS_CORE,
  PHYSICS_EXTENDED,
  ENVIRONMENTAL_MANAGEMENT,
  MATHEMATICS,
  MATHEMATICS_CORE,
  MATHEMATICS_EXTENDED,
  ADDITIONAL_MATHEMATICS,
  FIRST_LANGUAGE_ENGLISH,
  ENGLISH_SECOND_LANGUAGE,
  LITERATURE_IN_ENGLISH,
  ACCOUNTING,
  AGRICULTURE,
  ART_DESIGN,
  BUSINESS_STUDIES,
  ECONOMICS,
  HISTORY,
  GEOGRAPHY,
  SOCIOLOGY,
  RELIGIOUS_STUDIES,
  COMPUTER_SCIENCE,
  ICT,
  ART_AND_DESIGN,
  MUSIC,
  DESIGN_AND_TECHNOLOGY,
  FOOD_AND_NUTRITION,
  PHYSICAL_EDUCATION,
  TRAVEL_AND_TOURISM,
  PSYCHOLOGY,
  MARINE_SCIENCE,
  GLOBAL_PERSPECTIVES,
  MEDIA_STUDIES,
  DRAMA,
  FRENCH,
  SPANISH,
  PORTUGUESE,
  DEVELOPMENT_STUDIES,
  ENTERPRISE,
  CO_ORDINATED_SCIENCES,
  CO_ORDINATED_SCIENCES_CORE,
  CO_ORDINATED_SCIENCES_EXTENDED,
  COMBINED_SCIENCE,
  COMBINED_SCIENCE_CORE,
  COMBINED_SCIENCE_EXTENDED,
  PHYSICAL_SCIENCE,
  PHYSICAL_SCIENCE_CORE,
  PHYSICAL_SCIENCE_EXTENDED,
  INTERNATIONAL_MATHEMATICS,
  INTERNATIONAL_MATHEMATICS_CORE,
  INTERNATIONAL_MATHEMATICS_EXTENDED,
  SANSKRIT,
  FIRST_LANGUAGE_MALAY,
  MALAY,
  PAKISTAN_STUDIES,
  ASTRONOMY,
  GERMAN,
  JAPANESE,
  ITALIAN,
  ISIZULU,
  HINDI,
  ENGLISH_SECOND_LANGUAGE_9_1,
  ENGLISH_ADDITIONAL_LANGUAGE,
  ARABIC_SECOND_LANGUAGE,
  LATIN,
  WORLD_LITERATURE,
  BUSINESS,
  COMMERCE,
  CORE_ENGLISH,
  CHINESE_SECOND_LANGUAGE,
  FIRST_LANGUAGE_CHINESE,
  MANDARIN_CHINESE,
  BAHASA_INDONESIA,
  ARABIC_0544,
  ARABIC_7180,
  FIRST_LANGUAGE_ARABIC,
  AMERICAN_HISTORY,
  MATHEMATICS_US,
  MATHEMATICS_US_CORE,
  MATHEMATICS_US_EXTENDED,
  URDU,
  TURKISH,
};

// Explicit (9–1) and syllabus-code variants so learners can distinguish normal A*–G vs (9–1)
const withVariant = (base: SubjectNotes, id: string, name: string, code: string): SubjectNotes => ({
  ...base,
  id,
  name,
  code,
});

export const ACCOUNTING_9_1 = withVariant(ACCOUNTING, "accounting-9-1", "Accounting (9–1)", "0985");
export const ART_AND_DESIGN_9_1 = withVariant(ART_AND_DESIGN, "art-and-design-9-1", "Art & Design (9–1)", "0989");
export const BIOLOGY_9_1 = withVariant(BIOLOGY, "biology-9-1", "Biology (9–1)", "0970");
export const BIOLOGY_9_1_CORE = withVariant(BIOLOGY_CORE, "biology-9-1", "Biology (9–1)", "0970");
export const BUSINESS_STUDIES_9_1 = withVariant(BUSINESS_STUDIES, "business-studies-9-1", "Business Studies (9–1)", "0986");
export const CHEMISTRY_9_1 = withVariant(CHEMISTRY, "chemistry-9-1", "Chemistry (9–1)", "0971");
export const CHEMISTRY_9_1_CORE = withVariant(CHEMISTRY_CORE, "chemistry-9-1", "Chemistry (9–1)", "0971");
export const CHEMISTRY_9_1_EXTENDED = withVariant(CHEMISTRY_EXTENDED, "chemistry-9-1", "Chemistry (9–1)", "0971");
export const COMPUTER_SCIENCE_9_1 = withVariant(COMPUTER_SCIENCE, "computer-science-9-1", "Computer Science (9–1)", "0984");
export const DESIGN_AND_TECHNOLOGY_9_1 = withVariant(DESIGN_AND_TECHNOLOGY, "design-technology-9-1", "Design & Technology (9–1)", "0979");
export const DRAMA_0411 = withVariant(DRAMA, "drama-0411", "Drama", "0411");
export const ECONOMICS_9_1 = withVariant(ECONOMICS, "economics-9-1", "Economics (9–1)", "0987");
export const FIRST_LANGUAGE_ENGLISH_9_1 = withVariant(FIRST_LANGUAGE_ENGLISH, "first-language-english-9-1", "First Language English (9–1)", "0990");
export const FIRST_LANGUAGE_ENGLISH_US = withVariant(FIRST_LANGUAGE_ENGLISH, "first-language-english-us", "First Language English (US)", "0524");
export const ENGLISH_SECOND_LANGUAGE_0991 = withVariant(ENGLISH_SECOND_LANGUAGE, "english-second-language-0991", "English as a Second Language (Count-in Speaking) (9–1)", "0991");
export const ENGLISH_ADDITIONAL_LANGUAGE_0472 = withVariant(ENGLISH_ADDITIONAL_LANGUAGE, "english-additional-language-0472", "English (as an Additional Language)", "0472");
export const GEOGRAPHY_9_1 = withVariant(GEOGRAPHY, "geography-9-1", "Geography (9–1)", "0976");
export const HISTORY_9_1 = withVariant(HISTORY, "history-9-1", "History (9–1)", "0977");
export const ICT_9_1 = withVariant(ICT, "ict-9-1", "ICT (9–1)", "0983");
export const MATHEMATICS_9_1 = withVariant(MATHEMATICS, "mathematics-9-1", "Mathematics (9–1)", "0980");
export const MATHEMATICS_9_1_CORE = withVariant(MATHEMATICS_CORE, "mathematics-9-1", "Mathematics (9–1)", "0980");
export const MATHEMATICS_9_1_EXTENDED = withVariant(MATHEMATICS_EXTENDED, "mathematics-9-1", "Mathematics (9–1)", "0980");
export const MUSIC_9_1 = withVariant(MUSIC, "music-9-1", "Music (9–1)", "0978");
export const PHYSICAL_EDUCATION_9_1 = withVariant(PHYSICAL_EDUCATION, "physical-education-9-1", "Physical Education (9–1)", "0995");
export const PHYSICS_9_1 = withVariant(PHYSICS, "physics-9-1", "Physics (9–1)", "0972");
export const PHYSICS_9_1_CORE = withVariant(PHYSICS_CORE, "physics-9-1", "Physics (9–1)", "0972");
export const PHYSICS_9_1_EXTENDED = withVariant(PHYSICS_EXTENDED, "physics-9-1", "Physics (9–1)", "0972");
export const CO_ORDINATED_SCIENCES_0654 = withVariant(CO_ORDINATED_SCIENCES_EXTENDED, "co-ordinated-sciences-0654", "Co-ordinated Sciences (Double Award)", "0654");
export const CO_ORDINATED_SCIENCES_0654_CORE = withVariant(CO_ORDINATED_SCIENCES_CORE, "co-ordinated-sciences-0654", "Co-ordinated Sciences (Double Award)", "0654");

const RAW_NOTES: SubjectNotes[] = [
  BIOLOGY,
  CHEMISTRY,
  MATHEMATICS,
  ADDITIONAL_MATHEMATICS,
  PHYSICS,
  ECONOMICS,
  HISTORY,
  ICT,
  GEOGRAPHY,
  FOOD_AND_NUTRITION,
  FRENCH,
  ENVIRONMENTAL_MANAGEMENT,
  COMPUTER_SCIENCE,
  COMMERCE,
  PORTUGUESE,
  BUSINESS,
  BUSINESS_STUDIES,
  AGRICULTURE,
  CORE_ENGLISH,
  JAPANESE,
  ITALIAN,
  GERMAN,
  ISIZULU,
  HINDI,
  ENTERPRISE,
  ENGLISH_SECOND_LANGUAGE_9_1,
  ENGLISH_ADDITIONAL_LANGUAGE,
  LITERATURE_IN_ENGLISH,
  DRAMA,
  DESIGN_AND_TECHNOLOGY,
  CHINESE_SECOND_LANGUAGE,
  FIRST_LANGUAGE_CHINESE,
  MANDARIN_CHINESE,
  BAHASA_INDONESIA,
  ARABIC_0544,
  ARABIC_7180,
  FIRST_LANGUAGE_ARABIC,
  LATIN,
  SANSKRIT,
  FIRST_LANGUAGE_MALAY,
  MALAY,
  PAKISTAN_STUDIES,
  MARINE_SCIENCE,
  MUSIC,
  PHYSICAL_EDUCATION,
  PSYCHOLOGY,
  RELIGIOUS_STUDIES,
  INTERNATIONAL_MATHEMATICS,
  PHYSICAL_SCIENCE,
  COMBINED_SCIENCE,
  CO_ORDINATED_SCIENCES,
  ACCOUNTING,
  ACCOUNTING_9_1,
  ART_AND_DESIGN,
  ART_AND_DESIGN_9_1,
  BIOLOGY_9_1,
  BUSINESS_STUDIES_9_1,
  CHEMISTRY_9_1,
  COMPUTER_SCIENCE_9_1,
  DESIGN_AND_TECHNOLOGY_9_1,
  DRAMA_0411,
  ECONOMICS_9_1,
  FIRST_LANGUAGE_ENGLISH,
  FIRST_LANGUAGE_ENGLISH_9_1,
  FIRST_LANGUAGE_ENGLISH_US,
  ENGLISH_SECOND_LANGUAGE,
  ENGLISH_SECOND_LANGUAGE_0991,
  ENGLISH_ADDITIONAL_LANGUAGE_0472,
  GEOGRAPHY_9_1,
  HISTORY_9_1,
  AMERICAN_HISTORY,
  ICT_9_1,
  MATHEMATICS_9_1,
  MATHEMATICS_US,
  MUSIC_9_1,
  PHYSICAL_EDUCATION_9_1,
  PHYSICS_9_1,
  CO_ORDINATED_SCIENCES_0654,
  WORLD_LITERATURE,
  GLOBAL_PERSPECTIVES,
  TRAVEL_AND_TOURISM,
  SPANISH,
  DEVELOPMENT_STUDIES,
  URDU,
  TURKISH,
];

// All subjects with written syllabus chapters are published and accessible.
export const SYLLABUS_NOTES: SubjectNotes[] = RAW_NOTES.filter(
  (s) => s.chapters && s.chapters.length > 0,
);

/** Core vs Extended level support for subjects with multi-tier curricula. */
export function getSyllabusSubject(subjectId?: string, level?: string): SubjectNotes | null {
  if (subjectId === "biology" && level === "core") return BIOLOGY_CORE;
  if (subjectId === "biology-9-1" && level === "core") return BIOLOGY_9_1_CORE;
  if (subjectId === "biology-9-1") return BIOLOGY_9_1;
  if (subjectId === "chemistry" && level === "core") return CHEMISTRY_CORE;
  if (subjectId === "chemistry" && level === "extended") return CHEMISTRY_EXTENDED;
  if (subjectId === "chemistry-9-1" && level === "core") return CHEMISTRY_9_1_CORE;
  if (subjectId === "chemistry-9-1") return CHEMISTRY_9_1_EXTENDED;
  if (subjectId === "mathematics" && level === "core") return MATHEMATICS_CORE;
  if (subjectId === "mathematics" && level === "extended") return MATHEMATICS_EXTENDED;
  if (subjectId === "mathematics-9-1" && level === "core") return MATHEMATICS_9_1_CORE;
  if (subjectId === "mathematics-9-1") return MATHEMATICS_9_1_EXTENDED;
  if (subjectId === "mathematics-us" && level === "core") return MATHEMATICS_US_CORE;
  if (subjectId === "mathematics-us") return MATHEMATICS_US_EXTENDED;
  if (subjectId === "physics" && level === "core") return PHYSICS_CORE;
  if (subjectId === "physics" && level === "extended") return PHYSICS_EXTENDED;
  if (subjectId === "physics-9-1" && level === "core") return PHYSICS_9_1_CORE;
  if (subjectId === "physics-9-1") return PHYSICS_9_1_EXTENDED;
  if (subjectId === "co-ordinated-sciences-0654" && level === "core") return CO_ORDINATED_SCIENCES_0654_CORE;
  if (subjectId === "co-ordinated-sciences-0654") return CO_ORDINATED_SCIENCES_0654;
  if (subjectId === "core-english") return CORE_ENGLISH;
  if (subjectId === "english-second-language" && level === "core") return CORE_ENGLISH;
  if (subjectId === "additional-mathematics") return ADDITIONAL_MATHEMATICS;
  if (subjectId === "economics") return ECONOMICS;
  if (subjectId === "history") return HISTORY;
  if (subjectId === "ict") return ICT;
  if (subjectId === "geography") return GEOGRAPHY;
  if (subjectId === "food-and-nutrition") return FOOD_AND_NUTRITION;
  if (subjectId === "french") return FRENCH;
  if (subjectId === "environmental-management") return ENVIRONMENTAL_MANAGEMENT;
  if (subjectId === "computer-science") return COMPUTER_SCIENCE;
  if (subjectId === "commerce") return COMMERCE;
  if (subjectId === "portuguese") return PORTUGUESE;
  if (subjectId === "business") return BUSINESS;
  if (subjectId === "business-studies") return BUSINESS_STUDIES;
  if (subjectId === "agriculture") return AGRICULTURE;
  if (subjectId === "japanese") return JAPANESE;
  if (subjectId === "italian") return ITALIAN;
  if (subjectId === "german") return GERMAN;
  if (subjectId === "isizulu") return ISIZULU;
  if (subjectId === "hindi") return HINDI;
  if (subjectId === "enterprise") return ENTERPRISE;
  if (subjectId === "english-second-language-9-1") return ENGLISH_SECOND_LANGUAGE_9_1;
  if (subjectId === "english-additional-language") return ENGLISH_ADDITIONAL_LANGUAGE;
  if (subjectId === "literature-in-english") return LITERATURE_IN_ENGLISH;
  if (subjectId === "drama") return DRAMA;
  if (subjectId === "design-technology" || subjectId === "design-and-technology") return DESIGN_AND_TECHNOLOGY;
  if (subjectId === "chinese-second-language") return CHINESE_SECOND_LANGUAGE;
  if (subjectId === "first-language-chinese") return FIRST_LANGUAGE_CHINESE;
  if (subjectId === "chinese" || subjectId === "mandarin-chinese") return MANDARIN_CHINESE;
  if (subjectId === "bahasa-indonesia") return BAHASA_INDONESIA;
  if (subjectId === "arabic-0544" || (subjectId === "arabic" && level === "0544")) return ARABIC_0544;
  if (subjectId === "arabic-7180" || (subjectId === "arabic" && level === "7180")) return ARABIC_7180;
  if (subjectId === "first-language-arabic") return FIRST_LANGUAGE_ARABIC;
  if (subjectId === "international-mathematics" && level === "core") return INTERNATIONAL_MATHEMATICS_CORE;
  if (subjectId === "international-mathematics") return INTERNATIONAL_MATHEMATICS_EXTENDED;
  if (subjectId === "physical-science" && level === "core") return PHYSICAL_SCIENCE_CORE;
  if (subjectId === "physical-science") return PHYSICAL_SCIENCE_EXTENDED;
  if (subjectId === "combined-science" && level === "core") return COMBINED_SCIENCE_CORE;
  if (subjectId === "combined-science") return COMBINED_SCIENCE_EXTENDED;
  if (subjectId === "co-ordinated-sciences" && level === "core") return CO_ORDINATED_SCIENCES_CORE;
  if (subjectId === "co-ordinated-sciences") return CO_ORDINATED_SCIENCES_EXTENDED;
  if (subjectId === "latin") return LATIN;
  if (subjectId === "sanskrit") return SANSKRIT;
  if (subjectId === "first-language-malay") return FIRST_LANGUAGE_MALAY;
  if (subjectId === "malay") return MALAY;
  if (subjectId === "pakistan-studies") return PAKISTAN_STUDIES;
  if (subjectId === "marine-science") return MARINE_SCIENCE;
  if (subjectId === "music") return MUSIC;
  if (subjectId === "physical-education") return PHYSICAL_EDUCATION;
  if (subjectId === "psychology") return PSYCHOLOGY;
  if (subjectId === "religious-studies") return RELIGIOUS_STUDIES;
  return SYLLABUS_NOTES.find((subject) => subject.id === subjectId) ?? null;
}
