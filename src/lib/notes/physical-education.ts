import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE Physical Education (0413) 2027–2028 Syllabus Notes
 * Covers all 4 official units:
 * 1. Anatomy and physiology
 * 2. Health, fitness and training
 * 3. Skill acquisition and psychology
 * 4. Social, cultural and ethical influences
 * + Ch 5 Practical Coursework & Exam Mastery.
 * Strictly text-only with zero figures.
 */
export const PHYSICAL_EDUCATION: SubjectNotes = {
  id: "physical-education",
  name: "Physical Education (0413)",
  code: "0413",
  color: "bg-green-600",
  chapters: [
    {
      number: 1,
      title: "Anatomy and Physiology",
      section: "Syllabus Unit 1",
      topic: "Skeletal, Muscular, Respiratory, Circulatory Systems & Biomechanics",
      intro:
        "Unit 1 examines how the human body produces movement, delivers oxygen, and generates energy during physical activity. Candidates study bones, synovial joints, antagonistic muscle pairs, breathing mechanics, cardiac output, aerobic/anaerobic respiration, and lever systems.",
      subheadings: [
        {
          title: "Skeletal System, Joints & Muscular System",
          body: "Bones provide leverage and protection, synovial joints enable controlled motion, and antagonistic muscle pairs pull across joints.",
          groups: [
            {
              subTitle: "Skeleton, Synovial Joints & Movement Types",
              bullets: [
                "**Skeleton Functions**: Shape/support, movement (muscle attachment), protection (cranium, ribs), blood cell production (bone marrow), mineral storage (calcium/phosphorus).",
                "**Joint Types**: **Ball and socket** (hip, shoulder — wide range: flexion, extension, abduction, adduction, rotation, circumduction) vs **Hinge** (elbow, knee, ankle — flexion/extension; plantar/dorsiflexion at ankle).",
                "**Synovial Features**: **Articular cartilage** (reduces friction, absorbs shock), **synovial fluid** (lubricates), **ligaments** (bone-to-bone stability), **tendons** (muscle-to-bone force transfer).",
              ],
            },
            {
              subTitle: "Muscles, Contractions & Fibre Types",
              bullets: [
                "**Antagonistic Pairs**: **Agonist** (prime mover contracts, e.g., biceps in curl) vs **Antagonist** (relaxes, e.g., triceps); quadriceps/hamstrings at knee; gastrocnemius/tibialis anterior at ankle.",
                "**Contractions**: **Isotonic concentric** (muscle shortens), **isotonic eccentric** (muscle lengthens under tension), **isometric** (length unchanged, e.g., plank/handstand).",
                "**Muscle Fibres**: **Type I (slow-twitch)** = high myoglobin/mitochondria, fatigue-resistant (marathon); **Type IIa / IIx (fast-twitch)** = rapid, high-force, anaerobic, fatigue quickly (100 m sprint).",
              ],
            },
          ],
          examinerTips: [
            "Always name the **joint**, the **movement occurring**, the **agonist**, and the **antagonist** when analyzing a sporting action (e.g., kicking a ball: knee extension, quadriceps = agonist, hamstrings = antagonist).",
            "Do not confuse **ligaments** (bone-to-bone) with **tendons** (muscle-to-bone).",
          ],
          commonMistakes: [
            "Saying muscles 'push' bones—muscles can ONLY pull when contracting.",
            "Confusing **abduction** (moving limb *away* from midline) with **adduction** (moving limb *toward* midline).",
          ],
          recap: [
            "Synovial joints, antagonistic muscle pairs, and slow/fast-twitch fibres coordinate every sporting movement.",
          ],
        },
        {
          title: "Respiratory, Circulatory Systems, Energy & Levers",
          body: "Cardiorespiratory transport fuels aerobic and anaerobic respiration, while lever classes govern mechanical advantage.",
          groups: [
            {
              subTitle: "Breathing, Heart & Energy Systems",
              bullets: [
                "**Mechanics of Breathing**: Inhalation (diaphragm flattens, external intercostals lift ribs -> ↑ thoracic volume -> ↓ pressure -> air enters); **tidal volume**, **minute ventilation**, **vital capacity**, **residual volume**.",
                "**Circulatory System**: **Cardiac Output ($Q$) = Heart Rate ($HR$) × Stroke Volume ($SV$)**; arteries (thick elastic walls), veins (valves), capillaries (one-cell-thick gas exchange).",
                "**Aerobic vs Anaerobic & EPOC**: Aerobic (glucose + O₂ -> CO₂ + H₂O + energy, endurance); Anaerobic (glucose -> **lactic acid** + energy, sprints -> causes fatigue/cramp, repaid via **EPOC / oxygen debt** after exercise).",
              ],
            },
            {
              subTitle: "Biomechanics: Levers & Force",
              bullets: [
                "**Lever Classes (1st, 2nd, 3rd)**: 1st (Fulcrum in middle: neck nodding/triceps); 2nd (Load in middle: calf raise — high mechanical advantage); 3rd (Effort in middle: biceps curl — wide range/speed, most human limbs).",
              ],
            },
          ],
          examinerTips: [
            "Use the simple mnemonic **FLE 1-2-3** (what sits in the *middle*: 1st = Fulcrum, 2nd = Load, 3rd = Effort) to identify every lever diagram instantly.",
            "When explaining **EPOC (oxygen debt)**, state that extra oxygen taken in after intense exercise breaks down lactic acid into CO₂ and water, restores ATP/PC, and re-oxygenates myoglobin.",
          ],
          commonMistakes: [
            "Saying the heart pumps faster *only*—during exercise both **heart rate** AND **stroke volume** increase to raise cardiac output.",
            "Confusing **tidal volume** (normal breath ~500 mL) with **vital capacity** (maximum air exhaled after maximum inhale).",
          ],
          recap: [
            "Cardiorespiratory transport, aerobic/anaerobic pathways, and FLE lever mechanics power human athletic performance.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Health, Fitness and Training",
      section: "Syllabus Unit 2",
      topic: "Health & Fitness Components, Principles of Training, Methods & Diet",
      intro:
        "Unit 2 distinguishes overall health (physical, mental, social well-being) from sport-specific fitness, examines fitness testing protocols, applies FITT and SPORT training principles, and connects nutrition and hydration to performance.",
      subheadings: [
        {
          title: "Components of Fitness, Testing & Training Principles",
          body: "Effective training programmes target specific fitness components and apply progressive overload safely.",
          groups: [
            {
              subTitle: "Health-Related & Skill-Related Fitness",
              bullets: [
                "**Health-Related**: Cardiovascular endurance (Multi-stage fitness / Cooper 12-min), muscular endurance (sit-up/press-up test), strength (handgrip dynamometer / 1RM), flexibility (sit-and-reach), body composition.",
                "**Skill-Related**: Agility (Illinois Agility), balance (standing stork), coordination (alternate hand wall toss), power (vertical jump), reaction time (ruler drop), speed (30 m sprint).",
                "**Principles (SPORT & FITT)**: **Specificity**, **Progression**, **Overload** (**Frequency, Intensity, Time, Type**), **Reversibility**, **Tedium**.",
              ],
            },
            {
              subTitle: "Training Methods & High-Altitude Training",
              bullets: [
                "**Methods**: **Continuous** (aerobic), **Fartlek** (speed play across terrains), **Interval** (work/rest bouts, aerobic or anaerobic), **Circuit** (varied stations), **Weight/Resistance** (sets/reps), **Plyometrics** (explosive power).",
                "**Altitude Training**: Low O₂ partial pressure stimulates **EPO** release -> more **red blood cells / haemoglobin** -> enhanced O₂ transport at sea level.",
              ],
            },
          ],
          examinerTips: [
            "Always match a fitness test to the exact component and justify why a specific athlete needs it (e.g., a netball centre needs *agility* for rapid dodging, tested via the Illinois Agility Run).",
            "Explain *how* to apply **progressive overload** using **FITT**—e.g., increase Frequency from 3 to 4 sessions/week or Intensity to 75% MHR.",
          ],
          commonMistakes: [
            "Confusing **muscular strength** (1RM maximal force) with **muscular endurance** (repeated contractions without fatigue) or **power** (Strength × Speed).",
            "Forgetting **warm-up** (raises muscle temp, synovial fluid, mental focus) and **cool-down** (flushes lactic acid, prevents blood pooling).",
          ],
          recap: [
            "Targeted fitness testing paired with SPORT/FITT principles ensures safe, measurable athletic adaptation.",
          ],
        },
        {
          title: "Diet, Nutrition, Hydration & Somatotypes",
          body: "Balanced macronutrients, micronutrients, and fluid intake sustain energy production, tissue repair, and thermoregulation.",
          groups: [
            {
              subTitle: "Nutrients & Energy Balance",
              bullets: [
                "**Macronutrients**: **Carbohydrates** (primary fast/glycogen energy, 55–60%), **Fats** (slow-release aerobic fuel, insulation), **Proteins** (muscle growth & tissue repair).",
                "**Micronutrients, Fibre & Water**: Vitamins/minerals (calcium for bones, iron for haemoglobin), fibre (bowel health), water (thermoregulation via sweat, blood plasma volume — prevents dehydration fatigue).",
                "**Somatotypes**: **Ectomorph** (lean/tall — high jump, marathon), **Mesomorph** (muscular/broad shoulders — swimming, rugby, sprinting), **Endomorph** (higher body fat — sumo, shot put).",
              ],
            },
          ],
          examinerTips: [
            "When explaining **carbohydrate loading** for marathon runners, note it maximizes **muscle and liver glycogen** stores before race day to delay fatigue ('hitting the wall').",
            "Connect **iron** directly to **haemoglobin** formation and O₂ transport.",
          ],
          commonMistakes: [
            "Saying protein is the main energy source for athletes—carbohydrates are the primary energy source; protein repairs muscle.",
            "Describing dehydration as just 'feeling thirsty'—explain how reduced blood plasma volume lowers stroke volume and increases core temperature.",
          ],
          recap: [
            "Appropriate macronutrient ratios, hydration, and somatotype alignment optimize energy availability and recovery.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Skill Acquisition and Psychology",
      section: "Syllabus Unit 3",
      topic: "Skill Classification, Information Processing, Stages of Learning, Feedback & Arousal",
      intro:
        "Unit 3 explores how performers learn, refine, and execute motor skills under competitive pressure. Candidates study skill continua, Welford's information-processing model, Fitts & Posner's learning stages, guidance, feedback, goal-setting (SMART), and arousal theories.",
      subheadings: [
        {
          title: "Skill Continua, Stages of Learning & Feedback",
          body: "Classifying skills determines how coaches structure practice, guidance, and feedback.",
          groups: [
            {
              subTitle: "Skill Classification & Learning Stages",
              bullets: [
                "**Continua**: **Basic vs Complex**; **Open** (environment unpredictable, e.g., rugby pass) vs **Closed** (stable environment, e.g., free throw); **Self-paced** vs **Externally-paced**; **Gross** vs **Fine**.",
                "**Stages of Learning**: **Cognitive** (beginner, many errors, needs visual demonstrations), **Associative** (practising/refining, uses internal feedback), **Autonomous** (automatic, minimal conscious thought, focuses on tactics).",
                "**Guidance & Feedback**: **Visual, Verbal, Manual, Mechanical** guidance; **Intrinsic vs Extrinsic**, **Knowledge of Results (KR)** vs **Knowledge of Performance (KP)**, positive vs negative.",
              ],
            },
          ],
          examinerTips: [
            "Position skills along a continuum rather than rigidly one extreme—e.g., a tennis serve is mostly **closed** and **self-paced**, whereas a rally forehand is **open** and **externally-paced**.",
            "Match feedback to the learner's stage: **cognitive** learners need concise **positive extrinsic** feedback and visual demos; **autonomous** learners benefit from detailed technical **KP** and intrinsic feel.",
          ],
          commonMistakes: [
            "Confusing **KR** (the outcome/score: 'the ball went in') with **KP** (technique quality: 'your elbow dropped on release').",
            "Giving complex verbal technical lectures to a cognitive beginner.",
          ],
          recap: [
            "Matching practice, guidance, and KP/KR feedback to skill type and learning stage accelerates skill mastery.",
          ],
        },
        {
          title: "Information Processing, Arousal, Motivation & Goal Setting",
          body: "Psychological readiness governs focus, emotional control, and consistency in high-stakes competition.",
          groups: [
            {
              subTitle: "Psychology of Performance",
              bullets: [
                "**Information Processing**: **Input** (sensory cues) -> **Decision-Making** (selective attention, STM/LTM) -> **Output** (muscular action) -> **Feedback**.",
                "**Inverted-U Theory of Arousal**: Performance rises with arousal up to an **optimal point**, then drops if over-aroused (anxiety/tension); optimal arousal is lower for fine skills (archery) and higher for gross skills (rugby tackle).",
                "**Motivation & Personality**: **Intrinsic** (enjoyment/pride — longer-lasting) vs **Extrinsic** (medals/money); **Introvert** (calm, individual precision sports) vs **Extrovert** (team, high-arousal sports).",
                "**SMART Goals**: **S**pecific, **M**easurable, **A**chievable, **R**elevant, **T**ime-bound; plus anxiety-control (**mental rehearsal, deep breathing, positive self-talk**).",
              ],
            },
          ],
          examinerTips: [
            "When applying **Inverted-U Theory**, always link the sport's **skill nature** (fine/complex vs gross/simple) to its optimal arousal level.",
            "Use **SMART** letters accurately with a sporting example (e.g., 'shave 0.2 s off my 100 m PB within 8 weeks').",
          ],
          commonMistakes: [
            "Saying high arousal is always bad—high arousal helps gross strength tasks like weightlifting or tackling.",
            "Confusing **intrinsic motivation** with extrinsic trophies/praise.",
          ],
          recap: [
            "Selective attention, SMART goals, intrinsic drive, and arousal regulation sustain peak mental performance.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Social, Cultural and Ethical Influences",
      section: "Syllabus Unit 4",
      topic: "Participation Barriers, Media & Sponsorship, Global Events, Drugs & Sportsmanship",
      intro:
        "Unit 4 examines the wider society surrounding sport: factors affecting grassroots participation, the Golden Triangle of sport/media/sponsorship, hosting mega-events like the Olympics, performance-enhancing drugs (PEDs), technology, and sportsmanship.",
      subheadings: [
        {
          title: "Participation, Media, Sponsorship & Global Events",
          body: "Access to sport depends on socioeconomic, cultural, and commercial forces.",
          groups: [
            {
              subTitle: "Social Access & Commercialization",
              bullets: [
                "**Participation Factors**: Age, gender, disability, ethnicity, socioeconomic cost, local facilities, and role models; initiatives improve access via adapted equipment, women-only sessions, and subsidized clubs.",
                "**The Golden Triangle**: Sport provides content -> **Media** broadcasts to millions -> **Sponsors** fund events/athletes for brand exposure (benefits: funding, prize money; drawbacks: schedule changes, pressure, withdrawal risk).",
                "**Global Events (Olympics/World Cup)**: Pros (infrastructure, tourism, national pride, participation inspiration) vs Cons (debt/cost, white-elephant stadiums, displacement, security strain).",
              ],
            },
          ],
          examinerTips: [
            "In 6-mark questions on sponsorship or global events, always present **balanced advantages and disadvantages** for athletes, spectators, and hosts.",
            "Explain *both* sides of media coverage—positive (raises profile of minority/women's sports) and negative (bias toward top male leagues, intrusive scrutiny).",
          ],
          commonMistakes: [
            "Listing only benefits of hosting the Olympic Games without evaluating financial debt or underused venues.",
            "Confusing **amateur** (unpaid) with **professional** (paid) athletes.",
          ],
          recap: [
            "Sport participation, media-sponsorship cycles, and mega-events bring major economic opportunities alongside ethical and financial tensions.",
          ],
        },
        {
          title: "PEDs, Ethics, Sportsmanship & Technology",
          body: "Fair play, athlete safety, and officiating technology protect the integrity of competitive sport.",
          groups: [
            {
              subTitle: "Doping, Fair Play & Technology",
              bullets: [
                "**Performance-Enhancing Drugs (PEDs)**: **Anabolic steroids** (muscle mass/aggression -> liver/heart damage), **Beta-blockers** (steady hands/lower HR for archery/shooting), **Stimulants** (alertness -> addiction/heart stress), **EPO / Blood doping** (more RBCs/O₂ -> blood clots/stroke).",
                "**Sportsmanship vs Gamesmanship**: **Sportsmanship** = fair, gracious adherence to rules/etiquette; **Gamesmanship** = bending rules to gain advantage (time-wasting, diving, sledging).",
                "**Technology**: VAR, Hawk-Eye, photo-finish cameras improve accuracy and coaching biomechanics, though high cost can widen inequality and slow game flow.",
              ],
            },
          ],
          examinerTips: [
            "Match each PED to a **specific sport** and a **specific health side-effect**—e.g., *anabolic steroids* for sprinters/weightlifters (risk: liver failure/infertility); *beta-blockers* for archers (risk: hypotension).",
            "Distinguish **gamesmanship** (technically within/bending rules, e.g., taking injury timeout to break opponent's rhythm) from outright **cheating** (breaking rules/doping).",
          ],
          commonMistakes: [
            "Writing that sprinters take beta-blockers—beta-blockers *lower* heart rate and reduce physical power, hurting sprinters while helping precision target sports.",
            "Ignoring the downsides of officiating technology (cost, flow interruption, human error in interpretation).",
          ],
          recap: [
            "Anti-doping enforcement, sportsmanship, and balanced technology preserve fairness and athlete welfare.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Practical Coursework (50%) & Paper 1 Exam Strategy (50%)",
      section: "Assessment & Exam Mastery",
      topic: "Component 2 Four-Activity Assessment, AOP & Paper 1 Extended Answers",
      intro:
        "Cambridge IGCSE Physical Education 0413 splits assessment evenly: 50% Paper 1 Theory (1 hour 45 minutes, 100 marks) and 50% Component 2 Practical Coursework across four physical activities from at least two categories.",
      subheadings: [
        {
          title: "Component 2 Practical Coursework (50%)",
          body: "Candidates are assessed on technical skill execution, tactical application in full competitive contexts, and adherence to rules across four chosen sports.",
          groups: [
            {
              subTitle: "Maximizing Practical Marks",
              bullets: [
                "**Four Activities (Min 2 Categories)**: Choose from Games, Gymnastics, Dance, Athletics, Swimming, Outdoor/Adventurous, Combat; each marked out of 25.",
                "**Isolated Skills vs Competitive Application**: Demonstrate consistent core and advanced techniques under real match pressure, plus tactical positioning, decision-making, and communication.",
              ],
            },
          ],
          examinerTips: [
            "Pick four sports where you compete regularly at school or club level so tactical awareness and fitness show naturally on video evidence.",
            "Ensure filmed evidence captures clear, unedited competitive play where your jersey/bib is easily identifiable.",
          ],
          commonMistakes: [
            "Selecting four sports from the *same* category (e.g., all Games)—you MUST choose from at least two different syllabus categories.",
            "Practising skills in static drills without demonstrating them under opponent pressure.",
          ],
          recap: [
            "Consistent technical skill under full competitive pressure across four varied activities secures top Component 2 marks.",
          ],
        },
        {
          title: "Paper 1 Theory: Command Words & 6-Mark Extended Responses",
          body: "Understanding Cambridge command words (*State, Describe, Explain, Discuss*) turns anatomical and training knowledge into full marks.",
          groups: [
            {
              subTitle: "Command Word Precision",
              bullets: [
                "**State / Identify**: Crisp 1-word or 1-phrase answer (do not waste time writing essays for 1-mark questions).",
                "**Describe**: State *what* happens (e.g., movement at the joint or graph trend).",
                "**Explain**: Give the *how/why* reason ('...because...', '...so that...').",
                "**Discuss / Evaluate (6 marks)**: Present developed points on both sides (pros/cons or multiple factors) linked explicitly to the named sport/athlete.",
              ],
            },
          ],
          examinerTips: [
            "Whenever a Paper 1 question names a specific sport (e.g., 'in basketball' or 'for a 400 m runner'), anchor EVERY point in that sport—generic answers lose application marks.",
            "In 6-mark questions, aim for 3–4 well-developed PEEL points covering both sides where appropriate.",
          ],
          commonMistakes: [
            "Giving generic textbook definitions without applying them to the sport named in the prompt.",
            "Writing two variations of the exact same point for a 2-mark question.",
          ],
          recap: [
            "Sport-specific application, precise command-word responses, and balanced 6-mark evaluations unlock Grade A* on Paper 1.",
          ],
        },
      ],
    },
  ],
};
