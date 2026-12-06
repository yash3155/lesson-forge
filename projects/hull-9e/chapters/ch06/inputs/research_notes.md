## Chapter overview

**Big question:** How are major interest rate futures contracts—specifically US Treasury bond and Eurodollar futures—quoted, settled, and priced, and how can they be combined with duration to hedge interest rate risk [Hull §6, p. 132]?

**Prerequisites from earlier chapters:**
- **Chapter 2 (Mechanics of futures markets):** Standardized exchange-traded futures contract specifications (including Treasury bond and note futures delivery and thirty-seconds price quotes), daily settlement (marking to market), margin accounts, and delivery procedures [Hull §2.2, p. 26–28; §2.4, p. 29–30].
- **Chapter 3 (Hedging strategies using futures):** Short and long hedges, basis risk, and hedge ratios [Hull §3.1, p. 49–50; §3.3, p. 54–55; §3.4, p. 58].
- **Chapter 4 (Interest rates):** Treasury and LIBOR rates, compounding frequencies (including continuous compounding), zero rates and bootstrapping, forward rates, forward rate agreements (FRAs), and duration as a measure of bond price sensitivity to parallel yield curve shifts [Hull §4, p. 77; §4.1, p. 77–78; §4.6–4.8, p. 86–94].
- **Chapter 5 (Determination of forward and futures prices):** No-arbitrage forward and futures pricing for an investment asset providing known cash income, and why daily settlement causes futures prices to differ from forward prices when interest rates vary unpredictably [Hull §5.5, p. 110; §5.8, p. 114–115].

**Key ideas in teaching order:**
- **Day count conventions:** How interest accrues between two dates under actual/actual (in period) for US Treasury bonds, 30/360 for US corporate and municipal bonds, and actual/360 for US money market instruments [Hull §6.1, p. 132–133].
- **Quotation conventions for US Treasury bills and bonds:** Discount-rate quoting versus cash price for Treasury bills, and clean (quoted) prices in dollars and thirty-seconds of a dollar versus dirty (cash) prices including accrued interest for Treasury bonds [Hull §6.1, p. 134–135].
- **Treasury bond futures mechanics and pricing:** Deliverable bonds, conversion factors (based on a 6% semiannually compounded yield), the short party's cheapest-to-deliver (CTD) bond option and wild card play, and theoretical futures pricing from the CTD bond [Hull §6.2, p. 135–139].
- **Eurodollar futures mechanics:** Three-month LIBOR-linked futures contracts on a \$1 million principal where a 1-basis-point move in the quote corresponds to \$25 per contract, used to lock in future 3-month interest rates [Hull §6.3, p. 140–142].
- **Convexity adjustment and extending the LIBOR zero curve:** Why long-dated Eurodollar futures rates exceed forward (FRA) rates due to daily settlement and settlement-timing differences, requiring a convexity adjustment before bootstrapping to extend the LIBOR zero curve beyond 1 year [Hull §6.3, p. 142–144].
- **Duration-based hedging with interest rate futures:** Using the duration-based (price sensitivity) hedge ratio to protect an interest-rate-dependent portfolio against small parallel shifts in the yield curve, keeping in mind that interest rates and futures prices move in opposite directions [Hull §6.4, p. 145–146].
- **Hedging portfolios of assets and liabilities (duration matching):** Matching the average duration of assets and liabilities to immunize against small parallel shifts, and recognizing its limitation against nonparallel shifts (motivating bucketed GAP management) [Hull §6.5, p. 147].

**What later chapters build on this chapter:**
- **Chapter 7 (Swaps):** Uses Section 6.1 day count conventions to calculate fixed and floating swap payments, and uses Eurodollar futures (with Section 6.3 convexity adjustments) to extend the LIBOR/swap zero curve out to 2–5 years [Hull §7.2, p. 158; §7.6, p. 166].
- **Chapter 18 (Futures options):** Covers options on Treasury bond futures and Eurodollar futures, building directly on their contract sizes and \$25-per-basis-point quotation mechanics [Hull §18.1, p. 385].
- **Chapter 25 (Credit derivatives):** Applies Section 6.1 day count conventions (such as actual/360) to quarterly credit default swap (CDS) payments and spreads [Hull §25.1, p. 572; §25.4, p. 580].
- **Chapter 29 (Interest rate derivatives: The standard market models):** Incorporates Section 6.1 day count accrual fractions into cap, floor, and swaption pricing, and extends Business Snapshot 6.3's yield-curve bucketing to interest rate delta hedging [Hull §29.2, p. 683; §29.3, p. 687; §29.5, p. 689].
- **Chapter 30 (Convexity, timing, and quanto adjustments):** Formalizes the timing and convexity adjustments introduced in Section 6.3 for Eurodollar futures versus FRAs [Hull §6.3, p. 143; §30.2, p. 697].
- **Chapter 31 (Interest rate derivatives: Models of the short rate):** Develops the Ho–Lee short-rate model underlying Section 6.3's Eurodollar convexity adjustment formula [Hull §6.3, p. 143].

READY.

## 6.1 Day count and quotation conventions
### 1. Likely beginner question or confusion
Why do two bonds with the exact same coupon rate and quoted price pay different amounts of interest over the exact same calendar dates—and why is the price you actually pay for a Treasury bond or bill different from the price quoted on the screen [Hull §6.1, p. 132–135]?

### 2. Plain-language explanation
Before trading or pricing interest rate futures, we need to know how interest accrues day by day and how bond and bill prices are quoted [Hull §6.1, p. 132].

A **day count convention** is the rule that determines how much interest builds up (accrues) between two dates [Hull §6.1, p. 132]. It is written as \\(X/Y\\), where \\(X\\) tells you how to count the days between the two dates, and \\(Y\\) tells you how to count the total days in the reference period (such as the time between two coupon payments or a full year) [Hull §6.1, p. 132]. In the United States, three conventions are standard [Hull §6.1, p. 132]:
- **Actual/actual (in period)** (used for US Treasury bonds): counts the exact calendar days elapsed and divides by the exact calendar days between coupon dates [Hull §6.1, p. 132–133].
- **30/360** (used for US corporate and municipal bonds): pretends every month has 30 days and every year has 360 days [Hull §6.1, p. 133].
- **Actual/360** (used for US money market instruments): counts the exact calendar days elapsed, but divides by a 360-day year [Hull §6.1, p. 133].

For **price quotations**, US Treasury bills and US Treasury bonds follow completely different rules [Hull §6.1, p. 134–135]:
- **US Treasury bills** (short-term, no coupons) are quoted using a **discount rate**—the annualized interest earned as a percentage of the *final face value* (based on a 360-day year), rather than as a percentage of the initial price you pay [Hull §6.1, p. 134].
- **US Treasury bonds** (long-term, semiannual coupons) are quoted in dollars and **thirty-seconds of a dollar** per \$100 of face value [Hull §6.1, p. 134]. The quoted price is called the **clean price** [Hull §6.1, p. 134]. However, if you buy a bond between coupon dates, you must compensate the seller for the coupon interest that has already built up since the last coupon payment (**accrued interest**) [Hull §6.1, p. 134]. The total cash you actually pay—quoted price plus accrued interest—is called the **dirty price** (or cash price) [Hull §6.1, p. 134].

### 3. Concrete intuitive example
Between February 28, 2015, and March 1, 2015, suppose you can choose between owning a US government (Treasury) bond and a US corporate bond that have the same coupon and the same quoted price (ignoring default risk) [Hull §6.1, p. 132–133]. Even though the calendar time is identical, you earn about three times as much interest on the corporate bond [Hull §6.1, p. 133]. Why? Under the corporate bond's **30/360** rule, moving from February 28 to March 1 counts as 3 days (days 29, 30, and 1), whereas under the Treasury bond's **actual/actual (in period)** rule, it counts as only 1 actual day [Hull §6.1, p. 133].

### 4. Step-by-step mechanics, formulas and calculations

**1. General Day Count Interest Formula** [Hull §6.1, p. 132]
```latex
\text{Interest earned} = \frac{\text{Number of days between dates}}{\text{Number of days in reference period}} \times \text{Interest earned in reference period}
```
Where:
- \\(\text{Number of days between dates}\\) — elapsed days between the start and end dates measured according to rule \\(X\\) (unit: days) [Hull §6.1, p. 132].
- \\(\text{Number of days in reference period}\\) — total days in the reference period (e.g., coupon period or year) measured according to rule \\(Y\\) (unit: days) [Hull §6.1, p. 132].
- \\(\text{Interest earned in reference period}\\) — total interest paid over the reference period (unit: dollars, \$) [Hull §6.1, p. 132].

**Worked Example — Actual/Actual vs. 30/360 (March 1 to July 3)** [Hull §6.1, p. 133]
- **Inputs:** Bond principal = \$100; coupon rate = 8% per annum paid on March 1 and September 1 (\$4 per 6-month reference period) [Hull §6.1, p. 133].
- **Actual/actual (in period) (US Treasury bond):**
  - Actual days from March 1 to September 1 = 184 days [Hull §6.1, p. 133].
  - Actual days from March 1 to July 3 = 124 days [Hull §6.1, p. 133].
  - Interest earned: \\(\frac{124}{184} \times 4 = 2.6957\\) (\$2.6957) [Hull §6.1, p. 133].
- **30/360 (US corporate or municipal bond):**
  - 30/360 days from March 1 to September 1 = 180 days [Hull §6.1, p. 133].
  - 30/360 days from March 1 to July 3 = \\((4 \times 30) + 2 = 122\\) days [Hull §6.1, p. 133].
  - Interest earned: \\(\frac{122}{180} \times 4 = 2.7111\\) (\$2.7111) [Hull §6.1, p. 133].

**2. US Treasury Bill Quotation Formula** [Hull §6.1, p. 134]
```latex
P = \frac{360}{n}(100 - Y)
```
Where:
- \\(P\\) — quoted price (discount rate) of the US Treasury bill (unit: percent per annum on a 360-day basis, or points) [Hull §6.1, p. 134].
- \\(Y\\) — cash price per \$100 of face value (unit: dollars per \$100 face value) [Hull §6.1, p. 134].
- \\(n\\) — remaining life of the Treasury bill (unit: calendar days) [Hull §6.1, p. 134].

**Worked Examples — US Treasury Bills** [Hull §6.1, p. 134]
- **Example A (91-day T-bill quoted at 8):**
  - Face value = \$100; \\(n = 91\\) days; \\(P = 8\\) [Hull §6.1, p. 134].
  - Interest earned over 91 days: \\(\$100 \times 0.08 \times 91/360 = \$2.0222\\) [Hull §6.1, p. 134].
  - True rate of interest over the 91-day period: \\(2.0222 / (100 - 2.0222) = 2.064\%\\) [Hull §6.1, p. 134].
- **Example B (90-day T-bill with cash price 99):**
  - \\(n = 90\\) days; \\(Y = 99\\) [Hull §6.1, p. 134].
  - Quoted price: \\(P = \frac{360}{90}(100 - 99) = 4\\) [Hull §6.1, p. 134].

**3. US Treasury Bond Cash Price (Dirty Price) Formula** [Hull §6.1, p. 134]
```latex
\text{Cash price} = \text{Quoted price} + \text{Accrued interest since last coupon date}
```
Where:
- \\(\text{Cash price}\\) — dirty price paid by the purchaser per \$100 face value (unit: dollars) [Hull §6.1, p. 134].
- \\(\text{Quoted price}\\) — clean price quoted in dollars and thirty-seconds per \$100 face value (unit: dollars) [Hull §6.1, p. 134].
- \\(\text{Accrued interest since last coupon date}\\) — share of the next coupon payment accrued to the bondholder up to the settlement date (unit: dollars) [Hull §6.1, p. 134].

**Worked Example — US Treasury Bond Cash Price (March 5, 2015)** [Hull §6.1, p. 134–135]
- **Inputs:** Valuation date = March 5, 2015; 11% coupon bond maturing July 10, 2038; quoted price = `95-16` (= \\(95\frac{16}{32} = \$95.50\\) per \$100 face value); semiannual coupons of \$5.50 on January 10 and July 10 [Hull §6.1, p. 134–135].
- **Step 1 (Day counts under actual/actual in period):**
  - Actual days from January 10, 2015, to March 5, 2015 = 54 days [Hull §6.1, p. 134].
  - Actual days from January 10, 2015, to July 10, 2015 = 181 days [Hull §6.1, p. 134].
