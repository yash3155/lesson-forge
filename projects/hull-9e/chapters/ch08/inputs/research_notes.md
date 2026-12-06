## Chapter overview

- **The learner's big question:** How does **securitization** transfer credit risk by packaging loans into tiered securities, and how did its interaction with U.S. subprime mortgage lending trigger the 2007 credit crisis and reshape financial regulation [Hull Ch. 8 intro, p. 185]?

- **Prerequisites from earlier chapters:**
  - **Chapter 1:** Risk transfer through derivatives, over-the-counter (OTC) markets, and systemic risk [Hull Ch. 1, pp. 1–5; Ch. 8 intro, p. 185].
  - **Chapter 2:** Central counterparties (CCPs), bilateral clearing, collateral/margin requirements, and post-crisis OTC clearing rules [Hull §2.5, pp. 33–35].
  - **Chapter 4:** LIBOR as an interbank rate, asset–liability maturity mismatches, and short-term funding liquidity risk [Hull §4.1, pp. 78–79; Business Snapshot 4.2, p. 98].
  - **Chapter 6:** Eurodollar deposit rates and their relationship to LIBOR [Hull §6.3, pp. 163–164; §8.2, p. 193].
  - **Chapter 7:** Credit risk in swaps, central clearing, and an introduction to credit default swaps (CDSs) [Hull §7.12, pp. 176–178].

- **Key ideas in teaching order:**
  1. **Securitization basics:** Banks sell portfolios of income-producing assets (such as mortgages) to a **special purpose vehicle (SPV)** to move loans off their balance sheets and expand lending faster than deposit growth [Hull §8.1, pp. 185–186].
  2. **Tranches and the waterfall:** Cash flows from an **asset-backed security (ABS)** are allocated sequentially from the **senior tranche** to the **mezzanine tranche** and then to the **equity tranche**, while principal losses are absorbed in the reverse order [Hull §8.1, pp. 186–187].
  3. **Resecuritization (ABS CDOs):** Repackaging hard-to-sell BBB-rated ABS mezzanine tranches into **ABS CDOs** created new AAA-rated senior tranches, which proved far more vulnerable to portfolio losses than AAA-rated ABS tranches [Hull §8.1, pp. 188–189].
  4. **The U.S. housing bubble and subprime lending:** Low interest rates, relaxed lending standards, low "teaser" rates on adjustable-rate mortgages (ARMs), and "originate-to-distribute" securitization fueled rising house prices between 2000 and 2006 [Hull §8.2, pp. 189–191].
  5. **The bubble bursts and losses cascade:** Resetting teaser rates, nonrecourse mortgages (acting as free put options for borrowers with negative equity), and foreclosures drove house prices down, wiping out ABX and TABX tranche values, eroding bank capital, and causing the TED spread to spike above 450 basis points in October 2008 [Hull §8.2, pp. 191–193].
  6. **What went wrong:** Rising **default correlation** in stressed markets, overreliance on credit ratings for thin tranches, **regulatory arbitrage**, and misaligned incentives (**agency costs**) across originators, appraisers, structurers, rating agencies, and traders amplified the crisis [Hull §8.3, pp. 193–195].
  7. **The aftermath and regulatory reform:** Post-crisis reforms mandated central clearing of standardized OTC derivatives through CCPs, deferred/clawback bonus structures, the Dodd–Frank Act (including the Volcker rule and 5% risk retention), and tighter **Basel II.5** and **Basel III** capital and liquidity rules [Hull §8.4, pp. 195–196].

- **What later chapters build on this chapter:**
  - **Chapter 9:** Explains the post-crisis shift from LIBOR to **OIS discounting** for collateralized derivatives, credit value adjustments (CVA/DVA), and funding costs [Hull Ch. 9 intro & §9.1–9.6, pp. 200–210].
  - **Chapter 22:** Introduces **stressed VaR** and post-crisis Basel II.5/III market risk capital rules [Hull §22.8, p. 513; Business Snapshot 22.1, p. 495].
  - **Chapter 24:** Examines how mortgage recovery rates fall as default rates rise, credit spreads during the crisis, CVA/DVA, and default correlation [Hull §24.3, p. 546; §24.5, p. 550; §24.7–24.8, pp. 555–564].
  - **Chapter 25:** Deepens the mechanics and valuation of credit default swaps (CDSs), cash and synthetic CDOs, and the role of default correlation [Hull §25.1, pp. 572–574; §25.8–25.10, pp. 583–592].
  - **Chapter 32:** Covers modeling multiple zero curves (OIS and LIBOR) post-crisis and valuing agency mortgage-backed securities (MBSs) and collateralized mortgage obligations (CMOs) [Hull §32.3–32.4, pp. 753–757].
  - **Chapter 36:** Synthesizes risk-management lessons from the 2007–2008 subprime crisis on easy profits, liquidity risk, short-term funding, market transparency, and incentives [Hull §36.2, pp. 806–815].

READY.

## 8.1 Securitization

### 1. Likely beginner question or confusion
If a bank makes a home loan, doesn't the bank just hold that loan on its own books and collect the monthly mortgage payments? And if a bank bundles risky loans together and slices them up, how can the safest slice earn a top **AAA** credit rating—and why did repackaging the middle slices into an **ABS CDO** turn out to be so much riskier than people thought?

### 2. Plain-language explanation
Normally, banks fund their loans using customer deposits [Hull §8.1, p. 185]. In the 1960s, U.S. banks faced more demand for home mortgages than their deposits could support [Hull §8.1, p. 185]. **Securitization** solved this problem by letting banks originate loans, pool them together, and sell the rights to their future interest and principal payments to outside investors [Hull §8.1, p. 185]. Because the loans are moved off the bank's balance sheet, the bank can make new loans faster than its deposits grow [Hull §8.1, p. 185].

In the 1960s and 1970s, the U.S. government created the **Government National Mortgage Association (GNMA, or Ginnie Mae)** in 1968 to guarantee (for a fee) the interest and principal on qualifying mortgages packaged into **mortgage-backed securities (MBSs)** [Hull §8.1, p. 185]. Later, in the 1980s, banks applied the same idea to auto loans and credit card receivables, and investors grew comfortable buying securitized products without any government default guarantee [Hull §8.1, p. 186].

Without a guarantee, how do you attract cautious investors alongside risk-seeking investors? You create an **asset-backed security (ABS)** using a **special purpose vehicle (SPV)**—a separate legal entity that buys the loan pool from the banks and issues tiered slices called **tranches** [Hull §8.1, p. 186]. Cash flows from the loans are distributed through a **waterfall**:
- **Interest and principal payments** flow from the top down—first to the **senior tranche**, then to the **mezzanine tranche**, and finally to the **equity tranche** [Hull §8.1, pp. 186–187].
- **Loan losses** hit from the bottom up—the equity tranche absorbs the first losses; once it is wiped out, losses hit the mezzanine tranche; only after the mezzanine tranche is wiped out does the senior tranche lose principal [Hull §8.1, p. 187].

