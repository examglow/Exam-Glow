import type { SubjectNotes, Chapter } from "./types";

/**
 * Cambridge IGCSE First Language Turkish (0513) Syllabus Notes
 * Strictly text-only with zero figures.
 */
const CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: 'Reading Comprehension & Inference (Paper 1)',
    section: 'Paper 1 — Reading',
    topic: 'Literal Retrieval, Inference, Vocabulary in Context & Synonym Matching',
    intro: 'First Language Turkish (0513) Paper 1 tests deep reading comprehension across literary and non-fiction Turkish passages.',
    subheadings: [{'title': '1.1–1.2 Explicit, Implicit & Stylistic Analysis', 'body': 'Unpacking implicit writer attitude, figurative imagery, and exact own-words answers.', 'groups': [{'subTitle': 'Key Syllabus Points', 'bullets': ['**Own-Words Comprehension**: Paraphrase Turkish ideas accurately without lifting full clauses.', "**Writer's Effect (*Anlatım Biçimleri & Söz Sanatları*)**: Analyze *benzetme* (simile), *kişileştirme* (personification), *abartma* (hyperbole), and *mecaz* (metaphor) with exact reader impact."]}], 'examinerTips': ["Always explain *how* a metaphor or adjective shapes the reader's emotion—never just name the device."], 'commonMistakes': ['Quoting long sentences instead of 1–3 word phrases.'], 'recap': ['Explain the difference between *gerçek anlam* and *mecaz anlam* with an example. [2]']}],
  },  {
    number: 2,
    title: 'Summary Writing & Synthesis (Paper 1)',
    section: 'Paper 1 — Summary',
    topic: 'Extracting Main Ideas, Filtering Examples & Concise Turkish Prose',
    intro: 'Summary writing requires extracting ~10–15 key points from a stimulus text and rewriting them concisely in fluent, objective Turkish.',
    subheadings: [{'title': '2.1 Filtering & Paraphrasing Points', 'body': 'Removing examples, statistics, and repetition while preserving factual accuracy.', 'groups': [{'subTitle': 'Key Syllabus Points', 'bullets': ['**Focus Discipline**: Extract ONLY points answering the exact prompt focus.', '**Cohesion**: Connect paraphrased points smoothly using *ayrıca, bunun yanı sıra, öte yandan, sonuç olarak* within the word limit.']}], 'examinerTips': ['Write in continuous prose paragraphs, never bullet lists.'], 'commonMistakes': ['Including personal opinions or copying source sentences word-for-word.'], 'recap': ['State three features of a high-scoring Turkish summary. [3]']}],
  },  {
    number: 3,
    title: 'Directed & Discursive Writing (Paper 2)',
    section: 'Paper 2 — Directed & Discursive',
    topic: 'Formal Letters, Articles, Speeches & Argumentative Essays',
    intro: 'Paper 2 tests persuasive, discursive, and transactional writing in standard Turkish (*Ölçünlü Türkçe*).',
    subheadings: [{'title': '3.1–3.2 Genre Conventions & Balanced Argumentation', 'body': 'Adapting register for audience while building logical thesis–evidence–counterargument paragraphs.', 'groups': [{'subTitle': 'Key Syllabus Points', 'bullets': ['**Formats**: Formal letter (*Sayın Yetkili / Saygılarımla*), opinion article (*makale/köşe yazısı*), speech (*konuşma*).', '**Discursive Structure**: Hook & thesis -> supporting arguments with examples -> fair counter-argument & refutation -> synthetic conclusion.']}], 'examinerTips': ['Use varied connectors (*her ne kadar... olsa da*, *bu bağlamda*, *aksi takdirde*) to show syntactic range.'], 'commonMistakes': ['Using colloquial slang or SMS abbreviations in formal articles.'], 'recap': ['Write a topic sentence and counter-argument transition for an essay on technology. [3]']}],
  },  {
    number: 4,
    title: 'Descriptive & Narrative Writing (Paper 2)',
    section: 'Paper 2 — Composition',
    topic: 'Sensory Worldbuilding (*Betimleme*) & Narrative Arc (*Öyküleme*)',
    intro: 'Creative composition contrasts static sensory description (*betimleyici anlatım*) with focused plot-driven storytelling (*öyküleyici anlatım*).',
    subheadings: [{'title': '4.1 Betimleme vs Öyküleme', 'body': 'Controlling sensory detail, atmosphere, character voice, and realistic endings.', 'groups': [{'subTitle': 'Key Syllabus Points', 'bullets': ['**Betimleme (Descriptive)**: Freeze time; engage five senses; zoom from wide panorama to close-up detail.', '**Öyküleme (Narrative)**: Focused conflict, 1–2 characters, *serim–düğüm–çözüm* arc, meaningful dialogue, realistic ending.']}], 'examinerTips': ["Show emotion through physical cues rather than telling ('kalbi hızla çarpıyordu' instead of 'çok korktu')."], 'commonMistakes': ["Ending a story with 'meğer hepsi rüyaymış' (it was all a dream)."], 'recap': ['Distinguish between *betimleme* and *öyküleme* in Turkish composition. [2]']}],
  },  {
    number: 5,
    title: 'Turkish Morphology, Vowel Harmony & Syntax',
    section: 'Language & Grammar',
    topic: 'Büyük/Küçük Ünlü Uyumu, Ünsüz Yumuşaması & Ekler',
    intro: 'Mastering Turkish agglutinative suffixes, vowel harmony, consonant softening, and relative participles ensures spotless accuracy.',
    subheadings: [{'title': '5.1 Phonology & Agglutination Rules', 'body': 'Applying *Büyük Ünlü Uyumu* (front/back harmony) and *Ünsüz Yumuşaması* (*p/ç/t/k -> b/c/d/ğ*).', 'groups': [{'subTitle': 'Key Syllabus Points', 'bullets': ['**Vowel Harmony**: Back vowels (*a, ı, o, u*) take back suffixes (*-lar, -da*); front vowels (*e, i, ö, ü*) take front suffixes (*-ler, -de*).', '**Consonant Mutation**: *kitap + ı -> kitabı*, *ağaç + a -> ağaca*; **Fıstıkçı Şahap** devoicing (*kitap + da -> kitapta*).']}], 'examinerTips': ['Check *de/da* conjunction (written separately, never *te/ta*) vs *-de/-da/-te/-ta* locative suffix (attached).'], 'commonMistakes': ['Writing *herkez* (wrong: **herkes**), *yalnış* (wrong: **yanlış**), or *birşey* (wrong: **bir şey**).'], 'recap': ['Explain the rule distinguishing the conjunction *ki* from the suffix *-ki*. [2]']}],
  },  {
    number: 6,
    title: 'Orthography (*Yazım Kuralları*) & Exam Mastery',
    section: 'Accuracy & Exam Strategy',
    topic: 'Spelling Rules, Punctuation & Time Management Across Papers 1–2',
    intro: 'Eliminating common *yazım yanlışı* errors and pacing Paper 1 and Paper 2 secures Grade A*.',
    subheadings: [{'title': '6.1 Yazım Kuralları, Noktalama & Pacing', 'body': 'Checking *mi/mı/mu/mü* question particle spacing, *de/ki* separation, and comma/semicolon use.', 'groups': [{'subTitle': 'Key Syllabus Points', 'bullets': ['**Key Spelling Rules**: Question particle *mı/mi* is ALWAYS written separately (*Geldin mi?*); *şey* is ALWAYS separate (*her şey, bir şey*).', '**Exam Pacing**: Plan every essay for 5–8 minutes; reserve 5 minutes at the end to proofread *de/da*, *ki*, and punctuation.']}], 'examinerTips': ['Verify every occurrence of *bir şey / her şey* and *de/da* during final proofreading.'], 'commonMistakes': ['Joining *birçok / birkaç* separately (they are written together) or *her şey* together (written separately).'], 'recap': ['Identify and correct three common *yazım yanlışı* errors in exam essays. [3]']}],
  }
];

export const TURKISH: SubjectNotes = {
  id: "turkish",
  name: "First Language Turkish (0513)",
  code: "0513",
  color: "bg-red-600",
  chapters: CHAPTERS,
};
