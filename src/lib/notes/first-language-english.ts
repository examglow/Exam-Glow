import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE First Language English (0500), (9–1) (0990) & (US) (0524) Syllabus Notes
 * Covers Paper 1 Reading (Comprehension, Summary, Writer's Effect, Directed Writing)
 * and Paper 2 Directed Writing & Composition (Discursive/Argumentative, Descriptive, Narrative)
 * plus Punctuation, Register & Exam Strategy. Strictly text-only with zero figures.
 */
export const FIRST_LANGUAGE_ENGLISH: SubjectNotes = {
  id: "first-language-english",
  name: "First Language English (0500)",
  code: "0500",
  color: "bg-mint",
  chapters: [
    {
      number: 1,
      title: "Paper 1: Comprehension, Implicit Meaning & Summary",
      section: "Paper 1 — Reading",
      topic: "Explicit/Implicit Retrieval, Own Words & Concise Summary Writing",
      intro:
        "Paper 1 Question 1 tests literal retrieval, inference of implicit attitude, and concise summary synthesis (120 words max). Precision, conciseness, and paraphrasing into your own words determine Reading and Writing marks.",
      subheadings: [
        {
          title: "Explicit/Implicit Comprehension & Summary Technique",
          body: "Extracting exact points and synthesizing them concisely without lifting verbatim sentences.",
          groups: [
            {
              subTitle: "Comprehension & Summary Skills",
              bullets: [
                "**Explicit vs Implicit**: Explicit = stated directly; Implicit = inferred from tone, irony, or connotation; 'using your own words' forbids copying key content phrases.",
                "**Summary (Q1f — 120 words)**: Focus strictly on the exact prompt focus (e.g., *benefits* or *challenges* only); aim for ~10–12 distinct content points; synthesize with concise connectives without intro/conclusion padding.",
              ],
            },
          ],
          examinerTips: [
            "Never exceed the **120-word** summary limit—examiners stop reading beyond the limit and you lose later content points.",
            "Skip opening filler like 'In this passage the writer explains...' and jump straight into your first point.",
          ],
          commonMistakes: [
            "Copying full clauses verbatim when asked to 'explain in your own words'.",
            "Including examples, anecdotes, or personal opinions inside a summary.",
          ],
          recap: [
            "Strict focus filtering, own-words paraphrasing, and 120-word conciseness secure full Paper 1 Q1 marks.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Paper 1: Writer's Effect (Language Analysis)",
      section: "Paper 1 — Reading",
      topic: "Diction, Figurative Imagery, Connotation & Structural Contrast",
      intro:
        "Paper 1 Question 2(d) awards 15 marks for analyzing how a writer uses language in two specific paragraphs to create mood, atmosphere, or persuasion. Word-level precision is essential.",
      subheadings: [
        {
          title: "Unpacking Imagery, Connotations & Effects",
          body: "Moving beyond vague praise ('creates a vivid picture') to exact semantic and sensory effects.",
          groups: [
            {
              subTitle: "Three-Step Writer's Effect Method",
              bullets: [
                "**Select 3 Rich Choices per Paragraph**: Choose dynamic verbs, sensory adjectives, metaphors, or personification rather than plain nouns.",
                "**Meaning -> Connotation -> Effect**: State literal meaning in context -> unpack associations/connotations -> explain the exact emotional or visual effect on the reader.",
                "**Overview Sentence**: Open each paragraph analysis with a crisp summary of its overarching mood or contrast.",
              ],
            },
          ],
          examinerTips: [
            "Analyze **individual words** inside short 1–3 word quotes rather than quoting whole sentences.",
            "Always link imagery to the **specific atmosphere** (e.g., claustrophobia, menacing tension, fragile wonder).",
          ],
          commonMistakes: [
            "Writing 'this makes the reader want to read on' (generic cliché earning zero marks).",
            "Selecting only 1–2 quotes per paragraph instead of 3+ rich choices.",
          ],
          recap: [
            "An atmospheric overview plus 3 word-level Quote–Meaning–Effect analyses per paragraph earn Band 5.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Paper 1 & 2: Extended Response & Directed Writing",
      section: "Reading & Writing Synthesis",
      topic: "VARP (Voice, Audience, Register, Purpose), Letters, Reports, Speeches & Articles",
      intro:
        "Paper 1 Question 3 and Paper 2 Section A require transforming source-text facts and implied attitudes into a new genre (letter, report, journal, speech, interview, or newspaper article) with authentic voice and evaluative depth.",
      subheadings: [
        {
          title: "Mastering Genre Conventions & Evaluative Development",
          body: "Balancing faithful grounding in source ideas with persuasive, original voice.",
          groups: [
            {
              subTitle: "VARP & Text Types",
              bullets: [
                "**VARP Check**: **V**oice (persona), **A**udience (tone/formality), **R**egister (formal report vs engaging speech), **P**urpose (persuade, inform, reflect).",
                "**Bullet-Point Coverage**: Address all three prompt bullets evenly—especially the third bullet requiring **inference and development** from textual clues.",
                "**Paper 2 Directed Writing**: Evaluate, challenge, or endorse arguments from two stimulus texts rather than merely summarizing them.",
              ],
            },
          ],
          examinerTips: [
            "Tick off all three prompt bullets in your plan—missing the third bullet caps Reading marks below half.",
            "Use subtle rhetorical features (rhetorical questions, direct address in speeches; formal headings in reports) to signal genre mastery.",
          ],
          commonMistakes: [
            "Inventing wild extra plot details that contradict the source passage.",
            "Copying the source text's exact phrasing instead of adopting the new persona's voice.",
          ],
          recap: [
            "Equal three-bullet coverage, authentic VARP register, and evaluative development drive Directed Writing success.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Paper 2 Composition: Descriptive Writing",
      section: "Paper 2 — Composition",
      topic: "Sensory Worldbuilding, Zoom Structure, Pathetic Fallacy & Precise Diction",
      intro:
        "Descriptive composition invites candidates to create an immersive atmosphere without plot-driven action. Controlled pacing, multi-sensory detail, and varied syntax turn still scenes into evocative prose.",
      subheadings: [
        {
          title: "Crafting Atmospheric Descriptive Prose",
          body: "Controlling camera movement, colour/light palettes, and soundscapes.",
          groups: [
            {
              subTitle: "Descriptive Craft",
              bullets: [
                "**Panoramic-to-Micro Zoom**: Move smoothly from wide sky/horizon -> mid-ground movement -> intimate close-up detail -> reflective closing shift.",
                "**Five Senses & Pathetic Fallacy**: Weave auditory, olfactory, and tactile details alongside visual light/shadow.",
                "**Show, Don't Tell**: Replace 'it was busy' with overlapping vendor calls, steam, and jostling elbows.",
              ],
            },
          ],
          examinerTips: [
            "Do NOT let a descriptive prompt turn into an action story with car chases or sudden rescues.",
            "Vary sentence openers and lengths—follow a richly layered complex sentence with a sharp three-word fragment for impact.",
          ],
          commonMistakes: [
            "Overstuffing every noun with two or three clunky adjectives ('purple-thesaurus syndrome').",
            "Writing a static shopping list of objects without mood progression.",
          ],
          recap: [
            "Controlled spatial zooming, sensory balance, and purposeful syntax create Grade A* descriptive writing.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Paper 2 Composition: Narrative Writing",
      section: "Paper 2 — Composition",
      topic: "Focused Plot Arc, Characterization, Dialogue & Controlling Pacing",
      intro:
        "Narrative composition rewards believable human conflict over melodramatic action. Focusing on one turning point, two well-drawn characters, and controlled pacing produces memorable, realistic stories.",
      subheadings: [
        {
          title: "Plot Focus, Character Depth & Narrative Pacing",
          body: "Starting *in media res* and building genuine tension toward a resonant resolution.",
          groups: [
            {
              subTitle: "Narrative Architecture",
              bullets: [
                "**Small-Scale, High-Stakes Plot**: Focus on 1–2 characters over a short timeframe (hours/one day) rather than an epic multi-year saga.",
                "**Dialogue with Purpose**: Use sparse, natural dialogue to reveal subtext and friction; start a new line for each speaker.",
                "**Resonant Ending**: Resolve internal conflict subtly—never end with 'and then I woke up' or sudden cliché deaths.",
              ],
            },
          ],
          examinerTips: [
            "Hook the reader in line 1 with immediate tension, sensory setting, or an intriguing character contradiction.",
            "Keep tense consistent (usually past tense) unless executing a deliberate flashback.",
          ],
          commonMistakes: [
            "Cramming five characters and three disasters into 400 words.",
            "Forgetting paragraph breaks when switching speakers in dialogue.",
          ],
          recap: [
            "Focused human conflict, purposeful dialogue, and authentic endings distinguish top-band narratives.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Technical Accuracy, Punctuation & Exam Strategy (0500 / 0990 / 0524)",
      section: "Accuracy & Exam Mastery",
      topic: "Comma Splices, Semicolons, Paragraphing, Time Management & Proofreading",
      intro:
        "Technical Accuracy accounts for a major share of Writing marks across Paper 1 and Paper 2. Eliminating comma splices, deploying colons/semicolons accurately, and reserving 5 minutes to proofread protect top grades across 0500, 0990 (9–1), and 0524 (US).",
      subheadings: [
        {
          title: "Punctuation Mastery & Exam Timing",
          body: "High-band writing combines ambitious punctuation with clean sentence boundaries.",
          groups: [
            {
              subTitle: "Accuracy & Pacing",
              bullets: [
                "**Eliminate Comma Splices**: Never join two independent clauses with just a comma ('The sky darkened, rain fell' -> use a full stop, semicolon, or conjunction ', and').",
                "**Ambitious Punctuation**: Semicolons (link closely related clauses), colons (introduce explanation/drama), em-dashes (parenthetical emphasis).",
                "**Timing & Proofreading**: Plan every extended piece for 5 minutes; proofread last 5 minutes specifically for homophones (*their/there/they're*), apostrophes, and tense consistency.",
              ],
            },
          ],
          examinerTips: [
            "Scan your final draft specifically for **comma splices**—fixing 3–4 splices can jump your Accuracy mark by an entire band.",
            "In US 0524 / 9–1 0990 / 0500, Cambridge accepts consistent British or American spelling—just never mix *colour* and *color* in the same script.",
          ],
          commonMistakes: [
            "Using *its* vs *it's* incorrectly (*it's* = it is/has; *its* = possessive).",
            "Writing without a 5-minute plan, leading to meandering endings.",
          ],
          recap: [
            "Clean sentence boundaries, varied punctuation, and dedicated proofreading protect Writing marks across all FLE syllabuses.",
          ],
        },
      ],
    },
  ],
};
