import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE English as a Second Language (0510, 0511 & 0991 9–1) Syllabus Notes
 * Covers Reading (Skimming, Scanning, Multiple-Matching, Note-Making),
 * Directed & Extended Writing (Informal Email, Article, Report, Review, Essay),
 * Listening & Speaking Endorsement/Count-in Mastery. Strictly text-only with zero figures.
 */
export const ENGLISH_SECOND_LANGUAGE: SubjectNotes = {
  id: "english-second-language",
  name: "English as a Second Language (0510 / 0511)",
  code: "0510",
  color: "bg-lavender",
  chapters: [
    {
      number: 1,
      title: "Paper 1 Reading: Skimming, Scanning & Multiple-Matching",
      section: "Reading Comprehension",
      topic: "Short-Answer Precision, Synonym Tracking & Multiple-Matching",
      intro:
        "ESL Reading exercises test rapid information retrieval, synonym recognition, and attitude tracking across factual articles, blogs, and multi-speaker profiles.",
      subheadings: [
        {
          title: "Precision Retrieval & Distractor Avoidance",
          body: "Locating exact answers quickly while avoiding word-matching traps.",
          groups: [
            {
              subTitle: "Reading Strategies",
              bullets: [
                "**Short-Answer Questions**: Check mark allocation (1 mark = 1 crisp detail); keep answers brief and exact without copying extra contradictory text.",
                "**Multiple-Matching**: Expect **synonyms and paraphrases** rather than identical words between statements and profiles (e.g., 'exhausting' = 'drained all my energy').",
              ],
            },
          ],
          examinerTips: [
            "Watch for qualifying words like *only, mostly, used to, except*—they often turn a near-match into a distractor.",
            "Include exact units or currency symbols when questions ask for numbers, prices, or times.",
          ],
          commonMistakes: [
            "Choosing a speaker in multiple-matching just because one identical noun appeared in both.",
            "Writing vague general answers when two specific details are required.",
          ],
          recap: [
            "Synonym tracking and concise, exact retrieval maximize early Reading marks.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Paper 1 Reading: Note-Making & Summary Skills",
      section: "Reading — Note-Making",
      topic: "Structured Heading Notes & Concise Summarizing",
      intro:
        "Note-making tasks require extracting concise bullet points under given syllabus headings without full sentences, testing disciplined categorization.",
      subheadings: [
        {
          title: "Categorizing Points Under Given Headings",
          body: "Putting each distinct point under the right heading without repeating ideas.",
          groups: [
            {
              subTitle: "Note-Making Rules",
              bullets: [
                "**One Point per Bullet Line**: Do not combine two separate mark-scheme points on one line, and do not repeat the same point across two headings.",
                "**Short Note Form**: Brief phrases are ideal; keep meaning unambiguous.",
              ],
            },
          ],
          examinerTips: [
            "Count the total marks for each heading and ensure you provide that exact number of distinct points.",
            "Check that every note strictly fits its heading (e.g., *Advantages* vs *Preparation needed*).",
          ],
          commonMistakes: [
            "Copying whole 25-word sentences into a small note box.",
            "Placing a 'disadvantage' under a 'reasons for popularity' heading.",
          ],
          recap: [
            "Crisp, non-overlapping bullet notes matched to exact heading counts earn full Note-Making marks.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Paper 1 Writing: Informal Emails & Letters",
      section: "Writing — Informal Register",
      topic: "Friendly Tone, Idiomatic Opening/Closing, Bullet Coverage & Conversational Flow",
      intro:
        "Exercise 5 asks candidates to write an informal email to a friend or relative (120–160 words). Warm conversational tone, contractions, and full development of all three prompt bullets earn top Content and Language marks.",
      subheadings: [
        {
          title: "Informal Email Structure & Tone",
          body: "Balancing natural friendliness with accurate grammar and full prompt coverage.",
          groups: [
            {
              subTitle: "Informal Email Essentials",
              bullets: [
                "**Warm Opening & Closing**: *Hi Maya, Great to hear from you! / Write back soon, Best wishes,* (avoid stiff formal phrases like *Dear Sir* or *I am writing to inform you*).",
                "**Natural Informal Language**: Contractions (*I'm, can't, you'll*), phrasal verbs (*catch up, sort out*), and friendly rhetorical questions.",
                "**Three Bullet Points**: Dedicate one clear paragraph per prompt bullet with specific, engaging details.",
              ],
            },
          ],
          examinerTips: [
            "Keep word count cleanly inside **120–160 words**—overlong emails invite grammar slips and waste time for Exercise 6.",
            "Address the recipient's situation personally in your opening and closing sentences.",
          ],
          commonMistakes: [
            "Using overly formal essay linkers (*Furthermore, Moreover, In conclusion*) in an email to a best friend.",
            "Using text-speak abbreviations (*u, thx, lol*)—keep it natural yet standard English.",
          ],
          recap: [
            "Warm conversational tone, natural contractions, and even three-bullet coverage secure top Exercise 5 scores.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Paper 1 Writing: Articles, Reports, Reviews & Essays",
      section: "Writing — Formal & Semi-Formal Register",
      topic: "Audience Adaptation, Subheadings, Persuasive Linking & Balanced Arguments",
      intro:
        "Exercise 6 requires an extended piece (120–160 words)—typically a school/magazine article, formal report, review, or discursive essay—showing controlled register, complex clauses, and persuasive organization.",
      subheadings: [
        {
          title: "Tailoring Format and Register to Task Type",
          body: "Each formal text type has distinct layout and stylistic expectations.",
          groups: [
            {
              subTitle: "Exercise 6 Text Types",
              bullets: [
                "**Article**: Catchy title, engaging hook (question or scenario), lively semi-formal tone, balanced opinion, memorable closing thought.",
                "**Report**: Clear factual title + **subheadings** (*Introduction, Findings, Recommendations*), formal impersonal tone (*It was noted that...*), actionable suggestions.",
                "**Review**: Engaging title, brief overview without spoilers, balanced strengths/weaknesses, clear recommendation for target audience.",
              ],
            },
          ],
          examinerTips: [
            "In a **report**, always use clear **subheadings** and conclude with concrete recommendations.",
            "In an **article** or **essay**, showcase complex grammar (conditionals, relative clauses, passive voice, cohesive linkers) naturally.",
          ],
          commonMistakes: [
            "Writing a report as an informal chatty story without subheadings.",
            "Copying prompt sentences word-for-word in your introduction.",
          ],
          recap: [
            "Matched layout, appropriate register, and varied sentence structures earn Band 1 in Exercise 6.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Listening Paper Mastery (0510 / 0511 / 0991)",
      section: "Listening",
      topic: "Prediction, Distractor Spotting, Spelling Accuracy & Speaker Attitude",
      intro:
        "Listening tests comprehension of announcements, dialogues, monologues, and interviews. Speakers frequently self-correct or express qualified opinions, making distractor awareness essential.",
      subheadings: [
        {
          title: "Prediction & Self-Correction Traps",
          body: "Using pre-audio pauses to anticipate word types and spot 'but/actually' reversals.",
          groups: [
            {
              subTitle: "Listening Techniques",
              bullets: [
                "**Predict Word Class**: Before audio starts, note whether a gap needs a number, day, noun, or verb.",
                "**Self-Correction Signals**: Listen past the first mentioned time/price for *'Actually, wait—we moved it to...'* or *'I thought X, though Y...'*.",
                "**Spelling & Plural Accuracy**: Check singular vs plural (*-s*) and basic spelling in gap-fills.",
              ],
            },
          ],
          examinerTips: [
            "Use the **second play** to verify your answers and catch subtle attitude words (*relieved, sceptical, thrilled*), never zone out after Play 1.",
            "Check grammar fit in gap-fills—if 'a' precedes the blank, the answer must be singular.",
          ],
          commonMistakes: [
            "Writing down the first number heard before the speaker corrects themselves.",
            "Exceeding the maximum word limit per gap (e.g., 'NO MORE THAN TWO WORDS').",
          ],
          recap: [
            "Gap prediction, tracking self-corrections, and using Play 2 for verification maximize Listening scores.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Speaking Assessment & Grammar Polish (0510 / 0511 / 0991)",
      section: "Speaking & Accuracy",
      topic: "Topic Card Discussion, Fluency, Tense Control & 0510 vs 0511/0991 Differences",
      intro:
        "Speaking carries separate endorsement in 0510 or counts directly toward the overall grade in 0511 and 0991 (9–1). Extended, natural responses across past, present, and future tenses demonstrate fluency and range.",
      subheadings: [
        {
          title: "Speaking Part Conversation & Core Grammar Polish",
          body: "Extending answers with reasons, examples, and varied tenses without memorized scripts.",
          groups: [
            {
              subTitle: "Speaking & Grammar Precision",
              bullets: [
                "**Extend Every Answer**: Aim for 3–4 natural sentences per prompt (Direct answer + Reason + Example/Contrast).",
                "**Grammar Checklist**: Subject–verb agreement, irregular past verbs, prepositions (*in/on/at*), articles (*a/an/the*), countable vs uncountable nouns (*much/many, advice/information*).",
              ],
            },
          ],
          examinerTips: [
            "Never recite a stiff memorized speech—listen closely to the examiner's follow-up questions and respond conversationally.",
            "Use natural linking expressions (*To be honest, On the other hand, Looking ahead*) to gain thinking time smoothly.",
          ],
          commonMistakes: [
            "Giving one-word or 'Yes, because it is good' answers.",
            "Pluralizing uncountable nouns (*informations, advices, homeworks*).",
          ],
          recap: [
            "Natural multi-sentence elaboration and clean tense/article control complete ESL mastery.",
          ],
        },
      ],
    },
  ],
};
