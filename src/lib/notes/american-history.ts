import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE American History (US) (0409) 2025–2027 Syllabus Notes
 * Covers Option A (Emergence of a Nation 1754–1890), Option B (Consolidating the Nation 1890–2000),
 * Depth Studies (Manifest Destiny, Women's Suffrage, US & World, Popular Culture) + Exam Strategy.
 * Strictly text-only with zero figures.
 */
export const AMERICAN_HISTORY: SubjectNotes = {
  id: "american-history",
  name: "American History (US) (0409)",
  code: "0409",
  color: "bg-blue-700",
  chapters: [
    {
      number: 1,
      title: "Option A: Revolution, Constitution & Westward Expansion (1754–1860)",
      section: "Option A — Emergence of a Nation",
      topic: "Independence, US Constitution, Louisiana Purchase, Manifest Destiny & Native Americans",
      intro:
        "Option A (1754–1890) traces how thirteen British colonies forged an independent republic, expanded from the Atlantic to the Pacific, and clashed with Indigenous nations over land and sovereignty.",
      subheadings: [
        {
          title: "American Revolution & the US Constitution",
          body: "Taxation without representation after the Seven Years' War ignited rebellion, leading to a federal republic balanced by checks and balances.",
          groups: [
            {
              subTitle: "Independence & Constitutional Framework",
              bullets: [
                "**Road to Independence**: Stamp Act (1765), Boston Massacre (1770), Boston Tea Party (1773), Intolerable Acts -> **Declaration of Independence (1776)**; Saratoga (1777, French alliance) & Yorktown (1781).",
                "**Constitution (1787) & Bill of Rights (1791)**: Replaced weak Articles of Confederation; **Separation of Powers** (Executive, Bicameral Congress, Supreme Court) + first ten Amendments protecting speech, religion, and due process.",
              ],
            },
          ],
          examinerTips: [
            "Explain *why* the Articles of Confederation failed (no power to tax, no national army, no executive) when evaluating the 1787 Constitution.",
            "Link French military/naval support after Saratoga (1777) directly to British surrender at Yorktown.",
          ],
          commonMistakes: [
            "Confusing the **Declaration of Independence (1776)** with the **US Constitution (1787)**.",
            "Ignoring the Great Compromise (bicameral Congress) and Three-Fifths Compromise in constitutional debates.",
          ],
          recap: [
            "Colonial tax resistance won independence in 1783, while the 1787 Constitution created a durable federal system.",
          ],
        },
        {
          title: "Manifest Destiny, Borders & Impact on Native Americans",
          body: "Territorial acquisitions reshaped North America while displacing Plains and Eastern tribes.",
          groups: [
            {
              subTitle: "Westward Expansion & Plains Wars",
              bullets: [
                "**Border Growth**: **Louisiana Purchase (1803)** doubled US territory; **Texas annexation (1845)** & **Mexican–American War (1846–48)** (Treaty of Guadalupe Hidalgo ceded California/SW); Oregon Treaty (1846) & Gadsden Purchase (1853).",
                "**Impact on Native Americans**: **Indian Removal Act (1830)** & Trail of Tears; **Homestead Act (1862)** & transcontinental railroads destroyed buffalo herds; **Battle of Little Bighorn (1876)** vs **Wounded Knee (1890)**; **Dawes Act (1887)** forced assimilation and allotment.",
              ],
            },
          ],
          examinerTips: [
            "Connect railroad expansion and commercial buffalo hunting directly to the collapse of Plains Indian nomadic independence.",
            "Evaluate **Manifest Destiny** as both ideological justification and driver of sectional conflict over slavery in new territories.",
          ],
          commonMistakes: [
            "Saying the Dawes Act protected tribal land—it broke up communal reservations into individual plots, transferring millions of acres to white settlers.",
            "Forgetting the Missouri Compromise (1820) and Compromise of 1850 linked expansion directly to slavery.",
          ],
          recap: [
            "Westward expansion fulfilled Manifest Destiny for settlers while devastating Native American nations through removal, warfare, and forced assimilation.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Option A: Civil War, Reconstruction & Gilded Age Industry (1850–1890)",
      section: "Option A — Emergence of a Nation",
      topic: "Causes of Civil War, Emancipation, Reconstruction, Industrialization & Immigration",
      intro:
        "Sectional polarization over slavery exploded into the Civil War (1861–65), followed by contested Reconstruction amendments, rapid industrial capitalism, and mass European/Asian immigration.",
      subheadings: [
        {
          title: "The Civil War & Reconstruction (1861–1877)",
          body: "Northern industrial strength and emancipation defeated the Confederacy, yet Reconstruction fell short of lasting racial equality in the South.",
          groups: [
            {
              subTitle: "War & Constitutional Transformation",
              bullets: [
                "**Causes & Course**: Kansas–Nebraska Act (1854), Dred Scott (1857), Lincoln's election (1860) -> secession; **Emancipation Proclamation (1863)**, Gettysburg (1863), Appomattox (1865).",
                "**Reconstruction**: **13th Amendment** (abolished slavery), **14th** (citizenship & equal protection), **15th** (Black male suffrage); Freedmen's Bureau vs Black Codes, KKK violence, and **Compromise of 1877** ending federal troop protection -> Jim Crow.",
              ],
            },
          ],
          examinerTips: [
            "Know the exact distinction between the **13th, 14th, and 15th Amendments**.",
            "Evaluate Reconstruction as a mix of transformative constitutional progress and tragic betrayal after 1877.",
          ],
          commonMistakes: [
            "Saying the Emancipation Proclamation freed all enslaved people everywhere immediately—it applied to Confederate states in rebellion; the **13th Amendment** ended slavery nationwide.",
            "Ignoring economic sharecropping as a trap keeping freedpeople dependent.",
          ],
          recap: [
            "Union victory abolished slavery, but Jim Crow and sharecropping undermined Reconstruction's promise after 1877.",
          ],
        },
        {
          title: "Industrialization & Mass Immigration (1850–1890)",
          body: "Steel, oil, railroads, and millions of immigrants transformed the US into an urban industrial powerhouse.",
          groups: [
            {
              subTitle: "Gilded Age Economy & Immigration",
              bullets: [
                "**Industrial Giants**: Carnegie (steel), Rockefeller (Standard Oil), Vanderbilt (railroads); mechanization, trusts/monopolies, and early labour unions (Knights of Labor, AFL).",
                "**Immigration**: Push factors (poverty, pogroms, famine) & pull factors (factory jobs, Homestead land); tenements, Ellis Island, and **Chinese Exclusion Act (1882)** nativism.",
              ],
            },
          ],
          examinerTips: [
            "Explain *both* positive ('Captains of Industry') and negative ('Robber Barons' crushing unions/competitors) views of Gilded Age tycoons.",
            "Link cheap immigrant labour directly to rapid factory and railway growth.",
          ],
          commonMistakes: [
            "Treating all immigrants as welcomed equally—highlight nativism and the 1882 Chinese Exclusion Act.",
            "Ignoring working conditions and strikes (e.g., Haymarket 1886).",
          ],
          recap: [
            "Railroads, monopolies, and immigrant labour powered industrial growth alongside stark urban inequality.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Option B: Urbanization, 1920s Boom & the Great Depression (1890–1941)",
      section: "Option B — Consolidating the Nation",
      topic: "Progressives, Roaring Twenties, Wall Street Crash & FDR's New Deal",
      intro:
        "Option B (1890–2000) examines Progressive urban reforms, the uneven prosperity and social tensions of the 1920s, the 1929 Wall Street Crash, and Franklin D. Roosevelt's New Deal.",
      subheadings: [
        {
          title: "Progressive Cities & the Roaring Twenties",
          body: "Rapid urbanization prompted Progressive regulation, while 1920s consumerism masked deep rural poverty and cultural backlash.",
          groups: [
            {
              subTitle: "Progressivism & 1920s Contrast",
              bullets: [
                "**Progressive Reform (1890–1920)**: Muckrakers, tenement housing/sanitation laws, trust-busting (T. Roosevelt), **19th Amendment (1920)** women's suffrage.",
                "**1920s Boom & Bust**: Mass car production (Ford assembly line), radio, jazz, credit buying ('buy now, pay later'), vs **farmers' depression**, **Prohibition (18th Amendment)** & organized crime (Al Capone), **Red Scare**, and revived **KKK**.",
              ],
            },
          ],
          examinerTips: [
            "When answering 'Was the 1920s a boom time for *all* Americans?', always contrast urban consumer/stock-market prosperity with **farmers, Black Americans, and traditional workers** left behind.",
            "Link **Prohibition** directly to bootlegging, speakeasies, and gangster power.",
          ],
          commonMistakes: [
            "Describing the 1920s as uniformly prosperous.",
            "Forgetting **Ford's assembly line** stimulated steel, rubber, glass, and highway industries.",
          ],
          recap: [
            "Assembly-line consumerism enriched cities in the 1920s while farmers, minorities, and Prohibition enforcement faced crisis.",
          ],
        },
        {
          title: "Wall Street Crash (1929) & the New Deal",
          body: "Speculation, overproduction, and bank failures triggered the Great Depression, met by FDR's Relief, Recovery, and Reform.",
          groups: [
            {
              subTitle: "Crash & New Deal Alphabet Agencies",
              bullets: [
                "**Causes of 1929 Crash**: Overproduction/falling demand, buying shares **on the margin**, unequal wealth, bank panic -> **Black Tuesday (29 Oct 1929)** -> 25% unemployment, Hoovervilles, Dust Bowl.",
                "**FDR's New Deal (1933–39)**: **Relief** (FERA, CCC, WPA jobs), **Recovery** (AAA farm subsidies, TVA dams), **Reform** (FDIC bank insurance, **Social Security Act 1935**, Wagner Act union rights); opposition from Republicans ('creeping socialism') and Supreme Court.",
              ],
            },
          ],
          examinerTips: [
            "Organize New Deal evaluation cleanly into **Relief, Recovery, and Reform** with named Alphabet Agencies (CCC, WPA, TVA, FDIC, Social Security).",
            "Remember WWII mobilization—not the New Deal alone—finally ended mass unemployment in 1941.",
          ],
          commonMistakes: [
            "Saying President Hoover did literally nothing—he passed the RFC and Hoover Dam, though too little and too late due to 'rugged individualism'.",
            "Confusing **AAA** (agriculture) with **NRA** (industry).",
          ],
          recap: [
            "FDR's Alphabet Agencies restored banking confidence and social safety nets, though full employment awaited WWII.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Option B: Civil Rights, Cold War & Domestic Politics (1890–2000)",
      section: "Option B — Consolidating the Nation",
      topic: "Civil Rights 1890–1970, Cold War Foreign Policy, McCarthyism & Post-1945 Society",
      intro:
        "Chapter 4 covers the African American Civil Rights struggle, US global leadership in the Cold War (containment, Korea, Cuba, Vietnam, détente), and post-1945 domestic challenges including McCarthyism, Great Society, Watergate, and Reaganomics.",
      subheadings: [
        {
          title: "African American Civil Rights (1890–1970)",
          body: "Legal challenges, non-violent direct action, and militant Black Power dismantled legal segregation while exposing economic inequality.",
          groups: [
            {
              subTitle: "Key Milestones & Leadership",
              bullets: [
                "**Jim Crow Era**: *Plessy v. Ferguson* (1896, 'separate but equal'), Booker T. Washington vs W.E.B. Du Bois (NAACP), Great Migration.",
                "**Non-Violent Direct Action (1954–65)**: *Brown v. Board* (1954), **Montgomery Bus Boycott (1955–56)**, Little Rock Nine (1957), Sit-ins & Freedom Rides, Birmingham & **March on Washington (1963)** -> **Civil Rights Act (1964)** & **Voting Rights Act (1965)**.",
                "**Black Power**: Malcolm X, Stokely Carmichael, Black Panthers; urban riots (Watts 1965) highlighted northern poverty and police brutality.",
              ],
            },
          ],
          examinerTips: [
            "Distinguish **Civil Rights Act 1964** (banned segregation in public places/employment) from **Voting Rights Act 1965** (outlawed literacy tests and protected voter registration).",
            "Compare Martin Luther King Jr.'s integrationist non-violence with Malcolm X's Black nationalism.",
          ],
          commonMistakes: [
            "Saying *Brown v. Board* ended all segregation overnight—southern 'massive resistance' delayed integration for years.",
            "Ignoring the role of grassroots students (SNCC) and women (Rosa Parks, Fannie Lou Hamer).",
          ],
          recap: [
            "Supreme Court rulings, mass non-violent protests, and federal legislation ended Jim Crow by 1965.",
          ],
        },
        {
          title: "Cold War Foreign Policy & Domestic Challenges (1945–2000)",
          body: "Containing communism abroad reshaped US diplomacy while triggering domestic anti-communist paranoia, protest, and conservative resurgence.",
          groups: [
            {
              subTitle: "Global Role & Domestic Shifts",
              bullets: [
                "**Containment**: **Truman Doctrine (1947)**, Marshall Plan, Berlin Airlift, NATO, **Korean War (1950–53)**, **Cuban Missile Crisis (1962)**, **Vietnam War (1965–73)** (Tet Offensive, anti-war protests, Paris Accords), Nixon's Détente & Reagan's end of Cold War.",
                "**Domestic Challenges**: **McCarthyism (1950–54)**, JFK New Frontier & LBJ **Great Society**, **Watergate Scandal (1972–74)** (Nixon resignation), 1970s stagflation & Reaganomics.",
              ],
            },
          ],
          examinerTips: [
            "Connect **Vietnam** directly to **domestic credibility loss** alongside Watergate—both eroded public trust in the presidency.",
            "In Cold War essays, compare the outcomes of Korea (stalemate containment), Cuba (diplomatic avoidance of nuclear war), and Vietnam (military/political failure).",
          ],
          commonMistakes: [
            "Confusing the **1961 Bay of Pigs** invasion with the **1962 Cuban Missile Crisis**.",
            "Saying Nixon was impeached and removed—he **resigned** in August 1974 before the House voted on impeachment.",
          ],
          recap: [
            "Cold War containment, Vietnam's crisis, and Watergate reshaped modern American foreign and domestic politics.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Depth Studies: Manifest Destiny, Suffrage, US & World, Culture",
      section: "Paper 2 — Depth Studies",
      topic: "Depth Studies A–D Source-Based Historical Investigation",
      intro:
        "Paper 2 tests source analysis across one chosen Depth Study: (A) Manifest Destiny 1830–1880, (B) Women's Suffrage 1866–1920, (C) US & the World 1880–1917, or (D) American Society & Popular Culture c.1920–1970.",
      subheadings: [
        {
          title: "Key Knowledge Across Depth Studies A–D",
          body: "Contextual knowledge anchors source evaluation (provenance, purpose, reliability, and cross-referencing).",
          groups: [
            {
              subTitle: "Depth Study Highlights",
              bullets: [
                "**A. Manifest Destiny (1830–80)**: Overland trails (Oregon/California), Gold Rush (1849), transcontinental railroad (1869), cattle boom, homesteading hardships, Plains Indian wars.",
                "**B. Women's Suffrage (1866–1920)**: Seneca Falls legacy, NWSA (Anthony/Stanton) vs AWSA -> NAWSA, Alice Paul's militant NWP pickets, WWI contribution -> **19th Amendment (1920)**.",
                "**C. US & the World (1880–1917)**: Turner's Frontier Thesis, **Spanish–American War (1898)** (Philippines/Cuba/Puerto Rico), Open Door China, T. Roosevelt's Panama Canal & Big Stick, **WWI neutrality to 1917 entry** (Lusitania, Zimmermann Telegram).",
                "**D. Popular Culture (1920–70)**: Hollywood & Jazz Age, 1950s suburbs/TV/teenager rock 'n' roll (Elvis), 1960s counterculture/hippies/Woodstock.",
              ],
            },
          ],
          examinerTips: [
            "Always combine **specific source details** with **contextual knowledge** in Paper 2 source questions—never rely on generic stock phrases like 'it is biased'.",
            "Identify *who* wrote a source, *when*, and *for what audience* to evaluate reliability accurately.",
          ],
          commonMistakes: [
            "Summarizing a source's contents without answering *why* it was produced or *how useful* it is.",
            "Forgetting that WWI women's war work helped win moderate congressional backing for the 19th Amendment.",
          ],
          recap: [
            "Contextualizing primary sources within Depth Studies A–D unlocks top Paper 2 marks.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Papers 1 & 2 and Personal Study Exam Mastery (0409)",
      section: "Assessment & Exam Technique",
      topic: "Paper 1 Essays, Paper 2 Source Evaluation & Component 3 Personal Study",
      intro:
        "American History 0409 assesses Paper 1 Making of a Nation (46%, 2 hrs), Paper 2 Depth Study (35%, 1h 45m), and Component 3 Personal Study (19%, 1,400–1,600 word research essay). Mastering level-of-response writing and source cross-referencing secures Grade A*.",
      subheadings: [
        {
          title: "Exam Technique & Component 3 Personal Study",
          body: "Structured analytical explanation and multi-source corroboration distinguish top scripts.",
          groups: [
            {
              subTitle: "Papers 1, 2 & 3 Strategy",
              bullets: [
                "**Paper 1 (4, 6, 10-mark structure)**: Short factual recall -> explained causation -> balanced 'How far / To what extent' comparative judgment.",
                "**Paper 2 Source Questions**: Cross-reference agreements/disagreements explicitly; evaluate provenance (author, date, purpose, tone); in the final multi-source essay, test the hypothesis using **both supporting and challenging sources** plus own knowledge.",
                "**Component 3 Personal Study (1,400–1,600 words)**: Formulate an analytical historical question ('To what extent...'), use primary + secondary evidence, evaluate interpretations, and cite cleanly within strict word limits.",
              ],
            },
          ],
          examinerTips: [
            "In the final Paper 2 hypothesis question, explicitly group sources into 'Sources supporting the view' and 'Sources challenging the view' and weigh reliability.",
            "Stay strictly inside the 1,400–1,600 word range for Component 3.",
          ],
          commonMistakes: [
            "Treating a Personal Study as a descriptive biography rather than an analytical debate.",
            "Using only half the sources in Paper 2's final essay.",
          ],
          recap: [
            "Causal explanation, rigorous source cross-referencing, and analytical Personal Study research complete 0409 mastery.",
          ],
        },
      ],
    },
  ],
};
