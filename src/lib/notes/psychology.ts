import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE Psychology (0266) 2027–2029 Syllabus Notes
 * Exact 7-section specification:
 * 1. Memory and forgetting
 * 2. Sleep and dreams
 * 3. Prosocial behaviour
 * 4. Visual perception
 * 5. Motivation and needs
 * 6. Language development
 * 7. Research methods
 * Strictly text-only with zero figures.
 */
export const PSYCHOLOGY: SubjectNotes = {
  id: "psychology",
  name: "Psychology (0266)",
  code: "0266",
  color: "bg-violet-600",
  chapters: [
    {
      number: 1,
      title: "Memory and Forgetting",
      section: "Syllabus Section 1",
      topic: "Encoding/Storage/Retrieval, Levels of Processing, Multistore Model & Motivated Forgetting",
      intro:
        "Section 1 investigates how human memory processes, stores, and retrieves information—and why forgetting occurs. Candidates examine declarative vs procedural memory, Craik & Lockhart's Levels of Processing (LoP) model, Atkinson & Shiffrin's Multistore Model (MSM), and psychodynamic motivated forgetting.",
      subheadings: [
        {
          title: "Memory Types, Levels of Processing & Multistore Model",
          body: "Cognitive models describe memory either by depth of processing or as a sequence of distinct structural stores.",
          groups: [
            {
              subTitle: "Key Concepts & Levels of Processing (LoP)",
              bullets: [
                "**Information Processing**: **Encoding** (converting input), **Storage** (retaining over time), **Retrieval** (accessing stored info); **Declarative** (conscious facts/events) vs **Procedural** (how-to motor skills).",
                "**Levels of Processing (Craik & Lockhart)**: **Structural** (shallow, appearance), **Phonemic** (sound), **Semantic** (deep, meaning -> strongest recall via elaboration/distinctiveness); **Encoding Specificity Principle** (recall improves when retrieval context/cues match encoding).",
                "**Multistore Model (Atkinson & Shiffrin)**: **Sensory Register** (huge capacity, <1s, requires attention) -> **STM** (~7±2 items, ~18–30s, acoustic, maintained by rehearsal) -> **LTM** (unlimited capacity, lifetime duration, semantic).",
                "**Serial Position Effect**: **Primacy effect** (early items rehearsed into LTM) and **Recency effect** (last items still in STM).",
              ],
            },
          ],
          examinerTips: [
            "When describing **MSM stores**, always structure your answer around the four syllabus dimensions: **input, capacity, duration, and access**.",
            "Apply **encoding specificity** to novel scenarios (e.g., revising in a quiet exam-like room improves exam recall because context cues match).",
          ],
          commonMistakes: [
            "Confusing **retrograde amnesia** (forgetting memories *before* trauma) with **anterograde amnesia** (inability to form *new* memories after trauma).",
            "Saying shallow structural processing creates long-lasting memories—only deep **semantic** processing produces durable recall.",
          ],
          recap: [
            "Deep semantic encoding and rehearsal across Sensory, STM, and LTM stores govern retention and retrieval.",
          ],
        },
        {
          title: "Forgetting & Psychodynamic Motivated Forgetting",
          body: "Forgetting arises from decay, displacement, lack of retrieval cues, or unconscious repression.",
          groups: [
            {
              subTitle: "Explanations of Forgetting",
              bullets: [
                "**MSM Forgetting**: Sensory register (**decay** without attention); STM (**decay** or **displacement** by new items); LTM (**retrieval failure / interference**).",
                "**Psychodynamic Theory (Freud)**: **Motivated forgetting / Repression** pushes distressing memories out of the **conscious** mind into the **unconscious** to protect the **ego** from anxiety caused by **id** impulses or **super-ego** guilt.",
              ],
            },
          ],
          examinerTips: [
            "Evaluate theories clearly: **MSM** is supported by lab studies (serial position, amnesia patients) but oversimplifies STM/LTM as single stores; **Psychodynamic repression** explains emotional trauma but is unfalsifiable/hard to test scientifically.",
            "Remember the three parts of the mind (**conscious, pre-conscious, unconscious**) and personality (**id, ego, super-ego**).",
          ],
          commonMistakes: [
            "Describing repression as a deliberate conscious choice—in Freud's theory, **repression is unconscious**.",
            "Confusing **decay** (fading over time) with **displacement** (pushing old items out of limited STM capacity).",
          ],
          recap: [
            "Forgetting reflects structural decay/displacement, mismatched retrieval cues, or unconscious psychodynamic repression.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Sleep and Dreams",
      section: "Syllabus Section 2",
      topic: "Circadian Rhythms, Sleep Stages (REM/NREM), Sleep Disorders & Dream Theories",
      intro:
        "Section 2 examines biological rhythms regulating sleep, neural and physiological differences across NREM and REM sleep stages, sleep disorders (insomnia, narcolepsy, sleepwalking), and competing explanations of why we dream.",
      subheadings: [
        {
          title: "Biological Rhythms, Sleep Stages & Disorders",
          body: "Endogenous pacemakers and exogenous zeitgebers coordinate our 24-hour sleep–wake cycle and 90-minute ultradian sleep architecture.",
          groups: [
            {
              subTitle: "Circadian Rhythms & Sleep Architecture",
              bullets: [
                "**Circadian Rhythm (~24 hrs)**: Controlled by the **suprachiasmatic nucleus (SCN)** (internal biological clock) synchronized by **zeitgebers** like daylight -> triggers **melatonin** release from pineal gland in darkness.",
                "**Sleep Stages (Ultradian ~90 min cycle)**: **NREM Stages 1–4** (light sleep progressing to deep delta slow-wave sleep for physical restoration) + **REM sleep** (rapid eye movement, brain active, muscle paralysis/atonia, vivid dreaming, memory consolidation).",
                "**Sleep Disorders**: **Insomnia** (difficulty falling/staying asleep), **Sleepwalking (Somnambulism)** (occurs in deep NREM Stage 3/4), **Narcolepsy** (sudden daytime sleep attacks / cataplexy).",
              ],
            },
          ],
          examinerTips: [
            "Link **NREM deep sleep** to physical restoration/growth hormone and **REM sleep** to vivid dreaming and emotional/cognitive memory processing.",
            "Explain jet lag or shift-work fatigue via **desynchronization** between the internal SCN clock and external light/dark zeitgebers.",
          ],
          commonMistakes: [
            "Saying sleepwalking happens during REM dreaming—during REM, voluntary muscles are paralyzed; sleepwalking happens in deep **NREM**.",
            "Confusing **zeitgebers** (external cues like light) with **endogenous pacemakers** (internal SCN).",
          ],
          recap: [
            "The SCN and daylight synchronize circadian sleep, while alternating NREM and REM stages restore body and mind.",
          ],
        },
        {
          title: "Theories of Dreaming",
          body: "Psychodynamic wish-fulfilment contrasts sharply with neurobiological activation-synthesis explanations.",
          groups: [
            {
              subTitle: "Freud vs Hobson & McCarley",
              bullets: [
                "**Freud's Psychodynamic Theory**: Dreams are the 'royal road to the unconscious' fulfilling repressed wishes; **manifest content** (remembered story) disguises unacceptable **latent content** (hidden wish) via condensation, displacement, and symbolization.",
                "**Activation–Synthesis Theory (Hobson & McCarley)**: Random neural bursts from the **brainstem (pons)** during REM (**activation**) are woven into a coherent story by the **cerebral cortex** (**synthesis**) using existing memories—meaning dreams have no hidden unconscious code.",
              ],
            },
          ],
          examinerTips: [
            "In evaluation questions, contrast **scientific testability**: Activation-Synthesis is backed by EEG/brain-scan physiology, whereas Freud's latent-content interpretation is subjective and unfalsifiable.",
            "Apply both theories to a dream scenario clearly (e.g., dreaming of flying = Freud: latent wish for freedom; Hobson: cortex synthesizing random vestibular brainstem firing).",
          ],
          commonMistakes: [
            "Mixing up **manifest content** (surface plot) and **latent content** (hidden unconscious meaning).",
            "Saying Activation-Synthesis claims dreams are completely meaningless—the cortex imposes *personal* memories onto random brainstem signals.",
          ],
          recap: [
            "Freud views dreams as disguised wish-fulfilment, whereas Activation-Synthesis attributes them to cortical interpretation of random REM neural firing.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Prosocial Behaviour",
      section: "Syllabus Section 3",
      topic: "Altruism, Bystander Effect, Diffusion of Responsibility & Social Identity",
      intro:
        "Section 3 investigates why people help others—or fail to intervene in emergencies. Candidates examine biological/evolutionary explanations (kin selection), empathy-altruism, Piliavin's arousal: cost-reward model, and Latane & Darley's bystander apathy research.",
      subheadings: [
        {
          title: "Bystander Effect & Latané and Darley's Model",
          body: "Presence of other bystanders paradoxically reduces the likelihood that any individual helps in an emergency.",
          groups: [
            {
              subTitle: "Why Bystanders Fail to Help",
              bullets: [
                "**Bystander Effect**: Individual helping decreases as group size increases.",
                "**Diffusion of Responsibility**: Each witness assumes someone else will act, lowering personal obligation.",
                "**Pluralistic Ignorance**: Looking at calm others and concluding it is not a real emergency (informational social influence).",
                "**Evaluation Apprehension**: Fear of looking foolish or making a mistake in front of others.",
              ],
            },
            {
              subTitle: "Arousal: Cost–Reward Model (Piliavin)",
              bullets: [
                "**Three-Stage Process**: Witnessing distress causes unpleasant physiological **arousal** -> weighing **costs of helping** (danger, time, blood) vs **costs of not helping** (guilt, blame) -> choosing the response that reduces arousal at lowest net cost.",
              ],
            },
          ],
          examinerTips: [
            "Always distinguish **diffusion of responsibility** (knowing it's an emergency, expecting others to act) from **pluralistic ignorance** (doubting it's an emergency because others look calm).",
            "Apply Piliavin's model systematically to scenarios by listing both *costs of helping* and *costs of not helping*.",
          ],
          commonMistakes: [
            "Saying bystanders don't help because they are 'selfish'—Latané & Darley showed situational group dynamics drive inaction.",
            "Confusing **kin selection** (evolutionary survival of shared genes) with **reciprocal altruism**.",
          ],
          recap: [
            "Diffusion of responsibility, pluralistic ignorance, and cost–reward calculations strongly shape bystander intervention.",
          ],
        },
        {
          title: "Encouraging Prosocial Behaviour & Empathy",
          body: "Empathy, social norms, and moral socialization promote everyday helping and cooperation.",
          groups: [
            {
              subTitle: "Drivers of Prosociality",
              bullets: [
                "**Empathy–Altruism Hypothesis (Batson)**: Feeling genuine empathy for someone in need motivates selfless helping even when escape is easy.",
                "**Social Norms**: **Norm of reciprocity** (helping those who help us) and **social responsibility norm** (helping vulnerable dependents).",
                "**Practical Strategies**: Singling out a specific person ('You in the blue jacket, call an ambulance!') breaks diffusion of responsibility.",
              ],
            },
          ],
          examinerTips: [
            "In applied 8-mark questions, recommend concrete interventions backed by theory—such as eye contact and direct individual requests to counter diffusion of responsibility.",
            "Balance situational explanations (group size) with dispositional/motivational factors (empathy, mood, competence).",
          ],
          commonMistakes: [
            "Ignoring cultural or situational norms when evaluating helping behaviour.",
            "Treating all prosocial acts as purely genetic without acknowledging social learning.",
          ],
          recap: [
            "Empathy, social norms, and breaking bystander ambiguity cultivate prosocial action.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Visual Perception",
      section: "Syllabus Section 4",
      topic: "Sensation vs Perception, Depth Cues, Perceptual Constancy, Illusions & Gregory vs Gibson",
      intro:
        "Section 4 examines how the brain transforms raw retinal light into a stable 3D world. Candidates compare Gibson's direct bottom-up theory with Gregory's constructivist top-down theory, monocular/binocular depth cues, perceptual set, and visual illusions.",
      subheadings: [
        {
          title: "Depth Cues, Constancies & Visual Illusions",
          body: "The visual system uses geometric and physiological cues to judge distance and maintain stable object perception.",
          groups: [
            {
              subTitle: "Depth Cues & Constancies",
              bullets: [
                "**Binocular Depth Cues**: **Retinal disparity** (difference between left/right eye images) and **convergence** (inward eye muscle tension for close objects).",
                "**Monocular Depth Cues**: **Height in plane**, **relative size**, **occlusion (superposition)**, **linear perspective** (converging parallel lines), **texture gradient**.",
                "**Perceptual Constancy**: Perceiving **size, shape, and colour** as constant despite changing retinal image size/angle/lighting.",
              ],
            },
            {
              subTitle: "Visual Illusions (Müller–Lyer, Ponzo, Ames Room)",
              bullets: [
                "**Misapplied Size Constancy**: Converging perspective cues (Ponzo railway tracks; Müller–Lyer outward/inward fins) trick the brain into scaling equal lines differently.",
              ],
            },
          ],
          examinerTips: [
            "Sort depth cues cleanly: **binocular** (need 2 eyes: disparity, convergence) vs **monocular** (work with 1 eye: linear perspective, occlusion, relative size, texture gradient, height in plane).",
            "Explain the **Müller–Lyer** and **Ponzo** illusions using **misapplied size constancy scaling**.",
          ],
          commonMistakes: [
            "Listing linear perspective as a binocular cue—it is **monocular** (seen in 2D drawings).",
            "Confusing **sensation** (raw physical light hitting photoreceptors) with **perception** (brain interpreting meaning).",
          ],
          recap: [
            "Binocular and monocular cues construct 3D depth, while misapplied constancy scaling explains classic illusions.",
          ],
        },
        {
          title: "Gibson's Direct vs Gregory's Constructivist Theory",
          body: "Two classic theories debate whether perception is data-driven from the environment or actively constructed from past experience.",
          groups: [
            {
              subTitle: "Bottom-Up vs Top-Down Processing",
              bullets: [
                "**Gibson's Direct Theory (Bottom-Up)**: The **optic array** contains rich, unambiguous information (**optic flow**, texture gradients, motion parallax) -> perception is immediate and direct without needing past memories.",
                "**Gregory's Constructivist Theory (Top-Down)**: Sensory input is fragmentary/ambiguous, so the brain forms **perceptual hypotheses** using **schemas, expectations, and past experience** -> explains **perceptual set** and **visual illusions**.",
              ],
            },
          ],
          examinerTips: [
            "Use **visual illusions** as your strongest evaluation against Gibson (if perception were always direct and accurate, illusions shouldn't fool us) and **pilots/everyday motion** to support Gibson's optic flow.",
            "Define **perceptual set** clearly: a readiness to perceive things in a particular way driven by expectation, motivation, emotion, or culture.",
          ],
          commonMistakes: [
            "Mixing up **bottom-up** (Gibson: stimulus -> brain) and **top-down** (Gregory: prior knowledge/expectations -> interpretation).",
            "Forgetting cultural differences in illusions (e.g., carpentered-world hypothesis) when evaluating Gregory.",
          ],
          recap: [
            "Gibson emphasizes rich direct environmental cues, whereas Gregory highlights top-down schemas, expectations, and illusions.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Motivation and Needs",
      section: "Syllabus Section 5",
      topic: "Maslow's Hierarchy, Intrinsic/Extrinsic Motivation, Self-Efficacy & Drive Reduction",
      intro:
        "Section 5 explores what initiates, directs, and sustains human behaviour. Candidates study biological drives and homeostasis, Maslow's Hierarchy of Needs, Bandura's self-efficacy, and intrinsic versus extrinsic motivation in education and work.",
      subheadings: [
        {
          title: "Maslow's Hierarchy & Drive Reduction Theory",
          body: "Needs range from immediate biological survival drives to psychological growth and self-actualization.",
          groups: [
            {
              subTitle: "Need & Drive Frameworks",
              bullets: [
                "**Drive Reduction Theory (Hull)**: Biological deficit creates an unpleasant **drive** (hunger, thirst) -> motivates behaviour to restore **homeostasis** -> drive reduction reinforces the behaviour.",
                "**Maslow's Hierarchy of Needs**: (1) **Physiological** (food, water, sleep) -> (2) **Safety** -> (3) **Love & Belonging** -> (4) **Esteem** -> (5) **Self-Actualization** (realizing full potential); lower deficiency needs generally take priority over higher growth needs.",
              ],
            },
          ],
          examinerTips: [
            "Evaluate **Maslow's Hierarchy** critically: it is holistic and widely applied in schools/workplaces, but lacks universal order (people sometimes sacrifice safety/food for art or ideals) and rests on subjective Western-biased samples.",
            "Note that **Drive Reduction** explains hunger/thirst well, but struggles to explain curiosity, thrill-seeking, or eating when full.",
          ],
          commonMistakes: [
            "Reversing Maslow's upper levels—**Esteem** comes *below* **Self-Actualization**.",
            "Claiming Maslow's stages are strictly rigid for every human.",
          ],
          recap: [
            "Homeostatic drives explain basic survival, while Maslow organizes human striving from physiological needs to self-actualization.",
          ],
        },
        {
          title: "Intrinsic/Extrinsic Motivation & Self-Efficacy",
          body: "Belief in personal capability and reward structures strongly shape persistence and academic/work performance.",
          groups: [
            {
              subTitle: "Cognitive & Reward Factors",
              bullets: [
                "**Intrinsic vs Extrinsic Motivation**: Intrinsic = internal enjoyment/curiosity; Extrinsic = external rewards/avoiding punishment; **overjustification effect** (excessive extrinsic rewards can undermine intrinsic interest).",
                "**Self-Efficacy (Bandura)**: Belief in one's ability to succeed at a specific task; built via **mastery experiences**, **vicarious modelling**, **verbal persuasion**, and physiological calm.",
              ],
            },
          ],
          examinerTips: [
            "Apply **self-efficacy** to real scenarios (e.g., breaking a hard syllabus into small achievable milestones builds *mastery experiences* and persistence).",
            "Explain the **overjustification effect** when evaluating sticker/cash reward schemes for already-motivated learners.",
          ],
          commonMistakes: [
            "Confusing **self-efficacy** (task-specific confidence: 'I can solve quadratic equations') with global **self-esteem** ('I feel good about myself').",
            "Saying extrinsic rewards are always harmful—they help initiate engagement in uninteresting tasks if used carefully.",
          ],
          recap: [
            "Balancing intrinsic curiosity with supportive feedback and high self-efficacy sustains long-term motivation.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Language Development",
      section: "Syllabus Section 6",
      topic: "Stages of Acquisition, Chomsky's Nativist LAD, Skinner's Learning Theory & Interactionism",
      intro:
        "Section 6 traces how infants progress from cooing and babbling to complex grammar, debating the classic nature–nurture controversy between Skinner's behaviourism, Chomsky's nativist Language Acquisition Device (LAD), and social interactionist perspectives.",
      subheadings: [
        {
          title: "Stages of Language Acquisition",
          body: "Children worldwide follow a remarkably consistent developmental sequence from pre-linguistic sounds to multi-word syntax.",
          groups: [
            {
              subTitle: "Universal Developmental Milestones",
              bullets: [
                "**Pre-Linguistic**: Cooing (~2–4 months, vowel sounds) -> **Babbling** (~6 months, consonant-vowel syllables like *ba-ba*). ",
                "**Holophrastic (One-Word, ~12 months)**: Single words express whole requests (*'Milk!'*).",
                "**Two-Word (~18–24 months)**: Simple semantic combinations (*'Mummy sock'*, *'More juice'*).",
                "**Telegraphic Speech (~2+ years)**: Content words in correct order omitting function words (*'Daddy go work'*), followed by **overgeneralization/overregularization** (*'goed'*, *'mouses'*) proving rule learning.",
              ],
            },
          ],
          examinerTips: [
            "Use **overregularization errors** (e.g., a child saying *'I runned'* instead of *'ran'*) as decisive evidence that children actively extract grammatical rules rather than merely imitating adults.",
            "Distinguish **underextension** (using 'dog' only for family pet) from **overextension** (calling all four-legged animals 'dog').",
          ],
          commonMistakes: [
            "Thinking telegraphic speech is random word salad—children consistently preserve subject-verb-object word order.",
            "Confusing **babbling** (universal phonemes) with **holophrastic** first meaningful words.",
          ],
          recap: [
            "Children advance predictably from babbling and holophrases to telegraphic speech and rule-driven grammar.",
          ],
        },
        {
          title: "Theories of Language Development: Skinner, Chomsky & Interactionism",
          body: "Behaviourist reinforcement, innate Universal Grammar, and caregiver scaffolding each explain distinct facets of language growth.",
          groups: [
            {
              subTitle: "Nature vs Nurture in Language",
              bullets: [
                "**Skinner (Learning/Behaviourist)**: Language is learned via **imitation** and **operant conditioning** (caregivers positively reinforce correct utterances); explains accent and vocabulary.",
                "**Chomsky (Nativist)**: Innate **Language Acquisition Device (LAD)** and **Universal Grammar** explain rapid acquisition despite **poverty of the stimulus** and universal **overregularization**.",
                "**Social Interactionism (Bruner's LASS)**: **Language Acquisition Support System**—**Child-Directed Speech (CDS / 'motherese')**, scaffolding, and turn-taking routines bridge biology and social input.",
              ],
            },
          ],
          examinerTips: [
            "When evaluating **Skinner**, point out that children produce novel sentences they have *never* heard (*'I goed'*) and parents rarely correct grammar—only truth value.",
            "Conclude essays by showing **interactionism (LAD + LASS)** best synthesizes innate readiness with rich caregiver interaction.",
          ],
          commonMistakes: [
            "Saying Chomsky believes we are born knowing English or Arabic—we are born with abstract **Universal Grammar** principles adaptable to *any* human language.",
            "Ignoring the **critical period** evidence (e.g., Genie) when discussing biological constraints.",
          ],
          recap: [
            "Nativist grammar readiness (Chomsky) interacts with reinforcement (Skinner) and caregiver scaffolding (Bruner's LASS).",
          ],
        },
      ],
    },
    {
      number: 7,
      title: "Research Methods & Exam Mastery (Papers 1 & 2)",
      section: "Syllabus Section 7",
      topic: "Experiments, Observations, Questionnaires, Sampling, Ethics, Data & 8-Mark Essays",
      intro:
        "Section 7 underpins the entire Psychology 0266 qualification (Section D of Paper 1 and integrated across Paper 2). Candidates must design, evaluate, and interpret experiments, self-reports, observations, correlations, sampling methods, ethical guidelines, and descriptive statistics.",
      subheadings: [
        {
          title: "Research Designs, Sampling & Ethical Guidelines",
          body: "Evaluating internal validity, ecological validity, reliability, and participant welfare is essential across every paper.",
          groups: [
            {
              subTitle: "Methods, Variables & Designs",
              bullets: [
                "**Experiments (Lab, Field, Natural)**: **IV** (manipulated), **DV** (measured), **extraneous/confounding variables** controlled via standardization; **Independent Measures** (no order effects, participant variables) vs **Repeated Measures** (fewer participants, order effects -> fix via **counterbalancing**).",
                "**Non-Experimental**: **Self-reports** (questionnaires/interviews — closed quantitative vs open qualitative; risk of **social desirability bias**); **Observations** (naturalistic/controlled, overt/covert, inter-observer reliability); **Correlations** (positive/negative/zero — **cannot prove causation**).",
                "**Sampling**: **Random** (unbiased), **Opportunity** (convenient, biased), **Volunteer/Self-selected** (motivated bias).",
              ],
            },
            {
              subTitle: "Ethics & Descriptive Statistics",
              bullets: [
                "**Five Core Ethics**: **Informed consent**, **Right to withdraw**, **Protection from harm**, **Confidentiality**, **Deception & Debriefing**.",
                "**Data**: **Mean, Median, Mode**, **Range**, bar charts vs histograms vs scatter graphs.",
              ],
            },
          ],
          examinerTips: [
            "NEVER say 'a correlation proves X causes Y'—always state that **correlation shows a relationship**, not causation, because an unmeasured third variable may be responsible.",
            "When asked to design a study in Section D, explicitly state: **Hypothesis, IV & DV operationalized, Design, Sampling method, Procedure, Controls, and Ethics**.",
          ],
          commonMistakes: [
            "Using **opportunity sampling** and claiming it is 'random'—random sampling requires every target member to have an equal chance of selection.",
            "Forgetting to **operationalize** variables (e.g., write 'score out of 20 on a word recall test' instead of just 'memory').",
          ],
          recap: [
            "Operationalized variables, bias controls, strict ethics, and cautious causal interpretation define rigorous psychological research.",
          ],
        },
        {
          title: "Exam Technique for Papers 1 & 2 (AO1, AO2, AO3)",
          body: "Psychology 0266 awards 51% of marks to **AO2 Application**—applying psychological concepts directly to novel everyday scenarios.",
          groups: [
            {
              subTitle: "Scoring Top Marks in Scenario & 8-Mark Questions",
              bullets: [
                "**AO2 Scenario Questions**: Name the exact person/detail from the stimulus scenario in every point—never write textbook definitions alone.",
                "**8-Mark Evaluation Questions**: Balance **AO1** (accurate theory), **AO2** (scenario link if present), and **AO3** (strengths, weaknesses, alternative theories, research evidence, methodological critique).",
              ],
            },
          ],
          examinerTips: [
            "In 8-mark questions, aim for two clear strengths and two clear weaknesses/comparisons using **GRAVE** or **validity/reliability/ethics/application** criteria.",
            "Double-check time allocation so the 30-mark Section D Research Methods section in Paper 1 receives ~35–40 minutes.",
          ],
          commonMistakes: [
            "Writing a pure AO1 essay with zero link to the named scenario character (caps marks severely).",
            "Describing research methods abstractly without explaining *why* a flaw reduces validity or reliability.",
          ],
          recap: [
            "Explicit scenario linking (AO2) and structured methodological evaluation (AO3) unlock Grade A* in Psychology 0266.",
          ],
        },
      ],
    },
  ],
};
