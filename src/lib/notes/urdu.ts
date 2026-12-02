import type { SubjectNotes, Chapter } from "./types";

/**
 * Cambridge IGCSE Urdu as a Second Language (0539) Syllabus Notes
 * Strictly text-only with zero figures.
 */
const CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: 'Reading Comprehension & Short-Answer Retrieval (Paper 1)',
    section: 'Paper 1 — Reading',
    topic: 'Skimming, Scanning, Multiple-Choice & Exact Answer Precision',
    intro: 'Paper 1 Reading tests comprehension of authentic Urdu articles, notices, and interviews. Precision and conciseness without copying irrelevant text secure full marks.',
    subheadings: [{'title': '1.1–1.2 Skimming, Scanning & Avoiding Distractors', 'body': 'Distinguishing main ideas from distractors in Urdu prose using question keywords (*کون، کب، کہاں، کیوں، کیسے*).', 'groups': [{'subTitle': 'Key Syllabus Points', 'bullets': ['**Skimming & Scanning**: Read headings and first sentences for gist; match question keywords to synonyms in the passage.', '**Mark-Matched Answers**: Give 1 crisp point for 1 mark, 2 distinct points for 2 marks—never copy a whole paragraph.']}], 'examinerTips': ['Answer in clear, standard Urdu (*معیاری اردو*) matching the tense implied by the question.'], 'commonMistakes': ['Copying extra sentences that contradict the required point.'], 'recap': ["Explain how to distinguish 'False' from 'Not Mentioned' in Urdu reading tasks. [2]"]}],
  },  {
    number: 2,
    title: 'Note-Making & Summary Writing (Paper 1)',
    section: 'Paper 1 — Reading & Summary',
    topic: 'Structured Heading Notes & Own-Words Summary Synthesis',
    intro: 'Note-making and summary tasks require extracting target points under specific headings and synthesizing them concisely in your own words within strict word limits.',
    subheadings: [{'title': '2.1–2.2 Note-Making & 100-Word Summary', 'body': 'Filtering examples and quotes to retain core points under each heading.', 'groups': [{'subTitle': 'Key Syllabus Points', 'bullets': ['**Note-Making**: Put one distinct point per bullet line; do not repeat the same idea under two headings.', '**Summary Writing**: Paraphrase extracted points using Urdu synonyms and connectives (*اس کے علاوہ، مزید برآں، تاہم*) within ~100–120 words.']}], 'examinerTips': ['Check every bullet point fits its exact heading before writing.'], 'commonMistakes': ['Adding personal opinions or outside facts into a reading summary.'], 'recap': ['State three rules for writing a concise Urdu summary. [3]']}],
  },  {
    number: 3,
    title: 'Informal Letters & Emails (Paper 1 Writing)',
    section: 'Paper 1 — Writing',
    topic: 'Friendly Register, Salutations, Idioms & Bullet Coverage',
    intro: 'Informal writing tasks test warm conversational Urdu addressed to a friend or relative, developing every prompt bullet naturally.',
    subheadings: [{'title': '3.1 Informal Letter/Email Structure', 'body': 'Using natural greetings (*پیارے دوست / السلام علیکم*), conversational transitions, and warm closings (*تمہارا مخلص دوست*).', 'groups': [{'subTitle': 'Key Syllabus Points', 'bullets': ['**Structure**: Greeting & inquiry (*امید ہے تم خیریت سے ہوگے*) -> 1 paragraph per bullet point -> warm closing.', '**Register**: Natural, lively Urdu with relevant idioms (*محاورے*) without formal bureaucratic stiffness.']}], 'examinerTips': ['Tick off all three prompt bullets so Content marks are never capped.'], 'commonMistakes': ['Using stiff official salutations (*جناب عالی*) in a letter to a close friend.'], 'recap': ['Write an opening and closing suitable for an informal letter in Urdu. [2]']}],
  },  {
    number: 4,
    title: 'Formal Letters, Reports, Articles & Essays (Paper 1 Writing)',
    section: 'Paper 1 — Writing',
    topic: 'Formal Register, Balanced Arguments & Persuasive Connectives',
    intro: 'Extended writing (150–200 words) requires formal Urdu register, paragraph organization, and balanced evaluation of social, educational, or environmental topics.',
    subheadings: [{'title': '4.1 Discursive Essays, Reports & Formal Letters', 'body': 'Organizing introduction, arguments for/against, and conclusion with formal connectives.', 'groups': [{'subTitle': 'Key Syllabus Points', 'bullets': ['**Formal Salutation & Closing**: *محترم مدیر صاحب / جناب پرنسپل صاحب* and *آپ کا مخلص / نیاز مند*.', '**Balanced Paragraphing**: *ایک طرف... دوسری طرف...* (On one hand... on the other hand), *نتیجتاً* (consequently), *خلاصۂ کلام* (in conclusion).']}], 'examinerTips': ['Include at least one balanced counter-argument before your final verdict in discursive essays.'], 'commonMistakes': ['Mixing English loanwords unnecessarily where clear Urdu terms exist.'], 'recap': ['List four formal Urdu discourse markers for argumentative essays. [2]']}],
  },  {
    number: 5,
    title: 'Listening Comprehension Mastery (Paper 2)',
    section: 'Paper 2 — Listening',
    topic: 'Prediction, Self-Corrections, Numbers/Dates & Speaker Attitude',
    intro: 'Paper 2 Listening tests comprehension of announcements, dialogues, and interviews in spoken Urdu.',
    subheadings: [{'title': '5.1 Gap-Fills, Multiple-Choice & Attitude Tracking', 'body': 'Using pre-listening pauses to predict noun/number/time gaps and spot speaker reversals (*لیکن اب، دراصل*).', 'groups': [{'subTitle': 'Key Syllabus Points', 'bullets': ['**Predict Before Audio**: Identify whether a blank needs a day, price, place, or reason.', '**Distractor Reversals**: Listen past the first option for *مگر، دراصل، پہلے تو... اب*.']}], 'examinerTips': ['Use the second play to verify spelling and singular/plural agreement.'], 'commonMistakes': ['Writing the first time/number mentioned before the speaker corrects it.'], 'recap': ["Explain how to avoid 'first-mention traps' in Urdu listening. [2]"]}],
  },  {
    number: 6,
    title: 'Urdu Grammar, Orthography & Exam Polish',
    section: 'Grammar & Exam Mastery',
    topic: 'Gender Agreement (تذکیر و تانیث), Postpositions (نے/کو/سے) & Tense Control',
    intro: 'Accurate gender agreement, ergative *نے* construction, and clean Urdu orthography distinguish top-grade scripts.',
    subheadings: [{'title': '6.1 Core Grammar Rules & Proofreading', 'body': 'Mastering *نے* verb agreement with object gender/number and avoiding common spelling slips.', 'groups': [{'subTitle': 'Key Syllabus Points', 'bullets': ['**Ergative *نے* Rule**: With transitive past verbs + *نے*, the verb agrees with the **object** if no *کو* follows (*علی نے کتاب پڑھی* feminine; *علی نے خط لکھا* masculine).', '**Common Pairs**: *کا/کی/کے* possessive agreement; *تاکہ* (so that + subjunctive); *کیونکہ* (because).']}], 'examinerTips': ['Reserve 5 minutes at the end of Paper 1 to check *کا/کی/کے* and past-tense *نے* verb agreements.'], 'commonMistakes': ['Making the verb agree with a feminine subject when *نے* is present (*عائشہ نے کھانا کھایا*, NOT *کھائی*).'], 'recap': ["Correct the sentence: 'فاطمہ نے سیب کھائی' and explain the rule. [2]"]}],
  }
];

export const URDU: SubjectNotes = {
  id: "urdu",
  name: "Urdu as a Second Language (0539)",
  code: "0539",
  color: "bg-teal-500",
  chapters: CHAPTERS,
};
