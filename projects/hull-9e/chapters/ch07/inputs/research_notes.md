## Chapter overview

How do two companies or financial institutions trade one stream of interest or currency payments for another—such as swapping a floating rate for a fixed rate, or one currency for another—and how are those swap agreements priced and managed for credit risk [Hull §7, p. 152; §7.1, p. 153; §7.9, p. 168; §7.12, p. 176]?

**Prerequisites from earlier chapters:**
- **Chapter 1 & Chapter 2:** How over-the-counter (OTC) derivatives markets operate, including bilateral credit risk, collateral, and central clearing through central counterparties (CCPs) with initial and variation margin [Hull §2.5, referenced in §7.12, p. 178].
- **Chapter 4:** How LIBOR (London Interbank Offered Rate) is defined and used as a traditional proxy for the risk-free rate [Hull §4.1, referenced in §7, p. 152; §7.1, p. 153]; how zero-coupon rates, bond pricing, and the bootstrap method work [Hull §4.3–4.5, referenced in §7.6, p. 164; §7.7, p. 165]; and how forward interest rates and forward rate agreements (FRAs) are valued by assuming forward rates are realized [Hull §4.6–4.7, referenced in §7.7, p. 166].
- **Chapter 5:** How forward contracts and forward foreign exchange contracts are valued using interest rate parity [Hull §5.7, §5.10, referenced in §7.10, pp. 173–174].
- **Chapter 6:** How day count conventions (such as actual/360 and actual/365) affect interest calculations [Hull §6.1, referenced in §7.2, p. 158], and how Eurodollar futures are used to extend the LIBOR zero curve out to 2–5 years before swap rates take over [Hull §6.3, referenced in §7.6, p. 164].

**Key ideas in teaching order:**
- **Interest rate swap mechanics and transforming liabilities or assets (§7.1–7.3):** In a plain vanilla ("LIBOR-for-fixed") interest rate swap, one party pays a predetermined fixed rate and receives a floating rate (usually 6-month LIBOR) on the same notional principal (which is never exchanged) [Hull §7.1, pp. 153–155]. Companies use swaps through financial intermediaries or market makers to convert floating-rate loans or assets into fixed-rate ones (and vice versa), governed by day count conventions and legal confirmations based on International Swaps and Derivatives Association (ISDA) Master Agreements [Hull §7.1–7.3, pp. 155–160].
- **The comparative-advantage argument and its critique (§7.4):** Because credit spreads between two borrowers can differ in fixed-rate versus floating-rate markets, each party appears able to borrow where it has a comparative advantage and share a total gain via a swap [Hull §7.4, pp. 159–161]. However, in interest rate swaps this advantage is largely illusory because floating-rate loans are reviewed every 6 months and can be repriced or not rolled over if creditworthiness declines [Hull §7.4, pp. 162–163].
- **Swap rates and bootstrapping the LIBOR/swap zero curve (§7.5–7.6):** A swap rate—the average of a market maker's bid and offer fixed rates—reflects a "continually refreshed" LIBOR rate and defines a set of par yield bonds [Hull §7.5–7.6, pp. 163–164]. Traders use the bootstrap method on these swap rates to extend the LIBOR/swap zero curve beyond the maturities covered by Eurodollar futures [Hull §7.6, p. 164].
- **Valuing interest rate swaps and term structure effects (§7.7–7.8):** A swap has zero value when initiated at the swap rate, and later can be valued either as the difference between a fixed-rate bond and a floating-rate bond or as a portfolio of FRAs evaluated assuming forward LIBOR rates are realized [Hull §7.7, pp. 164–168]. When the term structure is upward- or downward-sloping, early and late FRAs in a swap have offsetting positive and negative values [Hull §7.8, p. 168].
- **Fixed-for-fixed and other currency swaps (§7.9, §7.11):** A fixed-for-fixed currency swap exchanges principal amounts (at both the start and end) and fixed-rate interest payments in two different currencies, allowing firms to transform assets or liabilities across currencies and capture genuine comparative advantages such as tax differences [Hull §7.9, pp. 168–172]. Other common structures include fixed-for-floating and floating-for-floating currency swaps [Hull §7.11, pp. 175–176].
- **Valuing fixed-for-fixed currency swaps (§7.10):** Like interest rate swaps, a fixed-for-fixed currency swap can be valued either as the difference between two bonds (one in each currency, converted at the spot exchange rate) or as a portfolio of forward foreign exchange contracts assuming forward exchange rates are realized [Hull §7.10, pp. 172–175].
- **Credit risk, central clearing, and swap variations (§7.12–7.13):** Uncollateralized swaps create credit risk only when the swap has positive value to a party, with currency swaps carrying greater potential default losses than interest rate swaps because principals are exchanged at maturity [Hull §7.12, pp. 176–177]. Regulators reduce this risk via central counterparties (CCPs), while the market also uses credit default swaps (CDSs) and a wide range of nonstandard swaps (such as basis, amortizing, step-up, constant maturity, compounding, LIBOR-in-arrears, accrual, diff, equity, swaptions, commodity, and volatility swaps) [Hull §7.12–7.13, pp. 178–180] [191, 192, 194–198].

**What later chapters build on this chapter:**
- **Chapter 9:** Revisits the Chapter 7 assumption that LIBOR is the risk-free discount rate, showing how post-crisis markets use overnight indexed swap (OIS) rates for discounting collateralized swaps and how forward LIBOR must be recalculated under OIS discounting [Hull §7, pp. 152–153; §9.1–9.3, pp. 200–205].
- **Chapter 24:** Expands on swap credit risk (§7.12) to cover ISDA netting, collateral, credit value adjustment (CVA), debit value adjustment (DVA), and asset swap spreads [Hull §7.12, p. 176; §7 Summary, p. 180; §24.4, p. 549; §24.7, pp. 556–558].
- **Chapter 25 & Chapter 26:** Develop credit default swaps (CDSs) and total return swaps in detail (Chapter 25) and volatility/variance swaps (Chapter 26) [Hull §7.12–7.13, pp. 178, 180; §25.1, p. 572; §25.7, p. 581; §33.7, p. 771].
- **Chapter 28, Chapter 29, Chapter 30, & Chapter 32:** Use the bond-exchange view of swaps and swap rates to prove martingale properties of forward swap rates (Chapter 28), value European swaptions (Chapter 29), derive convexity, timing, and quanto adjustments for nonstandard swaps (Chapter 30), and model multiple zero curves (LIBOR and OIS) and Bermudan swaptions (Chapter 32) [Hull §28.4, pp. 665–666; §29.3, pp. 684–685; Ch. 30, p. 693; §32.3, pp. 753–755].
- **Chapter 33:** Revisits Chapter 7 in full depth to value nonstandard swaps—including step-up, amortizing, basis, compounding, currency, LIBOR-in-arrears, CMS/CMT, differential (diff), equity, accrual, cancelable, and indexed principal swaps [Hull §7, p. 152; §7.13, pp. 178–180; Ch. 33, pp. 760–772] [113, 193, 355–383].

READY.

## 7.1 Mechanics of interest rate swaps

### 1. Likely beginner question or confusion
Why would two companies trade interest payments with each other instead of just taking out the loan they actually want—and why do they never hand over the \$100 million principal at the start or end of the swap? [Hull §7.1, pp. 153–155]

### 2. Plain-language explanation
An **interest rate swap** is a private, over-the-counter agreement in which one company agrees to pay interest at a predetermined fixed rate on a **notional principal** for a set number of years, and in return receives interest at a floating rate on the same notional principal over the same period [Hull §7.1, p. 153]. In most swaps, the floating rate is **LIBOR** (London Interbank Offered Rate)—the short-term rate at which a AA-rated bank can borrow from other banks—and a swap exchanging LIBOR for a fixed rate is called a **"LIBOR-for-fixed"** or **"plain vanilla"** swap [Hull §7.1, pp. 153, 155, 157].

The principal is called *notional* because it is never actually exchanged; it is used only as the reference amount for calculating interest payments, and on each payment date one party simply pays the net difference between the two interest amounts [Hull §7.1, p. 154]. Companies use these swaps—usually through a bank acting as a **financial intermediary** or **market maker**—to convert a floating-rate loan into a fixed-rate loan (or vice versa) or to convert a fixed-rate investment into a floating-rate investment (or vice versa) [Hull §7.1, pp. 155–158] [113–122].

### 3. Concrete intuitive example
Consider a hypothetical 3-year swap initiated on March 5, 2014, between Microsoft and Intel on a notional principal of \$100 million, with payments exchanged every 6 months [Hull §7.1, p. 153]:
- **Microsoft** (the *fixed-rate payer*) agrees to pay Intel a fixed rate of **5% per annum** (semiannual compounding), which equals **\$2.5 million** every 6 months [Hull §7.1, pp. 153–154].
- **Intel** (the *floating-rate payer*) agrees to pay Microsoft **6-month LIBOR** on the same \$100 million [Hull §7.1, p. 153].

Because floating-rate interest is set at the beginning of each 6-month period and paid at the end, the first exchange on September 5, 2014, uses the 6-month LIBOR rate observed on March 5, 2014 (**4.2%**) [Hull §7.1, pp. 153–155]. Intel owes \\(0.5 \times 0.042 \times \$100 = \$2.1\text{ million}\\), Microsoft owes \$2.5 million, so Microsoft nets the difference and pays Intel **\$0.4 million** [Hull §7.1, p. 154]. Note that in this illustration, day count conventions are simplified and ignored [Hull §7.1, p. 154, fn. 1].

### 4. Step-by-step mechanics, formulas and calculations

#### A. Cash flows in the Microsoft–Intel swap (Table 7.1)
Assuming 6-month LIBOR rates unfold as shown below, Microsoft's cash flows (in millions of dollars, ignoring day counts) are [Hull §7.1, p. 154, Table 7.1]:

| Date | Six-month LIBOR rate (%) | Floating cash flow received | Fixed cash flow paid | Net cash flow |
| :--- | :---: | :---: | :---: | :---: |
| Mar. 5, 2014 | 4.20 | | | |
| Sept. 5, 2014 | 4.80 | +2.10 | −2.50 | −0.40 |
| Mar. 5, 2015 | 5.30 | +2.40 | −2.50 | −0.10 |
| Sept. 5, 2015 | 5.50 | +2.65 | −2.50 | +0.15 |
| Mar. 5, 2016 | 5.60 | +2.75 | −2.50 | +0.25 |
| Sept. 5, 2016 | 5.90 | +2.80 | −2.50 | +0.30 |
| Mar. 5, 2017 | | +2.95 | −2.50 | +0.45 |

Each floating cash flow equals \\(0.5 \times (\text{LIBOR rate set 6 months earlier}) \times \$100\text{ million}\\) [Hull §7.1, p. 154]:
- Sept. 5, 2014: \\(0.5 \times 0.0420 \times 100 = +2.10\\); net \\(= 2.10 - 2.50 = -0.40\\) [Hull §7.1, p. 154].
- Mar. 5, 2015: \\(0.5 \times 0.0480 \times 100 = +2.40\\); net \\(= 2.40 - 2.50 = -0.10\\) [Hull §7.1, p. 154].
- Sept. 5, 2015: \\(0.5 \times 0.0530 \times 100 = +2.65\\); net \\(= 2.65 - 2.50 = +0.15\\) [Hull §7.1, p. 154, Table 7.1].
- Mar. 5, 2016: \\(0.5 \times 0.0550 \times 100 = +2.75\\); net \\(= 2.75 - 2.50 = +0.25\\) [Hull §7.1, p. 154, Table 7.1].
- Sept. 5, 2016: \\(0.5 \times 0.0560 \times 100 = +2.80\\); net \\(= 2.80 - 2.50 = +0.30\\) [Hull §7.1, p. 154, Table 7.1].
- Mar. 5, 2017: \\(0.5 \times 0.0590 \times 100 = +2.95\\); net \\(= 2.95 - 2.50 = +0.45\\) [Hull §7.1, p. 154, Table 7.1].

#### B. Bond equivalence (Table 7.2) and Equation (7.1)
Exchanging \$100 million for \$100 million at maturity (Mar. 5, 2017) has no financial value, turning the final row into `+102.95`, `−102.50`, and `+0.45` [Hull §7.1, pp. 154–155, Table 7.2]. This shows that Microsoft is **long a floating-rate bond** and **short a fixed-rate bond**, while Intel is **long a fixed-rate bond** and **short a floating-rate bond** [Hull §7.1, p. 155].

