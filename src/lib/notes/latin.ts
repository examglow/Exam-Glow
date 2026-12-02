import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE Latin (0480) 2026–2028 Syllabus Notes
 * Covers Paper 1 Language (Morphology, Verbs, Complex Syntax) and Paper 2 Literature
 * (Virgil Aeneid Book 11 & Prose Prescribed Texts, Roman Context) + Exam Mastery.
 * Strictly text-only with zero figures.
 */
export const LATIN: SubjectNotes = {
  id: "latin",
  name: "Latin (0480)",
  code: "0480",
  color: "bg-stone-600",
  chapters: [
    {
      number: 1,
      title: "Nominal Morphology: The Five Declensions & Case Syntax",
      section: "Paper 1 — Language",
      topic: "Nouns, Adjectives, Pronouns, and Prepositional Case Usage",
      intro:
        "Latin is an inflected language where noun, adjective, and pronoun endings—not word order—determine grammatical function. Mastery of all five declensions, case syntax (Nominative, Vocative, Accusative, Genitive, Dative, Ablative), and adjectival agreement is essential for accurate unseen translation in Paper 1.",
      subheadings: [
        {
          title: "The Five Noun Declensions and Case Functions",
          body: "Identifying stem, gender, and case endings unlocks the subject, direct object, indirect object, possession, and adverbial relationships in every Latin clause.",
          groups: [
            {
              subTitle: "Primary Case Functions",
              bullets: [
                "**Nominative & Vocative**: Subject of a finite verb or complement after *sum* (Nominative); direct address (Vocative, matching Nominative except *-us* -> *-e* and *-ius* -> *-i*).",
                "**Accusative**: Direct object of transitive verbs, object of motion prepositions (*ad*, *in*, *per*, *trans*, *prope*), and duration of time or extent of space without a preposition (*tres dies*, *quinque milia passuum*).",
                "**Genitive**: Possession (*gladius militis*), partitive genitive (*pars urbis*, *satis cibi*), and objective/subjective description (*amor patriae*).",
                "**Dative**: Indirect object ('to/for'), verbs taking the dative (*pareo*, *credo*, *faveo*, *impero*, *persuadeo*, *noceo*), and dative of possession with *sum*.",
                "**Ablative**: Agent (*a/ab* + ablative for people), instrument/means (bare ablative for things, e.g., *gladio*), manner (*cum* + ablative), separation, and time when / within which.",
              ],
            },
            {
              subTitle: "Declensions 1–5 Key Endings",
              bullets: [
                "**1st & 2nd Declensions**: Predominantly feminine (*puella, -ae*) and masculine/neuter (*servus, -i*; *bellum, -i*); neuter nominative and accusative always match and end in *-a* in the plural.",
                "**3rd Declension (Consonant & I-Stems)**: Diverse nominative singulars (*rex, regis*; *corpus, corporis*; *civis, civis*); genitive singular *-is* reveals the true stem; neuter plurals end in *-a* or *-ia*.",
                "**4th & 5th Declensions**: 4th declension characterized by *-us/-ūs* (*manus*, *exercitus*; neuter *genu*); 5th declension feminine (except *dies*) characterized by *-es/-ei* (*res, rei*; *spes, spei*).",
              ],
            },
          ],
          examinerTips: [
            "Always locate the main verb first, determine its person and number, and then search for a matching Nominative subject before translating.",
            "Distinguish carefully between ablative of agent (*a/ab* + person) and ablative of instrument (bare ablative + thing, e.g., *sagitta vulneratus est* = wounded by an arrow).",
          ],
          commonMistakes: [
            "Translating a neuter plural ending in *-a* (such as *templa* or *verba*) as a 1st declension feminine singular.",
            "Confusing 3rd declension dative/ablative plural *-ibus* with 4th/5th declension or misreading *cum* + ablative as a conjunction ('when').",
          ],
          recap: [
            "Identifying noun stems via the genitive singular and parsing case functions systematically eliminates guesswork in unseen prose translation.",
          ],
        },
        {
          title: "Adjectives, Comparison, and Pronouns",
          body: "Latin adjectives must agree with their nouns in gender, number, and case—even when they belong to different declensions.",
          groups: [
            {
              subTitle: "Adjectival Agreement & Comparison",
              bullets: [
                "**Two Classes of Adjectives**: 1st/2nd declension (*bonus, -a, -um*) and 3rd declension (*fortis, forte*; *ingens, ingentis*); agreement is by gender/number/case, not identical spelling (e.g., *agricola bonus*).",
                "**Comparative & Superlative**: Comparative adds *-ior, -ius* (3rd declension, 'more/rather/too...'; uses *quam* or ablative of comparison); superlative adds *-issimus, -a, -um* (or *-errimus* / *-illimus*, 'very/most...').",
                "**Irregular Comparison**: *bonus / melior / optimus*; *malus / peior / pessimus*; *magnus / maior / maximus*; *parvus / minor / minimus*; *multus / plus / plurimus*.",
              ],
            },
            {
              subTitle: "Pronouns in Continuous Prose",
              bullets: [
                "**Demonstratives**: *hic, haec, hoc* ('this', near); *ille, illa, illud* ('that', far/famous); *is, ea, id* ('he/she/it', 'this/that'); *idem, eadem, idem* ('the same'); *ipse, ipsa, ipsum* ('self', emphatic).",
                "**Relative Pronoun (*qui, quae, quod*)**: Agrees with its antecedent in gender and number, but takes its case from its grammatical role inside its own relative clause.",
                "**Reflexive (*se*) vs *is, ea, id***: *se/suus* refers back to the subject of the clause (or main subject in indirect statement), whereas *eius/eorum* refers to someone else.",
              ],
            },
          ],
          examinerTips: [
            "When *qui, quae, quod* opens a sentence after a full stop (connecting relative), translate it as 'And he/she/they' or 'This man/woman/thing' for idiomatic English.",
            "Check whether *quam* + superlative appears (*quam celerrime* = as quickly as possible).",
          ],
          commonMistakes: [
            "Translating *ipse* ('himself/herself') as reflexive *se* ('acted upon himself').",
            "Taking the case of *qui, quae, quod* from the antecedent rather than its function inside the relative clause.",
          ],
          recap: [
            "Accurate tracking of adjectival agreement, irregular comparatives, and relative/reflexive pronouns keeps complex narrative subjects distinct.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "The Verbal System: Conjugations, Tenses, Voice & Participles",
      section: "Paper 1 — Language",
      topic: "Four Conjugations, Deponent Verbs, Subjunctive Mood, and Participles",
      intro:
        "Latin verbs encode person, number, tense, voice, and mood in a single word. Candidates must recognize all four conjugations plus mixed 3rd/4th verbs, deponent verbs, passive voice forms, irregular verbs (*sum, possum, eo, fero, volo, nolo*), and participles.",
      subheadings: [
        {
          title: "Indicative Tenses, Passive Voice, and Deponents",
          body: "Recognizing stem changes between present and perfect principal parts is the key to distinguishing imperfective and completed actions.",
          groups: [
            {
              subTitle: "Active & Passive Indicative System",
              bullets: [
                "**Present, Imperfect (*-ba-*), Future (*-bi-* in 1/2, *-a-/-e-* in 3/4)**: Describe ongoing, habitual, or prospective actions.",
                "**Perfect, Pluperfect (*-era-*), Future Perfect (*-eri-*)**: Formed from the 3rd principal part (active) or 4th principal part + *sum / eram / ero* (passive, agreeing in gender and number with the subject).",
                "**Passive Endings**: *-r, -ris, -tur, -mur, -mini, -ntur* in present/imperfect/future; watch for *portatus est* ('he was carried / has been carried').",
              ],
            },
            {
              subTitle: "Deponent, Semi-Deponent, and Irregular Verbs",
              bullets: [
                "**Deponent Verbs**: Passive in form, active in meaning (*conor, sequor, loquor, proficiscor, ingredior*); their past participle is active (*locutus* = having spoken).",
                "**Semi-Deponents**: Active in present system, passive form with active meaning in perfect system (*audeo, ausus sum*; *gaudeo, gavisus sum*; *soleo, solitus sum*).",
                "**Key Irregulars**: *sum / esse / fui*; *possum / posse / potui*; *eo / ire / ii*; *fero / ferre / tuli / latum*; *volo / velle / volui*; *nolo / nolle / nolui*.",
              ],
            },
          ],
          examinerTips: [
            "Memorize the 3rd and 4th principal parts of high-frequency verbs in the 0480 vocabulary list; e.g., *fero -> tuli -> latum* looks completely different from its present stem.",
            "Remember that a deponent perfect participle (*ingressus*, *profectus*) is active ('having entered', 'having set out'), NOT passive.",
          ],
          commonMistakes: [
            "Translating *profectus est* as 'he was set out' instead of active 'he set out'.",
            "Confusing 3rd/4th conjugation future *-et / -ent* (e.g., *veniet*) with 2nd conjugation present or subjunctive.",
          ],
          recap: [
            "Principal part mastery and recognition of passive/deponent morphology ensure accurate tense and voice rendering.",
          ],
        },
        {
          title: "Participles, Gerundives, and the Subjunctive Mood",
          body: "Non-finite verb forms and subjunctive constructions condense subordinate ideas elegantly in Latin prose.",
          groups: [
            {
              subTitle: "Participles & Ablative Absolute",
              bullets: [
                "**Present Active Participle (*-ns, -ntis*)**: 'carrying/while carrying' (3rd declension; simultaneous with main verb).",
                "**Perfect Passive Participle (*4th principal part*)**: 'having been carried' (1st/2nd declension; prior to main verb).",
                "**Future Active Participle (*-urus, -a, -um*)**: 'about to carry / intending to carry'.",
                "**Ablative Absolute**: A noun/pronoun + participle (or two nouns/adjective) in the ablative grammatically independent of the main clause (*urbe capta* = 'with the city having been captured' / 'after the city was captured').",
              ],
            },
            {
              subTitle: "Gerunds, Gerundives, and Subjunctive Forms",
              bullets: [
                "**Gerund vs Gerundive**: Gerund is a neuter verbal noun (*ars scribendi* = art of writing); Gerundive (*-ndus, -a, -um*) is a passive verbal adjective expressing necessity/obligation (*Carthago delenda est*; *ad* + accusative gerundive = purpose, 'to/in order to...').",
                "**Imperfect & Pluperfect Subjunctive**: Imperfect subjunctive = present infinitive + personal endings (*portarem, esses*); Pluperfect subjunctive = perfect infinitive + personal endings (*portavissem, fuissem*).",
              ],
            },
          ],
          examinerTips: [
            "Always translate an Ablative Absolute into natural English using 'when', 'after', 'since', or 'although'—never leave it as clunky 'with the X having been Y-ed' unless clear.",
            "Notice that the imperfect subjunctive is visibly recognizable because it preserves the entire *-re-* of the infinitive before personal endings.",
          ],
          commonMistakes: [
            "Translating *ad urbem capiendam* literally as 'to the city about to be captured' instead of 'in order to capture the city'.",
            "Using 'when' for a Present Participle without matching the tense of the main verb (if main verb is past, 'while he was...').",
          ],
          recap: [
            "Participles, Ablative Absolutes, and subjunctive forms pack temporal, causal, and purpose relationships into concise Latin phrases.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Complex Syntax & Subordinate Clause Constructions",
      section: "Paper 1 — Language",
      topic: "Indirect Statement, Cum Clauses, Purpose, Result, and Conditionals",
      intro:
        "Paper 1 prose passages regularly test nested subordinate clauses. Distinguishing *ut* + subjunctive (purpose, result, indirect command) from *ut* + indicative ('as/when'), identifying Accusative and Infinitive indirect statements, and parsing *cum* and conditional clauses are vital for top marks.",
      subheadings: [
        {
          title: "Indirect Statement, Purpose, Result, and Indirect Command",
          body: "Recognizing trigger verbs and signposts (*tam, adeo, ita* vs *ut/ne*) clarifies the exact logical relationship between main and subordinate clauses.",
          groups: [
            {
              subTitle: "Indirect Statement (Accusative + Infinitive)",
              bullets: [
                "**Structure**: Verb of speaking, thinking, knowing, or perceiving (*dico, puto, scio, audio, video*) + Accusative subject + Infinitive verb ('that [acc] [verb]').",
                "**Relative Tense Rule**: Present infinitive = same time as main verb; Perfect infinitive = prior time ('had...' if main verb is past); Future infinitive = subsequent time ('would...' if main verb is past).",
              ],
            },
            {
              subTitle: "Ut / Ne Clauses & Indirect Questions",
              bullets: [
                "**Purpose Clauses (*ut / ne* + subjunctive)**: 'in order to / so that... not'; also expressed by *qui* + subjunctive or *ad* + gerundive.",
                "**Result Clauses (*ut / ut non* + subjunctive)**: Signposted by *tam, ita, adeo, tantus, tot, talis* in the main clause ('so... that...').",
                "**Indirect Command (*ut / ne* + subjunctive)**: Triggered by verbs of ordering, asking, begging, or advising (*impero, rogo, oro, moneo, persuadeo*); note *iubeo* takes accusative + infinitive.",
                "**Indirect Question**: Question word (*cur, quid, ubi, quis, num*) + subjunctive after a verb of asking/knowing/wondering (*rogavit cur venisset* = he asked why he had come).",
              ],
            },
          ],
          examinerTips: [
            "Whenever you see *ut* + subjunctive, look backwards into the main clause for a 'so'-word (*tam, tantus, ita, adeo*): if present, it is a Result clause (*ut non*); if absent, check for a command verb or treat as Purpose (*ne*).",
            "In Indirect Statement, translate the infinitive relative to the tense of the introducing verb: *dixit se venisse* = 'he said that he had come'.",
          ],
          commonMistakes: [
            "Confusing *ut* + indicative ('as/when') with *ut* + subjunctive ('in order to / that').",
            "Translating a negative result clause (*ut... non*) as purpose, or forgetting that *se* in an indirect statement refers back to the speaker.",
          ],
          recap: [
            "Recognizing signposts (*tam/ita* for result, *ne* for purpose/command, Acc+Inf for indirect statement) prevents clause confusion.",
          ],
        },
        {
          title: "Cum Clauses, Fearing Clauses, and Conditionals",
          body: "Temporal, causal, concessive, and hypothetical constructions round out the syntactic repertoire of Paper 1.",
          groups: [
            {
              subTitle: "Cum Clauses & Verbs of Fearing",
              bullets: [
                "**Cum + Indicative**: Purely temporal ('when' at a specific time).",
                "**Cum + Imperfect/Pluperfect Subjunctive**: Circumstantial ('when'), causal ('since/because'), or concessive ('although' — often paired with *tamen* in main clause).",
                "**Verbs of Fearing (*timeo, vereor*)**: *ne* means 'that / lest' (*timeo ne veniat* = I fear that he may come); *ut* or *ne non* means 'that... not'.",
              ],
            },
            {
              subTitle: "Conditional Sentences (*si / nisi*)",
              bullets: [
                "**Open Conditions (Indicative)**: Factual or straightforward ('if X happens, Y happens/will happen').",
                "**Remote / Unfulfilled Conditions (Subjunctive)**: Imperfect subjunctive = present counterfactual ('if X were happening, Y would happen'); Pluperfect subjunctive = past counterfactual ('if X had happened, Y would have happened').",
              ],
            },
          ],
          examinerTips: [
            "Always look for *tamen* ('nevertheless') in the main clause—it instantly signals that a preceding *cum* clause should be translated 'although'.",
            "With *timeo/vereor*, remember the reversal rule: *ne* = 'that' (something unwanted happens), *ut* = 'that... not'.",
          ],
          commonMistakes: [
            "Translating *cum* + ablative noun (preposition 'with') as a *cum* conjunction clause ('when/since').",
            "Translating *timeo ne* as 'I fear not to' instead of 'I fear that...'.",
          ],
          recap: [
            "Distinguishing *cum* contexts, inverted fearing particles, and subjunctive conditionals unlocks nuanced prose meaning.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Prescribed Verse Literature: Virgil, Aeneid Book 11",
      section: "Paper 2 — Literature",
      topic: "Camilla's Aristeia, Poetic Style, Meter (Hexameter), and Themes",
      intro:
        "For 2026–2028, Paper 2 Verse Literature prescribes Virgil's *Aeneid* Book 11 (lines 532–596, 648–698, and 768–831), focusing on the Volscian warrior-maiden Camilla, her divine dedication to Diana, her fierce battle exploits, and her tragic death at the hands of Arruns.",
      subheadings: [
        {
          title: "Narrative Arc & Characterisation of Camilla",
          body: "Virgil presents Camilla as a complex heroic figure—both an untamed virgin huntress devoted to Diana and a ruthless battlefield warrior undone by fatal pride.",
          groups: [
            {
              subTitle: "Key Prescribed Episodes (2026–2028)",
              bullets: [
                "**Lines 532–596 (Diana's Lament & Camilla's Backstory)**: Diana tells Opis how King Metabus fled Privernum with infant Camilla, bound her to a spear, hurled her across the River Amasenus, and vowed her life to Diana.",
                "**Lines 648–698 (Camilla's Aristeia)**: Armed like an Amazon with bow and axe, Camilla slaughters Trojans (Euneus, Liris, Pagasus, Amastrus, Orsilochus) with ferocious speed and taunts.",
                "**Lines 768–831 (Chloreus & Camilla's Death)**: Dazzled by Trojan priest Chloreus's golden armor (*femineo praedae et spoliorum ardebat amore*), Camilla drops her guard; Arruns prays to Apollo, strikes her fatally, and flees while Camilla's spirit departs indignantly to the shades.",
              ],
            },
            {
              subTitle: "Thematic Contrasts in Book 11",
              bullets: [
                "**Heroism vs Transgression**: Camilla matches male epic heroes like Turnus and Aeneas in martial prowess, yet Virgil highlights the pathos of a young life cut short by war.",
                "**Divine Protection & Fate**: Even Diana cannot alter *fatum*; she can only avenge Camilla through Opis and grant her an honorable burial.",
              ],
            },
          ],
          examinerTips: [
            "In 8-mark literary evaluation questions, support every claim about Camilla's character (e.g., fierce warrior vs naive youth) with specific quoted Latin phrases and line references.",
            "Always explain *how* Virgil creates pathos at the moment of her death (e.g., the contrast between her swiftness and her fading color, *vitaque cum gemitu fugit indignata sub umbras*).",
          ],
          commonMistakes: [
            "Retelling the English plot summary without analyzing Virgil's exact Latin word choice, placement, and imagery.",
            "Treating Camilla as purely villainous rather than recognizing Virgil's tragic empathy for Italian defenders.",
          ],
          recap: [
            "Virgil's portrayal of Camilla blends Amazonian ferocity, divine devotion to Diana, and tragic vulnerability.",
          ],
        },
        {
          title: "Virgilian Poetic Devices & Dactylic Hexameter",
          body: "Scoring top marks on Paper 2 requires analyzing sound, word order, imagery, and meter as purposeful expressive tools.",
          groups: [
            {
              subTitle: "Sound, Imagery & Word Order",
              bullets: [
                "**Alliteration & Assonance**: Repeated consonants (*f, s, t* for speed or hissing arrows; *m, l* for mourning) reinforce physical action or emotion.",
                "**Enjambment & Caesura**: Running a verb or striking noun onto the next line highlights sudden violence or emotional shock.",
                "**Similes & Metaphor**: Comparing Camilla to Amazons or hawks hunting doves emphasizes both grace and predatory lethality.",
                "**Chiasmus & Framing**: Interlocking A-B-B-A or framing word orders visually mimic encirclement or physical entanglement on the page.",
              ],
            },
            {
              subTitle: "Dactylic Hexameter & Scansion Effects",
              bullets: [
                "**Dactyls (— u u) vs Spondees (— —)**: Runs of dactyls accelerate rhythm to imitate galloping horses or swift flight; heavy spondees slow the verse for solemnity, grief, or immense effort.",
                "**Elision**: Merging final vowels/*-m* before an initial vowel conveys breathless urgency, crowding, or sudden collision.",
              ],
            },
          ],
          examinerTips: [
            "Never just name-drop a device ('Virgil uses alliteration'); always state the exact Latin words, translate them, and explain *why* that sound or placement amplifies the scene's mood.",
            "Notice how the final line of Camilla's death (*vitaque cum gemitu fugit indignata sub umbras*) echoes Turnus's death at the end of Book 12, linking their tragic fates.",
          ],
          commonMistakes: [
            "Confusing grammatical inversion with chiasmus without showing the exact A-B-B-A pairing of nouns/adjectives or verbs.",
            "Ignoring the emotional meaning of metrical pace (dactyls = speed, spondees = weight/sorrow).",
          ],
          recap: [
            "Effective Paper 2 style analysis connects Latin diction, meter, and sound patterns directly to epic tone and character pathos.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Prescribed Prose Literature & Roman Context",
      section: "Paper 2 — Literature",
      topic: "Rhetorical Prose Analysis, Historical Context, and Cultural Values",
      intro:
        "Paper 2 Prose Literature pairs alongside Verse to test comprehension, translation, and stylistic criticism of authentic Roman prose authors (such as Tacitus, Cicero, Pliny, Caesar, or Apuleius, depending on the 2026–2028 prescription). Understanding Roman socio-political values (*virtus, pietas, dignitas, auctoritas*) illuminates authorial intent.",
      subheadings: [
        {
          title: "Analysing Roman Prose Style and Rhetoric",
          body: "Roman historians, orators, and letter-writers craft meaning through deliberate sentence structure, antithesis, and rhetorical patterning.",
          groups: [
            {
              subTitle: "Rhetorical Devices in Prose",
              bullets: [
                "**Tricolon & Asyndeton**: Groups of three phrases without conjunctions (*veni, vidi, vici*) build rapid urgency, climax, or overwhelming force.",
                "**Polysyndeton**: Repeating conjunctions (*et... et... et...*) emphasizes abundance, exhaustion, or relentless accumulation.",
                "**Antithesis & Juxtaposition**: Placing sharply contrasting words side by side highlights hypocrisy, moral conflict, or dramatic reversal.",
                "**Historic Present & Historic Infinitive**: Switching to present tense in past narrative pulls the reader directly into the immediacy of the crisis.",
              ],
            },
            {
              subTitle: "Authorial Bias and Audience",
              bullets: [
                "**Senatorial Perspective**: Roman elite authors often judge emperors, generals, and provinces through aristocratic ideals of liberty (*libertas*) and ancestral custom (*mos maiorum*).",
                "**Direct vs Indirect Speech in History**: Historians invent or adapt speeches to dramatize conflicting moral viewpoints and expose character motives.",
              ],
            },
          ],
          examinerTips: [
            "In 4-mark and 6-mark style questions, give two or three distinct points—each pairing a quoted Latin phrase with a clear explanation of its persuasive or dramatic effect.",
            "Watch for rhetorical questions and ironic understatement (*litotes*), especially in speeches or critiques of tyranny.",
          ],
          commonMistakes: [
            "Paraphrasing what the Latin says instead of explaining *how* the author's rhetoric manipulates the reader's sympathies.",
            "Forgetting to translate quoted Latin words into English in style answers.",
          ],
          recap: [
            "Dissecting tricolon, antithesis, tense shifts, and authorial perspective demonstrates sophisticated engagement with Roman prose.",
          ],
        },
        {
          title: "Roman Social, Political, and Religious Context",
          body: "Contextual accuracy prevents anachronisms when evaluating Roman literature in Paper 2.",
          groups: [
            {
              subTitle: "Core Roman Cultural Concepts",
              bullets: [
                "**Pietas & Virtus**: *Pietas* = dutiful devotion to gods, family, and state (Aeneas's defining trait); *virtus* = martial courage, manly excellence, and civic integrity.",
                "**Patronage (*Clientes & Patroni*)**: Reciprocal social hierarchy binding wealthy elite patrons and dependent clients in political and legal life.",
                "**Religion, Omens & Auspices**: Public rituals, animal sacrifice, augury, and divine intervention governed Roman warfare and politics.",
              ],
            },
            {
              subTitle: "Empire, Provincial Rule, and Daily Life",
              bullets: [
                "**Romanisation & Resistance**: Roads, baths, law, and citizenship drew elites into empire while provoking fierce rebellions (e.g., Boudica, Arminius, Calgacus).",
                "**Law & Oratory**: The Forum and law courts served as arenas where reputation (*fama*), family prestige (*nobilitas*), and rhetorical skill determined political survival.",
              ],
            },
          ],
          examinerTips: [
            "When answering 8-mark essay questions on Paper 2, weave Roman cultural expectations (like *pietas* or *mos maiorum*) into your judgment rather than judging characters purely by 21st-century standards.",
            "Keep a concise glossary of cultural terms (*imperium, senatus, libertas, fatum*) ready to deploy accurately.",
          ],
          commonMistakes: [
            "Applying modern ideas of romantic love or pacifism anachronistically to Roman epic or senatorial historiography.",
            "Confusing *pietas* (dutiful devotion) with modern English 'piety' (narrowly religious).",
          ],
          recap: [
            "Grounding textual analysis in Roman values like *pietas*, *virtus*, and patronage deepens literary evaluation.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Papers 1 & 2 Examination Strategy & Mark Scheme Mastery",
      section: "Assessment & Exam Technique",
      topic: "Unseen Translation Workflow, Comprehension, and 8-Mark Essays",
      intro:
        "Cambridge IGCSE Latin 0480 awards 50% to Paper 1 (Language: 1h 30m, 160 marks) and 50% to Paper 2 (Literature: 1h 30m, 80 marks). Methodical parsing, natural English idiom, and concise literary PEEL paragraphs secure A* performance.",
      subheadings: [
        {
          title: "Paper 1: Unseen Translation & Comprehension Strategy",
          body: "Section A (110 marks) tests translation of ~120 words of Latin prose; Section B (50 marks) tests comprehension, grammar, and derivation.",
          groups: [
            {
              subTitle: "Step-by-Step Section A Translation Method",
              bullets: [
                "**Read the English Intro & Whole Passage First**: Establish the characters, setting, and storyline before translating word by word.",
                "**Chunk by Clause**: Break long sentences at conjunctions (*et, sed, quod, cum, ut*) and relative pronouns (*qui, quae, quod*).",
                "**Check Tense, Voice, and Case Every Word**: Ensure singular vs plural, active vs passive, and tense differences (imperfect vs perfect vs pluperfect) are exact.",
                "**Polish into Idiomatic English**: Render Latin structures smoothly (e.g., convert Ablative Absolutes into 'when/after' clauses, never leave awkward word-for-word phrasing).",
              ],
            },
            {
              subTitle: "Section B Comprehension & Derivation",
              bullets: [
                "**Answer Precisely for Marks**: 2 marks = 2 distinct details; do not write vague summaries.",
                "**Grammar & Case Explanation**: When asked why a word is in a certain case, state both the case/syntax rule and the specific trigger word (e.g., 'Ablative of instrument / means, or governed by preposition *in* showing place where').",
                "**English Derivatives**: Link Latin roots accurately to English meanings (e.g., *navis* -> naval, *vox* -> vocal).",
              ],
            },
          ],
          examinerTips: [
            "Never leave a blank in Paper 1 translation—even if you forget one noun's meaning, translate the rest of the clause accurately using its case role ('the [thing]') to preserve surrounding marks.",
            "Check proper nouns at the bottom of the paper; Cambridge glosses non-standard proper names and unfamiliar vocabulary.",
          ],
          commonMistakes: [
            "Rushing into writing the English translation word-by-word from left to right without finding the verb at the end of the clause.",
            "Translating *in* + ablative ('in/on') as 'into' (*in* + accusative).",
          ],
          recap: [
            "Clause chunking, strict attention to verb/noun endings, and idiomatic English maximize Paper 1 Section A marks.",
          ],
        },
        {
          title: "Paper 2: Literature Questions & 8-Mark Essay Structure",
          body: "Paper 2 tests knowledge of prescribed texts through short translation/comprehension, 4–6 mark style questions, and extended 8-mark essays.",
          groups: [
            {
              subTitle: "Answering Style & Translation Questions",
              bullets: [
                "**Accurate Set-Text Translation**: Know your prescribed lines so thoroughly that you render exact tenses and nuances without paraphrasing loosely.",
                "**Point-Quote-Effect (PQE)**: For style questions, quote 1–3 Latin words, translate them, name a specific stylistic feature (contrast, sound, placement, imagery), and explain its effect on that exact moment.",
              ],
            },
            {
              subTitle: "Structuring the 8-Mark Extended Response",
              bullets: [
                "**Balanced Argument**: Address the exact question prompt directly from the first sentence; cover multiple angles (e.g., both sympathetic and critical aspects of a character).",
                "**Evidence Without Over-Quoting**: Cite 4–6 specific episodes or details across the prescribed text (English references are accepted in 8-mark essays, plus short Latin phrases for precision).",
                "**Evaluative Conclusion**: Weigh the evidence and deliver a clear, nuanced final judgment.",
              ],
            },
          ],
          examinerTips: [
            "In Paper 2, do not spend so long on early 1-mark and 2-mark questions that you have under 12 minutes left for each 8-mark essay.",
            "Use the exact wording of the essay prompt throughout your paragraphs so every point stays strictly relevant.",
          ],
          commonMistakes: [
            "Writing a general plot summary for an 8-mark essay instead of selecting episodes to prove an analytical argument.",
            "Repeating the same generic stylistic comment ('makes it vivid') without tying it to the specific scene's meaning.",
          ],
          recap: [
            "Paper 2 rewards exact text recall, focused Point-Quote-Effect style analysis, and evidence-rich balanced essays.",
          ],
        },
      ],
    },
  ],
};
