import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE Global Perspectives (0457) 2025–2029 Syllabus Notes
 * Skills-based syllabus covering Written Exam (AO1 Research/Analysis/Evaluation),
 * Individual Report (AO1/AO2), Team Project (AO1/AO2/AO3 Collaboration & Reflection),
 * Evidence Evaluation, Perspectives Synthesis & Exam Mastery.
 * Strictly text-only with zero figures.
 */
export const GLOBAL_PERSPECTIVES: SubjectNotes = {
  id: "global-perspectives",
  name: "Global Perspectives (0457)",
  code: "0457",
  color: "bg-lavender",
  chapters: [
    {
      number: 1,
      title: "Core Skills: Global, National & Local Perspectives",
      section: "Foundations of 0457",
      topic: "Distinguishing Issues, Causes, Consequences & Multi-Level Perspectives",
      intro:
        "Cambridge IGCSE Global Perspectives (0457) assesses transferable research, reasoning, and evaluation skills rather than memorized facts. Every global topic—from climate change and migration to AI and inequality—is examined through **personal, local, national, and global** lenses.",
      subheadings: [
        {
          title: "Analysing Causes, Consequences & Perspectives",
          body: "A 'perspective' is more than a bare opinion—it is a reasoned viewpoint shaped by values, evidence, and context.",
          groups: [
            {
              subTitle: "Perspective Framework",
              bullets: [
                "**Issue vs Perspective**: An **issue** is a contested problem; a **perspective** is a viewpoint held by a stakeholder (e.g., rural farmers vs urban consumers vs international NGOs) backed by reasoning.",
                "**Scale Levels**: **Personal** (individual experience), **Local/National** (community/government policy), **Global** (transnational treaties, UN, global supply chains).",
                "**Causes & Consequences**: Tracing root drivers and cascading social, economic, and environmental effects.",
              ],
            },
          ],
          examinerTips: [
            "Always explain *why* a stakeholder holds a perspective (their economic interest, cultural background, or ethical priority), not just *what* they think.",
            "Contrast at least two genuinely different perspectives rather than two minor variations of the same view.",
          ],
          commonMistakes: [
            "Writing 'I agree with Source A' without evaluating the reasoning or counter-perspectives.",
            "Treating a bare fact ('temperatures rose by 1 °C') as a 'perspective'.",
          ],
          recap: [
            "Understanding stakeholder reasoning across personal, local, national, and global levels anchors Global Perspectives.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Written Exam: Evaluating Evidence, Bias & Arguments",
      section: "Component 1 — Written Exam",
      topic: "Fact vs Opinion, Value Judgments, Bias, Provenance & Argument Strength",
      intro:
        "Component 1 Written Exam (35%, 1h 25m) tests source analysis across unseen global stimuli. Candidates distinguish facts, opinions, predictions, and value judgments, critique source reliability, and judge which argument is more convincing.",
      subheadings: [
        {
          title: "Evaluating Sources & Comparing Arguments",
          body: "Testing reliability through expertise, vested interest, sample size, date, and corroboration.",
          groups: [
            {
              subTitle: "Source Evaluation Criteria",
              bullets: [
                "**Claims**: **Fact** (verifiable), **Opinion** (belief), **Prediction** (future claim), **Value Judgment** (ethical 'should/must/good/bad').",
                "**Reliability Checks**: **Author expertise**, **bias/vested interest** (who funds or benefits?), **evidence quality** (peer-reviewed data vs anecdote), **recency**, **balance** (acknowledges counter-arguments?).",
                "**Comparing Two Arguments**: Weigh *both* strengths and weaknesses of Argument A and Argument B before concluding which is stronger.",
              ],
            },
          ],
          examinerTips: [
            "Never dismiss a source merely as 'biased because it's on the internet'—pinpoint the **exact vested interest or missing evidence** in the printed text.",
            "In Question 3 ('Which argument is more convincing?'), evaluate **reasoning, evidence, and counter-arguments** for BOTH speakers.",
          ],
          commonMistakes: [
            "Agreeing with the speaker whose opinion you personally share instead of evaluating whose *evidence and logic* are stronger.",
            "Confusing a **prediction** ('will rise by 2040') with a verifiable **fact**.",
          ],
          recap: [
            "Specific provenance critique, claim classification, and balanced argument comparison secure Component 1 marks.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Written Exam: Testing Claims & Proposing Solutions",
      section: "Component 1 — Question 2 & 4",
      topic: "Designing Research Checks & Evaluating Action Plans",
      intro:
        "Questions 2 and 4 of the Written Exam test practical research thinking: how to verify an unsubstantiated claim, and how to recommend and justify the most effective policy or action to address a global issue.",
      subheadings: [
        {
          title: "Testing Claims & Justifying Actions",
          body: "Proposing realistic verification methods and weighing feasibility, cost, and impact of solutions.",
          groups: [
            {
              subTitle: "Verification & Action Evaluation",
              bullets: [
                "**Testing a Claim**: Suggest specific primary/secondary methods (large representative survey, official census/WHO statistics, controlled comparison) and explain **why** they verify the claim.",
                "**Question 4 Decision Essay**: Compare 2–3 possible actions (e.g., education campaign vs government tax vs international law) on **cost, timescale, feasibility, resistance, and long-term impact** before choosing one.",
              ],
            },
          ],
          examinerTips: [
            "In Question 4, explain clearly **why your chosen action is better than the alternatives** you rejected.",
            "Keep suggested verification methods specific (name *who* you would survey and *what* data you would compare).",
          ],
          commonMistakes: [
            "Writing 'ask Google' as a way to test a statistical claim.",
            "Listing only positives of your chosen solution in Question 4 without addressing drawbacks or alternatives.",
          ],
          recap: [
            "Targeted verification design and multi-criteria comparison of policy solutions earn top marks in Q2 and Q4.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Component 2: The Individual Report (1,500–2,000 Words)",
      section: "Component 2 — Individual Report",
      topic: "Research Question Design, Multi-Perspective Synthesis & Critical Reflection",
      intro:
        "The Individual Report (30%, 1,500–2,000 words) is an independent research essay on a global topic. Candidates frame a focused, debatable research question, investigate global/national/local perspectives, evaluate sources, and reflect on how research shaped their view.",
      subheadings: [
        {
          title: "Structuring a High-Scoring Individual Report",
          body: "Moving from a clear debatable question through causes, consequences, and evaluated solutions.",
          groups: [
            {
              subTitle: "Report Architecture",
              bullets: [
                "**Focused Question**: Frame a debatable question with clear scope (e.g., *'Should plastic packaging be banned globally to reduce marine pollution?'*).",
                "**Causes, Consequences & Perspectives**: Contrast global, national, and local/personal perspectives using credible cited sources.",
                "**Source Evaluation & Reflection**: Critique reliability/bias of key sources; evaluate possible courses of action; reflect honestly on how evidence changed or nuanced your personal perspective.",
              ],
            },
          ],
          examinerTips: [
            "Embed **source evaluation** naturally where you use sources (e.g., noting a corporate report's vested interest) rather than dumping a detached paragraph at the end.",
            "Keep strictly within **1,500–2,000 words** and include consistent citations and a bibliography.",
          ],
          commonMistakes: [
            "Choosing an overly broad descriptive title ('All about climate change') with no clear debate.",
            "Forgetting the personal **reflection** explaining how research challenged or deepened your thinking.",
          ],
          recap: [
            "A focused debatable question, contrasting perspectives, embedded source critique, and honest reflection define an A* Individual Report.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Component 3: Team Project (Action & Reflective Paper)",
      section: "Component 3 — Team Project",
      topic: "Team Goal, Practical Local Action, Evidence of Impact & Individual Reflection",
      intro:
        "The Team Project (35%) combines collaborative planning and a real local action addressing a global issue (Team Element) with an Individual Reflective Paper (750–1,000 words) evaluating teamwork, personal contribution, and action impact.",
      subheadings: [
        {
          title: "Executing the Team Action & Writing the Reflection",
          body: "Demonstrating measurable community action, intercultural/team collaboration, and candid self-evaluation.",
          groups: [
            {
              subTitle: "Team Project Components",
              bullets: [
                "**Team Action & Explanation**: Choose a concrete goal (e.g., school waste-sorting drive, community workshop) linked to different cultural/local perspectives; collect measurable **evidence of outcome** (survey before/after, participation count).",
                "**Reflective Paper (750–1,000 words)**: Evaluate what worked well and what failed in both **teamwork/communication** and **action impact**, suggesting realistic improvements.",
              ],
            },
          ],
          examinerTips: [
            "Design an action whose impact can be **measured** (e.g., pre- and post-campaign quiz scores or kilograms recycled) so your reflection has concrete evidence.",
            "Be candid about team challenges (missed deadlines, disagreements) and how you resolved them—overly rosy reflections lose evaluation marks.",
          ],
          commonMistakes: [
            "Confusing the Team Project with an awareness poster alone—there must be a purposeful, planned **action** linked to perspectives.",
            "Describing what the team did step-by-step instead of **evaluating** strengths, weaknesses, and learning.",
          ],
          recap: [
            "Measurable local action plus candid, evidence-based reflection on teamwork and impact earn top Component 3 marks.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Synthesizing Global Perspectives & Exam Pacing",
      section: "Assessment & Exam Mastery",
      topic: "Time Allocation, Command Words & Cross-Checking Evidence",
      intro:
        "Chapter 6 consolidates timing and command-word discipline across the Written Exam (1h 25m) so candidates allocate sufficient minutes to high-tariff evaluation essays.",
      subheadings: [
        {
          title: "Written Exam Pacing & Command Words",
          body: "Matching answer depth to mark tariffs across Questions 1–4.",
          groups: [
            {
              subTitle: "Exam Execution",
              bullets: [
                "**Time Budget (85 mins)**: ~15 mins Q1 (short retrieval/fact-opinion), ~20 mins Q2 (testing claims/reliability), ~20 mins Q3 (comparing arguments), ~30 mins Q4 (24-mark action evaluation).",
                "**Command Words**: *Identify* (brief), *Explain* (why/how), *Evaluate/Justify* (weigh pros/cons + reach verdict).",
              ],
            },
          ],
          examinerTips: [
            "Never spend 30 minutes on Question 1—protect at least 25–30 minutes for Question 4's extended decision essay.",
            "Quote brief source phrases or cite 'Source 3, lines 12–14' to ground every evaluation point.",
          ],
          commonMistakes: [
            "Running out of time on Question 4.",
            "Writing generic claims unattached to the printed stimulus sources.",
          ],
          recap: [
            "Disciplined time budgeting and source-grounded evaluation complete Global Perspectives mastery.",
          ],
        },
      ],
    },
  ],
};