- **Step 2 (Accrued interest):**
  - \\(\frac{54}{181} \times \$5.50 = \$1.64\\) [Hull §6.1, p. 135].
- **Step 3 (Cash price):**
  - Per \$100 face value: \\(\$95.50 + \$1.64 = \$97.14\\) [Hull §6.1, p. 135].
  - For a \$100,000 face-value bond: \\(\$97,140\\) [Hull §6.1, p. 135].

*(Note on quote notation: a Treasury bond quote of `90-05` or \\(90\frac{5}{32}\\) for a \$100,000 face-value bond equals \$90,156.25 [Hull §6.1, p. 134].)*

### 5. Terms, acronyms, symbols and units defined
- **Day count convention (\\(X/Y\\))** — rule specifying how elapsed days (\\(X\\)) and reference-period days (\\(Y\\)) are counted to compute accrued interest — dimensionless ratio [Hull §6.1, p. 132].
- **Actual/actual (in period)** — day count convention using actual elapsed days divided by actual days in the coupon period (used for US Treasury bonds) — dimensionless [Hull §6.1, p. 132–133].
- **30/360** — day count convention assuming 30-day months and a 360-day year (used for US corporate and municipal bonds) — dimensionless [Hull §6.1, p. 132–133].
- **Actual/360** — day count convention using actual elapsed days divided by 360 (used for US money market instruments and non-sterling LIBOR) — dimensionless [Hull §6.1, p. 132–134].
- **Actual/365** — day count convention using actual elapsed days divided by 365 (used for money market instruments in Australia, Canada, New Zealand, and sterling LIBOR) — dimensionless [Hull §6.1, p. 134].
- **Discount rate (\\(P\\))** — money-market quote equal to annualized interest as a percentage of final face value on a 360-day basis — % per annum [Hull §6.1, p. 134].
- **\\(Y\\)** — cash price of a Treasury bill per \$100 of face value — dollars (\$) [Hull §6.1, p. 134].
- **\\(n\\)** — remaining life of a Treasury bill — calendar days [Hull §6.1, p. 134].
- **Clean price** — quoted price of a bond excluding accrued interest — dollars and thirty-seconds per \$100 face value [Hull §6.1, p. 134].
- **Dirty price** — cash price actually paid for a bond, equal to clean price plus accrued interest — dollars per \$100 face value [Hull §6.1, p. 134].
- **Accrued interest** — portion of the next coupon payment earned by the seller since the last coupon date — dollars (\$) [Hull §6.1, p. 134].

### 6. Common misconception and correction
- **Misconception:** A US Treasury bill quoted at 8% earns an 8% annual return on the cash you invest, and a Treasury bond quoted at `95-16` costs \$95.50 per \$100 face value.
- **Correction:** A Treasury bill quote of 8 is a *discount rate* on the *face value* over 360 days (for a 91-day bill, the \$2.0222 interest on a \$97.9778 purchase price is a 2.064% return over 91 days, not 2.00% or \\(8\% \times 91/365\\)) [Hull §6.1, p. 134]. Likewise, `95-16` (\$95.50) is only the *clean* (quoted) price of the Treasury bond; the buyer actually pays the *dirty* (cash) price, which adds accrued interest since the last coupon date [Hull §6.1, p. 134–135].

### 7. Connections
- **Backward:** Chapter 4 introduced Treasury rates, LIBOR, and bond pricing while explicitly deferring day count conventions to Chapters 6 and 7 [Hull §4, p. 77; §4.1, p. 77–78].
- **Forward:** Section 6.2 uses clean vs. dirty prices and actual/actual accrued interest to price Treasury bond futures [Hull §6.2, p. 136, 139–140]. Section 6.3 uses actual/360 vs. actual/365 conversions for Eurodollar futures [Hull §6.3, p. 140, 143]. Chapter 7 uses day count conventions to calculate exact fixed and floating swap cash flows [Hull §7.2, p. 158]. Chapter 25 applies actual/360 to CDS spreads [Hull §25.1, p. 572; §25.4, p. 580], and Chapter 29 applies accrual fractions to caps, floors, and swaptions [Hull §29.2, p. 683; §29.3, p. 687].

### 8. Retrieval check
1. **Question:** A 90-day US Treasury bill has a cash price of \$99 per \$100 face value. What is its quoted price?
   **Answer:** \\(P = \frac{360}{90}(100 - 99) = 4\\) [Hull §6.1, p. 134].
2. **Question:** Between March 1 and July 3, an 8% coupon bond (\$100 principal, paying \$4 on March 1 and September 1) accrues \$2.6957 as a US Treasury bond versus \$2.7111 as a US corporate bond. Why are the two numbers different?
   **Answer:** The Treasury bond uses actual/actual (in period) (\\(\frac{124}{184} \times 4 = 2.6957\\)), whereas the corporate bond uses 30/360 (\\(\frac{122}{180} \times 4 = 2.7111\\)) [Hull §6.1, p. 133].

### 9. Sources and verification notes
- **Pages used:** Hull §6.1, printed pages 132–135 (PDF p. 155–158).
- **Printed numbers copied verbatim:**
  - Actual/actual example: `100`, `8%`, `4`, `184`, `124`, `2:6957` [Hull §6.1, p. 133].
  - 30/360 example: `180`, `4`, `30`, `2`, `122`, `2:7111` [Hull §6.1, p. 133].
  - T-bill examples: `91`, `8`, `100`, `360`, `2.0222`, `2.064%`, `90`, `99`, `4` [Hull §6.1, p. 134].
  - T-bond quote & cash price examples: `90-05`, `100,000`, `90,156.25`, `11%`, `95-16`, `95.50`, `54`, `181`, `5.50`, `1.64`, `97.14`, `97,140` [Hull §6.1, p. 134–135].

---

## 6.2 Treasury bond futures
### 1. Likely beginner question or confusion
If a Treasury bond futures contract lets the seller deliver *any* US government bond with 15 to 25 years left to maturity, wouldn't the seller just hand over the lowest-coupon, cheapest bond and shortchange the buyer [Hull §6.2, p. 135–137]?

### 2. Plain-language explanation
In the CME Group's **Treasury bond futures** contract, each contract is for \$100,000 face value of bonds, and the party with the **short position** (the seller) can choose to deliver any US Treasury bond with a maturity between 15 and 25 years on the first day of the delivery month [Hull §6.2, p. 135–136]. (The CME Group also trades an **ultra T-bond** contract for maturities over 25 years, plus 10-year, 5-year, and 2-year **Treasury note futures** [Hull §6.2, p. 135].)

To make different bonds with different coupons and maturities roughly comparable, the exchange assigns each eligible bond a **conversion factor** [Hull §6.2, p. 136]. You can think of the conversion factor as the bond's "exchange-rate multiplier" relative to a hypothetical standard 6% coupon bond: high-coupon bonds get a conversion factor above 1, and low-coupon bonds get a conversion factor below 1 [Hull §6.2, p. 136–137]. When the short party delivers a bond, the buyer pays the futures settlement price multiplied by that bond's conversion factor, plus accrued interest [Hull §6.2, p. 136].

Even with conversion factors, the adjustment is not perfect because actual market yields are rarely a flat 6% [Hull §6.2, p. 137–138]. As a result, one eligible bond is always slightly more profitable (or less costly) for the short party to buy in the spot market and deliver—this is the **cheapest-to-deliver (CTD) bond** [Hull §6.2, p. 137–138]. In addition, the short party holds delivery timing options—such as choosing which day of the delivery month to deliver, and the **wild card play** (issuing a delivery notice after 2:00 p.m. Chicago time at the 2:00 p.m. settlement price if spot bond prices drop later that afternoon) [Hull §6.2, p. 138–139; Summary, p. 147]. Because these options benefit the short party, they tend to push the futures price down [Hull §6.2, p. 139].

If we know which bond is cheapest to deliver and when delivery will occur, we can price the Treasury bond futures contract using the same no-arbitrage formula from Chapter 5 for an asset paying known cash income (coupons) [Hull §6.2, p. 138–139].

### 3. Concrete intuitive example
Suppose you are short a Treasury bond futures contract with a current settlement price of `93-08` (93.25) and you have decided to deliver [Hull §6.2, p. 137–138]. Three bonds are eligible in the market (Example 6.1) [Hull §6.2, p. 137–138]:
- **Bond 1** costs \$99.50 to buy (quoted) and has a conversion factor of 1.0382. You receive \\(93.25 \times 1.0382 = \$96.81\\) (quoted), so your net delivery cost is \\(\$99.50 - \$96.81215 = \$2.69\\) per \$100 face value [Hull §6.2, p. 138].
- **Bond 2** costs \$143.50 to buy and has a conversion factor of 1.5188. Your net delivery cost is \\(\$143.50 - (93.25 \times 1.5188) = \$1.87\\) [Hull §6.2, p. 138].
- **Bond 3** costs \$119.75 to buy and has a conversion factor of 1.2615. Your net delivery cost is \\(\$119.75 - (93.25 \times 1.2615) = \$2.12\\) [Hull §6.2, p. 138].

Because Bond 2 has the lowest net cost (\$1.87), **Bond 2 is the cheapest-to-deliver bond** [Hull §6.2, p. 138].

### 4. Step-by-step mechanics, formulas and calculations

**1. Price Quotes (Thirty-Seconds Notation)** [Hull §6.2, p. 135–136]
- **Table 6.1 selected CME Group quotes (May 14, 2013):**
  - Ultra T-Bond (\$100,000), June 2013: Prior settlement `158-08` [Hull §6.2, p. 135].
  - Treasury Bonds (\$100,000), June 2013: Prior settlement `144-20` (\\(= 144\frac{20}{32} = 144.625\\)) [Hull §6.2, p. 135–136].
  - 10-Year Treasury Notes (\$100,000), Sept. 2013: Prior settlement `131-025` (\\(= 131\frac{2.5}{32} = 131.078125\\), nearest half of a thirty-second) [Hull §6.2, p. 135–136].
  - 5-Year Treasury Notes (\$100,000), June 2013: Prior settlement `123-307` (\\(= 123\frac{30.75}{32} = 123.9609375\\), nearest quarter of a thirty-second); Sept. 2013 Last trade `123-122` (\\(= 123\frac{12.25}{32} = 123.3828125\\)) [Hull §6.2, p. 135–136].

**2. Cash Received on Delivery** [Hull §6.2, p. 136]
```latex
\text{Cash received} = (\text{Most recent settlement price} \times \text{Conversion factor}) + \text{Accrued interest}
```
Where:
- \\(\text{Cash received}\\) — invoice amount received by the short party per \$100 face value (unit: dollars) [Hull §6.2, p. 136].
- \\(\text{Most recent settlement price}\\) — quoted futures settlement price per \$100 face value (unit: dollars) [Hull §6.2, p. 136].
- \\(\text{Conversion factor}\\) — exchange-published multiplier for the delivered bond (unit: dimensionless) [Hull §6.2, p. 136].
- \\(\text{Accrued interest}\\) — accrued coupon interest on the delivered bond at delivery per \$100 face value (unit: dollars) [Hull §6.2, p. 136].

**Worked Example — Invoice Price** [Hull §6.2, p. 136]
- Most recent settlement price = `90-00` (90.00); conversion factor = 1.3800; accrued interest = \$3.00 per \$100 face value [Hull §6.2, p. 136].
- Cash received per \$100 face value: \\((1.3800 \times 90.00) + 3.00 = \$127.20\\) [Hull §6.2, p. 136].
- Cash received for one \$100,000 contract: \\(\$127,200\\) [Hull §6.2, p. 136].

**3. Conversion Factor Calculation Rules and Worked Examples** [Hull §6.2, p. 136–137]
- **Rule:** Value the bond on the first day of the delivery month assuming all interest rates equal 6% per annum (semiannual compounding, i.e., 3% per 6 months), after rounding the bond's maturity and times to coupon dates *down* to the nearest 3 months [Hull §6.2, p. 136–137].
- **Case 1 (Exact multiple of 6 months — 10% coupon, 20 years 2 months to maturity):**
  - Rounded maturity = 20 years (40 six-month periods); first coupon in 6 months; \$5 semiannual coupons [Hull §6.2, p. 137].
  - Bond value: \\(\sum_{i=1}^{40} \frac{5}{1.03^i} + \frac{100}{1.03^{40}} = \$146.23\\) [Hull §6.2, p. 137].
  - Conversion factor: \\(146.23 / 100 = 1.4623\\) [Hull §6.2, p. 137].
