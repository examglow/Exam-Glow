import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE Accounting (0452) & Accounting (9–1) (0985) 2027–2029 Syllabus Notes
 * Covers Fundamentals, Double Entry & Prime Entry, Verification & Errors,
 * Accounting Procedures (Depreciation, Irrecoverable Debts, Accruals),
 * Financial Statements (Sole Traders, Partnerships, Companies, Clubs, Manufacturing),
 * and Accounting Ratios & Exam Mastery. Strictly text-only with zero figures.
 */
export const ACCOUNTING: SubjectNotes = {
  id: "accounting",
  name: "Accounting (0452)",
  code: "0452",
  color: "bg-mint",
  chapters: [
    {
      number: 1,
      title: "Fundamentals, Double Entry & Books of Prime Entry",
      section: "Syllabus Sections 1 & 2",
      topic: "Accounting Equation, Ledgers, Business Documents & Books of Prime Entry",
      intro:
        "Sections 1 and 2 establish the language of financial accounting: distinguishing bookkeeping from accounting, applying the accounting equation, recording debit/credit double entries across ledgers, and summarizing business documents in books of prime entry.",
      subheadings: [
        {
          title: "Accounting Equation, Double Entry & Prime Entry Books",
          body: "Every financial transaction has a dual effect that keeps Assets equal to Capital plus Liabilities.",
          groups: [
            {
              subTitle: "Core Bookkeeping Mechanics",
              bullets: [
                "**Accounting Equation**: $\text{Assets} = \text{Capital} + \text{Liabilities}$ (Drawings reduce Capital; Profit increases Capital).",
                "**Double Entry (DEAD CLIC)**: **D**ebit **E**xpenses, **A**ssets, **D**rawings when increasing; **C**redit **L**iabilities, **I**ncome, **C**apital when increasing.",
                "**Documents & Prime Entry**: Invoice -> Sales/Purchases Journal; Credit Note -> Returns Journals; Petty Cash Voucher -> Petty Cash Book (Imprest system); General Journal (opening entries, non-current asset credit purchases, error corrections).",
                "**Three-Column Cash Book**: Cash, Bank, and Discount Allowed (debit side) / Discount Received (credit side); **contra entries (C)** between Cash and Bank.",
              ],
            },
          ],
          examinerTips: [
            "Always remember **Discount Allowed** is an expense (debit) while **Discount Received** is income (credit)—discounts columns are totalled and posted, never balanced like cash/bank.",
            "Distinguish **trade discount** (deducted on invoice, never recorded in ledger) from **cash discount** (for prompt payment, recorded in cash book).",
          ],
          commonMistakes: [
            "Recording trade discounts in the Discount Allowed/Received accounts.",
            "Balancing the discount columns in a three-column cash book instead of transferring totals.",
          ],
          recap: [
            "DEAD CLIC double-entry rules, trade vs cash discounts, and prime entry journals keep ledgers balanced.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Verification: Trial Balance, Error Correction & Bank Reconciliation",
      section: "Syllabus Section 3",
      topic: "Errors Not Affecting Trial Balance, Suspense Accounts, Bank Rec & Control Accounts",
      intro:
        "Section 3 covers verifying accounting accuracy through trial balances, correcting errors using journal entries and suspense accounts, reconciling cash books with bank statements, and preparing Sales/Purchases Ledger Control Accounts.",
      subheadings: [
        {
          title: "Errors, Suspense Accounts & Bank Reconciliation",
          body: "Systematic error detection separates errors revealed by a Trial Balance from those hidden by equal debits and credits.",
          groups: [
            {
              subTitle: "Verification Systems",
              bullets: [
                "**6 Errors NOT Affecting Trial Balance**: **Omission**, **Commission** (wrong person's account), **Principle** (wrong class, e.g., motor expense vs vehicle asset), **Original Entry**, **Complete Reversal**, **Compensating**.",
                "**Suspense Account**: Holds temporary difference when Trial Balance fails to agree; cleared via General Journal entries; adjust Draft Profit for income/expense corrections.",
                "**Bank Reconciliation**: Update Cash Book (bank charges, direct debits, dishonoured cheques, credit transfers) -> prepare Bank Rec Statement (+ **unpresented cheques**, $-$ **uncredited deposits**).",
                "**Control Accounts**: Summarize total trade receivables (SLCA) and total trade payables (PLCA) to detect fraud/errors.",
              ],
            },
          ],
          examinerTips: [
            "Never put **unpresented cheques** or **uncredited deposits** into the updated Cash Book—they are already recorded by the business and belong ONLY on the Bank Reconciliation Statement.",
            "Know the exact effect of each error on **Profit for the Year**: only errors involving **Income or Expenses** (including purchases/sales/closing inventory) change profit!",
          ],
          commonMistakes: [
            "Confusing **Error of Commission** (wrong personal account, same class) with **Error of Principle** (wrong class of account, e.g., asset vs expense).",
            "Putting bank charges on the Bank Reconciliation Statement instead of updating the Cash Book.",
          ],
          recap: [
            "Distinguishing 6 hidden errors, updating Cash Books before Bank Rec, and using Control Accounts ensure ledger integrity.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Accounting Procedures: Depreciation, Accruals & Bad Debts",
      section: "Syllabus Section 4",
      topic: "Capital vs Revenue, Depreciation, Disposal, Accruals/Prepayments & Inventory",
      intro:
        "Section 4 applies the prudence, matching (accruals), and consistency principles to non-current asset depreciation and disposals, accrued/prepaid expenses and income, irrecoverable debts, provisions for doubtful debts, and inventory valuation.",
      subheadings: [
        {
          title: "Depreciation, Disposals, Accruals & Doubtful Debts",
          body: "Matching revenues and costs to the correct accounting period prevents overstated profits or assets.",
          groups: [
            {
              subTitle: "Period-End Adjustments",
              bullets: [
                "**Capital vs Revenue**: Capital expenditure (long-term asset purchase/improvement -> Statement of Financial Position); Revenue expenditure (day-to-day running/repairs -> Income Statement).",
                "**Depreciation & Disposal**: **Straight-line** ($\frac{\text{Cost} - \text{Residual}}{\text{Life}}$) vs **Reducing balance** ($\% \times \text{NBV}$); **Disposal Account** compares Cost vs Accumulated Depreciation + Proceeds to find Profit/Loss on disposal.",
                "**Accruals & Prepayments**: Expense owing (**accrued**, current liability, add to expense); Expense paid in advance (**prepaid**, current asset, subtract from expense).",
                "**Irrecoverable Debts & Provision**: Write off bad debt; **Provision for Doubtful Debts** ($\Delta$ only goes to Income Statement: increase = expense, decrease = other income); **Inventory** valued at lower of **Cost and Net Realisable Value (NRV)**.",
              ],
            },
          ],
          examinerTips: [
            "Remember ONLY the **change** in Provision for Doubtful Debts enters the Income Statement; the **full closing provision** is deducted from Trade Receivables in the Statement of Financial Position.",
            "In a Disposal Account, transfer Cost (Debit), Accumulated Depreciation (Credit), and Sale Proceeds (Credit); balance gives Profit or Loss.",
          ],
          commonMistakes: [
            "Charging the *entire* closing Provision for Doubtful Debts as an expense in the Income Statement.",
            "Valuing damaged inventory at cost when NRV is lower (violates Prudence).",
          ],
          recap: [
            "Accrual matching, disposal T-accounts, doubtful-debt changes, and lower-of-cost-or-NRV inventory safeguard accuracy.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Financial Statements: Sole Traders, Partnerships & Companies",
      section: "Syllabus Section 5 (Part A)",
      topic: "Income Statement, Statement of Financial Position, Appropriation & Equity",
      intro:
        "Section 5A prepares financial statements for sole traders, partnerships (Appropriation Account and Partners' Capital/Current Accounts), and limited liability companies (Statement of Changes in Equity, share capital, reserves, debentures).",
      subheadings: [
        {
          title: "Sole Traders, Partnerships & Limited Companies",
          body: "Different ownership structures share or retain profits according to partnership agreements or company law.",
          groups: [
            {
              subTitle: "Financial Statements",
              bullets: [
                "**Sole Trader**: Income Statement (Revenue $-$ Sales Returns $-$ Cost of Sales $=$ Gross Profit; $+$ Other Income $-$ Expenses $=$ Profit) + SOFP (Non-current + Current Assets $=$ Capital $+$ Liabilities).",
                "**Partnerships**: **Appropriation Account** starts with Profit -> $+$ Interest on Drawings -> $-$ Interest on Capital -> $-$ Partner Salaries -> share Residual Profit in PSR; post to **Current Accounts** (keeping Capital fixed).",
                "**Limited Companies**: **Statement of Changes in Equity** (Ordinary Share Capital, General Reserve, Retained Earnings); **interim** dividends paid & **proposed** final dividends (note: proposed dividends are NOT a liability until approved); **Debentures** are non-current liabilities paying finance cost interest.",
              ],
            },
          ],
          examinerTips: [
            "Check partnership **Interest on Drawings** vs **Interest on Capital**: Interest on Drawings *increases* divisible profit (added in Appropriation, debited to Current Account); Interest on Capital *decreases* divisible profit (subtracted, credited to Current Account).",
            "Distinguish **debenture interest** (expense in Income Statement) from **ordinary dividends** (appropriation in Statement of Changes in Equity).",
          ],
          commonMistakes: [
            "Putting ordinary dividends inside the Income Statement as an expense.",
            "Adding drawings to Current Account credits instead of debiting them.",
          ],
          recap: [
            "Clean Income Statement layout, Appropriation T-rules, and Equity vs Liability separation prevent presentation deductions.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Clubs, Manufacturing & Incomplete Records",
      section: "Syllabus Section 5 (Part B)",
      topic: "Receipts & Payments, Income & Expenditure, Manufacturing Account & Mark-Up/Margin",
      intro:
        "Section 5B covers non-profit clubs/societies (Receipts & Payments vs Income & Expenditure, Accumulated Fund), manufacturing accounts (Prime Cost + Factory Overheads), and incomplete records (Statement of Affairs, Mark-Up vs Margin).",
      subheadings: [
        {
          title: "Clubs, Manufacturing & Incomplete Records",
          body: "Converting cash summaries into accrual-based surplus or cost of production.",
          groups: [
            {
              subTitle: "Specialized Accounts",
              bullets: [
                "**Clubs & Societies**: **Receipts & Payments** (cash summary) vs **Income & Expenditure** (accrual-adjusted subscriptions -> **Surplus/Deficit**); Capital = **Accumulated Fund**.",
                "**Manufacturing**: **Prime Cost** (Direct Materials + Direct Labour + Direct Expenses) + **Factory Overheads** + Opening WIP $-$ Closing WIP $=$ **Cost of Production** (transferred to Trading section).",
                "**Incomplete Records**: Capital comparison / Statement of Affairs; **Mark-Up** ($\frac{\text{GP}}{\text{Cost}}$) vs **Margin** ($\frac{\text{GP}}{\text{Revenue}}$); Control accounts to find missing credit sales/purchases.",
              ],
            },
          ],
          examinerTips: [
            "For **Subscriptions Account**, remember subscriptions **in arrears** at start/end are assets (Debit b/d, Credit c/d), while subscriptions **in advance** are liabilities (Credit b/d, Debit c/d).",
            "Convert **Mark-Up to Margin** cleanly: e.g., $25\%$ mark-up ($1/4$ on cost) equals $1/(4+1) = 20\%$ margin on selling price.",
          ],
          commonMistakes: [
            "Putting factory machinery depreciation inside the Income Statement instead of **Factory Overheads** in the Manufacturing Account.",
            "Confusing **Surplus** (non-profit club) with **Profit** (trading business).",
          ],
          recap: [
            "Accrual-adjusted subscriptions, Prime Cost + Overheads, and Mark-Up/Margin conversions complete Section 5.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Accounting Ratios, Principles & Exam Mastery (Papers 1 & 2)",
      section: "Syllabus Sections 6 & 7",
      topic: "Profitability, Liquidity, Efficiency Ratios, Accounting Principles & Exam Technique",
      intro:
        "Chapters 6 synthesizes profitability, liquidity, and efficiency ratio analysis, ethical/accounting principles (Prudence, Consistency, Materiality, Going Concern, Business Entity), and strategy for Paper 1 (MCQ) and Paper 2 (Structured Written).",
      subheadings: [
        {
          title: "Ratio Analysis, Principles & Exam Technique",
          body: "Interpreting financial ratios to advise stakeholders on liquidity, profitability, and credit control.",
          groups: [
            {
              subTitle: "Key Ratios & Principles",
              bullets: [
                "**Profitability**: Gross Margin ($\frac{\text{GP}}{\text{Rev}}\times 100$), Profit Margin ($\frac{\text{Profit}}{\text{Rev}}\times 100$), **ROCE** ($\frac{\text{Profit before interest}}{\text{Capital Employed}}\times 100$).",
                "**Liquidity & Efficiency**: **Current Ratio** ($\frac{\text{CA}}{\text{CL}}$, ideal 1.5–2:1); **Liquid (Acid Test)** ($\frac{\text{CA} - \text{Inventory}}{\text{CL}}$, ideal ~1:1); Trade Receivables/Payables Turnover (days); Rate of Inventory Turnover.",
                "**Accounting Principles**: Business Entity, Money Measurement, Historic Cost, Realisation, Consistency, Prudence, Materiality, Matching, Going Concern.",
              ],
            },
          ],
          examinerTips: [
            "Always express ratios to **2 decimal places** with exact units ($\text{\%}$, $:1$, $\text{days}$, or $\text{times}$) and explain *why* a ratio changed in 5-mark 'Advise' questions.",
            "In Paper 2 'Recommend whether...' questions, give **both** financial reasons (ratios/profit/cash) and non-financial reasons (staff morale, customer loyalty) before making a clear recommendation.",
          ],
          commonMistakes: [
            "Including **inventory** in the Liquid (Acid Test) Ratio.",
            "Using $\text{days}$ when a question asks for Inventory Turnover in **times**.",
          ],
          recap: [
            "Accurate 2 d.p. ratios with units and balanced financial/non-financial recommendations maximize Accounting marks.",
          ],
        },
      ],
    },
  ],
};
