import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE Marine Science (0697) 2027–2029 Syllabus Notes
 * Exact 6-topic specification:
 * 1. The Earth and its oceans
 * 2. Sea water
 * 3. Marine organisms
 * 4. Nutrients and energy
 * 5. Marine ecology
 * 6. Human influences on the marine environment
 * Strictly text-only with zero figures.
 */
export const MARINE_SCIENCE: SubjectNotes = {
  id: "marine-science",
  name: "Marine Science (0697)",
  code: "0697",
  color: "bg-cyan-600",
  chapters: [
    {
      number: 1,
      title: "The Earth and its Oceans",
      section: "Syllabus Topic 1",
      topic: "Earth Structure, Plate Tectonics, Ocean Geomorphology & Tides/Currents",
      intro:
        "Topic 1 establishes the geological and physical framework of Earth's marine environments. Candidates study Earth's internal layers, tectonic plate boundaries driving seafloor spreading and subduction, ocean floor geomorphology, surface and thermohaline currents, and tidal cycles.",
      subheadings: [
        {
          title: "Plate Tectonics and Ocean Geomorphology",
          body: "Convection currents in the mantle move lithospheric plates, creating ocean ridges, trenches, abyssal plains, and continental margins.",
          groups: [
            {
              subTitle: "Plate Boundaries & Seafloor Features",
              bullets: [
                "**Earth's Layers**: Thin rigid **crust** (oceanic basalt = denser/thinner; continental granite = less dense/thicker), semi-solid **mantle** (convection currents), liquid outer core, solid inner core.",
                "**Divergent Boundaries**: Plates pull apart; magma rises to form **mid-ocean ridges** (e.g., Mid-Atlantic Ridge) and **hydrothermal vents**.",
                "**Convergent Boundaries**: Denser oceanic plate subducts beneath continental or another oceanic plate, forming **deep ocean trenches** (e.g., Mariana Trench), volcanic arcs, and earthquakes.",
                "**Transform Boundaries**: Plates slide past horizontally, causing earthquakes without creating or destroying crust.",
                "**Ocean Geomorphology**: **Continental shelf** (shallow, sunlit, high productivity), **continental slope**, **abyssal plain** (flat deep floor), **seamounts**, and **trenches**.",
              ],
            },
          ],
          examinerTips: [
            "Always explain *why* oceanic crust subducts beneath continental crust: oceanic basalt is denser (~3.0 g/cm³) than continental granite (~2.7 g/cm³).",
            "Distinguish clearly between **mid-ocean ridges** (divergent, new crust) and **trenches** (convergent, crust destroyed).",
          ],
          commonMistakes: [
            "Confusing transform boundaries with convergent boundaries—transform faults do not produce trenches or subduction volcanoes.",
            "Forgetting that the continental shelf is the shallowest, most biologically productive ocean zone.",
          ],
          recap: [
            "Mantle convection drives plate boundaries that shape continental shelves, mid-ocean ridges, abyssal plains, and deep trenches.",
          ],
        },
        {
          title: "Tides, Waves, and Ocean Currents",
          body: "Gravitational pull, wind friction, Coriolis deflection, and density differences keep ocean water in continuous motion.",
          groups: [
            {
              subTitle: "Tidal Cycles & Currents",
              bullets: [
                "**Tides**: Driven primarily by the **Moon's** gravitational pull (and secondarily the Sun's); **spring tides** (largest tidal range: Sun, Earth, Moon aligned at full/new moon); **neap tides** (smallest range: Sun and Moon at 90° at quarter moons).",
                "**Surface Currents & Gyres**: Driven by prevailing winds and deflected by the **Coriolis effect** (clockwise in Northern Hemisphere, anticlockwise in Southern Hemisphere).",
                "**Upwelling**: Offshore winds push surface water away from coasts, drawing cold, **nutrient-rich deep water** upward to fuel phytoplankton blooms (e.g., Peru/Humboldt Current).",
                "**El Niño–Southern Oscillation (ENSO)**: Weakening of Pacific trade winds reduces upwelling off South America, causing warmer surface waters and fishery collapse.",
              ],
            },
          ],
          examinerTips: [
            "When explaining **upwelling**, explicitly link cold rising water -> brings dissolved **nitrates and phosphates** to the photic zone -> boosts **phytoplankton photosynthesis** -> supports larger fish populations.",
            "Always state the alignment angle for tides: 180°/0° (line) for spring tides vs 90° (right angle) for neap tides.",
          ],
          commonMistakes: [
            "Saying the Sun has a stronger tidal pull than the Moon—the Moon is much closer, so its tidal effect is roughly twice as strong.",
            "Confusing spring tides with the spring season; they occur twice every lunar month.",
          ],
          recap: [
            "Spring/neap tides depend on Sun-Moon alignment, while wind-driven gyres and upwelling control heat and nutrient distribution.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Sea Water",
      section: "Syllabus Topic 2",
      topic: "Water Properties, Salinity, Dissolved Gases, pH, Temperature & Pressure",
      intro:
        "Topic 2 explores the unique physical and chemical properties of sea water that support marine life: high specific heat capacity, salinity regulation, dissolved oxygen and carbon dioxide dynamics, ocean acidification, and depth-related gradients in temperature, light, and pressure.",
      subheadings: [
        {
          title: "Salinity, Temperature, Light & Pressure Gradients",
          body: "Water's hydrogen bonding gives oceans thermal stability, while evaporation, precipitation, runoff, and depth shape abiotic conditions.",
          groups: [
            {
              subTitle: "Abiotic Ocean Profiles",
              bullets: [
                "**Salinity (~35 ppt / PSU)**: Increases via **evaporation** and **sea-ice formation**; decreases via **precipitation**, **river runoff**, and **ice melting**; measured with a **refractometer** or **salinometer**.",
                "**Temperature & Thermocline**: Surface layer warmed by sunlight; **thermocline** marks rapid temperature drop with depth; deep ocean remains ~2–4 °C.",
                "**Light Penetration (Photic Zone)**: Sunlight penetrates down to ~200 m (**photic/epipelagic zone**); red wavelengths are absorbed rapidly near the surface while blue light penetrates deepest.",
                "**Hydrostatic Pressure**: Increases by roughly **1 atm (101 kPa) every 10 m** of depth.",
              ],
            },
          ],
          examinerTips: [
            "Explain the biological significance of water's **high specific heat capacity**: ocean temperatures fluctuate far less than land temperatures, preventing thermal shock to marine organisms.",
            "Remember why ice floats: water reaches maximum density at **4 °C** and expands on freezing, forming an insulating surface layer over polar seas.",
          ],
          commonMistakes: [
            "Saying sea-ice formation *decreases* salinity—freezing excludes salt ions, making surrounding unfrozen water **more saline and denser**.",
            "Confusing **halocline** (rapid salinity change) with **thermocline** (rapid temperature change).",
          ],
          recap: [
            "Evaporation, ice formation, and runoff regulate salinity, while light attenuation, thermoclines, and rising pressure define ocean depth zones.",
          ],
        },
        {
          title: "Dissolved Gases and Ocean Acidification",
          body: "Dissolved oxygen (DO) and carbon dioxide (CO₂) solubility depend on temperature, turbulence, photosynthesis, and respiration.",
          groups: [
            {
              subTitle: "Gas Solubility & Carbonate Chemistry",
              bullets: [
                "**Dissolved Oxygen (DO)**: Higher in cold water and turbulent surface waves; produced by **phytoplankton photosynthesis** in the photic zone; consumed by **respiration** and bacterial **decomposition** (creating an oxygen minimum zone below the photic layer).",
                "**CO₂ & Ocean Acidification**: Atmospheric CO₂ dissolves in sea water to form **carbonic acid (H₂CO₃)**, which dissociates into **H⁺** and **bicarbonate (HCO₃⁻)**, lowering pH and reducing **carbonate ions (CO₃²⁻)** needed by corals, molluscs, and crustaceans to build **CaCO₃** shells/skeletons.",
              ],
            },
          ],
          examinerTips: [
            "Remember the gas solubility rule: **colder water holds MORE dissolved gas** (O₂ and CO₂) than warmer water.",
            "Trace ocean acidification step by step: ↑ atmospheric CO₂ -> ↑ dissolved CO₂ -> ↑ H₂CO₃ -> ↑ H⁺ (lower pH) -> ↓ CO₃²⁻ -> weaker CaCO₃ shells.",
          ],
          commonMistakes: [
            "Writing that ocean acidification makes sea water acidic (pH < 7); sea water remains slightly alkaline (~pH 8.1 dropping toward 7.9), though the process is called acidification.",
            "Saying warm tropical water holds more dissolved oxygen than cold polar water.",
          ],
          recap: [
            "Cold, mixed surface waters hold abundant oxygen, while rising atmospheric CO₂ lowers ocean pH and threatens calcifying organisms.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Marine Organisms",
      section: "Syllabus Topic 3",
      topic: "Classification, Plankton, Invertebrates, Fish, Reptiles, Mammals & Adaptations",
      intro:
        "Topic 3 surveys the extraordinary diversity of marine life—from microscopic phytoplankton and zooplankton to cnidarians, molluscs, arthropods, echinoderms, bony and cartilaginous fish, marine reptiles, and marine mammals—highlighting structural and physiological adaptations.",
      subheadings: [
        {
          title: "Plankton, Invertebrates, and Fish Adaptations",
          body: "Marine taxa exhibit specialized body plans for buoyancy, feeding, gas exchange, and osmoregulation.",
          groups: [
            {
              subTitle: "Plankton & Key Invertebrate Phyla",
              bullets: [
                "**Plankton**: Drifters unable to swim against currents—**phytoplankton** (autotrophic diatoms, dinoflagellates) vs **zooplankton** (heterotrophic copepods, krill, meroplankton larvae).",
                "**Cnidaria (Corals, Jellyfish)**: Radial symmetry, stinging **nematocysts**, polyp vs medusa body plans; reef corals host symbiotic **zooxanthellae**.",
                "**Mollusca & Arthropoda**: Molluscs (muscular foot, visceral mass, mantle, e.g., bivalves, cephalopods); Arthropods (jointed appendages, chitinous exoskeleton, moulting/ecdysis, e.g., crabs, krill).",
                "**Echinodermata**: Five-fold radial symmetry, calcareous ossicles, **water vascular system** with tube feet (sea stars, sea urchins).",
              ],
            },
            {
              subTitle: "Cartilaginous vs Bony Fish",
              bullets: [
                "**Chondrichthyes (Sharks, Rays)**: Cartilage skeleton, **placoid scales**, no swim bladder (oil-rich liver for buoyancy), uncovered gill slits, must swim or pump water.",
                "**Osteichthyes (Bony Fish)**: Calcified skeleton, **operculum** covering gills, **swim bladder** for neutral buoyancy, **lateral line** detecting vibrations.",
              ],
            },
          ],
          examinerTips: [
            "Contrast sharks and bony fish on at least three clear features: skeleton (cartilage vs bone), buoyancy organ (oily liver vs swim bladder), and gill covering (exposed slits vs operculum).",
            "Explain *countercurrent exchange* in fish gills: blood and water flow in opposite directions so a concentration gradient for O₂ diffusion is maintained across the entire gill lamella.",
          ],
          commonMistakes: [
            "Calling whales or dolphins 'fish'—they are air-breathing, warm-blooded marine mammals.",
            "Saying phytoplankton are plants; most are unicellular protists or cyanobacteria.",
          ],
          recap: [
            "Invertebrates, sharks, and bony fish showcase specialized adaptations for buoyancy, gas exchange, and survival across marine niches.",
          ],
        },
        {
          title: "Marine Reptiles, Birds, Mammals & Osmoregulation",
          body: "Air-breathing marine vertebrates maintain water balance, thermoregulation, and diving physiology in a salty, cold medium.",
          groups: [
            {
              subTitle: "Higher Marine Vertebrates",
              bullets: [
                "**Marine Reptiles (Sea Turtles, Marine Iguanas)**: Ectothermic, scale-covered, lay amniotic eggs on land, excrete excess salt via **salt glands** near eyes.",
                "**Marine Mammals (Cetaceans, Pinnipeds, Sirenians)**: Endothermic, breathe air via lungs, give live birth, nurse young; insulated by thick **blubber**; diving adaptations include high **myoglobin**, bradycardia (slow heart rate), and collapsible lungs.",
                "**Osmoregulation in Bony Fish**: Marine teleosts are hypotonic to sea water -> lose water by osmosis -> drink sea water and actively excrete salts across **gill chloride cells** with minimal concentrated urine.",
              ],
            },
          ],
          examinerTips: [
            "In osmoregulation questions, state the water potential gradient clearly: marine bony fish have higher water potential inside than surrounding sea water, so they lose water by osmosis across gills.",
            "Link **blubber** both to thermal insulation and streamlined hydrodynamic shape.",
          ],
          commonMistakes: [
            "Saying marine bony fish produce large volumes of dilute urine—that applies to *freshwater* fish, whereas *marine* fish conserve water with tiny volumes of concentrated urine.",
            "Forgetting that sea turtles must return to sandy beaches to lay eggs.",
          ],
          recap: [
            "Salt glands, gill chloride cells, blubber, and diving bradycardia allow vertebrates to thrive in hyperosmotic, cold ocean habitats.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Nutrients and Energy",
      section: "Syllabus Topic 4",
      topic: "Photosynthesis, Chemosynthesis, Food Webs, Trophic Efficiency & Biogeochemical Cycles",
      intro:
        "Topic 4 examines how energy enters marine ecosystems via solar photosynthesis and hydrothermal chemosynthesis, flows inefficiently through food webs and ecological pyramids, and how limiting nutrients (nitrogen, phosphorus, carbon, silicon) cycle through the ocean.",
      subheadings: [
        {
          title: "Primary Productivity, Food Chains & Energy Pyramids",
          body: "Energy enters via autotrophs and dissipates as heat at each trophic transfer, limiting food chain length.",
          groups: [
            {
              subTitle: "Photosynthesis, Chemosynthesis & Energy Transfer",
              bullets: [
                "**Photosynthesis**: Phytoplankton, seaweeds, and seagrasses convert CO₂ + H₂O into glucose + O₂ using light in the photic zone.",
                "**Chemosynthesis**: Bacteria at deep-sea **hydrothermal vents** oxidize **hydrogen sulfide (H₂S)** to fix carbon without sunlight, supporting tube worms (*Riftia*) and vent clams.",
                "**10% Rule & Energy Loss**: ~90% of energy is lost between trophic levels via **respiration/heat**, **undigested faeces**, **excretion**, and uneaten tissues -> **pyramids of energy** are always upright.",
                "**Productivity**: **GPP** (Gross Primary Productivity) minus autotroph respiration ($R$) equals **NPP** (Net Primary Productivity): $\text{NPP} = \text{GPP} - R$.",
              ],
            },
          ],
          examinerTips: [
            "When explaining why marine food chains rarely exceed 4–5 trophic levels, explicitly cite energy losses via respiration, movement, and indigestible parts at each step.",
            "Know that pyramids of **biomass** in the open ocean can be **inverted** (small standing crop of fast-reproducing phytoplankton supporting larger zooplankton biomass), whereas pyramids of **energy** are ALWAYS upright.",
          ],
          commonMistakes: [
            "Saying energy is 'recycled' in ecosystems—energy flows *unidirectionally* and is lost as heat; only *nutrients* are recycled.",
            "Confusing chemosynthesis (using H₂S oxidation) with anaerobic respiration.",
          ],
          recap: [
            "Photosynthesis and vent chemosynthesis drive marine productivity, while ~90% trophic energy loss shapes ecological pyramids.",
          ],
        },
        {
          title: "Marine Nutrient Cycles & Limiting Factors",
          body: "Availability of nitrates, phosphates, silicates, and dissolved carbon limits phytoplankton blooms and drives the biological carbon pump.",
          groups: [
            {
              subTitle: "Nitrogen, Phosphorus & Biological Carbon Pump",
              bullets: [
                "**Limiting Nutrients**: **Nitrates** (amino acids/proteins), **phosphates** (ATP/DNA/phospholipids), **silicates** (diatom frustules), and iron.",
                "**Nutrient Replenishment**: Bacterial **decomposition** of detritus, **upwelling**, and coastal runoff return minerals to the photic zone.",
                "**Biological Carbon Pump**: Phytoplankton fix CO₂ -> consumed by zooplankton -> fecal pellets and dead organisms (**marine snow**) sink to the deep ocean floor, sequestering carbon for centuries.",
              ],
            },
          ],
          examinerTips: [
            "Link seasonal plankton blooms in temperate seas directly to **spring**: increasing light + warming surface + winter-mixed nutrient supply triggers rapid bloom until nutrients are depleted or grazing peaks.",
            "Always name the exact biological molecule requiring the nutrient (e.g., nitrogen for proteins/DNA, magnesium for chlorophyll, silicate for diatom cell walls).",
          ],
          commonMistakes: [
            "Saying phytoplankton blooms happen in summer peak—often summer thermoclines block nutrient upwelling, causing a mid-summer dip in temperate oceans.",
            "Forgetting the role of decomposers (marine bacteria/fungi) in mineralizing organic detritus.",
          ],
          recap: [
            "Upwelling and microbial recycling replenish limiting nutrients, while sinking marine snow drives long-term oceanic carbon storage.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Marine Ecology",
      section: "Syllabus Topic 5",
      topic: "Coral Reefs, Mangroves, Rocky Shores, Estuaries, Symbiosis & Sampling",
      intro:
        "Topic 5 focuses on major marine ecosystems—coral reefs, mangrove forests, sandy/rocky shores, and estuaries—along with ecological interactions (symbiosis, competition, predation) and practical field sampling techniques (quadrats, transects, capture-mark-recapture).",
      subheadings: [
        {
          title: "Key Marine Ecosystems & Ecological Relationships",
          body: "Distinct abiotic stresses shape biodiversity and species adaptations across reefs, mangroves, and intertidal zones.",
          groups: [
            {
              subTitle: "Ecosystems & Symbiosis",
              bullets: [
                "**Coral Reefs**: Require warm (23–29 °C), clear, shallow, well-oxygenated, normal-salinity water so **zooxanthellae** can photosynthesize and supply corals with glucose/O₂ (**mutualism**); protect coastlines and harbour ~25% of marine species.",
                "**Mangrove Swamps**: Halophytic trees with **prop/stilt roots** (stabilize mud, trap sediment, nursery habitat), **pneumatophores** (aerial roots for O₂ in anoxic mud), and salt-excreting leaves.",
                "**Rocky Shores & Estuaries**: Intertidal zonation governed by **desiccation**, wave action, and temperature swings; estuaries experience fluctuating **salinity**.",
                "**Symbiosis**: **Mutualism** (coral–zooxanthellae; cleaner wrasse–host fish), **Commensalism** (remora–shark), **Parasitism** (sea lice–salmon).",
              ],
            },
          ],
          examinerTips: [
            "When explaining **coral bleaching**, state that high sea temperatures (or stress) cause coral polyps to **expel their symbiotic zooxanthellae**, turning the skeleton white and starving the coral of photosynthetic nutrition.",
            "Always tie mangrove adaptations (pneumatophores, prop roots, salt glands) directly to the abiotic challenges of waterlogged, anoxic, saline mud.",
          ],
          commonMistakes: [
            "Saying coral bleaching means the coral turns white because of chemical bleach—it reveals the white CaCO₃ skeleton after zooxanthellae leave.",
            "Confusing mutualism (both benefit) with commensalism (one benefits, host unaffected).",
          ],
          recap: [
            "Symbiosis and specialized abiotic adaptations sustain high biodiversity in reefs, mangroves, and intertidal shores.",
          ],
        },
        {
          title: "Ecological Field Sampling & Practical Skills (AO3)",
          body: "Paper 2 assesses experimental design, sampling reliability, and statistical calculations.",
          groups: [
            {
              subTitle: "Sampling Methods & Lincoln Index",
              bullets: [
                "**Random Quadrats**: Used in uniform habitats to estimate percentage cover or species density without bias (random number coordinates).",
                "**Belt / Line Transects**: Used across environmental gradients (e.g., low-tide to high-tide mark on a rocky shore) to record **zonation**.",
                "**Lincoln Index (Mark–Release–Recapture)**: $N = \frac{n_1 \times n_2}{m_2}$ for mobile organisms; assumes closed population, non-toxic/persistent marks, and equal catchability.",
                "**Simpson's Index of Diversity ($D$)**: Measures biodiversity combining species **richness** and **evenness**.",
              ],
            },
          ],
          examinerTips: [
            "In Paper 2, when asked how to improve sampling reliability, always suggest **increasing the number of quadrat replicates**, using **random coordinates** to avoid bias, and standardizing sampling area/time.",
            "Know when to use a **transect** (measuring distribution across an abiotic gradient) vs **random quadrats** (measuring abundance in a uniform area).",
          ],
          commonMistakes: [
            "Using random quadrats when asked to investigate *zonation* up a shore—zonation requires a **transect** perpendicular to the shoreline.",
            "Forgetting assumptions of the Lincoln Index (e.g., marks must not increase predation visibility or wash off).",
          ],
          recap: [
            "Random quadrats, transects, and capture-mark-recapture allow rigorous quantitative study of marine populations.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Human Influences on the Marine Environment",
      section: "Syllabus Topic 6",
      topic: "Overfishing, Aquaculture, Pollution, Climate Change & Marine Conservation",
      intro:
        "Topic 6 evaluates anthropogenic impacts on marine ecosystems—overfishing, bycatch, aquaculture sustainability, eutrophication, plastic/oil pollution, climate warming—and conservation strategies including Marine Protected Areas (MPAs), quotas, and international treaties.",
      subheadings: [
        {
          title: "Fisheries, Aquaculture, and Marine Pollution",
          body: "Unsustainable harvesting and chemical/plastic waste disrupt food webs and degrade coastal habitats.",
          groups: [
            {
              subTitle: "Overfishing, Eutrophication & Plastics",
              bullets: [
                "**Overfishing & Bycatch**: Industrial trawling depletes breeding stocks faster than recruitment; **bycatch** kills non-target turtles, dolphins, and juveniles; bottom trawling destroys benthic habitats.",
                "**Aquaculture**: Reduces pressure on wild stocks and creates jobs, but concentrated pens can spread sea lice/disease, pollute water with excess feed/antibiotics, and replace mangroves (shrimp ponds).",
                "**Eutrophication**: Agricultural fertilizer runoff (nitrates/phosphates) triggers **algal blooms** -> blocks light -> submerged plants die -> bacterial decomposition consumes O₂ -> **hypoxic dead zones**.",
                "**Plastics & Oil Spills**: Macroplastics entangle/choke fauna; **microplastics** bioaccumulate up food chains; oil coats feathers/gills and blocks light.",
              ],
            },
          ],
          examinerTips: [
            "Explain **eutrophication** as a clear 5-step causal chain: nutrient runoff -> algal bloom -> light blocked & plant death -> bacterial respiration during decay -> dissolved O₂ depletion -> fish suffocation.",
            "Distinguish **bioaccumulation** (toxins building up in one organism's tissues over time) from **biomagnification** (toxin concentration increasing up successive trophic levels).",
          ],
          commonMistakes: [
            "Saying fertilizer runoff *directly* poisons fish—it causes algal blooms whose subsequent **decomposition** strips dissolved oxygen.",
            "Viewing aquaculture as purely positive without noting mangrove destruction or escaped farmed fish risks.",
          ],
          recap: [
            "Overfishing, eutrophication, plastics, and poorly managed aquaculture threaten marine biodiversity and food security.",
          ],
        },
        {
          title: "Marine Conservation & Exam Strategy (Papers 1 & 2)",
          body: "Sustainable management balances ecological recovery with coastal livelihoods, while structured exam answers maximize AO1–AO3 marks.",
          groups: [
            {
              subTitle: "Management Measures & Exam Technique",
              bullets: [
                "**Sustainable Fisheries**: **Catch quotas (TAC)**, minimum **mesh sizes** (allowing juveniles to escape), **closed seasons** during spawning, **turtle excluder devices (TEDs)**, and **Marine Protected Areas (MPAs)** / no-take zones.",
                "**Paper 1 (Theory, 1h 45m, 80m, 50%) & Paper 2 (Data/Practical, 1h 45m, 80m, 50%)**: Show full calculation steps with units; state both sides in 'Evaluate' questions; cite specific marine examples.",
              ],
            },
          ],
          examinerTips: [
            "When evaluating MPAs or fishing quotas, balance ecological recovery (spillover effect replenishing adjacent fisheries) against short-term socioeconomic challenges (enforcing patrols, lost fisher income).",
            "In Paper 2 data questions, describe graph trends quantitatively by quoting start/end values and rates of change.",
          ],
          commonMistakes: [
            "Saying 'ban all fishing'—Cambridge expects realistic, sustainable management strategies like mesh limits, closed spawning seasons, and MPAs.",
            "Omitting units when calculating magnification, salinity, or Lincoln Index estimates.",
          ],
          recap: [
            "MPAs, gear selectivity, quotas, and rigorous quantitative data analysis underpin sustainable marine stewardship and Paper 1–2 success.",
          ],
        },
      ],
    },
  ],
};