- **Case 2 (Extra 3 months — 8% coupon, 18 years 4 months to maturity):**
  - Rounded maturity = 18 years 3 months; first coupon (\$4) in 3 months [Hull §6.2, p. 137].
  - Value 3 months from today (including the \$4 coupon then): \\(4 + \sum_{i=1}^{36} \frac{4}{1.03^i} + \frac{100}{1.03^{36}} = \$125.83\\) [Hull §6.2, p. 137].
  - 3-month discount rate: \\(\sqrt{1.03} - 1 = 1.4889\%\\) [Hull §6.2, p. 137].
  - Discount back 3 months to present: \\(125.83 / 1.014889 = \$123.99\\) [Hull §6.2, p. 137].
  - Subtract accrued interest of 2.0: \\(\$123.99 - \$2.0 = \$121.99\\) [Hull §6.2, p. 137].
  - Conversion factor: \\(121.99 / 100 = 1.2199\\) [Hull §6.2, p. 137].

**4. Cheapest-to-Deliver (CTD) Bond Criterion (Example 6.1)** [Hull §6.2, p. 137–138]
```latex
\text{Cost of delivering bond} = \text{Quoted bond price} - (\text{Most recent settlement price} \times \text{Conversion factor})
```
Where:
- \\(\text{Quoted bond price}\\) — clean market price of the deliverable bond per \$100 face value (unit: dollars) [Hull §6.2, p. 137].
- \\(\text{Most recent settlement price}\\) — quoted futures settlement price (unit: dollars) [Hull §6.2, p. 137].
- \\(\text{Conversion factor}\\) — conversion factor of the deliverable bond (unit: dimensionless) [Hull §6.2, p. 137].

**Table — Example 6.1 (Settlement price = `93-08` or 93.25):** [Hull §6.2, p. 137–138]

| Bond | Quoted bond price (\$) | Conversion factor | Cost of delivering (\$) |
| :--- | :--- | :--- | :--- |
| 1 | 99.50 | 1.0382 | \\(99.50 - (93.25 \times 1.0382) = \$2.69\\) |
| 2 | 143.50 | 1.5188 | \\(143.50 - (93.25 \times 1.5188) = \$1.87\\) |
| 3 | 119.75 | 1.2615 | \\(119.75 - (93.25 \times 1.2615) = \$2.12\\) |

Result: Bond 2 is cheapest to deliver [Hull §6.2, p. 138].

**5. Determining the Futures Price — Equation (6.1) & Example 6.2** [Hull §6.2, p. 138–140]
```latex
F_0 = (S_0 - I)e^{rT}
```
Where:
- \\(F_0\\) — theoretical cash futures price if the contract were written directly on the CTD bond (unit: dollars) [Hull §6.2, p. 139–140].
- \\(S_0\\) — current cash (dirty) spot price of the CTD bond (unit: dollars) [Hull §6.2, p. 139–140].
- \\(I\\) — present value of coupons paid by the CTD bond during the life of the futures contract (unit: dollars) [Hull §6.2, p. 139].
- \\(r\\) — continuously compounded risk-free interest rate for maturity \\(T\\) (unit: per annum, decimal) [Hull §6.2, p. 139].
- \\(T\\) — time until delivery on the futures contract (unit: years) [Hull §6.2, p. 139].

**Worked Example — Example 6.2** [Hull §6.2, p. 139–140]
- **Inputs:** CTD bond = 12% coupon bond (semiannual coupons of \$6), conversion factor = 1.6000; delivery in \\(270\\) days (\\(= 0.7397\\) years); last coupon was 60 days ago, next coupon is in 122 days (\\(= 0.3342\\) years), coupon thereafter is in 305 days; flat term structure at \\(r = 10\%\\) per annum (continuously compounded); current quoted bond price = \$115 [Hull §6.2, p. 139–140].
- **Step 1 (Current cash bond price \\(S_0\\)):**
  - \\(115 + 6 \times \frac{60}{60 + 122} = 116.978\\) [Hull §6.2, p. 139].
- **Step 2 (Present value of coupon \\(I\\) received in 122 days = 0.3342 years):**
  - \\(I = 6e^{-0.1 \times 0.3342} = 5.803\\) [Hull §6.2, p. 139].
- **Step 3 (Cash futures price on the 12% bond using Eq. 6.1):**
  - \\((116.978 - 5.803)e^{0.1 \times 0.7397} = 119.711\\) [Hull §6.2, p. 139].
- **Step 4 (Quoted futures price on the 12% bond):**
  - At delivery, there are 148 days of accrued interest out of \\(148 + 35\\) days in the coupon period [Hull §6.2, p. 139–140].
  - \\(119.711 - 6 \times \frac{148}{148 + 35} = 114.859\\) [Hull §6.2, p. 140].
- **Step 5 (Divide by conversion factor to get quoted T-bond futures price):**
  - \\(\frac{114.859}{1.6000} = 71.79\\) [Hull §6.2, p. 140].

### 5. Terms, acronyms, symbols and units defined
- **Treasury bond futures** — CME Group futures contract on \$100,000 face value of US Treasury bonds with 15–25 years to maturity — quoted in dollars and thirty-seconds per \$100 face value [Hull §6.2, p. 135–136].
- **Ultra T-bond futures** — CME Group futures contract allowing delivery of any Treasury bond with maturity over 25 years — quoted in dollars and thirty-seconds per \$100 face value [Hull §6.2, p. 135–136].
- **Conversion factor** — exchange-determined multiplier equal to a bond's quoted price per \$1 of principal on the first day of the delivery month assuming a flat 6% semiannually compounded yield (with maturity rounded down to 3-month multiples) — dimensionless [Hull §6.2, p. 136–137].
- **Cheapest-to-deliver (CTD) bond** — the deliverable bond that minimizes \\(\text{Quoted bond price} - (\text{Settlement price} \times \text{Conversion factor})\\) [Hull §6.2, p. 137].
- **Wild card play** — short party's option to issue a delivery notice after the 2:00 p.m. Chicago settlement and buy the bond later that day at a lower spot price while invoicing at the 2:00 p.m. price [Hull §6.2, p. 139].
- **\\(F_0\\)** — theoretical cash futures price on the CTD bond — dollars (\$) [Hull §6.2, p. 139].
- **\\(S_0\\)** — current cash (dirty) spot price of the CTD bond — dollars (\$) [Hull §6.2, p. 139].
- **\\(I\\)** — present value of coupons paid during the futures contract's life — dollars (\$) [Hull §6.2, p. 139].
- **\\(r\\)** — continuously compounded risk-free interest rate for period \\(T\\) — per annum (decimal) [Hull §6.2, p. 139].
- **\\(T\\)** — time until futures delivery — years [Hull §6.2, p. 139].

### 6. Common misconception and correction
- **Misconception:** Conversion factors completely eliminate any advantage from choosing which bond to deliver, and you can plug the *quoted* (clean) bond price directly into \\(F_0 = (S_0 - I)e^{rT}\\) to get the Treasury bond futures price.
- **Correction:** Conversion factors are computed at a fixed 6% yield, so when actual market yields differ from 6% (or the yield curve slopes), one bond is still cheapest to deliver (yields \\(>6\%\\) favor low-coupon, long-maturity bonds; yields \\(<6\%\\) favor high-coupon, short-maturity bonds) [Hull §6.2, p. 137–138]. Furthermore, \\(F_0 = (S_0 - I)e^{rT}\\) uses *cash* (dirty) prices: you must add current accrued interest to get \\(S_0\\), subtract delivery-date accrued interest from \\(F_0\\), and finally divide by the CTD bond's conversion factor [Hull §6.2, p. 139–140].

### 7. Connections
- **Backward:** Relies on Chapter 2 for Treasury bond/note delivery mechanics and thirty-seconds quotes [Hull §2.2, p. 26; §2.4, p. 30], Section 6.1 for clean/dirty prices and actual/actual accrued interest [Hull §6.1, p. 133–135], and Section 5.5 for the forward/futures pricing formula \\(F_0 = (S_0 - I)e^{rT}\\) [Hull §5.5, p. 110; §6.2, p. 138–139].
- **Forward:** Section 6.4 uses the CTD bond's duration inside the duration-based hedge ratio for Treasury bond futures [Hull §6.4, p. 145–146]. Chapter 18 covers options on Treasury bond futures [Hull §18.1, p. 385], and Chapter 26 notes the T-bond futures CTD choice as an example of a rainbow option [Hull §26.15, p. 611].

### 8. Retrieval check
1. **Question:** A Treasury bond futures contract settles at `90-00` (90.00). The short party delivers a bond with conversion factor 1.3800 and accrued interest of \$3.00 per \$100 face value. How much cash does the short party receive for one \$100,000 contract?
   **Answer:** $(1.3800 \times 90.00) + 3.00 = \$127.20$ per \$100 face value, or \$127,200 per \$100,000 contract [Hull §6.2, p. 136].
2. **Question:** When market bond yields are above 6%, which type of deliverable bond tends to be cheapest to deliver?
   **Answer:** Low-coupon, long-maturity bonds [Hull §6.2, p. 138].

### 9. Sources and verification notes
- **Pages used:** Hull §6.2, printed pages 135–140 (PDF p. 158–163).
- **Printed numbers copied verbatim:**
  - Contract specs & quotes: `15`, `25`, `2010`, `10`, `6.5` (\\(6\frac{1}{2}\\)), `5`, `2`, `5.25`, `100,000`, `158-08`, `144-20`, `144.625`, `131-025`, `131.078125`, `123-307`, `123.9609375`, `123-122`, `123.3828125` [Hull §6.2, p. 135–136].
  - Invoice price example: `90-00`, `1.3800`, `3`, `3.00`, `127.20`, `127,200` [Hull §6.2, p. 136].
  - Conversion factor examples: `6%`, `3%`, `10%`, `20`, `2`, `40`, `5`, `1.03`, `146.23`, `1.4623`; `8%`, `18`, `4`, `3`, `36`, `4`, `125.83`, `1.4889%`, `1.014889`, `123.99`, `2.0`, `121.99`, `1.2199` [Hull §6.2, p. 136–137].
  - Example 6.1: `93-08`, `93.25`, `99.50`, `1.0382`, `2.69`, `143.50`, `1.5188`, `1.87`, `119.75`, `1.2615`, `2.12` [Hull §6.2, p. 137–138].
  - Wild card play: `2:00 p.m.`, `3:45 p.m.` [Hull §6.2, p. 139].
  - Example 6.2: `12%`, `1.6000`, `270`, `60`, `122`, `305`, `10%`, `115`, `6`, `116.978`, `0.3342`, `5.803`, `0.7397`, `119.711`, `148`, `35`, `114.859`, `71.79` [Hull §6.2, p. 139–140].

## 6.3 Eurodollar futures
### 1. Likely beginner question or confusion
Why is a "Eurodollar" contract traded in Chicago on the CME Group, why does its price equal \\(100\\) minus the interest rate instead of the interest rate itself, and why can't you just treat a 5-year or 8-year Eurodollar futures rate as a plain forward rate [Hull §6.3, p. 140–144]?

### 2. Plain-language explanation
A **Eurodollar** is simply a US dollar deposited in a US or foreign bank outside the United States [Hull §6.3, p. 140]. The **Eurodollar interest rate** is the interest rate banks earn on Eurodollar deposits lent to other banks, which is essentially the same as **LIBOR** (London Interbank Offered Rate) [Hull §6.3, p. 140].

The CME Group's **three-month Eurodollar futures contract** is the most popular interest rate futures contract in the United States [Hull §6.3, p. 140]. It lets a trader lock in—or speculate on—the 3-month interest rate on a **\$1 million** principal for a future 3-month period, with quarterly maturities (March, June, September, and December) stretching up to 10 years into the future [Hull §6.3, p. 140].

Here is how the quote works:
- On the last trading day (two days before the third Wednesday of the delivery month), the contract settles at \\(100 - R\\), where \\(R\\) is the 3-month LIBOR fixing on that day (quarterly compounding, actual/360) [Hull §6.3, p. 140].
- Because the quote is \\(100 - R\\), the futures price moves **in the opposite direction** of interest rates: when rates rise, the futures quote falls; when rates fall, the futures quote rises [Hull §6.3, p. 141].
- The contract is designed so that every **1-basis-point** (0.01) move in the quote equals a **\$25** gain or loss per contract (\\(\$1{,}000{,}000 \times 0.0001 \times 0.25 = \$25\\)) [Hull §6.3, p. 141].

