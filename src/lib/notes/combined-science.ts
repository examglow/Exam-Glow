import type { SubjectNotes, Chapter } from "./types";

/**
 * Cambridge IGCSE Combined Science (0653) 2028–2029 Syllabus Notes
 * Core (Papers 1, 3) and Extended (Papers 2, 4) tiers covering Biology (B1–B16), Chemistry (C1–C12), and Physics (P1–P5).
 * Strictly text-only with zero figures.
 */

const CORE_CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: "Biology B1–B8: Cells, Nutrition & Transport (Core)",
    section: "Biology — Core",
    topic: "MRS GREN, Cells, Diffusion/Osmosis, Biomolecules, Enzymes, Photosynthesis & Digestion",
    intro:
      "Core Biology B1–B8 covers the building blocks of life: characteristics of living organisms, plant/animal cell structure, diffusion and osmosis, food tests, enzyme temperature/pH curves, leaf photosynthesis, human balanced diet, and plant/root water uptake.",
    subheadings: [
      {
        title: "Cells, Movement, Biomolecules & Enzymes (B1–B5)",
        body: "Cell membranes regulate transport, while protein enzymes catalyze metabolic reactions.",
        groups: [
          {
            subTitle: "Core Cell Biology",
            bullets: [
              "**MRS GREN & Cells**: Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition; Animal (nucleus, cytoplasm, membrane, mitochondria, ribosomes) + Plant (+ cell wall, chloroplasts, large vacuole); Magnification $= \frac{\text{image}}{\text{actual}}$.",
              "**Diffusion & Osmosis**: Diffusion (net movement down concentration gradient); **Osmosis** (water molecules across a partially permeable membrane from high to low water potential).",
              "**Biomolecules & Enzymes**: Starch (**iodine** -> blue-black), Reducing sugar (**Benedict's** + heat -> brick-red), Protein (**biuret** -> purple), Fat (**ethanol emulsion** -> cloudy white); **Enzymes** are biological catalysts (optimum temp/pH; **denatured** by high heat/extreme pH).",
            ],
          },
        ],
        examinerTips: [
          "Never say enzymes are 'killed' at high temperatures—enzymes are proteins, not living cells, so they are **denatured** (active site changes shape).",
          "Convert $\text{mm}$ to $\mu\text{m}$ ($\times 1000$) before computing magnification.",
        ],
        commonMistakes: [
          "Forgetting heat is required for Benedict's test.",
          "Saying osmosis moves *solute* molecules instead of **water molecules**.",
        ],
        recap: [
          "Cell organelles, osmosis, food tests, and enzyme active-site denaturation anchor B1–B5 Core.",
        ],
      },
      {
        title: "Plant & Human Nutrition and Transport (B6–B8)",
        body: "Photosynthesis supplies carbohydrates for plants, while human digestion breaks polymers into absorbable monomers.",
        groups: [
          {
            subTitle: "Core Nutrition & Plant Transport",
            bullets: [
              "**Photosynthesis**: $6\text{CO}_2 + 6\text{H}_2\text{O} \to \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2$; **xylem** carries water/minerals up (transpiration), **phloem** transports sucrose/amino acids.",
              "**Human Diet & Digestion**: Balanced diet (carbs, fats, proteins, vitamins C/D, Fe/Ca, fibre, water); **amylase** (starch -> maltose/glucose), **protease** (protein -> amino acids), **lipase** (fats -> fatty acids + glycerol); **bile** emulsifies fats & neutralizes stomach acid.",
            ],
          },
        ],
        examinerTips: [
          "Clarify that **bile** is NOT an enzyme—it mechanically **emulsifies** fats into tiny droplets to increase surface area for lipase.",
          "Link root hair cells' large surface area directly to faster water absorption by osmosis.",
        ],
        commonMistakes: [
          "Saying bile digests fat chemically.",
          "Confusing xylem (water up) with phloem (sugars).",
        ],
        recap: [
          "Photosynthesis, xylem/phloem transport, and mechanical/chemical digestion cover B6–B8 Core.",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Biology B9–B16: Circulation, Respiration, Reproduction & Ecology (Core)",
    section: "Biology — Core",
    topic: "Heart, Immunity, Breathing, Aerobic/Anaerobic Respiration, Drugs, Reproduction & Ecosystems",
    intro:
      "Core Biology B9–B16 covers double circulation, white blood cells, gas exchange, respiration, antibiotics, human/plant reproduction, food chains, and human environmental impacts.",
    subheadings: [
      {
        title: "Transport in Animals, Gas Exchange, Respiration & Drugs (B9–B13)",
        body: "The heart pumps blood to lungs and body, delivering oxygen and glucose for cellular respiration.",
        groups: [
          {
            subTitle: "Core Animal Physiology",
            bullets: [
              "**Heart & Blood**: **Arteries** (thick muscular walls, high pressure), **Veins** (valves, low pressure), **Capillaries** (1-cell wall); **RBCs** (haemoglobin, no nucleus), **WBCs** (phagocytes/lymphocytes), **Platelets** (clotting).",
              "**Gas Exchange & Respiration**: Alveoli (large surface area, thin, moist, rich blood supply); **Aerobic** ($\text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 \to 6\text{CO}_2 + 6\text{H}_2\text{O}$); **Anaerobic** in muscle -> lactic acid; in yeast -> ethanol + $\text{CO}_2$.",
              "**Drugs**: **Antibiotics** treat bacterial infections only—ineffective against viruses.",
            ],
          },
        ],
        examinerTips: [
          "Always state that **antibiotics kill bacteria** and do NOT kill viruses (such as colds/flu).",
          "Name the four features making alveoli efficient: huge surface area, thin 1-cell walls, moist lining, steep concentration gradient.",
        ],
        commonMistakes: [
          "Saying veins carry *only* deoxygenated blood—the **pulmonary vein** carries oxygenated blood from lungs to left atrium.",
          "Using antibiotics for viral illnesses.",
        ],
        recap: [
          "Heart/blood vessels, alveoli, respiration equations, and antibiotic specificity anchor B9–B13 Core.",
        ],
      },
      {
        title: "Reproduction & Ecology (B14–B16)",
        body: "Sexual/asexual reproduction, food webs, carbon cycle, and human conservation.",
        groups: [
          {
            subTitle: "Core Reproduction & Ecosystems",
            bullets: [
              "**Reproduction**: Insect vs wind-pollinated flowers; human gametes (sperm/egg), fertilization in oviduct, placenta nutrient/gas exchange.",
              "**Ecology & Human Impact**: Sun -> producers -> consumers -> decomposers; **carbon cycle** (photosynthesis, respiration, combustion); **deforestation**, **eutrophication**, **greenhouse effect**.",
            ],
          },
        ],
        examinerTips: [
          "Compare **insect-pollinated** (bright petals, scent, nectar, sticky pollen) vs **wind-pollinated** (dull/small petals, feathery stigmas, light smooth pollen).",
          "Remember ~90% of energy is lost between trophic levels via respiration/heat and waste.",
        ],
        commonMistakes: [
          "Confusing **pollination** (pollen transfer) with **fertilization** (fusion of nuclei).",
          "Saying plants only photosynthesize—plants **respire 24 hours a day**.",
        ],
        recap: [
          "Flower/human reproduction, carbon cycling, and pollution impacts complete Core Biology.",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Chemistry C1–C6: Matter, Bonding, Electrochemistry & Rates (Core)",
    section: "Chemistry — Core",
    topic: "States, Atoms, Ionic/Covalent, Formulae, Electrolysis, Energetics & Rates",
    intro:
      "Core Chemistry C1–C6 covers kinetic particle theory, separation techniques, atomic structure, ionic and covalent bonding, simple equations, basic electrolysis, exothermic/endothermic reactions, and factors controlling reaction rate.",
    subheadings: [
      {
        title: "States, Atoms, Bonding & Equations (C1–C3)",
        body: "Atomic electron configurations explain ionic electron transfer and covalent sharing.",
        groups: [
          {
            subTitle: "Core C1–C3",
            bullets: [
              "**States & Purity**: Sharp melting/boiling point = pure; **chromatography** ($R_f$), distillation, filtration.",
              "**Atoms & Bonding**: Protons, neutrons, electrons; isotopes; **Ionic** (metal + non-metal, high m.p.) vs **Covalent** (non-metals sharing electrons, low m.p.).",
              "**Stoichiometry**: Balanced symbol equations and $M_r$ calculations.",
            ],
          },
        ],
        examinerTips: [
          "Explain covalent low boiling points using **weak intermolecular forces**, not covalent bond strength.",
          "Always count atoms on both sides of an equation after balancing.",
        ],
        commonMistakes: [
          "Saying ionic solids conduct electricity—they only conduct when **molten or dissolved**.",
          "Changing formula subscripts while balancing.",
        ],
        recap: [
          "Atomic structure, ionic vs covalent bonding, and balanced equations anchor C1–C3 Core.",
        ],
      },
      {
        title: "Electrolysis, Energetics & Rates (C4–C6)",
        body: "Electrical decomposition, heat release/absorption, and collision rate factors.",
        groups: [
          {
            subTitle: "Core C4–C6",
            bullets: [
              "**Electrolysis**: Positive ions -> **cathode (-)**; negative ions -> **anode (+)**; molten $\text{PbBr}_2$ and $\text{NaCl}(aq)$.",
              "**Energetics & Rates**: Exothermic (heat out) vs Endothermic (heat in); rates speed up with higher temperature, concentration, surface area, or catalyst.",
            ],
          },
        ],
        examinerTips: [
          "Use **PANIC** (Positive Anode, Negative Is Cathode) to never mix up electrodes.",
          "Link rate increases to **more frequent collisions**.",
        ],
        commonMistakes: [
          "Saying electrons travel through the solution—**ions** move in solution.",
          "Confusing exothermic with temperature drop.",
        ],
        recap: [
          "Electrode ion movement, energy signs, and collision rate cover C4–C6 Core.",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Chemistry C7–C12: Acids, Periodic Table, Metals & Organics (Core)",
    section: "Chemistry — Core",
    topic: "Acids/Bases, Group I/VII/VIII, Metals, Air/Water & Alkanes/Alkenes",
    intro:
      "Core Chemistry C7–C12 covers acids, alkalis, gas/ion tests, Periodic Table trends, metal reactivity and rusting, air pollutants, water treatment, fractional distillation, and alkanes vs alkenes.",
    subheadings: [
      {
        title: "Acids, Periodic Trends, Metals & Air/Water (C7–C11)",
        body: "Neutralization, group reactivity patterns, metal extraction, and atmospheric chemistry.",
        groups: [
          {
            subTitle: "Core C7–C11",
            bullets: [
              "**Acids & Gas Tests**: Acid + metal/base/carbonate; **H₂** pop, **O₂** relights splint, **CO₂** milky limewater.",
              "**Periodic Table**: Group I (soft, reactive down group); Group VII (halogens, less reactive down group); Group VIII (inert).",
              "**Metals & Environment**: Alloys harder than pure metals; iron rusts with **O₂ + water**; greenhouse gases (**CO₂, CH₄**), **SO₂** acid rain.",
            ],
          },
        ],
        examinerTips: [
          "Explain alloy hardness using **different-sized atoms** preventing layers from **sliding**.",
          "Remember Group I and Group VII reactivity go in **opposite** directions down the table.",
        ],
        commonMistakes: [
          "Omitting water or oxygen when stating conditions for rusting.",
          "Forgetting $\text{CO}_2$ effervescence in acid + carbonate.",
        ],
        recap: [
          "Acids, gas tests, opposite group trends, and metal/environmental chemistry anchor C7–C11.",
        ],
      },
      {
        title: "Organic Chemistry Basics (C12 Core)",
        body: "Crude oil separation, cracking, and the bromine water test for unsaturation.",
        groups: [
          {
            subTitle: "Core C12",
            bullets: [
              "**Fractional Distillation**: Separates crude oil by **boiling point**.",
              "**Alkanes vs Alkenes**: Alkanes ($C_nH_{2n+2}$, saturated); Alkenes ($C_nH_{2n}$, $C=C$ double bond, made by **cracking**, turn **orange bromine water colourless**).",
            ],
          },
        ],
        examinerTips: [
          "Write **orange to colourless** (never 'clear') for the alkene bromine water test.",
          "Know uses of key fractions (gasoline = cars, kerosene = jet fuel, bitumen = roads).",
        ],
        commonMistakes: [
          "Saying bromine water turns 'clear' instead of colourless.",
          "Mixing up saturated alkanes and unsaturated alkenes.",
        ],
        recap: [
          "Fractional distillation, cracking, and bromine water decolorization cover Core Organic Chemistry.",
        ],
      },
    ],
  },
  {
    number: 5,
    title: "Physics P1–P3: Mechanics, Thermal Physics & Waves (Core)",
    section: "Physics — Core",
    topic: "Motion, Density, Forces, Energy, Heat Transfer, Light & Sound",
    intro:
      "Core Physics P1–P3 covers speed/acceleration graphs, $W = mg$, density, moments, energy resources, thermal conduction/convection/radiation, wave properties, reflection/refraction, EM spectrum, and sound.",
    subheadings: [
      {
        title: "Motion, Forces, Energy & Thermal Transfer (P1–P2)",
        body: "Quantifying motion, equilibrium, energy efficiency, and heat transfer mechanisms.",
        groups: [
          {
            subTitle: "Core P1–P2",
            bullets: [
              "**Motion & Density**: $v = d/t$; speed–time area = distance; $W = mg$; $\rho = m/V$; $\text{Moment} = F \times d_\perp$.",
              "**Energy & Heat**: Conservation of energy; **conduction** (metals/free electrons), **convection** (warm less-dense fluid rises), **radiation** (IR in vacuum; black = best emitter/absorber).",
            ],
          },
        ],
        examinerTips: [
          "Explain convection via **expansion -> lower density -> rising**.",
          "Always state **perpendicular** distance in moment definitions.",
        ],
        commonMistakes: [
          "Confusing mass (kg) and weight (N).",
          "Reading area under a distance–time graph.",
        ],
        recap: [
          "Motion graphs, density, moments, and thermal transfer cover Core P1–P2.",
        ],
      },
      {
        title: "Waves, Light, EM Spectrum & Sound (P3)",
        body: "Wave speed, normal-referenced optics, EM uses, and echoes.",
        groups: [
          {
            subTitle: "Core P3",
            bullets: [
              "**Waves & Light**: $v = f\lambda$; reflection ($i=r$); refraction toward normal in denser glass; converging lens focal point.",
              "**EM & Sound**: Radio–Gamma order; sound $20–20\,000\text{ Hz}$, needs a medium, echo $d = vt/2$.",
            ],
          },
        ],
        examinerTips: [
          "Measure all light angles from the **normal**.",
          "Divide by 2 in echo calculations ($d = vt/2$).",
        ],
        commonMistakes: [
          "Measuring angles from the mirror/glass surface.",
          "Linking sound pitch to amplitude instead of **frequency**.",
        ],
        recap: [
          "Wave equation, normal optics, EM order, and echoes anchor Core P3.",
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Physics P4–P5: Electricity, Space/Atomic Physics & Exam Skills (Core)",
    section: "Physics — Core & Exam Mastery",
    topic: "Circuits, Safety, Magnetism, Radioactivity, Half-Life & Papers 1, 3, 5/6",
    intro:
      "Core Physics P4–P5 covers $V = IR$, series/parallel circuits, electrical safety, magnets/electromagnets, $\alpha/\beta/\gamma$ radiation, half-life, and exam strategy across Papers 1, 3, and 5/6.",
    subheadings: [
      {
        title: "Electricity, Magnetism & Radioactivity (P4–P5 Core)",
        body: "Circuit rules, safety fuses, electromagnets, and ionizing radiation properties.",
        groups: [
          {
            subTitle: "Core P4–P5",
            bullets: [
              "**Electricity**: $I = Q/t$, $R = V/I$; series ($I$ same, $V$ splits) vs parallel ($V$ same, $I$ splits, lower $R_T$); fuses & earthing.",
              "**Magnetism & Nuclear**: Electromagnets (soft iron core); $\alpha$ (paper), $\beta$ (Al), $\gamma$ (lead); half-life after subtracting background.",
            ],
          },
        ],
        examinerTips: [
          "Always subtract **background count** before calculating half-life.",
          "Remember parallel branches reduce total circuit resistance.",
        ],
        commonMistakes: [
          "Forgetting background subtraction in half-life.",
          "Putting voltmeters in series.",
        ],
        recap: [
          "Series/parallel rules, soft-iron electromagnets, and half-life cover Core P4–P5.",
        ],
      },
    ],
  },
];

const EXTENDED_CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: "Biology B1–B8: Ultrastructure, Active Transport, Limiting Factors & Translocation (Extended)",
    section: "Biology — Extended",
    topic: "Osmosis/Water Potential, Active Transport, Enzyme Kinetics, Limiting Factors & Phloem",
    intro:
      "Extended Biology B1–B8 deepens cellular biology with water-potential osmosis, active transport against concentration gradients, enzyme collision theory, limiting factors of photosynthesis, villus absorption, and xylem/phloem transport.",
    subheadings: [
      {
        title: "Water Potential, Active Transport & Enzyme Kinetics (B1–B5)",
        body: "Explaining membrane transport and enzyme curves with precise molecular terminology.",
        groups: [
          {
            subTitle: "Extended Cell Biology",
            bullets: [
              "**Osmosis & Water Potential**: Net water movement from **higher water potential** to **lower water potential**; plant cells become **turgid** in pure water vs **plasmolysed/flaccid** in concentrated sugar.",
              "**Active Transport**: Movement of ions/molecules **against** a concentration gradient using energy from **respiration** and carrier proteins (e.g., root hair nitrate uptake).",
              "**Enzyme Kinetics**: Higher temp -> more kinetic energy -> more **enzyme–substrate complexes** until optimum; beyond optimum, active site **denatures** irreversibly.",
            ],
          },
        ],
        examinerTips: [
          "Use **water potential** (not just 'water concentration') in Extended osmosis answers.",
          "Mention **respiration** as the energy source whenever defining active transport.",
        ],
        commonMistakes: [
          "Saying active transport uses 'energy from food' vaguely instead of **ATP/respiration**.",
          "Saying plant cells burst in pure water—the rigid **cellulose cell wall** prevents bursting.",
        ],
        recap: [
          "Water potential gradients, respiration-driven active transport, and enzyme–substrate complexes define B1–B5 Extended.",
        ],
      },
      {
        title: "Limiting Factors, Villi & Plant Transport (B6–B8)",
        body: "Identifying rate-limiting factors in photosynthesis and explaining transpiration pull.",
        groups: [
          {
            subTitle: "Extended Nutrition & Transport",
            bullets: [
              "**Limiting Factors**: Light intensity, $\text{CO}_2$ concentration, or temperature (whichever is in shortest supply limits rate on plateau graphs).",
              "**Transpiration & Translocation**: **Transpiration pull** draws water up xylem via cohesion; faster with higher temp, wind, lower humidity; **phloem** translocates sucrose/amino acids from **sources** to **sinks**.",
            ],
          },
        ],
        examinerTips: [
          "On a photosynthesis rate graph, where the curve slopes up, the x-axis factor is limiting; where it plateaus, another factor (temp or $\text{CO}_2$) has become limiting.",
          "Explain why high **humidity** slows transpiration: it reduces the water-vapour diffusion gradient out of the stomata.",
        ],
        commonMistakes: [
          "Saying high humidity *increases* transpiration.",
          "Forgetting **lacteals** in villi absorb fatty acids and glycerol.",
        ],
        recap: [
          "Limiting-factor plateaus and source-to-sink translocation complete B6–B8 Extended.",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Biology B9–B16: Immunity, Oxygen Debt, Hormones & Eutrophication (Extended)",
    section: "Biology — Extended",
    topic: "Heart Valves/Coronary Disease, Active/Passive Immunity, Oxygen Debt, Auxin & Eutrophication",
    intro:
      "Extended Biology B9–B16 covers double circulation pressure differences, lymphocyte antibodies and vaccination, breathing control, lactic acid oxygen debt, plant/animal reproduction, carbon/nitrogen cycles, and eutrophication.",
    subheadings: [
      {
        title: "Circulation, Immunity & Oxygen Debt (B9–B13)",
        body: "Physiological mechanisms regulating blood pressure, immune memory, and post-exercise recovery.",
        groups: [
          {
            subTitle: "Extended Physiology",
            bullets: [
              "**Double Circulation**: Left ventricle has thicker muscular wall than right ventricle to pump blood at high pressure to the whole body (vs lungs only); **coronary arteries** supply heart muscle.",
              "**Immunity & Vaccination**: **Lymphocytes** produce specific **antibodies** complementary to **antigens**; **memory cells** give rapid secondary response (**active immunity**).",
              "**Oxygen Debt (EPOC)**: Extra oxygen inhaled after vigorous anaerobic exercise oxidizes **lactic acid** in the **liver** back to glucose/$	ext{CO}_2 + \text{H}_2\text{O}$.",
            ],
          },
        ],
        examinerTips: [
          "Always state that **antibodies have a specific complementary shape to the antigen**.",
          "Specify that lactic acid is broken down in the **liver** after exercise.",
        ],
        commonMistakes: [
          "Saying the left ventricle pumps *more* blood—both ventricles pump the exact same volume per beat, but the left generates **higher pressure**.",
          "Confusing **antigens** (surface markers on pathogens) with **antibodies** (proteins made by lymphocytes).",
        ],
        recap: [
          "Ventricular pressure adaptation, antibody–antigen specificity, and liver lactic-acid removal anchor B9–B13 Extended.",
        ],
      },
      {
        title: "Reproduction, Energy Pyramids & Eutrophication (B14–B16)",
        body: "Quantitative trophic efficiency and full causal chains in aquatic pollution.",
        groups: [
          {
            subTitle: "Extended Ecology",
            bullets: [
              "**Placenta & Hormones**: FSH/LH/oestrogen/progesterone regulate menstrual cycle; placenta exchanges nutrients/O₂/wastes without mixing maternal and fetal blood.",
              "**Pyramids & Eutrophication**: Pyramids of **energy** are always upright; **eutrophication** (nitrate runoff -> algal bloom -> light blocked -> plant death -> bacterial decomposition consumes O₂ -> fish die).",
            ],
          },
        ],
        examinerTips: [
          "In eutrophication, always name **bacterial respiration/decomposition** as the step that removes dissolved oxygen.",
          "Note that **pyramids of energy** can never be inverted.",
        ],
        commonMistakes: [
          "Saying algae consume all oxygen directly instead of **decomposer bacteria** decaying dead plants.",
          "Saying maternal and fetal blood mix in the placenta.",
        ],
        recap: [
          "Hormonal control, upright energy pyramids, and microbial oxygen depletion complete B14–B16 Extended.",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Chemistry C1–C6: Giant Lattices, Moles, Redox & Bond Enthalpy (Extended)",
    section: "Chemistry — Extended",
    topic: "Diamond/Graphite/Metallic, Mole Calculations, Half-Equations & Bond Energies",
    intro:
      "Extended Chemistry C1–C6 covers giant covalent and metallic structures, mole stoichiometry ($n = m/M_r$, $cV$, $24\text{ dm}^3$), electrode half-equations, collision-energy rate theory, and $\Delta H$ bond energy calculations.",
    subheadings: [
      {
        title: "Giant Structures & Mole Stoichiometry (C1–C3)",
        body: "Linking lattice bonding to conductivity and solving quantitative mole/gas/solution problems.",
        groups: [
          {
            subTitle: "Extended C1–C3",
            bullets: [
              "**Giant Lattices**: Diamond (4 covalent bonds/C, hard insulator); Graphite (3 bonds/C, **delocalized electrons**, sliding layers); Metals (positive ions in **sea of delocalized electrons**).",
              "**Mole Calculations**: $n = m/M_r$; $n = c \times V(\text{dm}^3)$; $n = V(\text{dm}^3)/24$ at RTP; limiting reactants.",
            ],
          },
        ],
        examinerTips: [
          "Always divide $\text{cm}^3$ by $1000$ to get $\text{dm}^3$ in concentration and gas volume questions.",
          "Distinguish **mobile ions** (molten/aqueous ionic) from **delocalized electrons** (metals/graphite).",
        ],
        commonMistakes: [
          "Forgetting the $1000$ conversion between $\text{cm}^3$ and $\text{dm}^3$.",
          "Saying graphite conducts because ions move.",
        ],
        recap: [
          "Lattice conductivity and mole ratios form the quantitative core of C1–C3 Extended.",
        ],
      },
      {
        title: "Half-Equations, Bond Energies & Collision Theory (C4–C6)",
        body: "Writing balanced redox half-equations and calculating reaction enthalpy from bond energies.",
        groups: [
          {
            subTitle: "Extended C4–C6",
            bullets: [
              "**Half-Equations & OILRIG**: Cathode gains $e^-$ (reduction); Anode loses $e^-$ (oxidation).",
              "**Bond Energy & Collision Theory**: $\Delta H = \sum(\text{broken}) - \sum(\text{formed})$; higher temp increases both collision **frequency** AND proportion of particles with $E \ge E_a$.",
            ],
          },
        ],
        examinerTips: [
          "For temperature effects on rate, state BOTH: particles move faster (**more frequent collisions**) AND a higher fraction have energy $\ge E_a$ (**more successful collisions**).",
          "Use BEND–MEX: Breaking = Endothermic ($+$), Making = Exothermic ($-$).",
        ],
        commonMistakes: [
          "Subtracting reactants from products in bond-energy sums.",
          "Omitting charge balance in half-equations.",
        ],
        recap: [
          "Balanced half-equations, $\Delta H$ bond sums, and $E_a$ collision theory define C4–C6 Extended.",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Chemistry C7–C12: Salt Prep, Extraction, Catalytic Converters & Polymers (Extended)",
    section: "Chemistry — Extended",
    topic: "Oxides, Precipitation/Titration, Blast Furnace, Cryolite & Addition Polymerization",
    intro:
      "Extended Chemistry C7–C12 covers amphoteric oxides, salt synthesis routes, transition metals, blast-furnace redox and slag, aluminium electrolysis in cryolite, catalytic converters, ethanol synthesis, and addition polymerization.",
    subheadings: [
      {
        title: "Salt Synthesis, Metal Extraction & Polymers (C7–C12)",
        body: "Matching synthesis and extraction methods to solubility, reactivity, and monomer structure.",
        groups: [
          {
            subTitle: "Extended C7–C12",
            bullets: [
              "**Salts & Oxides**: Titration (Group I/ammonium), Excess insoluble solid (soluble salts), Precipitation (insoluble salts, ionic equations); amphoteric oxides ($\text{Al}_2\text{O}_3, \text{ZnO}$).",
              "**Iron & Aluminium**: Blast furnace ($\text{Fe}_2\text{O}_3 + 3\text{CO} \to 2\text{Fe} + 3\text{CO}_2$; limestone removes $\text{SiO}_2$ as slag); $\text{Al}_2\text{O}_3$ dissolved in **molten cryolite** to lower m.p.",
              "**Organics & Polymers**: Ethanol by hydration vs fermentation; addition polymerization opens $C=C$ double bonds.",
            ],
          },
        ],
        examinerTips: [
          "Explain cryolite's purpose clearly: lowers melting point of aluminium oxide, reducing electricity cost.",
          "Extend polymer repeat-unit bonds outside the brackets with $n$.",
        ],
        commonMistakes: [
          "Leaving a $C=C$ double bond inside a polymer repeat unit.",
          "Using excess solid method for a sodium salt.",
        ],
        recap: [
          "Targeted salt prep, industrial extraction redox, and addition polymerization complete C7–C12 Extended.",
        ],
      },
    ],
  },
  {
    number: 5,
    title: "Physics P1–P3: Dynamics, Energy, Latent Heat & Optics (Extended)",
    section: "Physics — Extended",
    topic: "F=ma, Terminal Velocity, KE/GPE, Boyle's Law, Snell's Law & TIR",
    intro:
      "Extended Physics P1–P3 covers $F = ma$, terminal velocity, $E_k = \frac{1}{2}mv^2$, $E_p = mg\Delta h$, fluid pressure, Boyle's Law, specific heat capacity, Snell's Law, Total Internal Reflection, and wave diffraction.",
    subheadings: [
      {
        title: "Dynamics, Energy, Thermal & Optics (P1–P3 Extended)",
        body: "Applying quantitative physics laws to forces, energy transfers, gases, and optical fibres.",
        groups: [
          {
            subTitle: "Extended P1–P3",
            bullets: [
              "**Dynamics & Energy**: $F = ma$; terminal velocity ($\text{drag} = \text{weight}$); $E_k = \frac{1}{2}mv^2$; $E_p = mg\Delta h$; Efficiency.",
              "**Thermal**: $p_1 V_1 = p_2 V_2$; $E = mc\Delta T$; latent heat breaks intermolecular bonds at constant temperature.",
              "**Optics & Waves**: $n = \frac{\sin i}{\sin r} = \frac{1}{\sin c}$; TIR (denser -> less dense, $i > c$); diffraction strongest when gap $\approx \lambda$.",
            ],
          },
        ],
        examinerTips: [
          "Put the **air angle** in the numerator of $n = \sin i / \sin r$ so $n > 1$.",
          "State both TIR conditions explicitly.",
        ],
        commonMistakes: [
          "Forgetting to square $v$ in $\frac{1}{2}mv^2$.",
          "Saying temperature rises during boiling.",
        ],
        recap: [
          "$F=ma$, $E_k/E_p$, $mc\Delta T$, and Snell's Law / TIR define P1–P3 Extended.",
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Physics P4–P5: Power, Transformers, Decay Equations & Exam Mastery (Extended)",
    section: "Physics — Extended & Exam Mastery",
    topic: "Parallel R, P=IV, Fleming's Rule, Transformers, Alpha/Beta Equations & Papers 2, 4, 5/6",
    intro:
      "Extended Physics P4–P5 covers parallel resistance, electrical power/energy, Fleming's Left-Hand Rule, transformers ($V_p/V_s = N_p/N_s$), balanced $\alpha/\beta$ nuclear equations, and Paper 2/4/5/6 strategy.",
    subheadings: [
      {
        title: "Extended Electricity, Transformers & Nuclear Decay (P4–P5)",
        body: "Solving multi-step electrical power, grid transmission, and nuclear decay problems.",
        groups: [
          {
            subTitle: "Extended P4–P5",
            bullets: [
              "**Circuits & Power**: $\frac{1}{R_T} = \frac{1}{R_1} + \frac{1}{R_2}$; $P = IV = I^2R$; $E = IVt$; potential dividers.",
              "**Transformers & Motors**: Fleming's Left-Hand Rule; $\frac{V_p}{V_s} = \frac{N_p}{N_s}$ and $V_p I_p = V_s I_s$; high voltage cuts current and $I^2 R$ cable heat loss.",
              "**Nuclear Equations**: $\alpha$ ($A-4, Z-2$); $\beta^-$ ($A$ unchanged, $Z+1$); $\beta^-$ deflects more sharply than heavy $\alpha$.",
            ],
          },
        ],
        examinerTips: [
          "In grid-transmission questions, link **higher voltage -> lower current -> much lower $I^2R$ power loss**.",
          "Check nucleon ($A$) and proton ($Z$) sums on both sides of nuclear decay equations.",
        ],
        commonMistakes: [
          "Decreasing $Z$ in $\beta^-$ decay instead of adding $+1$.",
          "Forgetting to invert $1/R_T$ in parallel circuits.",
        ],
        recap: [
          "Electrical power, high-voltage transformers, and balanced decay equations complete Extended Combined Science.",
        ],
      },
    ],
  },
];

export const COMBINED_SCIENCE_CORE: SubjectNotes = {
  id: "combined-science-core",
  name: "Combined Science (0653) — Core",
  code: "0653 Core",
  color: "bg-mint",
  chapters: CORE_CHAPTERS,
};

export const COMBINED_SCIENCE_EXTENDED: SubjectNotes = {
  id: "combined-science",
  name: "Combined Science (0653)",
  code: "0653",
  color: "bg-mint",
  chapters: EXTENDED_CHAPTERS,
};

export const COMBINED_SCIENCE = COMBINED_SCIENCE_EXTENDED;