When a new swap is initiated at the current **swap rate** (the average of the market maker's bid and offer fixed rates), its value is zero, giving **Equation (7.1)** [Hull §7.1, p. 158]:

```latex
B_{\text{fix}} = B_{\text{fl}} \quad \text{(7.1)}
```
Where: \\(B_{\text{fix}}\\) is the value of the fixed-rate bond underlying the swap (currency units, e.g., \\(), and\\)B_{\text{fl}}\\(is the value of the floating-rate bond underlying the swap (currency units, e.g.,\\)).

#### C. Transforming liabilities and assets (Figures 7.2–7.5)
- **Transforming a liability (direct swap, Figure 7.2):**
  - **Microsoft** borrows at \\(\text{LIBOR} + 0.1\%\\) (10 basis points), receives \\(\text{LIBOR}\\) in the swap, and pays \\(5\%\\) fixed in the swap, netting \\((\text{LIBOR} + 0.1\%) - \text{LIBOR} + 5\% = 5.1\%\\) fixed [Hull §7.1, pp. 155–156] [113–115].
  - **Intel** borrows at \\(5.2\%\\) fixed, pays \\(\text{LIBOR}\\) in the swap, and receives \\(5\%\\) fixed in the swap, netting \\(5.2\% + \text{LIBOR} - 5\% = \text{LIBOR} + 0.2\%\\) (LIBOR plus 20 basis points) [Hull §7.1, pp. 155–156].
- **Transforming an asset (direct swap, Figure 7.3):**
  - **Microsoft** owns bonds earning \\(4.7\%\\), receives \\(\text{LIBOR}\\), and pays \\(5\%\\), netting \\(4.7\% + \text{LIBOR} - 5\% = \text{LIBOR} - 0.3\%\\) (LIBOR minus 30 basis points) [Hull §7.1, p. 156].
  - **Intel** owns an investment earning \\(\text{LIBOR} - 0.2\%\\), pays \\(\text{LIBOR}\\), and receives \\(5\%\\), netting \\((\text{LIBOR} - 0.2\%) - \text{LIBOR} + 5\% = 4.8\%\\) fixed [Hull §7.1, p. 156].
- **With a financial intermediary earning 3 basis points (0.03%) per year (\$30,000/year on \$100 million):**
  - In **Figure 7.4** (liabilities), the intermediary receives \\(5.015\%\\) fixed from Microsoft and pays \\(4.985\%\\) fixed to Intel (exchanging LIBOR with each). Microsoft borrows at \\(5.115\%\\) and Intel borrows at \\(\text{LIBOR} + 21.5\text{ basis points}\\) [Hull §7.1, p. 157].
  - In **Figure 7.5** (assets), Microsoft earns \\(\text{LIBOR} - 31.5\text{ basis points}\\) and Intel earns \\(4.785\%\\) [Hull §7.1, p. 157].

#### D. Market maker quotes (Table 7.3)
Bid and offer fixed rates (percent per annum) and swap rates posted by a market maker for plain vanilla US dollar swaps (exchanged against LIBOR; note that the standard US swap exchanges semiannual fixed payments for quarterly LIBOR payments) [Hull §7.1, p. 158, Table 7.3 & fn. 3]:

| Maturity (years) | Bid | Offer | Swap rate |
| :---: | :---: | :---: | :---: |
| 2 | 6.03 | 6.06 | 6.045 |
| 3 | 6.21 | 6.24 | 6.225 |
| 4 | 6.35 | 6.39 | 6.370 |
| 5 | 6.47 | 6.51 | 6.490 |
| 7 | 6.65 | 6.68 | 6.665 |
| 10 | 6.83 | 6.87 | 6.850 |

### 5. Terms, acronyms, symbols and units defined
- **Interest rate swap** — an OTC agreement to exchange fixed-rate interest on a notional principal for floating-rate interest on the same notional principal over a predetermined period [Hull §7.1, p. 153].
- **LIBOR (London Interbank Offered Rate)** — the short-term unsecured borrowing rate for a AA-rated bank in the interbank market — % per annum [Hull §7.1, p. 153].
- **LIBOR-for-fixed / plain vanilla swap** — a standard interest rate swap exchanging a fixed rate for LIBOR [Hull §7.1, pp. 153, 157].
- **Fixed-rate payer** — the party in an interest rate swap that pays the fixed interest rate and receives the floating rate [Hull §7.1, p. 153].
- **Floating-rate payer** — the party in an interest rate swap that pays the floating interest rate and receives the fixed rate [Hull §7.1, p. 153].
- **Notional principal (notional)** — the reference principal used to calculate interest payments, which is not itself exchanged — currency units (e.g., \$ millions) [Hull §7.1, p. 154].
- **Basis point** — one-hundredth of 1% (\\(0.01\%\\)) — dimensionless rate unit [Hull §7.1, p. 155].
- **Market maker** — a large financial institution prepared to enter into a swap (warehousing it) without an immediate offsetting counterparty, quoting both bid and offer fixed rates [Hull §7.1, p. 158].
- **Swap rate** — the average of a market maker's bid and offer fixed rates for a given maturity — % per annum [Hull §7.1, p. 158].
- **\$B_{\text{fix}}\\(** — value of the fixed-rate bond underlying a swap — currency units (e.g.,\\)) [Hull §7.1, p. 158].
- **\$B_{\text{fl}}\\(** — value of the floating-rate bond underlying a swap — currency units (e.g.,\\)) [Hull §7.1, p. 158].

### 6. Common misconception and correction
**Misconception:** Two companies entering a swap must find each other directly, and they exchange the full notional principal at the start and end of the contract [Hull §7.1, pp. 154, 157].  
**Correction:** In an interest rate swap, the notional principal is never exchanged—only net interest differences are paid—and companies almost always deal with a bank acting as a financial intermediary or market maker, often without knowing who is on the other side [Hull §7.1, pp. 154, 157–158] [109, 110, 119–122].

### 7. Connections
- **Backward:** Relies on **Chapter 4 (§4.1)** for the definition and mechanics of LIBOR as an interbank borrowing rate [Hull §7.1, p. 153].
- **Forward:** Equation (7.1) (\\(B_{\text{fix}} = B_{\text{fl}}\\)) is used in **§7.6** to bootstrap the LIBOR/swap zero curve [Hull §7.1, p. 158], and the bond-decomposition view in Table 7.2 is used in **§7.7** to value interest rate swaps [Hull §7.7, p. 165], in **§28.4** for swap-rate martingales [Hull §28.4, p. 665], and in **§33.6** for cancelable compounding swaps [Hull §33.6, p. 770].

### 8. Retrieval check
1. **Question:** In the Microsoft–Intel swap (Table 7.1), why is the first floating payment on September 5, 2014, known with certainty on March 5, 2014?  
   **Answer:** Because the floating rate for each 6-month period is set at the beginning of the period (March 5, 2014, when 6-month LIBOR is 4.20%) and paid at the end (September 5, 2014) [Hull §7.1, pp. 153–154].
2. **Question:** In Table 7.3, what is the 5-year swap rate, and what is the market maker's bid–offer spread?  
   **Answer:** The 5-year swap rate is **6.490%** (the average of the 6.47% bid and 6.51% offer), and the bid–offer spread is **4 basis points** (0.04%) [Hull §7.1, p. 158, Table 7.3].

### 9. Sources and verification notes
- **Pages used:** Hull §7.1, pp. 153–158 (Tables 7.1, 7.2, 7.3; Figures 7.1–7.5; Equation 7.1).
- **Printed numbers copied:**
  - Notional & dates: 3-year swap, March 5, 2014 to Mar. 5, 2017, \$100 million, 5% fixed, \$2.5 million semiannual fixed payment, 4.2% (4.20%) and 4.8% (4.80%) LIBOR, \$2.1 million, \$0.4 million, \$2.4 million, \$0.1 million [Hull §7.1, pp. 153–154] [106–109].
  - Table 7.1 & 7.2 rates and cash flows: 4.20, 4.80, 5.30, 5.50, 5.60, 5.90; +2.10, +2.40, +2.65, +2.75, +2.80, +2.95 (+102.95); −2.50 (−102.50); −0.40, −0.10, +0.15, +0.25, +0.30, +0.45 [Hull §7.1, pp. 154–155].
  - Transforming liabilities/assets & intermediary: LIBOR + 0.1% (10 bps) -> 5.1%; 5.2% -> LIBOR + 0.2% (20 bps); 4.7% -> LIBOR − 30 bps; LIBOR − 20 bps -> 4.8%; intermediary spread 3 or 4 bps (0.03% or 0.04%), \$30,000/yr, 4.985%, 5.015%, 5.115%, LIBOR + 21.5 bps, LIBOR − 31.5 bps, 4.785% [Hull §7.1, pp. 155–157] [113–121].
  - Table 7.3: (2 yr: 6.03, 6.06, 6.045), (3 yr: 6.21, 6.24, 6.225), (4 yr: 6.35, 6.39, 6.370), (5 yr: 6.47, 6.51, 6.490), (7 yr: 6.65, 6.68, 6.665), (10 yr: 6.83, 6.87, 6.850) [Hull §7.1, p. 158].

---

## 7.2 Day count issues

### 1. Likely beginner question or confusion
If a 6-month LIBOR rate is 4.2%, why isn't the 6-month floating payment on \$100 million simply half of 4.2% (\$2.10 million), and why don't the fixed and floating rates compare directly apples-to-apples? [Hull §7.2, pp. 158–159]

### 2. Plain-language explanation
In Section 7.1, we treated every 6-month period as an exact half-year (`0.5`), but real swap payments follow **day count conventions** that count the exact number of calendar days between payment dates and specify how many days are assumed in a year [Hull §7.1, p. 154, fn. 1; §7.2, pp. 158–159]. Because US 6-month LIBOR is a money market rate, it is quoted on an **actual/360** basis: you count the actual number of days in the period and divide by 360 [Hull §7.2, pp. 158–159].

Meanwhile, the fixed rate in a swap is usually quoted on an **actual/365** or **30/360** basis [Hull §7.2, p. 159]. Because the fixed-rate day count can produce slightly different numbers of days in different periods, fixed payments are not always identical on every payment date, and the fixed rate is not directly comparable to LIBOR unless one of the rates is adjusted by \\(365/360\\) or \\(360/365\\) [Hull §7.2, p. 159].

### 3. Concrete intuitive example
Look back at the first floating payment in Table 7.1 for Microsoft and Intel [Hull §7.2, pp. 158–159]. In Table 7.1, we simplified the 4.2% LIBOR payment to **\$2.10 million** (\\(0.5 \times 0.042 \times \$100\text{ million}\\)) [Hull §7.1, p. 154; §7.2, p. 159]. In reality, there are **184 actual days** between March 5, 2014, and September 5, 2014 [Hull §7.2, p. 159]. Using LIBOR's actual/360 convention, the actual payment is 100 \times 0.042 \times \frac{184}{360} = \$2.1467\text{ million}\\(—about\\)46,700 higher than the simplified figure [Hull §7.2, p. 159].

### 4. Step-by-step mechanics, formulas and calculations

#### A. LIBOR floating-rate cash flow formula
A LIBOR-based floating-rate cash flow on a swap payment date (unnumbered in book) is [Hull §7.2, p. 159]:

```latex
\text{Floating cash flow} = \frac{L R n}{360}
```
Where: \$L\$ is the notional principal (currency units, e.g., \$), \\(R\\) is the relevant LIBOR rate (decimal per annum, e.g., \\(0.042\\)), and \\(n\\) is the actual number of days since the last payment date (days).

#### B. Worked calculation for March 5, 2014 – September 5, 2014
1. Inputs: \\(L = \$100\text{ million}\\), \\(R = 0.042\\) (4.2%), \\(n = 184\text{ days}\\) [Hull §7.2, p. 159].
2. Substitute into the formula [Hull §7.2, p. 159]:
```latex
100 \times 0.042 \times \frac{184}{360} = \$2.1467\text{ million}
```
Where: \$100\\(is the notional principal (\\) millions), \\(0.042\\) is the 6-month LIBOR rate (per annum, actual/360), \\(184\\) is the actual number of days between March 5, 2014, and September 5, 2014 (days), and \\(360\\) is the assumed days in the reference year (days).

#### C. Making fixed and floating rates approximately comparable
Because the fixed rate is usually quoted on an actual/365 (or 30/360) basis while LIBOR is quoted actual/360, to make them approximately comparable [Hull §7.2, p. 159]:
- Either multiply the 6-month LIBOR rate by \\(\frac{365}{360}\\), **or**
- Multiply the fixed rate by \\(\frac{360}{365}\\) [Hull §7.2, p. 159].

*(Note: For clarity of exposition, Hull ignores day count issues in the remaining calculations of Chapter 7 [Hull §7.2, p. 159].)*

### 5. Terms, acronyms, symbols and units defined
- **Actual/360** — day count convention using actual elapsed days divided by 360, used for US money market rates including USD LIBOR [Hull §7.2, pp. 158–159].
- **Actual/365** — day count convention using actual elapsed days divided by 365, commonly used for fixed swap rates [Hull §7.2, p. 159].
- **30/360** — day count convention assuming 30 days per month and 360 days per year, also commonly used for fixed swap rates [Hull §7.2, p. 159].
- **\$L\$** — notional principal of the swap — currency units (e.g., \$ millions) [Hull §7.2, p. 159].
- **\\(R\\)** — relevant LIBOR rate — decimal per annum [Hull §7.2, p. 159].
- **\\(n\\)** — number of actual days since the last payment date — days [Hull §7.2, p. 159].

### 6. Common misconception and correction
**Misconception:** Fixed-rate payments in a swap are always identical on every payment date, and a 5% fixed rate is directly comparable to a 5% LIBOR rate [Hull §7.2, p. 159].  
**Correction:** Because the fixed rate uses its own day count convention (such as actual/365 or 30/360), fixed payments may not be exactly equal on each payment date, and the fixed rate is not directly comparable to LIBOR (actual/360) without a \\(365/360\\) or \\(360/365\\) adjustment [Hull §7.2, p. 159].

### 7. Connections
- **Backward:** Builds directly on **Section 6.1** (Day count and quotation conventions), which introduced actual/actual, 30/360, and actual/360 [Hull §7.2, p. 158].
- **Forward:** Day count conventions are reflected in swap confirmations in **§7.3** (Business Snapshot 7.1: Actual/365 fixed, Actual/360 floating) [Hull §7.3, p. 160], and are incorporated into the pricing formulas for interest rate caps and floors in **§29.2** and European swaptions in **§29.3** using accrual fractions \\(a_k\\) and \\(a_i\\) [Hull §29.2, p. 683; §29.3, p. 687].

### 8. Retrieval check
1. **Question:** How is a LIBOR-based floating-rate swap payment calculated when day count conventions are included?  
   **Answer:** It is calculated as \\(LRn/360\\), where \\(L\\) is the principal, \\(R\\) is the relevant LIBOR rate, and \\(n\\) is the actual number of days since the last payment date [Hull §7.2, p. 159].
2. **Question:** How do you make an actual/365 fixed swap rate approximately comparable to an actual/360 6-month LIBOR rate?  
   **Answer:** Multiply the 6-month LIBOR rate by \\(365/360\\), or multiply the fixed rate by \\(360/365\\) [Hull §7.2, p. 159].

### 9. Sources and verification notes
- **Pages used:** Hull §7.2, pp. 158–159.
- **Printed numbers copied:** 6-month LIBOR 4.2%, \$2.10 million (from Table 7.1), 184 days (March 5, 2014 to September 5, 2014), \\(100 \times 0.042 \times 184 / 360 = \$2.1467\text{ million}\\), actual/360, actual/365, 30/360, \\(365/360\\), \\(360/365\\) [Hull §7.2, pp. 158–159].

## 7.3 Confirmations

### 1. Likely beginner question or confusion
If a swap is an over-the-counter (OTC) private agreement rather than a standardized exchange contract, how do two parties make sure they agree on every exact payment date, weekend adjustment, day count rule, and what happens if one side defaults [Hull §7.3, pp. 159–160]?

### 2. Plain-language explanation
A **confirmation** is the legal agreement underlying a swap that is signed by representatives of both parties to confirm their trade terms [Hull §7.3, p. 159; Glossary, p. 822]. Rather than writing a brand-new legal contract from scratch for every deal, the market relies on standard **Master Agreements** created by the **International Swaps and Derivatives Association (ISDA)** in New York [Hull §7.3, p. 159].

An ISDA Master Agreement covers all outstanding OTC transactions between two parties and spells out standard terminology, default procedures, and legal rules [Hull §7.3, p. 159]. Each individual swap then has a short confirmation referencing that Master Agreement and specifying the trade's exact economic terms—such as notional principal, fixed and floating rates, day count conventions, payment dates, holiday calendar, and business day convention [Hull §7.3, pp. 159–160, Business Snapshot 7.1] [163–165].

### 3. Concrete intuitive example
Consider the 3-year swap between Microsoft and Goldman Sachs (representing the financial institution in Figure 7.4) [Hull §7.3, pp. 159–160, Business Snapshot 7.1]. Suppose a payment is scheduled for **March 5, 2016**, which happens to be a **Saturday** [Hull §7.3, p. 160]. Because the confirmation specifies the **following business day convention** and the **US holiday calendar**, both parties know in advance that the payment will instead be made on the next US business day: **Monday, March 7, 2016** [Hull §7.3, pp. 159–160].

### 4. Step-by-step mechanics, formulas and calculations
There are no mathematical equations in Section 7.3 (`NOT IN SOURCE` for numbered or unnumbered formulas) [Hull §7.3, pp. 159–160] [163–165].

#### A. Extract from Hypothetical Swap Confirmation (Business Snapshot 7.1)
The following terms are specified for the swap between Microsoft and Goldman Sachs [Hull §7.3, p. 160, Business Snapshot 7.1]:

| Field | Term |
| :--- | :--- |
| Trade date | 27-February-2014 |
| Effective date | 5-March-2014 |
| Business day convention (all dates) | Following business day |
| Holiday calendar | US |
| Termination date | 5-March-2017 |
| **Fixed amounts** | |
| Fixed-rate payer | Microsoft |
| Fixed-rate notional principal | USD 100 million |
| Fixed rate | 5.015% per annum |
| Fixed-rate day count convention | Actual/365 |
| Fixed-rate payment dates | Each 5-March and 5-September, commencing 5-September-2014, up to and including 5-March-2017 |
| **Floating amounts** | |
| Floating-rate payer | Goldman Sachs |
| Floating-rate notional principal | USD 100 million |
| Floating rate | USD 6-month LIBOR |
| Floating-rate day count convention | Actual/360 |
| Floating-rate payment dates | Each 5-March and 5-September, commencing 5-September-2014, up to and including 5-March-2017 |

#### B. Business day convention mechanics
1. **Following business day convention:** If a scheduled payment date falls on a weekend or a holiday on the specified calendar (e.g., US), the payment moves to the **next business day** [Hull §7.3, pp. 159–160]. Thus, Saturday, March 5, 2016, shifts to Monday, March 7, 2016 [Hull §7.3, p. 160].
2. **Modified following business day convention:** Same as following, except if the next business day falls in a **different month**, the payment is made on the **immediately preceding business day** [Hull §7.3, p. 160, fn. 4].
3. **Preceding** and **modified preceding** conventions work analogously in the backward direction [Hull §7.3, p. 160, fn. 4].

### 5. Terms, acronyms, symbols and units defined
- **Confirmation** — the legal agreement underlying a swap, signed by representatives of both parties to confirm the specific terms of a trade [Hull §7.3, p. 159; Glossary, p. 822].
- **ISDA (International Swaps and Derivatives Association)** — the New York-based trade association for OTC derivatives that develops standard Master Agreements [Hull §7.3, p. 159; Glossary, p. 830].
- **ISDA Master Agreement** — a standardized legal framework covering all outstanding OTC transactions between two parties, defining terminology and events of default [Hull §7.3, p. 159].
- **Following business day convention** — a rule moving any payment date that falls on a weekend or holiday to the next business day [Hull §7.3, pp. 159–160].
- **Modified following business day convention** — a rule moving a non-business payment date to the next business day unless that day is in a different month, in which case it moves to the immediately preceding business day [Hull §7.3, p. 160, fn. 4].
- **Preceding / modified preceding business day convention** — rules defined analogously to following / modified following, moving non-business payment dates backward instead of forward [Hull §7.3, p. 160, fn. 4].

### 6. Common misconception and correction
**Misconception:** Each swap requires negotiating a completely separate standalone legal contract from scratch, including custom definitions of default [Hull §7.3, p. 159].  
**Correction:** Both parties typically sign a single **ISDA Master Agreement** that governs all their outstanding trades, and each new swap only requires a brief **confirmation** specifying that trade's dates, rates, day counts, and notional principals [Hull §7.3, p. 159].

### 7. Connections
- **Backward:** Connects directly to **§7.1** (the Microsoft–Goldman Sachs swap in Figure 7.4) and **§7.2** (the Actual/365 fixed and Actual/360 floating day count conventions shown in Business Snapshot 7.1) [Hull §7.3, pp. 159–160], as well as **§2.5** (ISDA Master Agreements and Credit Support Annexes in bilaterally cleared OTC markets) [Hull §2.5, p. 34].
- **Forward:** Confirmations and ISDA Master Agreements reappear in **§24.4** (events of default and close-out netting) [Hull §24.4, p. 555], **§25.1** (standard ISDA CDS contracts) [Hull §25.1, p. 574], and **Chapter 33** (Business Snapshots 33.1, 33.2, and 33.3 showing confirmations for nonstandard, compounding, and equity swaps) [Hull §33.1–33.2, §33.5, pp. 761–762, 768].

### 8. Retrieval check
1. **Question:** Under Business Snapshot 7.1, why is the payment scheduled for March 5, 2016, actually made on March 7, 2016?  
   **Answer:** Because March 5, 2016, is a Saturday, and the confirmation specifies the **following business day** convention with the **US** holiday calendar, pushing the payment to the next US business day (Monday, March 7, 2016) [Hull §7.3, pp. 159–160].
2. **Question:** What is the difference between the *following* and *modified following* business day conventions?  
   **Answer:** Both move a weekend or holiday payment date to the next business day, except *modified following* moves it to the immediately preceding business day if the next business day falls in a different month [Hull §7.3, p. 160, fn. 4].

### 9. Sources and verification notes
- **Pages used:** Hull §7.3, pp. 159–160 (Business Snapshot 7.1, footnote 4).
- **Printed numbers/dates copied:** `27-February-2014`, `5-March-2014`, `5-March-2017`, `USD 100 million`, `5.015% per annum`, `Actual/365`, `5-March` and `5-September`, `5-September-2014`, `USD 6-month LIBOR`, `Actual/360`, `March 5, 2016`, `March 7, 2016` [Hull §7.3, pp. 159–160].

---

## 7.4 The comparative-advantage argument

### 1. Likely beginner question or confusion
If one company has a better credit rating and gets lower interest rates in *both* fixed and floating markets, how can it possibly save money by swapping with a riskier company that pays higher rates everywhere [Hull §7.4, pp. 160–161]?

### 2. Plain-language explanation
Just like in international trade, **comparative advantage** is about *relative* differences, not absolute levels [Hull §7.4, pp. 160–161, fn. 6]. Even when a AAA-rated firm pays less than a BBB-rated firm in both fixed and floating markets, the *gap* (spread) between their borrowing rates is often larger in fixed-rate markets than in floating-rate markets [Hull §7.4, p. 161]. If each firm borrows in the market where its relative position is stronger and they swap payments, they can split the difference between those two spreads [Hull §7.4, pp. 161–162] [168–172].

However, Hull explains a crucial catch: for interest rate swaps, this apparent comparative advantage is **largely illusory** [Hull §7.4, pp. 162–163; §7.9, p. 171] [174–176, 197]. Fixed-rate loans lock in a borrowing spread for the full 5 years, whereas floating-rate loans are reviewed every 6 months—allowing the lender to raise the spread over LIBOR (or refuse to roll over the loan) if the borrower's creditworthiness deteriorates [Hull §7.4, p. 162].

### 3. Concrete intuitive example
Suppose **AAACorp** (AAA-rated) and **BBBCorp** (BBB-rated) both want to borrow **\$10 million for 5 years** [Hull §7.4, p. 160]. AAACorp wants a **floating-rate** loan, while BBBCorp wants a **fixed-rate** loan [Hull §7.4, pp. 160–161]. Their offered rates are [Hull §7.4, p. 160, Table 7.4]:
- **AAACorp:** `4.0%` fixed, or `6-month LIBOR − 0.1%` floating [Hull §7.4, p. 160, Table 7.4].
- **BBBCorp:** `5.2%` fixed, or `6-month LIBOR + 0.6%` floating [Hull §7.4, p. 160, Table 7.4].

BBBCorp pays `1.2%` more than AAACorp in fixed-rate markets, but only `0.7%` more in floating-rate markets [Hull §7.4, p. 161]. So AAACorp borrows fixed at `4%`, BBBCorp borrows floating at `LIBOR + 0.6%`, and they enter a swap where AAACorp pays LIBOR and receives `4.35%` fixed from BBBCorp [Hull §7.4, p. 161]. Both firms end up paying `0.25%` per year less than if they had borrowed directly in their preferred markets [Hull §7.4, p. 161].

### 4. Step-by-step mechanics, formulas and calculations

#### A. Borrowing rates (Table 7.4)
Rates offered for a \$10 million, 5-year loan [Hull §7.4, p. 160, Table 7.4]:

| Company | Fixed | Floating |
| :--- | :---: | :---: |
| AAACorp | 4.0% | 6-month LIBOR − 0.1% |
| BBBCorp | 5.2% | 6-month LIBOR + 0.6% |

#### B. Total apparent gain formula
The total apparent gain from the swap arrangement (unnumbered in book) is [Hull §7.4, p. 162]:

```latex
\text{Total apparent gain} = a - b
```
Where: \\(a\\) is the difference between the interest rates facing the two companies in fixed-rate markets (% per annum), and \\(b\\) is the difference between the interest rates facing the two companies in floating-rate markets (% per annum).

Substituting the rates from Table 7.4 [Hull §7.4, p. 162]:
- \\(a = 5.2\% - 4.0\% = 1.2\%\\)
- \\(b = (\text{LIBOR} + 0.6\%) - (\text{LIBOR} - 0.1\%) = 0.7\%\\)
- \\(\text{Total apparent gain} = 1.2\% - 0.7\% = 0.5\%\\) (`0.50%` per annum) [Hull §7.4, p. 162].

#### C. Direct swap between AAACorp and BBBCorp (Figure 7.6)
AAACorp borrows fixed at `4%` and BBBCorp borrows floating at `LIBOR + 0.6%`; in the swap on \$10 million, AAACorp pays `6-month LIBOR` and receives `4.35%` fixed [Hull §7.4, p. 161]:
- **AAACorp's net rate:**
  1. Pays `4%` per annum to outside lenders [Hull §7.4, p. 161].
  2. Receives `4.35%` per annum from BBBCorp [Hull §7.4, p. 161].
  3. Pays `LIBOR` to BBBCorp [Hull §7.4, p. 161].
  - Net: \\(4\% - 4.35\% + \text{LIBOR} = \text{LIBOR} - 0.35\%\\) per annum, saving \\((\text{LIBOR} - 0.1\%) - (\text{LIBOR} - 0.35\%) = 0.25\%\\) per annum [Hull §7.4, p. 161].
- **BBBCorp's net rate:**
  1. Pays `LIBOR + 0.6%` per annum to outside lenders [Hull §7.4, p. 161].
  2. Receives `LIBOR` from AAACorp [Hull §7.4, p. 161].
  3. Pays `4.35%` per annum to AAACorp [Hull §7.4, p. 161].
  - Net: \\(\text{LIBOR} + 0.6\% - \text{LIBOR} + 4.35\% = 4.95\%\\) per annum, saving \\(5.2\% - 4.95\% = 0.25\%\\) per annum [Hull §7.4, p. 161].

#### D. Swap via a financial institution (Figure 7.7)
With a financial institution earning a `4 basis points` (`0.04%`) per year spread (receiving `4.37%` fixed from BBBCorp and paying `4.33%` fixed to AAACorp, while exchanging LIBOR with both) [Hull §7.4, p. 162]:
- **AAACorp** nets `LIBOR − 0.33%` (gain of `0.23%`) [Hull §7.4, p. 162].
- **BBBCorp** nets `4.97%` (gain of `0.23%`) [Hull §7.4, p. 162].
- **Financial institution** gains `0.04%` [Hull §7.4, p. 162].
- **Total gain to all three parties:** \\(0.23\% + 0.23\% + 0.04\% = 0.50\%\\) [Hull §7.4, p. 162].

#### E. Criticism: what happens if BBBCorp's credit declines
The `4.97%` rate for BBBCorp holds *only* if it can keep rolling over its 6-month floating loan at `LIBOR + 0.6%` [Hull §7.4, p. 163]. If BBBCorp's creditworthiness declines so the loan rolls over at `LIBOR + 1.6%`, its effective rate becomes \\((\text{LIBOR} + 1.6\%) - \text{LIBOR} + 4.37\% = 5.97\%\\) [Hull §7.4, p. 163].

### 5. Terms, acronyms, symbols and units defined
- **Comparative advantage** — a situation where the extra rate paid by a lower-rated borrower over a higher-rated borrower is smaller in one market (e.g., floating) than in another (e.g., fixed) [Hull §7.4, p. 161, fn. 6].
- **Credit rating** — an agency assessment of a borrower's creditworthiness; S&P and Fitch rank from `AAA` (highest) down through `AA, A, BBB, BB, B, CCC, CC, C` (Moody's: `Aaa, Aa, A, Baa, Ba, B, Caa, Ca, C`) [Hull §7.4, p. 160, fn. 5].
- **\\(a\\)** — difference between the fixed-rate borrowing costs facing two companies — % per annum [Hull §7.4, p. 162].
- **\\(b\\)** — difference between the floating-rate borrowing costs facing two companies — % per annum [Hull §7.4, p. 162].