For maturities up to about 1 year, the interest rate implied by a Eurodollar futures contract is close enough to a **forward rate** (like in a forward rate agreement, or FRA) [Hull §6.3, p. 142]. For longer maturities, however, the Eurodollar futures rate is **higher** than the forward rate for two reasons [Hull §6.3, p. 142–143]:
1. **Daily settlement:** Eurodollar futures are settled daily, whereas an FRA is not [Hull §6.3, p. 142–143]. Daily settlement gives cash inflows when interest rates are high and outflows when rates are low, which benefits the party receiving the realized rate; to compensate, the market sets the futures rate higher [Hull §6.3, p. 143].
2. **Settlement timing:** Eurodollar futures settle at the *start* (\\(T_1\\)) of the 3-month period, whereas an FRA settles at the *end* (\\(T_2\\)) (or at \\(T_1\\) for the present value of the \\(T_2\\) payoff) [Hull §6.3, p. 142–143].

To convert a long-dated Eurodollar futures rate into a true forward rate before extending the **LIBOR zero curve**, analysts subtract a **convexity adjustment** [Hull §6.3, p. 143–144].

### 3. Concrete intuitive example
Suppose an investor wants to lock in the interest rate they will earn on **\$100 million** for a 3-month period starting in September (two days before the third Wednesday) [Hull §6.3, p. 142]. The September Eurodollar futures quote is **96.50**, which corresponds to a futures interest rate of \\(100 - 96.5 = 3.5\%\\) per annum [Hull §6.3, p. 142].

Because each contract covers \$1 million, the investor buys (**goes long**) **100 contracts** [Hull §6.3, p. 142]. Now suppose September arrives and the actual 3-month Eurodollar rate has fallen to **2.6%** [Hull §6.3, p. 142]:
- **Interest earned on the \$100 million deposit:** \\(100{,}000{,}000 \times 0.25 \times 0.026 = \$650{,}000\\) [Hull §6.3, p. 142].
- **Gain on the 100 long Eurodollar futures:** The final settlement price rises to **97.40** (a 90-basis-point gain, from 9,650 to 9,740), paying \\(100 \times 25 \times (9{,}740 - 9{,}650) = \$225{,}000\\) [Hull §6.3, p. 142].
- **Total cash flow:** \\(\$650{,}000 + \$225{,}000 = \$875{,}000\\), which is exactly 3.5% interest for 3 months (\\(100{,}000{,}000 \times 0.25 \times 0.035 = \$875{,}000\\)) [Hull §6.3, p. 142].

*(In practice, because the futures payoff arrives in September while the deposit interest arrives 3 months later in December, the investor can adjust the hedge size slightly downward by multiplying by \\(1/(1 + 0.035 \times 0.25) = 0.9913\\), buying **99 contracts** instead of 100 [Hull §6.3, p. 142].)*

### 4. Step-by-step mechanics, formulas and calculations

**1. Contract Price Formula — Equation (6.2)** [Hull §6.3, p. 141]
```latex
\text{Contract price} = 10{,}000\bigl[100 - 0.25(100 - Q)\bigr]
```
Where:
- \\(\text{Contract price}\\) — dollar value of one 3-month Eurodollar futures contract (unit: dollars, \$) [Hull §6.3, p. 141].
- \\(Q\\) — Eurodollar futures quote, equal to \\(100 - R\\) on the last trading day (unit: index points, or \\(100 - \%\\)) [Hull §6.3, p. 140–141].

**Table 6.2 — Possible sequence of prices for June 2013 Eurodollar futures contract** [Hull §6.3, p. 141]

| Date | Settlement futures price | Change | Gain per contract (\$) |
| :--- | :--- | :--- | :--- |
| May 13, 2013 | 99.725 | | |
| May 14, 2013 | 99.720 | \\(-0.005\\) | \\(-12.50\\) |
| May 15, 2013 | 99.670 | \\(-0.050\\) | \\(-125.00\\) |
| \\(\vdots\\) | \\(\vdots\\) | \\(\vdots\\) | \\(\vdots\\) |
| June 17, 2013 | 99.615 | \\(+0.010\\) | \\(+25.00\\) |
| **Total** | | \\(-0.110\\) | \\(-275.00\\) |

- **Verification via Equation (6.2):**
  - Initial contract price (May 13): \\(10{,}000[100 - 0.25(100 - 99.725)] = \$999{,}312.5\\) [Hull §6.3, p. 141].
  - Final contract price (June 17): \\(10{,}000[100 - 0.25(100 - 99.615)] = \$999{,}037.5\\) [Hull §6.3, p. 141].
  - Difference: \\(\$999{,}312.5 - \$999{,}037.5 = \$275\\), matching the \\(-0.110 \times \$25 / 0.01 = -\$275.00\\) total in Table 6.2 [Hull §6.3, p. 141].

**2. Convexity Adjustment — Equation (6.3)** [Hull §6.3, p. 143]
```latex
\text{Forward rate} = \text{Futures rate} - \frac{1}{2}\sigma^2 T_1 T_2
```
Where:
- \\(\text{Forward rate}\\) — continuously compounded forward LIBOR rate for the period \\(T_1\\) to \\(T_2\\) (unit: per annum, decimal) [Hull §6.3, p. 143].
- \\(\text{Futures rate}\\) — continuously compounded Eurodollar futures interest rate (unit: per annum, decimal) [Hull §6.3, p. 143].
- \\(\sigma\\) — standard deviation of the change in the short-term interest rate in 1 year (unit: per annum, decimal) [Hull §6.3, p. 143].
- \\(T_1\\) — time to maturity of the Eurodollar futures contract (unit: years) [Hull §6.3, p. 143].
- \\(T_2\\) — time to the maturity of the rate underlying the futures contract, \\(T_1 + 0.25\\) (unit: years) [Hull §6.3, p. 143].

**Worked Example — Example 6.4** [Hull §6.3, p. 143–144]
- **Inputs:** \\(\sigma = 0.012\\), 8-year Eurodollar futures quote = 94, \\(T_1 = 8\\) years, \\(T_2 = 8.25\\) years [Hull §6.3, p. 143–144].
- **Step 1 (Convexity adjustment):**
  - \\(\frac{1}{2} \times 0.012^2 \times 8 \times 8.25 = 0.00475\\), or \\(0.475\%\\) (\\(47.5\\) basis points) [Hull §6.3, p. 143–144].
- **Step 2 (Convert futures rate to continuous compounding, actual/365):**
  - Quote 94 implies a futures rate of \\(6\%\\) per annum (actual/360, quarterly compounding), or \\(1.5\%\\) per 90 days [Hull §6.3, p. 144].
  - Annual rate (continuous compounding, actual/365): \\(\frac{365}{90}\ln(1.015) = 6.038\%\\) [Hull §6.3, p. 144].
- **Step 3 (Estimated forward rate):**
  - \\(6.038 - 0.475 = 5.563\%\\) per annum with continuous compounding [Hull §6.3, p. 144].

**Table — Convexity adjustment vs. futures maturity (\\(\sigma = 0.012\\))** [Hull §6.3, p. 144]

| Maturity of futures (years) | Convexity adjustments (basis points) |
| :--- | :--- |
| 2 | 3.2 |
| 4 | 12.2 |
| 6 | 27.0 |
| 8 | 47.5 |
| 10 | 73.8 |

*(The adjustment grows roughly with the square of maturity: doubling maturity from 2 to 4 years roughly quadruples the adjustment from 3.2 to 12.2 basis points [Hull §6.3, p. 144].)*

**3. Extending the LIBOR Zero Curve — Equation (6.4)** [Hull §6.3, p. 144]
```latex
R_{i+1} = \frac{F_i(T_{i+1} - T_i) + R_i T_i}{T_{i+1}}
```
Where:
- \\(R_{i+1}\\) — continuously compounded LIBOR zero rate for maturity \\(T_{i+1}\\) (unit: per annum, decimal) [Hull §6.3, p. 144].
- \\(R_i\\) — continuously compounded LIBOR zero rate for maturity \\(T_i\\) (unit: per annum, decimal) [Hull §6.3, p. 144].
- \\(F_i\\) — convexity-adjusted forward rate from the \\(i\\)th Eurodollar futures contract, assumed to apply from \\(T_i\\) to \\(T_{i+1}\\) (unit: per annum, decimal) [Hull §6.3, p. 144].
- \\(T_i, T_{i+1}\\) — maturities of the \\(i\\)th and \\((i+1)\\)th Eurodollar futures contracts (unit: years or days) [Hull §6.3, p. 144–145].

**Worked Example — Example 6.5** [Hull §6.3, p. 144–145]
- **Inputs:** 400-day LIBOR zero rate = \\(4.80\%\\) (continuous compounding); convexity-adjusted forward rates: (a) \\(5.30\%\\) for 90-day period starting in 400 days, (b) \\(5.50\%\\) for 90-day period starting in 491 days, (c) \\(5.60\%\\) for 90-day period starting in 589 days [Hull §6.3, p. 144–145].
- **Step 1 (491-day zero rate):**
  - \\(\frac{0.053 \times 91 + 0.048 \times 400}{491} = 0.04893\\), or \\(4.893\%\\) [Hull §6.3, p. 145].
- **Step 2 (589-day zero rate):**
  - \\(\frac{0.055 \times 98 + 0.04893 \times 491}{589} = 0.04994\\), or \\(4.994\%\\) [Hull §6.3, p. 145].

### 5. Terms, acronyms, symbols and units defined
- **Eurodollar** — a US dollar deposited in a US or foreign bank outside the United States — currency unit (USD) [Hull §6.3, p. 140].
- **Eurodollar interest rate** — interest rate earned on Eurodollars deposited by one bank with another bank (essentially the same as LIBOR) — % per annum [Hull §6.3, p. 140].
- **Eurodollar futures contract** — CME Group futures contract on the 3-month Eurodollar rate on \$1 million principal, settled at \\(100 - R\\) — index points [Hull §6.3, p. 140].
- **Basis point** — one hundredth of 1% (\\(0.01\%\\)), worth \$25 per Eurodollar futures contract — % per annum or \$25/contract [Hull §6.3, p. 141].
- **\\(Q\\)** — quoted Eurodollar futures price — index points [Hull §6.3, p. 141].
- **Convexity adjustment** — term \\(\frac{1}{2}\sigma^2 T_1 T_2\\) subtracted from a continuously compounded Eurodollar futures rate to obtain the forward rate — % per annum (or basis points) [Hull §6.3, p. 143].
- **\\(\sigma\\)** — standard deviation of the change in the short-term interest rate in 1 year — per annum (decimal) [Hull §6.3, p. 143].
- **\\(T_1, T_2\\)** — time to maturity of the Eurodollar futures contract and time to maturity of the underlying 3-month rate — years [Hull §6.3, p. 143].
- **\\(F_i\\)** — convexity-adjusted forward rate from the \\(i\\)th Eurodollar futures contract — per annum (decimal) [Hull §6.3, p. 144].
- **\\(R_i\\)** — continuously compounded LIBOR zero rate for maturity \\(T_i\\) — per annum (decimal) [Hull §6.3, p. 144].

### 6. Common misconception and correction
- **Misconception:** The interest rate \\(100 - Q\\) implied by any Eurodollar futures quote can be used directly as the forward LIBOR rate to bootstrap the LIBOR zero curve.
- **Correction:** For maturities beyond about 1 year, the Eurodollar futures rate is higher than the forward rate because of daily settlement and the settlement-timing difference between \\(T_1\\) and \\(T_2\\) [Hull §6.3, p. 142–143]. You must first convert the futures rate to continuous compounding (actual/365) and subtract the convexity adjustment \\(\frac{1}{2}\sigma^2 T_1 T_2\\) before bootstrapping the zero curve [Hull §6.3, p. 143–144].

### 7. Connections
- **Backward:** Relies on Section 4.1 for LIBOR and basis points [Hull §4.1, p. 77–78], Section 4.6–4.7 for forward rates and FRAs [Hull §4.6–4.7, p. 86–88], Section 5.8 for why daily settlement causes futures prices to differ from forward prices when rates vary unpredictably [Hull §5.8, p. 114–115], and Section 6.1 for actual/360 vs. actual/365 conversions [Hull §6.1, p. 133–134].
- **Forward:** Chapter 7 uses convexity-adjusted Eurodollar futures to extend the LIBOR/swap zero curve out to 2–5 years [Hull §7.6, p. 166]. Chapter 18 covers options on Eurodollar futures [Hull §18.1, p. 385]. Chapter 30 formalizes timing and convexity adjustments [Hull §30.2, p. 697], and Chapter 31 develops the Ho–Lee model underlying Equation (6.3) [Hull §6.3, p. 143].