Because the senior tranche is last in line for losses, rating agencies (Moody's, S&P, and Fitch) typically rated it **AAA**, while the mezzanine tranche was typically rated **BBB** (investment grade, but below AAA) and the equity tranche was unrated [Hull §8.1, p. 187].

Banks easily found buyers for the AAA senior tranches (which paid more than regular AAA bonds), and originators or hedge funds took the equity tranches, but **BBB mezzanine tranches were harder to sell** [Hull §8.1, p. 188]. Wall Street's solution was resecuritization: pooling many BBB-rated ABS mezzanine tranches together and slicing *them* into a new waterfall called an **ABS CDO** (or **Mezz ABS CDO**) [Hull §8.1, p. 188]. Its senior slice also received an **AAA** rating, pushing total AAA-rated securities to about 90% of the original loan pool—even though that ABS CDO senior slice is far more fragile than the ABS senior slice [Hull §8.1, pp. 188–189].

### 3. Concrete intuitive example
Hull illustrates an **ABS** (Figure 8.1) and an **ABS CDO** (Figure 8.3) using a \$100 million loan portfolio [Hull §8.1, pp. 186–189]:

1. **The ABS structure [Hull §8.1, p. 186]:** Originating banks sell a **\$100 million** pool of income-producing assets to an SPV, which issues three tranches:
   - **Senior tranche (AAA):** **\$80 million** principal, promised return of **LIBOR + 60 basis points (bp)** [Hull §8.1, pp. 186–187].
   - **Mezzanine tranche (BBB):** **\$15 million** principal, promised return of **LIBOR + 250 bp** [Hull §8.1, pp. 186–187].
   - **Equity tranche (unrated):** **\$5 million** principal, promised return of **LIBOR + 2,000 bp** [Hull §8.1, pp. 186–187].
   *(Here \\(1\text{ bp} = 0.01\%\\) [Hull §8.1, p. 186].)*

   If losses on the \$100 million pool stay at or below **5%** (\$5 million), only the equity tranche loses principal [Hull §8.1, p. 187]. If losses exceed **5%**, the equity tranche is wiped out and the mezzanine tranche begins taking losses [Hull §8.1, p. 187]. The senior tranche only begins losing principal if total losses exceed **20%** (\$20 million) [Hull §8.1, p. 187].

2. **The ABS CDO structure [Hull §8.1, pp. 188–189]:** Now take the **15% BBB mezzanine tranches** from many such ABSs, pool them together, and slice that pool into an **ABS CDO**:
   - **Senior tranche (AAA):** **65%** of the ABS CDO principal [Hull §8.1, p. 188].
   - **Mezzanine tranche (BBB):** **25%** of the ABS CDO principal [Hull §8.1, p. 188].
   - **Equity tranche (unrated):** **10%** of the ABS CDO principal [Hull §8.1, p. 188].

   Notice what happens to the **AAA-rated senior tranche of the ABS CDO**: it survives intact only if losses on the underlying loan portfolios are **10.25% or less** (assuming all ABS portfolios have the same default rate)—compared to **20%** for the AAA-rated senior tranche of the original ABS [Hull §8.1, pp. 188–189].

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations appear in §8.1 [Hull §8.1, pp. 185–189]. The tranche loss mechanics in the book's worked example and Table 8.1 work as follows (assuming all ABS portfolios experience the same loss rate) [Hull §8.1, pp. 188–189]:

**1. Total AAA-rated principal created in Figure 8.3 [Hull §8.1, p. 188]:**
```latex
\text{Total AAA share} = 80\% + (65\% \times 15\%) \approx 90\%
```
Where:
- \\(80\%\\) = share of underlying ABS principal in the ABS senior (AAA) tranche (dimensionless percentage) [Hull §8.1, p. 188].
- \\(15\%\\) = share of underlying ABS principal in the ABS mezzanine (BBB) tranche (dimensionless percentage) [Hull §8.1, p. 188].
- \\(65\%\\) = share of the ABS CDO principal in the ABS CDO senior (AAA) tranche (dimensionless percentage) [Hull §8.1, p. 188].
*(Printed result in text: "about 90% (80% plus 65% of 15%)" [Hull §8.1, p. 188].)*

**2. Loss threshold for the AAA-rated tranche of the ABS CDO [Hull §8.1, p. 188]:**
- At a **10.25%** loss on the underlying assets:
  - The ABS equity tranche absorbs the first **5%** [Hull §8.1, pp. 187–188].
  - The ABS mezzanine tranche absorbs the remaining \\(10.25\% - 5\% = 5.25\%\\) of ABS principal [Hull §8.1, p. 188].
  - Since the ABS mezzanine tranche is **15%** of ABS principal, its percentage loss is:
```latex
\text{Loss to ABS mezzanine tranche} = \frac{5.25}{15} = 35\%
```
Where:
- \\(5.25\\) = loss absorbed by the ABS mezzanine tranche as a percentage of total ABS principal (%) [Hull §8.1, p. 188].
- \\(15\\) = principal of the ABS mezzanine tranche as a percentage of total ABS principal (%) [Hull §8.1, p. 188].
- Because **35%** equals the combined size of the ABS CDO equity tranche (**10%**) and ABS CDO mezzanine tranche (**25%**), both junior ABS CDO tranches are wiped out and the **65%** senior AAA tranche of the ABS CDO just manages to survive intact [Hull §8.1, p. 188].

**3. Worked example: 17% loss on underlying portfolios [Hull §8.1, p. 189]:**
- Of the **17%** loss on the underlying portfolios, **5%** is borne by the ABS equity tranche and **12%** by the ABS mezzanine tranche [Hull §8.1, p. 189].
- Percentage loss on the ABS mezzanine tranches:
```latex
\text{Loss to ABS mezzanine tranche} = \frac{12}{15} = 80\%
```
Where:
- \\(12\\) = loss absorbed by the ABS mezzanine tranche as a percentage of total ABS principal (%) [Hull §8.1, p. 189].
- \\(15\\) = principal of the ABS mezzanine tranche as a percentage of total ABS principal (%) [Hull §8.1, p. 189].
- The first **35%** of that loss is absorbed by the equity (**10%**) and mezzanine (**25%**) tranches of the ABS CDO [Hull §8.1, p. 189].
- The remaining \\(80\% - 35\% = 45\%\\) hits the **65%** senior tranche of the ABS CDO:
```latex
\text{Loss to senior tranche of ABS CDO} = \frac{45}{65} = 69.2\%
```
Where:
- \\(45\\) = remaining loss hitting the ABS CDO senior tranche as a percentage of ABS CDO principal (%) [Hull §8.1, p. 189].
- \\(65\\) = principal of the ABS CDO senior tranche as a percentage of ABS CDO principal (%) [Hull §8.1, p. 189].

**Table 8.1: Estimated losses to AAA-rated tranches of ABS CDO in Figure 8.3 [Hull §8.1, p. 189]**

| Losses on underlying assets | Losses to mezzanine tranche of ABS | Losses to equity tranche of ABS CDO | Losses to mezzanine tranche of ABS CDO | Losses to senior tranche of ABS CDO |
| :--- | :--- | :--- | :--- | :--- |
| 10% | 33.3% | 100.0% | 93.3% | 0.0% |
| 13% | 53.3% | 100.0% | 100.0% | 28.2% |
| 17% | 80.0% | 100.0% | 100.0% | 69.2% |
| 20% | 100.0% | 100.0% | 100.0% | 100.0% |

### 5. Terms, acronyms, symbols and units defined
- **Securitization** — Procedure for packaging the cash flows from a portfolio of loans or other income-producing assets into securities sold to investors to distribute risk — dimensionless process [Hull §8.1, pp. 185–186; Glossary, p. 835].
- **MBS (Mortgage-Backed Security)** — A security that entitles the owner to a share in the cash flows (interest and principal) realized from a pool of mortgages — currency (\$) [Hull §8.1, p. 185; Glossary, p. 832].
- **GNMA (Government National Mortgage Association / Ginnie Mae)** — U.S. government organization created in 1968 that guaranteed (for a fee) interest and principal payments on qualifying mortgages and created MBSs — institution [Hull §8.1, p. 185].
- **ABS (Asset-Backed Security)** — A security created by transferring a portfolio of income-producing assets (such as loans) to an SPV and allocating the cash flows to tranches — currency (\$) [Hull §8.1, p. 186; Glossary, p. 818].
- **SPV (Special Purpose Vehicle)** — Legal entity that buys the portfolio of assets from the originating banks and issues the ABS tranches — entity [Hull §8.1, p. 186].
- **Tranche** — One of several classes of securities created from a securitized portfolio, each with a specified priority in receiving cash flows and absorbing losses — currency (\$) or % of principal [Hull §8.1, pp. 186–187; Glossary, p. 838].
- **Senior tranche** — Highest-priority tranche in an ABS or CDO; receives interest and principal first and absorbs losses last (typically rated AAA) — currency (\$) or % of principal [Hull §8.1, pp. 186–187].
- **Mezzanine tranche** — Middle-priority tranche that experiences losses after the equity tranche is wiped out but before the senior tranche (typically rated BBB) — currency (\$) or % of principal [Hull §8.1, pp. 186–187; Glossary, p. 831].
- **Equity tranche** — Lowest-priority (typically unrated) tranche; absorbs the first losses on the underlying portfolio and receives leftover cash flows last — currency (\$) or % of principal [Hull §8.1, pp. 186–187].
- **Waterfall** — Rules determining how interest and principal cash flows from the underlying portfolio are distributed sequentially to tranches — structural rule [Hull §8.1, p. 187; Glossary, p. 840].
- **Basis point (bp)** — One-hundredth of 1% (\\(1\text{ bp} = 0.01\%\\)) — dimensionless rate unit [Hull §8.1, p. 186; Glossary, p. 819].
- **Overcollateralization** — Structure where the total principal of the issued tranches is less than the total principal of the underlying assets — currency (\$) or % [Hull §8.1, p. 187].
- **ABS CDO (or Mezz ABS CDO)** — An instrument in which tranches are created from a portfolio of mezzanine tranches of ABSs — currency (\$) [Hull §8.1, p. 188; Glossary, p. 818].
- **CDO (Collateralized Debt Obligation)** — A way of packaging credit risk by creating tranches from a portfolio of debt instruments — currency (\$) [Hull §8.1, p. 188; Glossary, p. 821].

### 6. Common misconception and correction
- **Misconception:** An **AAA-rated** senior tranche of an **ABS CDO** has the same risk as an **AAA-rated** senior tranche of an **ABS** (or an AAA corporate bond).
- **Correction:** In Hull's example, the AAA tranche of the ABS only suffers losses if underlying asset losses exceed **20%**, whereas the AAA tranche of the ABS CDO begins suffering losses as soon as underlying losses exceed **10.25%**—and loses **69.2%** of its value at **17%** underlying losses [Hull §8.1, pp. 188–189].

### 7. Connections
- **Backward:** Relies on **Chapter 1** (risk transfer in financial markets [Hull Ch. 8 intro, p. 185]) and **Chapter 4** (LIBOR as a floating benchmark rate [Hull §4.1, pp. 78–79; §8.1, p. 186]).
- **Forward:** Used in **Chapter 25** (cash CDOs, synthetic CDOs, and tranche valuation [Hull §25.8–25.10, pp. 583–592]) and **Chapter 32** (agency MBSs, prepayment functions, and collateralized mortgage obligations [Hull §32.4, pp. 755–757]).

### 8. Retrieval check
1. **Question:** In Figure 8.1, what are the principals and promised returns of the senior, mezzanine, and equity tranches, and at what underlying loss percentages do the mezzanine and senior tranches start losing principal?
   - **Answer:** Senior: \$80 million at LIBOR + 60 bp; Mezzanine: \$15 million at LIBOR + 250 bp; Equity: \$5 million at LIBOR + 2,000 bp [Hull §8.1, p. 186]. The mezzanine tranche starts losing principal when losses exceed **5%**, and the senior tranche starts losing principal when losses exceed **20%** [Hull §8.1, p. 187].
2. **Question:** In Figure 8.3 and Table 8.1, why does the AAA-rated senior tranche of the ABS CDO suffer a 69.2% loss when underlying portfolio losses are 17%?
   - **Answer:** At 17% underlying loss, the ABS equity tranche absorbs 5% and the ABS mezzanine tranche absorbs 12% (\\(12/15 = 80\%\\) of its principal) [Hull §8.1, p. 189]. The ABS CDO equity (10%) and mezzanine (25%) tranches absorb the first 35%, leaving 45% to be absorbed by the 65% ABS CDO senior tranche (\\(45/65 = 69.2\%\\)) [Hull §8.1, p. 189].

### 9. Sources and verification notes
- **Pages used:** Hull §8.1, pp. 185–189 (Chapter 8 intro, §8.1 text, Figures 8.1–8.3, Table 8.1, Footnotes 1–2).
- **Printed numbers copied verbatim:**
  - Years/dates: 1960s, 1968, 1980s, 2000 to 2007 [pp. 185–186].
  - Figure 8.1: \$100 million total principal; \$80 million (LIBOR + 60 bp), \$15 million (LIBOR + 250 bp), \$5 million (LIBOR + 2,000 bp); 1 bp = 0.01% [p. 186].
  - Loss thresholds: 5%, 20% [p. 187].
  - Figure 8.3: ABS tranches 80% (AAA), 15% (BBB), 5% (Not rated); ABS CDO tranches 65% (AAA), 25% (BBB), 10% (Not rated); about 90% (80% plus 65% of 15%) [p. 188].
  - ABS CDO threshold & example: 10.25%, 5.25%, 5.25/15 = 35%, 17%, 5%, 12%, 12/15 = 80%, 35%, 45/65 = 69.2% [pp. 188–189].
  - Table 8.1: 10% (33.3%, 100.0%, 93.3%, 0.0%); 13% (53.3%, 100.0%, 100.0%, 28.2%); 17% (80.0%, 100.0%, 100.0%, 69.2%); 20% (100.0%, 100.0%, 100.0%, 100.0%) [p. 189].

---

## 8.2 The US housing market

### 1. Likely beginner question or confusion
How did rising U.S. house prices and subprime mortgages turn into a global financial crisis—and why would a homeowner with a \$250,000 mortgage ever deliberately walk away from a house worth \$200,000?

### 2. Plain-language explanation
Between 2000 and 2006, U.S. house prices rose much faster than in the previous decade, as tracked by the **S&P/Case–Shiller Composite-10 index** [Hull §8.2, p. 189]. Very low interest rates from 2002 to 2005 helped, but the housing bubble was driven largely by **subprime mortgage lending**—making home loans to borrowers considered significantly riskier than average [Hull §8.2, pp. 189–190].

As house prices climbed, first-time buyers struggled to afford homes, so mortgage brokers and lenders relaxed lending standards further to keep growing their business [Hull §8.2, p. 190]:
- They lent higher percentages of the house price (up to or near 100%) [Hull §8.2, pp. 190–191].
- They offered **adjustable-rate mortgages (ARMs)** with low **"teaser" rates** for two or three years (such as a **"2/28" ARM**, fixed for 2 years then floating for 28 years), followed by much higher rates [Hull §8.2, p. 190].
- They stopped checking applicants' incomes and application details—giving rise to terms like **"liar loans"** and **"NINJA"** borrowers (*no income, no job, no assets*) [Hull §8.2, pp. 190–191].

Why didn't lenders care about credit quality? Because of **securitization** [Hull §8.2, pp. 190–191]. Originators no longer asked, *"Is this a credit risk we want to assume?"*—they asked, *"Is this a mortgage we can make money on by selling it to someone else?"* [Hull §8.2, p. 191]. Buyers of securitized tranches mostly checked just two numbers—the **loan-to-value (LTV) ratio** and the borrower's **FICO score**—both of which were often inflated by pressured property assessors or short-term credit tricks [Hull §8.2, p. 191]. Meanwhile, U.S. government pressure since the 1990s to expand home ownership and court rulings favoring national standards over state anti-predatory-lending laws (such as in Ohio and Georgia) limited regulatory pushback [Hull §8.2, p. 191].

In **2007**, the bubble burst [Hull §8.2, p. 191]. When teaser rates expired, many borrowers could not afford the higher payments, triggering foreclosures, dumping houses onto the market, and pushing prices down [Hull §8.2, p. 191]. Other borrowers with near-100% loans fell into **negative equity** (owing more than the house was worth) [Hull §8.2, p. 191]. Because mortgages in many U.S. states are **nonrecourse**—meaning the lender can seize the house on default, but the borrower's other assets are off-limits—the borrower effectively holds a **free American-style put option** to "sell" the house to the lender for the remaining mortgage principal [Hull §8.2, pp. 191–192]. Speculators and some homeowners exercised this option, adding even more foreclosed homes to the market and accelerating the price collapse [Hull §8.2, p. 192].

Foreclosed homes were often in poor condition and sold at steep discounts, producing mortgage principal losses as high as **75%** in 2008 and 2009 [Hull §8.2, p. 192]. Subprime ABS and ABS CDO tranches collapsed in value, wiping out bank capital, causing major bank failures and rescues in 2008, and freezing interbank lending in a severe **credit crisis** [Hull §8.2, pp. 192–193].

### 3. Concrete intuitive example
Hull gives a striking example of the **nonrecourse mortgage put option** [Hull §8.2, p. 192]:

Imagine two neighbors owning identical houses next to each other. Both have mortgages of **\$250,000**, both houses are currently worth **\$200,000**, and in foreclosure each house can be expected to sell for **\$170,000** [Hull §8.2, p. 192]. Because the mortgages are nonrecourse, each owner's optimal financial strategy is to exercise the put option (hand the keys to the lender to wipe out the \$250,000 debt) and buy the neighbor's foreclosed house for \$170,000 [Hull §8.2, p. 192].

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations appear in §8.2 [Hull §8.2, pp. 189–193]. Key quantitative mechanics and market measures from §8.2 include:

1. **ARM teaser-rate reset mechanics [Hull §8.2, p. 190]:**
   - A typical teaser rate on a subprime ARM was about **6%** (though teaser rates as low as **1% or 2%** were reported), lasting **2 or 3 years** (e.g., a 2/28 ARM: 2 years fixed, 28 years floating) [Hull §8.2, p. 190].
   - After the teaser period ended, the rate typically reset to:
```latex
\text{Post-teaser rate} = \text{6-month LIBOR} + 6\%
```
Where:
- \\(\text{6-month LIBOR}\\) = 6-month London Interbank Offered Rate (% per annum) [Hull §8.2, p. 190].
- \\(6\%\\) = contractual spread added after the teaser period (% per annum) [Hull §8.2, p. 190].

2. **Tranche index losses (ABX and TABX) [Hull §8.2, p. 192]:**
   - **ABX indices** (tracking ABS tranches created from subprime mortgages): tranches originally rated **BBB** lost about **80%** of their value by the **end of 2007** and about **97%** by **mid-2009** [Hull §8.2, p. 192].
   - **TABX indices** (tracking ABS CDO tranches created from BBB tranches): tranches originally rated **AAA** lost about **80%** of their value by the **end of 2007** and were **essentially worthless** by **mid-2009** [Hull §8.2, p. 192].

3. **TED spread as a measure of credit-market stress [Hull §8.2, p. 193]:**
```latex
\text{TED spread} = r_{\text{3m Eurodollar}} - r_{\text{3m Treasury}}
```
Where:
- \\(r_{\text{3m Eurodollar}}\\) = three-month Eurodollar deposit rate (basis points or % per annum) [Hull §8.2, p. 193].
- \\(r_{\text{3m Treasury}}\\) = three-month U.S. Treasury interest rate (basis points or % per annum) [Hull §8.2, p. 193].
- In normal market conditions, the TED spread is **30 to 50 basis points**; in **October 2008**, it reached **over 450 basis points** [Hull §8.2, p. 193].

### 5. Terms, acronyms, symbols and units defined
- **S&P/Case–Shiller Composite-10 index** — Index tracking residential real estate prices across ten U.S. metropolitan areas — index level (dimensionless) [Hull §8.2, p. 189; Glossary, p. 821].
- **Subprime mortgage** — A mortgage granted to a borrower with a poor or no credit history, considered significantly riskier than average — currency (\$) [Hull §8.2, p. 189; Glossary, p. 837].
- **ARM (Adjustable-Rate Mortgage)** — A mortgage whose interest rate resets after an initial fixed period (e.g., a 2/28 ARM is fixed for 2 years and floats for 28 years) — % per annum [Hull §8.2, p. 190].
- **Teaser rate** — A low introductory interest rate on an ARM lasting two or three years before resetting much higher — % per annum [Hull §8.2, p. 190].
- **Loan-to-value (LTV) ratio** — The ratio of the size of the mortgage loan to the assessed value of the house — dimensionless ratio or % [Hull §8.2, p. 191].
- **FICO score** — A U.S. credit score developed by the Fair Isaac Corporation, ranging from **300 to 850** — dimensionless score [Hull §8.2, p. 191].
- **Predatory lending** — Situation where a lender deceptively convinces borrowers to agree to unfair and abusive loan terms — practice [Hull §8.2, p. 191].
- **Liar loans** — Informal term for mortgages where applicants lied on application forms knowing lenders would not check the information — loans [Hull §8.2, p. 191].
- **NINJA** — Acronym describing a borrower with **n**o **i**ncome, **n**o **j**ob, and **n**o **a**ssets — borrower category [Hull §8.2, p. 191; Glossary, p. 832].
- **Negative equity** — Situation where the principal owing on a mortgage exceeds the market value of the house — currency (\$) [Hull §8.2, p. 191].
- **Nonrecourse mortgage** — A mortgage where, upon default, the lender can seize the house, but the borrower's other assets are off-limits (giving the borrower a free American-style put option) — contract feature [Hull §8.2, pp. 191–192].
- **ABX** — Series of indices monitoring the value of ABS tranches created from subprime mortgages — index level [Hull §8.2, p. 192].
- **TABX** — Series of indices monitoring the value of ABS CDO tranches created from BBB ABS tranches — index level [Hull §8.2, p. 192].
- **Credit spread** — The excess of the interest rate on a loan over the risk-free interest rate — % per annum or basis points [Hull §8.2, p. 193].
- **TED spread** — The excess of the three-month Eurodollar deposit rate over the three-month Treasury interest rate — basis points [Hull §8.2, p. 193].

### 6. Common misconception and correction
- **Misconception:** If house prices fall by 35%, the maximum loss on defaulting mortgages is 35% of the loan principal.
- **Correction:** Foreclosed houses were often in poor condition and sold for a small fraction of their pre-crisis value; in 2008 and 2009, losses as high as **75%** of mortgage principal were reported in some cases [Hull §8.2, p. 192].

### 7. Connections
- **Backward:** Relies on **Chapter 1** (American-style options and Lehman Brothers' failure [Hull §1.5, p. 9; Business Snapshot 1.1, pp. 3–4]), **Chapter 6** (Eurodollar deposit rates [Hull §6.3, pp. 163–164]), and **§8.1** (ABS and ABS CDO securitization structures [Hull §8.1, pp. 186–189]).
- **Forward:** Used in **Chapter 9** (TED spread and why banks stopped treating LIBOR as risk-free [Hull §9.1, p. 201]), **Chapter 24** (negative relationship between mortgage default rates and recovery rates [Hull §24.3, p. 546]), and **Chapter 36** (risk-management lessons from the 2007–2008 subprime crisis [Hull §36.2, pp. 807–815]).

### 8. Retrieval check
1. **Question:** Why does a nonrecourse mortgage act like a free American-style put option for the borrower, and how did that worsen the 2007 housing bust?
   - **Answer:** Because the lender can only seize the house and cannot claim the borrower's other assets, a borrower with negative equity can at any time "sell" the house to the lender for the remaining mortgage principal [Hull §8.2, pp. 191–192]. Lenders then sold those foreclosed houses, adding to downward pressure on house prices [Hull §8.2, p. 192].
2. **Question:** What is the TED spread, and how did it move during the 2008 credit crisis?
   - **Answer:** It is the excess of the three-month Eurodollar deposit rate over the three-month Treasury interest rate; normally **30 to 50 basis points**, it reached **over 450 basis points** in **October 2008** [Hull §8.2, p. 193].

### 9. Sources and verification notes
- **Pages used:** Hull §8.2, pp. 189–193 (§8.2 text, Figure 8.4, Footnotes 3–8).
- **Printed numbers copied verbatim:**
  - Timeframes: Jan 1987–Feb 2013 (Figure 8.4), 2000 to 2006, 2002 to 2005, 1990s, 2007, end of 2007, 2008, 2009, mid-2009, 2006, October 2008 [pp. 189–193].
  - ARM teaser rates: 2 or 3 years, "2/28" ARM (2 years fixed, 28 years floating), ~6% typical teaser rate, 6-month LIBOR + 6%, 1% or 2% reported [p. 190].
  - FICO range: 300 to 850 [p. 191].
  - Put option neighbor example: \$250,000 mortgage, \$200,000 value, \$170,000 foreclosure price [p. 192].
  - Losses & indices: 35% house-price drop example; up to 75% principal loss in 2008–2009; ABX BBB lost ~80% by end of 2007 and ~97% by mid-2009; TABX AAA lost ~80% by end of 2007 and essentially worthless by mid-2009 [p. 192].
  - TED spread: 30 to 50 basis points (normal), over 450 basis points (October 2008) [p. 193].

## 8.3 What went wrong?

### 1. Likely beginner question or confusion
If rating agencies like Moody's, S&P, and Fitch gave **AAA** ratings to the senior tranches of ABSs and ABS CDOs, and banks themselves were buying them, why did those "safest" slices suffer massive losses—and why didn't anyone stop the lending standards from deteriorating?

### 2. Plain-language explanation
Looking back, Hull identifies a combination of overoptimism, flawed risk comparisons, regulatory loopholes, and misaligned incentives that turned a housing downturn into a global crisis [Hull §8.3, pp. 193–195]:

- **"Irrational exuberance":** Borrowing Federal Reserve Chairman Alan Greenspan's 1990s phrase, lenders, tranche investors, and protection sellers assumed U.S. house prices would keep rising forever—or at worst dip in one or two local areas—never seriously planning for a nationwide decline [Hull §8.3, p. 193].
- **Overreliance on ratings for unfamiliar products:** Rating agencies had decades of experience rating corporate bonds, but structured mortgage products were relatively new with little historical data [Hull §8.3, p. 193]. Investors treated AAA-rated tranches as a "money machine" (because they paid higher yields than AAA corporate bonds) and relied on ratings instead of examining the underlying mortgages [Hull §8.3, p. 193].
- **Spiking default correlation:** **Default correlation** measures how likely borrowers are to default at roughly the same time [Hull §8.3, p. 193]. In normal times, mortgage defaults are only moderately correlated, so AAA tranches look safe; in stressed markets, default correlations jump, making widespread defaults—and losses on AAA tranches, especially in ABS CDOs—possible [Hull §8.3, pp. 193–194].
- **Treating thin tranches like corporate bonds:** Rating agencies matched *one* metric—either the **probability of any loss** (S&P and Fitch) or the **expected loss** (Moody's)—to a similarly rated bond [Hull §8.3, p. 194]. They did not match the full loss distribution [Hull §8.3, p. 194]. Because mezzanine tranches were often **thin** (only **1% or 2% wide**), they behaved almost all-or-nothing: safe if losses stayed below the threshold, or **100% wiped out** if losses crossed it [Hull §8.3, p. 194].
- **Regulatory arbitrage:** Banks originated mortgages and then bought the securitized tranches themselves because regulators required banks to hold far less **regulatory capital** against the tranches than against the original mortgages [Hull §8.3, p. 194].
- **Agency costs (misaligned incentives):** Almost every participant in the chain was rewarded for short-term volume rather than long-term loan quality—creating **agency costs**, where one party's incentives do not align with the other's best interests [Hull §8.3, pp. 194–195].

### 3. Concrete intuitive example
Hull illustrates how **short-term bonus incentives** distort decisions even when an employee knows a bubble exists [Hull §8.3, p. 195]:

Imagine you work at a financial institution in **2006** investing in mortgage-backed ABS CDOs [Hull §8.3, p. 195]. You almost certainly recognize there is a U.S. housing bubble that will burst sooner or later [Hull §8.3, p. 195]. Yet you may still keep buying ABS CDOs: if the bubble does not burst until after the end of **2006**, you still collect a large year-end bonus for **2006** [Hull §8.3, p. 195].

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations appear in §8.3 [Hull §8.3, pp. 193–195]. Hull illustrates the mechanics of **thin tranches** and the **agency-cost chain** step by step [Hull §8.3, pp. 194–195]:

1. **Thin tranche loss behavior (compared with a corporate bond) [Hull §8.3, p. 194]:**
   - While an AAA senior tranche might cover about **80%** of principal, the remaining **20%** was often split into **15 to 20** other tranches, each only **1% or 2% wide** [Hull §8.3, p. 194].
   - Consider a **BBB-rated tranche** responsible for portfolio losses between **5% and 6%** [Hull §8.3, p. 194]:
     - If underlying portfolio losses are **less than 5%**: the tranche suffers **0%** loss (safe) [Hull §8.3, p. 194].
     - If underlying portfolio losses are **between 5% and 6%**: investors make a **partial recovery** [Hull §8.3, p. 194].
     - If underlying portfolio losses are **greater than 6%**: the tranche is **totally wiped out** (**100%** loss) [Hull §8.3, p. 194].
   - By contrast, losses on a portfolio of **BBB-rated corporate bonds** are unlikely to exceed **25%** even in the most severe market conditions, whereas a portfolio of **BBB-rated ABS tranches** can relatively easily suffer a **100%** loss (as shown in Table 8.1) [Hull §8.3, p. 194].

2. **How rating agencies matched tranche ratings to bond ratings [Hull §8.3, p. 194]:**
   - **S&P and Fitch:** Set the tranche rating so the **probability of the tranche experiencing a loss** equaled the probability of a similarly rated bond experiencing a loss [Hull §8.3, p. 194].
   - **Moody's:** Set the tranche rating so the **expected loss** on the tranche equaled the expected loss on a similarly rated bond [Hull §8.3, p. 194].

3. **The five-link agency-cost chain [Hull §8.3, pp. 194–195]:**
   - **Mortgage originators:** Aimed to write loans acceptable to ABS/ABS CDO creators, not loans safe to hold [Hull §8.3, p. 195].
   - **House appraisers:** Aimed to please lenders (to win repeat business) by giving the highest possible property valuation so the LTV ratio looked low [Hull §8.3, p. 195].
   - **Tranche creators:** Used published rating-agency criteria to maximize the volume of **AAA-rated** tranches [Hull §8.3, p. 195].
   - **Rating agencies:** Paid by the issuers of the securities they rated, earning roughly **half** their income from structured products [Hull §8.3, p. 195].
   - **Bank traders/investors:** Paid annual year-end bonuses, rewarding short-term profits even on risks that could blow up later [Hull §8.3, p. 195].

### 5. Terms, acronyms, symbols and units defined
- **Irrational exuberance** — Phrase coined by Federal Reserve Chairman Alan Greenspan for the 1990s bull market, describing investors assuming good times and rising prices would last forever — behavioral phenomenon [Hull §8.3, p. 193].
- **Default correlation** — A measure of the tendency for different borrowers to default at about the same time — dimensionless measure [Hull §8.3, p. 193; Glossary, p. 824].
- **Thin tranche** — A tranche spanning a narrow band of portfolio losses (e.g., **1% or 2% wide**, such as **5% to 6%**), making it likely to either suffer no loss or be totally wiped out — % of principal [Hull §8.3, p. 194].
- **Regulatory arbitrage** — Structuring or holding assets (such as buying securitized mortgage tranches instead of holding the mortgages directly) to reduce the regulatory capital a bank must keep — practice [Hull §8.3, p. 194].
- **Agency costs** — Costs arising when incentives are such that the interests of two parties in a business relationship (e.g., agent and principal) are not perfectly aligned — economic concept [Hull §8.3, p. 194; Glossary, p. 818].

### 6. Common misconception and correction
- **Misconception:** A **BBB-rated** ABS tranche has roughly the same downside risk as a **BBB-rated** corporate bond.
- **Correction:** Rating agencies matched only the probability of loss (S&P/Fitch) or expected loss (Moody's), not the full loss distribution [Hull §8.3, p. 194]. A portfolio of BBB corporate bonds is unlikely to lose more than **25%** even in severe conditions, whereas thin BBB tranches (**1% or 2% wide**) have very little chance of partial recovery and can easily suffer **100%** losses [Hull §8.3, p. 194].

### 7. Connections
- **Backward:** Relies on **§8.1** (ABS and ABS CDO structures, Table 8.1, and Figures 8.1 and 8.3 [Hull §8.3, pp. 193–194]) and **§8.2** (housing bubble in Figure 8.4 and lax mortgage screening [Hull §8.3, pp. 193–195]).
- **Forward:** Used in **Chapter 24** (modeling default correlation with reduced-form, structural, and Gaussian copula models [Hull §24.8, pp. 561–564]), **Chapter 25** (role of default correlation in CDO tranche valuation [Hull §25.9–25.10, pp. 585–592]), and **Chapter 36** (lessons on easy profits, market transparency, incentives, and ignoring risk managers [Hull §36.2, pp. 812–815]).

### 8. Retrieval check
1. **Question:** How did S&P/Fitch and Moody's differ in the metric they matched when rating ABS tranches, and what did both miss for thin tranches?
   - **Answer:** S&P and Fitch matched the **probability of experiencing a loss**, while Moody's matched the **expected loss** to a similarly rated bond [Hull §8.3, p. 194]. Both missed the rest of the loss distribution—specifically that thin tranches (**1% or 2% wide**) tend to suffer either **0%** loss or **100%** wipeout with little chance of partial recovery [Hull §8.3, p. 194].
2. **Question:** What is regulatory arbitrage in the context of banks and mortgage securitization?
   - **Answer:** Banks securitized mortgages and then bought the resulting tranches themselves because the **regulatory capital** required for the tranches was much lower than the regulatory capital required for holding the underlying mortgages directly [Hull §8.3, p. 194].

### 9. Sources and verification notes
- **Pages used:** Hull §8.3, pp. 193–195 (§8.3 text and Footnote 9).
- **Printed numbers copied verbatim:**
  - Timeframes: 1990s, 2007, 2006 [pp. 193, 195].
  - Tranche sizes & loss thresholds: ~80% (AAA tranches), 15 to 20 other tranches, 1% or 2% wide, 5% to 6% loss range, 5%, 6%, 25% (max likely loss on BBB bond portfolio), 100% (loss on BBB tranche portfolio) [p. 194].
  - Rating agency income: about half from structured products [p. 195].

---

## 8.4 The aftermath

### 1. Likely beginner question or confusion
What concrete rules changed after the 2007–2008 crisis to stop banks from repeating the same mistakes—and what do terms like **central counterparties (CCPs)**, the **Volcker rule**, **living wills**, and **Basel III** actually do?

### 2. Plain-language explanation
Before the crisis, over-the-counter (OTC) derivatives markets were largely unregulated [Hull §8.4, p. 195]. In the aftermath, regulators and lawmakers overhauled how derivatives are cleared, how traders are paid, how big banks are structured, and how much capital and liquidity banks must hold [Hull §8.4, pp. 195–196]:

1. **Central clearing and collateral for OTC derivatives:** Most standardized OTC derivatives must now be cleared through **central counterparties (CCPs)**—making them operate much like exchange-traded futures [Hull §8.4, p. 195]. Member banks must post **initial margin** and **variation margin** and contribute to a **default fund** [Hull §8.4, p. 195]. For trades still cleared bilaterally, collateral rules are now set by legislation rather than left to the judgment of the two parties [Hull §8.4, p. 195].
2. **Bonus reform:** Before the crisis, traders often received their entire annual bonus at year-end with no chance of having to return it [Hull §8.4, p. 195]. Afterward, bonuses came under scrutiny (with possible size limits in some jurisdictions) and are increasingly spread over several years and forfeited if later results turn poor [Hull §8.4, p. 195].
3. **National banking legislation (Dodd–Frank and UK/EU reforms):**
   - The **Dodd–Frank Act** in the U.S. (and similar UK and EU laws) increased oversight of financial institutions [Hull §8.4, p. 195].
   - Structural separation: the U.S. **Volcker rule** restricts proprietary trading by deposit-taking institutions; in the UK, **Sir John Vickers'** committee proposed ring-fencing retail banking; in the EU, the **Likanen committee** sought to separate trading and high-risk activities from other banking [Hull §8.4, pp. 195–196].
   - **Living wills:** Systemically important financial institutions must prepare a plan mapping out how they can be safely wound up if they fail [Hull §8.4, p. 196].
   - **Skin in the game:** Issuers of securitized products (with some exceptions) must keep **5%** of each product they create [Hull §8.4, p. 196].
4. **Tighter international bank capital and liquidity rules (Basel II.5 and Basel III):** The **Basel Committee on Banking Supervision** introduced **Basel II.5** (raising capital requirements for market risk) and **Basel III** (published in **2010**, phased in through **2019**), which raises both the amount and quality of bank capital and adds **liquidity requirements** to curb overreliance on short-term funding [Hull §8.4, p. 196].

### 3. Concrete intuitive example
**HYPOTHETICAL** (the book summarizes the regulatory changes in §8.4 without a separate worked numerical example [Hull §8.4, pp. 195–196]):

Suppose a bank creates a new **\$100 million** securitized mortgage product and pays its lead trader a **\$1 million** bonus for structuring deals that year. Under the post-crisis rules in §8.4:
- Instead of selling 100% of the risk and walking away, the issuer must generally retain **5%** (**\$5 million**) of the securitized product on its own books [Hull §8.4, p. 196].
- Instead of paying the trader the full **\$1 million** in cash at year-end with no strings attached, the bank spreads the bonus over several years so that if those deals later blow up, the unvested bonus is forfeited [Hull §8.4, p. 195].

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations or tables appear in §8.4 [Hull §8.4, pp. 195–196]. The chronological progression of the **Basel Committee** rules in Business Snapshot 8.1 and the main text is [Hull §8.4, p. 196]:

1. **1980s:** Basel Committee on Banking Supervision formed to create an international regulatory framework as banking became global [Hull §8.4, Business Snapshot 8.1, p. 196].
2. **1988 (Basel I):** Published rules for bank capital required against **credit risk** [Hull §8.4, Business Snapshot 8.1, p. 196].
3. **1995:** Basel I modified to accommodate **netting** of transactions [Hull §8.4, Business Snapshot 8.1, p. 196].
4. **1996 (implemented 1998):** Published new capital requirement for **market risk** [Hull §8.4, Business Snapshot 8.1, p. 196].
5. **1999 (Basel II):** Proposed major changes to **credit risk** capital calculations and introduced capital for **operational risk**; implementation delayed until **2007** (and later in some countries) [Hull §8.4, Business Snapshot 8.1, p. 196].
6. **During/after the crisis (Basel II.5):** Increased capital requirements for **market risk** [Hull §8.4, p. 196].
7. **2010–2019 (Basel III):** Published in **2010** to be implemented over a period lasting until **2019**; increased the **amount and quality of capital** banks must hold and introduced **liquidity requirements** [Hull §8.4, p. 196].

### 5. Terms, acronyms, symbols and units defined
- **Central counterparty (CCP)** — A clearing house for standardized OTC derivatives that stands between the two sides, requiring initial margin, variation margin, and default-fund contributions — institution [Hull §8.4, p. 195; Glossary, p. 821].
- **Dodd–Frank Act** — U.S. post-crisis legislation providing for greater oversight of financial institutions and OTC derivatives — statute [Hull §8.4, p. 195].
- **Volcker rule** — Rule in the Dodd–Frank Act (proposed by former Federal Reserve Chairman Paul Volcker) restricting proprietary trading and similar activities by deposit-taking institutions — regulation [Hull §8.4, pp. 195–196; Glossary, p. 839].
- **Living will** — A plan that every systemically important financial institution must prepare mapping out how it can be safely wound up in the event of failure — regulatory document [Hull §8.4, p. 196].
- **Basel Committee on Banking Supervision** — International committee of bank regulators that sets global banking capital and liquidity standards (Basel I, II, II.5, and III) — regulatory body [Hull §8.4, p. 196; Glossary, p. 819].
- **Basel I / II / II.5 / III** — Successive international banking regulatory frameworks covering credit risk, market risk, operational risk, and (in Basel III) liquidity requirements — regulatory standards [Hull §8.4, p. 196].

### 6. Common misconception and correction
- **Misconception:** After the 2007–2008 crisis, regulators only raised bank capital requirements and left bilateral OTC derivatives and securitization incentives unchanged.
- **Correction:** Post-crisis reforms addressed multiple fronts at once: mandating CCP clearing for standardized OTC derivatives, legislating collateral for bilateral trades, deferring/forfeiting bonuses, requiring **5%** risk retention by securitization issuers, restricting proprietary trading (Volcker rule), requiring living wills, and introducing Basel III **liquidity requirements** alongside higher capital [Hull §8.4, pp. 195–196].

### 7. Connections
- **Backward:** Relies on **Chapter 1** (Lehman Brothers bankruptcy and post-crisis OTC reforms [Hull §1.2, pp. 3–4]), **Chapter 2** (CCPs, initial/variation margin, bilateral clearing, and Dodd–Frank [Hull §2.5, pp. 33–35; §2.9, p. 41]), **Chapter 4** (short-term wholesale funding liquidity failures like Northern Rock [Hull Business Snapshot 4.2, p. 98]), and **§8.3** (agency costs and short-term bonus incentives [Hull §8.3, pp. 194–195]).
- **Forward:** Used in **Chapter 9** (post-crisis shift to OIS discounting, CVA/DVA, and funding costs [Hull Ch. 9, pp. 200–210]), **Chapter 22** (Basel II.5 stressed VaR and Basel III capital [Hull Business Snapshot 22.1, p. 495; §22.8, p. 513]), and **Chapter 36** (managing incentives, liquidity ratios, and risk retention [Hull §36.2, pp. 814–815]).

### 8. Retrieval check
1. **Question:** How did post-crisis rules change the way bank traders' bonuses are paid and how securitized products are issued?
   - **Answer:** Bonuses are increasingly spread over several years and forfeited if subsequent results are poor (rather than paid in full at year-end with no return) [Hull §8.4, p. 195], and issuers of securitized products (with some exceptions) are required to keep **5%** of each product created [Hull §8.4, p. 196].
2. **Question:** What new dimension did Basel III add beyond the capital requirements of Basel I, II, and II.5, and why?
   - **Answer:** In addition to increasing the amount and quality of capital, Basel III introduced **liquidity requirements** to make it harder for banks to rely too heavily on short-term liabilities to fund long-term needs [Hull §8.4, p. 196].

### 9. Sources and verification notes
- **Pages used:** Hull §8.4, pp. 195–196 (§8.4 text, Business Snapshot 8.1, Footnote 10).
- **Printed numbers copied verbatim:**
  - Risk retention: **5%** of each securitized product created [p. 196].
  - Basel timeline (Business Snapshot 8.1 & text): **1980s** (committee formed), **1988** (Basel I), **1995** (netting modification), **1996** (market risk capital published), **1998** (market risk implemented), **1999** (Basel II proposed), **2007** (Basel II implementation delayed until), **2010** (Basel III published), **2019** (Basel III implementation period lasting until) [p. 196].

## Fact register

### Equations
| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| None | — | No numbered equations appear in Chapter 8 [504–552]. | pp. 185–199 |

### Worked examples

#### Example (unnumbered): ABS and ABS CDO Structure and Loss Calculation (pp. 186–189) [Hull §8.1, pp. 186–189; 507–514]

| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Asset portfolio principal (Figure 8.1) | — | \$100 million | USD |
| ABS senior tranche principal (Figure 8.1 / 8.3) | — | \$80 million (80%) | USD (%) |
| ABS senior tranche promised return (Figure 8.1) | — | LIBOR + 60 bp | % / bp |
| ABS mezzanine tranche principal (Figure 8.1 / 8.3) | — | \$15 million (15%) | USD (%) |
| ABS mezzanine tranche promised return (Figure 8.1) | — | LIBOR + 250 bp | % / bp |
| ABS equity tranche principal (Figure 8.1 / 8.3) | — | \$5 million (5%) | USD (%) |
| ABS equity tranche promised return (Figure 8.1) | — | LIBOR + 2,000 bp | % / bp |
| ABS CDO senior tranche share (Figure 8.3) | — | 65% | % |
| ABS CDO mezzanine tranche share (Figure 8.3) | — | 25% | % |
| ABS CDO equity tranche share (Figure 8.3) | — | 10% | % |
| Underlying portfolio loss (threshold case) | — | 10.25% | % |
| Underlying portfolio loss (worked example) | — | 17% | % |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Total AAA-rated instruments created | — | about 90% (80% plus 65% of 15%) | % | Rounded to nearest whole % ("about 90%") |
| ABS mezzanine loss at 10.25% underlying loss | — | 5.25% of ABS principal; 5.25/15 or 35% of mezzanine principal | % | Exact |
| ABS equity loss at 17% underlying loss | — | 5% | % | Exact |
| ABS mezzanine loss at 17% underlying loss | — | 12% of ABS principal; 12/15 or 80% of mezzanine principal | % | Exact |
| ABS CDO equity & mezzanine loss absorbed (17% case) | — | 35% | % | Exact |
| ABS CDO senior tranche loss (17% case) | — | 45/65 or 69.2% | % | 1 decimal place |

#### Example (unnumbered): Nonrecourse Mortgage Put Option Example (p. 192) [Hull §8.2, p. 192; 525]

| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Mortgage principal on each house | — | \$250,000 | USD |
| Current market value of each house | — | \$200,000 | USD |
| Expected foreclosure sale price of each house | — | \$170,000 | USD |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Optimal owner strategy | — | Exercise the put option and buy the neighbor's house | — | — |

### Tables

#### Table 8.1 (p. 189) [Hull §8.1, p. 189; 513]
Table 8.1 Estimated losses to AAA-rated tranches of ABS CDO in Figure 8.3

| Losses on underlying assets | Losses to mezzanine tranche of ABS | Losses to equity tranche of ABS CDO | Losses to mezzanine tranche of ABS CDO | Losses to senior tranche of ABS CDO |
| :--- | :--- | :--- | :--- | :--- |
| 10% | 33.3% | 100.0% | 93.3% | 0.0% |
| 13% | 53.3% | 100.0% | 100.0% | 28.2% |
| 17% | 80.0% | 100.0% | 100.0% | 69.2% |
| 20% | 100.0% | 100.0% | 100.0% | 100.0% |

### Other numeric facts

| Fact | Value as printed | Book page |
| :--- | :--- | :--- |
| Credit crisis start year | 2007 | p. 185 |
| Decade US banks could not keep pace with residential mortgage demand | 1960s | p. 185 |
| Year US government created GNMA (Ginnie Mae) | 1968 | p. 185 |
| Decade securitization applied to auto loans and credit card receivables in US | 1980s | p. 186 |
| Period for simplified ABS arrangement in Figure 8.1 | 2000 to 2007 | p. 186 |
| Number of tranches in Figure 8.1 | three | p. 186 |
| Basis point definition (Figure 8.1 caption) | 1bp = 0.01% | p. 186 |
| Loss threshold borne by ABS equity tranche | first 5% | p. 187 |
| Loss threshold where ABS mezzanine tranche loses all principal | exceed 20% | p. 187 |
| Loss threshold for ABS AAA tranche in Figure 8.3 | less than 20% | pp. 188–189 |
| Loss threshold for ABS CDO AAA tranche in Figure 8.3 | 10.25% or less | p. 189 |
| S&P/Case–Shiller Composite-10 index timeframe (Figure 8.4) | January 1987 and February 2013 (1987–2013) | pp. 189–190 |
| Number of US metropolitan areas tracked by Composite-10 index | ten | p. 189 |
| Figure 8.4 vertical axis range | 50 to 250 | p. 190 |
| Year US house prices began rising much faster | about the year 2000 | p. 189 |
| Period of very low interest rates | 2002 and 2005 | p. 189 |
| Period of huge increase in subprime mortgage lending | 2000 to 2006 | p. 189 |
| Duration of ARM "teaser" rate | two or three years | p. 190 |
| Typical ARM teaser rate | about 6% | p. 190 |
| Typical interest rate after teaser period ends | six-month LIBOR plus 6% | p. 190 |
| Lowest reported ARM teaser rates | 1% or 2% | p. 190 |
| "2/28" ARM fixed and floating periods (Footnote 4) | fixed for two years, floats for remaining 28 years | p. 190 |
| FICO score range (Footnote 6) | 300 to 850 | p. 191 |
| Decade US government began pressuring lenders to expand home ownership | 1990s | p. 191 |
| Year housing bubble burst | 2007 | p. 191 |
| Loan-to-value percentage leading to negative equity | 100%, or close to 100% | p. 191 |
| Hypothetical house-price drop vs. principal loss | 35% | p. 192 |
| Reported mortgage principal losses on foreclosed homes (2008 and 2009) | as high 75% | p. 192 |
| ABX index value loss on BBB-rated subprime ABS tranches | about 80% by the end of 2007; about 97% by mid-2009 | p. 192 |
| TABX index value loss on AAA-rated ABS CDO tranches | about 80% by the end of 2007; essentially worthless by mid-2009 | p. 192 |
| Year of major bank failures/rescues and severe credit crisis | 2008 | pp. 192–193 |
| Pre-crisis year of well-capitalized banks and low spreads | 2006 | p. 193 |
| TED spread in normal market conditions | 30 to 50 basis points | p. 193 |
| TED spread peak in October 2008 | over 450 basis points | p. 193 |
| Decade of Alan Greenspan's "irrational exuberance" bull market | 1990s | p. 193 |
| Typical AAA tranche share and number/width of other thin tranches | about 80%; 15 to 20 other tranches; 1% or 2% wide | p. 194 |
| Thin BBB tranche loss band example | 5% to 6% (safe if < 5%, wiped out if > 6%) | p. 194 |
| Maximum likely loss on a portfolio of BBB corporate bonds in severe conditions | 25% | p. 194 |
| Loss on a portfolio of BBB ABS tranches (Table 8.1) | 100% | p. 194 |
| Share of rating agencies' income from structured products | about half | p. 195 |
| Year in employee short-term bonus example | 2006 | p. 195 |
| Risk-retention requirement for issuers of securitized products | 5% of each product created | p. 196 |
| Decade Basel Committee on Banking Supervision was formed (Business Snapshot 8.1) | 1980s | p. 196 |
| Basel I credit risk capital rules published (Business Snapshot 8.1) | 1988 | p. 196 |
| Basel I modified for netting (Business Snapshot 8.1) | 1995 | p. 196 |
| Market risk capital requirement published and implemented (Business Snapshot 8.1) | published 1996; implemented 1998 | p. 196 |
| Basel II proposed and implementation delayed until (Business Snapshot 8.1) | proposed 1999; delayed until 2007 | p. 196 |
| Basel III publication and implementation period | published in 2010; lasting until 2019 | p. 196 |
| Practice Question 8.5 loss rates | (a) 12% and (b) 15% | p. 198 |
| Practice Question 8.15 loss rates | (a) 2%, (b) 6%, (c) 14%, and (d) 18% | p. 198 |
| Further Question 8.16 tranche weights | 70%, 20%, and 10% | p. 198 |
| Further Question 8.18 CDO-squared tranche weights | 65% AAA, 25% BBB, and 10% equity | p. 198 |
| Further Question 8.20 inputs | created in 2000; lasts 10 years; 17% principal lost at end of eighth year; final two years; constant LIBOR rate of 3% | p. 199 |