### 6. Common misconception and correction
**Misconception:** BBBCorp genuinely locks in a `4.97%` fixed borrowing rate for 5 years via the swap in Figure 7.7, beating its `5.2%` direct fixed-rate quote by `0.23%` risk-free [Hull §7.4, pp. 162–163] [174–176].  
**Correction:** BBBCorp only pays `4.97%` if its floating-rate spread remains `0.6%` over LIBOR at every 6-month rollover [Hull §7.4, p. 163]. Because the lender can raise that spread if BBBCorp's credit worsens—and the market expects BBBCorp's spread to rise on average—its expected average borrowing rate exceeds `4.97%` [Hull §7.4, p. 163]. (Meanwhile, AAACorp does lock in `LIBOR − 0.33%` for 5 years, but takes on the financial institution's default risk [Hull §7.4, p. 163].)

### 7. Connections
- **Backward:** Builds directly on the liability-transformation mechanics and intermediary structure in **§7.1** (Figures 7.2 and 7.4) [Hull §7.4, pp. 161–162].
- **Forward:** The comparative-advantage argument is revisited in **§7.9** for **currency swaps** (Table 7.8, General Electric and Qantas Airways), where comparative advantages are more likely to be genuine due to tax differentials [Hull §7.9, pp. 170–172] [196–199].

### 8. Retrieval check
1. **Question:** Using Table 7.4, how do you calculate the total apparent gain of `0.5%` per annum from the swap between AAACorp and BBBCorp?  
   **Answer:** Subtract the floating-rate spread \\(b = 0.7\%\\) from the fixed-rate spread \\(a = 1.2\%\\), giving \\(a - b = 1.2\% - 0.7\% = 0.5\%\\) per annum [Hull §7.4, p. 162].
2. **Question:** Why is the 5-year fixed-rate spread (`1.2%`) between AAACorp and BBBCorp larger than the 6-month floating-rate spread (`0.7%`)?  
   **Answer:** Over 6 months neither firm is likely to default, whereas over 5 years BBBCorp's default probability is liable to increase faster than AAACorp's; fixed-rate lenders cannot reprice for 5 years, while floating-rate lenders can raise the spread or refuse to roll over the loan every 6 months [Hull §7.4, pp. 162–163] [174–176].

### 9. Sources and verification notes
- **Pages used:** Hull §7.4, pp. 159–163 (Table 7.4; Figures 7.6, 7.7; footnotes 5, 6, 7).
- **Printed numbers copied:** `$10 million`, `5 years`, `4.0%` (`4%`), `6-month LIBOR − 0.1%`, `5.2%`, `6-month LIBOR + 0.6%`, `1.2%`, `0.7%`, `4.35%`, `LIBOR − 0.35%`, `0.25%`, `4.95%`, `0.5%` (`0.50%`), `4.33%`, `4.37%`, `LIBOR − 0.33%`, `4.97%`, `4 basis points` (`0.04%`), `0.23%`, `6 months`, `0.6%`, `LIBOR + 1.6%`, `5.97%` [Hull §7.4, pp. 160–163] [166–177].

## 7.5 The nature of swap rates

### 1. Likely beginner question or confusion
If LIBOR only goes out to 12 months, why are 5-year or 7-year swap rates considered close to risk-free—and why isn't a 5-year swap rate the same as the 5-year borrowing rate for a AA-rated bank [Hull §7.5, p. 163] [109–111]?

### 2. Plain-language explanation
As introduced in Section 4.1, **LIBOR** is the rate of interest at which AA-rated banks borrow for periods up to 12 months from other banks [Hull §7.5, p. 163]. A **swap rate** (shown in Table 7.3) is the average of the fixed rate a swap market maker is willing to pay in exchange for receiving LIBOR (its bid rate) and the fixed rate it is willing to receive in return for paying LIBOR (its offer rate) [Hull §7.5, p. 163].

Like LIBOR rates, swap rates are not completely risk-free lending rates, though they are reasonably close to risk-free in normal market conditions [Hull §7.5, p. 163]. To see why, notice that a financial institution can earn the 5-year swap rate by lending money for 6 months to a AA-rated borrower, then relending it for successive 6-month periods to other AA-rated borrowers, while using a swap to exchange that LIBOR income for the 5-year swap rate [Hull §7.5, p. 163]. Because every 6-month loan is made to a borrower who is AA-rated *at the start of that 6-month period*, lending this way is much safer than lending to a single borrower for 5 years when you can only be sure the borrower is AA-rated at the beginning [Hull §7.5, p. 163]. For that reason, 5-year swap rates are **less than** 5-year AA borrowing rates, and researchers Collin-Dufesne and Solnik describe swap rates as **"continually refreshed" LIBOR rates** [Hull §7.5, p. 163, fn. 8].

### 3. Concrete intuitive example
Consider how a financial institution can earn the **5-year swap rate** on a given principal [Hull §7.5, p. 163]:
1. Lend the principal for the first 6 months to a AA-rated borrower, and then relend it for successive 6-month periods to other borrowers who are AA-rated at the start of each period (making **10 consecutive 6-month LIBOR loans** in total) [Hull §7.5, p. 163].
2. Enter into a 5-year swap to exchange that LIBOR income for the 5-year swap rate [Hull §7.5, p. 163].

Similarly, the **7-year swap rate** corresponds to the credit risk of **14 consecutive 6-month LIBOR loans** to AA-rated companies, and other swap maturities work the same way [Hull §7.5, p. 163].

### 4. Step-by-step mechanics, formulas and calculations
`NOT IN SOURCE` for mathematical equations in Section 7.5 [Hull §7.5, p. 163] [109–111].

The replication logic for a \\(T\\)-year swap rate (with semiannual resets) is [Hull §7.5, p. 163]:
1. **Short-term lending chain:** Lend the principal for 6 months at 6-month LIBOR to a AA-rated borrower, and roll the principal into a new 6-month LIBOR loan to a AA-rated borrower every 6 months (10 loans for 5 years; 14 loans for 7 years) [Hull §7.5, p. 163].
2. **Fixed-for-floating swap:** Enter into a swap to pay 6-month LIBOR and receive the \\(T\\)-year fixed swap rate [Hull §7.5, p. 163].
3. **Credit-risk equivalence:** The LIBOR cash flows cancel, leaving the institution earning the \\(T\\)-year swap rate with only the credit risk of consecutive 6-month loans to AA borrowers—lower than the credit risk of a single \\(T\\)-year AA loan [Hull §7.5, p. 163].

### 5. Terms, acronyms, symbols and units defined
- **LIBOR (London Interbank Offered Rate)** — the rate of interest at which AA-rated banks borrow for periods up to 12 months from other banks — % per annum [Hull §7.5, p. 163].
- **Swap rate** — the average of the fixed rate a swap market maker is prepared to pay in exchange for receiving LIBOR (bid rate) and the fixed rate it is prepared to receive in return for paying LIBOR (offer rate) — % per annum [Hull §7.5, p. 163].
- **"Continually refreshed" LIBOR rate** — description (from Collin-Dufesne and Solnik) of a swap rate, reflecting that its credit risk matches a sequence of short-term LIBOR loans to borrowers who are AA-rated at the beginning of each period — % per annum [Hull §7.5, p. 163, fn. 8].

*(No mathematical symbols are defined in Section 7.5 [Hull §7.5, p. 163] [109–111].)*

### 6. Common misconception and correction
**Misconception:** A 5-year swap rate is equal to a 5-year AA corporate borrowing rate (or is completely risk-free) [Hull §7.5, p. 163].  
**Correction:** Swap rates are *not* completely risk-free (though close in normal market conditions), and 5-year swap rates are **less than** 5-year AA borrowing rates because the swap rate reflects 10 consecutive 6-month loans to borrowers who are AA-rated at the start of each 6-month period, rather than a 5-year loan to a single borrower who is only guaranteed to be AA-rated at the start [Hull §7.5, p. 163].

### 7. Connections
- **Backward:** Relies on **§4.1** (definition of LIBOR) and **§7.1 / Table 7.3** (bid, offer, and swap rates) [Hull §7.5, p. 163].
- **Forward:** Used in **§7.6** to construct the LIBOR/swap zero curve from swap rates [Hull §7.6, p. 164], and echoed in **§9.2**, where the OIS rate is analogously described as a "continually refreshed overnight rate" [Hull §9.2, p. 202].

### 8. Retrieval check
1. **Question:** How many consecutive 6-month LIBOR loans to AA-rated companies correspond to the credit risk of a 5-year swap rate and a 7-year swap rate?  
   **Answer:** **10** consecutive 6-month LIBOR loans for the 5-year swap rate, and **14** consecutive 6-month LIBOR loans for the 7-year swap rate [Hull §7.5, p. 163].
2. **Question:** Why is the 5-year swap rate less than the 5-year AA borrowing rate?  
   **Answer:** Because lending for 10 successive 6-month periods to borrowers who are AA at the start of each period is much less risky than lending to one borrower for 5 years when you can only be sure the borrower is AA at the beginning [Hull §7.5, p. 163].

### 9. Sources and verification notes
- **Pages used:** Hull §7.5, p. 163 (footnote 8) [109–111].
- **Printed numbers copied:** `12 months`, `5-year`, `6 months`, `10` (consecutive 6-month LIBOR loans), `7-year`, `14` (consecutive 6-month LIBOR loans), `5 years` [Hull §7.5, p. 163] [109–111].

---

## 7.6 Determining the LIBOR/swap zero rates

### 1. Likely beginner question or confusion
If LIBOR quotes only exist for maturities up to 12 months, how do traders build a "LIBOR/swap zero curve" out to 2, 5, or 10 years—and why can swap rates be treated like par yields on bonds [Hull §7.6, p. 164]?

### 2. Plain-language explanation
Direct observations of LIBOR rates are only available out to 12 months [Hull §7.6, p. 164]. To extend the curve beyond 12 months, traders first use **Eurodollar futures** (Section 6.3) to build the curve out to 2 years—and sometimes as far as 5 years—and then use **swap rates** to extend it further [Hull §7.6, p. 164]. The resulting curve is called the **LIBOR/swap zero curve** [Hull §7.6, p. 164].

Swap rates work for this because a newly issued floating-rate bond paying 6-month LIBOR (or 1-month, 3-month, or 12-month LIBOR) is always worth its principal (**par value**) when discounted using the LIBOR/swap zero curve, since its interest rate exactly matches the discount rate [Hull §7.6, p. 164 & fn. 9]. By Equation (7.1), a newly issued swap at the swap rate has zero value, so \\(B_{\text{fix}} = B_{\text{fl}}\\) [Hull §7.6, p. 164]. Because \\(B_{\text{fl}}\\) equals the notional principal, \\(B_{\text{fix}}\\) also equals the notional principal—meaning swap rates define a set of **par yield bonds** that can be bootstrapped just like Treasury bonds in Section 4.5 [Hull §7.6, p. 164].

### 3. Concrete intuitive example
Using the quotes in **Table 7.3** (§7.1), the 2-year swap rate of `6.045%` and the 3-year swap rate of `6.225%` tell us that the 2-year and 3-year LIBOR/swap par yields are **6.045%** and **6.225%**, respectively [Hull §7.6, p. 164]. (In practice, analysts often interpolate between swap rates to get maturities at 6-month intervals—for example, `6.135%` for 2.5 years and `6.696%` for 7.5 years [Hull §7.6, p. 164, fn. 10].)

In **Example 7.1**, suppose the 6-month, 12-month, and 18-month continuously compounded LIBOR/swap zero rates are `4%`, `4.5%`, and `4.8%`, and the 2-year semiannual swap rate is `5%` [Hull §7.6, p. 164]. That `5%` swap rate means a 2-year bond with `$100` principal paying a `5%` semiannual coupon (`$2.50` every 6 months) sells for par (`$100`), allowing us to solve directly for the 2-year zero rate (`4.953%`) [Hull §7.6, p. 164].

### 4. Step-by-step mechanics, formulas and calculations

#### A. Par-yield condition from Equation (7.1)
For a newly issued swap where the fixed rate equals the swap rate, Equation (7.1) gives [Hull §7.1, p. 158; §7.6, p. 164]:

```latex
B_{\text{fix}} = B_{\text{fl}} \quad \text{(7.1)}
```
Where: \\(B_{\text{fix}}\\) is the value of the fixed-rate bond underlying the swap (currency units, e.g., \\(), and\\)B_{\text{fl}}\\(is the value of the floating-rate bond underlying the swap, which equals the notional principal at issue (currency units, e.g.,\\)).

#### B. Worked Example 7.1 (Bootstrapping the 2-year LIBOR/swap zero rate)
**Inputs [Hull §7.6, p. 164]:**
- 6-month zero rate: `4%` (continuously compounded)
- 12-month zero rate: `4.5%` (continuously compounded)
- 18-month zero rate: `4.8%` (continuously compounded)
- 2-year swap rate (semiannual payments): `5%` per annum (implies a `$100` par bond with `$2.5` semiannual coupons)

**Calculation (unnumbered equation in book) [Hull §7.6, p. 164]:**
1. Set the present value of the 2-year par bond's cash flows (`$2.5` at `0.5`, `1.0`, `1.5` years and `$102.5` at `2.0` years) equal to `$100`:
```latex
2.5e^{-0.04 \times 0.5} + 2.5e^{-0.045 \times 1.0} + 2.5e^{-0.048 \times 1.5} + 102.5e^{-2R} = 100
```
Where: \\(R\\) is the 2-year continuously compounded LIBOR/swap zero rate (decimal per annum), `2.5` is the semiannual coupon (\$), `102.5` is the final coupon plus principal (\$), `100` is the par value of the bond (\$), and `0.04`, `0.045`, `0.048` are the continuously compounded zero rates at `0.5`, `1.0`, and `1.5` years (decimal per annum).

2. Solving this equation for \\(R\\) gives the printed result [Hull §7.6, p. 164]:
```latex
R = 4.953\%
```
Where: \\(R\\) is the 2-year continuously compounded LIBOR/swap zero rate (% per annum).

*(Note: Day count conventions and holiday calendars are ignored in this calculation [Hull §7.6, p. 164].)*

### 5. Terms, acronyms, symbols and units defined
- **LIBOR/swap zero curve** — the zero-coupon interest rate curve constructed from LIBOR rates (out to 12 months), Eurodollar futures (typically out to 2–5 years), and swap rates (beyond) — % per annum [Hull §7.6, p. 164].
- **Par yield bond** — a bond whose coupon rate equals the par yield, causing its price to equal its principal (par) value [Hull §4.4, p. 84; §7.6, p. 164].
- **Bootstrap method** — a procedure for calculating the zero-coupon yield curve from market data by starting with short-term instruments and moving progressively to longer-maturity instruments [Hull §4.5, p. 84; §7.6, p. 164; Glossary, p. 820].
- **\\(B_{\text{fix}}\\)** — value of the fixed-rate bond underlying a newly issued swap — currency units (e.g., \$) [Hull §7.6, p. 164].
- **\\(B_{\text{fl}}\\)** — value of the floating-rate bond underlying a newly issued swap — currency units (e.g., \$) [Hull §7.6, p. 164].
- **\\(R\\)** — 2-year continuously compounded LIBOR/swap zero rate in Example 7.1 — decimal or % per annum [Hull §7.6, p. 164].

### 6. Common misconception and correction
**Misconception:** A 2-year swap rate of `5%` means the 2-year LIBOR/swap zero rate is `5%` [Hull §7.6, p. 164] [113–115].  
**Correction:** Swap rates are **par yields** (coupon rates on bonds selling at par), not zero rates; you must bootstrap the zero rate from the par bond equation (in Example 7.1, the `5%` swap rate gives a `4.953%` continuously compounded 2-year zero rate) [Hull §7.6, p. 164] [113–115].

### 7. Connections
- **Backward:** Relies on **§4.5** (bootstrap method), **§6.3** (using Eurodollar futures to extend the LIBOR zero curve), and **§7.1** (Equation 7.1, \\(B_{\text{fix}} = B_{\text{fl}}\\), and Table 7.3 swap rates) [Hull §7.6, p. 164] [112–114].
- **Forward:** The LIBOR/swap zero curve is used in **§7.7** to value interest rate swaps [Hull §7.7, pp. 165–167], and the bootstrap logic is revisited in **§9.2–9.3** to construct the OIS zero curve and recalculate forward LIBOR rates under OIS discounting [Hull §9.2–9.3, pp. 203–205].

### 8. Retrieval check
1. **Question:** Which three market instruments are used in sequence to construct the LIBOR/swap zero curve?  
   **Answer:** **LIBOR rates** (out to 12 months), **Eurodollar futures** (typically out to 2 years, and sometimes 5 years), and **swap rates** (to extend the curve further) [Hull §7.6, p. 164].
2. **Question:** Why does a newly issued swap at the swap rate define a par yield bond?  
   **Answer:** Because a newly issued floating-rate bond paying LIBOR is worth its par value when discounted at the LIBOR/swap zero curve, and since \\(B_{\text{fix}} = B_{\text{fl}}\\) at the swap rate (Equation 7.1), \\(B_{\text{fix}}\\) must also equal par [Hull §7.6, p. 164].

### 9. Sources and verification notes
- **Pages used:** Hull §7.6, p. 164 (Example 7.1, footnotes 9 and 10) [112–116].
- **Printed numbers copied:** `12 months`, `2 years`, `5 years`, `6-month`, `1-month`, `3-month`, `12-month`, `6.045%`, `6.225%`, `2.5-year`, `6.135%`, `7.5-year`, `6.696%`, `4%`, `4.5%`, `4.8%`, `5%`, `$100`, `2.5`, `102.5`, `100`, `0.5`, `1.0`, `1.5`, `4.953%` [Hull §7.6, p. 164] [112–116].

## 7.7 Valuation of interest rate swaps

### 1. Likely beginner question or confusion
When an interest rate swap is first signed, it costs nothing and is worth zero—so how can it suddenly have a positive or negative dollar value a few months later, and how do you value future floating payments whose LIBOR rates haven't happened yet [Hull §7.7, pp. 164–166]?

### 2. Plain-language explanation
Although a swap is worth close to zero when it is first initiated, interest rates change over time, making the fixed rate locked into the swap either more attractive or less attractive than current market rates [Hull §7.7, p. 164]. When LIBOR/swap rates are used as the risk-free discount rates, there are **two equivalent ways** to value an existing interest rate swap—and both always give the exact same answer [Hull §7.7, pp. 164–167] [102–103, 114]:

1. **As the difference between two bonds:** Even though principals are not exchanged, we can imagine paying and receiving the notional principal at maturity without changing the swap's value [Hull §7.7, p. 165]. Then a swap is simply a long position in one bond and a short position in another [Hull §7.7, p. 165]. The fixed-rate bond is valued by discounting its remaining fixed coupons and principal, while the floating-rate bond is easy to value because immediately after any payment date it is worth par (the notional principal), so today it is just the present value of the next (already known) floating payment plus principal [Hull §7.7, p. 165].
2. **As a portfolio of forward rate agreements (FRAs):** After the first upcoming payment (which was already set at the last reset date), every remaining exchange of fixed for floating interest is an FRA [Hull §7.7, p. 166] [109–110]. Because an FRA can be valued by assuming that today's forward LIBOR rates will be realized and discounting at the LIBOR/swap zero curve, the entire swap can be valued the same way [Hull §7.7, p. 166].

### 3. Concrete intuitive example
Suppose some time ago a financial institution entered into a swap to **receive 6-month LIBOR** and **pay 3% per annum** (semiannual compounding) on a **\$100 million** notional principal, and the swap now has **1.25 years** left [Hull §7.7, p. 165, Example 7.2]. The next payment is in **3 months** (`0.25` years), and the 6-month LIBOR rate set 3 months ago was **2.9%** (semiannual compounding), so the next floating receipt is already locked in at **\$1.4500 million** (`0.5 × 0.029 × 100`), while the fixed payment is **\$1.5000 million** (`0.5 × 0.03 × 100`) [Hull §7.7, pp. 165–167, Examples 7.2–7.3].

Meanwhile, current continuously compounded LIBOR zero rates for 3, 9, and 15 months are **2.8%**, **3.2%**, and **3.4%**—higher than the 3% fixed rate the institution is paying [Hull §7.7, p. 165]. Because the institution is paying a below-market 3% fixed rate and receiving rising LIBOR rates, the swap now has a positive mark-to-market value of **+\$0.5117 million** whether you value it using bond prices (**Example 7.2**) or as a portfolio of FRAs (**Example 7.3**) [Hull §7.7, pp. 165–167] [106–114].

### 4. Step-by-step mechanics, formulas and calculations

#### A. Valuation in terms of bond prices
From the point of view of the **floating-rate payer** (who receives fixed and pays floating), the swap value (unnumbered equation in book) is [Hull §7.7, p. 165]:

```latex
V_{\text{swap}} = B_{\text{fix}} - B_{\text{fl}}
```
Where: V_{\text{swap}}\\(is the value of the swap (currency units, e.g.,\\) millions), \\(B_{\text{fix}}\\) is the value of the fixed-rate bond underlying the swap corresponding to payments received (currency units, e.g., \$ millions), and B_{\text{fl}}\\(is the value of the floating-rate bond underlying the swap corresponding to payments made (currency units, e.g.,\\) millions) [Hull §7.7, p. 165].

From the point of view of the **fixed-rate payer** (who receives floating and pays fixed), the swap value (unnumbered equation in book) is [Hull §7.7, p. 165]:

```latex
V_{\text{swap}} = B_{\text{fl}} - B_{\text{fix}}
```
Where: V_{\text{swap}}\\(is the value of the swap (currency units, e.g.,\\) millions), \\(B_{\text{fl}}\\) is the value of the floating-rate bond underlying the swap corresponding to payments received (currency units, e.g., \$ millions), and B_{\text{fix}}\\(is the value of the fixed-rate bond underlying the swap corresponding to payments made (currency units, e.g.,\\) millions) [Hull §7.7, p. 165].

Because a floating-rate bond is worth the notional principal \\(L\\) immediately after a payment, immediately before the next payment at time \\(t^*\\) it is worth \\(L + k^*\\), giving its value today (unnumbered expression in book) [Hull §7.7, p. 165]:

```latex
B_{\text{fl}} = (L + k^*)e^{-r^* t^*}
```
Where: B_{\text{fl}}\\(is the value of the floating-rate bond today (currency units, e.g.,\\) millions), \\(L\\) is the notional principal (currency units, e.g., \\(millions),\\)k^*\\(is the floating payment that will be made at time\\)t^*\\(as determined at the last payment date (currency units, e.g.,\\) millions), \\(t^*\\) is the time until the next exchange of payments (years), and \\(r^*\\) is the continuously compounded LIBOR/swap zero rate for maturity \\(t^*\\) (decimal per annum) [Hull §7.7, p. 165].

#### B. Worked Example 7.2 (Bond price method, Table 7.5)
**Inputs [Hull §7.7, p. 165]:**
- Position: Receive 6-month LIBOR, pay `3%` per annum (semiannual compounding)
- Notional principal: \\(L = \$100\text{ million}\\)
- Remaining life: `1.25` years (payment dates at `0.25`, `0.75`, `1.25` years)
- Continuously compounded LIBOR rates: `2.8%` (3-month), `3.2%` (9-month), `3.4%` (15-month)
- 6-month LIBOR at last payment date: `2.9%` (semiannual compounding)

**Step-by-step calculations [Hull §7.7, pp. 165–166, Table 7.5] [107–109]:**
1. **Fixed-rate bond cash flows:** `1.5`, `1.5`, and `101.5` (\$ millions) at `0.25`, `0.75`, and `1.25` years [Hull §7.7, p. 165].
2. **Next floating cash flow:** \\(k^* = 0.5 \times 0.029 \times 100 = \$1.4500\text{ million}\\) at \\(t^* = 0.25\\), so the floating-rate bond produces a single cash flow of \\(L + k^* = \$101.4500\text{ million}\\) in 3 months [Hull §7.7, p. 166].
3. **Discount factors:** \\(e^{-0.028 \times 0.25} = 0.9930\\), \\(e^{-0.032 \times 0.75} = 0.9763\\), and \\(e^{-0.034 \times 1.25} = 0.9584\\) [Hull §7.7, pp. 165–166, Table 7.5] [107–108].
4. **Present values (Table 7.5, \$ millions) [Hull §7.7, p. 166, Table 7.5]:**

| Time | \\(B_{\text{fix}}\\) cash flow | \\(B_{\text{fl}}\\) cash flow | Discount factor | Present value \\(B_{\text{fix}}\\) cash flow | Present value \\(B_{\text{fl}}\\) cash flow |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 0.25 | 1.5 | 101.4500 | 0.9930 | 1.4895 | 100.7423 |
| 0.75 | 1.5 | | 0.9763 | 1.4644 | |
| 1.25 | 101.5 | | 0.9584 | 97.2766 | |
| **Total:** | | | | **100.2306** | **100.7423** |

5. **Swap value [Hull §7.7, p. 166]:**
   - \\(B_{\text{fix}} = 100.2306\\) (\\(millions) and\\)B_{\text{fl}} = 101.4500 \times 0.9930 = 100.7423\\((\\) millions) [Hull §7.7, p. 166].
   - \\(V_{\text{swap}} = 100.7423 - 100.2306 = 0.5117\\) (or `+$0.5117 million`) [Hull §7.7, p. 166].
   - For the opposite position ("paying fixed and receiving floating" as printed—`CHECK:` in Example 7.2 the institution is already paying fixed and receiving floating, so the opposite position is paying floating and receiving fixed), the value is `-$0.5117 million` [Hull §7.7, p. 166].

#### C. Valuation in terms of FRAs (Worked Example 7.3, Table 7.6)
Procedure [Hull §7.7, p. 166]:
1. Use the LIBOR/swap zero curve to calculate forward rates for each LIBOR rate determining swap cash flows [Hull §7.7, p. 166].
2. Calculate swap cash flows assuming LIBOR rates equal those forward rates [Hull §7.7, p. 166].
3. Discount these net cash flows using the LIBOR/swap zero curve [Hull §7.7, p. 166].

**Step-by-step calculations for Example 7.3 (same inputs as Example 7.2) [Hull §7.7, pp. 166–167, Table 7.6] [111–114]:**
1. **Exchange in 3 months (`0.25` years):**
   - Fixed outflow: \\(100 \times 0.030 \times 0.5 = \$1.5\text{ million}\\) (`-1.5000`) [Hull §7.7, p. 166].
   - Floating inflow: \\(100 \times 0.029 \times 0.5 = \$1.45\text{ million}\\) (`+1.4500`) [Hull §7.7, p. 166].
   - Present value at discount factor `0.9930`: `-$0.0497 million` [Hull §7.7, p. 167, Table 7.6] [113–114].
2. **Exchange in 9 months (`0.75` years):**
   - Forward rate between 3 and 9 months from Equation (4.5) [Hull §7.7, p. 166] [112–113]:
     ```latex
     \frac{0.032 \times 0.75 - 0.028 \times 0.25}{0.5} = 0.034
     ```
     Where: `0.032` is the 9-month continuously compounded zero rate (per annum), `0.75` is the 9-month maturity (years), `0.028` is the 3-month continuously compounded zero rate (per annum), `0.25` is the 3-month maturity (years), `0.5` is the length of the forward period (years), and `0.034` is the continuously compounded forward rate (`3.4%` per annum) [Hull §7.7, pp. 166–167] [112–113].
   - Converting via Equation (4.4) gives `3.429%` with semiannual compounding [Hull §7.7, p. 167].
   - Floating inflow: \\(100 \times 0.03429 \times 0.5 = \$1.7145\text{ million}\\) [Hull §7.7, p. 167].
   - Net cash flow: \\(+1.7145 - 1.5000 = +0.2145\\), discounted by `0.9763` to `+$0.2094 million` [Hull §7.7, p. 167, Table 7.6] [113–114].
3. **Exchange in 15 months (`1.25` years):**
   - Assuming forward rates are realized, floating inflow is `+1.8672`, fixed outflow is `-1.5000`, net cash flow is `+0.3672`, discounted by `0.9584` to `+$0.3519 million` [Hull §7.7, p. 167, Table 7.6] [113–114].
4. **Summary Table 7.6 (\$ millions) [Hull §7.7, p. 167, Table 7.6]:**

| Time | Fixed cash flow | Floating cash flow | Net cash flow | Discount factor | Present value of net cash flow |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 0.25 | −1.5000 | +1.4500 | −0.0050 | 0.9930 | −0.0497 |
| 0.75 | −1.5000 | +1.7145 | +0.2145 | 0.9763 | +0.2094 |
| 1.25 | −1.5000 | +1.8672 | +0.3672 | 0.9584 | +0.3519 |
| **Total:** | | | | | **+0.5117** |

*(Note: `CHECK:` In Row 1 of Table 7.6, the printed net cash flow is `-0.0050`, whereas `-1.5000 + 1.4500 = -0.0500`, and `-0.0500 × 0.9930 = -0.04965`, which rounds to the printed `-0.0497`.)*

Total swap value: **+\$0.5117 million**, matching Example 7.2 [Hull §7.7, p. 167].

### 5. Terms, acronyms, symbols and units defined
- **\$V_{\text{swap}}\\(** — mark-to-market value of an interest rate swap — currency units (e.g.,\\) millions) [Hull §7.7, p. 165].
- **\$B_{\text{fix}}\\(** — present value of the fixed-rate bond underlying the swap — currency units (e.g.,\\) millions) [Hull §7.7, p. 165].
- **\$B_{\text{fl}}\\(** — present value of the floating-rate bond underlying the swap — currency units (e.g.,\\) millions) [Hull §7.7, p. 165].
- **\$L\$** — notional principal of the swap — currency units (e.g., \$ millions) [Hull §7.7, p. 165].
- **\$k^*\\(** — next floating-rate payment (already determined at the previous reset date) — currency units (e.g.,\\) millions) [Hull §7.7, p. 165].
- **\$t^*\$** — time remaining until the next payment date — years [Hull §7.7, p. 165].
- **\$r^*\$** — continuously compounded LIBOR/swap zero rate for maturity \$t^*\$ — decimal per annum [Hull §7.7, p. 165].
- **FRA (Forward Rate Agreement)** — an OTC agreement to exchange a fixed interest rate for LIBOR over a specified future period [Hull §4.7, p. 88; §7.7, p. 166] [8, 109–110].

### 6. Common misconception and correction
**Misconception:** To value the floating-rate side of a swap in the bond-price method, you must forecast every future LIBOR rate until maturity and discount each future floating coupon [Hull §7.7, p. 165].  
**Correction:** Because a floating-rate bond paying LIBOR is worth par (\\(L\\)) immediately after each payment when discounted at the LIBOR/swap zero curve, you only need the **single** already-known next payment plus principal (\\(L + k^*\\)) at \\(t^*\\), discounted back from \\(t^*\\) [Hull §7.7, p. 165].

### 7. Connections
- **Backward:** Relies on **§4.4** (bond pricing), **§4.6–4.7** (Equations 4.4 and 4.5 for forward rates and valuing FRAs by assuming forward rates are realized), **§7.1** (Table 7.2 bond decomposition), and **§7.6** (the LIBOR/swap zero curve) [Hull §7.7, pp. 165–167] [104–113].
- **Forward:** Used in **§9.3** (valuing swaps with OIS discounting instead of LIBOR discounting) [Hull §9.3, pp. 203–205] [170–175], **§22.5** (VaR cash-flow mapping for swaps) [Hull §22.5, p. 507], **§28.4** (forward swap rate as a martingale) [Hull §28.4, p. 665], and **Chapter 33** (nonstandard swaps, where §33.1–33.3 keep the "assume forward rates will be realized" rule and §33.4 shows when convexity/timing/quanto adjustments are required) [Hull Ch. 33, pp. 760–767] [361–384].

### 8. Retrieval check
1. **Question:** Why is the floating-rate bond \\(B_{\text{fl}}\\) in Example 7.2 valued as a single cash flow of `$101.4500 million` in `0.25` years?  
   **Answer:** Because immediately after the payment at \\(t^* = 0.25\\) years, the floating-rate bond is worth its notional principal \\(L = \$100\text{ million}\\), so immediately before that payment it is worth \\(L + k^* = 100 + 1.4500 = \$101.4500\text{ million}\\) [Hull §7.7, pp. 165–166].
2. **Question:** How do the bond-price method and the FRA-portfolio method compare in the swap value they produce?  
   **Answer:** They always produce the exact same swap value—in Examples 7.2 and 7.3, both give **+\$0.5117 million** [Hull §7.7, pp. 166–167].

### 9. Sources and verification notes
- **Pages used:** Hull §7.7, pp. 164–168 (Figure 7.8; Examples 7.2, 7.3; Tables 7.5, 7.6) [102–114].
- **Printed numbers copied:** `1.25`, `3%`, `$100 million`, `2.8%`, `3.2%`, `3.4%`, `2.9%`, `1.5`, `101.5`, `0.25`, `0.75`, `1.25`, `101.4500`, `0.9930`, `0.9763`, `0.9584`, `1.4895`, `1.4644`, `97.2766`, `100.2306`, `100.7423`, `0.5`, `0.029`, `100`, `1.4500`, `0.5117`, `-$0.5117 million`, `0.030`, `1.45`, `0.032`, `0.028`, `0.034`, `3.4%`, `3.429%`, `1.7145`, `-1.5000`, `+1.4500`, `-0.0050` (`CHECK:` typo for `-0.0500`), `-0.0497`, `+0.2145`, `+0.2094`, `+1.8672`, `+0.3672`, `+0.3519` [Hull §7.7, pp. 165–167] [106–114].

---

## 7.8 Term structure effects

### 1. Likely beginner question or confusion
If a brand-new swap has a total value of zero, does that mean every single future payment exchange inside the swap also has a value of zero [Hull §7.8, p. 168]?

### 2. Plain-language explanation
No. Saying a new swap is worth zero means only that the **sum** of the values of all its underlying FRAs is close to zero—not that each individual FRA is worth zero [Hull §7.8, p. 168]. When the yield curve is **upward-sloping**, forward interest rates start below the fixed swap rate on early payment dates and rise above the fixed swap rate on later payment dates [Hull §7.8, p. 168].

As a result, for the **fixed-rate payer** (who receives floating and pays fixed), the early FRAs have **negative** values and the later FRAs have **positive** values, balancing out to zero overall [Hull §7.8, p. 168]. When the term structure is **downward-sloping**, the signs flip: early FRAs are positive for the fixed-rate payer and later FRAs are negative [Hull §7.8, p. 168].

### 3. Concrete intuitive example
Consider the 3-year **Microsoft–Intel** swap from Figure 7.1, where **Microsoft** pays **5.0%** fixed and receives 6-month LIBOR [Hull §7.8, p. 168]. Suppose the term structure of interest rates is **upward-sloping** when the swap is negotiated, so forward LIBOR rates start below `5.0%` for early dates and rise above `5.0%` for later dates [Hull §7.8, p. 168]. On the early payment dates, Microsoft expects to pay `5.0%` and receive less than `5.0%`, so those early FRAs have **negative** value to Microsoft; on the later payment dates, Microsoft expects to receive more than `5.0%`, so those later FRAs have **positive** value—illustrating **Figure 7.9(b)** [Hull §7.8, pp. 168–169, Figure 7.9].

### 4. Step-by-step mechanics, formulas and calculations
There are no numbered equations in Section 7.8; the section summarizes the sign of each underlying FRA for Microsoft (paying `5.0%` fixed, receiving LIBOR) using these three conditions [Hull §7.8, p. 168]:

```latex
\text{Value of FRA to Microsoft} > 0 \quad \text{when forward interest rate} > 5.0\%
```
```latex
\text{Value of FRA to Microsoft} = 0 \quad \text{when forward interest rate} = 5.0\%
```
```latex
\text{Value of FRA to Microsoft} < 0 \quad \text{when forward interest rate} < 5.0\%
```
Where: `5.0%` is the fixed rate paid by Microsoft (% per annum), and the forward interest rate is the forward 6-month LIBOR rate for that FRA's accrual period (% per annum) [Hull §7.8, p. 168].

**Summary of Figure 7.9 (Value of underlying FRAs vs. maturity) [Hull §7.8, pp. 168–169, Figure 7.9]:**
- **Figure 7.9(a) (positive at early maturities, negative at later maturities):** Holds when the term structure is **upward-sloping** and we **receive fixed** (pay floating), OR when the term structure is **downward-sloping** and we **receive floating** (pay fixed) [Hull §7.8, p. 169, Figure 7.9].
- **Figure 7.9(b) (negative at early maturities, positive at later maturities):** Holds when the term structure is **upward-sloping** and we **receive floating** (pay fixed), OR when the term structure is **downward-sloping** and we **receive fixed** (pay floating) [Hull §7.8, p. 169, Figure 7.9].

### 5. Terms, acronyms, symbols and units defined
- **Term structure of interest rates** — the relationship between interest rates (or zero rates) and their maturities [Hull Glossary, p. 837; §7.8, p. 168].
- **Forward interest rate** — the rate of interest for a future time period implied by today's zero rates — % per annum [Hull Glossary, p. 828; §7.8, p. 168].

*(No formal algebraic symbols are defined in Section 7.8 [Hull §7.8, p. 168] [114–115].)*

### 6. Common misconception and correction
**Misconception:** Because a new swap has zero initial value, each individual exchange of fixed for floating payments in the swap is fair (worth zero) on its own [Hull §7.8, p. 168].  
**Correction:** Only the *sum* of the underlying FRAs equals zero at initiation; when the term structure is upward- or downward-sloping, early FRAs have positive (or negative) values that are offset by negative (or positive) values on later FRAs [Hull §7.8, p. 168] [114–115].

### 7. Connections
- **Backward:** Builds on **§4.10** (shapes and theories of the term structure of interest rates), **§7.1 / Figure 7.1** (the `5.0%` Microsoft–Intel swap), and **§7.7** (viewing a swap as a portfolio of FRAs) [Hull §7.8, p. 168] [19, 114–115].
- **Forward:** Directly used in **§7.12** (Credit risk) to explain why swaps matching Figure 7.9(a)—where early cash flows are positive and later ones are negative—tend to have negative mark-to-market values for most of their lives and therefore carry **less credit risk** [Hull §7.12, p. 177].

### 8. Retrieval check
1. **Question:** When the term structure is upward-sloping, which FRAs in a new plain vanilla swap have positive value to the **fixed-rate payer** (who receives floating)?  
   **Answer:** The FRAs corresponding to the **later** payment dates (where forward rates exceed the fixed swap rate), while the early FRAs have negative value [Hull §7.8, p. 168].
2. **Question:** Under what two combinations of term-structure shape and swap position does Figure 7.9(a) (positive FRA values early, negative later) apply?  
   **Answer:** When the term structure is **upward-sloping** and you **receive fixed**, or when the term structure is **downward-sloping** and you **receive floating** [Hull §7.8, p. 169, Figure 7.9].

### 9. Sources and verification notes
- **Pages used:** Hull §7.8, pp. 168–169 (Figure 7.9) [114–115, 117].
- **Printed numbers copied:** `5.0%` [Hull §7.8, p. 168].

## 7.9 Fixed-for-fixed currency swaps

### 1. Likely beginner question or confusion
In an interest rate swap, the principal is never exchanged—so why does a currency swap exchange the two principal amounts at both the start *and* the end of the contract, and why is "comparative advantage" considered more genuine here than in interest rate swaps [Hull §7.9, pp. 168–171]?

### 2. Plain-language explanation
A **fixed-for-fixed currency swap** is an agreement to exchange principal and fixed-rate interest payments in one currency for principal and fixed-rate interest payments in another currency [Hull §7.9, p. 168]. Unlike an interest rate swap (where both sides use the same currency and the notional principal is never handed over), a currency swap specifies a principal amount in each currency, and those principals are usually exchanged at the **beginning** and again at the **end** of the swap [Hull §7.9, p. 168]. At initiation, the two principals are chosen to be approximately equal in value at the current spot exchange rate; by maturity, exchange rates may have moved, so their values can be quite different [Hull §7.9, p. 168].

Companies use fixed-for-fixed currency swaps to transform a loan (liability) or an investment (asset) from one currency into another [Hull §7.9, pp. 170–171] [170–171]. Currency swaps can also be motivated by **comparative advantage**: when two companies face different borrowing-rate spreads in two currencies—often because of differential tax treatment on worldwide income—each can borrow in the currency where it has a comparative advantage and use a currency swap to get the currency it actually needs [Hull §7.9, pp. 171–172] [171–173].

### 3. Concrete intuitive example
Consider a hypothetical 5-year currency swap entered into on **February 1, 2014**, between **IBM** and **British Petroleum (BP)** [Hull §7.9, p. 168]:
- The principals are **\$15 million** and **£10 million**, and interest is paid once a year [Hull §7.9, p. 168].
- **At the start (February 1, 2014):** IBM pays **\$15 million** to BP and receives **£10 million** [Hull §7.9, p. 169].
- **Each year (2015–2019):** IBM pays **5%** fixed in sterling (**£0.50 million** per year) and receives **6%** fixed in US dollars (**\$0.90 million** per year) [Hull §7.9, pp. 168–169] [168–169].
- **At the end (February 1, 2019):** IBM pays back the **£10 million** principal and receives back the **\$15 million** principal [Hull §7.9, p. 169].

If IBM originally issued \$15 million of 6% US-dollar bonds, this swap converts that dollar liability into a £10 million sterling loan at 5% [Hull §7.9, p. 170]. Conversely, if IBM had £10 million invested in the UK earning 5%, the swap converts it into a \$15 million US-dollar investment earning 6% [Hull §7.9, pp. 170–171].

### 4. Step-by-step mechanics, formulas and calculations

#### A. Cash flows in the IBM–British Petroleum swap (Table 7.7)
Cash flows to IBM (in millions) are [Hull §7.9, p. 169, Table 7.7]:

| Date | Dollar cash flow (millions) | Sterling cash flow (millions) |
| :--- | :---: | :---: |
| February 1, 2014 | −15.00 | +10.00 |
| February 1, 2015 | +0.90 | −0.50 |
| February 1, 2016 | +0.90 | −0.50 |
| February 1, 2017 | +0.90 | −0.50 |
| February 1, 2018 | +0.90 | −0.50 |
| February 1, 2019 | +15.90 | −10.50 |

- Annual dollar interest received: \\(6\% \times \$15\text{ million} = +\$0.90\text{ million}\\) [Hull §7.9, p. 169].
- Annual sterling interest paid: \\(5\% \times £10\text{ million} = -£0.50\text{ million}\\) [Hull §7.9, p. 169].
- Final exchange on February 1, 2019: \\(+0.90 + 15.00 = +15.90\\) million dollars and \\(-0.50 - 10.00 = -10.50\\) million pounds [Hull §7.9, p. 169, Table 7.7].

#### B. Comparative advantage: General Electric and Qantas Airways (Table 7.8, Figures 7.11–7.13)
There are no numbered equations in Section 7.9 (`NOT IN SOURCE` for numbered equations) [Hull §7.9, pp. 168–172] [167–176].

Five-year fixed-rate borrowing costs (adjusted for differential tax impact) are [Hull §7.9, p. 171, Table 7.8]:

| Company | USD | AUD |
| :--- | :---: | :---: |
| General Electric | 5.0% | 7.6% |
| Qantas Airways | 7.0% | 8.0% |

**Inputs and spread calculation [Hull §7.9, pp. 171–172] [171–174]:**
- General Electric wants **20 million AUD**; Qantas Airways wants **18 million USD**; spot exchange rate is **0.9000 USD per AUD** (\\(20 \times 0.9000 = 18\\)) [Hull §7.9, p. 171].
- Difference in USD borrowing rates: \\(7.0\% - 5.0\% = 2\%\\) (`2.0%`) [Hull §7.9, pp. 171–172].
- Difference in AUD borrowing rates: \\(8.0\% - 7.6\% = 0.4\%\\) [Hull §7.9, pp. 171–172].
- Total gain to all parties (unnumbered formula in text, analogous to \\(a - b\\) in §7.4) [Hull §7.9, p. 172]:

```latex
\text{Total gain} = 2.0 - 0.4 = 1.6\% \text{ per annum}
```
Where: `2.0` (`2.0%`) is the spread between Qantas Airways' and General Electric's USD borrowing rates (% per annum), `0.4` (`0.4%`) is the spread between their AUD borrowing rates (% per annum), and `1.6%` is the combined annual rate saving shared across all parties (% per annum) [Hull §7.9, p. 172].

**Arrangement with a financial institution (Figure 7.11) [Hull §7.9, p. 172] [174–175]:**
1. **General Electric** borrows USD at **5.0%**, pays **5.0%** USD to outside lenders, receives **5.0%** USD from the financial institution, and pays **6.9%** AUD to the financial institution—netting **6.9%** AUD (a **0.7%** per annum gain over its 7.6% direct AUD rate) [Hull §7.9, p. 172] [174–175].
2. **Qantas Airways** borrows AUD at **8.0%**, pays **8.0%** AUD to outside lenders, receives **8.0%** AUD from the financial institution, and pays **6.3%** USD to the financial institution—netting **6.3%** USD (a **0.7%** per annum gain over its 7.0% direct USD rate) [Hull §7.9, p. 172] [174–175].
3. **Financial institution** gains `1.3%` per annum on USD flows (\\(1.3\% \times 18\text{ million} = \text{USD } 234,000\\) per year) and loses `1.1%` per annum on AUD flows (\\(1.1\% \times 20\text{ million} = \text{AUD } 220,000\\) per year), which is a net gain of **0.2%** per annum ignoring currency differences (and it can lock in a USD gain by buying `AUD 220,000` per year in the forward market) [Hull §7.9, p. 172] [174–175].
4. **Check:** \\(0.7\% + 0.7\% + 0.2\% = 1.6\%\\) per annum [Hull §7.9, p. 172] [174–175].

*(Alternative structures in **Figures 7.12 and 7.13** give the financial institution a `0.2%` spread directly in USD, but leave either Qantas paying `1.1%` AUD plus `5.2%` USD or General Electric receiving `1.1%` USD and paying `8.0%` AUD—exposing the nonfinancial company to foreign exchange risk [Hull §7.9, p. 172] [175–177].)*

### 5. Terms, acronyms, symbols and units defined
- **Fixed-for-fixed currency swap** — a swap exchanging principal and fixed-rate interest payments in one currency for principal and fixed-rate interest payments in another currency [Hull §7.9, p. 168].
- **USD** — United States dollar [Hull §7.9, p. 171].
- **AUD** — Australian dollar [Hull §7.9, p. 171].

*(No formal algebraic symbols are defined in Section 7.9 [Hull §7.9, pp. 168–172] [167–176].)*

### 6. Common misconception and correction
**Misconception:** Just like in an interest rate swap, the comparative-advantage argument for currency swaps is largely illusory, and the principals are never exchanged [Hull §7.4, p. 162; §7.9, pp. 168, 171].  
**Correction:** In a currency swap, the two principals *are* usually exchanged at both the beginning and the end of the swap [Hull §7.9, p. 168]. Moreover, because we are comparing fixed borrowing rates across two different currencies (where tax rules on worldwide income can create genuine differences), comparative advantages in currency swaps are more likely to be real [Hull §7.9, p. 171].

### 7. Connections
- **Backward:** Extends the liability/asset transformation mechanics of **§7.1** and the comparative-advantage framework of **§7.4** to cross-currency cash flows [Hull §7.9, pp. 168–172] [167–175].
- **Forward:** Valued in **§7.10** (bond-price and forward-FX methods) [Hull §7.10, pp. 172–175] [177–186], extended to fixed-for-floating and floating-for-floating currency swaps in **§7.11** and **§33.3** [Hull §7.11, pp. 175–176; §33.3, pp. 763–764] [187–188, 379–382], and analyzed for higher default exposure in **§7.12** [Hull §7.12, p. 177].

### 8. Retrieval check
1. **Question:** In Figure 7.10 and Table 7.7, which direction do the principal amounts flow at the *start* of the IBM–BP currency swap versus at the *end*?  
   **Answer:** At the start (February 1, 2014), the principals flow opposite to the interest arrows—IBM pays **\$15 million** and receives **£10 million**; at the end (February 1, 2019), they flow in the same direction as the interest arrows—IBM receives **\$15 million** and pays **£10 million** [Hull §7.9, p. 169].
2. **Question:** Why are Figures 7.12 and 7.13 unlikely to be used in practice compared with Figure 7.11?  
   **Answer:** Because Figures 7.12 and 7.13 leave Qantas or General Electric bearing foreign exchange risk, whereas in practice the financial institution is in the best position to bear and hedge the foreign exchange risk (as in Figure 7.11) [Hull §7.9, p. 172 & fn. 11].

### 9. Sources and verification notes
- **Pages used:** Hull §7.9, pp. 168–172 (Figures 7.10–7.13; Tables 7.7, 7.8; footnote 11) [167–178].
- **Printed numbers copied:** `5-year`, `February 1, 2014`, `5%`, `6%`, `$15 million`, `£10 million`, `−15.00`, `+10.00`, `+0.90`, `−0.50`, `+15.90`, `−10.50` (Table 7.7); `5.0%`, `7.6%`, `7.0%`, `8.0%` (Table 7.8); `2%` (`2.0`), `0.4%` (`0.4`), `1.6%`, `20 million AUD`, `18 million USD`, `0.9000`, `6.9%`, `0.7%`, `6.3%`, `1.3%`, `1.1%`, `0.2%`, `USD 234,000`, `AUD 220,000`, `5.2%`, `6.1%` [Hull §7.9, pp. 168–172] [168–177].

---

## 7.10 Valuation of fixed-for-fixed currency swaps

### 1. Likely beginner question or confusion
How can you subtract a bond in Japanese yen from a bond in US dollars to value a currency swap—and how can a swap that is worth zero at the start still have individual payment dates with big positive and negative values [Hull §7.10, pp. 172–175] [177–186]?

### 2. Plain-language explanation
Just like interest rate swaps, fixed-for-fixed currency swaps can be valued in **two equivalent ways**, both giving the exact same answer [Hull §7.10, pp. 172–175] [177–185]:

1. **As the difference between two bonds:** One leg of the swap is a fixed-rate bond in the domestic currency (worth \\(B_D\\)), and the other leg is a fixed-rate bond in the foreign currency (worth \\(B_F\\) in that foreign currency) [Hull §7.10, pp. 172–173] [177–178]. You discount each bond using its own currency's risk-free interest rates, convert the foreign bond's value into domestic currency using the **current spot exchange rate** \\(S_0\\), and take the difference [Hull §7.10, pp. 172–173] [177–178].
2. **As a portfolio of forward foreign exchange contracts:** Every scheduled exchange of cash flows (including the final exchange of principals) is a forward foreign exchange contract [Hull §7.10, p. 174]. Using interest rate parity (Equation 5.9), you compute the forward exchange rate for each payment date, convert the foreign cash flows into domestic currency assuming those forward exchange rates are realized, and discount the net domestic cash flows at the domestic risk-free rate [Hull §7.10, pp. 174–175] [181–185].

Even when a new currency swap is worth zero overall, if interest rates in the two currencies differ significantly, the payer of the **high-interest-rate currency** holds early forward contracts with **negative** values and a final principal-exchange forward with a **positive** value (and vice versa for the payer of the low-interest-rate currency) [Hull §7.10, p. 175] [185–186].

### 3. Concrete intuitive example
Suppose a financial institution is in a currency swap with **3 years** remaining where it **receives 5% per annum in Japanese yen** (on **1,200 million yen**) and **pays 8% per annum in US dollars** (on **\$10 million**), once a year [Hull §7.10, p. 173, Example 7.4]. Currently, the US risk-free rate is **9%** per annum, the Japanese risk-free rate is **4%** per annum (both flat, continuous compounding), and the spot exchange rate is **110 yen = \$1** (or `0.009091` dollar per yen) [Hull §7.10, pp. 173–174, Examples 7.4–7.5].

Using **Example 7.4** (the bond method), the US dollar bond has a present value of **\$9.6439 million** and the yen bond has a present value of **1,230.55 million yen** (which equals **\$11.1868 million** at 110 yen = \$1) [Hull §7.10, pp. 173–174]. Subtracting gives a swap value of **\$1.5430 million**—and valuing each annual exchange as a forward FX contract in **Example 7.5** gives the exact same **\$1.5430 million** [Hull §7.10, pp. 173–175] [181, 184–185].

### 4. Step-by-step mechanics, formulas and calculations

#### A. Valuation in terms of bond prices (unnumbered equations in book)
When **US dollars are received** and a **foreign currency is paid**, the swap value in US dollars is [Hull §7.10, p. 172]:

```latex
V_{\text{swap}} = B_D - S_0 B_F
```
Where: \\(V_{\text{swap}}\\) is the value of the swap in US dollars (USD), \\(B_D\\) is the value of the bond defined by the domestic (USD) cash flows (USD), \\(B_F\\) is the value of the bond defined by the foreign cash flows (foreign currency units), and \\(S_0\\) is the spot exchange rate (USD per unit of foreign currency) [Hull §7.10, pp. 172–173] [177–178].

When the **foreign currency is received** and **US dollars are paid**, the swap value in US dollars is [Hull §7.10, p. 173]:

```latex
V_{\text{swap}} = S_0 B_F - B_D
```
Where: \\(V_{\text{swap}}\\) is the value of the swap in US dollars (USD), \\(B_D\\) is the value of the bond defined by the domestic (USD) cash flows (USD), \\(B_F\\) is the value of the bond defined by the foreign cash flows (foreign currency units), and \\(S_0\\) is the spot exchange rate (USD per unit of foreign currency) [Hull §7.10, pp. 172–173] [177–179].

#### B. Worked Example 7.4 (Bond price method, Table 7.9)
**Inputs [Hull §7.10, p. 173]:**
- Receive `5%` p.a. in yen on `1,200 million yen` (\\(60\text{ million yen/yr}\\)); pay `8%` p.a. in USD on `\$10 million` (\\(\$0.8\text{ million/yr}\\)), annual payments.
- Remaining life: `3 years`; flat continuously compounded rates: `4%` p.a. (Japan), `9%` p.a. (US).
- Current exchange rate: `110 yen = \$1` (so \\(S_0 = 1/110\\) USD per yen).

**Table 7.9 (All amounts in millions) [Hull §7.10, p. 174, Table 7.9]:**

| Time | Cash flows on dollar bond (\$) | Present value (\$) | Cash flows on yen bond (yen) | Present value (yen) |
| :---: | :---: | :---: | :---: | :---: |
| 1 | 0.8 | 0.7311 | 60 | 57.65 |
| 2 | 0.8 | 0.6682 | 60 | 55.39 |
| 3 | 0.8 | 0.6107 | 60 | 53.22 |
| 3 | 10.0 | 7.6338 | 1,200 | 1,064.30 |
| **Total:** | | **9.6439** | | **1,230.55** |

*(Note: `CHECK:` Summing the printed 4-decimal dollar PVs `0.7311 + 0.6682 + 0.6107 + 7.6338` gives `9.6438`, and summing the printed 2-decimal yen PVs `57.65 + 55.39 + 53.22 + 1,064.30` gives `1,230.56`; the printed totals `9.6439` and `1,230.55` reflect unrounded intermediate values.)*

**Swap value calculation (unnumbered) [Hull §7.10, p. 174]:**
```latex
\frac{1,230.55}{110} - 9.6439 = 1.5430\text{ million}
```
Where: `1,230.55` is \\(B_F\\) (million yen), `110` is yen per dollar (\\(1/S_0\\)), `9.6439` is \\(B_D\\) (\$ millions), and `1.5430` is \\(V_{\text{swap}}\\) (\$ millions) [Hull §7.10, p. 174].
*(Note: `CHECK:` Using the printed 4-decimal/2-decimal numbers, `1,230.55 / 110 - 9.6439 = 11.186818... - 9.6439 = 1.5429`, whereas unrounded intermediate values give the printed `1.5430`.)*

#### C. Worked Example 7.5 (Portfolio of forward contracts, Table 7.10)
**Inputs [Hull §7.10, pp. 174–175] [182–183]:** Same as Example 7.4, with current spot rate `0.009091` dollar per yen, \\(r = 9\%\\), and \\(r_f = 4\%\\).

**Step 1 — Forward exchange rates from Equation (5.9) [Hull §7.10, p. 174]:**
- 1-year forward exchange rate:
```latex
0.009091\,e^{(0.09 - 0.04) \times 1} = 0.009557
```
Where: `0.009091` is the spot exchange rate (USD per yen), `0.09` is the US continuously compounded risk-free rate (per annum), `0.04` is the Japanese continuously compounded risk-free rate (per annum), `1` is the maturity (years), and `0.009557` is the 1-year forward exchange rate (USD per yen) [Hull §7.10, p. 174].
- 2-year and 3-year forward rates are calculated similarly as `0.010047` and `0.010562` [Hull §7.10, p. 174, Table 7.10].

**Step 2 — Convert yen cash flows and discount net USD cash flows (Table 7.10, millions) [Hull §7.10, pp. 174–175, Table 7.10] [184–185]:**
- Year 1 dollar value of yen cash flow: \\(60 \times 0.009557 = 0.5734\\) million dollars; net cash flow: \\(0.5734 - 0.8 = -0.2266\\) million dollars; present value: \\(-0.2266\,e^{-0.09 \times 1} = -0.2071\\) million dollars [Hull §7.10, pp. 174–175] [184–185].

| Time | Dollar cash flow | Yen cash flow | Forward exchange rate | Dollar value of yen cash flow | Net cash flow (\$) | Present value |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | −0.8 | 60 | 0.009557 | 0.5734 | −0.2266 | −0.2071 |
| 2 | −0.8 | 60 | 0.010047 | 0.6028 | −0.1972 | −0.1647 |
| 3 | −0.8 | 60 | 0.010562 | 0.6337 | −0.1663 | −0.1269 |
| 3 | −10.0 | 1200 | 0.010562 | 12.6746 | +2.6746 | 2.0417 |
| **Total:** | | | | | | **1.5430** |

Total swap value: **\$1.5430 million**, matching Example 7.4 [Hull §7.10, p. 175].

### 5. Terms, acronyms, symbols and units defined
- **\\(V_{\text{swap}}\\)** — value of the currency swap in domestic currency (US dollars) — USD (e.g., \$ millions) [Hull §7.10, p. 172].
- **\\(B_D\\)** — value of the bond defined by the domestic (USD) cash flows on the swap — USD (e.g., \$ millions) [Hull §7.10, pp. 172–173] [177–178].
- **\\(B_F\\)** — value of the bond defined by the foreign cash flows on the swap, measured in the foreign currency — foreign currency units (e.g., millions of yen) [Hull §7.10, pp. 172–173] [177–178].
- **\\(S_0\\)** — current spot exchange rate — USD per unit of foreign currency [Hull §7.10, p. 173].
- **\\(r\\)** — domestic (US) continuously compounded risk-free interest rate — decimal or % per annum [Hull §7.10, p. 174].
- **\\(r_f\\)** — foreign (Japanese) continuously compounded risk-free interest rate — decimal or % per annum [Hull §7.10, p. 174].

### 6. Common misconception and correction
**Misconception:** Because a new currency swap has zero value at initiation, every individual future exchange of interest and principal in the swap also has zero value [Hull §7.10, p. 175].  
**Correction:** When interest rates in the two currencies differ significantly, early forward FX contracts and the final principal-exchange forward have large offsetting values: the payer of the **high-interest-rate** currency has **negative** early forward values and a **positive** final exchange value, while the payer of the **low-interest-rate** currency has **positive** early forward values and a **negative** final exchange value [Hull §7.10, p. 175] [185–186].

### 7. Connections
- **Backward:** Relies on **§5.7** (valuing forward contracts by assuming forward prices are realized), **§5.10** (Equation 5.9, interest rate parity for forward FX rates), **§7.7** (the analogous two valuation methods for interest rate swaps), and **§7.9** (fixed-for-fixed currency swap cash flows) [Hull §7.10, pp. 172–175] [177–186].
- **Forward:** Directly used in **§7.11** (extending valuation to fixed-for-floating and floating-for-floating currency swaps) [Hull §7.11, pp. 175–176] [187–189], **§7.12** (explaining why paying the lower-interest-rate currency reduces credit risk, and why currency swaps have larger potential default losses than interest rate swaps) [Hull §7.12, p. 177], and **§33.3** (currency swaps revisited) [Hull §33.3, pp. 763–764] [379–382].

### 8. Retrieval check
1. **Question:** In Example 7.4, why is the swap's value written as \\(S_0 B_F - B_D\\) rather than \\(B_D - S_0 B_F\\)?  
   **Answer:** Because the financial institution is **receiving** the foreign currency (yen) and **paying** US dollars, so it is long the foreign-currency bond and short the dollar bond [Hull §7.10, p. 173].
2. **Question:** In Table 7.10, why are the present values of the net cash flows negative in Years 1, 2, and 3 (`-0.2071`, `-0.1647`, `-0.1269`) and strongly positive (`+2.0417`) on the final principal exchange?  
   **Answer:** Because the US interest rate (`9%`) is much higher than the Japanese interest rate (`4%`), so forward yen per dollar appreciates (`0.009557` to `0.010562`)—making the institution's `8%` dollar coupon outflows exceed its `5%` yen coupon inflows early on, while its receipt of `1,200` million yen principal in Year 3 is worth `$12.6746` million against the `$10.0` million paid [Hull §7.10, pp. 174–175, Table 7.10] [183–186].

### 9. Sources and verification notes
- **Pages used:** Hull §7.10, pp. 172–175 (Examples 7.4, 7.5; Tables 7.9, 7.10) [177–186].
- **Printed numbers copied:** `4%`, `9%`, `5%`, `8%`, `$10 million`, `1,200 million yen`, `3 years`, `110 yen = $1` (Example 7.4); `0.8`, `0.7311`, `0.6682`, `0.6107`, `10.0`, `7.6338`, `9.6439`, `60`, `57.65`, `55.39`, `53.22`, `1,200`, `1,064.30`, `1,230.55`, `1.5430` (Table 7.9 & text); `0.08`, `10`, `0.05`, `0.009091`, `0.009557`, `0.010047`, `0.010562`, `−0.8`, `0.5734`, `−0.2266`, `−0.2071`, `0.6028`, `−0.1972`, `−0.1647`, `0.6337`, `−0.1663`, `−0.1269`, `−10.0`, `1200`, `12.6746`, `+2.6746`, `2.0417`, `$1.5430 million` (Example 7.5 & Table 7.10) [Hull §7.10, pp. 173–175] [179–185].

## 7.11 Other currency swaps

### 1. Likely beginner question or confusion
In Section 7.9, both sides of a currency swap paid fixed interest rates—so what happens if a company wants to swap a *floating* rate in one currency for a *fixed* rate (or another *floating* rate) in a different currency, and do you need a brand-new pricing theory to value it [Hull §7.11, pp. 175–176]?

### 2. Plain-language explanation
Beyond fixed-for-fixed currency swaps, two other popular structures exist [Hull §7.11, p. 175]:
1. **Fixed-for-floating currency swap:** A floating interest rate in one currency is exchanged for a fixed interest rate in another currency [Hull §7.11, p. 175]. (In Chapter 33, Hull also calls this a **cross-currency interest rate swap** [Hull §33.3, p. 764].)
2. **Floating-for-floating currency swap:** A floating interest rate in one currency is exchanged for a floating interest rate in another currency [Hull §7.11, p. 175].

Just like fixed-for-fixed currency swaps, both of these swaps usually involve an **initial exchange of principals** in the opposite direction to the interest payments and a **final exchange of principals** in the same direction as the interest payments at maturity [Hull §7.11, p. 175]. You do not need a separate valuation theory for them: each can be decomposed into a **fixed-for-fixed currency swap** combined with one or two **interest rate swaps**, and valued by assuming that forward interest rates in each floating currency will be realized, discounting each currency's cash flows at its own risk-free rate, and taking the difference using the current spot exchange rate [Hull §7.11, pp. 175–176].

### 3. Concrete intuitive example
- **Fixed-for-floating example:** Suppose a party enters into a 10-year semiannual swap where it **pays sterling LIBOR** on a principal of **£7 million** and **receives 3% fixed** on a principal of **\$10 million** [Hull §7.11, p. 175]. At the start, it pays \$10 million and receives £7 million; at the end of 10 years, it receives \$10 million and pays £7 million [Hull §7.11, p. 175].
- **Floating-for-floating example:** Suppose instead the party **pays sterling LIBOR** on **£7 million** and **receives dollar LIBOR** on **\$10 million**, with the same initial and final exchanges of principal [Hull §7.11, p. 175].

### 4. Step-by-step mechanics, formulas and calculations
`NOT IN SOURCE` for numbered or unnumbered algebraic equations in Section 7.11 [Hull §7.11, pp. 175–176].

#### A. Decomposition and valuation of a fixed-for-floating currency swap
Using the book's example (pay sterling LIBOR on **£7 million**, receive **3%** fixed on **\$10 million**, semiannual payments for **10 years**) [Hull §7.11, p. 175]:
1. **Portfolio decomposition:** It is equivalent to a portfolio of two swaps [Hull §7.11, p. 175]:
   - **(a) A fixed-for-fixed currency swap:** Receive **3%** on a principal of **\$10 million** and pay (say) **4%** on a principal of **£7 million** [Hull §7.11, p. 175].
   - **(b) A fixed-for-floating interest rate swap:** Receive **4%** and pay **LIBOR** on a notional principal of **£7 million** [Hull §7.11, p. 175].
2. **Valuation procedure:**
   - Calculate the value of the dollar payments in dollars by discounting them at the **dollar risk-free rate** [Hull §7.11, p. 175].
   - Calculate the value of the sterling payments by assuming that **sterling LIBOR forward rates will be realized** and discounting the cash flows at the **sterling risk-free rate** [Hull §7.11, p. 175].
   - Convert to a common currency using **current exchange rates** and take the difference between the two sets of payments [Hull §7.11, p. 175].

#### B. Decomposition and valuation of a floating-for-floating currency swap
Using the book's example (pay sterling LIBOR on **£7 million**, receive dollar LIBOR on **\$10 million**) [Hull §7.11, p. 175]:
1. **Portfolio decomposition:** It is equivalent to a portfolio of three swaps [Hull §7.11, p. 175]:
   - **(a) A fixed-for-fixed currency swap:** Receive (say) **3%** on a principal of **\$10 million** and pay (say) **4%** on a principal of **£7 million** [Hull §7.11, p. 175].
   - **(b) A sterling interest rate swap:** Receive **4%** and pay **LIBOR** on a notional principal of **£7 million** [Hull §7.11, p. 175].
   - **(c) A dollar interest rate swap:** Pay **3%** and receive **LIBOR** on a notional principal of **\$10 million** [Hull §7.11, p. 175].
2. **Valuation procedure:**
   - Assume that **forward interest rates in each currency will be realized** [Hull §7.11, p. 175].
   - Discount each currency's cash flows at that currency's **risk-free rates** [Hull §7.11, p. 175].
   - Take the difference between the values of the two sets of payments using **current exchange rates** [Hull §7.11, pp. 175–176].

### 5. Terms, acronyms, symbols and units defined
- **Fixed-for-floating currency swap** — a currency swap where a floating interest rate in one currency is exchanged for a fixed interest rate in another currency, with principals typically exchanged at the start and end [Hull §7.11, p. 175].
- **Floating-for-floating currency swap** — a currency swap where a floating interest rate in one currency is exchanged for a floating interest rate in another currency, with principals typically exchanged at the start and end [Hull §7.11, p. 175].

*(No mathematical symbols are defined in Section 7.11 [Hull §7.11, pp. 175–176].)*

### 6. Common misconception and correction
**Misconception:** Because a fixed-for-floating or floating-for-floating currency swap mixes floating interest rates with two currencies, it requires a completely new valuation framework separate from plain vanilla interest rate swaps and fixed-for-fixed currency swaps [Hull §7.11, pp. 175–176].  
**Correction:** Any fixed-for-floating or floating-for-floating currency swap can be broken down into a fixed-for-fixed currency swap plus one or two standard interest rate swaps, and valued by assuming forward rates in each floating currency are realized and discounting at each currency's risk-free rate [Hull §7.11, pp. 175–176].

### 7. Connections
- **Backward:** Combines **§7.7** (valuing interest rate swaps by assuming forward LIBOR rates are realized) with **§7.9–7.10** (fixed-for-fixed currency swap principal exchanges and valuation) [Hull §7.11, pp. 175–176].
- **Forward:** Revisited in **§33.3** (Currency Swaps), which notes that in practice macroeconomic effects create spreads in floating-for-floating currency swaps (e.g., USD LIBOR vs. JPY LIBOR minus 20 basis points), leading institutions to adjust the discount rates they use [Hull §33.3, p. 764].

### 8. Retrieval check
1. **Question:** How can a floating-for-floating currency swap (paying sterling LIBOR on £7 million and receiving dollar LIBOR on \$10 million) be decomposed into simpler swaps?  
   **Answer:** As a portfolio of (a) a fixed-for-fixed currency swap (receiving 3% on \$10 million, paying 4% on £7 million), (b) a sterling interest rate swap (receiving 4%, paying LIBOR on £7 million), and (c) a dollar interest rate swap (paying 3%, receiving LIBOR on \$10 million) [Hull §7.11, p. 175].
2. **Question:** In a fixed-for-floating currency swap where sterling LIBOR is paid and 3% in US dollars is received, how are the sterling cash flows valued?  
   **Answer:** By assuming that sterling LIBOR forward rates will be realized and discounting the resulting cash flows at the sterling risk-free rate [Hull §7.11, p. 175].

### 9. Sources and verification notes
- **Pages used:** Hull §7.11, pp. 175–176.
- **Printed numbers copied:** `£7 million`, `3%`, `$10 million`, `10 years`, `4%` [Hull §7.11, p. 175].

---

## 7.12 Credit risk

### 1. Likely beginner question or confusion
If a financial institution enters into two completely offsetting swaps with two different companies, isn't it completely hedged—and if one company defaults on a swap, does the institution lose the entire notional principal like on a bank loan [Hull §7.12, pp. 176–177]?

### 2. Plain-language explanation
Even when a financial institution has two offsetting swaps, it is only hedged against **market risk** (changes in interest rates or exchange rates) as long as neither counterparty defaults [Hull §7.12, pp. 176–177]. If one counterparty defaults when its swap has a **positive** mark-to-market value to the financial institution (and no collateral is posted), the institution still has to honor its swap with the other counterparty and stands to lose that positive value [Hull §7.12, p. 176]. Conversely, if the swap has a **negative** value to the financial institution when the counterparty goes bankrupt, the counterparty will typically sell or rearrange the contract rather than walk away from its positive value, so the institution's credit exposure is zero [Hull §7.12, pp. 176–177, Figure 7.14].

Crucially, potential default losses on a swap are **much smaller** than on a loan of the same principal, because a swap's value is usually only a small fraction of the loan's principal [Hull §7.12, p. 177]. However, **currency swaps** have greater potential default losses than interest rate swaps because principals in two different currencies are exchanged at maturity [Hull §7.12, p. 177]. To reduce OTC credit risk, regulators now require standardized derivatives to be cleared through **central counterparties (CCPs)**—which collect initial and variation margin—while companies can also hedge credit risk directly using **credit default swaps (CDSs)** [Hull §7.12, p. 178].

### 3. Concrete intuitive example
- **Offsetting swaps (Microsoft vs. Intel):** Suppose in Figure 7.4 the swap with Microsoft has a **positive** value to the financial institution, the swap with Intel has a **negative** value, and no collateral is posted [Hull §7.12, p. 176]. If Microsoft defaults, the financial institution still owes its obligations to Intel; to stay hedged, it must pay a third party roughly the pre-default value of Microsoft's swap to step into Microsoft's shoes, losing the full positive value of that swap [Hull §7.12, p. 176].
- **Credit Default Swap (CDS) example:** Suppose a company buys a **5-year CDS** on a **\$100 million** notional principal for a **CDS spread** of **120 basis points** per year (**\$1.2 million per year**) against a **reference entity** defaulting [Hull §7.12, p. 178]. If the reference entity does not default over the 5 years, the buyer receives nothing back; if it defaults and its bonds are worth **40 cents per dollar** of principal immediately after default, the protection seller pays **\$60 million**—bringing a \$100 million bond portfolio back up to \$100 million [Hull §7.12, p. 178].

### 4. Step-by-step mechanics, formulas and calculations
`NOT IN SOURCE` for numbered or unnumbered algebraic equations in Section 7.12 [Hull §7.12, pp. 176–178].

#### A. Credit exposure on a single uncollateralized swap (Figure 7.14)
1. **When swap value to the financial institution > 0:** Credit-risk exposure equals the **positive swap value** (the cost to replace the swap with a third party if the counterparty defaults) [Hull §7.12, pp. 176–177, Figure 7.14].
2. **When swap value to the financial institution ≤ 0:** Credit-risk exposure is **zero** (the bankrupt counterparty is assumed to sell or rearrange the contract rather than forfeit its positive value) [Hull §7.12, pp. 176–177, Figure 7.14].

#### B. Worked CDS payoff arithmetic
1. **Inputs:** Notional principal \\(= \$100\text{ million}\\), maturity \\(= 5\text{ years}\\), CDS spread \\(= 120\text{ basis points}\\) (`1.20%`) per year, post-default bond value \\(= 40\text{ cents per dollar}\\) (`40%`) [Hull §7.12, p. 178].
2. **Annual insurance premium:** \\(120\text{ basis points} \times \$100\text{ million} = \$1.2\text{ million per year}\\) [Hull §7.12, p. 178].
3. **Payoff upon default:** \\(\$100\text{ million} - (0.40 \times \$100\text{ million}) = \$60\text{ million}\\) [Hull §7.12, p. 178].

#### C. Key institutional facts (Central Clearing & Legal Risk)
- **Central clearing:** **LCH.Clearnet** (formed by a merger of the London Clearing House and Paris-based Clearnet) is the largest CCP for interest rate swaps, clearing swaps with **over \$350 trillion** of notional principal in **2013** [Hull §7.12, p. 178].
- **Legal risk (Business Snapshot 7.2):** Between **1987 and 1989**, the London Borough of Hammersmith and Fulham entered into about **600** interest rate swaps and related instruments with a total notional principal of about **6 billion pounds**, illustrating that banks also bear legal risk [Hull §7.12, pp. 176–177, Business Snapshot 7.2].

### 5. Terms, acronyms, symbols and units defined
- **Credit risk** — the risk of loss arising from the possibility of a default by the counterparty when the value of a contract to the financial institution is positive [Hull §7.12, p. 177].
- **Market risk** — the risk that market variables (such as interest rates and exchange rates) will move so that the value of a contract to the financial institution becomes negative [Hull §7.12, p. 177].
- **Central counterparty (CCP)** — a clearing house for standardized OTC derivatives that acts as an intermediary between the two sides and requires initial margin and variation margin from both [Hull §7.12, p. 178].
- **Credit default swap (CDS)** — a swap that acts like an insurance contract paying off if a specified company or country defaults [Hull §7.12, p. 178].
- **Reference entity** — the company or country whose default triggers a payoff under a credit default swap [Hull §7.12, p. 178].
- **CDS spread** — the annual insurance premium rate paid by the buyer of credit protection to the seller of protection in a CDS — basis points (or % per annum) [Hull §7.12, p. 178].

*(No formal algebraic symbols are defined in Section 7.12 [Hull §7.12, pp. 176–178].)*

### 6. Common misconception and correction
**Misconception:** A swap with a \$100 million notional principal has the same credit risk as a \$100 million loan, and an interest rate swap is just as risky on default as a currency swap [Hull §7.12, p. 177].  
**Correction:** Potential default losses on a swap are **much less** than on a loan with the same principal because the swap's mark-to-market value is usually only a small fraction of the loan's value; furthermore, **currency swaps** carry greater potential default losses than interest rate swaps because principals in two different currencies are exchanged at maturity [Hull §7.12, p. 177].

### 7. Connections
- **Backward:** Builds on **§2.5** (central counterparties, initial/variation margin), **§7.1 / §7.4** (intermediaries with offsetting swaps in Figures 7.4, 7.5, and 7.7), **§7.8** (Figure 7.9a swaps having lower credit risk), and **§7.10** (currency swaps where paying the lower-interest-rate currency reduces credit risk) [Hull §7.12, pp. 176–178].
- **Forward:** Expanded in **§9.5** (CVA and DVA), **Chapter 24 (§24.7)** (credit risk in derivatives transactions, netting, collateral, cure periods, and CVA/DVA calculations), and **Chapter 25 (§25.1–25.2)** (detailed mechanics and valuation of credit default swaps) [Hull §7.12, pp. 176, 178].

### 8. Retrieval check
1. **Question:** Why does a financial institution face credit risk on a single uncollateralized swap only when the swap's value to the institution is positive?  
   **Answer:** If the swap's value is positive, a counterparty default causes the institution to lose that positive value; if the swap's value is negative, a bankrupt counterparty will sell or rearrange the contract rather than forfeit its positive value, leaving no windfall gain or loss for the institution [Hull §7.12, pp. 176–177].
2. **Question:** What is the difference between *market risk* and *credit risk* in a swap contract, and which is easier to hedge?  
   **Answer:** *Market risk* is the possibility that market variables (interest or exchange rates) move so the contract's value becomes negative, whereas *credit risk* is the possibility that the counterparty defaults when the contract's value is positive; market risks are relatively easy to hedge with offsetting contracts, while credit risks are less easy to hedge [Hull §7.12, p. 177].

### 9. Sources and verification notes
- **Pages used:** Hull §7.12, pp. 176–178 (Figure 7.14; Business Snapshot 7.2).
- **Printed numbers copied:** `1987 to 1989`, `600`, `6 billion pounds` (Business Snapshot 7.2); `$350 trillion`, `2013` (Central Clearing); `2000`, `$100 million`, `5-year` (`5 years`), `120 basis points`, `$1.2 million`, `40 cents`, `$60 million` (Credit Default Swaps) [Hull §7.12, pp. 176–178].

## 7.13 Other types of swaps

### 1. Likely beginner question or confusion
Are all swaps either plain vanilla "LIBOR-for-fixed" interest rate swaps or standard currency swaps, or can companies customize the reference rates, principal schedules, payment timing, and even swap stock-index returns, commodities, or volatility [Hull §7.13, pp. 178–180] [143–148]?

### 2. Plain-language explanation
Plain vanilla interest rate swaps and standard currency swaps are only the starting point; over-the-counter swap agreements can be customized along almost any dimension to match a company's or portfolio manager's exact cash-flow needs [Hull §7.13, pp. 178–180] [143–148]. Hull groups these variations into five broad categories [Hull §7.13, pp. 178–180] [143–148]:
- **Variations on the standard interest rate swap:** These alter the floating reference rate or tenor (**basis swaps**, **CMS**, **CMT**), change how the notional principal behaves over time (**amortizing**, **step-up**, or unequal principals), shift when payments occur (**forward/deferred swaps**, **compounding swaps**, **LIBOR-in-arrears swaps**), or restrict when interest accrues (**accrual swaps**) [Hull §7.13, pp. 178–179] [143–145].
- **Diff swaps (quantos):** A floating interest rate observed in one currency is applied to a principal amount denominated in a different currency [Hull §7.13, p. 179].
- **Equity swaps:** One side pays the total return (dividends plus capital gains) on an equity index in exchange for a fixed or floating interest rate, allowing portfolio managers to switch between equity and debt returns without buying or selling shares [Hull §7.13, p. 179].
- **Swaps with options:** Embedded options let one party extend (**extendable swap**) or end (**puttable swap**) a swap early, while standalone **swaptions** give the holder the right to enter a fixed-for-floating swap at a future date [Hull §7.13, pp. 179–180].
- **Commodity, volatility, and exotic swaps:** **Commodity swaps** package a series of forward contracts on a commodity at the same delivery price, **volatility swaps** exchange a preagreed volatility for realized historical volatility, and bespoke exotic structures—like Procter and Gamble's 5/30 swap—combine multiple rates and bond prices [Hull §7.13, p. 180].

### 3. Concrete intuitive example
The book illustrates several of these structures with concrete deals [Hull §7.13, pp. 178–180] [144–148]:
- **Basis swap:** A company whose assets and liabilities depend on different floating rates exchanges the **3-month commercial paper (CP) rate plus 10 basis points** for **3-month LIBOR** on the same principal [Hull §7.13, pp. 178–179].
- **Constant maturity swap (CMS):** Two parties exchange **6-month LIBOR** on a principal for the **10-year swap rate** on the same principal every **6 months** for the next **5 years** [Hull §7.13, p. 179].
- **Diff swap:** **3-month LIBOR observed in the United States** is exchanged for **3-month LIBOR in Britain**, with both rates applied to a principal of **10 million British pounds** [Hull §7.13, p. 179].
- **Equity swap:** The total return on the **S&P 500** over successive **6-month** periods is exchanged for **LIBOR** on the same principal [Hull §7.13, p. 179].
- **Exotic 5/30 swap:** Procter and Gamble entered into a swap with Bankers Trust where payments depended in a complex way on the **30-day commercial paper rate**, a **30-year Treasury bond price**, and the **yield on a 5-year Treasury bond** [Hull §7.13, p. 180].

### 4. Step-by-step mechanics, formulas and calculations
`NOT IN SOURCE` for numbered or unnumbered algebraic equations in Section 7.13 [Hull §7.13, pp. 178–180] [143–148].

Because Section 7.13 is a survey of swap structures, the mechanics of each instrument are summarized below [Hull §7.13, pp. 178–180] [143–148]:

| Swap type | How cash flows / mechanics work |
| :--- | :--- |
| **Different tenors / basis swap** | Floating tenors may be 1, 3, 6, or 12 months (e.g., standard US swap has quarterly LIBOR and semiannual fixed payments), or one floating rate (e.g., 3-month CP + 10 bps) is exchanged for another (3-month LIBOR) on the same principal [Hull §7.13, pp. 178–179] [143–144]. |
| **Amortizing / step-up / forward swap** | Principal decreases (**amortizing**) or increases (**step-up**) in a predetermined way, or differs between fixed and floating sides; **deferred/forward swaps** delay the start of interest exchanges until a future date [Hull §7.13, p. 179]. |
| **CMS / CMT swap** | Exchanges a LIBOR rate for a swap rate (**CMS**, e.g., 10-year swap rate) or a Treasury yield (**CMT**, e.g., 10-year Treasury rate) [Hull §7.13, p. 179]. |
| **Compounding swap** | Interest on one or both sides compounds forward to maturity under preagreed rules, with only a single payment date at the end of the swap [Hull §7.13, p. 179]. |
| **LIBOR-in-arrears swap** | The LIBOR rate observed *on* a payment date determines the payment on *that same* date (unlike a standard swap, where LIBOR set on one payment date determines the next payment) [Hull §7.13, p. 179]. |
| **Accrual swap** | Interest on one side accrues only when the floating reference rate stays within a specified range [Hull §7.13, p. 179]. |
| **Diff swap (quanto)** | A rate observed in one currency (e.g., US 3-month LIBOR) is applied to a principal in another currency (e.g., 10 million British pounds) [Hull §7.13, p. 179]. |
| **Equity swap** | Total return (dividends + capital gains) on an equity index (e.g., S&P 500) is exchanged for a fixed or floating interest rate on the same principal [Hull §7.13, p. 179]. |
| **Extendable / puttable swap / swaption** | One party has the option to extend the swap (**extendable**), terminate it early (**puttable**), or enter into a fixed-for-floating swap at a future time (**swaption**) [Hull §7.13, pp. 179–180]. |
| **Commodity / volatility swap** | **Commodity swap:** series of forward contracts on a commodity with different maturities and the same delivery price; **volatility swap:** one side pays preagreed volatility and the other pays realized historical volatility over each period, both multiplied by the same notional principal [Hull §7.13, p. 180]. |

### 5. Terms, acronyms, symbols and units defined
- **Tenor** — the payment frequency of a swap (e.g., 1 month, 3 months, 6 months, or 12 months) [Hull §7.13, p. 178; Glossary, p. 837].
- **CP (commercial paper) rate** — a short-term corporate borrowing rate occasionally used instead of LIBOR as a swap's floating reference rate — % per annum [Hull §7.13, p. 178].
- **Basis swap** — a swap where cash flows calculated using one floating reference rate are exchanged for cash flows calculated using another floating reference rate [Hull §7.13, p. 179; Glossary, p. 819].
- **Amortizing swap** — a swap whose notional principal reduces over time in a predetermined way [Hull §7.13, p. 179; Glossary, p. 818].
- **Step-up swap** — a swap whose notional principal increases over time in a predetermined way [Hull §7.13, p. 179; Glossary, p. 836].
- **Deferred swap / forward swap** — a swap where the parties do not begin exchanging interest payments until a specified future date [Hull §7.13, p. 179; Glossary, p. 824].
- **Constant maturity swap (CMS swap)** — a swap to exchange a LIBOR rate (or fixed rate) for a swap rate of a specified maturity [Hull §7.13, p. 179; Glossary, p. 822].
- **Constant maturity Treasury swap (CMT swap)** — a swap to exchange a LIBOR rate (or fixed rate) for a Treasury bond yield of a specified maturity [Hull §7.13, p. 179; Glossary, p. 822].
- **Compounding swap** — a swap where interest on one or both sides is compounded forward to the end of the swap's life with only one payment date at maturity [Hull §7.13, p. 179; Glossary, p. 822].
- **LIBOR-in-arrears swap** — a swap where the LIBOR rate observed on a payment date is used to calculate the payment on that same date [Hull §7.13, p. 179; Glossary, p. 831].
- **Accrual swap** — a swap where interest on one side accrues only when the floating reference rate lies within a specified range [Hull §7.13, p. 179; Glossary, p. 818].
- **Diff swap (differential swap / quanto)** — an interest rate swap where a floating rate observed in one currency is applied to a principal amount in another currency [Hull §7.13, p. 179; Glossary, pp. 824, 834].
- **Equity swap** — a swap to exchange the total return (dividends and capital gains) on an equity index for a fixed or floating interest rate [Hull §7.13, p. 179; Glossary, p. 826].
- **Extendable swap** — a swap in which one party has the option to extend its life beyond the specified period [Hull §7.13, p. 179; Glossary, p. 826].
- **Puttable swap** — a swap in which one party has the option to terminate the swap early [Hull §7.13, p. 179; Glossary, p. 834].
- **Swaption** — an option giving the holder the right at a future time to enter into an interest rate swap where a predetermined fixed rate is exchanged for floating [Hull §7.13, p. 180; Glossary, p. 837].
- **Commodity swap** — a swap that is essentially a series of forward contracts on a commodity with different maturity dates and the same delivery prices [Hull §7.13, p. 180; Glossary, p. 822].
- **Volatility swap** — a swap over a series of periods where one side pays a preagreed volatility and the other pays realized historical volatility, both multiplied by the same notional principal [Hull §7.13, p. 180].

*(No formal algebraic symbols are defined in Section 7.13 [Hull §7.13, pp. 178–180] [143–148].)*

### 6. Common misconception and correction
**Misconception:** In every interest rate swap, the notional principal must stay constant, both sides must pay on the same schedule, and the floating payment is always determined at the previous reset date [Hull §7.13, pp. 178–179] [143–145].  
**Correction:** Swap terms are highly flexible: the principal can amortize, step up, or differ between the fixed and floating legs; the fixed and floating tenors need not match (even standard US swaps pair quarterly LIBOR with semiannual fixed payments); and **LIBOR-in-arrears swaps** set the floating rate on the payment date itself rather than one period earlier [Hull §7.13, pp. 178–179] [143–145].

### 7. Connections
- **Backward:** Builds on **§7.1** (plain vanilla LIBOR-for-fixed mechanics and footnote 3 on US swap payment frequencies) and **§7.12** (credit default swaps as a major swap category) [Hull §7.13, pp. 178–179].
- **Forward:** Each swap type introduced here is valued in detail in later chapters: **Chapter 25** (CDSs and total return swaps) [Hull §7.13, p. 178], **Chapter 26 (§26.16)** (volatility and variance swaps) [Hull §7.13, p. 180], **Chapter 29 (§29.3)** (European swaptions) [Hull §7.13, p. 180], **Chapter 30** (diff swaps/quantos, convexity, and timing adjustments) [Hull §7.13, p. 179], and **Chapter 33 (§33.1–33.7)** (full valuation of basis, amortizing, step-up, compounding, LIBOR-in-arrears, CMS/CMT, diff, equity, accrual, cancelable, commodity, and P&G 5/30 swaps) [Hull §7.13, pp. 179–180] [146, 148, 347–385].

### 8. Retrieval check
1. **Question:** How does a *LIBOR-in-arrears swap* differ from a standard plain vanilla interest rate swap?  
   **Answer:** In a LIBOR-in-arrears swap, the LIBOR rate observed *on* a payment date is used to calculate the payment on *that same* date, whereas in a standard swap the LIBOR rate observed on one payment date determines the payment on the *next* payment date [Hull §7.13, p. 179].
2. **Question:** What is the difference between a *constant maturity swap (CMS)* and a *diff swap*?  
   **Answer:** A **CMS** exchanges a LIBOR rate for a swap rate (such as the 10-year swap rate), whereas a **diff swap** (or quanto) applies an interest rate observed in one currency to a principal amount denominated in another currency [Hull §7.13, p. 179] [145–146].

### 9. Sources and verification notes
- **Pages used:** Hull §7.13, pp. 178–180 [143–148].
- **Printed numbers copied:** `6 months`, `1 month`, `3 months`, `12 months`, `3-month CP rate plus 10 basis points`, `3-month LIBOR`, `6-month LIBOR`, `10-year swap rate`, `5 years`, `10-year Treasury rate`, `3-month LIBOR` (US and Britain), `10 million British pounds`, `S&P 500`, `5/30 swap`, `30-day commercial paper rate`, `30-year Treasury bond price`, `5-year Treasury bond` [Hull §7.13, pp. 178–180] [143–148].

## Fact register

### Equations
| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| `(7.1)` | `B_{\text{fix}} = B_{\text{fl}}` | `B_{\text{fix}}`: value of fixed-rate bond underlying the swap (currency units); `B_{\text{fl}}`: value of floating-rate bond underlying the swap (currency units) | 158 |

*(Note: Chapter 7 has no appendices [353, 355–357].)*

### Worked examples

#### Example 7.1 (p. 164)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| 6-month LIBOR/swap zero rate (continuous compounding) | `NOT IN SOURCE` | `4%` | % per annum |
| 12-month LIBOR/swap zero rate (continuous compounding) | `NOT IN SOURCE` | `4.5%` | % per annum |
| 18-month LIBOR/swap zero rate (continuous compounding) | `NOT IN SOURCE` | `4.8%` | % per annum |
| 2-year swap rate (semiannual payments) | `NOT IN SOURCE` | `5%` | % per annum |
| Bond principal (par value) | `NOT IN SOURCE` | `$100` | USD |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| 2-year continuously compounded LIBOR/swap zero rate | `R` | `4.953%` | % per annum | 3 decimal places |

#### Example 7.2 (pp. 165–166)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Fixed rate paid (semiannual compounding) | `NOT IN SOURCE` | `3%` | % per annum |
| Floating rate received | `NOT IN SOURCE` | `6-month LIBOR` | — |
| Notional principal | `L` | `$100 million` | USD millions |
| Remaining life of swap | `NOT IN SOURCE` | `1.25` | years |
| Time to next payment | `t^*` | `0.25` (`3 months`) | years (`months`) |
| 3-month LIBOR zero rate (continuous compounding) | `NOT IN SOURCE` | `2.8%` | % per annum |
| 9-month LIBOR zero rate (continuous compounding) | `NOT IN SOURCE` | `3.2%` | % per annum |
| 15-month LIBOR zero rate (continuous compounding) | `NOT IN SOURCE` | `3.4%` | % per annum |
| 6-month LIBOR at last payment date (semiannual compounding) | `NOT IN SOURCE` | `2.9%` | % per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Next floating payment at `t^*` | `k^*` | `$1.4500 million` | USD millions | 4 decimal places |
| Floating-rate bond cash flow at 3 months | `L + k^*` | `$101.4500 million` | USD millions | 4 decimal places |
| Value of fixed-rate bond | `B_{\text{fix}}` | `100.2306` | USD millions | 4 decimal places |
| Value of floating-rate bond | `B_{\text{fl}}` | `100.7423` | USD millions | 4 decimal places |
| Value of swap (receive floating, pay fixed) | `V_{\text{swap}}` | `0.5117` (`+0.5117 million dollars`) | USD millions | 4 decimal places |
| Value of opposite swap (`CHECK:` printed as "paying fixed and receiving floating", which is already the institution's position in Example 7.2) | `NOT IN SOURCE` | `-$0.5117 million` | USD millions | 4 decimal places |

#### Example 7.3 (pp. 166–167)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Fixed rate paid (semiannual compounding) | `NOT IN SOURCE` | `3%` | % per annum |
| Floating rate received | `NOT IN SOURCE` | `6-month LIBOR` | — |
| Notional principal | `NOT IN SOURCE` | `$100 million` | USD millions |
| Remaining life of swap | `NOT IN SOURCE` | `1.25` | years |
| 3-month LIBOR rate (continuous compounding) | `NOT IN SOURCE` | `2.8%` | % per annum |
| 9-month LIBOR rate (continuous compounding) | `NOT IN SOURCE` | `3.2%` | % per annum |
| 15-month LIBOR rate (continuous compounding) | `NOT IN SOURCE` | `3.4%` | % per annum |
| 6-month LIBOR at last payment date (semiannual compounding) | `NOT IN SOURCE` | `2.9%` | % per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed## Fact register

### Equations
| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| `(7.1)` | `B_{\text{fix}} = B_{\text{fl}}` | `B_{\text{fix}}`: Value of fixed-rate bond underlying the swap (currency units); `B_{\text{fl}}`: Value of floating-rate bond underlying the swap (currency units) | 158 |

*(Note: Chapter 7 has no appendices [353, 355–357].)*

### Worked examples

#### Example 7.1 (p. 164)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| 6-month LIBOR/swap zero rate (continuous compounding) | `NOT IN SOURCE` | `4%` | % per annum |
| 12-month LIBOR/swap zero rate (continuous compounding) | `NOT IN SOURCE` | `4.5%` | % per annum |
| 18-month LIBOR/swap zero rate (continuous compounding) | `NOT IN SOURCE` | `4.8%` | % per annum |
| 2-year swap rate (semiannual payments) | `NOT IN SOURCE` | `5%` | % per annum |
| Bond principal | `NOT IN SOURCE` | `$100` | USD |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| 2-year zero rate | `R` | `4.953%` | % per annum | 3 decimal places |

#### Example 7.2 (pp. 165–166)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Fixed rate paid (semiannual compounding) | `NOT IN SOURCE` | `3%` | % per annum |
| Floating rate received | `NOT IN SOURCE` | `6-month LIBOR` | — |
| Notional principal | `L` | `$100 million` | USD millions |
| Remaining life | `NOT IN SOURCE` | `1.25` | years |
| Time to next payment | `t^*` | `0.25` (`3 months`) | years (`months`) |
| 3-, 9-, 15-month LIBOR rates (continuous compounding) | `NOT IN SOURCE` | `2.8%`, `3.2%`, `3.4%` | % per annum |
| 6-month LIBOR at last payment date (semiannual compounding) | `NOT IN SOURCE` | `2.9%` | % per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Next floating payment at `t^*` | `k^*` | `$1.4500 million` | USD millions | 4 decimal places |
| Floating-rate bond cash flow in 3 months | `L + k^*` | `$101.4500 million` | USD millions | 4 decimal places |
| Value of fixed-rate bond | `B_{\text{fix}}` | `100.2306` | USD millions | 4 decimal places |
| Value of floating-rate bond | `B_{\text{fl}}` | `100.7423` | USD millions | 4 decimal places |
| Value of swap (receive floating, pay fixed) | `V_{\text{swap}}` | `0.5117` (`+0.5117 million dollars`) | USD millions | 4 decimal places |
| Value of opposite position (`CHECK:` printed as "paying fixed and receiving floating", which is already the institution's position in Example 7.2) | `NOT IN SOURCE` | `-$0.5117 million` | USD millions | 4 decimal places |

#### Example 7.3 (pp. 166–167)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Fixed rate paid (semiannual compounding) | `NOT IN SOURCE` | `3%` | % per annum |
| Floating rate received | `NOT IN SOURCE` | `6-month LIBOR` | — |
| Notional principal | `NOT IN SOURCE` | `$100 million` | USD millions |
| Remaining life | `NOT IN SOURCE` | `1.25` | years |
| 3-, 9-, 15-month LIBOR rates (continuous compounding) | `NOT IN SOURCE` | `2.8%`, `3.2%`, `3.4%` | % per annum |
| 6-month LIBOR at last payment date (semiannual compounding) | `NOT IN SOURCE` | `2.9%` | % per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Fixed outflow in 3 months | `NOT IN SOURCE` | `$1.5 million` | USD millions | 1 decimal place |
| Floating inflow in 3 months | `NOT IN SOURCE` | `$1.45 million` | USD millions | 2 decimal places |
| Forward rate (3 to 9 months, continuous compounding) | `NOT IN SOURCE` | `0.034` (`3.4%`) | decimal (`%`) per annum | 3 decimal places (`1` in `%`) |
| Forward rate (3 to 9 months, semiannual compounding) | `NOT IN SOURCE` | `3.429%` | % per annum | 3 decimal places |
| Floating inflow in 9 months | `NOT IN SOURCE` | `$## Fact register

### Equations
| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| `(7.1)` | `B_{\text{fix}} = B_{\text{fl}}` | `B_{\text{fix}}`: value of fixed-rate bond underlying the swap (currency units); `B_{\text{fl}}`: value of floating-rate bond underlying the swap (currency units) | 158 |

*(Note: Chapter 7 has no appendices [353, 355–357].)*

### Worked examples

#### Example 7.1 (p. 164)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| 6-, 12-, and 18-month LIBOR/swap zero rates (continuous compounding) | `NOT IN SOURCE` | `4%`, `4.5%`, `4.8%` | % per annum |
| 2-year swap rate (semiannual payments) | `NOT IN SOURCE` | `5%` | % per annum |
| Par bond principal | `NOT IN SOURCE` | `$100` | USD |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| 2-year zero rate | `R` | `4.953%` | % per annum | 3 decimal places |

#### Example 7.2 (pp. 165–166)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Fixed rate paid (semiannual compounding) vs. floating rate received | `NOT IN SOURCE` | `3%` vs. `6-month LIBOR` | % per annum |
| Notional principal | `L` | `$100 million` | USD millions |
| Remaining life of swap | `NOT IN SOURCE` | `1.25` | years |
| Time to next payment | `t^*` | `0.25` (`3 months`) | years (`months`) |
| 3-, 9-, and 15-month LIBOR rates (continuous compounding) | `NOT IN SOURCE` | `2.8%`, `3.2%`, `3.4%` | % per annum |
| 6-month LIBOR at last payment date (semiannual compounding) | `NOT IN SOURCE` | `2.9%` | % per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Next floating payment at `t^*` | `k^*` | `$1.4500 million` | USD millions | 4 decimal places |
| Floating-rate bond cash flow in 3 months | `L + k^*` | `$101.4500 million` | USD millions | 4 decimal places |
| Value of fixed-rate bond | `B_{\text{fix}}` | `100.2306` | USD millions | 4 decimal places |
| Value of floating-rate bond | `B_{\text{fl}}` | `100.7423` | USD millions | 4 decimal places |
| Value of swap (receive floating, pay fixed) | `V_{\text{swap}}` | `0.5117` (`+0.5117 million dollars`) | USD millions | 4 decimal places |
| Value of opposite position (`CHECK:` printed as "paying fixed and receiving floating", which is already the institution's position in Example 7.2) | `NOT IN SOURCE` | `-$0.5117 million` | USD millions | 4 decimal places |

#### Example 7.3 (pp. 166–167)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Swap terms (fixed paid, floating received, notional, remaining life) | `NOT IN SOURCE` | `3%` (semiannual), `6-month LIBOR`, `$100 million`, `1.25` | % p.a., USD millions, years |
| 3-, 9-, and 15-month LIBOR rates (continuous compounding) | `NOT IN SOURCE` | `2.8%`, `3.2%`, `3.4%` | % per annum |
| 6-month LIBOR at last payment date (semiannual compounding) | `NOT IN SOURCE` | `2.9%` | % per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Fixed outflow and floating inflow at 3 months | `NOT IN SOURCE` | `$1.5 million` outflow; `$1.45 million` inflow | USD millions | 1 and 2 decimal places |
| Forward rate (3 to 9 months): continuous / semiannual | `NOT IN SOURCE` | `0.034` (`3.4%`) / `3.429%` | decimal (`%`) p.a. | 3 (`1` in `%`) / 3 decimal places |
| Floating inflow at 9 months | `NOT IN SOURCE` | `$1.7145 million` | USD millions | 4 decimal places |
| PV of exchanges at 3, 9, and 15 months | `NOT IN SOURCE` | `-$0.0497 million`, `+$0.2094`, `+$0.3519 million` | USD millions | 4 decimal places |
| Total swap value | `NOT IN SOURCE` | `+$0.5117 million` | USD millions | 4 decimal places |

#### Example 7.4 (pp. 173–174)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Japanese and US flat rates (continuous compounding) | `NOT IN SOURCE` | `4%` per annum (Japan); `9%` per annum (US) | % per annum |
| Swap rates (receive yen, pay dollars, annual) | `NOT IN SOURCE` | `5%` per annum (yen); `8%` per annum (USD) | % per annum |
| Principals and remaining life | `NOT IN SOURCE` | `$10 million`, `1,200 million yen`, `3 years` | USD, JPY millions, years |
| Current exchange rate | `NOT IN SOURCE` | `110 yen = $1` | JPY per USD |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Value of dollar bond | `B_D` | `9.6439 million dollars` | USD millions | 4 decimal places |
| Value of yen bond | `B_F` | `1230.55 million yen` (`1,230.55`) | JPY millions | 2 decimal places |
| Value of swap in dollars (`CHECK:` `1,230.55/110 - 9.6439 = 1.5429` using printed rounded totals vs. `1.5430` printed) | `NOT IN SOURCE` | `1.5430 million` | USD millions | 4 decimal places |

#### Example 7.5 (pp. 174–175)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| US and Japanese flat rates (continuous compounding) | `r`, `r_f` | `9%` (US); `4%` (Japan) | % per annum |
| Swap rates and principals (receive yen, pay dollars, annual) | `NOT IN SOURCE` | `5%` on `1,200 million yen`; `8%` on `$10 million` | % p.a., JPY/USD millions |
| Remaining life and current spot rate | `NOT IN SOURCE` | `3 years`; `110 yen = $1` (`0.009091` dollar per yen) | years, JPY/USD & USD/JPY |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Annual dollar outflow and yen inflow | `NOT IN SOURCE` | `$0.8 million`; `60 million yen` | USD / JPY millions | 1 / 0 decimal places |
| 1-year forward exchange rate | `NOT IN SOURCE` | `0.009557` | USD per yen | 6 decimal places |
| Year 1 USD value of yen flow, net flow, and PV | `NOT IN SOURCE` | `0.5734`, `-0.2266`, `-0.2071` | USD millions | 4 decimal places |
| Total value of forward contracts (swap value) | `NOT IN SOURCE` | `$1.5430 million` | USD millions | 4 decimal places |

### Tables

#### Table 7.1 (p. 154)
Cash flows (millions of dollars) to Microsoft in a `$100 million` 3-year interest rate swap when a fixed rate of `5%` is paid and LIBOR is received:

| Date | Six-month LIBOR rate (%) | Floating cash flow received | Fixed cash flow paid | Net cash flow |
| :--- | :---: | :---: | :---: | :---: |
| Mar. 5, 2014 | 4.20 | | | |
| Sept. 5, 2014 | 4.80 | +2.10 | −2.50 | −0.40 |
| Mar. 5, 2015 | 5.30 | +2.40 | −2.50 | −0.10 |
| Sept. 5, 2015 | 5.50 | +2.65 | −2.50 | +0.15 |
| Mar. 5, 2016 | 5.60 | +2.75 | −2.50 | +0.25 |
| Sept. 5, 2016 | 5.90 | +2.80 | −2.50 | +0.30 |
| Mar. 5, 2017 | | +2.95 | −2.50 | +0.45 |

#### Table 7.2 (p. 155)
Cash flows (millions of dollars) from Table 7.1 when there is a final exchange of principal:

| Date | Six-month LIBOR rate (%) | Floating cash flow received | Fixed cash flow paid | Net cash flow |
| :--- | :---: | :---: | :---: | :---: |
| Mar. 5, 2014 | 4.20 | | | |
| Sept. 5, 2014 | 4.80 | +2.10 | −2.50 | −0.40 |
| Mar. 5, 2015 | 5.30 | +2.40 | −2.50 | −0.10 |
| Sept. 5, 2015 | 5.50 | +2.65 | −2.50 | +0.15 |
| Mar. 5, 2016 | 5.60 | +2.75 | −2.50 | +0.25 |
| Sept. 5, 2016 | 5.90 | +2.80 | −2.50 | +0.30 |
| Mar. 5, 2017 | | +102.95 | −102.50 | +0.45 |

#### Table 7.3 (p. 158)
Bid and offer fixed rates in the swap market and swap rates (percent per annum):

| Maturity (years) | Bid | Offer | Swap rate |
| :---: | :---: | :---: | :---: |
| 2 | 6.03 | 6.06 | 6.045 |
| 3 | 6.21 | 6.24 | 6.225 |
| 4 | 6.35 | 6.39 | 6.370 |
| 5 | 6.47 | 6.51 | 6.490 |
| 7 | 6.65 | 6.68 | 6.665 |
| 10 | 6.83 | 6.87 | 6.850 |

#### Table 7.4 (p. 160)
Borrowing rates that provide a basis for the comparative-advantage argument:

| | Fixed | Floating |
| :--- | :---: | :---: |
| AAACorp | 4.0% | 6-month LIBOR − 0.1% |
| BBBCorp | 5.2% | 6-month LIBOR + 0.6% |

#### Table 7.5 (p. 166)
Valuing a swap in terms of bonds (`$ millions`):

| Time | B_fix cash flow | B_fl cash flow | Discount factor | Present value B_fix cash flow | Present value B_fl cash flow |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 0.25 | 1.5 | 101.4500 | 0.9930 | 1.4895 | 100.7423 |
| 0.75 | 1.5 | | 0.9763 | 1.4644 | |
| 1.25 | 101.5 | | 0.9584 | 97.2766 | |
| **Total:** | | | | **100.2306** | **100.7423** |

#### Table 7.6 (p. 167)
Valuing swap in terms of FRAs (`$ millions`):

| Time | Fixed cash flow | Floating cash flow | Net cash flow | Discount factor | Present value of net cash flow |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 0.25 | −1.5000 | +1.4500 | −0.0050 | 0.9930 | −0.0497 |
| 0.75 | −1.5000 | +1.7145 | +0.2145 | 0.9763 | +0.2094 |
| 1.25 | −1.5000 | +1.8672 | +0.3672 | 0.9584 | +0.3519 |
| **Total:** | | | | | **+0.5117** |

*(Note: `CHECK:` In Row 1 of Table 7.6, the printed net cash flow is `−0.0050`, whereas `−1.5000 + 1.4500 = −0.0500`, and `−0.0500 × 0.9930 = −0.04965`, which rounds to the printed `−0.0497`.)*

#### Table 7.7 (p. 169)
Cash flows to IBM in currency swap:

| Date | Dollar cash flow (millions) | Sterling cash flow (millions) |
| :--- | :---: | :---: |
| February 1, 2014 | −15.00 | +10.00 |
| February 1, 2015 | +0.90 | −0.50 |
| February 1, 2016 | +0.90 | −0.50 |
| February 1, 2017 | +0.90 | −0.50 |
| February 1, 2018 | +0.90 | −0.50 |
| February 1, 2019 | +15.90 | −10.50 |

#### Table 7.8 (p. 171)
Borrowing rates providing basis for currency swap (quoted rates adjusted to reflect differential impact of taxes):

| | USD | AUD |
| :--- | :---: | :---: |
| General Electric | 5.0% | 7.6% |
| Qantas Airways | 7.0% | 8.0% |

#### Table 7.9 (p. 174)
Valuation of currency swap in terms of bonds (all amounts in millions):

| Time | Cash flows on dollar bond ($) | Present value ($) | Cash flows on yen bond (yen) | Present value (yen) |
| :---: | :---: | :---: | :---: | :---: |
| 1 | 0.8 | 0.7311 | 60 | 57.65 |
| 2 | 0.8 | 0.6682 | 60 | 55.39 |
| 3 | 0.8 | 0.6107 | 60 | 53.22 |
| 3 | 10.0 | 7.6338 | 1,200 | 1,064.30 |
| **Total:** | | **9.6439** | | **1,230.55** |

*(Note: `CHECK:` Printed dollar PVs `0.7311 + 0.6682 + 0.6107 + 7.6338 = 9.6438` vs. `9.6439` printed total; printed yen PVs `57.65 + 55.39 + 53.22 + 1,064.30 = 1,230.56` vs. `1,230.55` printed total.)*

#### Table 7.10 (p. 175)
Valuation of currency swap as a portfolio of forward contracts (all amounts in millions):

| Time | Dollar cash flow | Yen cash flow | Forward exchange rate | Dollar value of yen cash flow ($) | Net cash flow ($) | Present value |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | −0.8 | 60 | 0.009557 | 0.5734 | −0.2266 | −0.2071 |
| 2 | −0.8 | 60 | 0.010047 | 0.6028 | −0.1972 | −0.1647 |
| 3 | −0.8 | 60 | 0.010562 | 0.6337 | −0.1663 | −0.1269 |
| 3 | −10.0 | 1200 | 0.010562 | 12.6746 | +2.6746 | 2.0417 |
| **Total:** | | | | | | **1.5430** |

### Other numeric facts
| Fact | Value as printed | Book page |
| :--- | :--- | :--- |
| IBM–World Bank currency swap year | `1981` | 152 |
| Gold forward-as-swap illustration | `March 1, 2016`; `100 ounces`; `$1,500 per ounce`; `1 year`; `$150,000`; `March 1, 2017` | 152 |
| Credit crisis date referenced for discounting shift | `2008` | 152 |
| Microsoft–Intel swap initiation, maturity, notional, fixed rate, frequency | `3-year`; `March 5, 2014`; `5%`; `$100 million`; `6-month LIBOR`; `6 months`; `six exchanges` | 153–154 |
| Microsoft–Intel first two exchanges | `September 5, 2014`: `$2.5 million` fixed, `4.2%` LIBOR, `$2.1 million` floating, `$0.4 million` net; `March 5, 2015`: `4.8%` LIBOR, `$2.4 million` floating, `$0.1 million` net [429–431] | 153–154 |
| Basis point definition | `one-hundredth of 1%` (`0.01%`) | 155 |
| Liability transformation (Microsoft & Intel, Fig. 7.2) | Microsoft: `LIBOR plus 10 basis points` (`0.1%`) → `5.1%`; Intel: `3-year $100 million`, `5.2%` → `LIBOR plus 0.2%` (`20 basis points`) [435–437] | 155–156 |
| Asset transformation (Microsoft & Intel, Fig. 7.3) | Microsoft: `4.7%` → `LIBOR minus 30 basis points`; Intel: `LIBOR minus 20 basis points` → `4.8%` [438–440] | 156 |
| Financial intermediary spread & outcomes (Figs. 7.4–7.5) | `3 or 4 basis points` (`0.03% or 0.04%`); `$30,000 per year` for `3-year`; `4.985%` & `5.015%`; Microsoft borrows `5.115%` / earns `LIBOR minus 31.5 basis points`; Intel borrows `LIBOR plus 21.5 basis points` / earns `4.785%` [441–443] | 157 |
| Standard US swap payment frequencies (fn. 3) | Fixed every `6 months`; floating LIBOR every `3 months` | 158 |
| Day count adjustment on Table 7.1 first floating payment | `actual/360`; `184 days` (`March 5, 2014` to `September 5, 2014`); `4.2%`; `$2.10 million` vs. `$2.1467 million`; `LRn/360`; `actual/365` or `30/360`; `365/360` or `360/365` | 158–159 |
| Business Snapshot 7.1 confirmation terms & Saturday rule | `27-February-2014` trade; `5-March-2014` effective; `5-March-2017` termination; `USD 100 million`; `5.015% per annum`; `Actual/365` fixed; `USD 6-month LIBOR`; `Actual/360` floating; `March 5, 2016` (Saturday) → `March 7, 2016` | 159–160 |
| AAACorp–BBBCorp loan size, life, and direct swap (Fig. 7.6) | `$10 million`; `5 years`; `1.2%` fixed diff (`a = 1.2%`); `0.7%` floating diff (`b = 0.7%`); `4.35%` swap fixed rate; `0.25%` gain each; `0.5%` total gain [451–456] | 160–162 |
| AAACorp–BBBCorp swap with intermediary (Fig. 7.7) & rollover risk | AAACorp: `LIBOR minus 0.33%` (`0.23%` gain); BBBCorp: `4.97%` (`0.23%` gain); intermediary: `4 basis points` (`0.04%`); total `0.50%`; rollover at `LIBOR + 1.6%` → `5.97%` | 162–163 |
| LIBOR maturity limit & swap rate credit-risk equivalence | LIBOR up to `12 months`; `5-year` swap rate = `10` consecutive `6-month` LIBOR loans; `7-year` swap rate = `14` consecutive `6-month` LIBOR loans | 163 |
| LIBOR/swap zero curve horizons & interpolated par yields (fn. 10) | Eurodollar futures `2 years` (sometimes `5 years`); `2-year` par yield `6.045%`, `3-year` `6.225%`; interpolated `2.5-year` `6.135%`, `7.5-year` `6.696%` | 164 |
| IBM–BP currency swap parameters | `5-year`, `February 1, 2014`, `5%` sterling, `6%` dollars, `$15 million`, `£10 million`, `$0.90 million`, `£0.50 million` | 168–169 |
| GE–Qantas comparative-advantage currency swap (Figs. 7.11–7.13) | `5-year`; `20 million AUD`; `18 million USD`; `0.9000` USD/AUD; `2%` (`2.0`) USD diff; `0.4%` AUD diff; `1.6%` total gain; GE `6.9%` AUD (`0.7%` gain); Qantas `6.3%` USD (`0.7%` gain); intermediary `1.3%` USD gain (`USD 234,000`), `1.1%` AUD loss (`AUD 220,000`), `0.2%` net; Fig. 7.12: `1.1%` AUD & `5.2%` USD; Fig. 7.13: `1.1%` USD & `8%` AUD (`6.1%` shown on Fig. 7.13) [485–491] | 170–172 |
| Other currency swaps examples (§7.11) | `£7 million` sterling LIBOR; `3%` on `$10 million` for `10 years`; `4%` on `£7 million` | 175 |
| Hammersmith and Fulham (Business Snapshot 7.2) | `1987 to 1989`; about `600` swaps/related instruments; about `6 billion pounds` notional | 177 |
| Central clearing (LCH.Clearnet) | Over `$350 trillion` notional principal cleared in `2013` | 178 |
| Credit default swap (CDS) illustration | Since `year 2000`; `$100 million` notional; `5-year` deal; `120 basis points` (`$1.2 million per year`); `40 cents per dollar` recovery → `$60 million` payoff | 178 |
| Other swap types examples (§7.13) | Tenors: `1`, `3`, `6`, `12 months`; basis swap: `3-month CP rate plus 10 basis points` for `3-month LIBOR`; CMS: `6-month LIBOR` for `10-year swap rate` every `6 months` for `5 years`; CMT: `10-year Treasury rate`; diff swap: `3-month LIBOR` (US vs. Britain) on `10 million British pounds`; equity swap: `S&P 500` `6-month` return for `LIBOR`; P&G–BT `5/30` swap: `30-day` CP rate, `30-year` Treasury bond price, `5-year` Treasury bond yield [510–515] | 178–180 |

