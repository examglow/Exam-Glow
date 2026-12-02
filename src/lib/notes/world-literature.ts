import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE World Literature (0408) 2028–2030 Syllabus Notes
 * Covers Component 1 Coursework (Drama / Critical & Empathic), Paper 2 Poetry
 * (15 set poems + Unseen Poem), Paper 3 Prose (Set Prose in translation/global),
 * Comparative & Cross-Cultural Analysis, and Exam Essay Mastery.
 * Strictly text-only with zero figures.
 */
export const WORLD_LITERATURE: SubjectNotes = {
  id: "world-literature",
  name: "World Literature (0408)",
  code: "0408",
  color: "bg-purple-500",
  chapters: [
    {
      number: 1,
      title: "Approaching Global Literature & Literature in Translation",
      section: "Foundations of World Literature",
      topic: "Cultural Context, Translation Nuances, Voice, Register & Universal Themes",
      intro:
        "Cambridge IGCSE World Literature (0408) invites candidates to explore poetry, prose, and drama from diverse continents and languages. Reading texts in translation requires sensitivity to cultural idioms, historical contexts, and how translated diction preserves tone and imagery.",
      subheadings: [
        {
          title: "Reading Across Cultures and Translations",
          body: "Recognizing both culturally specific details and universal human dilemmas deepens literary interpretation.",
          groups: [
            {
              subTitle: "Cross-Cultural & Translation Lens",
              bullets: [
                "**Cultural Context without Stereotyping**: Situate characters within local traditions, colonial/post-colonial histories, or social hierarchies while avoiding reductive generalizations.",
                "**Translated Imagery & Tone**: Analyze how the translator's word choices, syntax, and rhythm convey irony, grief, formality, or intimacy.",
              ],
            },
          ],
          examinerTips: [
            "Do not treat translated texts as 'inferior' to originals—analyze the English text on the page with full attention to diction, metaphor, and tone.",
            "Acknowledge cultural traditions (e.g., family duty, oral storytelling, ecological reverence) only where directly evidenced in the text.",
          ],
          commonMistakes: [
            "Writing a history or anthropology essay instead of analyzing literary craft.",
            "Assuming every character shares modern Western values.",
          ],
          recap: [
            "Close reading of translated diction combined with grounded cultural awareness opens global literature.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Paper 2: Set Poetry Analysis (Songs of Ourselves Vol. 3)",
      section: "Paper 2 — Poetry",
      topic: "15 Prescribed Global Poems, Nature, Identity, Voice, Form & Imagery",
      intro:
        "Paper 2 Section A assesses 15 prescribed poems from *Songs of Ourselves, Volume 3* (spanning Rilke, James Wright, Hone Tuwhare, Toru Dutt, Dorothy Parker, Pascale Petit, Siriman Cissoko, and others), exploring ecology, memory, identity, and human-animal encounters.",
      subheadings: [
        {
          title: "Close Reading of Imagery, Voice & Poetic Form",
          body: "Connecting stanza structure, enjambment, sensory metaphor, and speaker voice directly to thematic meaning.",
          groups: [
            {
              subTitle: "Key Analytical Dimensions",
              bullets: [
                "**Human–Nature Encounters**: E.g., Rilke's *The Panther* (caged isolation, hypnotic pacing); Wright's *A Blessing* (transcendent stillness); Tuwhare's *Toroa: Albatross* (graceful flight); Petit's *#ExtinctionRebellion* (ecological urgency).",
                "**Memory, Heritage & Irony**: E.g., Toru Dutt's *Our Casuarina Tree* (nostalgia, childhood loss); Dorothy Parker's *Fair Weather* (witty ironic subversion); Cissoko's *O Earth* (earthly reverence).",
                "**Craft Devices**: Enjambment vs caesura, free verse vs tight rhyme/meter, personification, auditory imagery, shifts in tone (*volta*).",
              ],
            },
          ],
          examinerTips: [
            "Track **shifts in tone** (e.g., from calm observation to sudden grief or epiphany) across stanzas—examiners reward structural awareness.",
            "Always embed short 1–4 word quotes directly inside your analytical sentences.",
          ],
          commonMistakes: [
            "Listing poetic devices ('the poet uses enjambment and alliteration') without explaining *what effect* they create at that exact moment.",
            "Paraphrasing a poem line-by-line instead of structuring paragraphs around themes and craft.",
          ],
          recap: [
            "Tracing tone shifts, embedded quotations, and structural craft unlocks top marks on Set Poetry.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Paper 2: Unseen Poetry Mastery",
      section: "Paper 2 — Unseen Poetry",
      topic: "First-Read Orientation, Annotating Unseen Verse, Structure & Personal Response",
      intro:
        "Paper 2 Section B presents an unseen poem accompanied by focused analytical prompts. A repeatable 5-minute reading protocol helps candidates uncover literal meaning, speaker emotion, imagery, and structural shifts under exam pressure.",
      subheadings: [
        {
          title: "Five-Step Unseen Poem Protocol",
          body: "Systematic annotation prevents misreading and produces confident, evidence-led essays.",
          groups: [
            {
              subTitle: "Step-by-Step Unseen Method",
              bullets: [
                "**1. Title & Literal Situation**: Who is speaking, to whom, and what literal event or scene is unfolding?",
                "**2. Mood & Tone Shift**: Identify the opening emotion and locate any turning point (*but, yet, suddenly*).",
                "**3. Form & Sound**: Note stanza regularity, rhyme, repetition, line lengths, and punctuation pauses.",
                "**4. Key Images & Verbs**: Select 4–6 richest metaphors, similes, or evocative verbs to unpack deeply.",
                "**5. Ending Resonance**: Explain what the final lines leave the reader feeling or questioning.",
              ],
            },
          ],
          examinerTips: [
            "Read the unseen poem **three times** before writing a single word of your essay.",
            "Never panic over one unfamiliar word—use surrounding imagery and tone to infer its emotional force.",
          ],
          commonMistakes: [
            "Ignoring the poem's ending lines, where the central realization or irony often sits.",
            "Claiming a poem 'has no structure' simply because it is written in free verse.",
          ],
          recap: [
            "Three-pass reading, tracking tone shifts, and deep analysis of 4–6 rich images conquer Unseen Poetry.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Paper 3: Prose Set Texts (Narrative, Character & Setting)",
      section: "Paper 3 — Prose",
      topic: "Narrative Perspective, Characterization, Setting, Symbolism & Passage-Based Questions",
      intro:
        "Paper 3 assesses global novels or short-story collections through both passage-based close reading and whole-text thematic essays. Candidates analyze point of view, dialogue, setting, symbolism, and moral conflict.",
      subheadings: [
        {
          title: "Passage-Based vs Whole-Text Prose Essays",
          body: "Adapting essay technique between micro-level extract analysis and macro-level character/theme synthesis.",
          groups: [
            {
              subTitle: "Prose Analysis Tools",
              bullets: [
                "**Narrative Voice**: First-person unreliable/intimate narrator vs third-person omniscient or limited perspective; free indirect discourse.",
                "**Setting & Symbolism**: Physical landscapes and domestic spaces reflecting social class, political oppression, or inner turmoil.",
                "**Passage Questions**: Anchor 80% of analysis inside the printed extract (sentence rhythm, dialogue subtext, diction) while briefly linking to wider plot context.",
                "**Whole-Text Questions**: Track a character or theme across beginning, middle, and ending with memorized key phrases.",
              ],
            },
          ],
          examinerTips: [
            "In passage-based questions, work through the extract **selectively by dramatic moment**, not mechanically line-by-line.",
            "Analyze **dialogue subtext**—what characters avoid saying is often as revealing as what they speak aloud.",
          ],
          commonMistakes: [
            "Retelling the whole novel's plot in a passage-based question.",
            "Treating fictional characters as real people ('she should have left him') rather than deliberate artistic constructs.",
          ],
          recap: [
            "Narrative perspective, symbolic setting, and extract-focused close reading define Paper 3 Prose.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Component 1 Coursework: Drama (Critical & Empathic)",
      section: "Component 1 — Coursework",
      topic: "Stagecraft, Dramatic Irony, Tension, Critical Essays & Empathic Monologues",
      intro:
        "Component 1 Coursework (25%) assesses engagement with at least one drama text through a critical essay or an empathic response written in the voice of a character at a pivotal dramatic moment.",
      subheadings: [
        {
          title: "Analysing Stagecraft & Writing Empathic Responses",
          body: "Drama is written for live performance: stage directions, silences, entrances/exits, and dramatic irony carry meaning.",
          groups: [
            {
              subTitle: "Drama & Empathic Craft",
              bullets: [
                "**Critical Drama Essay**: Analyze **stage directions, lighting, props, blocking, pace, silence, and dramatic irony** alongside dialogue.",
                "**Empathic Response**: Adopt a character's authentic voice, diction, social register, and unspoken anxieties at a specific chosen moment—staying strictly faithful to events and characterization.",
              ],
            },
          ],
          examinerTips: [
            "In critical drama essays, visualize the **audience's experience** in the theatre ('the audience watches nervously as...').",
            "In empathic writing, capture the character's distinct **idiolect** (sentence length, vocabulary, emotional restraint or outburst) rather than sounding like a modern essayist.",
          ],
          commonMistakes: [
            "Treating a play like a novel and ignoring stage directions or audience tension.",
            "Inventing contradictory plot events in an empathic response.",
          ],
          recap: [
            "Performance awareness in critical essays and authentic voice in empathic pieces earn top Coursework marks.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Exam Technique & Essay Craft (Papers 2 & 3)",
      section: "Assessment & Exam Mastery",
      topic: "PEEL Paragraphing, Embedded Quotes, Time Management & Personal Response",
      intro:
        "Papers 2 and 3 reward clear, persuasive critical essays driven by an informed personal response. Structured PEEL paragraphs, concise quote embedding, and disciplined timing ensure every question receives complete development.",
      subheadings: [
        {
          title: "Crafting Grade A* Literature Essays",
          body: "Turning textual observations into sustained, nuanced literary arguments.",
          groups: [
            {
              subTitle: "Essay Architecture",
              bullets: [
                "**Sharp Thesis Introduction**: Address the exact question keywords immediately in 2–3 sentences without plot summary.",
                "**PEEL + Micro-Analysis**: Point (argument) -> Embedded Quote -> Exploration of word-level imagery/sound/structure -> Link to theme and audience impact.",
                "**Informed Personal Response**: Use tentative analytical phrasing (*arguably, suggests, subverts, evokes*) to show independent critical thinking.",
              ],
            },
          ],
          examinerTips: [
            "Always leave 4–5 minutes to check spelling of author names, character names, and text titles (underline or italicize titles cleanly).",
            "Aim for 3–4 deeply explored analytical points per essay rather than 8 rushed shallow points.",
          ],
          commonMistakes: [
            "Dropping block quotations of 4+ lines without unpacking individual words inside them.",
            "Running out of time on the second essay of a paper.",
          ],
          recap: [
            "Focused thesis statements, word-level micro-analysis, and disciplined pacing secure A* in World Literature 0408.",
          ],
        },
      ],
    },
  ],
};