### 8. Retrieval check
1. **Question:** A trader is long one Eurodollar futures contract and the quote rises from 99.670 to 99.720. How much does the trader gain or lose?
   **Answer:** The quote increases by 5 basis points, and each basis point is worth \$25 per contract for a long position, so the trader gains \\(5 \times \$25 = \$125\\) [Hull §6.3, p. 141].
2. **Question:** Why does a 10-year Eurodollar futures contract require a much larger convexity adjustment (73.8 basis points when \\(\sigma = 0.012\\)) than a 2-year contract (3.2 basis points)?
   **Answer:** The convexity adjustment \\(\frac{1}{2}\sigma^2 T_1 T_2\\) is roughly proportional to the square of the time to maturity [Hull §6.3, p. 143–144].

### 9. Sources and verification notes
- **Pages used:** Hull §6.3, printed pages 140–145 (PDF p. 163–168).
- **Printed numbers copied verbatim:**
  - Contract specs & Table 6.2: `1`, `10`, `2014`, `2024`, `99.725`, `17`, `2013`, `0.75%`, `99.250`, `0.01`, `25`, `99.685`, `4`, `100`, `1,000,000`, `0.0001`, `0.25`, `99.720`, `-0.005`, `-12.50`, `99.670`, `-0.050`, `-125.00`, `99.615`, `+0.010`, `+25.00`, `-0.110`, `-275.00` [Hull §6.3, p. 140–141].
  - Equation (6.2) check: `10,000`, `0.25`, `999,312.5`, `999,037.5`, `275` [Hull §6.3, p. 141–142].
  - Example 6.3: `100`, `96.50`, `3.5%`, `2.6%`, `97.40`, `9,740`, `9,650`, `225,000`, `650,000`, `875,000`, `0.9913`, `99` [Hull §6.3, p. 142].
  - Example 6.4 & table: `0.012`, `94`, `8`, `8.25`, `0.00475`, `0.475%`, `47.5`, `6%`, `1.5%`, `90`, `365`, `1.015`, `6.038%`, `5.563%`; table: `2` (`3.2`), `4` (`12.2`), `6` (`27.0`), `8` (`47.5`), `10` (`73.8`) [Hull §6.3, p. 143–144].
  - Example 6.5: `400`, `4.80%`, `90`, `5.30%`, `491`, `5.50%`, `589`, `5.60%`, `91`, `0.04893`, `4.893%`, `98`, `0.04994`, `4.994%` [Hull §6.3, p. 144–145].

---

## 6.4 Duration-based hedging strategies using futures
### 1. Likely beginner question or confusion
If I own a \$10 million bond portfolio, why can't I just short \$10 million face value of Treasury bond futures (100 contracts) to hedge it—and why do I have to *short* futures instead of buying them [Hull §6.4, p. 145–146]?

### 2. Plain-language explanation
A bond portfolio's sensitivity to interest rate changes depends on its **duration** (introduced in Section 4.8)—not just its dollar value [Hull §6.4, p. 145]. A 20-year bond loses much more value when yields rise by 1% than a 3-year bond of the same dollar size. If the bond underlying the futures contract has a *different* duration from your portfolio, hedging dollar-for-dollar will either over-hedge or under-hedge your risk [Hull §6.4, p. 145–146].

To fix this, we use the **duration-based hedge ratio** (also called the **price sensitivity hedge ratio**) [Hull §6.4, p. 146]. Assuming that any yield curve shift is a small **parallel shift** (all yields change by the exact same amount \\(\Delta y\\)), we match the dollar sensitivity of the futures position to the dollar sensitivity of the portfolio so that the combined position has a **duration of zero** [Hull §6.4, p. 145–146].

Two practical rules always apply:
1. **Direction of the hedge:** Interest rates and interest rate futures prices move in **opposite directions** [Hull §6.4, p. 146]. If you lose money when interest rates *rise* (like a bondholder), you hedge by taking a **short** futures position (which gains when futures prices fall) [Hull §6.4, p. 146]. If you lose money when interest rates *drop*, you take a **long** futures position [Hull §6.4, p. 146].
2. **Contract choice:** Try to pick a futures contract whose underlying asset has a duration close to the asset being hedged—**Eurodollar futures** for short-term exposures, and **ultra T-bond, Treasury bond, or Treasury note futures** for longer-term exposures [Hull §6.4, p. 146].

### 3. Concrete intuitive example
On August 2, a fund manager holds **\$10 million** in government bonds and wants to protect the portfolio over the next 3 months using December T-bond futures [Hull §6.4, p. 146].
- In 3 months, the portfolio's duration will be **6.80 years** [Hull §6.4, p. 146].
- The December T-bond futures price is `93-02` (93.0625), so one \$100,000 contract is worth **\$93,062.50** [Hull §6.4, p. 146].
- The cheapest-to-deliver (CTD) bond is expected to have a duration of **9.20 years** at futures maturity [Hull §6.4, p. 146].

Because the CTD bond has a longer duration than the portfolio (9.20 vs. 6.80 years), each futures contract is *more* sensitive to interest rate changes per dollar than the portfolio. Matching sensitivities gives \\(79.42\\), so the manager **shorts 79 contracts**—far fewer than the 107 contracts a naive dollar-value match (\\(\$10{,}000{,}000 / \$93{,}062.50\\)) would suggest [Hull §6.4, p. 146–147].

### 4. Step-by-step mechanics, formulas and calculations

**1. Sensitivity Approximations for Portfolio and Futures** [Hull §6.4, p. 145–146]
```latex
\Delta P = -P D_P \Delta y
```
```latex
\Delta V_F = -V_F D_F \Delta y
```
Where:
- \\(\Delta P\\) — change in the value of the portfolio being hedged for a small parallel yield shift (unit: dollars, \$) [Hull §6.4, p. 145].
- \\(P\\) — forward value of the portfolio at the maturity of the hedge, usually assumed equal to its value today (unit: dollars, \$) [Hull §6.4, p. 145].
- \\(D_P\\) — duration of the portfolio at the maturity of the hedge (unit: years) [Hull §6.4, p. 145].
- \\(\Delta V_F\\) — change in the contract price of one interest rate futures contract (unit: dollars, \$) [Hull §6.4, p. 145–146].
- \\(V_F\\) — contract price for one interest rate futures contract (unit: dollars, \$) [Hull §6.4, p. 145].
- \\(D_F\\) — duration of the asset underlying the futures contract at the maturity of the futures contract (unit: years) [Hull §6.4, p. 145].
- \\(\Delta y\\) — small parallel shift in yields across all maturities (unit: per annum, decimal) [Hull §6.4, p. 145].

**2. Duration-Based Hedge Ratio — Equation (6.5)** [Hull §6.4, p. 146]
```latex
N^* = \frac{P D_P}{V_F D_F}
```
Where:
- \\(N^*\\) — optimal number of futures contracts required to hedge against an uncertain \\(\Delta y\\) (unit: number of contracts) [Hull §6.4, p. 146].
- \\(P, D_P, V_F, D_F\\) — defined as above [Hull §6.4, p. 145–146].

**Worked Example — Example 6.6** [Hull §6.4, p. 146–147]
- **Inputs:**
  - Portfolio value \\(P = \$10{,}000{,}000\\); portfolio duration in 3 months \\(D_P = 6.80\\) years [Hull §6.4, p. 146].
  - December T-bond futures quote = `93-02` = \\(93.0625\\); contract size = \$100,000 face value, so \\(V_F = \$93{,}062.50\\) [Hull §6.4, p. 146].
  - CTD bond (20-year, 12% coupon, current yield 8.80% p.a.) has duration \\(D_F = 9.20\\) years at futures maturity [Hull §6.4, p. 146–147].
- **Calculation (Equation 6.5):**
  - \\(N^* = \frac{10{,}000{,}000 \times 6.80}{93{,}062.50 \times 9.20} = 79.42\\) [Hull §6.4, p. 147].
- **Result:** Short **79** T-bond futures contracts (rounded to the nearest whole number) [Hull §6.4, p. 147].

