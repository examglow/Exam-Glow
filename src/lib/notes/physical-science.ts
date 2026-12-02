import type { SubjectNotes, Chapter } from "./types";

/**
 * Cambridge IGCSE Physical Science (0652) 2025–2026 Syllabus Notes
 * Core (Papers 1, 3) and Extended (Papers 2, 4) tiers covering Chemistry (C1–C12) and Physics (P1–P5).
 * Strictly text-only with zero figures.
 */

const CORE_CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: "Chemistry C1–C4: Matter, Atoms, Bonding & Stoichiometry (Core)",
    section: "Chemistry — Core",
    topic: "Kinetic Theory, Separation, Atomic Structure, Ionic/Covalent Bonding & Formulae",
    intro:
      "Chapters 1–3 cover the Chemistry section (C1–C12) of Physical Science 0652 at Core tier. Chapter 1 introduces particle arrangement, separation techniques (filtration, distillation, chromatography), atomic structure, isotopes, ionic/covalent bonding, and basic chemical equations.",
    subheadings: [
      {
        title: "States of Matter, Separation & Atomic Structure (C1–C3)",
        body: "Particle spacing, motion, and electrostatic attraction explain phase changes, purity checks, and atomic bonding.",
        groups: [
          {
            subTitle: "Core Chemistry Foundations",
            bullets: [
              "**States of Matter**: Solids (fixed lattice, vibrate), Liquids (touching, slide), Gases (far apart, rapid random motion); diffusion faster for lighter particles and higher temperature.",
              "**Separation & Purity**: Pure substances melt/boil at sharp fixed temperatures; **chromatography** ($R_f = \frac{\text{distance moved by spot}}{\text{distance moved by solvent}}$), simple/fractional distillation, filtration, crystallization.",
              "**Atoms & Bonding**: Protons ($+1$, mass $1$), Neutrons ($0$, mass $1$), Electrons ($-1$, shells $2,8,8$); **Isotopes** (same protons, different neutrons); **Ionic** (electron transfer metal -> non-metal, high m.p.) vs **Simple Covalent** (shared pairs, low m.p.).",
            ],
          },
        ],
        examinerTips: [
          "State **both** parts of the **isotope** definition: same number of *protons*, different number of *neutrons*.",
          "Explain low melting points of simple molecular covalent substances via **weak intermolecular forces** (never say covalent bonds break during boiling!).",
        ],
        commonMistakes: [
          "Saying covalent bonds break when water or CO₂ boils.",
          "Putting the chromatography baseline in ink instead of pencil (ink dissolves in the solvent).",
        ],
        recap: [
          "Particle kinetics, sharp melting/boiling points, and ionic vs covalent bonding anchor C1–C3 Core.",
        ],
      },
      {
        title: "Word/Symbol Equations & Relative Masses (C4)",
        body: "Balancing chemical equations conserves atoms and enables formula mass calculations.",
        groups: [
          {
            subTitle: "Core Stoichiometry",
            bullets: [
              "**Formulae & Equations**: Writing word and balanced symbol equations with state symbols $(s), (l), (g), (aq)$.",
              "**Relative Atomic & Formula Mass ($A_r, M_r$)**: Sum of $A_r$ values in a formula (e.g., $M_r(\text{H}_2\text{O}) = 2(1) + 16 = 18$).",
            ],
          },
        ],
        examinerTips: [
          "Never change subscript numbers inside a chemical formula to balance an equation—only change large coefficients in front.",
          "Check state symbols: solutions dissolved in water are $(aq)$, pure liquids like $\text{H}_2\text{O}$ are $(l)$.",
        ],
        commonMistakes: [
          "Writing $\text{H}_2\text{O}_2$ instead of $2\text{H}_2\text{O}$ when balancing oxygen.",
          "Forgetting diatomic elements ($\text{H}_2, \text{N}_2, \text{O}_2, \text{F}_2, \text{Cl}_2, \text{Br}_2, \text{I}_2$).",
        ],
        recap: [
          "Balanced equations and $M_r$ calculations prepare Core candidates for quantitative reactions.",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Chemistry C5–C8: Electrolysis, Energetics, Acids & Periodic Table (Core)",
    section: "Chemistry — Core",
    topic: "Electrolysis, Exo/Endothermic, Acids/Bases/Salts, Periodic Trends & Tests",
    intro:
      "Chapter 2 covers electrical decomposition of molten/aqueous electrolytes, exothermic vs endothermic energy changes, reaction rates, pH and salt preparation, and Periodic Table group trends.",
    subheadings: [
      {
        title: "Electrolysis, Energetics & Rates (C5–C6)",
        body: "Ions migrate to opposite electrodes during electrolysis, while collision frequency governs reaction rate.",
        groups: [
          {
            subTitle: "Core Electrolysis & Reaction Rates",
            bullets: [
              "**Electrolysis**: Cation ($+$) moves to **cathode ($-$)**; Anion ($-$) moves to **anode ($+$)**; molten $\text{PbBr}_2$ gives lead at cathode and bromine at anode; concentrated $\text{NaCl}(aq)$ gives $\text{H}_2$ (cathode) and $\text{Cl}_2$ (anode).",
              "**Exothermic vs Endothermic**: Exothermic releases heat (temp rises, e.g., combustion/neutralization); Endothermic absorbs heat (temp drops, e.g., thermal decomposition).",
              "**Rates**: Increase with higher **temperature**, **concentration**, **surface area** (powder vs lumps), or **catalyst** (lowers activation energy).",
            ],
          },
        ],
        examinerTips: [
          "Use **PANIC**: **P**ositive **A**node, **N**egative **I**s **C**athode.",
          "Explain rate increases clearly using **more frequent collisions** between particles.",
        ],
        commonMistakes: [
          "Saying electrons flow through the electrolyte—**ions** carry charge through the liquid, while **electrons** flow through the external wire.",
          "Confusing exothermic (surroundings get hotter) with endothermic (surroundings get cooler).",
        ],
        recap: [
          "Ion migration at electrodes, energy transfer direction, and collision-rate factors explain C5–C6 Core.",
        ],
      },
      {
        title: "Acids, Bases, Salts & Periodic Table (C7–C8)",
        body: "Neutralization forms salts, while Group I, VII, and VIII properties reflect outer-shell electrons.",
        groups: [
          {
            subTitle: "Acids & Periodic Trends",
            bullets: [
              "**Acids & Alkalis**: Acids ($\text{H}^+$, $\text{pH} < 7$); Alkalis (soluble bases, $\text{OH}^-$, $\text{pH} > 7$); Acid + Metal -> Salt + $\text{H}_2$; Acid + Base -> Salt + $\text{H}_2\text{O}$; Acid + Carbonate -> Salt + $\text{H}_2\text{O} + \text{CO}_2$.",
              "**Periodic Table**: **Group I** (soft, low density, float, react vigorously with water, reactivity increases down group); **Group VII Halogens** (diatomic non-metals, darker & less reactive down group, displacement); **Group VIII Noble Gases** (full outer shells, inert).",
            ],
          },
        ],
        examinerTips: [
          "Know gas tests cold: **H₂** (lit splint -> squeaky pop), **O₂** (glowing splint -> relights), **CO₂** (limewater -> milky), **Cl₂** (damp litmus -> bleached).",
          "Remember Group I reactivity increases *down* the group, whereas Group VII reactivity increases *up* the group.",
        ],
        commonMistakes: [
          "Saying Acid + Carbonate produces only salt and water—it also produces **CO₂ gas** (effervescence).",
          "Writing that Group VIII noble gases are reactive.",
        ],
        recap: [
          "Acid–base reactions, gas tests, and opposite Group I/VII reactivity trends anchor C7–C8 Core.",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Chemistry C9–C12: Metals, Air/Water, Carbonates & Organics (Core)",
    section: "Chemistry — Core",
    topic: "Reactivity Series, Extraction, Rusting, Greenhouse Gases, Limestone & Alkanes/Alkenes",
    intro:
      "Chapter 3 completes Core Chemistry: metallic bonding, reactivity series, iron extraction, rust prevention, water treatment, air pollutants, limestone/lime cycles, and basic hydrocarbons (alkanes, alkenes, fractional distillation).",
    subheadings: [
      {
        title: "Metals, Air, Water & Carbonates (C9–C11)",
        body: "Metal extraction depends on reactivity relative to carbon, while atmospheric gases and limestone drive industrial and environmental chemistry.",
        groups: [
          {
            subTitle: "Metals, Pollutants & Limestone",
            bullets: [
              "**Reactivity & Extraction**: K, Na, Ca, Mg, Al (extracted by **electrolysis**); Zn, Fe, Cu (below carbon -> reduced by **carbon** in blast furnace, e.g., hematite reduced by $\text{CO}$); alloys (brass, steel) are harder because different-sized atoms disrupt layers.",
              "**Rusting**: Iron + **oxygen** + **water** -> hydrated iron(III) oxide; prevented by painting, oiling, galvanizing (zinc coating).",
              "**Air & Water**: Clean dry air (~78% $\text{N}_2$, 21% $\text{O}_2$, 1% Ar/CO₂); pollutants (**CO** toxic, **SO₂** acid rain, **NOₓ** acid rain/smog); greenhouse gases (**CO₂, CH₄**); water treatment (filtration + chlorination).",
              "**Carbonates**: Thermal decomposition of limestone ($\text{CaCO}_3 \to \text{CaO} + \text{CO}_2$); slaked lime $\text{Ca(OH)}_2$ neutralizes acidic soil.",
            ],
          },
        ],
        examinerTips: [
          "Explain why alloys are harder than pure metals using exact particle language: **different-sized atoms** distort the regular layers, making it harder for layers to **slide**.",
          "State *both* **oxygen AND water** when asked what is required for iron to rust.",
        ],
        commonMistakes: [
          "Saying pure iron is stronger than steel—steel (an alloy) is much harder.",
          "Confusing **CO** (carbon monoxide: binds haemoglobin, toxic) with **CO₂** (greenhouse gas).",
        ],
        recap: [
          "Reactivity-based extraction, rust prevention, clean water/air chemistry, and limestone decomposition cover C9–C11.",
        ],
      },
      {
        title: "Organic Chemistry Basics (C12 Core)",
        body: "Fractional distillation separates crude oil into useful fuels, while bromine water distinguishes saturated alkanes from unsaturated alkenes.",
        groups: [
          {
            subTitle: "Fuels, Alkanes & Alkenes",
            bullets: [
              "**Fractional Distillation**: Separates crude oil by **boiling point** (refinery gas, gasoline, kerosene, diesel, bitumen — chains get longer, darker, more viscous, higher b.p. downward).",
              "**Alkanes ($C_nH_{2n+2}$)**: Saturated single C–C bonds (methane, ethane, propane, butane); unreactive except complete/incomplete combustion.",
              "**Alkenes ($C_nH_{2n}$)**: Unsaturated $C=C$ double bond (ethene); produced by **cracking** long alkanes; **decolorizes orange bromine water**.",
            ],
          },
        ],
        examinerTips: [
          "Always state the exact colour change for the alkene test: **orange/brown bromine water turns colourless** (never say 'clear'!).",
          "Remember **cracking** converts long, less useful alkanes into shorter, high-demand alkanes + **alkenes**.",
        ],
        commonMistakes: [
          "Saying bromine water turns 'clear' instead of **colourless**.",
          "Calling alkanes unsaturated—alkanes are **saturated** (single bonds only).",
        ],
        recap: [
          "Fractional distillation, cracking, and the bromine water test define Core Organic Chemistry.",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Physics P1–P2: Mechanics & Thermal Physics (Core)",
    section: "Physics — Core",
    topic: "Motion, Mass/Weight, Density, Forces, Energy, Pressure & Thermal Transfer",
    intro:
      "Chapters 4–6 cover the Physics section (P1–P5) of Physical Science 0652 at Core tier. Chapter 4 examines speed/acceleration graphs, mass vs weight, density, moments, energy conservation, pressure, and conduction/convection/radiation.",
    subheadings: [
      {
        title: "General Physics: Motion, Forces, Density & Energy (P1)",
        body: "Quantifying motion, gravitational weight, moments, and energy conservation.",
        groups: [
          {
            subTitle: "Core Mechanics",
            bullets: [
              "**Motion & Graphs**: $v = \frac{d}{t}$; distance–time gradient = speed; speed–time gradient = acceleration, area under graph = distance.",
              "**Mass, Weight & Density**: $W = mg$ ($g \approx 10\text{ N/kg}$ on Earth); $\rho = \frac{m}{V}$ (regular solids or displacement can).",
              "**Forces & Moments**: Resultant force changes speed/direction; Hooke's Law extension $\propto$ load up to limit of proportionality; $\text{Moment} = F \times d_\perp$ (equilibrium: clockwise = anticlockwise moments).",
              "**Energy & Work**: $W = Fd$, $P = \frac{E}{t}$; renewable vs non-renewable energy resources.",
            ],
          },
        ],
        examinerTips: [
          "Distinguish **mass** (amount of matter in kg, constant everywhere) from **weight** (gravitational force in N, changes with $g$).",
          "Always use **perpendicular** distance from the pivot when calculating moments.",
        ],
        commonMistakes: [
          "Finding distance from a distance–time graph by calculating area instead of reading the y-axis.",
          "Using grams and cm³ when an answer asks for kg/m³ without converting.",
        ],
        recap: [
          "Motion graphs, $W = mg$, density, moments, and energy conservation form Core Mechanics.",
        ],
      },
      {
        title: "Thermal Physics & Heat Transfer (P2)",
        body: "Particle motion explains gas pressure, thermal expansion, and the three modes of heat transfer.",
        groups: [
          {
            subTitle: "Core Thermal Physics",
            bullets: [
              "**Gas Pressure & Evaporation**: Gas molecules collide with container walls creating pressure (increases with temperature); **evaporation** cools a liquid as highest-energy molecules escape from the surface.",
              "**Thermal Transfer**: **Conduction** (lattice vibration + free electrons in metals); **Convection** (warm fluid expands, becomes less dense, rises); **Radiation** (infrared waves, works in vacuum; black/dull = best emitter/absorber, shiny/silver = best reflector).",
            ],
          },
        ],
        examinerTips: [
          "Explain convection clearly using density: fluid heats -> expands -> becomes **less dense** -> rises, while cooler denser fluid sinks.",
          "Remember **radiation** is the ONLY thermal transfer method that travels through a vacuum (like sunlight reaching Earth).",
        ],
        commonMistakes: [
          "Saying 'heat rises' without explaining that *warm fluid* rises because it expands and becomes *less dense*.",
          "Thinking shiny silver surfaces emit more heat—they are poor emitters and poor absorbers.",
        ],
        recap: [
          "Particle collisions, evaporative cooling, and conduction/convection/radiation govern thermal behaviour.",
        ],
      },
    ],
  },
  {
    number: 5,
    title: "Physics P3: Waves, Light & Sound (Core)",
    section: "Physics — Core",
    topic: "Wave Equation, Reflection, Refraction, EM Spectrum & Sound Waves",
    intro:
      "Chapter 5 covers transverse and longitudinal waves, reflection, refraction, converging lenses, the electromagnetic spectrum, and sound wave properties.",
    subheadings: [
      {
        title: "Waves, Light Optics & Electromagnetic Spectrum",
        body: "Waves transfer energy without transferring matter, obeying $v = f\lambda$.",
        groups: [
          {
            subTitle: "Core Wave & Light Properties",
            bullets: [
              "**Wave Basics**: **Transverse** (oscillations $\perp$ travel, e.g., light/water) vs **Longitudinal** (oscillations $\parallel$ travel with compressions/rarefactions, e.g., sound); $v = f\lambda$, $f = 1/T$.",
              "**Light**: **Reflection** ($i = r$); **Refraction** (bends toward normal entering denser medium as speed drops); **Converging lens** (focal length, real inverted vs virtual magnified image).",
              "**EM Spectrum**: Radio -> Micro -> Infrared -> Visible -> UV -> X-ray -> Gamma (frequency & energy increase, wavelength decreases; all travel at $3 \times 10^8\text{ m/s}$ in vacuum).",
            ],
          },
        ],
        examinerTips: [
          "Draw light rays carefully with **arrows** showing direction and a dashed **normal** perpendicular to the surface.",
          "Memorize the EM spectrum order from lowest to highest frequency: Radio, Micro, IR, Visible, UV, X-ray, Gamma.",
        ],
        commonMistakes: [
          "Measuring angles of incidence/refraction from the glass surface instead of from the **normal**.",
          "Saying EM waves travel at different speeds in a vacuum—they ALL travel at $3.0 \times 10^8\text{ m/s}$ in vacuum.",
        ],
        recap: [
          "$v = f\lambda$, normal-referenced reflection/refraction, and EM spectrum properties cover Core Waves.",
        ],
      },
      {
        title: "Sound Waves & Echoes",
        body: "Sound requires a medium, travels fastest in solids, and varies pitch with frequency and loudness with amplitude.",
        groups: [
          {
            subTitle: "Core Sound",
            bullets: [
              "**Human Audible Range**: $20\text{ Hz}$ to $20\,000\text{ Hz}$ (above $20\text{ kHz}$ = ultrasound).",
              "**Pitch & Loudness**: Higher **frequency** -> higher pitch; larger **amplitude** -> louder sound; speed in air $\approx 340\text{ m/s}$ (echoes use $d = \frac{vt}{2}$).",
            ],
          },
        ],
        examinerTips: [
          "Remember to divide by $2$ in echo/sonar calculations ($\text{distance} = \frac{\text{speed} \times \text{time}}{2}$) because sound travels there AND back.",
          "State clearly that sound cannot travel through a **vacuum** because it needs particles to vibrate.",
        ],
        commonMistakes: [
          "Forgetting the factor of $\frac{1}{2}$ in echo distance problems.",
          "Linking loudness to frequency instead of **amplitude**.",
        ],
        recap: [
          "Frequency sets pitch, amplitude sets loudness, and echoes measure distance via $2d = vt$.",
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Physics P4–P5: Electricity, Magnetism & Atomic Physics (Core)",
    section: "Physics — Core",
    topic: "Circuits, Ohm's Law, Safety, Electromagnetism, Radioactivity & Half-Life",
    intro:
      "Chapter 6 completes Core Physical Science with electric circuits, series vs parallel rules, electrical safety, magnetism/electromagnets, nuclear structure, $\alpha/\beta/\gamma$ radiation, and half-life.",
    subheadings: [
      {
        title: "Electricity, Circuits & Magnetism (P4)",
        body: "Current, potential difference, and resistance obey $V = IR$, while magnetic fields interact with currents.",
        groups: [
          {
            subTitle: "Core Electricity & Magnetism",
            bullets: [
              "**Current, Voltage & Resistance**: $I = Q/t$ (A), $V$ (V), $R = V/I$ ($\Omega$); **Series** (same $I$, $V$ splits, $R_T = R_1+R_2$) vs **Parallel** ($I$ splits, same $V$, lower combined $R$).",
              "**Safety**: Fuses (melt when current exceeds rating), circuit breakers, earthing metal cases, double insulation.",
              "**Magnetism**: Like poles repel, unlike attract; **electromagnets** (soft iron core + solenoid, controllable strength); basic **motor effect** and **transformer** concept.",
            ],
          },
        ],
        examinerTips: [
          "Remember ammeters connect in **series** and voltmeters connect in **parallel** across the component.",
          "Soft iron is used for **electromagnets** because it magnetizes and demagnetizes easily, whereas steel stays permanently magnetized.",
        ],
        commonMistakes: [
          "Saying resistance increases when resistors are added in parallel—parallel paths *lower* total resistance.",
          "Connecting a voltmeter in series.",
        ],
        recap: [
          "Series/parallel circuit rules, fuse safety, and soft-iron electromagnets form Core P4.",
        ],
      },
      {
        title: "Atomic & Nuclear Physics (P5 Core)",
        body: "Unstable nuclei emit alpha, beta, or gamma radiation randomly over a characteristic half-life.",
        groups: [
          {
            subTitle: "Core Radioactivity",
            bullets: [
              "**Nuclide Notation**: $_Z^A X$ ($Z$ = proton/atomic number, $A$ = nucleon/mass number).",
              "**Three Radiations**: **Alpha ($\alpha$)** ($^4_2\text{He}$, $+2$, high ionizing, stopped by paper); **Beta ($\beta^-$)** (fast electron, $-1$, medium ionizing, stopped by ~3–5 mm aluminium); **Gamma ($\gamma$)** (EM wave, $0$, weak ionizing, reduced by thick lead).",
              "**Half-Life**: Time for activity or number of undecayed nuclei to halve; remember to subtract **background radiation** first.",
            ],
          },
        ],
        examinerTips: [
          "Always subtract **background count rate** before halving counts in half-life calculations!",
          "Handle radioactive sources with tongs, lead-lined storage, and minimal exposure time.",
        ],
        commonMistakes: [
          "Forgetting to subtract background radiation before dividing by 2.",
          "Saying half-life means the sample completely disappears after two half-lives (25% remains!).",
        ],
        recap: [
          "Ionizing/penetration properties of $\alpha, \beta, \gamma$ and background-corrected half-life define Core P5.",
        ],
      },
    ],
  },
];

const EXTENDED_CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: "Chemistry C1–C4: Giant Structures, Bonding & Mole Stoichiometry (Extended)",
    section: "Chemistry — Extended",
    topic: "Giant Covalent Lattices, Metallic Bonding, Moles, Limiting Reactants & Titration",
    intro:
      "Extended Chemistry (0652) deepens C1–C4 with giant covalent structures (diamond, graphite, silicon(IV) oxide), metallic bonding, the Avogadro mole concept, empirical/molecular formulas, gas volumes ($24\text{ dm}^3$), and limiting reactants.",
    subheadings: [
      {
        title: "Giant Lattices, Alloys & Metallic Bonding (C3 Extended)",
        body: "Structure and bonding directly explain electrical conductivity, hardness, and melting points.",
        groups: [
          {
            subTitle: "Extended Bonding",
            bullets: [
              "**Giant Ionic Lattices**: Strong electrostatic attraction between oppositely charged ions in all directions; conduct ONLY when **molten or aqueous** (ions free to move).",
              "**Giant Covalent**: **Diamond** (each C bonded to 4 others, tetrahedral, very hard, non-conductor); **Graphite** (layers of C bonded to 3 others, **delocalized electrons** conduct electricity, weak forces between layers allow sliding); **SiO₂** (high m.p., hard).",
              "**Metallic Bonding**: Lattice of positive metal ions in a **sea of delocalized electrons** -> malleable (layers slide) and conducts electricity/heat.",
            ],
          },
        ],
        examinerTips: [
          "Never say ionic compounds conduct when molten because 'electrons move'—say **ions** are free to move; in metals and graphite, **delocalized electrons** move.",
          "Contrast diamond (4 bonds/C, rigid 3D) with graphite (3 bonds/C, delocalized electrons + sliding layers).",
        ],
        commonMistakes: [
          "Claiming covalent bonds break between graphite layers—only **weak intermolecular forces** between layers break.",
          "Confusing ions and electrons when explaining conductivity.",
        ],
        recap: [
          "Lattice geometry and mobile ions vs delocalized electrons explain physical properties of solids.",
        ],
      },
      {
        title: "The Mole, Gas Volumes & Titration Calculations (C4 Extended)",
        body: "Quantitative chemistry links mass, molar mass, solution concentration, and RTP gas volume.",
        groups: [
          {
            subTitle: "Extended Stoichiometry",
            bullets: [
              "**Core Mole Equations**: $n = \frac{m}{M_r}$; $n = c \times V(\text{dm}^3)$; $n = \frac{V(\text{dm}^3)}{24}$ at RTP; Avogadro constant $6.02 \times 10^{23}\text{ mol}^{-1}$.",
              "**Empirical & Molecular Formulae**: Divide mass/% by $A_r$ -> divide by smallest ratio -> scale to $M_r$.",
              "**Limiting Reactant & % Yield**: Compare mole ratios to identify which reactant runs out first; $\%\text{ yield} = \frac{\text{actual}}{\text{theoretical}} \times 100\%$.",
            ],
          },
        ],
        examinerTips: [
          "Always convert solution volumes from $\text{cm}^3$ to $\text{dm}^3$ by dividing by $1000$ before using $n = cV$.",
          "Show clear mole-ratio steps for full method marks even if a later arithmetic slip occurs.",
        ],
        commonMistakes: [
          "Forgetting to divide $\text{cm}^3$ by $1000$ in concentration and gas volume ($24\,000\text{ cm}^3$) calculations.",
          "Using the excess reactant instead of the **limiting reactant** to calculate product mass.",
        ],
        recap: [
          "Mole conversions ($m/M_r$, $cV$, $V/24$) and limiting-reactant ratios solve Extended Stoichiometry.",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Chemistry C5–C8: Redox, Bond Energies, Equilibrium & Salt Prep (Extended)",
    section: "Chemistry — Extended",
    topic: "Half-Equations, Bond Enthalpies, Reversible Equilibrium & Titration/Precipitation",
    intro:
      "Extended C5–C8 adds electrode half-equations, oxidation-number redox, bond energy calculations ($\Delta H$), collision energy/activation energy, Le Chatelier's principle in reversible reactions, and soluble/insoluble salt preparation.",
    subheadings: [
      {
        title: "Electrode Half-Equations, Bond Energies & Equilibrium (C5–C6)",
        body: "Electron transfer at electrodes, bond-breaking vs bond-making energetics, and dynamic equilibrium shifts.",
        groups: [
          {
            subTitle: "Extended Electrochemistry & Energetics",
            bullets: [
              "**Half-Equations & OILRIG**: Cathode **reduction** ($\text{Cu}^{2+} + 2e^- \to \text{Cu}$ or $2\text{H}^+ + 2e^- \to \text{H}_2$); Anode **oxidation** ($2\text{Cl}^- \to \text{Cl}_2 + 2e^-$ or $4\text{OH}^- \to \text{O}_2 + 2\text{H}_2\text{O} + 4e^-$).",
              "**Bond Energies**: $\Delta H = \sum(\text{bonds broken}) - \sum(\text{bonds formed})$ (negative $\Delta H$ = exothermic; positive $\Delta H$ = endothermic).",
              "**Dynamic Equilibrium**: Forward rate $=$ reverse rate in a closed system; increasing temp shifts in endothermic direction; increasing pressure shifts to fewer gas moles.",
            ],
          },
        ],
        examinerTips: [
          "Remember **BEND–MEX**: **B**reaking bonds is **END**othermic ($+$); **M**aking bonds is **EX**othermic ($-$).",
          "Check **half-equations** balance for BOTH atoms and total electrical charge.",
        ],
        commonMistakes: [
          "Reversing the bond-energy formula to products minus reactants.",
          "Saying equilibrium stops moving—forward and reverse reactions continue at **equal rates**.",
        ],
        recap: [
          "Balanced redox half-equations, $\Delta H$ bond sums, and Le Chatelier shifts cover C5–C6 Extended.",
        ],
      },
      {
        title: "Oxides, Salt Preparation & Ion Identification (C7–C8)",
        body: "Selecting the correct salt synthesis route and identifying cations, anions, and transition metals.",
        groups: [
          {
            subTitle: "Extended Acids, Salts & Analysis",
            bullets: [
              "**Types of Oxides**: Basic (metal oxides), Acidic (non-metal oxides), **Amphoteric** ($\text{Al}_2\text{O}_3, \text{ZnO}$ — react with both acids and alkalis), Neutral ($\text{CO}, \text{H}_2\text{O}$).",
              "**Salt Preparation**: **Titration** (acid + alkali/soluble carbonate, e.g., NaCl); **Excess insoluble solid** (acid + insoluble metal/oxide/carbonate + filter/crystallize, e.g., $\text{CuSO}_4$); **Precipitation** (two aqueous solutions -> insoluble salt, e.g., $\text{AgCl}$, $\text{BaSO}_4$).",
              "**Transition Metals**: High density/m.p., **variable oxidation states**, **coloured compounds**, **catalysts** (Fe in Haber, $\text{V}_2\text{O}_5$ in Contact).",
            ],
          },
        ],
        examinerTips: [
          "Write ionic equations for precipitation by cancelling spectator ions (e.g., $\text{Ag}^+(aq) + \text{Cl}^-(aq) \to \text{AgCl}(s)$).",
          "Know flame tests and $\text{NaOH}/\text{NH}_3$ precipitates ($\text{Cu}^{2+}$ blue, $\text{Fe}^{2+}$ green, $\text{Fe}^{3+}$ red-brown, $\text{Zn}^{2+}$ white dissolving in excess).",
        ],
        commonMistakes: [
          "Trying to prepare sodium/potassium salts by excess solid filtration—Group I bases are soluble, so you must use **titration**.",
          "Forgetting to wash and dry precipitated insoluble salts in filter paper.",
        ],
        recap: [
          "Amphoteric oxides, matched salt-prep methods, and transition-metal properties define C7–C8 Extended.",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Chemistry C9–C12: Blast Furnace, Haber/Contact & Polymers (Extended)",
    section: "Chemistry — Extended",
    topic: "Redox in Blast Furnace, Al Extraction, Alcohols, Carboxylic Acids & Polymerization",
    intro:
      "Extended C9–C12 covers blast-furnace redox equations, aluminium extraction via molten cryolite, catalytic converters, alcohols/ethanoic acid, and addition vs condensation polymerization.",
    subheadings: [
      {
        title: "Metal Extraction & Atmospheric Redox (C9–C11)",
        body: "Industrial reduction of iron and aluminium ores alongside catalytic pollutant removal.",
        groups: [
          {
            subTitle: "Extended Extraction",
            bullets: [
              "**Blast Furnace**: $\text{C} + \text{O}_2 \to \text{CO}_2$; $\text{CO}_2 + \text{C} \to 2\text{CO}$; $\text{Fe}_2\text{O}_3 + 3\text{CO} \to 2\text{Fe} + 3\text{CO}_2$; limestone removes $\text{SiO}_2$ as calcium silicate **slag** ($\text{CaSiO}_3$).",
              "**Aluminium Extraction**: $\text{Al}_2\text{O}_3$ dissolved in molten **cryolite** (lowers m.p. to ~950 °C); cathode $\text{Al}^{3+} + 3e^- \to \text{Al}$; anode $2\text{O}^{2-} \to \text{O}_2 + 4e^-$ (carbon anodes burn to $\text{CO}_2$ and need replacing).",
              "**Catalytic Converters**: $2\text{CO} + 2\text{NO} \to 2\text{CO}_2 + \text{N}_2$.",
            ],
          },
        ],
        examinerTips: [
          "Always state *both* reasons cryolite is used: it **lowers the melting point** of $\text{Al}_2\text{O}_3$ (saving energy/cost) and improves conductivity.",
          "Remember carbon anodes in aluminium extraction must be replaced periodically because hot $\text{O}_2$ reacts with carbon to form $\text{CO}_2$.",
        ],
        commonMistakes: [
          "Saying cryolite acts as a catalyst—it acts as a **solvent** lowering operating temperature.",
          "Forgetting limestone's role in forming slag to remove acidic $\text{SiO}_2$ impurities.",
        ],
        recap: [
          "Blast-furnace slag formation, cryolite electrolysis, and catalytic converters complete C9–C11 Extended.",
        ],
      },
      {
        title: "Alcohols, Carboxylic Acids & Polymerization (C12 Extended)",
        body: "Functional groups ($-\text{OH}$, $-\text{COOH}$) and alkene/condensation polymerization.",
        groups: [
          {
            subTitle: "Extended Organic Chemistry",
            bullets: [
              "**Ethanol**: Produced by **hydration of ethene** (steam, $300\,^\circ\text{C}$, $60\text{ atm}$, $\text{H}_3\text{PO}_4$ catalyst — pure, continuous, non-renewable) or **fermentation** (yeast, $30–37\,^\circ\text{C}$, anaerobic, renewable sugar — batch, impure).",
              "**Carboxylic Acids & Esters**: Ethanol oxidized to ethanoic acid; weak acid; reacts with alcohols to form sweet-smelling **esters**.",
              "**Addition Polymerization**: Alkene monomers open $C=C$ double bonds to form long chains (poly(ethene), PVC) with **no by-product**; non-biodegradable.",
            ],
          },
        ],
        examinerTips: [
          "Compare hydration vs fermentation cleanly on **raw material (crude oil vs sugar), purity, rate, and process type (continuous vs batch)**.",
          "When drawing polymer repeat units, always extend the single C–C bonds **outside the brackets** with an $n$ subscript.",
        ],
        commonMistakes: [
          "Forgetting to remove the $C=C$ double bond inside an addition polymer repeat unit.",
          "Writing that fermentation works at $100\,^\circ\text{C}$ (yeast enzymes denature above ~40 °C!).",
        ],
        recap: [
          "Ethanol synthesis routes, weak carboxylic acids, and addition polymerization anchor C12 Extended.",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Physics P1–P2: Dynamics, Momentum, Energy & Gas Laws (Extended)",
    section: "Physics — Extended",
    topic: "Acceleration, F=ma, Momentum, KE/GPE, Pressure P=hρg & Specific Heat Capacity",
    intro:
      "Extended P1–P2 introduces vector resolution, terminal velocity, $F = ma$, conservation of momentum, kinetic/potential energy calculations ($\frac{1}{2}mv^2$, $mgh$), fluid pressure ($P = h\rho g$), Boyle's Law, and specific heat capacity.",
    subheadings: [
      {
        title: "Vectors, F=ma, Momentum & Work-Energy (P1 Extended)",
        body: "Quantifying forces, collisions, and mechanical energy transfers mathematically.",
        groups: [
          {
            subTitle: "Extended Mechanics",
            bullets: [
              "**Motion & Forces**: $a = \frac{v-u}{t}$; $F = ma$; **terminal velocity** (air resistance grows with speed until equal and opposite to weight -> $F_{\text{net}} = 0$, $a = 0$).",
              "**Momentum & Impulse**: $p = mv$; **Conservation of Momentum** ($m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$); Impulse $F\Delta t = \Delta p$ (airbags/crumple zones increase $\Delta t$ to reduce $F$).",
              "**Energy & Power**: $E_k = \frac{1}{2}mv^2$; $\Delta E_p = mg\Delta h$; Efficiency $= \frac{\text{useful output}}{\text{total input}} \times 100\%$; Liquid pressure $P = h\rho g$.",
            ],
          },
        ],
        examinerTips: [
          "Explain airbags and crumple zones via **impulse**: for the same change in momentum $\Delta p$, increasing collision duration $\Delta t$ reduces average impact force $F = \Delta p / \Delta t$.",
          "Watch signs in opposite-direction momentum collisions (assign $+x$ and $-x$ carefully).",
        ],
        commonMistakes: [
          "Saying 'no forces act' at terminal velocity—weight and drag are **equal and opposite** ($F_{\text{net}} = 0$).",
          "Forgetting to square $v$ in $E_k = \frac{1}{2}mv^2$.",
        ],
        recap: [
          "$F=ma$, momentum conservation, impulse safety, and $E_k/E_p$ calculations define P1 Extended.",
        ],
      },
      {
        title: "Boyle's Law, Specific Heat Capacity & Latent Heat (P2 Extended)",
        body: "Quantifying thermal energy needed to change temperature or break intermolecular bonds.",
        groups: [
          {
            subTitle: "Extended Thermal Physics",
            bullets: [
              "**Boyle's Law**: At constant temperature, $p_1 V_1 = p_2 V_2$ (halving volume doubles collision frequency with walls -> doubles pressure).",
              "**Specific Heat Capacity**: $E = mc\Delta T$ ($c$ = energy to raise $1\text{ kg}$ by $1\,^\circ\text{C}$).",
              "**Latent Heat**: Temperature stays constant during melting/boiling as thermal energy breaks intermolecular bonds rather than increasing average kinetic energy.",
            ],
          },
        ],
        examinerTips: [
          "When explaining why temperature stays flat on a heating curve during melting/boiling, state that energy is used to **overcome intermolecular forces** (increase potential energy), NOT kinetic energy.",
          "Check mass units ($\text{kg}$ vs $\text{g}$) match $c$ units ($\text{J/(kg }^\circ\text{C)}$).",
        ],
        commonMistakes: [
          "Saying temperature rises during boiling—for a pure substance, temperature remains constant until phase change finishes.",
          "Confusing specific heat capacity with latent heat.",
        ],
        recap: [
          "$p_1 V_1 = p_2 V_2$, $E = mc\Delta T$, and latent heat plateaus cover P2 Extended.",
        ],
      },
    ],
  },
  {
    number: 5,
    title: "Physics P3: Refractive Index, TIR, Lenses & Wave Diffraction (Extended)",
    section: "Physics — Extended",
    topic: "Snell's Law, Total Internal Reflection, Optical Fibres & Diffraction/Dispersion",
    intro:
      "Extended P3 applies Snell's Law ($n = \sin i / \sin r$), critical angle and Total Internal Reflection (TIR) in optical fibres, lens ray diagrams, dispersion, and wave diffraction.",
    subheadings: [
      {
        title: "Snell's Law, Total Internal Reflection & Diffraction",
        body: "Quantitative optics and wave spreading through gaps or past obstacles.",
        groups: [
          {
            subTitle: "Extended Waves & Optics",
            bullets: [
              "**Refractive Index & TIR**: $n = \frac{\sin i}{\sin r} = \frac{c}{v}$; **Critical angle** $\sin c = \frac{1}{n}$; **TIR** occurs when light travels from **denser to less dense** medium with $i > c$ (used in optical fibres for telecoms/endoscopes and periscope prisms).",
              "**Dispersion**: White light splits into ROYGBIV through a prism because violet has a shorter wavelength, slows down most, and refracts more than red.",
              "**Diffraction**: Waves spread out passing a gap or edge; maximum diffraction occurs when **gap width $\approx$ wavelength $\lambda$**.",
            ],
          },
        ],
        examinerTips: [
          "Always state **BOTH conditions** for Total Internal Reflection: (1) light travels from an optically **denser to a less dense** medium, AND (2) angle of incidence $i > \text{critical angle } c$.",
          "Note that in diffraction, wavelength, frequency, and speed **do not change**.",
        ],
        commonMistakes: [
          "Applying $n = \sin i / \sin r$ upside down when light exits glass into air (always put the **air angle** on top so $n > 1$!).",
          "Saying red light refracts more than violet—violet bends most.",
        ],
        recap: [
          "Snell's Law, both TIR conditions, and gap-matched diffraction define P3 Extended.",
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Physics P4–P5: Circuit Formulae, Transformers & Nuclear Decay (Extended)",
    section: "Physics — Extended",
    topic: "Potential Dividers, Power/Energy, Fleming's Left-Hand Rule, Transformers & Decay Equations",
    intro:
      "Extended P4–P5 covers parallel resistor calculations, electrical energy/power ($P = IV = I^2 R$, $E = IVt$), Fleming's Left-Hand Rule for motors, electromagnetic induction, step-up/down transformers ($V_p/V_s = N_p/N_s$), and balanced $\alpha/\beta$ nuclear decay equations.",
    subheadings: [
      {
        title: "Circuits, Motors, Induction & Transformers (P4 Extended)",
        body: "Quantitative circuit analysis and electromagnetic power transmission.",
        groups: [
          {
            subTitle: "Extended Electricity & Electromagnetism",
            bullets: [
              "**Circuits & Power**: $\frac{1}{R_T} = \frac{1}{R_1} + \frac{1}{R_2}$; $P = IV = I^2R = \frac{V^2}{R}$; $E = IVt$; **Potential Divider**: $V_{\text{out}} = V_{\text{in}} \times \frac{R_2}{R_1 + R_2}$ (with LDR/thermistor).",
              "**Motors & Induction**: **Fleming's Left-Hand Rule** (Thu**M**b = Motion, **F**irst = Field N->S, **S**econd = Current $+ \to -$); split-ring commutator reverses current every half-turn; **Electromagnetic induction** (induced e.m.f. opposes change — Lenz's Law).",
              "**Transformers**: $\frac{V_p}{V_s} = \frac{N_p}{N_s}$ and $V_p I_p = V_s I_s$ (100% efficient); high-voltage transmission lowers current ($I$), slashing $I^2R$ cable heat loss.",
            ],
          },
        ],
        examinerTips: [
          "Explain why electricity is transmitted at ultra-high voltage: stepping up voltage **reduces current ($I$)** for the same power ($P=IV$), which drastically cuts thermal power loss ($P_{\text{loss}} = I^2 R$) in cables.",
          "Check **Fleming's Left-Hand Rule** for motors vs **Right-Hand Rule** for generators.",
        ],
        commonMistakes: [
          "Forgetting to invert $\frac{1}{R_T}$ at the end of parallel resistor calculations.",
          "Saying a transformer works with direct current (DC)—it requires **alternating current (AC)** to produce a changing magnetic flux.",
        ],
        recap: [
          "$P=IV$, potential dividers, Fleming's rules, and high-voltage transformers anchor P4 Extended.",
        ],
      },
      {
        title: "Nuclear Decay Equations & Deflection (P5 Extended)",
        body: "Balancing nucleon and proton numbers across alpha and beta emissions and predicting field deflection.",
        groups: [
          {
            subTitle: "Extended Radioactivity",
            bullets: [
              "**Alpha Decay**: $_Z^A X \to _{Z-2}^{A-4} Y + _2^4 \text{He}$ (mass $-4$, atomic $-2$).",
              "**Beta-Minus Decay**: $_Z^A X \to _{Z+1}^A Y + _{-1}^0 e$ (neutron turns into proton + electron; mass unchanged, atomic $+1$).",
              "**Field Deflection**: $\alpha$ ($+2$, heavy) deflects slightly toward negative; $\beta^-$ ($-1$, light) deflects sharply toward positive; $\gamma$ ($0$) undeflected.",
            ],
          },
        ],
        examinerTips: [
          "Always check both top numbers ($A$) and bottom numbers ($Z$) sum identically on both sides of a nuclear equation.",
          "Remember $\beta^-$ deflects **more** than $\alpha$ in electric/magnetic fields because its mass is tiny (~1/7300 of $\alpha$).",
        ],
        commonMistakes: [
          "Decreasing $Z$ instead of increasing $Z$ by $+1$ during $\beta^-$ decay.",
          "Saying $\alpha$ deflects more than $\beta$ because it has $+2$ charge—its huge mass gives it far greater inertia.",
        ],
        recap: [
          "Balanced $\alpha/\beta$ equations and mass-dependent field deflection complete P5 Extended.",
        ],
      },
    ],
  },
];

export const PHYSICAL_SCIENCE_CORE: SubjectNotes = {
  id: "physical-science-core",
  name: "Physical Science (0652) — Core",
  code: "0652 Core",
  color: "bg-indigo-600",
  chapters: CORE_CHAPTERS,
};

export const PHYSICAL_SCIENCE_EXTENDED: SubjectNotes = {
  id: "physical-science",
  name: "Physical Science (0652)",
  code: "0652",
  color: "bg-indigo-600",
  chapters: EXTENDED_CHAPTERS,
};

export const PHYSICAL_SCIENCE = PHYSICAL_SCIENCE_EXTENDED;
