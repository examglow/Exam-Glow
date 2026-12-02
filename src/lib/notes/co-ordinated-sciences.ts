import type { SubjectNotes, Chapter } from "./types";

/**
 * Cambridge IGCSE (9–1) Co-ordinated Sciences (Double Award) (0973) 2028–2029 Syllabus Notes
 * Core (Papers 1, 3: Grades 5-5 to 1-1) and Extended (Papers 2, 4: Grades 9-9 to 1-1).
 * Covers Biology (B1–B19), Chemistry (C1–C12), and Physics (P1–P6 including Space Physics).
 * Strictly text-only with zero figures.
 */

const CORE_CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: "Biology B1–B10: Cells, Nutrition, Transport & Immunity (Core)",
    section: "Biology — Core (Double Award)",
    topic: "MRS GREN, Cells, Osmosis, Enzymes, Photosynthesis, Digestion, Heart & Immunity",
    intro:
      "Double Award Co-ordinated Sciences (0973) includes broader Biology (B1–B19) and Space Physics (P6) than Combined Science. Chapter 1 covers Core B1–B10: cells, diffusion/osmosis, food tests, enzymes, photosynthesis, human digestion, plant/animal transport, and immunity.",
    subheadings: [
      {
        title: "Cells, Biomolecules, Enzymes & Nutrition (B1–B7)",
        body: "Cellular structure, membrane transport, enzyme action, and plant/human nutrition.",
        groups: [
          {
            subTitle: "Core B1–B7",
            bullets: [
              "**Cells & Transport**: Animal vs plant organelles; magnification $= \text{image}/\text{actual}$; diffusion & osmosis.",
              "**Food Tests & Enzymes**: Iodine (starch), Benedict's (reducing sugar), Biuret (protein), Ethanol (fat); enzymes denatured by heat/pH.",
              "**Photosynthesis & Digestion**: $6\text{CO}_2 + 6\text{H}_2\text{O} \to \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2$; amylase, protease, lipase, bile emulsification.",
            ],
          },
        ],
        examinerTips: [
          "State **denatured** (not 'killed') for heat-damaged enzymes.",
          "Remember **bile** emulsifies fats mechanically and neutralizes acid; it is not an enzyme.",
        ],
        commonMistakes: [
          "Forgetting to heat Benedict's solution.",
          "Confusing solute movement with water movement in osmosis.",
        ],
        recap: [
          "Cell transport, food tests, enzymes, and nutrition anchor Core B1–B7.",
        ],
      },
      {
        title: "Transport in Plants & Animals and Immunity (B8–B10)",
        body: "Xylem/phloem, double circulation, blood components, and pathogen defence.",
        groups: [
          {
            subTitle: "Core B8–B10",
            bullets: [
              "**Plant Transport**: Xylem (water/mineral ions up) vs phloem (sucrose/amino acids); transpiration through stomata.",
              "**Heart & Blood**: Arteries (thick, high pressure), veins (valves), capillaries (1-cell wall); RBCs, phagocytes/lymphocytes, platelets.",
              "**Immunity**: Mechanical/chemical barriers (skin, mucus, stomach acid) + WBCs and vaccination.",
            ],
          },
        ],
        examinerTips: [
          "Distinguish **phagocytes** (engulf pathogens) from **lymphocytes** (make antibodies).",
          "Remember the **pulmonary artery** carries deoxygenated blood while the **pulmonary vein** carries oxygenated blood.",
        ],
        commonMistakes: [
          "Saying all arteries carry oxygenated blood.",
          "Confusing xylem and phloem.",
        ],
        recap: [
          "Xylem/phloem, blood vessels, and WBC defences cover Core B8–B10.",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Biology B11–B19: Respiration, Coordination, Genetics & Ecology (Core)",
    section: "Biology — Core (Double Award)",
    topic: "Gas Exchange, Respiration, Nerves/Hormones, Inheritance, Selection & Ecology",
    intro:
      "Chapter 2 completes Core Biology B11–B19, adding Co-ordinated Sciences topics on nervous/hormonal coordination, mitosis/meiosis, monohybrid inheritance, variation/natural selection, and human ecosystem impacts.",
    subheadings: [
      {
        title: "Gas Exchange, Respiration, Coordination & Drugs (B11–B14)",
        body: "Breathing mechanics, cellular respiration, reflex arcs, and endocrine hormones.",
        groups: [
          {
            subTitle: "Core B11–B14",
            bullets: [
              "**Gas Exchange & Respiration**: Alveoli adaptations; aerobic vs anaerobic (lactic acid in muscle; ethanol + CO₂ in yeast).",
              "**Coordination**: **Reflex arc** (receptor -> sensory -> relay -> motor neurone -> effector); **Adrenaline** ('fight or flight': ↑ HR, ↑ breathing, ↑ blood glucose); **Insulin** lowers blood glucose.",
              "**Drugs**: Antibiotics target bacteria only (not viruses).",
            ],
          },
        ],
        examinerTips: [
          "Trace reflex arcs in strict order: Stimulus -> Receptor -> Sensory neurone -> Relay neurone (CNS) -> Motor neurone -> Effector -> Response.",
          "State clearly that antibiotics do not cure viral infections.",
        ],
        commonMistakes: [
          "Putting motor neurone before sensory neurone in a reflex arc.",
          "Confusing insulin (lowers blood glucose) with adrenaline (raises it).",
        ],
        recap: [
          "Respiration, fast reflex arcs, hormones, and antibiotic specificity anchor Core B11–B14.",
        ],
      },
      {
        title: "Reproduction, Inheritance, Selection & Ecology (B15–B19)",
        body: "Cell division, Punnett squares, Darwinian selection, and carbon/ecosystem dynamics.",
        groups: [
          {
            subTitle: "Core B15–B19",
            bullets: [
              "**Reproduction & Inheritance**: Flower/human reproduction; **Mitosis** (2 identical diploid cells, growth/repair) vs **Meiosis** (4 genetically different haploid gametes); **Punnett squares** (dominant/recessive, homozygous/heterozygous).",
              "**Selection & Ecology**: **Natural selection** (variation -> competition -> survival of fittest -> alleles passed on); food webs, carbon cycle, deforestation, eutrophication.",
            ],
          },
        ],
        examinerTips: [
          "Always state **genotype, phenotype, and ratio/percentage** clearly when completing a Punnett square.",
          "Include **mutation/variation** -> **selection advantage** -> **reproduction & passing alleles** in natural selection answers.",
        ],
        commonMistakes: [
          "Saying organisms 'choose to adapt'—existing genetic variation is selected by the environment.",
          "Confusing mitosis (identical diploid) with meiosis (haploid gametes).",
        ],
        recap: [
          "Mitosis/meiosis, Punnett inheritance, natural selection, and carbon cycling complete Core Biology.",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Chemistry C1–C6: Matter, Atoms, Electrochemistry & Rates (Core)",
    section: "Chemistry — Core (Double Award)",
    topic: "States, Atomic Structure, Bonding, Formulae, Electrolysis, Energetics & Rates",
    intro:
      "Chapter 3 covers Core Chemistry C1–C6: particle theory, separation, atomic structure/isotopes, ionic/covalent bonding, equations/$M_r$, electrolysis, exothermic/endothermic reactions, and collision-rate factors.",
    subheadings: [
      {
        title: "Matter, Bonding, Electrochemistry & Rates (C1–C6 Core)",
        body: "Atomic structure governs chemical bonding, electrolysis products, and reaction rates.",
        groups: [
          {
            subTitle: "Core C1–C6",
            bullets: [
              "**Matter & Bonding**: Chromatography ($R_f$), distillation; isotopes; ionic (metal + non-metal, high m.p.) vs simple covalent (shared electrons, low m.p.).",
              "**Equations & Electrolysis**: Balanced equations, $M_r$; cathode ($-$) attracts cations, anode ($+$) attracts anions.",
              "**Energetics & Rates**: Exothermic vs endothermic; rate increases with temperature, concentration, surface area, catalyst.",
            ],
          },
        ],
        examinerTips: [
          "Remember **PANIC** (Positive Anode, Negative Is Cathode) and that **ions** carry current in electrolytes.",
          "Explain covalent low melting points via **weak intermolecular forces**.",
        ],
        commonMistakes: [
          "Saying covalent bonds break during boiling.",
          "Changing formula subscripts when balancing.",
        ],
        recap: [
          "Bonding models, electrode polarity, and rate-collision factors anchor Core C1–C6.",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Chemistry C7–C12: Acids, Periodic Table, Metals & Organics (Core)",
    section: "Chemistry — Core (Double Award)",
    topic: "Acids/Alkalis, Periodic Trends, Metals, Air/Water & Alkanes/Alkenes",
    intro:
      "Chapter 4 covers Core Chemistry C7–C12: acid reactions, gas tests, Group I/VII/VIII trends, metal reactivity and rusting, air/water pollution, fractional distillation, cracking, and alkanes vs alkenes.",
    subheadings: [
      {
        title: "Acids, Periodic Table, Metals & Organic Basics (C7–C12 Core)",
        body: "Neutralization, periodic reactivity, rust prevention, and hydrocarbon separation/testing.",
        groups: [
          {
            subTitle: "Core C7–C12",
            bullets: [
              "**Acids & Periodic Table**: Acid + metal/base/carbonate; gas tests ($\text{H}_2, \text{O}_2, \text{CO}_2, \text{Cl}_2$); Group I (more reactive down) vs Group VII (less reactive down) vs Group VIII (inert).",
              "**Metals & Environment**: Alloys harder (disrupted layers); rust needs **O₂ + water**; greenhouse gases ($\text{CO}_2, \text{CH}_4$), acid rain ($\text{SO}_2$).",
              "**Organics**: Fractional distillation by boiling point; cracking; alkenes decolorize **orange bromine water to colourless**.",
            ],
          },
        ],
        examinerTips: [
          "Always write **orange to colourless** (never 'clear') for bromine water.",
          "Explain alloy hardness using **different-sized atoms** stopping layers from **sliding**.",
        ],
        commonMistakes: [
          "Omitting water or oxygen for rusting.",
          "Saying Group VII gets more reactive down the group.",
        ],
        recap: [
          "Opposite Group I/VII trends, alloy structure, and alkene testing complete Core Chemistry.",
        ],
      },
    ],
  },
  {
    number: 5,
    title: "Physics P1–P3: Mechanics, Thermal Physics & Waves (Core)",
    section: "Physics — Core (Double Award)",
    topic: "Motion, Density, Moments, Energy, Heat Transfer, Light, EM Spectrum & Sound",
    intro:
      "Chapter 5 covers Core Physics P1–P3: motion graphs, $W = mg$, density, moments, energy conservation, thermal conduction/convection/radiation, wave properties ($v = f\lambda$), optics, EM spectrum, and sound.",
    subheadings: [
      {
        title: "Mechanics, Thermal & Waves (P1–P3 Core)",
        body: "Core motion, equilibrium, thermal transfer, and wave optics.",
        groups: [
          {
            subTitle: "Core P1–P3",
            bullets: [
              "**Mechanics & Energy**: $v=d/t$; speed–time area = distance; $W=mg$; $\rho=m/V$; $\text{Moment}=F d_\perp$.",
              "**Thermal**: Conduction (free electrons in metals), convection (warm less-dense fluid rises), radiation (IR in vacuum, black best emitter/absorber).",
              "**Waves**: $v=f\lambda$; reflection ($i=r$), refraction toward normal; Radio–Gamma EM order; sound echo $d = vt/2$.",
            ],
          },
        ],
        examinerTips: [
          "Measure all optical angles from the **normal**.",
          "Divide by 2 in echo calculations.",
        ],
        commonMistakes: [
          "Confusing mass and weight.",
          "Linking loudness to frequency instead of amplitude.",
        ],
        recap: [
          "Motion graphs, heat transfer, and normal-referenced wave optics anchor Core P1–P3.",
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Physics P4–P6: Electricity, Radioactivity & Space Physics (Core)",
    section: "Physics — Core (Double Award)",
    topic: "Circuits, Electromagnetism, Radioactivity, Earth/Solar System, Stars & Universe",
    intro:
      "Chapter 6 completes Core Co-ordinated Sciences with P4 (circuits, fuses, magnetism), P5 (nuclear atom, $\alpha/\beta/\gamma$, half-life), and **P6 Space Physics** (Earth's seasons/orbit, Solar System planets, star life cycles, and Big Bang redshift).",
    subheadings: [
      {
        title: "Electricity, Magnetism & Nuclear Physics (P4–P5 Core)",
        body: "Series/parallel circuits, fuses, electromagnets, and radioactive half-life.",
        groups: [
          {
            subTitle: "Core P4–P5",
            bullets: [
              "**Electricity & Magnetism**: $R = V/I$; series ($I$ same) vs parallel ($V$ same, lower $R_T$); fuses & earthing; soft-iron electromagnets.",
              "**Nuclear**: $_Z^A X$; $\alpha$ (paper), $\beta$ (Al), $\gamma$ (lead); half-life after subtracting background radiation.",
            ],
          },
        ],
        examinerTips: [
          "Subtract background count first before halving.",
          "Ammeters go in series; voltmeters in parallel.",
        ],
        commonMistakes: [
          "Saying parallel resistors increase total resistance.",
          "Forgetting background radiation.",
        ],
        recap: [
          "Circuit rules and background-corrected half-life anchor Core P4–P5.",
        ],
      },
      {
        title: "Space Physics: Earth, Solar System, Stars & Universe (P6 Core)",
        body: "Orbital mechanics, stellar evolution, and cosmological redshift.",
        groups: [
          {
            subTitle: "Core P6 Space Physics",
            bullets: [
              "**Earth & Solar System**: Tilted axis ($23.5^\circ$) causes seasons; Moon's ~28-day orbit causes phases; 8 planets (MVEMJSUN — inner rocky vs outer gas/ice giants); gravity keeps planets/moons/comets in orbit.",
              "**Stars & Big Bang**: Milky Way galaxy; nebula -> protostar -> main sequence star (hydrogen fusion) -> red giant/supergiant -> white dwarf or supernova/neutron star/black hole; **redshift** of distant galaxies supports an expanding universe (**Big Bang**).",
            ],
          },
        ],
        examinerTips: [
          "State that Earth's **tilted axis** (NOT distance from the Sun!) causes the seasons.",
          "Link **redshift** (wavelength stretched toward red end) to galaxies moving **away** from us, supporting the Big Bang theory.",
        ],
        commonMistakes: [
          "Saying summer happens because Earth is closer to the Sun.",
          "Confusing a **galaxy** (billions of stars) with a **solar system** (one star and its planets).",
        ],
        recap: [
          "Axial tilt, gravitational orbits, stellar evolution, and galactic redshift complete Core Space Physics.",
        ],
      },
    ],
  },
];

const EXTENDED_CHAPTERS: Chapter[] = [
  {
    number: 1,
    title: "Biology B1–B10: Water Potential, Limiting Factors, Heart & Immunity (Extended)",
    section: "Biology — Extended (Double Award)",
    topic: "Water Potential, Active Transport, Enzyme Kinetics, Translocation, Double Circulation & Immunity",
    intro:
      "Extended Biology B1–B10 deepens Double Award understanding with water-potential osmosis, active transport, enzyme collision kinetics, limiting factors of photosynthesis, source-to-sink translocation, ventricular wall adaptation, and active/passive immunity.",
    subheadings: [
      {
        title: "Extended Cell Transport, Enzymes & Plant Physiology (B1–B8)",
        body: "Quantitative membrane transport, denaturation kinetics, and limiting-factor plateaus.",
        groups: [
          {
            subTitle: "Extended B1–B8",
            bullets: [
              "**Osmosis & Active Transport**: Water potential gradients (turgid vs plasmolysed); respiration-powered carrier proteins moving ions against gradients.",
              "**Enzymes & Photosynthesis**: Collision frequency + denaturation of active site; **limiting factors** (light, $\text{CO}_2$, temp); **transpiration pull** & **phloem translocation** (sources to sinks).",
            ],
          },
        ],
        examinerTips: [
          "Use **water potential** and **partially permeable membrane** in every Extended osmosis answer.",
          "Explain plateau regions of photosynthesis graphs by naming the new limiting factor.",
        ],
        commonMistakes: [
          "Saying enzymes die or plant cells burst in pure water.",
          "Forgetting **respiration** supplies energy for active transport.",
        ],
        recap: [
          "Water potential, respiration-driven active transport, and limiting factors anchor B1–B8 Extended.",
        ],
      },
      {
        title: "Extended Circulation & Immune Memory (B9–B10)",
        body: "Pressure adaptations in double circulation and specific lymphocyte antibody responses.",
        groups: [
          {
            subTitle: "Extended B9–B10",
            bullets: [
              "**Double Circulation**: Left ventricle wall thicker for high-pressure systemic flow; coronary arteries.",
              "**Immunity**: Specific complementary **antibodies** bind **antigens**; **memory cells** give fast secondary response (**active** vs **passive** antibody transfer).",
            ],
          },
        ],
        examinerTips: [
          "Contrast **active immunity** (own lymphocytes + memory cells, long-term) with **passive immunity** (ready-made antibodies via placenta/injection, immediate but short-term).",
          "Mention **complementary shape** between antibody and antigen.",
        ],
        commonMistakes: [
          "Confusing antigens with antibodies.",
          "Saying passive immunity creates memory cells.",
        ],
        recap: [
          "Systemic ventricular pressure and active vs passive immunity complete B9–B10 Extended.",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Biology B11–B19: Oxygen Debt, Synapse, Genetics & Eutrophication (Extended)",
    section: "Biology — Extended (Double Award)",
    topic: "EPOC Oxygen Debt, Synapses, Homeostasis, Codominance, Natural Selection & Eutrophication",
    intro:
      "Extended Biology B11–B19 covers liver lactic-acid oxidation (oxygen debt), synaptic neurotransmission, insulin/glucagon homeostasis, auxin phototropism, codominance/sex-linked Punnett crosses, antibiotic-resistance selection, and eutrophication.",
    subheadings: [
      {
        title: "Respiration, Synapses, Homeostasis & Genetics (B11–B17)",
        body: "Chemical communication across synapses, negative feedback blood-glucose control, and inheritance.",
        groups: [
          {
            subTitle: "Extended B11–B17",
            bullets: [
              "**Oxygen Debt & Synapses**: Extra $\text{O}_2$ oxidizes lactic acid in **liver**; **neurotransmitter** diffuses across synaptic cleft to bind complementary receptors (ensuring one-way impulse).",
              "**Homeostasis & Tropisms**: Negative feedback (**insulin** converts glucose -> glycogen; **glucagon** converts glycogen -> glucose); **auxin** accumulates on shaded side causing cell elongation toward light.",
              "**Genetics & Selection**: **Codominance** ($I^A, I^B, I^O$ blood groups); **antibiotic-resistant bacteria** via random **mutation** -> antibiotic selects survivors -> pass resistance alleles.",
            ],
          },
        ],
        examinerTips: [
          "For **antibiotic resistance**, emphasize that mutations occur **randomly BEFORE** antibiotic exposure—antibiotics do NOT 'cause' mutations.",
          "Describe **synaptic transmission** in sequence: impulse -> vesicles release neurotransmitter -> diffusion across cleft -> binds receptor -> new impulse.",
        ],
        commonMistakes: [
          "Saying bacteria mutate *in order to* survive antibiotics.",
          "Saying auxin destroys shaded cells instead of stimulating **cell elongation**.",
        ],
        recap: [
          "Synapses, insulin/glucagon negative feedback, codominance, and selection anchor B11–B17 Extended.",
        ],
      },
      {
        title: "Ecosystems, Nitrogen Cycle & Eutrophication (B18–B19)",
        body: "Microbial nitrogen conversions, energy pyramids, and aquatic oxygen depletion.",
        groups: [
          {
            subTitle: "Extended B18–B19",
            bullets: [
              "**Nitrogen Cycle**: Nitrogen-fixing bacteria ($\text{N}_2 \to \text{NH}_4^+$), nitrifying bacteria ($\to \text{NO}_3^-$), decomposers, denitrifying bacteria (anaerobic $\text{NO}_3^- \to \text{N}_2$).",
              "**Eutrophication**: Excess nitrates -> algal bloom -> blocks light -> submerged plants die -> bacterial decomposition respires and depletes $\text{O}_2$.",
            ],
          },
        ],
        examinerTips: [
          "Name the specific bacterial groups in the nitrogen cycle (**nitrogen-fixing, nitrifying, denitrifying**).",
          "Trace eutrophication right through to **decomposer respiration depleting dissolved O₂**.",
        ],
        commonMistakes: [
          "Confusing nitrification (ammonia -> nitrates) with nitrogen fixation ($\text{N}_2$ gas -> ammonia).",
          "Ignoring decomposer bacteria in eutrophication.",
        ],
        recap: [
          "Bacterial nitrogen cycling and eutrophication complete Extended Biology.",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Chemistry C1–C6: Giant Lattices, Moles, Redox & Equilibrium (Extended)",
    section: "Chemistry — Extended (Double Award)",
    topic: "Diamond/Graphite, Mole Calculations, Half-Equations, Bond Energies & Equilibrium",
    intro:
      "Extended Chemistry C1–C6 covers giant covalent/metallic lattices, mole stoichiometry ($n = m/M_r$, $cV$, $24\text{ dm}^3$), electrode half-equations, $\Delta H$ bond energy calculations, $E_a$ collision kinetics, and Le Chatelier equilibrium.",
    subheadings: [
      {
        title: "Bonding, Moles, Electrolysis, Energetics & Equilibrium (C1–C6 Extended)",
        body: "Quantitative chemistry, electron half-equations, and dynamic equilibrium shifts.",
        groups: [
          {
            subTitle: "Extended C1–C6",
            bullets: [
              "**Giant Structures & Moles**: Diamond/graphite/metals; $n=m/M_r$, $n=cV$, $n=V/24$, limiting reactants.",
              "**Half-Equations & $\Delta H$**: OILRIG electrode half-equations; $\Delta H = \sum(\text{broken}) - \sum(\text{formed})$.",
              "**Equilibrium (Le Chatelier)**: Closed-system equal forward/reverse rates; temp/pressure/concentration shifts.",
            ],
          },
        ],
        examinerTips: [
          "Convert $\text{cm}^3$ to $\text{dm}^3$ ($\div 1000$) before every molarity or gas volume step.",
          "Explain catalyst action via **alternative pathway with lower activation energy ($E_a$)** (equilibrium position unchanged).",
        ],
        commonMistakes: [
          "Saying a catalyst increases equilibrium yield—it only speeds up reaching equilibrium.",
          "Reversing bond-energy subtraction.",
        ],
        recap: [
          "Mole stoichiometry, balanced half-equations, $\Delta H$, and Le Chatelier shifts anchor C1–C6 Extended.",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Chemistry C7–C12: Salt Prep, Extraction, Haber/Contact & Polymers (Extended)",
    section: "Chemistry — Extended (Double Award)",
    topic: "Amphoteric Oxides, Salt Prep, Blast Furnace, Cryolite, Ethanol & Polymers",
    intro:
      "Extended Chemistry C7–C12 covers amphoteric oxides, matched salt-preparation routes, transition metals, blast-furnace redox and slag, aluminium cryolite electrolysis, catalytic converters, ethanol synthesis, and addition polymerization.",
    subheadings: [
      {
        title: "Salts, Extraction & Organic Chemistry (C7–C12 Extended)",
        body: "Industrial redox extraction and functional-group organic chemistry.",
        groups: [
          {
            subTitle: "Extended C7–C12",
            bullets: [
              "**Salts & Transition Metals**: Titration vs excess solid vs precipitation; amphoteric $\text{Al}_2\text{O}_3, \text{ZnO}$; variable oxidation states & coloured compounds.",
              "**Extraction & Organics**: Blast furnace ($\text{Fe}_2\text{O}_3 + 3\text{CO} \to 2\text{Fe} + 3\text{CO}_2$, slag); cryolite lowers $\text{Al}_2\text{O}_3$ m.p.; hydration vs fermentation; addition polymerization.",
            ],
          },
        ],
        examinerTips: [
          "State both cryolite benefits: lowers melting point (saves energy) and increases conductivity.",
          "Write ionic equations for precipitation reactions cleanly.",
        ],
        commonMistakes: [
          "Keeping $C=C$ inside a polymer repeat unit.",
          "Forgetting carbon anode replacement in aluminium electrolysis.",
        ],
        recap: [
          "Targeted salt synthesis, industrial extraction, and polymerization complete Extended Chemistry.",
        ],
      },
    ],
  },
  {
    number: 5,
    title: "Physics P1–P3: Momentum, Energy, Gas Laws & TIR Optics (Extended)",
    section: "Physics — Extended (Double Award)",
    topic: "F=ma, Momentum, KE/GPE, P=hρg, Boyle's Law, Specific Heat & Snell's Law/TIR",
    intro:
      "Extended Physics P1–P3 covers $F = ma$, terminal velocity, conservation of momentum and impulse, $E_k = \frac{1}{2}mv^2$, $E_p = mg\Delta h$, fluid pressure, Boyle's Law, $E = mc\Delta T$, Snell's Law ($n = \sin i / \sin r$), TIR, and diffraction.",
    subheadings: [
      {
        title: "Extended Mechanics, Thermal & Optics (P1–P3)",
        body: "Quantitative dynamics, thermal capacity, and refractive optics.",
        groups: [
          {
            subTitle: "Extended P1–P3",
            bullets: [
              "**Mechanics**: $F=ma$; $p=mv$ conserved; impulse $F\Delta t = \Delta p$; $E_k=\frac{1}{2}mv^2$; $E_p=mg\Delta h$; $P=h\rho g$.",
              "**Thermal & Optics**: $p_1 V_1 = p_2 V_2$; $E=mc\Delta T$; latent heat; $n=\sin i/\sin r = 1/\sin c$; TIR (denser -> less dense, $i>c$).",
            ],
          },
        ],
        examinerTips: [
          "Explain crumple zones via $F = \Delta p / \Delta t$ (longer collision time reduces force).",
          "Put the air angle in the numerator of Snell's Law.",
        ],
        commonMistakes: [
          "Saying $F_{\text{net}} > 0$ at terminal velocity.",
          "Forgetting to square $v$ in $\frac{1}{2}mv^2$.",
        ],
        recap: [
          "Momentum, $E_k/E_p$, $mc\Delta T$, and Snell's Law/TIR anchor P1–P3 Extended.",
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Physics P4–P6: Transformers, Nuclear Decay & Cosmology (Extended)",
    section: "Physics — Extended (Double Award)",
    topic: "Parallel R, P=IV, Transformers, Alpha/Beta Equations, Orbital Speed & Hubble/Redshift",
    intro:
      "Extended Physics P4–P6 completes Double Award Co-ordinated Sciences with parallel resistance, electrical power, Fleming's Left-Hand Rule, transformers, balanced $\alpha/\beta$ decay equations, **orbital speed ($v = 2\pi r / T$)**, **CMBR**, and **Hubble's Law / Big Bang**.",
    subheadings: [
      {
        title: "Electricity, Transformers & Nuclear Decay (P4–P5 Extended)",
        body: "Power calculations, high-voltage grid efficiency, and balanced nuclear equations.",
        groups: [
          {
            subTitle: "Extended P4–P5",
            bullets: [
              "**Circuits & Transformers**: $\frac{1}{R_T} = \frac{1}{R_1} + \frac{1}{R_2}$; $P=IV=I^2R$; $\frac{V_p}{V_s}=\frac{N_p}{N_s}$; $V_p I_p = V_s I_s$; high voltage reduces $I^2R$ heat loss.",
              "**Nuclear Equations**: $\alpha$ ($A-4, Z-2$); $\beta^-$ ($A$ unchanged, $Z+1$); $\beta^-$ deflects more than $\alpha$.",
            ],
          },
        ],
        examinerTips: [
          "Link high-voltage transmission directly to lower current and lower $I^2 R$ heat loss.",
          "Check top ($A$) and bottom ($Z$) conservation in decay equations.",
        ],
        commonMistakes: [
          "Saying transformers work with DC.",
          "Decreasing $Z$ in $\beta^-$ decay.",
        ],
        recap: [
          "High-voltage transformers and balanced decay equations cover P4–P5 Extended.",
        ],
      },
      {
        title: "Space Physics: Orbital Speed, CMBR & Expanding Universe (P6 Extended)",
        body: "Quantitative orbital mechanics and observational cosmology supporting the Big Bang.",
        groups: [
          {
            subTitle: "Extended P6 Space Physics",
            bullets: [
              "**Orbital Speed**: $v = \frac{2\pi r}{T}$ (circular orbit speed from orbital radius $r$ and period $T$); gravitational attraction weakens with distance, so outer planets orbit slower.",
              "**Cosmology & Big Bang**: **Redshift** (receding galaxies have stretched wavelengths; further galaxies recede faster -> **Hubble's Law**, $H_0 = v/d$); **Cosmic Microwave Background Radiation (CMBR)** is redshifted thermal remnant radiation from the early hot universe.",
            ],
          },
        ],
        examinerTips: [
          "Cite **BOTH** independent pieces of Big Bang evidence in Extended answers: (1) **galactic redshift** (expanding space), AND (2) **CMBR** (uniform microwave radiation stretched from the early hot universe).",
          "Use consistent radius and time units in $v = 2\pi r / T$ (e.g., metres and seconds for $\text{m/s}$).",
        ],
        commonMistakes: [
          "Mixing up orbital period $T$ in days/years with seconds when calculating $\text{m/s}$.",
          "Describing CMBR as coming from stars rather than the early universe itself.",
        ],
        recap: [
          "Orbital speed $v=2\pi r/T$, galactic redshift, and CMBR complete Extended Co-ordinated Sciences.",
        ],
      },
    ],
  },
];

export const CO_ORDINATED_SCIENCES_CORE: SubjectNotes = {
  id: "co-ordinated-sciences-core",
  name: "Co-ordinated Sciences (0973) — Core",
  code: "0973 Core",
  color: "bg-teal-600",
  chapters: CORE_CHAPTERS,
};

export const CO_ORDINATED_SCIENCES_EXTENDED: SubjectNotes = {
  id: "co-ordinated-sciences",
  name: "Co-ordinated Sciences (Double Award) (0973)",
  code: "0973",
  color: "bg-teal-600",
  chapters: EXTENDED_CHAPTERS,
};

export const CO_ORDINATED_SCIENCES = CO_ORDINATED_SCIENCES_EXTENDED;
