import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE Accounting (0452) & Accounting (9–1) (0985) 2027–2029 Syllabus Notes
 * Exact 7-chapter structure matching Syllabus Sections 1–7 and every sub-topic (1.1–7.3).
 * Strictly text-only with zero figures.
 */
export const ACCOUNTING: SubjectNotes = {
  id: "accounting",
  name: "Accounting (0452)",
  code: "0452",
  color: "bg-mint",
  chapters: [
    {
      number: 1,
      title: "The Fundamentals of Accounting",
      section: "Syllabus Section 1",
      topic: "1.1 Purpose of Accounting & 1.2 The Accounting Equation",
      intro:
        "Section 1 introduces the distinction between bookkeeping and accounting, why businesses prepare financial records to measure profit and financial position, and how the accounting equation links Assets, Liabilities, and Capital.",
      subheadings: [
        {
          title: "1.1 The Purpose of Accounting",
          body: "Bookkeeping records daily financial transactions systematically, whereas accounting summarizes, interprets, and communicates that financial information to aid business decision-making.",
          groups: [
            {
              subTitle: "Key Distinctions & Roles",
              bullets: [
                "**Bookkeeping**: Detailed recording of all financial transactions in ledgers and books of prime entry.",
                "**Accounting**: Using bookkeeping records to prepare financial statements (Income Statement and Statement of Financial Position) and analyse profitability, liquidity, and cash flow.",
                "**Users of Accounting**: Owners (profit/return), managers (pricing/cost control), banks/lenders (repayment ability), trade payables (creditworthiness), employees (job security), tax authorities.",
              ],
            },
          ],
          examinerTips: [
            "Always distinguish **bookkeeping** (recording transactions) from **accounting** (interpreting and preparing statements for decision-making).",
            "State the **exact decision** a user makes (e.g., a bank checks liquidity and gearing to decide whether to approve a loan).",
          ],
          commonMistakes: [
            "Saying bookkeeping and accounting mean the exact same thing.",
            "Writing vague uses like 'to see how the business is doing' instead of naming profit, cash flow, or solvency.",
          ],
          recap: [
            "State two differences between bookkeeping and accounting. [2]",
            "Explain why a supplier (trade payable) inspects a business's financial statements. [2]",
          ],
        },
        {
          title: "1.2 The Accounting Equation",
          body: `Every business is a separate entity whose resources (Assets) are funded by either the owner (Capital) or external parties (Liabilities).

| Element | Definition | Examples |
| --- | --- | --- |
| **Assets** | Resources owned by the business | Premises, machinery, inventory, trade receivables, cash/bank |
| **Liabilities** | Amounts owed by the business to outsiders | Bank loans, trade payables, bank overdraft, accrued expenses |
| **Capital (Owner's Equity)** | Amount owed by the business to the owner | Initial cash introduced + profit − drawings |`,
          groups: [
            {
              subTitle: "Formula & Transaction Effects",
              bullets: [
                "**Core Equation**: $\text{Assets} = \text{Capital} + \text{Liabilities}$ (and $\text{Capital} = \text{Assets} - \text{Liabilities}$).",
                "**Dual Effect**: Purchasing inventory on credit increases Assets (Inventory) AND increases Liabilities (Trade Payables), keeping the equation balanced.",
              ],
            },
          ],
          examinerTips: [
            "Remember **Drawings** (cash or goods taken by the owner for personal use) reduce **Capital**.",
            "Check whether an asset is **non-current** (held >1 year, e.g., delivery van) or **current** (converted to cash within 1 year, e.g., inventory).",
          ],
          commonMistakes: [
            "Treating **trade receivables** (customers who owe us) as a liability instead of a current asset.",
            "Treating **bank overdraft** as an asset—it is a current liability.",
          ],
          recap: [
            "State the accounting equation. [1]",
            "A business buys a vehicle for $12,000 paying by cheque. State the effect on non-current assets and current assets. [2]",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Sources and Recording of Data",
      section: "Syllabus Section 2",
      topic: "2.1 Double Entry, 2.2 Business Documents & 2.3 Books of Prime Entry",
      intro:
        "Section 2 covers the dual-aspect double-entry system, source documents issued during trading, and books of prime entry (journals and cash books) that organize transactions before posting to ledgers.",
      subheadings: [
        {
          title: "2.1 The Double Entry System of Book-keeping",
          body: `Using **DEAD CLIC**, every transaction has one Debit (Dr) entry and an equal Credit (Cr) entry across Nominal, Sales, Purchases, and General Ledgers.

| Account Type | To Increase | To Decrease |
| --- | --- | --- |
| **Expenses, Assets, Drawings (DEAD)** | Debit (Dr) | Credit (Cr) |
| **Liabilities, Income, Capital (CLIC)** | Credit (Cr) | Debit (Dr) |`,
          groups: [
            {
              subTitle: "Ledger Division & Balancing",
              bullets: [
                "**Sales Ledger**: Individual credit customers' accounts (trade receivables).",
                "**Purchases Ledger**: Individual credit suppliers' accounts (trade payables).",
                "**General (Nominal) Ledger**: Assets, liabilities, capital, revenues, expenses.",
                "**Balancing Accounts**: Total larger side, insert `balance c/d` on smaller side, bring down `balance b/d` on opposite side for next period.",
              ],
            },
          ],
          examinerTips: [
            "Write exact account names in the `Details` column (the *opposite* account in the double entry)—never write 'Sales' inside the Sales Account!",
            "Always bring down `balance b/d` below the totals on the correct side.",
          ],
          commonMistakes: [
            "Debiting Sales Revenue when goods are sold (Sales is income -> Credit).",
            "Forgetting to bring down `balance b/d` after writing `balance c/d`.",
          ],
          recap: [
            "State the double entry to record cash sales of $400. [2]",
            "Identify the ledger in which each supplier's personal account is kept. [1]",
          ],
        },
        {
          title: "2.2 Business Documents",
          body: "Source documents provide objective evidence of transactions and determine which book of prime entry is updated.",
          groups: [
            {
              subTitle: "Core Documents & Discounts",
              bullets: [
                "**Invoice**: Issued by seller for credit sales (records net amount after **trade discount**).",
                "**Credit Note**: Issued by seller when goods are returned or overcharged (reduces amount owed).",
                "**Debit Note**: Sent by buyer requesting a credit note for faulty/returned goods.",
                "**Statement of Account**: Monthly summary of invoices, credit notes, and payments sent by seller to credit customer.",
                "**Cheque Counterfoil / Receipt / Bank Statement**: Evidence of payments, cash receipts, and bank charges/direct debits.",
              ],
            },
          ],
          examinerTips: [
            "**Trade discount** (bulk/trade deduction) is deducted directly on the invoice and is NEVER entered in the ledger; **cash discount** (for prompt payment) IS recorded in the cash book.",
            "Remember the **Credit Note** is always issued by the **seller** (who credits the buyer's account).",
          ],
          commonMistakes: [
            "Posting a **debit note** directly into the Returns Inwards/Outwards Journal—only **credit notes** are posted.",
            "Recording trade discounts in Discount Allowed/Received.",
          ],
          recap: [
            "Distinguish between a trade discount and a cash discount. [2]",
            "Name the document issued by a supplier when goods are returned by a credit customer. [1]",
          ],
        },
        {
          title: "2.3 Books of Prime Entry",
          body: "Books of prime entry group similar transactions to keep the General Ledger uncluttered.",
          groups: [
            {
              subTitle: "The Seven Books of Prime Entry",
              bullets: [
                "**Sales Journal & Sales Returns Journal**: Credit sales (invoices issued) and returns from credit customers (credit notes issued).",
                "**Purchases Journal & Purchases Returns Journal**: Credit purchases of goods for resale (invoices received) and returns to suppliers (credit notes received).",
                "**Three-Column Cash Book**: Cash, Bank, and Discount Allowed (Dr) / Discount Received (Cr); **contra entries (C)** record cash banked or withdrawn.",
                "**Petty Cash Book (Imprest System)**: Fixed float restored each period by reimbursing exact spent amount.",
                "**General Journal**: Opening entries, credit purchases/sales of **non-current assets**, irrecoverable debts, and error corrections.",
              ],
            },
          ],
          examinerTips: [
            "Credit purchase of a **machine** (non-current asset) goes in the **General Journal**, NOT the Purchases Journal (which is strictly for goods for resale).",
            "Total the Cash Book discount columns and post totals to Discount Allowed (Dr) and Discount Received (Cr)—never balance discount columns.",
          ],
          commonMistakes: [
            "Entering cash sales in the Sales Journal (cash sales go straight into the Cash Book).",
            "Balancing discount columns with `c/d` and `b/d`.",
          ],
          recap: [
            "Name the book of prime entry used to record the purchase of office equipment on credit. [1]",
            "Explain how the imprest system of petty cash operates. [3]",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Verification of Accounting Records",
      section: "Syllabus Section 3",
      topic: "3.1 Trial Balance, 3.2 Error Correction, 3.3 Bank Reconciliation & 3.4 Control Accounts",
      intro:
        "Section 3 covers four verification tools: the Trial Balance, Journal & Suspense error corrections, Bank Reconciliation Statements, and Sales/Purchases Ledger Control Accounts.",
      subheadings: [
        {
          title: "3.1 The Trial Balance",
          body: "A Trial Balance lists all ledger balances on a given date to verify that total Debits equal total Credits.",
          groups: [
            {
              subTitle: "Purpose & Limitations",
              bullets: [
                "**Debit Column**: Assets, Expenses, Drawings, Sales Returns.",
                "**Credit Column**: Liabilities, Income/Sales, Capital, Purchases Returns, Provisions.",
                "**Limitation**: Agreement does NOT prove zero errors—six types of error leave Debits equal to Credits.",
              ],
            },
          ],
          examinerTips: [
            "Check **Carriage Inwards** (Debit, expense/cost of sales) vs **Returns Inwards** (Debit, sales returns) vs **Returns Outwards** (Credit, purchases returns).",
            "Remember closing inventory does NOT normally appear inside the Trial Balance—it appears as a note beneath it.",
          ],
          commonMistakes: [
            "Putting Provision for Doubtful Debts or Accumulated Depreciation in the Debit column (they are Credit balances).",
            "Putting Drawings in the Credit column.",
          ],
          recap: [
            "State two purposes of preparing a trial balance. [2]",
            "Explain why a trial balance can agree even when errors exist. [2]",
          ],
        },
        {
          title: "3.2 Correction of Errors & Suspense Account",
          body: "Errors not affecting the Trial Balance are corrected directly via the General Journal; errors causing an imbalance use a temporary Suspense Account.",
          groups: [
            {
              subTitle: "Hidden Errors vs Suspense Errors",
              bullets: [
                "**6 Errors NOT Affecting Trial Balance**: **Omission** (completely omitted), **Commission** (wrong personal account, same class), **Principle** (wrong class, e.g., asset debited to expense), **Original Entry** (wrong figure in both), **Complete Reversal** (Dr and Cr swapped), **Compensating** (two equal opposite errors).",
                "**Suspense Account**: Opened for the Trial Balance difference; cleared as single-sided, casting, or transposition errors are journalized.",
                "**Effect on Profit**: Only errors involving **Income or Expenses** (including purchases, sales, returns, closing inventory) alter Draft Profit.",
              ],
            },
          ],
          examinerTips: [
            "In a Complete Reversal correction (e.g., $200 cash paid to Ali was debited to Cash and credited to Ali), the journal entry must be for **double** the amount ($400) to cancel the wrong side AND enter the right side.",
            "Show `+` or `−` clearly for every item in a Statement of Corrected Profit.",
          ],
          commonMistakes: [
            "Adjusting Draft Profit for an error between two Balance Sheet accounts (e.g., cash vs trade payable—zero profit effect).",
            "Confusing Error of Commission with Error of Principle.",
          ],
          recap: [
            "Distinguish between an error of commission and an error of principle, giving one example of each. [4]",
            "Explain why a suspense account is opened. [2]",
          ],
        },
        {
          title: "3.3 Bank Reconciliation",
          body: "Updating the Cash Book for bank-initiated items and reconciling timing differences explains why the Cash Book bank balance differs from the Bank Statement.",
          groups: [
            {
              subTitle: "Two-Stage Reconciliation",
              bullets: [
                "**Stage 1 — Update Cash Book**: Record items on Bank Statement missing from Cash Book (bank charges, bank interest, direct debits, standing orders, credit transfers, dishonoured cheques).",
                "**Stage 2 — Bank Reconciliation Statement**: Start with Bank Statement balance -> **Add uncredited deposits** (lodgements not yet cleared) -> **Less unpresented cheques** (cheques issued not yet banked) $=$ **Updated Cash Book balance**.",
              ],
            },
          ],
          examinerTips: [
            "Always adjust for **bank errors** on the Bank Reconciliation Statement, and **business Cash Book errors** inside the updated Cash Book.",
            "Watch out for an **overdrawn** Bank Statement or Cash Book balance (signs reverse!).",
          ],
          commonMistakes: [
            "Entering unpresented cheques inside the updated Cash Book.",
            "Reversing the +/- signs for unpresented cheques and uncredited deposits.",
          ],
          recap: [
            "State two reasons why a business prepares a bank reconciliation statement. [2]",
            "Define an unpresented cheque and an uncredited deposit. [2]",
          ],
        },
        {
          title: "3.4 Control Accounts",
          body: "Sales Ledger Control Account (SLCA) and Purchases Ledger Control Account (PLCA) summarize total trade receivables and payables to verify personal ledgers.",
          groups: [
            {
              subTitle: "SLCA & PLCA Entries",
              bullets: [
                "**SLCA (Trade Receivables — Asset)**: Debit opening bal, credit sales, dishonoured cheques, interest charged; Credit cash/cheques received, discount allowed, sales returns, irrecoverable debts written off, **contra (set-off)**.",
                "**PLCA (Trade Payables — Liability)**: Credit opening bal, credit purchases, interest charged; Debit payments, discount received, purchases returns, **contra (set-off)**.",
              ],
            },
          ],
          examinerTips: [
            "**Cash sales** and **cash purchases** NEVER appear in Control Accounts (they only track *credit* customers/suppliers).",
            "**Provision for doubtful debts** does NOT appear in the SLCA.",
          ],
          commonMistakes: [
            "Including cash sales in the SLCA.",
            "Putting Discount Allowed on the Debit side of SLCA (it reduces receivables -> Credit).",
          ],
          recap: [
            "State two purposes of preparing control accounts. [2]",
            "Explain what a contra entry between SLCA and PLCA represents. [2]",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Accounting Procedures",
      section: "Syllabus Section 4",
      topic: "4.1 Capital/Revenue, 4.2 Depreciation/Disposal, 4.3 Accruals, 4.4 Bad Debts & 4.5 Inventory",
      intro:
        "Section 4 applies period-end adjustments so financial statements follow prudence and accruals matching rather than raw cash receipts.",
      subheadings: [
        {
          title: "4.1 Capital and Revenue Expenditure and Receipts",
          body: "Misclassifying capital and revenue items distorts both Profit for the Year and Non-Current Assets.",
          groups: [
            {
              subTitle: "Classification Rules",
              bullets: [
                "**Capital Expenditure**: Buying, installing, delivering, or legally acquiring/improving a non-current asset (>1 yr) -> Statement of Financial Position.",
                "**Revenue Expenditure**: Day-to-day running costs, repairs, maintenance, insurance -> Income Statement.",
                "**Capital vs Revenue Receipts**: Sale of non-current asset / loan / owner capital (Capital) vs sales revenue / rent received / commission (Revenue).",
              ],
            },
          ],
          examinerTips: [
            "Delivery, installation, and legal fees on a **new** machine are **capital expenditure** (part of asset cost); annual servicing/repairs later are **revenue expenditure**.",
            "Explain profit impact clearly: treating capital expenditure as revenue *understates* profit and non-current assets.",
          ],
          commonMistakes: [
            "Classifying initial installation/delivery of a new machine as revenue expense.",
            "Classifying a shop repainting/repair as capital expenditure.",
          ],
          recap: [
            "Classify: (a) legal fees to buy premises, (b) annual vehicle insurance, (c) proceeds from selling old machinery. [3]",
          ],
        },
        {
          title: "4.2 Depreciation and Disposal of Non-Current Assets",
          body: "Depreciation spreads an asset's depreciable cost over its useful life (matching & prudence).",
          groups: [
            {
              subTitle: "Methods & Disposal T-Account",
              bullets: [
                "**Straight-Line**: $\frac{\text{Cost} - \text{Residual Value}}{\text{Useful Life}}$ (equal charge each year; suits buildings/leases).",
                "**Reducing Balance**: $\% \times \text{Net Book Value (Cost} - \text{Accum. Dep.)}$ (higher charge in early years; suits vehicles/computers).",
                "**Revaluation**: $\text{Opening Value} + \text{Purchases} - \text{Closing Value}$ (suits loose tools).",
                "**Disposal Account**: Dr Asset Cost; Cr Accumulated Depreciation; Cr Sale Proceeds (Bank/Cash); difference transfers to Income Statement as Profit or Loss on Disposal.",
              ],
            },
          ],
          examinerTips: [
            "Check whether depreciation policy charges a **full year in year of purchase and none in year of sale** or **pro-rata by months**.",
            "Always transfer the **total** accumulated depreciation of the sold asset into the Disposal Account.",
          ],
          commonMistakes: [
            "Calculating reducing-balance depreciation on original cost instead of Net Book Value.",
            "Crediting Disposal Proceeds to the Sales Revenue Account.",
          ],
          recap: [
            "Explain two reasons why businesses charge depreciation on non-current assets. [2]",
            "Compare straight-line and reducing-balance depreciation for delivery vehicles. [3]",
          ],
        },
        {
          title: "4.3 Other Payables and Other Receivables (Accruals & Prepayments)",
          body: "Matching adjusts cash paid/received for amounts still owing or paid in advance at year end.",
          groups: [
            {
              subTitle: "Adjustment Rules",
              bullets: [
                "**Accrued Expense (Other Payable)**: Expense incurred but unpaid -> **add** to Income Statement expense; show as **Current Liability**.",
                "**Prepaid Expense (Other Receivable)**: Expense paid for next period -> **subtract** from expense; show as **Current Asset**.",
                "**Accrued Income (Other Receivable)** vs **Prepaid Income (Other Payable)**: Income earned not received (+ income, Current Asset) vs income received in advance (− income, Current Liability).",
              ],
            },
          ],
          examinerTips: [
            "In ledger expense accounts: opening/closing **prepayments** sit on Dr (b/d) and Cr (c/d); opening/closing **accruals** sit on Cr (b/d) and Dr (c/d).",
            "Remember the **Income Statement transfer** is the balancing figure in the expense account.",
          ],
          commonMistakes: [
            "Putting an accrued expense under Current Assets.",
            "Forgetting to reverse opening accruals/prepayments.",
          ],
          recap: [
            "State the accounting principle applied when adjusting for accrued expenses. [1]",
            "Show where prepaid rent appears in the Statement of Financial Position. [2]",
          ],
        },
        {
          title: "4.4 Irrecoverable Debts and Allowance for Irrecoverable Debts",
          body: "Prudence ensures trade receivables are not overstated when customers may fail to pay.",
          groups: [
            {
              subTitle: "Bad Debts, Recovery & Allowance",
              bullets: [
                "**Irrecoverable (Bad) Debt**: Dr Irrecoverable Debts (expense), Cr Customer Account.",
                "**Recovered Debt**: Dr Bank/Cash, Cr Debts Recovered (other income).",
                "**Allowance (Provision) for Irrecoverable Debts**: Only the **change** ($\Delta$) enters the Income Statement (increase = expense; decrease = other income); **full closing allowance** is deducted from Trade Receivables in SOFP.",
              ],
            },
          ],
          examinerTips: [
            "Always write off specific irrecoverable debts **before** calculating a percentage Allowance on the remaining Trade Receivables.",
            "Only the **increase or decrease** in the allowance affects profit!",
          ],
          commonMistakes: [
            "Putting the full closing allowance as an expense in the Income Statement.",
            "Calculating the percentage allowance before subtracting written-off bad debts.",
          ],
          recap: [
            "Explain how a decrease in the allowance for irrecoverable debts affects profit for the year. [2]",
          ],
        },
        {
          title: "4.5 Valuation of Inventory",
          body: "Under Prudence, inventory is valued at the **lower of Cost and Net Realisable Value (NRV)**.",
          groups: [
            {
              subTitle: "Cost vs NRV",
              bullets: [
                "**Cost**: Purchase price + carriage inwards/import duties to bring goods to current location/condition.",
                "**Net Realisable Value (NRV)**: Estimated selling price minus any further completion/repair/selling costs.",
                "**Item-by-Item Rule**: Apply lower of cost and NRV to each inventory category separately, never on grand totals.",
              ],
            },
          ],
          examinerTips: [
            "If goods cost $500, can sell for $540, but need $80 of repairs first, $\text{NRV} = 540 - 80 = \$460 < \$500$, so value at **$460**.",
            "Remember overstating closing inventory **overstates** both Gross Profit and Profit for the Year.",
          ],
          commonMistakes: [
            "Forgetting to subtract repair/selling expenses when calculating NRV.",
            "Valuing inventory at selling price instead of lower of cost and NRV.",
          ],
          recap: [
            "Define Net Realisable Value (NRV) and state the accounting principle behind inventory valuation. [3]",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Preparation of Financial Statements",
      section: "Syllabus Section 5",
      topic: "5.1 Sole Traders, 5.2 Partnerships, 5.3 Companies, 5.4 Manufacturing, 5.5 Clubs & 5.6 Incomplete Records",
      intro:
        "Section 5 applies accounting adjustments to prepare complete Income Statements and Statements of Financial Position across six entity types.",
      subheadings: [
        {
          title: "5.1 Sole Traders & 5.2 Partnerships",
          body: "Sole traders keep all profit; partnerships share profit via an Appropriation Account and separate Capital/Current Accounts.",
          groups: [
            {
              subTitle: "Sole Traders & Partnerships",
              bullets: [
                "**Sole Trader**: Trading section (Revenue − Sales Returns − Cost of Sales = Gross Profit) -> Profit & Loss (+ Other Income − Expenses = Profit for the Year) -> SOFP.",
                "**Partnership Appropriation**: Profit + Interest on Drawings − Interest on Capital − Partner Salaries = Residual Profit shared in Profit-Sharing Ratio.",
                "**Capital vs Current Accounts**: Fixed Capital stays constant; Current Account records salaries, interest, profit share, minus drawings and interest on drawings.",
              ],
            },
          ],
          examinerTips: [
            "**Interest on Partner's Loan** is a business finance expense in the **Income Statement**, NOT an appropriation.",
            "Note that a debit balance on a Partner's Current Account means the partner owes the firm (negative equity).",
          ],
          commonMistakes: [
            "Subtracting Interest on Drawings instead of adding it in Appropriation.",
            "Putting partner drawings inside the Income Statement.",
          ],
          recap: [
            "State two advantages of maintaining separate Capital and Current accounts in a partnership. [2]",
          ],
        },
        {
          title: "5.3 Limited Companies",
          body: "Companies raise finance via Ordinary Shares and Debentures, reporting equity movements in a Statement of Changes in Equity.",
          groups: [
            {
              subTitle: "Share Capital, Reserves & Dividends",
              bullets: [
                "**Limited Liability**: Shareholders' risk is limited to their share investment.",
                "**Statement of Changes in Equity**: Tracks Ordinary Share Capital, General Reserve, and Retained Earnings (+ Profit − Dividends paid − Transfers to General Reserve).",
                "**Debentures vs Dividends**: Debenture interest is an **expense** (Income Statement) and **non-current liability**; **interim/final dividends paid** appear in Changes in Equity; **proposed** final dividends are NOT a current liability.",
              ],
            },
          ],
          examinerTips: [
            "Never put **dividends** inside the Income Statement—they belong in the **Statement of Changes in Equity**.",
            "Remember **General Reserve** is part of Equity (retained profits), NOT a cash pot.",
          ],
          commonMistakes: [
            "Including proposed dividends as a Current Liability on the SOFP.",
            "Treating debentures as Equity instead of Non-Current Liabilities.",
          ],
          recap: [
            "Distinguish between ordinary shares and debentures. [4]",
          ],
        },
        {
          title: "5.4 Manufacturing Accounts, 5.5 Clubs & 5.6 Incomplete Records",
          body: "Specialized statements for factories, non-profit societies, and single-entry traders.",
          groups: [
            {
              subTitle: "Manufacturing, Clubs & Incomplete Records",
              bullets: [
                "**Manufacturing**: Raw Materials Consumed (Op Inv + Purchases + Carriage In − Cl Inv) + Direct Labour + Direct Expenses = **Prime Cost**; + Factory Overheads + Op WIP − Cl WIP = **Cost of Production**.",
                "**Clubs & Societies**: **Receipts & Payments** (cash) vs **Income & Expenditure** (accruals -> **Surplus/Deficit**); **Subscriptions Account** adjusts arrears (Asset) & advance (Liability); **Accumulated Fund** replaces Capital.",
                "**Incomplete Records**: Statement of Affairs ($\text{Capital} = \text{Assets} - \text{Liabilities}$); Control Accounts for missing credit sales/purchases; **Mark-Up** ($\frac{\text{GP}}{\text{Cost}}$) vs **Margin** ($\frac{\text{GP}}{\text{Revenue}}$).",
              ],
            },
          ],
          examinerTips: [
            "Convert Mark-Up to Margin cleanly: $20\%$ mark-up ($1/5$) $= 1/6$ ($16.67\%$) margin.",
            "In Manufacturing, keep **office/selling** expenses out of the Manufacturing Account—they go in the Income Statement.",
          ],
          commonMistakes: [
            "Putting office rent or salesman commission in Factory Overheads.",
            "Calling club excess income 'Profit' instead of **Surplus**.",
          ],
          recap: [
            "State the formula for Prime Cost in a manufacturing business. [2]",
            "Distinguish between a Receipts and Payments Account and an Income and Expenditure Account. [3]",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Analysis and Interpretation",
      section: "Syllabus Section 6",
      topic: "6.1–6.2 Ratios, 6.3 Inter-Business Comparison, 6.4 Interested Parties & 6.5 Limitations",
      intro:
        "Section 6 moves from preparing statements to evaluating profitability, liquidity, and efficiency ratios, comparing businesses, advising stakeholders, and recognizing financial-statement limitations.",
      subheadings: [
        {
          title: "6.1–6.2 Calculation & Interpretation of Accounting Ratios",
          body: `Ratios measure return, profit margins, working-capital liquidity, and asset turnover.

| Ratio | Formula | Interpretation |
| --- | --- | --- |
| **Gross Margin** | $\frac{\text{Gross Profit}}{\text{Revenue}}\times 100$ | Pricing & cost-of-sales control |
| **Profit Margin** | $\frac{\text{Profit for Year}}{\text{Revenue}}\times 100$ | Expense control |
| **ROCE** | $\frac{\text{Profit before interest}}{\text{Capital Employed}}\times 100$ | Return on long-term funds |
| **Current Ratio** | $\frac{\text{Current Assets}}{\text{Current Liabilities}}$ | Short-term solvency (1.5–2:1) |
| **Liquid (Acid Test)** | $\frac{\text{Current Assets} - \text{Inventory}}{\text{Current Liabilities}}$ | Immediate liquidity (~1:1) |
| **Inventory Turnover** | $\frac{\text{Cost of Sales}}{\text{Average Inventory}}$ | Times/year inventory sold |`,
          groups: [
            {
              subTitle: "Receivables & Payables Collection/Payment Days",
              bullets: [
                "**Trade Receivables Collection Period**: $\frac{\text{Trade Receivables}}{\text{Credit Sales}} \times 365$ days.",
                "**Trade Payables Payment Period**: $\frac{\text{Trade Payables}}{\text{Credit Purchases}} \times 365$ days.",
              ],
            },
          ],
          examinerTips: [
            "Always round ratios to **2 decimal places** and include exact units (`%`, `:1`, `days`, or `times`).",
            "Note that paying payables slower helps short-term cash flow, but risks losing cash discounts or supplier goodwill.",
          ],
          commonMistakes: [
            "Including inventory in the Liquid (Acid Test) ratio.",
            "Omitting `Capital Employed = Owner's Equity + Non-Current Liabilities` in ROCE.",
          ],
          recap: [
            "Suggest two ways a business can improve its Liquid (Acid Test) ratio. [2]",
          ],
        },
        {
          title: "6.3–6.5 Inter-Business Comparison, Interested Parties & Limitations",
          body: "Comparing ratios across firms requires caution over size, accounting policies, non-financial factors, and inflation.",
          groups: [
            {
              subTitle: "Limitations & Non-Financial Factors",
              bullets: [
                "**Limitations**: Historic cost ignores inflation; different depreciation/inventory policies; **window dressing**; ignores **non-financial factors** (staff skill, brand reputation, location, customer loyalty, economic climate).",
                "**Inter-Business Comparison**: Only meaningful when businesses are similar in size, industry, and year-end date.",
              ],
            },
          ],
          examinerTips: [
            "In 5-mark 'Advise whether...' questions, mention **both** financial ratios AND non-financial factors before making a clear decision.",
          ],
          commonMistakes: [
            "Saying accounting statements show future guaranteed profits—they are strictly historical.",
          ],
          recap: [
            "State three limitations of accounting statements when comparing two businesses. [3]",
          ],
        },
      ],
    },
    {
      number: 7,
      title: "Accounting Concepts and Modern Practice",
      section: "Syllabus Section 7",
      topic: "7.1 Accounting Concepts, 7.2 Ethical Considerations & 7.3 Technology and Sustainability",
      intro:
        "Section 7 covers fundamental accounting principles, professional ethics (integrity, objectivity, confidentiality), and the modern 2027–2029 topics of computerized accounting technology and sustainability reporting.",
      subheadings: [
        {
          title: "7.1 Accounting Concepts",
          body: "Consistent global concepts ensure financial statements are reliable, comparable, and unbiased.",
          groups: [
            {
              subTitle: "The Nine Core Principles",
              bullets: [
                "**Business Entity**: Owner's personal transactions kept separate (hence Drawings).",
                "**Duality & Money Measurement**: Every transaction has two sides; only items measurable in money are recorded.",
                "**Historic Cost**: Assets recorded at original cost.",
                "**Going Concern**: Assumes business continues operating foreseeably.",
                "**Consistency**: Same depreciation/valuation methods year-to-year.",
                "**Prudence**: Never overstate assets/profits or understate liabilities/losses.",
                "**Accruals (Matching) & Realisation**: Match revenues and costs to the period earned/incurred; recognize revenue when title transfers.",
                "**Materiality**: Minor low-value items (e.g., stapler) expensed immediately rather than depreciated.",
              ],
            },
          ],
          examinerTips: [
            "Match examples directly to principles: e.g., Allowance for Irrecoverable Debts = **Prudence**; stapler expensed = **Materiality**.",
          ],
          commonMistakes: [
            "Confusing **Consistency** (same method across years) with **Prudence** (caution).",
          ],
          recap: [
            "Name and explain the accounting principle applied when a business uses the same depreciation method each year. [2]",
          ],
        },
        {
          title: "7.2 Ethical Considerations & 7.3 Technology and Sustainability",
          body: "Modern accountants uphold ethical integrity while leveraging cloud/automated software and reporting environmental/social sustainability.",
          groups: [
            {
              subTitle: "Ethics, Digital Software & Sustainability",
              bullets: [
                "**Ethical Principles**: Integrity, objectivity, professional competence, confidentiality, and professional behaviour (no falsifying profit or hiding liabilities).",
                "**Technology (Computerized Accounting)**: Automated double-entry, instant Trial Balances/ratios, cloud access, fewer arithmetic errors—vs setup/training cost, cybersecurity/data loss risks, and 'garbage-in, garbage-out'.",
                "**Sustainability**: Measuring carbon footprint, waste, ethical sourcing, and ESG impact alongside profit for long-term stakeholder trust.",
              ],
            },
          ],
          examinerTips: [
            "Evaluate computerized accounting with **both** benefits (speed, accuracy, instant backups/reports) and drawbacks (cost, cyber risk, staff training, input errors still possible).",
          ],
          commonMistakes: [
            "Claiming accounting software prevents *all* errors—errors of omission, principle, and original entry can still be typed in!",
          ],
          recap: [
            "State two advantages and two disadvantages of using computerized accounting software. [4]",
            "Explain why ethical behaviour is essential for an accountant. [2]",
          ],
        },
      ],
    },
  ],
};