### 5. Terms, acronyms, symbols and units defined
- **Duration-based hedge ratio (\\(N^*\\))** — number of futures contracts needed to make the combined portfolio-plus-futures position insensitive to small parallel yield curve shifts (also called **price sensitivity hedge ratio**) — contracts [Hull §6.4, p. 146].
- **\\(V_F\\)** — contract price for one interest rate futures contract — dollars (\$) [Hull §6.4, p. 145].
- **\\(D_F\\)** — duration of the asset underlying the futures contract at futures maturity — years [Hull §6.4, p. 145].
- **\\(P\\)** — forward value of the portfolio at hedge maturity (usually approximated by today's value) — dollars (\$) [Hull §6.4, p. 145].
- **\\(D_P\\)** — duration of the portfolio at hedge maturity — years [Hull §6.4, p. 145].
- **\\(\Delta y\\)** — parallel shift in the yield curve across all maturities — per annum (decimal) [Hull §6.4, p. 145].
- **GAP management** — bank asset–liability management technique that divides the zero curve into maturity **buckets** (e.g., 0–1 month, 1–3 months) to test sensitivity to nonparallel shifts — conceptual framework [Hull §6.4, p. 147].

### 6. Common misconception and correction
- **Misconception:** A duration-based hedge protects a bond portfolio against *all* interest rate movements.
- **Correction:** Equation (6.5) assumes that **only small parallel shifts** in the yield curve occur [Hull §6.4, p. 145; Summary, p. 148]. In reality, short-term rates are usually more volatile than long-term rates; if the CTD bond's duration differs sharply from the portfolio's duration, nonparallel shifts can cause poor hedge performance [Hull §6.4, p. 147; Summary, p. 148].

### 7. Connections
- **Backward:** Relies on Section 4.8 for duration (\\(\Delta B = -BD\Delta y\\)) [Hull §4.8, p. 91–94], Section 3.4–3.5 for hedge ratios [Hull §3.4–3.5, p. 58, 63], and Section 6.2 for Treasury bond futures quotes and the CTD bond [Hull §6.2, p. 135–138].
- **Forward:** Section 6.5 extends duration matching to portfolios of assets and liabilities [Hull §6.5, p. 147]. Chapter 29 extends Business Snapshot 6.3's yield-curve bucketing to interest rate delta hedging [Hull §29.5, p. 689].

### 8. Retrieval check
1. **Question:** A company will lose money if interest rates fall. Should it take a long or short position in interest rate futures to hedge?
   **Answer:** A **long** position, because interest rate futures prices rise when interest rates fall [Hull §6.4, p. 146].
2. **Question:** In Example 6.6, what is the duration of the combined position (the \$10 million bond portfolio plus the 79 short T-bond futures contracts) immediately after the hedge is put in place?
   **Answer:** Approximately **zero** (against small parallel shifts in the yield curve) [Hull §6.4, p. 146].

### 9. Sources and verification notes
- **Pages used:** Hull §6.4, printed pages 145–147 (PDF p. 168–170); Summary, p. 148 (PDF p. 171).
- **Printed numbers copied verbatim:**
  - Example 6.6: `10` (million), `3`, `93-02`, `93.0625`, `100,000`, `93,062.50`, `6.80`, `20`, `12%`, `8.80%`, `9.20`, `79.42`, `79` [Hull §6.4, p. 146–147].
  - Business Snapshot 6.3: `0` to `1` month, `1` to `3` months [Hull §6.4, p. 147].

## 6.5 Hedging portfolios of assets and liabilities
### 1. Likely beginner question or confusion
If a bank or insurance company owns bonds and loans (assets) on one side of its balance sheet and owes deposits or payouts (liabilities) on the other, why doesn't matching the average duration of its assets to the average duration of its liabilities completely eliminate its interest rate risk [Hull §6.5, p. 147]?

### 2. Plain-language explanation
Financial institutions—such as banks—hold both **assets** (for example, loans and bonds they own) and **liabilities** (for example, deposits they owe to customers) [Hull §4.10, p. 96–97; §6.5, p. 147]. You can think of a liability as a **short position in a bond**: when interest rates rise, the present value of a liability falls (which helps the institution), whereas the value of an asset falls (which hurts the institution) [Hull §6.5, p. 147].

To hedge this interest rate exposure, institutions sometimes use **duration matching** (also called **portfolio immunization**) [Hull §6.5, p. 147]. The idea is simple: set the average duration of the assets equal to the average duration of the liabilities [Hull §6.5, p. 147]. When you do this, a small **parallel shift** in interest rates—where short-term, medium-term, and long-term rates all move up or down by the exact same amount—will cause the gain (or loss) on the assets to offset the loss (or gain) on the liabilities, leaving the net value of the portfolio largely unchanged [Hull §6.5, p. 147].

However, duration matching has a major weakness: it **does not** protect the portfolio against **nonparallel shifts** in the zero-coupon yield curve [Hull §6.5, p. 147]. In the real world, short-term interest rates are typically more volatile than long-term rates, are not perfectly correlated with them, and can even move in the opposite direction [Hull §6.5, p. 147]. Because of this, duration matching is only a **first step** [Hull §6.5, p. 147]. Banks' **asset–liability management (ALM)** committees go further using **GAP management**, which splits the zero curve into maturity **buckets** (such as 0 to 1 month and 1 to 3 months) and tests what happens when rates in one bucket move while other buckets stay fixed [Hull §6.4, p. 147; §6.5, p. 147].

### 3. Concrete intuitive example
**HYPOTHETICAL** (Section 6.5 does not include a numerical worked example [Hull §6.5, p. 147]):
Suppose a bank holds \$100 million of fixed-rate loans (assets) with an average duration of 4 years and owes \$100 million of customer deposits/notes (liabilities) with an average duration of 4 years.
- **If all interest rates rise by 0.10% together (a parallel shift):** Both the assets and the liabilities drop in value by roughly \\(\$100\text{ million} \times 4 \times 0.0010 = \$400{,}000\\). Because the bank owns the assets and owes the liabilities, the \$400,000 loss on assets is offset by a \$400,000 reduction in the value of liabilities, so the net position is immunized [Hull §6.5, p. 147].
- **If short-term rates jump by 0.50% while long-term rates barely move (a nonparallel shift):** If the bank's assets are concentrated in long-term loans and its liabilities are concentrated in short-term funding, their values no longer move together, and the bank can still suffer a mismatch loss [Hull §6.5, p. 147].

### 4. Step-by-step mechanics, formulas and calculations
Section 6.5 contains **no new numbered equations and no worked numerical tables** (`NOT IN SOURCE` for §6.5-specific equations or tables) [Hull §6.5, p. 147]. Its mechanics rest directly on the duration-matching condition from Chapter 4 and the bucketed GAP management procedure in Business Snapshot 6.3 [Hull §4.8, p. 94; §6.4, p. 147; §6.5, p. 147]:

**1. Duration Matching (Portfolio Immunization) Condition** [Hull §4.8, p. 94; §6.5, p. 147]
```latex
D_{\text{assets}} = D_{\text{liabilities}} \quad \Longleftrightarrow \quad D_{\text{net}} = 0
```
Where:
- \\(D_{\text{assets}}\\) — average duration of the institution's asset portfolio (unit: years) [Hull §6.5, p. 147].
- \\(D_{\text{liabilities}}\\) — average duration of the institution's liability portfolio, treated as short positions in bonds (unit: years) [Hull §6.5, p. 147].
- \\(D_{\text{net}}\\) — net duration of the combined portfolio of assets and liabilities (unit: years) [Hull §4.8, p. 94].

*(Note: For the special case where assets and liabilities have equal market value \\(B\\) and experience a small parallel shift \\(\Delta y\\), \\(\Delta B_{\text{assets}} \approx -B D_{\text{assets}} \Delta y\\) and \\(\Delta B_{\text{liabilities}} \approx -B D_{\text{liabilities}} \Delta y\\), so the net change \\(\Delta B_{\text{assets}} - \Delta B_{\text{liabilities}} \approx 0\\) [Hull §4.8, p. 92, 94; §6.5, p. 147].)*

**2. Beyond Duration Matching: GAP Management Steps** [Hull §6.4, p. 147; §6.5, p. 147]
1. Divide the zero-coupon yield curve into maturity **buckets** (e.g., 0 to 1 month, 1 to 3 months, etc.) [Hull §6.4, p. 147].
2. Measure the change in the bank's portfolio value when the zero rates in **one bucket** change while the zero rates in all other buckets remain constant [Hull §6.4, p. 147].
3. If a mismatch appears in any bucket, take corrective action either by adjusting deposit and lending rates offered to customers or by using interest rate derivatives such as swaps, FRAs, bond futures, or Eurodollar futures [Hull §6.4, p. 147].

### 5. Terms, acronyms, symbols and units defined
- **Duration matching** — strategy of setting the average duration of a financial institution's assets equal to the average duration of its liabilities — years (duration unit) [Hull §6.5, p. 147].
- **Portfolio immunization** — another name for duration matching, aimed at shielding a portfolio of assets and liabilities from small parallel shifts in interest rates — conceptual strategy [Hull §6.5, p. 147].
- **Nonparallel shift** — movement in the zero-coupon yield curve where interest rates at different maturities change by different amounts (or even in opposite directions) — % or basis points [Hull §6.5, p. 147].
- **ALM (Asset–Liability Management)** — bank committee function that monitors and manages interest rate and maturity mismatches between assets and liabilities — institutional function [Hull §4.10, p. 96–97; §6.4, p. 147].
- **GAP management** — ALM approach that divides the zero curve into maturity **buckets** (e.g., 0 to 1 month, 1 to 3 months) and tests portfolio sensitivity to rate changes in each bucket independently — risk management framework [Hull §6.4, p. 147].

### 6. Common misconception and correction
- **Misconception:** Once a bank matches the average duration of its assets and liabilities, its balance sheet is fully protected against interest rate risk.
- **Correction:** Duration matching only immunizes a portfolio against **small parallel shifts** in the zero curve [Hull §6.5, p. 147]. Because short-term rates are usually more volatile than long-term rates—and are not perfectly correlated with them (sometimes even moving in opposite directions)—the portfolio remains exposed to **nonparallel shifts** (as well as large shifts), which is why banks use bucketed GAP management and derivatives as additional tools [Hull §4.8, p. 94; §6.4, p. 147; §6.5, p. 147].

### 7. Connections
- **Backward:** Builds directly on Section 4.8 (which introduced bond portfolio duration, net duration = 0, and the small-parallel-shift limitation) [Hull §4.8, p. 94], Section 4.10 (asset/liability maturity matching by banks and the 1980s Savings and Loan and 1984 Continental Illinois failures) [Hull §4.10, p. 96–97], and Section 6.4 (duration-based hedging and Business Snapshot 6.3 on GAP management) [Hull §6.4, p. 145–147].
- **Forward:** Chapter 7 shows how banks use interest rate swaps to transform mismatched fixed-rate loans and floating-rate deposits [Hull §7, p. 155–156; Practice Question 7.16, p. 180]. Chapter 22 introduces **cash-flow mapping** to standard maturities and **principal components analysis** (parallel shift, twist, and bowing factors) to measure nonparallel yield curve risk in VaR [Hull §22.4, p. 506–507; §22.9, p. 513–517], and Chapter 29 extends bucketed sensitivity to interest rate delta hedging [Hull §29.5, p. 689].

### 8. Retrieval check
1. **Question:** Why can a liability be treated like a short position in a bond when analyzing duration matching?
   **Answer:** Because when interest rates rise, the value of a liability falls (which benefits the institution, offsetting the drop in value of its bond/loan assets), and when rates fall, the value of a liability rises (offsetting the gain on assets) [Hull §6.5, p. 147].
2. **Question:** What real-world interest rate behavior breaks duration matching, and what tool do banks use as a next step?
   **Answer:** Nonparallel shifts in the zero curve—where short-term rates are more volatile than, imperfectly correlated with, or even move opposite to long-term rates—break duration matching; banks use bucketed **GAP management** (and derivatives like swaps, FRAs, and interest rate futures) as a next step [Hull §6.4, p. 147; §6.5, p. 147].

### 9. Sources and verification notes
- **Pages used:** Hull §6.5, printed page 147 (PDF p. 170); Business Snapshot 6.3, printed page 147 (PDF p. 170); Summary, printed page 148 (PDF p. 171).
- **Printed numbers copied verbatim:**
  - Business Snapshot 6.3 (p. 147): `0 to 1 month`, `1 to 3 months`.
  - Section 6.5 (p. 147) contains no printed numbers, equations, or tables (`NOT IN SOURCE`).

## Fact register
*(Note: Chapter 6 contains no appendices [Hull Ch. 6, p. 132–151].)*

### Equations
| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| (6.1) | `F_0 = (S_0 - I)e^{rT}` | \\(F_0\\): theoretical cash futures price on the cheapest-to-deliver bond (dollars); \\(S_0\\): current cash spot price of the bond (dollars); \\(I\\): present value of coupons paid during the life of the futures contract (dollars); \\(r\\): continuously compounded risk-free interest rate for period \\(T\\) (per annum, decimal); \\(T\\): time until futures contract matures (years) | p. 139 |
| (6.2) | `10,000\bigl[100 - 0.25(100 - Q)\bigr]` | \\(Q\\): Eurodollar futures quote (index points); expression gives the Eurodollar futures contract price (dollars) | p. 141 |
| (6.3) | `\text{Forward rate} = \text{Futures rate} - \frac{1}{2}\sigma^2 T_1 T_2` | \\(\text{Forward rate}\\): continuously compounded forward LIBOR rate (per annum, decimal); \\(\text{Futures rate}\\): continuously compounded Eurodollar futures interest rate (per annum, decimal); \\(\sigma\\): standard deviation of the change in the short-term interest rate in 1 year (per annum, decimal); \\(T_1\\): time to maturity of the futures contract (years); \\(T_2\\): time to maturity of the rate underlying the futures contract (years) | p. 143 |
| (6.4) | `R_{i+1} = \frac{F_i(T_{i+1} - T_i) + R_i T_i}{T_{i+1}}` | \\(R_{i+1}\\): continuously compounded LIBOR zero rate for maturity \\(T_{i+1}\\) (per annum, decimal); \\(R_i\\): continuously compounded LIBOR zero rate for maturity \\(T_i\\) (per annum, decimal); \\(F_i\\): forward rate calculated from the \\(i\\)th Eurodollar futures contract for period \\(T_i\\) to \\(T_{i+1}\\) (per annum, decimal); \\(T_i, T_{i+1}\\): maturities of the \\(i\\)th and \\((i+1)\\)th Eurodollar futures contracts (years or days) | p. 144 |
| (6.5) | `N^* = \frac{P D_P}{V_F D_F}` | \\(N^*\\): number of futures contracts required to hedge against an uncertain parallel yield shift \\(\Delta y\\) (contracts); \\(P\\): forward value of the portfolio being hedged at hedge maturity (dollars); \\(D_P\\): duration of the portfolio at hedge maturity (years); \\(V_F\\): contract price for one interest rate futures contract (dollars); \\(D_F\\): duration of the asset underlying the futures contract at futures maturity (years) | p. 146 |

### Worked examples
#### Example 6.1 (p. 137–138)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Most recent settlement price | — | 93-08, or 93.25 | dollars per \$100 face value |
| Bond 1 quoted bond price | — | 99.50 | \$ |
| Bond 1 conversion factor | — | 1.0382 | dimensionless |
| Bond 2 quoted bond price | — | 143.50 | \$ |
| Bond 2 conversion factor | — | 1.5188 | dimensionless |
| Bond 3 quoted bond price | — | 119.75 | \$ |
| Bond 3 conversion factor | — | 1.2615 | dimensionless |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Cost of delivering Bond 1 | — | \$2.69 | \$ | 2 decimal places |
| Cost of delivering Bond 2 | — | \$1.87 | \$ | 2 decimal places |
| Cost of delivering Bond 3 | — | \$2.12 | \$ | 2 decimal places |
| Cheapest-to-deliver bond | — | Bond 2 | — | — |

#### Example 6.2 (p. 139–140)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Coupon rate (semiannual) | — | 12% | per annum |
| Semiannual coupon | — | \$6 | \$ |
| Conversion factor | — | 1.6000 | dimensionless |
| Time to delivery | \\(T\\) | 270 (\\(= 0.7397\\) years) | days (years) |
| Days since last coupon | — | 60 | days |
| Days until next coupon | — | 122 (\\(= 0.3342\\) years) | days (years) |
| Days until coupon thereafter | — | 305 | days |
| Accrued interest days at delivery | — | 148 | days |
| Remaining days in delivery coupon period | — | 35 | days |
| Flat interest rate (continuous compounding) | \\(r\\) | 10% | per annum |
| Current quoted bond price | — | \$115 | \$ |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Cash price of bond | \\(S_0\\) | 116.978 | \$ | 3 decimal places |
| Present value of coupon | \\(I\\) | 5.803 | \$ | 3 decimal places |
| Cash futures price on 12% bond | \\(F_0\\) | 119.711 | \$ | 3 decimal places |
| Quoted futures price on 12% bond | — | 114.859 | \$ | 3 decimal places |
| Quoted T-bond futures price | — | 71.79 | \$ | 2 decimal places |

#### Example 6.3 (p. 142)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Principal | — | \$100 million | \$ |
| September Eurodollar futures quote | — | 96.50 | index points |
| Implied locked-in interest rate | — | 3.5% | per annum |
| Number of contracts bought (unadjusted) | — | 100 | contracts |
| Realized 3-month Eurodollar rate | — | 2.6% | per annum |
| Final settlement price | — | 97.40 | index points |
| Timing adjustment factor | — | 0.9913 | dimensionless |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Gain on Eurodollar futures contracts | — | \$225,000 | \$ | exact integer |
| Interest earned on 3-month investment | — | \$650,000 | \$ | exact integer |
| Total effective interest | — | \$875,000 | \$ | exact integer |
| Timing-adjusted number of contracts | — | 99 | contracts | nearest integer |

#### Example 6.4 (p. 143–144)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Short-rate standard deviation (1 year) | \\(\sigma\\) | 0.012 | per annum (decimal) |
| 8-year Eurodollar futures quote | — | 94 | index points |
| Time to futures maturity | \\(T_1\\) | 8 | years |
| Time to underlying rate maturity | \\(T_2\\) | 8.25 | years |
| Implied futures rate (actual/360, quarterly) | — | 6% (1.5% per 90 days) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- |## Fact register
*(Note: Chapter 6 contains no appendices [Hull Ch. 6, p. 132–151].)*

### Equations
| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| (6.1) | `F_0 = (S_0 - I)e^{rT}` | \\(F_0\\): theoretical cash futures price on the cheapest-to-deliver bond (dollars); \\(S_0\\): current cash spot price of the bond (dollars); \\(I\\): present value of coupons paid during the life of the futures contract (dollars); \\(r\\): continuously compounded risk-free interest rate for period \\(T\\) (per annum, decimal); \\(T\\): time until futures contract matures (years) | p. 139 |
| (6.2) | `10,000\bigl[100 - 0.25(100 - Q)\bigr]` | \\(Q\\): Eurodollar futures quote (index points); expression gives the Eurodollar futures contract price (dollars) | p. 141 |
| (6.3) | `\text{Forward rate} = \text{Futures rate} - \frac{1}{2}\sigma^2 T_1 T_2` | \\(\text{Forward rate}\\): continuously compounded forward LIBOR rate (per annum, decimal); \\(\text{Futures rate}\\): continuously compounded Eurodollar futures interest rate (per annum, decimal); \\(\sigma\\): standard deviation of the change in the short-term interest rate in 1 year (per annum, decimal); \\(T_1\\): time to maturity of the futures contract (years); \\(T_2\\): time to maturity of the rate underlying the futures contract (years) | p. 143 |
| (6.4) | `R_{i+1} = \frac{F_i(T_{i+1} - T_i) + R_i T_i}{T_{i+1}}` | \\(R_{i+1}\\): continuously compounded LIBOR zero rate for maturity \\(T_{i+1}\\) (per annum, decimal); \\(R_i\\): continuously compounded LIBOR zero rate for maturity \\(T_i\\) (per annum, decimal); \\(F_i\\): forward rate calculated from the \\(i\\)th Eurodollar futures contract for period \\(T_i\\) to \\(T_{i+1}\\) (per annum, decimal); \\(T_i, T_{i+1}\\): maturities of the \\(i\\)th and \\((i+1)\\)th Eurodollar futures contracts (years or days) | p. 144 |
| (6.5) | `N^* = \frac{P D_P}{V_F D_F}` | \\(N^*\\): number of futures contracts required to hedge against an uncertain parallel yield shift \\(\Delta y\\) (contracts); \\(P\\): forward value of the portfolio being hedged at hedge maturity (dollars); \\(D_P\\): duration of the portfolio at hedge maturity (years); \\(V_F\\): contract price for one interest rate futures contract (dollars); \\(D_F\\): duration of the asset underlying the futures contract at futures maturity (years) | p. 146 |

### Worked examples
#### Example 6.1 (p. 137–138)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Most recent settlement price | — | 93-08, or 93.25 | dollars per \$100 face value |
| Bond 1 quoted bond price | — | 99.50 | \$ |
| Bond 1 conversion factor | — | 1.0382 | dimensionless |
| Bond 2 quoted bond price | — | 143.50 | \$ |
| Bond 2 conversion factor | — | 1.5188 | dimensionless |
| Bond 3 quoted bond price | — | 119.75 | \$ |
| Bond 3 conversion factor | — | 1.2615 | dimensionless |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Cost of delivering Bond 1 | — | \$2.69 | \$ | 2 decimal places |
| Cost of delivering Bond 2 | — | \$1.87 | \$ | 2 decimal places |
| Cost of delivering Bond 3 | — | \$2.12 | \$ | 2 decimal places |
| Cheapest-to-deliver bond | — | Bond 2 | — | — |

#### Example 6.2 (p. 139–140)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Coupon rate (semiannual) | — | 12% | per annum |
| Semiannual coupon | — | \$6 | \$ |
| Conversion factor | — | 1.6000 | dimensionless |
| Time to delivery | \\(T\\) | 270 (\\(= 0.7397\\) years) | days (years) |
| Days since last coupon | — | 60 | days |
| Days until next coupon | — | 122 (\\(= 0.3342\\) years) | days (years) |
| Days until coupon thereafter | — | 305 | days |
| Accrued interest days at delivery | — | 148 | days |
| Remaining days in delivery coupon period | — | 35 | days |
| Flat interest rate (continuous compounding) | \\(r\\) | 10% | per annum |
| Current quoted bond price | — | \$115 | \$ |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Cash price of bond | \\(S_0\\) | 116.978 | \$ | 3 decimal places |
| Present value of coupon | \\(I\\) | 5.803 | \$ | 3 decimal places |
| Cash futures price on 12% bond | \\(F_0\\) | 119.711 | \$ | 3 decimal places |
| Quoted futures price on 12% bond | — | 114.859 | \$ | 3 decimal places |
| Quoted T-bond futures price | — | 71.79 | \$ | 2 decimal places |

#### Example 6.3 (p. 142)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Principal | — | \$100 million | \$ |
| September Eurodollar futures quote | — | 96.50 | index points |
| Implied locked-in interest rate | — | 3.5% | per annum |
| Number of contracts bought (unadjusted) | — | 100 | contracts |
| Realized 3-month Eurodollar rate | — | 2.6% | per annum |
| Final settlement price | — | 97.40 | index points |
| Timing adjustment factor | — | 0.9913 | dimensionless |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Gain on Eurodollar futures contracts | — | \$225,000 | \$ | exact integer |
| Interest earned on 3-month investment | — | \$650,000 | \$ | exact integer |
| Total effective interest | — | \$875,000 | \$ | exact integer |
| Timing-adjusted number of contracts | — | 99 | contracts | nearest integer |

#### Example 6.4 (p. 143–144)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Short-rate standard deviation (1 year) | \\(\sigma\\) | 0.012 | per annum (decimal) |
| 8-year Eurodollar futures quote | — | 94 | index points |
| Time to futures maturity | \\(T_1\\) | 8 | years |
| Time to underlying rate maturity | \\(T_2\\) | 8.25 | years |
| Implied futures rate (actual/360, quarterly) | — | 6% (1.5% per 90 days) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :---## Fact register
*(Note: Chapter 6 contains no appendices [Hull Ch. 6, p. 132–151].)*

### Equations
| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| (6.1) | `F_0 = (S_0 - I)e^{rT}` | \\(F_0\\): theoretical cash futures price on CTD bond (\$); \\(S_0\\): current cash spot price (\$); \\(I\\): PV of coupons during futures life (\$); \\(r\\): continuously compounded risk-free rate for period \\(T\\) (per annum); \\(T\\): time to maturity (years) | p. 139 |
| (6.2) | `10,000[100 - 0.25(100 - Q)]` | \\(Q\\): Eurodollar futures quote (index points); formula yields contract price (\$) | p. 141 |
| (6.3) | `\text{Forward rate} = \text{Futures rate} - \frac{1}{2}\sigma^2 T_1 T_2` | Forward & Futures rates: continuously compounded (per annum); \\(\sigma\\): 1-year std dev of short-rate change (per annum); \\(T_1\\): futures maturity (years); \\(T_2\\): underlying rate maturity (years) | p. 143 |
| (6.4) | `R_{i+1} = \frac{F_i(T_{i+1} - T_i) + R_i T_i}{T_{i+1}}` | \\(R_i, R_{i+1}\\): continuously compounded LIBOR zero rates for \\(T_i, T_{i+1}\\) (per annum); \\(F_i\\): forward rate from \\(i\\)th contract for \\(T_i\\) to \\(T_{i+1}\\) (per annum); \\(T_i, T_{i+1}\\): contract maturities (years or days) | p. 144 |
| (6.5) | `N^* = \frac{P D_P}{V_F D_F}` | \\(N^*\\): contracts required to hedge \\(\Delta y\\) (contracts); \\(P\\): forward portfolio value (\$); \\(D_P\\): portfolio duration at hedge maturity (years); \\(V_F\\): futures contract price (\$); \\(D_F\\): underlying asset duration at futures maturity (years) | p. 146 |

### Worked examples
#### Example 6.1 (p. 137–138)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Most recent settlement price | — | 93-08, or 93.25 | dollars per \$100 face value |
| Bond 1 quoted price / conversion factor | — | 99.50 / 1.0382 | \$ / dimensionless |
| Bond 2 quoted price / conversion factor | — | 143.50 / 1.5188 | \$ / dimensionless |
| Bond 3 quoted price / conversion factor | — | 119.75 / 1.2615 | \$ / dimensionless |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Cost of delivering Bond 1 | — | \$2.69 | \$ | 2 decimal places |
| Cost of delivering Bond 2 | — | \$1.87 | \$ | 2 decimal places |
| Cost of delivering Bond 3 | — | \$2.12 | \$ | 2 decimal places |
| Cheapest-to-deliver bond | — | Bond 2 | — | — |

#### Example 6.2 (p. 139–140)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Coupon rate / semiannual coupon | — | 12% / \$6 | per annum / \$ |
| Conversion factor | — | 1.6000 | dimensionless |
| Time to delivery | \\(T\\) | 270 (0.7397) | days (years) |
| Days since last coupon / to next / to thereafter | — | 60 / 122 (0.3342 yr) / 305 | days (years) |
| Accrued days at delivery / remaining in period | — | 148 / 35 | days |
| Flat continuously compounded interest rate | \\(r\\) | 10% | per annum |
| Current quoted bond price | — | \$115 | \$ |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Cash price of bond | \\(S_0\\) | 116.978 | \$ | 3 decimal places |
| Present value of coupon | \\(I\\) | 5.803 | \$ | 3 decimal places |
| Cash futures price on 12% bond | \\(F_0\\) | 119.711 | \$ | 3 decimal places |
| Quoted futures price on 12% bond | — | 114.859 | \$ | 3 decimal places |
| Quoted T-bond futures price | — | 71.79 | \$ | 2 decimal places |

#### Example 6.3 (p. 142)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Principal | — | \$100 million | \$ |
| September Eurodollar futures quote | — | 96.50 | index points |
| Implied locked-in rate / realized rate | — | 3.5% / 2.6% | per annum |
| Contracts bought (unadjusted) | — | 100 | contracts |
| Final settlement price | — | 97.40 | index points |
| Timing adjustment factor | — | 0.9913 | dimensionless |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Gain on Eurodollar futures | — | \$225,000 | \$ | exact integer |
| Interest earned on 3-month investment | — | \$650,000 | \$ | exact integer |
| Total effective interest | — | \$875,000 | \$ | exact integer |
| Adjusted contracts | — | 99 | contracts | nearest integer |

#### Example 6.4 (p. 143–144)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| 1-year short-rate std dev | \\(\sigma\\) | 0.012 | per annum |
| 8-year Eurodollar quote | — | 94 | index points |
| Futures maturity / underlying maturity | \\(T_1 / T_2\\) | 8 / 8.25 | years |
| Futures rate (actual/360, quarterly) | — | 6% (1.5% per 90 days) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Convexity adjustment | — | 0.00475, or 0.475% (47.5 basis points) | decimal / % / bps | 5 / 3 / 1 decimal places |
| Futures rate (continuous, actual/365) | — | 6.038% | per annum | 3 decimal places |
| Estimated forward rate (continuous) | — | 5.563% | per annum | 3 decimal places |

#### Example 6.5 (p. 144–145)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| 400-day LIBOR zero rate (continuous) | \\(R_1\\) | 4.80% | per annum |
| 90-day forward rate starting in 400 days | \\(F_1\\) | 5.30% | per annum |
| 90-day forward rate starting in 491 days | \\(F_2\\) | 5.50% | per annum |
| 90-day forward rate starting in 589 days | \\(## Fact register
*(Note: Chapter 6 contains no appendices [Hull Ch. 6, p. 132–151].)*

### Equations
| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| (6.1) | `F_0 = (S_0 - I)e^{rT}` | \\(F_0\\): theoretical cash futures price on CTD bond (\$); \\(S_0\\): current cash spot price (\$); \\(I\\): PV of coupons during futures life (\$); \\(r\\): continuously compounded risk-free rate for period \\(T\\) (per annum); \\(T\\): time to maturity (years) | p. 139 |
| (6.2) | `10,000[100 - 0.25(100 - Q)]` | \\(Q\\): Eurodollar futures quote (index points); formula yields contract price (\$) | p. 141 |
| (6.3) | `\text{Forward rate} = \text{Futures rate} - \frac{1}{2}\sigma^2 T_1 T_2` | Forward & Futures rates: continuously compounded (per annum); \\(\sigma\\): 1-year std dev of short-rate change (per annum); \\(T_1\\): futures maturity (years); \\(T_2\\): underlying rate maturity (years) | p. 143 |
| (6.4) | `R_{i+1} = \frac{F_i(T_{i+1} - T_i) + R_i T_i}{T_{i+1}}` | \\(R_i, R_{i+1}\\): continuously compounded LIBOR zero rates for \\(T_i, T_{i+1}\\) (per annum); \\(F_i\\): forward rate from \\(i\\)th contract for \\(T_i\\) to \\(T_{i+1}\\) (per annum); \\(T_i, T_{i+1}\\): contract maturities (years or days) | p. 144 |
| (6.5) | `N^* = \frac{P D_P}{V_F D_F}` | \\(N^*\\): contracts required to hedge \\(\Delta y\\) (contracts); \\(P\\): forward portfolio value (\$); \\(D_P\\): portfolio duration at hedge maturity (years); \\(V_F\\): futures contract price (\$); \\(D_F\\): underlying asset duration at futures maturity (years) | p. 146 |

### Worked examples
#### Example 6.1 (p. 137–138)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Settlement price | — | 93-08, or 93.25 | \$ per \$100 face value |
| Bond 1 price / CF | — | 99.50 / 1.0382 | \$ / dimensionless |
| Bond 2 price / CF | — | 143.50 / 1.5188 | \$ / dimensionless |
| Bond 3 price / CF | — | 119.75 / 1.2615 | \$ / dimensionless |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Bond 1 delivery cost | — | \$2.69 | \$ | 2 decimal places |
| Bond 2 delivery cost | — | \$1.87 | \$ | 2 decimal places |
| Bond 3 delivery cost | — | \$2.12 | \$ | 2 decimal places |
| Cheapest-to-deliver | — | Bond 2 | — | — |

#### Example 6.2 (p. 139–140)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Coupon / semiannual cash | — | 12% / \$6 | per annum / \$ |
| Conversion factor | — | 1.6000 | dimensionless |
| Time to delivery | \\(T\\) | 270 (0.7397 yr) | days (years) |
| Coupon timing (past / next / after) | — | 60 / 122 (0.3342 yr) / 305 | days (years) |
| Delivery period days (accrued / left) | — | 148 / 35 | days |
| Continuously compounded rate | \\(r\\) | 10% | per annum |
| Quoted bond price | — | \$115 | \$ |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Cash bond price | \\(S_0\\) | 116.978 | \$ | 3 decimal places |
| PV of coupon | \\(I\\) | 5.803 | \$ | 3 decimal places |
| Cash futures price (12% bond) | \\(F_0\\) | 119.711 | \$ | 3 decimal places |
| Quoted futures price (12% bond) | — | 114.859 | \$ | 3 decimal places |
| Quoted T-bond futures price | — | 71.79 | \$ | 2 decimal places |

#### Example 6.3 (p. 142)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Principal | — | \$100 million | \$ |
| Sept. Eurodollar quote | — | 96.50 | index points |
| Locked-in / realized rate | — | 3.5% / 2.6% | per annum |
| Unadjusted contracts | — | 100 | contracts |
| Final settlement | — | 97.40 | index points |
| Timing factor | — | 0.9913 | dimensionless |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Futures gain | — | \$225,000 | \$ | exact integer |
| Deposit interest | — | \$650,000 | \$ | exact integer |
| Total interest | — | \$875,000 | \$ | exact integer |
| Adjusted contracts | — | 99 | contracts | nearest integer |

#### Example 6.4 (p. 143–144)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Short-rate std dev | \\(\sigma\\) | 0.012 | per annum |
| 8-year quote | — | 94 | index points |
| Maturities | \\(T_1, T_2\\) | 8, 8.25 | years |
| Futures rate (actual/360, qtr) | — | 6% (1.5% / 90 days) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Convexity adjustment | — | 0.00475, or 0.475% (47.5 basis points) | decimal / % / bps | 5 / 3 / 1 decimals |
| Futures rate (cont., actual/365) | — | 6.038% | per annum | 3 decimal places |
| Forward rate (cont.) | — | 5.563% | per annum | 3 decimal places |

#### Example 6.5 (p. 144–145)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| 400-day LIBOR zero rate | \\(R_1\\) | 4.80% | per annum |
| Forward rate from 400 days (91-day step) | \\(F_1\\) | 5.30% | per annum |
| Forward rate from 491 days (98-day step) | \\(F_2\\) | 5.50% | per annum |
| Forward rate from 589 days | \\(F_3\\) | 5.60% | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| 491-day LIBOR zero rate | \\(R_2\\) | 0.04893, or 4.893% | decimal / % | 5 / 3 decimals |
| 589-day## Fact register
*(Chapter 6 contains no appendices [Hull Ch. 6, p. 132–151].)*

### Equations
| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| (6.1) | `F_0 = (S_0 - I)e^{rT}` | \\(F_0\\): theoretical cash futures price on CTD bond (\$); \\(S_0\\): current cash spot price (\$); \\(I\\): PV of coupons during futures life (\$); \\(r\\): continuously compounded risk-free rate for \\(T\\) (per annum); \\(T\\): time until futures matures (years) | p. 139 |
| (6.2) | `10,000[100 - 0.25(100 - Q)]` | \\(Q\\): Eurodollar futures quote (index points); gives contract price (\$) | p. 141 |
| (6.3) | `\text{Forward rate} = \text{Futures rate} - \frac{1}{2}\sigma^2 T_1 T_2` | Forward & Futures rates: continuously compounded (per annum); \\(\sigma\\): 1-year std dev of short-rate change (per annum); \\(T_1\\): futures maturity (years); \\(T_2\\): underlying rate maturity (years) | p. 143 |
| (6.4) | `R_{i+1} = \frac{F_i(T_{i+1} - T_i) + R_i T_i}{T_{i+1}}` | \\(R_i, R_{i+1}\\): continuously compounded LIBOR zero rates at \\(T_i, T_{i+1}\\) (per annum); \\(F_i\\): forward rate from \\(i\\)th contract for \\(T_i\\) to \\(T_{i+1}\\) (per annum); \\(T_i, T_{i+1}\\): contract maturities (years or days) | p. 144 |
| (6.5) | `N^* = \frac{P D_P}{V_F D_F}` | \\(N^*\\): contracts required to hedge \\(\Delta y\\) (contracts); \\(P\\): forward portfolio value (\$); \\(D_P\\): portfolio duration at hedge maturity (years); \\(V_F\\): futures contract price (\$); \\(D_F\\): underlying asset duration at futures maturity (years) | p. 146 |

### Worked examples
#### Example 6.1 (p. 137–138)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Settlement price | — | 93-08, or 93.25 | \$ / \$100 face |
| Bond 1 price & CF | — | 99.50; 1.0382 | \$; ratio |
| Bond 2 price & CF | — | 143.50; 1.5188 | \$; ratio |
| Bond 3 price & CF | — | 119.75; 1.2615 | \$; ratio |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Bond 1 cost | — | \$2.69 | \$ | 2 decimals |
| Bond 2 cost | — | \$1.87 | \$ | 2 decimals |
| Bond 3 cost | — | \$2.12 | \$ | 2 decimals |
| CTD choice | — | Bond 2 | — | — |

#### Example 6.2 (p. 139–140)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Coupon & cash | — | 12%; \$6 | % p.a.; \$ |
| Conversion factor | — | 1.6000 | ratio |
| Delivery horizon | \\(T\\) | 270 (0.7397) | days (years) |
| Coupon schedule | — | 60 ago; 122 (0.3342 yr); 305 | days (years) |
| Delivery accrual | — | 148 of 148 + 35 | days |
| Flat rate (cont.) | \\(r\\) | 10% | % p.a. |
| Quoted bond price | — | \$115 | \$ |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Cash bond price | \\(S_0\\) | 116.978 | \$ | 3 decimals |
| Coupon PV | \\(I\\) | 5.803 | \$ | 3 decimals |
| Cash futures (12% bond) | \\(F_0\\) | 119.711 | \$ | 3 decimals |
| Quoted futures (12% bond) | — | 114.859 | \$ | 3 decimals |
| T-bond futures quote | — | 71.79 | \$ | 2 decimals |

#### Example 6.3 (p. 142)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Principal | — | \$100 million | \$ |
| Sept. quote | — | 96.50 | points |
| Locked vs. actual rate | — | 3.5% vs. 2.6% | % p.a. |
| Initial contracts | — | 100 | contracts |
| Final settlement | — | 97.40 | points |
| Timing factor | — | 0.9913 | ratio |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Futures gain | — | \$225,000 | \$ | integer |
| Deposit interest | — | \$650,000 | \$ | integer |
| Total interest | — | \$875,000 | \$ | integer |
| Adjusted contracts | — | 99 | contracts | nearest integer |

#### Example 6.4 (p. 143–144)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Short-rate std dev | \\(\sigma\\) | 0.012 | p.a. |
| 8-year quote | — | 94 | points |
| Horizons | \\(T_1, T_2\\) | 8, 8.25 | years |
| Futures rate (act/360, qtr) | — | 6% (1.5% / 90d) | % p.a. |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Convexity adjustment | — | 0.00475, or 0.475% (47.5 basis points) | dec / % / bps | 5 / 3 / 1 dec |
| Cont. futures rate (act/365) | — | 6.038% | % p.a. | 3 decimals |
| Forward rate (cont.) | — | 5.563% | % p.a. | 3 decimals |

#### Example 6.5 (p. 144–145)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Initial zero rate (400d) | \\(R_1\\) | 4.80% | % p.a. |
| 90d forward at 400d (91d gap) | \\(F_1\\) | 5.30% | % p.a. |
| 90d forward at 491d (98d gap) | \\(F_2\\) | 5.50% | % p.a. |
| 90d forward at 589d | \\(F_3\\) | 5.60% | % p.a. |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| 491-day zero rate | \\(R_2\\) | 0.04893, or 4.893% | dec / % | 5 / 3 decimals |
| 589-day zero rate | \\(R_3\\) | 0.04994, or 4.994% | dec / % | 5 / 3 decimals |

#### Example 6.6 (p. 146–147)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Portfolio value & duration (3m) | \\(P, D_P\\) | \$10 million; 6.80 | \$; years |
| Dec. T-bond futures quote | — | 93-02, or 93.0625 | \$ / \$100 face |
| Contract price (\$100,000 face

