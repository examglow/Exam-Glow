import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE Sanskrit (0499) 2026–2027 Syllabus Notes
 * Covers Paper 1 Language (Devanagari, Sandhi, Declensions, Conjugations, Participles)
 * and Paper 2 Literature & Epic Civilisation (Bhagavad Gita, Hitopadesha, Ramayana, Mahabharata) + Exam Mastery.
 * Strictly text-only with zero figures.
 */
export const SANSKRIT: SubjectNotes = {
  id: "sanskrit",
  name: "Sanskrit (0499)",
  code: "0499",
  color: "bg-orange-700",
  chapters: [
    {
      number: 1,
      title: "Devanāgarī Script, Phonetics & Sandhi Rules",
      section: "Paper 1 — Language",
      topic: "Vowels, Consonants, Ligatures, and Vowel/Consonant/Visarga Sandhi",
      intro:
        "Sanskrit ('perfected/refined' language) is written in Devanāgarī, a phonetic syllabic script (abugida) organized scientifically by place and manner of articulation. Mastering script reading, transliteration, and Sandhi (euphonic sound combination) is indispensable for decoding every verse and prose sentence in Paper 1.",
      subheadings: [
        {
          title: "Devanāgarī Orthography and Articulation",
          body: "Every consonant carries an inherent short 'a' unless modified by a vowel sign (mātrā), cancelled by a virāma (्), or joined into a conjunct ligature (saṃyuktākṣara).",
          groups: [
            {
              subTitle: "Vowels (Svara) & Consonants (Vyañjana)",
              bullets: [
                "**Short & Long Vowels**: अ/आ (a/ā), इ/ई (i/ī), उ/ऊ (u/ū), ऋ/ॠ (ṛ/ṝ), ए/ऐ (e/ai), ओ/औ (o/au), plus anusvāra (ं / ṃ) and visarga (ः / ḥ).",
                "**Five Articulation Groups (Vargas)**: Velar (क ख ग घ ङ), Palatal (च छ ज झ ञ), Retroflex (ट ठ ड ढ ण), Dental (त थ द ध न), Labial (प फ ब भ म).",
                "**Semivowels & Sibilants**: य र ल व (y r l v); श ष स ह (ś ṣ s h).",
              ],
            },
            {
              subTitle: "Conjunct Consonants (Ligatures)",
              bullets: [
                "**Key Ligatures**: क्ष (kṣa), त्र (tra), ज्ञ (jña), द्य (dya), त्त (tta), न्त (nta), स्थ (stha), श्र (śra).",
                "**Virāma (Halanta)**: Cancels the inherent 'a' at the end of a word or stem (e.g., गच्छत् = gacchat).",
              ],
            },
          ],
          examinerTips: [
            "Practice writing Devanāgarī neatly with clear top horizontal bars (śirorekhā) and distinct aspiration curls (e.g., differentiating घ from ध and भ from म).",
            "When transliterating into Roman script (IAST), mark long vowels with macrons (ā, ī, ū) and retroflexes/sibilants with underdots/accents accurately.",
          ],
          commonMistakes: [
            "Confusing visually similar Devanāgarī characters such as य/थ, भ/म, घ/ध, and ख/रव.",
            "Omitting the virāma on word-final consonants or misreading conjunct consonants.",
          ],
          recap: [
            "Accurate reading of Devanāgarī vowels, articulation vargas, and conjunct ligatures unlocks Sanskrit texts.",
          ],
        },
        {
          title: "Sandhi: Vowel, Consonant & Visarga Combination",
          body: "Sandhi merges adjacent sounds across word boundaries to preserve smooth flow; reversing Sandhi (sandhi-viccheda) reveals the underlying dictionary words.",
          groups: [
            {
              subTitle: "Vowel Sandhi (Svara-Sandhi)",
              bullets: [
                "**Savarna-Dīrgha (Lengthening)**: Similar vowels merge into their long form (a/ā + a/ā -> ā; i/ī + i/ī -> ī; u/ū + u/ū -> ū, e.g., *rāma + ālayaḥ* -> *rāmālayaḥ*).",
                "**Guṇa & Vṛddhi**: a/ā + i/ī -> e; a/ā + u/ū -> o; a/ā + ṛ -> ar; a/ā + e/ai -> ai; a/ā + o/au -> au.",
                "**Yaṇ Sandhi**: i/ī + dissimilar vowel -> y; u/ū + dissimilar vowel -> v (e.g., *iti + āha* -> *ity āha*).",
              ],
            },
            {
              subTitle: "Consonant & Visarga Sandhi",
              bullets: [
                "**Voicing Assimilation**: Unvoiced stops (*k, c, ṭ, t, p*) become voiced (*g, j, ḍ, d, b*) before vowels or voiced consonants (*tat + bhavati* -> *tad bhavati*).",
                "**Visarga (ः) Changes**: *-aḥ* + voiced consonant/a -> *-o* (*rāmaḥ + gacchati* -> *rāmo gacchati*); *-aḥ* + *a-* -> *-o '*, with avagraha (ऽ) marking elided *a* (*so 'ham*); *-iḥ/-uḥ* + voiced -> *-ir/-ur* (*guruḥ + uvāca* -> *gurur uvāca*); before *c/ch* -> *ś*, before *t/th* -> *s*.",
              ],
            },
          ],
          examinerTips: [
            "When you see an avagraha (ऽ), immediately supply a missing initial short *a-* to the following word and restore *-aḥ* (or *-e/-o*) to the preceding word.",
            "Split long compound-looking lines by testing possible Guṇa (*e/o*) and Dīrgha (*ā/ī/ū*) vowel boundaries.",
          ],
          commonMistakes: [
            "Forgetting that *-o* before a voiced consonant often comes from a masculine nominative singular *-aḥ*, not a vocative or dual.",
            "Misreading *ty/tv* as single letters instead of *i/u* + vowel yaṇ sandhi.",
          ],
          recap: [
            "Deconstructing Vowel, Consonant, and Visarga Sandhi splits continuous Sanskrit lines back into recognizable grammatical words.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Nominal Morphology: Cases, Declensions & Pronouns",
      section: "Paper 1 — Language",
      topic: "The Eight Cases (Vibhakti), Noun Paradigms, Pronouns, and Compounds",
      intro:
        "Sanskrit nouns and adjectives inflect across three genders (masculine, feminine, neuter), three numbers (singular, dual, plural), and eight cases (vibhakti). Recognizing case endings and Samāsa (compound words) forms the backbone of Paper 1 translation.",
      subheadings: [
        {
          title: "The Eight Cases (Vibhakti) and Declension Paradigms",
          body: "Each case expresses a precise syntactic relationship (kāraka) in the sentence regardless of word order.",
          groups: [
            {
              subTitle: "Functions of the Eight Cases",
              bullets: [
                "**1. Nominative (Prathamā) & 8. Vocative (Sambodhana)**: Subject or predicate noun; direct address ('O...!').",
                "**2. Accusative (Dvitīyā)**: Direct object, goal of motion (*gṛhaṃ gacchati*), duration of time.",
                "**3. Instrumental (Tṛtīyā)**: Means/instrument ('with/by'), agent in passive constructions (*rāmeṇa hataḥ* = slain by Rāma), accompaniment (*saha*).",
                "**4. Dative (Caturthī)**: Indirect object ('to/for'), purpose (*jñānāya* = for knowledge), verbs of giving/pleasing.",
                "**5. Ablative (Pañcamī)**: Separation ('from'), cause ('because of'), comparison ('than').",
                "**6. Genitive (Ṣaṣṭhī)**: Possession ('of'), partitive relationship.",
                "**7. Locative (Saptamī)**: Location ('in, on, at, among'), time when, and Locative Absolute ('when/while X happened').",
              ],
            },
            {
              subTitle: "Core Noun Paradigms (0499)",
              bullets: [
                "**Short -a Stems**: Masc. *rāma/deva* (Nom sg *-aḥ*, Acc *-am*, Instr *-ena*, Loc *-e*); Neut. *phala* (Nom/Acc sg *-am*, pl *-āni*).",
                "**Feminine -ā & -ī Stems**: *sītā/senā* (Nom sg *-ā*, Acc *-ām*, Instr *-ayā*, Loc *-āyām*); *nadī* (Nom sg *-ī*, Acc *-īm*, Instr *-yā*).",
                "**-i, -u & Consonant Stems**: *muni* (m), *guru* (m), *rājān/ātman* (-n stems), *bhagavat* (-t stems), *pitṛ/mātṛ* (-ṛ stems).",
              ],
            },
          ],
          examinerTips: [
            "Look out for Dual endings (*-au* in Nom/Acc masc, *-e* in fem/neut, *-ābhyām* in Instr/Dat/Abl): Sanskrit uses dual specifically for pairs (two eyes, two hands, two brothers).",
            "In passive sentences, remember the agent appears in the Instrumental (*-ena / -ayā / -aiḥ*) while the patient stands in the Nominative.",
          ],
          commonMistakes: [
            "Translating an Instrumental agent (*rāmeṇa*) as a direct object or subject.",
            "Confusing Locative singular *-e* of masculine *-a* nouns with Vocative or feminine dual.",
          ],
          recap: [
            "Parsing all eight vibhaktis across singular, dual, and plural reveals who does what to whom in any Sanskrit clause.",
          ],
        },
        {
          title: "Pronouns, Numerals, and Samāsa (Compounds)",
          body: "Pronouns and multi-word compounds compress descriptive clauses into single inflected units.",
          groups: [
            {
              subTitle: "Essential Pronouns & Numerals",
              bullets: [
                "**Personal Pronouns**: *aham* (I: *mām, mayā, mahyam, mat, mama, mayi*); *tvam* (you: *tvām, tvayā, tubhyam, tvat, tava, tvayi*).",
                "**Demonstratives & Relative**: *saḥ/sā/tat* (that/he/she/it); *ayam/iyam/idam* (this); *yaḥ/yā/yat* (who/which, often paired with correlative *saḥ/tat*).",
                "**Numerals**: *eka* (1), *dvi* (2), *tri* (3), *catur* (4), *pañca* (5) to *daśa* (10), *śata* (100), *sahasra* (1000).",
              ],
            },
            {
              subTitle: "Four Main Compound Types (Samāsa)",
              bullets: [
                "**Dvandva (Copulative)**: Joins two or more equal nouns with 'and' (*rāma-lakṣmaṇau* = Rāma and Lakṣmaṇa, dual/plural ending).",
                "**Tatpuruṣa (Determinative)**: Second member is defined by the first in an oblique case (*rāja-putraḥ* = king's son; *vana-vāsaḥ* = dwelling in the forest).",
                "**Karmadhāraya (Descriptive)**: Adjective/noun modifying noun in same case (*mahā-rājaḥ* = great king; *nīla-kamalam* = blue lotus).",
                "**Bahuvrīhi (Possessive)**: Functions as an adjective describing an external noun ('having/whose X is Y', e.g., *mahā-bāhuḥ* = mighty-armed, describing a hero).",
              ],
            },
          ],
          examinerTips: [
            "Always break a Sanskrit compound from right to left: the final member carries the case ending for the whole compound, while earlier members remain in their bare stem form.",
            "Notice *yaḥ... saḥ* correlative pairs ('whoever... he...')—translate the relative clause first, then the correlative main clause.",
          ],
          commonMistakes: [
            "Confusing a Karmadhāraya ('blue lotus') with a Bahuvrīhi ('one who has blue lotuses / blue-lotused').",
            "Missing the case relationship hidden between members of a Tatpuruṣa compound.",
          ],
          recap: [
            "Deconstructing compounds from the final case-bearing stem unlocks dense epic and philosophical Sanskrit prose.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Verbal System: Roots, Tenses, Voices & Participles",
      section: "Paper 1 — Language",
      topic: "Present, Past, Future, Imperative, Optative, Passive, and Indeclinables",
      intro:
        "Sanskrit verbs derive from verbal roots (dhātu) grouped into ten classes (gaṇa). Recognizing tense prefixes (like the past augment *a-*), personal endings (*-ti/-nti*, *-te/-nte*), passive *-ya-*, and indeclinable gerunds (*-tvā/-ya*) allows accurate clause sequencing.",
      subheadings: [
        {
          title: "Finite Tenses, Voices, and Moods",
          body: "Distinguishing Parasmaipada (active) from Ātmanepada (middle/passive) endings and identifying modal stems clarifies time and speaker attitude.",
          groups: [
            {
              subTitle: "Key Tenses & Moods (0499)",
              bullets: [
                "**Present (Laṭ)**: *gacchati* (goes), *bhavati* (becomes), *labhate* (obtains, middle voice).",
                "**Imperfect Past (Laṅ)**: Past augment *a-* before stem + secondary endings (*agacchat* = he went; *abhavat* = he became).",
                "**Future (Lṛṭ)**: *-sya-* / *-iṣya-* infix (*gamiṣyati* = he will go; *kariṣyati* = he will do).",
                "**Perfect (Liṭ)**: Reduplicated stem, common in epic storytelling (*uvāca* = spoke; *jagāma* = went; *dadarśa* = saw).",
                "**Imperative (Loṭ) & Optative (Vidhi-liṅ)**: Commands (*gacchatu* = let him go; *gaccha* = go!) and wishes/potential (*gacchet* = he should/may go).",
              ],
            },
            {
              subTitle: "Passive Voice & Causatives",
              bullets: [
                "**Passive (*-ya-* + Ātmanepada)**: *kriyate* (is done), *dṛśyate* (is seen), *śrūyate* (is heard); agent takes Instrumental.",
                "**Causative (*-aya-*)**: *gamayati* (causes to go / sends), *darśayati* (shows).",
              ],
            },
          ],
          examinerTips: [
            "Spot the past augment *a-* (or *ā-* before vowels) immediately to identify Imperfect past verbs like *agacchat* or *āgacchat*.",
            "Remember high-frequency irregular Perfect forms in epics: *uvāca* (said), *āha* (said), *jagāma* (went), *dadau* (gave), *dadarśa* (saw).",
          ],
          commonMistakes: [
            "Confusing 3rd plural active *-anti* with 3rd singular or misreading *-te* as active instead of middle/passive.",
            "Missing the *-sya-* future marker when Sandhi turns it into *-ṣya-* (*kariṣyati*, *bhaviṣyati*).",
          ],
          recap: [
            "Augments, infixes (*-sya-*, *-ya-*, *-aya-*), and reduplication allow instant identification of Sanskrit tense, mood, and voice.",
          ],
        },
        {
          title: "Participles, Gerunds, and Infinitives",
          body: "Non-finite verb forms link sequences of actions smoothly without repeating finite verbs.",
          groups: [
            {
              subTitle: "Indeclinable Gerunds (Absolutives) & Infinitives",
              bullets: [
                "**Gerund (*-tvā* uncompounded / *-ya* with prefix)**: Expresses an action completed before the main verb ('having X-ed', e.g., *gatvā* = having gone; *āgamya* = having come; *dṛṣṭvā* = having seen).",
                "**Infinitive (*-tum*)**: Expresses purpose ('to / in order to...', e.g., *gantum* = to go; *draṣṭum* = to see).",
              ],
            },
            {
              subTitle: "Declinable Participles",
              bullets: [
                "**Past Passive Participle (*-ta / -na*)**: Expresses completed passive state ('having been X-ed', or active for motion/intransitive verbs: *gataḥ* = gone, *kṛtam* = done, *uktam* = spoken).",
                "**Present Active Participle (*-at / -ant* or *-māna*)**: 'while doing' (*gacchan* = while going).",
                "**Gerundive (Future Passive Participle, *-tavya / -anīya / -ya*)**: Expresses obligation ('ought to be / must be...', e.g., *kartavyam* = what ought to be done / duty).",
              ],
            },
          ],
          examinerTips: [
            "Because *-tvā* and *-ya* gerunds do not inflect, always translate them as 'having [verb]-ed' before moving to the finite main verb at the end of the sentence.",
            "Distinguish Past Passive Participle (*kṛtaḥ* = done) from finite past tense; Sanskrit epics frequently use *-ta* participles as main past predicates (*sa gataḥ* = he went).",
          ],
          commonMistakes: [
            "Translating *gatvā* ('having gone') as a finite main verb ('he went') and ignoring the actual main verb.",
            "Forgetting that prefixed verbs take *-ya* instead of *-tvā* for the gerund (*praviśya* = having entered, not *praviṣṭvā*).",
          ],
          recap: [
            "Gerunds (*-tvā/-ya*), infinitives (*-tum*), and participles (*-ta*, *-tavya*) structure chronological and moral action in Sanskrit texts.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Prescribed Texts: Bhagavad Gītā & Hitopadeśa",
      section: "Paper 2 — Literature",
      topic: "Karma Yoga, Dharma, Wisdom Fables, and Verse Commentary",
      intro:
        "Paper 2 prescribes selected verses from the *Śrīmadbhagavadgītā* alongside moral prose/verse fables from the *Hitopadeśa* (or *Mahābhārata* / *Rāmāyaṇa* selections per the 2026–2027 cycle). Candidates must translate, explain philosophical and moral teachings, and analyze literary devices.",
      subheadings: [
        {
          title: "Bhagavad Gītā: Key Philosophical Teachings",
          body: "Set on the battlefield of Kurukṣetra, Kṛṣṇa's dialogue with Arjuna resolves moral paralysis by teaching selfless action (Karma Yoga), equanimity, and duty (Dharma).",
          groups: [
            {
              subTitle: "Core Doctrines in Prescribed Verses",
              bullets: [
                "**Nature of the Self (Ātman)**: The soul (*ātman*) is eternal, indestructible, and distinct from the mortal body (*deha*), which is shed like worn-out garments.",
                "**Niṣkāma Karma (Selfless Action)**: Performing one's rightful duty (*svadharma*) without attachment to personal fruits or rewards (*karmaṇy evādhikāras te mā phaleṣu kadācana*).",
                "**Sthitaprajña (Steadfast Wisdom)**: Remaining balanced (*samatva*) in pleasure and pain, victory and defeat, heat and cold.",
              ],
            },
            {
              subTitle: "Literary Style in the Gītā",
              bullets: [
                "**Anuṣṭubh (Śloka) Meter**: Four quarters (pādas) of eight syllables each, giving a rhythmic, memorable didactic cadence.",
                "**Vivid Analogies**: Comparing changing bodies to changing clothes, or uncontrolled senses to a ship blown off course by wind.",
              ],
            },
          ],
          examinerTips: [
            "When explaining a Gītā verse in English, define key Sanskrit terms precisely (*dharma*, *karma*, *ātman*, *buddhi*, *yoga*) rather than leaving them vague.",
            "Link Kṛṣṇa's philosophical advice directly back to Arjuna's immediate moral dilemma on the battlefield.",
          ],
          commonMistakes: [
            "Interpreting Karma Yoga as 'doing nothing' or fatalism rather than wholehearted action free from selfish anxiety.",
            "Confusing *ātman* (eternal soul) with *manas* (restless mind) or *śarīra* (physical body).",
          ],
          recap: [
            "The Bhagavad Gītā teaches selfless duty (*niṣkāma karma*), steadiness of mind, and the immortality of the *ātman*.",
          ],
        },
        {
          title: "Hitopadeśa: Moral Fables & Political Wisdom (Nīti)",
          body: "The *Hitopadeśa* uses animal fables and embedded didactic verses (*subhāṣitas*) to teach prudence, friendship, statecraft, and caution.",
          groups: [
            {
              subTitle: "Structure and Didactic Purpose",
              bullets: [
                "**Frame-Story Technique**: Viṣṇuśarman instructs young princes using interconnected animal tales (crows, deer, jackals, tortoises, lions) to illustrate practical wisdom (*nīti*).",
                "**Prose + Verse Alternation**: Narrative prose advances the plot while concise verses summarize universal moral truths.",
              ],
            },
            {
              subTitle: "Key Themes in Hitopadeśa Fables",
              bullets: [
                "**Discernment in Friendship**: Testing the true character of strangers before trusting them; distinguishing flattery from loyalty.",
                "**Intelligence Over Brute Force**: Smaller, clever creatures overcoming stronger adversaries through unity, foresight, and strategy.",
                "**Greed and Self-Destruction**: Warning against blind desire (*lobha*) that blinds judgment and leads to ruin.",
              ],
            },
          ],
          examinerTips: [
            "In Paper 2 comprehension questions, state the specific moral lesson illustrated by an animal's error as well as the literal plot event.",
            "Recognize vocatives and imperatives in fables (*bho mitra*, *śṛṇu*) that signal transitions between characters' arguments.",
          ],
          commonMistakes: [
            "Summarizing the animal story without explaining the *nīti* (practical wisdom) it teaches.",
            "Missing which speaker is telling an embedded sub-story inside the main frame narrative.",
          ],
          recap: [
            "Hitopadeśa fables combine lively animal narratives with memorable moral maxims on friendship, prudence, and greed.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Epic Literature & Ancient Indian Civilisation",
      section: "Paper 2 — Literature & Civilisation",
      topic: "Rāmāyaṇa, Mahābhārata, Varṇāśrama, Puruṣārthas, and Sanskrit Heritage",
      intro:
        "Paper 2 pairs epic prescribed texts (*Mahābhārata* and *Rāmāyaṇa*) with a broad understanding of Epic Civilisation: the ideals of *dharma*, *satya*, *ahiṃsā*, the four stages of life (*āśramas*), the four aims of human life (*puruṣārthas*), and the cultural role of Sanskrit.",
      subheadings: [
        {
          title: "The Great Epics: Rāmāyaṇa and Mahābhārata",
          body: "Vālmīki's *Rāmāyaṇa* and Vyāsa's *Mahābhārata* explore leadership, family loyalty, truth, and the moral complexities of conflict.",
          groups: [
            {
              subTitle: "Themes in the Rāmāyaṇa",
              bullets: [
                "**Ideal Dharma in Relationships**: Rāma's adherence to his father Daśaratha's vow; Sītā's steadfast devotion; Lakṣmaṇa's fraternal loyalty; Hanumān's selfless service (*bhakti*).",
                "**Kingship & Justice (Rāma-rājya)**: A ruler placing public duty and integrity above personal comfort.",
              ],
            },
            {
              subTitle: "Themes in the Mahābhārata",
              bullets: [
                "**Moral Ambiguity & Dharma-saṅkaṭa**: Complex conflicts where duties collide—Yudhiṣṭhira's adherence to truth, Bhīṣma's terrible vow, Draupadī's moral challenge in the assembly.",
                "**Consequences of Pride & Envy**: How Duryodhana's envy and refusal to compromise escalate into catastrophic war.",
              ],
            },
          ],
          examinerTips: [
            "Contrast the Rāmāyaṇa's clear moral archetypes with the Mahābhārata's nuanced exploration of *dharma-saṅkaṭa* (dilemmas where duties clash).",
            "Support Epic Civilisation essay answers with named episodes from the texts rather than vague generalizations.",
          ],
          commonMistakes: [
            "Confusing characters or episodes between the Rāmāyaṇa and the Mahābhārata.",
            "Using modern colloquial spellings inconsistently; use clean standard Sanskrit names (Rāma, Sītā, Arjuna, Kṛṣṇa).",
          ],
          recap: [
            "Both epics dramatize *dharma* under pressure—testing truth, loyalty, kingship, and moral responsibility.",
          ],
        },
        {
          title: "Epic Civilisation: Social, Ethical, and Philosophical Concepts",
          body: "Paper 2 Part B / Civilisation questions assess core frameworks of classical Indian thought and society.",
          groups: [
            {
              subTitle: "Puruṣārthas & Āśramas",
              bullets: [
                "**Four Aims of Life (Puruṣārthas)**: *Dharma* (righteousness/duty), *Artha* (material prosperity/governance), *Kāma* (aesthetic/sensory fulfillment), *Mokṣa* (spiritual liberation).",
                "**Four Stages of Life (Āśramas)**: *Brahmacarya* (student), *Gṛhastha* (householder), *Vānaprastha* (forest-dweller/retiree), *Sannyāsa* (renunciate).",
              ],
            },
            {
              subTitle: "Core Ethical Ideals",
              bullets: [
                "**Satya, Ahiṃsā & Dāna**: Truthfulness (*satya*), non-harm (*ahiṃsā*), hospitality (*atithi devo bhava*), and selfless generosity (*dāna*).",
                "**Gurukula System**: Residential education rooted in discipline, oral memorization, dialogue, and reverence for the teacher (*ācārya*).",
              ],
            },
          ],
          examinerTips: [
            "Explain *how* the four *puruṣārthas* balance material life (*artha* and *kāma*) within an ethical boundary (*dharma*) leading toward *mokṣa*.",
            "Include clear English definitions alongside every Sanskrit technical term.",
          ],
          commonMistakes: [
            "Describing *Mokṣa* or *Dharma* superficially without explaining their relationship to daily social duties.",
            "Ignoring the householder (*gṛhastha*) stage's central role in supporting all other stages of society.",
          ],
          recap: [
            "Epic civilisation integrates spiritual aspiration (*mokṣa*) with ethical duty (*dharma*) across structured stages of life.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Papers 1 & 2 Exam Technique & Sanskrit Composition",
      section: "Assessment & Exam Technique",
      topic: "Unseen Translation, Sandhi Splitting, Set-Text Essays, and Time Management",
      intro:
        "Cambridge IGCSE Sanskrit 0499 divides assessment evenly between Paper 1 (Language: Devanāgarī reading, unseen translation, grammar, Sandhi, and simple English-to-Sanskrit or comprehension) and Paper 2 (Literature & Epic Civilisation). Systematic parsing and precise essay planning maximize marks.",
      subheadings: [
        {
          title: "Paper 1 Language Execution Strategy",
          body: "Methodical sentence breakdown prevents errors from free Sanskrit word order and Sandhi.",
          groups: [
            {
              subTitle: "Decoding Unseen Sanskrit Passages",
              bullets: [
                "**Step 1 — Split Sandhi**: Mark word boundaries carefully, restoring visargas (*-aḥ / -āḥ*), final *-m*, and elided *a-*.",
                "**Step 2 — Locate Finite Verb**: Usually near the end of the clause; determine person, number, tense, and voice.",
                "**Step 3 — Map Cases**: Match Nominative subject (or Instrumental agent if passive), Accusative object, and any gerunds (*-tvā/-ya*) before translating.",
              ],
            },
            {
              subTitle: "Grammar & Composition Questions",
              bullets: [
                "**Declension/Conjugation Precision**: Double-check macrons, retroflex *ṇ/ṣ* changes (e.g., *rāmeṇa* after *r*), and dual vs plural endings.",
                "**Simple Sanskrit Sentences**: Follow SOV order (Subject–Object–Verb), match adjective gender/number/case, and verify verb agreement.",
              ],
            },
          ],
          examinerTips: [
            "In unseen translation, verify whether the verb is active or passive before assigning subject and object roles.",
            "Watch for *iti* at the end of direct speech—it functions as closing quotation marks ('thus / saying').",
          ],
          commonMistakes: [
            "Translating *iti* literally as 'thus' inside the quote instead of recognizing it marks the end of spoken words or thoughts.",
            "Forgetting the *r -> ṇ* retroflex rule in instrumental singular (*rāmeṇa*, *putreṇa*) vs *devena*.",
          ],
          recap: [
            "Splitting Sandhi, locating the final verb, and mapping case functions systematically unlock Paper 1 passages.",
          ],
        },
        {
          title: "Paper 2 Literature & Civilisation Strategy",
          body: "Paper 2 rewards exact recall of set texts, clear explanation of moral/philosophical ideas, and structured Civilisation essays.",
          groups: [
            {
              subTitle: "Translation & Context Questions",
              bullets: [
                "**Exact Set-Text Rendering**: Translate prescribed verses/prose faithfully without omitting particles (*eva, tu, hi, ca*) or altering tenses.",
                "**Context & Moral Explanation**: Link short answers directly to the speaker, listener, and narrative situation.",
              ],
            },
            {
              subTitle: "Extended Civilisation & Literary Essays",
              bullets: [
                "**Clear Thesis & Named Examples**: Support every claim about Epic Civilisation or epic character with specific stories and Sanskrit terms.",
                "**Balanced Evaluation**: Discuss both strengths and complexities (e.g., why a character's vow creates both admiration and tragedy).",
              ],
            },
          ],
          examinerTips: [
            "Allocate time strictly in Paper 2 so that the final Epic Civilisation essay receives at least 20–25 full minutes.",
            "Define every Sanskrit term (*dharma, karma, bhakti, ahiṃsā*) cleanly the first time you introduce it.",
          ],
          commonMistakes: [
            "Writing overly brief answers on high-mark Epic Civilisation questions without citing epic examples.",
            "Loose paraphrasing of set-text verses that misses key grammatical relationships.",
          ],
          recap: [
            "Faithful set-text translation paired with evidence-backed Civilisation essays secures top Paper 2 grades.",
          ],
        },
      ],
    },
  ],
};
