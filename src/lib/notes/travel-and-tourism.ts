import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE Travel & Tourism (0471) 2027–2029 Syllabus Notes
 * Covers Key Concepts & Types of Tourism, Global Tourism & Sustainability,
 * Travel & Tourism Organisations, Customer Service, Destination Marketing,
 * and Papers 1 & 2 Scenario Exam Mastery. Strictly text-only with zero figures.
 */
export const TRAVEL_AND_TOURISM: SubjectNotes = {
  id: "travel-and-tourism",
  name: "Travel & Tourism (0471)",
  code: "0471",
  color: "bg-lilac",
  chapters: [
    {
      number: 1,
      title: "Introduction to Travel & Tourism Concepts",
      section: "Syllabus Topic 1",
      topic: "Types of Tourism, Tourists, Destinations, Seasonality & Transport",
      intro:
        "Topic 1 establishes core industry terminology: domestic, inbound, and outbound tourism; leisure, business (MICE), and VFR travel; tourist typologies; destination categories; and seasonality challenges.",
      subheadings: [
        {
          title: "Tourism Classifications, Destinations & Seasonality",
          body: "Categorizing travellers, destinations, and seasonal demand fluctuations.",
          groups: [
            {
              subTitle: "Core Industry Definitions",
              bullets: [
                "**Main Types**: **Domestic** (within own country), **Inbound** (non-residents visiting a country), **Outbound** (residents travelling abroad), **Day trip** (<24 hrs, no overnight stay).",
                "**Purposes & Tourist Types**: Leisure, **MICE** (Meetings, Incentives, Conferences, Exhibitions), **VFR** (Visiting Friends & Relatives), **Ecotourists**, **Responsible tourists**, **Specific needs**.",
                "**Seasonality**: Peak vs off-peak demand driven by climate, school holidays, and events; managed via off-peak discounts, festivals, and all-weather attractions.",
              ],
            },
          ],
          examinerTips: [
            "Always distinguish **inbound** (foreign visitors arriving *into* a country, earning foreign exchange) from **outbound** (residents leaving a country).",
            "Explain **seasonality** impacts on BOTH businesses (idle staff/revenue dips) and local workers (temporary seasonal unemployment).",
          ],
          commonMistakes: [
            "Confusing *inbound* and *outbound* perspectives.",
            "Forgetting that day trippers do not stay overnight.",
          ],
          recap: [
            "Clear classification of tourism flows, MICE/leisure segments, and seasonality solutions anchors Topic 1.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Global Tourism, Impacts & Sustainable Management",
      section: "Syllabus Topic 2",
      topic: "Demand Factors, NTOs/DMCs, Multiplier Effect, Impacts & Ecotourism",
      intro:
        "Topic 2 examines macro-factors shaping tourism demand (economic, social, technological, political, environmental), the roles of NTOs/DMCs/NGOs, and balancing positive and negative economic, environmental, and sociocultural impacts.",
      subheadings: [
        {
          title: "Economic, Environmental & Sociocultural Impacts",
          body: "Maximizing positive multiplier benefits while controlling leakage, overcrowding, and cultural erosion.",
          groups: [
            {
              subTitle: "Impacts & Sustainable Stewardship",
              bullets: [
                "**Economic**: **Multiplier effect** (tourist spending circulates locally -> jobs, GDP, infrastructure) vs **economic leakage** (profits sent to foreign multinationals/imported goods) and inflation.",
                "**Environmental**: Conservation funding & protected parks vs habitat loss, litter, water scarcity, and carbon emissions.",
                "**Sociocultural**: Cultural pride & heritage preservation vs **demonstration effect**, commodification of traditions, and overcrowding.",
                "**Organisations**: **NTOs** (National Tourism Organisations), **DMCs** (Destination Management Companies), **NGOs**, **TICs** (Tourist Information Centres).",
              ],
            },
          ],
          examinerTips: [
            "Explain **economic leakage** with a concrete example (e.g., foreign-owned all-inclusive resort importing food and repatriating profits).",
            "In 6-mark sustainability questions, propose practical measures like **carrying capacity limits**, **local sourcing**, and **timed ticketing**.",
          ],
          commonMistakes: [
            "Listing only positive tourism impacts when asked to evaluate destination development.",
            "Confusing **demonstration effect** (locals imitating tourist lifestyles) with **cultural preservation**.",
          ],
          recap: [
            "Sustainable tourism maximizes local multiplier retention while protecting ecosystems and authentic culture.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Travel & Tourism Organisations & Channels",
      section: "Syllabus Topic 3",
      topic: "Chain of Distribution, Tour Operators, Travel Agents, Accommodation & Transport",
      intro:
        "Topic 3 maps the interdependent structure of the tourism supply chain: principals (airlines, hotels, attractions), tour operators (wholesalers), travel agents (retailers), and direct digital distribution.",
      subheadings: [
        {
          title: "Supply Chain, Interdependence & Dynamic Packaging",
          body: "How providers package, distribute, and adapt transport, accommodation, and ancillary services.",
          groups: [
            {
              subTitle: "Organisations & Distribution",
              bullets: [
                "**Chain of Distribution**: **Principals** (airlines, hotels, cruise lines) -> **Tour Operators** (assemble package holidays: transport + accommodation + transfers) -> **Travel Agents / OTAs** (retailers selling to customers) or **Direct Selling** (websites/apps).",
                "**Accommodation & Catering**: Serviced (hotels, resorts, B&Bs) vs self-catering (villas, campsites, hostels); board bases (RO, B&B, HB, FB, AI).",
                "**Interdependence & Integration**: Vertical (tour operator owns airline/hotel) vs Horizontal (hotel chain buys another hotel brand).",
              ],
            },
          ],
          examinerTips: [
            "Explain why **direct online booking / OTAs** save commission and enable **dynamic packaging** (tailored flights + hotels), while traditional agents offer expert advice and ATOL/financial protection.",
            "Distinguish **tour operator** (creates/wholesales packages) from **travel agent** (retails to customers).",
          ],
          commonMistakes: [
            "Confusing **tour operators** with **travel agents**.",
            "Mixing up **Half Board** (breakfast + one main meal) with **Full Board** (all three meals).",
          ],
          recap: [
            "Understanding principals, wholesalers, retailers, and digital OTAs explains modern tourism distribution.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Customer Service & Quality Standards",
      section: "Syllabus Topic 4",
      topic: "Internal/External Customers, Service Delivery, Complaints & Cultural Sensitivity",
      intro:
        "Topic 4 focuses on Paper 1's core customer-service theme: meeting internal and external customer needs, resolving complaints professionally, accommodating accessibility/dietary needs, and measuring service quality.",
      subheadings: [
        {
          title: "Customer Service Delivery, Complaints & Accessibility",
          body: "High-quality service builds loyalty, positive word-of-mouth, and competitive advantage.",
          groups: [
            {
              subTitle: "Service Excellence",
              bullets: [
                "**Internal vs External Customers**: Internal (colleagues/suppliers needing clear communication & training) vs External (tourists, families, business travellers, specific needs).",
                "**Handling Complaints**: Listen actively without interrupting -> apologize sincerely -> investigate/offer fair solution (upgrade, refund, voucher) -> follow up.",
                "**Quality Measurement**: Mystery shoppers, feedback surveys, TripAdvisor/online reviews, staff appraisal.",
              ],
            },
          ],
          examinerTips: [
            "Always apply customer-service answers to the **exact scenario business** (e.g., airport lounge vs eco-lodge) and the **exact customer type**.",
            "Remember **good internal customer service** (well-trained, motivated staff) directly produces better external customer experiences.",
          ],
          commonMistakes: [
            "Suggesting staff argue back or blame the customer during a complaint.",
            "Forgetting physical/sensory accessibility adaptations (ramps, braille, quiet rooms).",
          ],
          recap: [
            "Empathetic complaint resolution, accessibility awareness, and quality audits sustain customer loyalty.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Destination Marketing & Promotion (Paper 2 Focus)",
      section: "Syllabus Topic 5",
      topic: "Market Research, Segmentation, SWOT/PESTLE, Marketing Mix (4Ps) & Branding",
      intro:
        "Topic 5 anchors Paper 2 (Managing and Marketing Destinations): primary/secondary market research, segmentation, SWOT & PESTLE situational analysis, destination branding, and the 4Ps Marketing Mix.",
      subheadings: [
        {
          title: "Market Research, Segmentation, SWOT & the 4Ps",
          body: "Positioning a destination or tourism product to attract target segments profitably and sustainably.",
          groups: [
            {
              subTitle: "Marketing Frameworks",
              bullets: [
                "**Market Research & Segmentation**: Primary (surveys, focus groups) vs Secondary (UNWTO stats, census); segment by demographics, psychographics/lifestyle, and purpose.",
                "**SWOT & PESTLE**: Internal **S**trengths/**W**eaknesses vs external **O**pportunities/**T**hreats; **P**olitical, **E**conomic, **S**ocial, **T**echnological, **L**egal, **E**nvironmental.",
                "**4Ps Marketing Mix**: **Product** (USP, lifecycle), **Price** (penetration, skimming, seasonal, bundle), **Place** (distribution channels, digital), **Promotion** (social media influencers, trade fairs, PR, AIDA).",
              ],
            },
          ],
          examinerTips: [
            "Keep **SWOT** strictly separated: Strengths/Weaknesses are **internal** to the destination/company, while Opportunities/Threats are **external**.",
            "Always match pricing and promotion strategies to the **target segment** named in the Paper 2 case study.",
          ],
          commonMistakes: [
            "Listing an external competitor or exchange rate as an internal 'Weakness' instead of a 'Threat'.",
            "Describing 'Place' as physical geography instead of **distribution channels** (OTAs, direct booking, agents).",
          ],
          recap: [
            "Segmented 4Ps, accurate SWOT/PESTLE separation, and brand USP drive Paper 2 destination marketing.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Papers 1 & 2 Scenario Exam Mastery (0471)",
      section: "Assessment & Exam Technique",
      topic: "Case-Study Application, Command Words & 6/9-Mark Evaluation Essays",
      intro:
        "Both Paper 1 (Key Terms & Concepts, 50%) and Paper 2 (Managing & Marketing Destinations, 50%) are scenario-based. Contextual application and balanced evaluative essays separate Grade A* from Grade C.",
      subheadings: [
        {
          title: "Case-Study Application & Extended Evaluation",
          body: "Using stimulus facts explicitly to justify every analytical and evaluative point.",
          groups: [
            {
              subTitle: "Exam Technique",
              bullets: [
                "**Context Is Mandatory**: Quote or reference specific details from the printed insert/scenario (prices, visitor demographics, location features).",
                "**6-Mark & 9-Mark Evaluations**: Weigh both advantages and disadvantages (or two strategic options), analyze impact on stakeholders, and give a **clear justified recommendation**.",
              ],
            },
          ],
          examinerTips: [
            "Every paragraph in a 6-mark or 9-mark answer should follow **Point -> Scenario Evidence -> Impact on Business/Destination**.",
            "Watch command words: *State/Identify* (1-line answer) vs *Explain* (give reason/impact) vs *Evaluate/Discuss* (two sides + conclusion).",
          ],
          commonMistakes: [
            "Writing textbook theory with zero mention of the specific hotel, airline, or destination in the case study.",
            "Omitting a final verdict in 'Recommend/Evaluate' questions.",
          ],
          recap: [
            "Scenario-anchored evidence, clear command-word precision, and justified conclusions secure Grade A* in 0471.",
          ],
        },
      ],
    },
  ],
};
