### Scene 1: Pose the chapter's big question with a concrete bond-hedging situation
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Text: "Portfolio: \$10,000,000 in US government bonds"
2. Text: "Risk: What if interest rates rise over the next 3 months?"
3. Text: "Chapter 6 Question: How are interest rate futures quoted, priced, and used to hedge?"
SAY:
Imagine you manage a fund holding [SHOW 1] 10 million dollars in US government bonds. [SHOW 2] If interest rates rise over the next 3 months, the value of those bonds will fall. To protect your portfolio, you can use interest rate futures. [SHOW 3] In this chapter, we answer three practical questions: how interest rate markets count days and quote prices, how Treasury bond and Eurodollar futures are priced, and how to use them to hedge interest rate risk.
SOURCE: [Hull §6, p. 132; §6.4, p. 146]

## 6.1 Day count and quotation conventions
### Scene 2: Connect Chapter 5 futures pricing to Chapter 6's market conventions
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Chapter 5: Pricing forwards and futures from spot prices"
2. Text: "Chapter 6.1: Day count and quotation conventions (the rules behind the quotes)"
SAY:
[SHOW 1] In Chapter 5, we learned how to price forward and futures contracts from spot prices and interest rates. [SHOW 2] Before we can apply those ideas to interest rate futures, we need to understand two practical market rules: how interest is counted between two calendar dates, and how US Treasury bills and bonds are quoted.
SOURCE: [Hull §6.1, p. 132]

### Scene 3: Introduce day count conventions through a two-bond comparison
TEMPLATE: comparison_table
DEFINES: day count convention, actual/actual (in period), 30/360, actual/360
SHOW:
1. Text: "February 28, 2015 to March 1, 2015 — same coupon, same quoted price"
2. Table header: `Bond type | Day count convention | Days counted`
3. Table row 1: `US Treasury bond | actual/actual (in period) | 1 actual day`
4. Table row 2: `US corporate / municipal bond | 30/360 | 3 assumed days (29, 30, 1)`
5. Text: "US money market instruments: actual/360 (actual days divided by 360)"
SAY:
Suppose you compare a US government bond and a US corporate bond with the same coupon and quoted price [SHOW 1] between February 28, 2015, and March 1, 2015. Surprisingly, you earn about 3 times as much interest on the corporate bond. Why? [SHOW 2] Each market follows a different day count convention, the rule for counting days between dates. [SHOW 3] US Treasury bonds use actual/actual (in period), counting 1 real calendar day. [SHOW 4] Corporate bonds use 30/360, pretending every month has 30 days—so February 28 to March 1 counts as 3 days. [SHOW 5] US money market instruments use actual/360, counting real days over a 360-day year.
SOURCE: [Hull §6.1, p. 132–133]

### Scene 4: Calculate accrued interest from March 1 to July 3 under both conventions
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "\$100 principal, 8% coupon (\$4 paid March 1 and September 1); period: March 1 to July 3"
2. ```latex
\text{Interest earned} = \frac{\text{Number of days between dates}}{\text{Number of days in reference period}} \times \text{Interest earned in reference period}
```
3. ```latex
\text{Treasury (actual/actual)}: \frac{124}{184} \times 4 = 2.6957
```
4. ```latex
\text{Corporate (30/360)}: \frac{122}{180} \times 4 = 2.7111
```
SAY:
Let us calculate the interest on a 100-dollar bond paying an 8% coupon, or 4 dollars every 6 months, [SHOW 1] from March 1 to July 3. [SHOW 2] We multiply the full 6-month coupon by the fraction of the period that has elapsed. [SHOW 3] For a Treasury bond using actual/actual, there are 124 real days out of 184 real days in the coupon period, giving 2.6957 dollars. [SHOW 4] For a corporate bond using 30/360, 4 months of 30 days plus 2 days equals 122 days out of 180, giving 2.7111 dollars.
SOURCE: [Hull §6.1, p. 132–133]

### Scene 5: Explain US Treasury bill discount-rate quotations
TEMPLATE: formula_derivation
DEFINES: discount rate, P, Y, n
SHOW:
1. Text: "91-day US Treasury bill quoted at 8 (face value \$100)"
2. ```latex
P = \frac{360}{n}(100 - Y)
```
3. ```latex
\text{90-day T-bill with } Y = 99: \quad P = \frac{360}{90}(100 - 99) = 4
```
4. Text: "91-day T-bill quoted at 8: Interest = \$100 × 0.08 × 91/360 = \$2.0222 (true 91-day rate = 2.064%)"
SAY:
Short-term US Treasury bills pay no coupons and are quoted using a [SHOW 1] discount rate, which states annualized interest as a percentage of final face value over a 360-day year. [SHOW 2] Here, P is the quoted discount rate, Y is the cash price per 100 dollars of face value, and n is the remaining days to maturity. [SHOW 3] For a 90-day bill with a cash price of 99, 360 divided by 90 times 100 minus 99 gives a quote of 4. [SHOW 4] For a 91-day bill quoted at 8, the interest is 2.0222 dollars on a 97.9778-dollar purchase price, a true 91-day return of 2.064%.
SOURCE: [Hull §6.1, p. 134]

### Scene 6: Distinguish clean and dirty prices for US Treasury bonds
TEMPLATE: worked_example
DEFINES: clean price, accrued interest, dirty price
SHOW:
1. Text: "March 5, 2015: 11% US Treasury bond (coupons \$5.50 on Jan 10 & Jul 10), quoted at 95-16 (\$95.50)"
2. ```latex
\text{Cash price} = \text{Quoted price} + \text{Accrued interest since last coupon date}
```
3. ```latex
\text{Accrued interest} = \frac{54}{181} \times \$5.50 = \$1.64
```
4. ```latex
\text{Cash price} = \$95.50 + \$1.64 = \$97.14 \quad (\$97,140 \text{ per } \$100,000 \text{ face value})
```
SAY:
US Treasury bonds are quoted in dollars and thirty-seconds per 100 dollars of face value. [SHOW 1] A quote of 95-16 means 95 and 16 thirty-seconds, or 95.50 dollars. This quoted price is the clean price. [SHOW 2] To find the dirty price—the cash price you actually pay—you add accrued interest earned since the last coupon. [SHOW 3] From January 10 to March 5 is 54 actual days out of 181 days in the coupon period, so accrued interest is 54 over 181 times 5.50 dollars, or 1.64 dollars. [SHOW 4] Adding 95.50 and 1.64 gives a cash price of 97.14 dollars, or 97,140 dollars for a 100,000-dollar bond.
SOURCE: [Hull §6.1, p. 134–135]

### Scene 7: Correct common misunderstandings about Treasury quotes
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Misconception: A T-bill quote of 8 means an 8% annual return on cash invested, and a T-bond quote of 95-16 is the cash you pay."
2. Text: "Correction: T-bill quotes are discount rates on face value over 360 days; T-bond quotes are clean prices excluding accrued interest."
SAY:
[SHOW 1] Beginners often assume a Treasury bill quote of 8 means an 8% annual return on the cash they invest, and that a Treasury bond quote of 95-16 is the exact cash price they pay. [SHOW 2] Both are traps. The Treasury bill quote is a discount rate on face value over 360 days, not a return on purchase price. And the Treasury bond quote is only the clean price; the buyer must still add accrued interest to get the cash price.
SOURCE: [Hull §6.1, p. 134–135]

### Scene 8: Recap day count and quotation conventions
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "Day counts: actual/actual (US Treasuries), 30/360 (US corporates), actual/360 (US money markets)"
2. Text: "T-bills: quoted on a 360-day discount-rate basis"
3. Text: "T-bonds: quoted in 32nds (clean price); cash price = clean price + accrued interest"
SAY:
To recap Section 6.1: [SHOW 1] US Treasury bonds count actual days over the actual coupon period, corporate bonds use 30/360, and money market instruments use actual/360. [SHOW 2] Treasury bills are quoted as discount rates on face value. [SHOW 3] Treasury bonds are quoted in thirty-seconds as clean prices, and you add accrued interest to find the cash price paid at settlement.
SOURCE: [Hull §6.1, p. 132–135]

## 6.2 Treasury bond futures
### Scene 9: Bridge from Treasury bond quotes to Treasury bond futures
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "6.1: Clean price, dirty price, and actual/actual accrued interest"
2. Text: "6.2: Treasury bond futures — delivery rules, conversion factors, and futures pricing"
SAY:
[SHOW 1] Now that we know how Treasury bonds are quoted and how accrued interest works, [SHOW 2] we can turn to Treasury bond futures. In this section, we see how the exchange handles contracts where the seller can deliver many different bonds, how the cheapest-to-deliver bond is chosen, and how to price the futures contract.
SOURCE: [Hull §6.2, p. 135–136]

### Scene 10: Explain Treasury bond futures, conversion factors, and the invoice price
TEMPLATE: definition_card
DEFINES: Treasury bond futures, conversion factor
SHOW:
1. Text: "Treasury bond futures: \$100,000 face value; short party delivers any US Treasury bond with 15–25 years to maturity"
2. Text: "Conversion factor: bond value per \$1 face value assuming a 6% semiannual yield"
3. ```latex
\text{Cash received} = (\text{Most recent settlement price} \times \text{Conversion factor}) + \text{Accrued interest}
```
4. ```latex
(1.3800 \times 90.00) + 3.00 = \$127.20 \quad (\$127,200 \text{ per } \$100,000 \text{ contract})
```
SAY:
[SHOW 1] In a CME Group Treasury bond futures contract, the seller—the short party—can deliver any US Treasury bond with 15 to 25 years to maturity on the first day of the delivery month. [SHOW 2] Because eligible bonds have different coupons, the exchange assigns each bond a conversion factor—its theoretical price per dollar of principal if all yields were 6% compounded semiannually. [SHOW 3] At delivery, the buyer pays the settlement price times the conversion factor, plus accrued interest. [SHOW 4] With a settlement price of 90.00, a conversion factor of 1.3800, and 3.00 dollars of accrued interest, the invoice price is 127.20 dollars per 100 face value, or 127,200 dollars per contract.
SOURCE: [Hull §6.2, p. 135–137]

### Scene 11: Find the cheapest-to-deliver bond (Example 6.1)
TEMPLATE: worked_example
DEFINES: cheapest-to-deliver (CTD) bond
SHOW:
1. Text: "Settlement price = 93-08 (93.25). Cost = Quoted bond price − (93.25 × Conversion factor)"
2. Table header: `Bond | Quoted price ($) | Conversion factor | Delivery cost ($)`
3. Table row 1: `1 | 99.50 | 1.0382 | 99.50 − (93.25 × 1.0382) = $2.69`
4. Table row 2: `2 | 143.50 | 1.5188 | 143.50 − (93.25 × 1.5188) = $1.87 (CTD)`
5. Table row 3: `3 | 119.75 | 1.2615 | 119.75 − (93.25 × 1.2615) = $2.12`
SAY:
Because actual market yields are rarely 6%, conversion factors do not make all bonds equally attractive to deliver. [SHOW 1] When the settlement price is 93-08, or 93.25, the short party compares the quoted market cost of buying each bond against the futures revenue it receives. [SHOW 2] Let us check three eligible bonds. [SHOW 3] Bond 1 costs 2.69 dollars to deliver. [SHOW 4] Bond 2 costs only 1.87 dollars. [SHOW 5] Bond 3 costs 2.12 dollars. Because Bond 2 has the lowest delivery cost, it is the cheapest-to-deliver, or CTD, bond.
SOURCE: [Hull §6.2, p. 137–138]

### Scene 12: Explain delivery timing options and the wild card play
TEMPLATE: concept_card
DEFINES: wild card play
SHOW:
1. Text: "Short party chooses which day in the delivery month to deliver"
2. Text: "Wild card play: 2:00 p.m. Chicago settlement price vs. spot trading until 3:45 p.m."
3. Text: "Result: Delivery options benefit the short party and lower the futures price"
SAY:
Beyond choosing which bond to deliver, the short party holds valuable timing options. [SHOW 1] It can choose any business day in the delivery month to make delivery. [SHOW 2] It also holds the wild card play: futures trading ends at 2:00 p.m. Chicago time, locking in the settlement price, while spot Treasury bonds keep trading. If bond prices drop before 3:45 p.m., the short party can issue a delivery notice at the 2:00 p.m. price and buy the bond cheaper in the spot market. [SHOW 3] Because these options favor the short party, they push the futures price down.
SOURCE: [Hull §6.2, p. 138–139]

### Scene 13: Introduce the theoretical Treasury bond futures pricing formula
TEMPLATE: formula_derivation
DEFINES: F_0, S_0, I, r, T
SHOW:
1. Text: "Pricing a T-bond futures contract from the CTD bond (known cash income)"
2. ```latex
F_0 = (S_0 - I)e^{rT}
```
3. Text: "Convert clean spot price to cash price S_0 → apply Eq. (6.1) → subtract delivery accrued interest → divide by conversion factor"
SAY:
[SHOW 1] Once we know the cheapest-to-deliver bond and the delivery date, we can price the Treasury bond futures contract just like any asset paying known cash income. [SHOW 2] Equation 6.1 sets the theoretical cash futures price F0 equal to the current cash spot price S0 minus the present value of coupons I, grown at the continuously compounded risk-free rate r over the time to delivery T. [SHOW 3] In practice, we start from the bond's clean price, add accrued interest to get S0, compute F0, subtract delivery-date accrued interest, and divide by the conversion factor.
SOURCE: [Hull §6.2, p. 138–140]

### Scene 14: Price a Treasury bond futures contract step by step (Example 6.2)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "CTD bond: 12% coupon (\$6 semiannual), CF = 1.6000, quoted = \$115, r = 10%, delivery in 270 days (0.7397 yr)"
2. ```latex
S_0 = 115 + 6 \times \frac{60}{60 + 122} = 116.978 \quad \text{and} \quad I = 6e^{-0.1 \times 0.3342} = 5.803
```
3. ```latex
F_0 = (116.978 - 5.803)e^{0.1 \times 0.7397} = 119.711
```
4. ```latex
\text{Quoted futures on 12\% bond} = 119.711 - 6 \times \frac{148}{148 + 35} = 114.859
```
5. ```latex
\text{Quoted T-bond futures price} = \frac{114.859}{1.6000} = 71.79
```
SAY:
Let us walk through Example 6.2. [SHOW 1] The CTD bond pays a 12% coupon, has a conversion factor of 1.6000, trades at 115 dollars clean, and delivery is in 270 days at a 10% flat rate. [SHOW 2] With 60 days since the last coupon and 122 days to the next, the cash spot price S0 is 116.978, and the present value of the next 6-dollar coupon is 5.803. [SHOW 3] Applying Equation 6.1 gives a cash futures price of 119.711. [SHOW 4] Subtracting 148 days of accrued interest at delivery leaves 114.859. [SHOW 5] Dividing by 1.6000 gives a quoted Treasury bond futures price of 71.79.
SOURCE: [Hull §6.2, p. 139–140]

### Scene 15: Correct common misunderstandings about conversion factors and futures pricing
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Misconception: Conversion factors make every deliverable bond equally profitable, and clean prices go straight into Eq. (6.1)."
2. Text: "Correction: When yields differ from 6%, one bond is cheapest to deliver; Eq. (6.1) requires cash (dirty) prices."
SAY:
[SHOW 1] A common mistake is thinking conversion factors eliminate all differences between deliverable bonds, or plugging clean quoted prices directly into Equation 6.1. [SHOW 2] In reality, conversion factors are fixed at a 6% yield, so whenever market yields differ from 6%, one bond stands out as cheapest to deliver. And Equation 6.1 always requires cash prices—adding accrued interest at the start, subtracting it at delivery, and dividing by the conversion factor at the end.
SOURCE: [Hull §6.2, p. 137–140]

### Scene 16: Recap Treasury bond futures and preview Eurodollar futures
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "T-bond futures: \$100,000 face value; short party delivers CTD bond"
2. Text: "Invoice price = (Settlement price × Conversion factor) + Accrued interest"
3. Text: "Next (6.3): Short-term Eurodollar futures and extending the LIBOR zero curve"
SAY:
To recap Section 6.2: [SHOW 1] Treasury bond futures let the short party choose which eligible bond to deliver, typically the cheapest-to-deliver bond, [SHOW 2] with the buyer paying the settlement price times the conversion factor plus accrued interest. [SHOW 3] Next, in Section 6.3, we shift from long-term Treasury bond futures to short-term Eurodollar futures and see how they extend the LIBOR zero curve.
SOURCE: [Hull §6.2, p. 135–140]
## 6.3 Eurodollar futures
### Scene 17: Bridge from Treasury bond futures to short-term Eurodollar futures
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "6.2: Treasury bond futures — long-term bonds (15–25 years)"
2. Text: "6.3: Eurodollar futures — short-term 3-month interest rates up to 10 years out"
SAY:
[SHOW 1] In Section 6.2, we saw how Treasury bond futures work for long-term government bonds. [SHOW 2] Now we shift to the short end of the yield curve: three-month Eurodollar futures, the most popular interest rate futures contract in the United States. We will see how they are quoted, how they lock in short-term rates, and how to adjust them to extend the LIBOR zero curve.
SOURCE: [Hull §6.3, p. 140]

### Scene 18: Define Eurodollar futures, basis points, and the contract price formula
TEMPLATE: definition_card
DEFINES: Eurodollar, Eurodollar interest rate, Eurodollar futures contract, basis point, Q
SHOW:
1. Text: "Eurodollar: a US dollar deposited in a bank outside the United States; Eurodollar rate ≈ LIBOR"
2. Text: "Eurodollar futures contract: \$1,000,000 principal, 3-month rate, settles at 100 − R"
3. ```latex
\text{Contract price} = 10{,}000\bigl[100 - 0.25(100 - Q)\bigr]
```
4. Text: "1 basis point (0.01) move in Q = \$25 gain or loss per contract"
SAY:
[SHOW 1] A Eurodollar is a US dollar deposited in a bank outside the United States, and the Eurodollar interest rate is essentially LIBOR. [SHOW 2] The CME Group's three-month Eurodollar futures contract covers 1,000,000 dollars of principal and settles at 100 minus the 3-month rate, so futures prices move opposite to interest rates. [SHOW 3] In Equation 6.2, Q is the quoted futures price, and multiplying 10,000 by 100 minus 0.25 times 100 minus Q converts the quote into the dollar contract price. [SHOW 4] Every 1-basis-point move—0.01 in Q—equals 25 dollars per contract.
SOURCE: [Hull §6.3, p. 140–141]

### Scene 19: Lock in a 3-month investment rate using Eurodollar futures (Example 6.3)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "Plan: Invest \$100,000,000 for 3 months starting in September; Sept. quote = 96.50 (3.5%)"
2. Text: "Action: Buy 100 contracts (timing-adjusted: 100 × 0.9913 = 99 contracts)"
3. Text: "Outcome if rate falls to 2.6% (settlement = 97.40): +90 basis points"
4. ```latex
\text{Futures gain} = 100 \times \$25 \times (9{,}740 - 9{,}650) = \$225{,}000
```
5. ```latex
\text{Total cash} = \$650{,}000 \text{ (interest)} + \$225{,}000 \text{ (futures)} = \$875{,}000 \text{ (3.5\%)}
```
SAY:
Suppose you will invest [SHOW 1] 100 million dollars for 3 months starting in September, when the Eurodollar quote is 96.50, implying a 3.5% rate. [SHOW 2] You buy 100 contracts—or 99 after a 0.9913 timing adjustment because futures settle 3 months before interest is paid. [SHOW 3] If the rate drops to 2.6%, the quote rises 90 basis points to 97.40. [SHOW 4] Your 100 contracts gain 225,000 dollars, [SHOW 5] which adds to 650,000 dollars of deposit interest for a total of 875,000 dollars—locking in 3.5%.
SOURCE: [Hull §6.3, p. 142]

### Scene 20: Apply the convexity adjustment to long-dated Eurodollar futures (Example 6.4)
TEMPLATE: formula_derivation
DEFINES: convexity adjustment, \sigma, T_1, T_2
SHOW:
1. Text: "Beyond 1 year: Eurodollar futures rate > forward rate (due to daily settlement & timing at T_1 vs. T_2)"
2. ```latex
\text{Forward rate} = \text{Futures rate} - \frac{1}{2}\sigma^2 T_1 T_2
```
3. ```latex
\text{Example 6.4: } \frac{1}{2} \times 0.012^2 \times 8 \times 8.25 = 0.00475 \text{ (0.475\% or 47.5 basis points)}
```
4. ```latex
\text{Quote } 94 \rightarrow 6.038\% \text{ (cont., act/365)} \quad \Rightarrow \quad 6.038 - 0.475 = 5.563\%
```
SAY:
[SHOW 1] Beyond 1 year, Eurodollar futures rates sit above forward rates because futures are settled daily and settle at the start of the 3-month period, T1, rather than the end, T2. [SHOW 2] Equation 6.3 subtracts a convexity adjustment, where sigma is the 1-year standard deviation of short-rate changes. [SHOW 3] In Example 6.4, with sigma equal to 0.012, T1 equal to 8 years, and T2 equal to 8.25 years, the adjustment is 0.475%, or 47.5 basis points. [SHOW 4] Converting a quote of 94 to 6.038% continuous compounding and subtracting 0.475% gives a 5.563% forward rate.
SOURCE: [Hull §6.3, p. 142–144]

### Scene 21: Extend the LIBOR zero curve with convexity-adjusted forward rates (Example 6.5)
TEMPLATE: worked_example
DEFINES: F_i, R_i
SHOW:
1. Text: "400-day LIBOR zero rate = 4.80%; forward rates: 5.30% (days 400–491), 5.50% (days 491–589)"
2. ```latex
R_{i+1} = \frac{F_i(T_{i+1} - T_i) + R_i T_i}{T_{i+1}}
```
3. ```latex
R_2 \text{ (491 days)} = \frac{0.053 \times 91 + 0.048 \times 400}{491} = 0.04893 \text{ (4.893\%)}
```
4. ```latex
R_3 \text{ (589 days)} = \frac{0.055 \times 98 + 0.04893 \times 491}{589} = 0.04994 \text{ (4.994\%)}
```
SAY:
Once we have convexity-adjusted forward rates, we can extend the LIBOR zero curve beyond 1 year. [SHOW 1] In Example 6.5, the 400-day zero rate is 4.80%, and the next two forward rates are 5.30% and 5.50%. [SHOW 2] Equation 6.4 computes the next zero rate R_{i+1} as a time-weighted average of the prior zero rate R_i and the forward rate F_i. [SHOW 3] For 491 days, weighting 0.053 over 91 days with 0.048 over 400 days gives 4.893%. [SHOW 4] Repeating for 589 days gives 4.994%.
SOURCE: [Hull §6.3, p. 144–145]

### Scene 22: Correct the belief that Eurodollar futures rates equal forward rates at all maturities
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Misconception: 100 − Q is always the forward LIBOR rate for bootstrapping the zero curve."
2. Text: "Correction: Beyond 1 year, convert to continuous compounding (actual/365) and subtract the convexity adjustment."
SAY:
[SHOW 1] A frequent mistake is treating 100 minus the Eurodollar quote directly as a forward LIBOR rate at every maturity. [SHOW 2] While that works reasonably well up to 1 year, long-dated contracts require converting the rate to continuous compounding on an actual/365 basis and subtracting the convexity adjustment. By 10 years, that adjustment reaches 73.8 basis points when sigma is 0.012.
SOURCE: [Hull §6.3, p. 142–144]

### Scene 23: Recap Eurodollar futures and preview duration-based hedging
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "Eurodollar futures: \$1,000,000 principal, 1 basis point = \$25 per contract"
2. Text: "Long maturities: subtract convexity adjustment before bootstrapping the LIBOR zero curve"
3. Text: "Next (6.4): Using duration to hedge bond portfolios with interest rate futures"
SAY:
To recap Section 6.3: [SHOW 1] Eurodollar futures track 3-month LIBOR on 1,000,000 dollars, with each basis point worth 25 dollars. [SHOW 2] For maturities past 1 year, we apply a convexity adjustment before extending the LIBOR zero curve. [SHOW 3] Next, in Section 6.4, we see how to choose the exact number of futures contracts to hedge a bond portfolio.
SOURCE: [Hull §6.3, p. 140–145]

## 6.4 Duration-based hedging strategies using futures
### Scene 24: Bridge from interest rate futures contracts to duration-based hedging
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "6.2–6.3: Treasury bond futures and Eurodollar futures mechanics"
2. Text: "6.4: Duration-based hedging — how many contracts offset a portfolio's rate risk?"
SAY:
[SHOW 1] We now understand both long-term Treasury bond futures and short-term Eurodollar futures. [SHOW 2] Section 6.4 puts them to work: if you hold a bond portfolio, how many futures contracts should you trade—and in which direction—to protect it against interest rate changes?
SOURCE: [Hull §6.4, p. 145–146]

### Scene 25: Derive the duration-based hedge ratio and direction rule
TEMPLATE: formula_derivation
DEFINES: duration-based hedge ratio, N^*, P, D_P, V_F, D_F, \Delta y
SHOW:
1. Text: "Small parallel yield shift \Delta y:  \Delta P = -P D_P \Delta y   and   \Delta V_F = -V_F D_F \Delta y"
2. ```latex
N^* = \frac{P D_P}{V_F D_F}
```
3. Text: "Rates and futures prices move in opposite directions: hurt by rising rates → short futures; hurt by falling rates → long futures"
SAY:
Matching dollar values fails when your portfolio and the futures contract have different sensitivities to interest rates. [SHOW 1] For a small parallel shift delta y across all maturities, the portfolio's value change depends on its value P and duration D_P, while one futures contract's change depends on its price V_F and the underlying asset's duration D_F. [SHOW 2] Setting them equal gives Equation 6.5, the duration-based hedge ratio N*, which makes the combined position's duration zero. [SHOW 3] Because rates and futures prices move oppositely, bondholders hurt by rising rates take a short futures position, while investors hurt by falling rates go long.
SOURCE: [Hull §6.4, p. 145–146]

### Scene 26: Hedge a \$10 million bond portfolio with T-bond futures (Example 6.6)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "Portfolio: P = \$10,000,000, D_P = 6.80 years (in 3 months)"
2. Text: "Dec. T-bond futures: 93-02 (93.0625) → V_F = \$93,062.50; CTD bond D_F = 9.20 years"
3. ```latex
N^* = \frac{10{,}000{,}000 \times 6.80}{93{,}062.50 \times 9.20} = 79.42
```
4. Text: "Hedge action: Short 79 T-bond futures contracts"
SAY:
Let us apply Equation 6.5 in Example 6.6. [SHOW 1] On August 2, a fund manager holds 10 million dollars in government bonds with a duration of 6.80 years in 3 months. [SHOW 2] December Treasury bond futures trade at 93-02, making one 100,000-dollar contract worth 93,062.50 dollars, and the cheapest-to-deliver bond has a duration of 9.20 years. [SHOW 3] Multiplying 10,000,000 by 6.80 and dividing by 93,062.50 times 9.20 gives 79.42. [SHOW 4] Rounding to the nearest whole contract, the manager shorts 79 contracts.
SOURCE: [Hull §6.4, p. 146–147]

### Scene 27: Correct the belief that duration-based hedging covers all yield curve moves
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Misconception: A duration-based hedge protects a portfolio against any interest rate change."
2. Text: "Correction: Equation (6.5) assumes only small parallel shifts; nonparallel shifts can cause hedge error."
SAY:
[SHOW 1] It is tempting to assume that once N* is set, the portfolio is safe from any interest rate move. [SHOW 2] In fact, Equation 6.5 assumes only small parallel shifts in the yield curve. In practice, short-term rates are usually more volatile than long-term rates, so if the CTD bond's duration differs sharply from the portfolio's, nonparallel shifts can cause the hedge to underperform.
SOURCE: [Hull §6.4, p. 145–147; Summary, p. 148]

### Scene 28: Recap duration-based hedging and preview asset–liability portfolios
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "Duration-based hedge ratio: N* = (P × D_P) / (V_F × D_F)"
2. Text: "Short futures if hurt by rising rates; long futures if hurt by falling rates"
3. Text: "Next (6.5): Hedging portfolios of assets and liabilities"
SAY:
To recap Section 6.4: [SHOW 1] the duration-based hedge ratio scales the number of futures contracts by both dollar value and duration, [SHOW 2] using a short position when rising rates hurt you and a long position when falling rates hurt you. [SHOW 3] Next, in Section 6.5, we apply duration matching to a bank's full balance sheet of assets and liabilities.
SOURCE: [Hull §6.4, p. 145–147]

## 6.5 Hedging portfolios of assets and liabilities
### Scene 29: Bridge from single-portfolio futures hedging to balance-sheet hedging
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "6.4: Hedging a single bond portfolio with futures"
2. Text: "6.5: Hedging portfolios of assets and liabilities (duration matching and its limits)"
SAY:
[SHOW 1] In Section 6.4, we hedged a single bond portfolio using futures. [SHOW 2] Financial institutions like banks face a two-sided problem: they hold assets such as loans and bonds while owing liabilities such as deposits. Section 6.5 explains how duration matching works across both sides—and why banks must go beyond it.
SOURCE: [Hull §6.5, p. 147]

### Scene 30: Define duration matching, portfolio immunization, and nonparallel shifts
TEMPLATE: definition_card
DEFINES: duration matching, portfolio immunization, nonparallel shift
SHOW:
1. Text: "Liabilities act like short bond positions: rising rates lower both asset values and liability values"
2. ```latex
D_{\text{assets}} = D_{\text{liabilities}} \quad \Longleftrightarrow \quad D_{\text{net}} = 0
```
3. Text: "Duration matching (portfolio immunization) shields against small parallel shifts—not nonparallel shifts"
SAY:
[SHOW 1] For a bank, a liability behaves like a short position in a bond: when interest rates rise, the value of assets falls, but the present value of liabilities also falls. [SHOW 2] Duration matching—also called portfolio immunization—sets the average duration of assets equal to the average duration of liabilities so the net duration is zero. [SHOW 3] This protects the institution against small parallel shifts, but leaves it exposed to nonparallel shifts, where short-term and long-term rates move differently.
SOURCE: [Hull §6.5, p. 147]

### Scene 31: Illustrate duration matching and introduce bucketed GAP management
TEMPLATE: concept_card
DEFINES: ALM (Asset–Liability Management), GAP management
SHOW:
1. Text: "HYPOTHETICAL: \$100,000,000 assets (duration 4 yr) vs. \$100,000,000 liabilities (duration 4 yr)"
2. Text: "Parallel +0.10% shift: assets drop ~\$400,000, liabilities drop ~\$400,000 (net ≈ 0)"
3. Text: "ALM & GAP management: split zero curve into buckets (0–1 mo, 1–3 mo, …) and test each bucket"
SAY:
[SHOW 1] Suppose a bank holds 100 million dollars of assets and owes 100 million dollars of liabilities, both with a duration of 4 years. [SHOW 2] If all rates rise together by 0.10%, both sides drop by about 400,000 dollars and cancel out. [SHOW 3] Because real yield curves twist, banks' asset–liability management, or ALM, committees go further with GAP management: they divide the zero curve into maturity buckets—such as 0 to 1 month and 1 to 3 months—and test each bucket independently, hedging mismatches with rate changes or derivatives.
SOURCE: [HYPOTHETICAL; Hull §6.4, p. 147; §6.5, p. 147]

### Scene 32: Correct the belief that duration matching eliminates all interest rate risk
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Misconception: Matching asset and liability durations completely eliminates interest rate risk."
2. Text: "Correction: It only immunizes against small parallel shifts; short-term rates are more volatile and imperfectly correlated with long-term rates."
SAY:
[SHOW 1] Matching asset and liability durations does not make a balance sheet completely risk-free. [SHOW 2] Because short-term rates are typically more volatile than long-term rates, are not perfectly correlated with them, and can even move in the opposite direction, nonparallel shifts can still create losses. Duration matching is only a first step before bucketed GAP management.
SOURCE: [Hull §6.5, p. 147]

### Scene 33: Recap Section 6.5 and wrap up Chapter 6
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "Chapter 6.1–6.2: Day counts, Treasury quotes, and T-bond futures (CTD & Eq. 6.1)"
2. Text: "Chapter 6.3: Eurodollar futures (\$25/bp) and convexity adjustments"
3. Text: "Chapter 6.4–6.5: Duration-based hedging, duration matching, and GAP management"
4. Text: "Next (Chapter 7): Interest rate swaps"
SAY:
To wrap up Chapter 6: [SHOW 1] we covered day count and quotation conventions, along with Treasury bond futures and cheapest-to-deliver pricing. [SHOW 2] We explored Eurodollar futures and how convexity adjustments extend the LIBOR zero curve. [SHOW 3] Finally, we used duration-based hedging and duration matching—supported by GAP management—to manage interest rate risk. [SHOW 4] In Chapter 7, we turn to another major tool for managing interest rate exposure: swaps.
SOURCE: [Hull §6.1–6.5, p. 132–148]
All five sections of **Chapter 6: Interest rate futures** (6.1 through 6.5) are already complete in the narration script, ending at **Scene 33** (the Chapter 6 recap and transition to Chapter 7).

How would you like to proceed?
1. **Add end-of-chapter review scenes** from Chapter 6's **Summary** and **Practice questions** (in the same scene format).
2. **Finish the Chapter 6 Fact register** (which was cut off at Example 6.6 in the earlier turn, and also needs Table 6.1, Table 6.2, the convexity adjustment table, and other numeric facts).
3. **Move on to Chapter 7: Swaps** (starting with the Chapter overview).
## Chapter 6 Summary and Practice Review
### Scene 34: Review the three key pillars of Chapter 6
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "1. T-bond futures: 3 short-party delivery options reduce the futures price"
2. Text: "2. Eurodollar futures: 3-month LIBOR 2 days before 3rd Wednesday; convexity adjustment for long maturities"
3. Text: "3. Duration hedging: protects against small parallel yield curve shifts"
SAY:
Before moving to Chapter 7, let us review the three pillars of Chapter 6 [SHOW 1]. First, in Treasury bond futures, the short party holds three delivery options: choosing the delivery day, choosing which bond to deliver, and issuing a late delivery notice at the 2:00 p.m. settlement price. All three options reduce the futures price [SHOW 2]. Second, Eurodollar futures lock in 3-month LIBOR two days before the third Wednesday of the delivery month, and long-dated contracts need a convexity adjustment before extending the LIBOR zero curve [SHOW 3]. Third, duration lets us size futures hedges against small parallel shifts.
SOURCE: [Hull §6 Summary, p. 147–148]

### Scene 35: Practice check on Eurodollar futures gains (Practice Question 6.4)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "Practice Question 6.4: Long 2 Eurodollar futures contracts; quote rises from 96.76 to 96.82"
2. ```latex
96.82 - 96.76 = 0.06 \quad (6 \text{ basis points})
```
3. ```latex
\text{Gain} = 2 \times 6 \times \$25 = \$300
```
SAY:
Let us test these tools on two practice problems from the book [SHOW 1]. In Practice Question 6.4, an investor is long 2 Eurodollar futures contracts, and the quoted price rises from 96.76 to 96.82 [SHOW 2]. Subtracting 96.76 from 96.82 gives an increase of 0.06, which is 6 basis points [SHOW 3]. Since a long position gains 25 dollars per contract for every 1-basis-point increase, 2 contracts times 6 basis points times 25 dollars equals a 300-dollar gain.
SOURCE: [Hull §6 Practice Questions, Q6.4, p. 148]

### Scene 36: Practice check on extending the LIBOR zero curve (Practice Question 6.6)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "Practice Question 6.6: 350-day LIBOR zero rate = 3%; 90-day forward rate from 350 to 440 days = 3.2%"
2. ```latex
R_{i+1} = \frac{F_i(T_{i+1} - T_i) + R_i T_i}{T_{i+1}}
```
3. ```latex
R_{440} = \frac{0.032 \times (440 - 350) + 0.03 \times 350}{440} = \frac{2.88 + 10.50}{440} = 0.030409 \text{ (3.041\%)}
```
SAY:
Next, in Practice Question 6.6, [SHOW 1] the 350-day LIBOR zero rate is 3% with continuous compounding, and a Eurodollar futures contract maturing in 350 days gives a 90-day forward rate of 3.2% [SHOW 2]. Applying Equation 6.4, we take the time-weighted average of the existing zero rate and the new forward rate [SHOW 3]. Multiplying 0.032 by 90 days gives 2.88, multiplying 0.03 by 350 days gives 10.50, and dividing the sum by 440 days gives an estimated 440-day zero rate of 3.041%.
SOURCE: [Hull §6.3, Eq. (6.4), p. 144; Practice Questions, Q6.6, p. 148]

### Scene 37: Preview Chapter 7 (Swaps)
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Completed: Chapter 6 — Interest rate futures, day counts, CTD bonds, Eurodollar curves, duration hedging"
2. Text: "Up next: Chapter 7 — Swaps (exchanging fixed and floating cash flows)"
SAY:
[SHOW 1] You now have a complete toolkit for interest rate futures, from day count conventions and Treasury bond delivery rules to Eurodollar convexity adjustments and duration-based hedging [SHOW 2]. In Chapter 7, we build directly on these day count rules and LIBOR zero curves to explore one of the largest over-the-counter derivatives markets in the world: interest rate and currency swaps.
SOURCE: [Hull §6, p. 132–148; §7, p. 152, 158, 166]
### Scene 38: Pose Chapter 7's big question with a concrete corporate borrowing situation
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Text: "Microsoft: borrowed \$100,000,000 at a floating rate (LIBOR + 0.1%) — wants a fixed rate"
2. Text: "Intel: borrowed \$100,000,000 at a fixed rate (5.2%) — wants a floating rate"
3. Text: "Chapter 7 Question: How do swaps let two companies exchange cash flows to transform assets, liabilities, and currencies?"
SAY:
Suppose [SHOW 1] Microsoft has borrowed 100 million dollars at a floating rate linked to LIBOR, but would rather pay a predictable fixed rate. Meanwhile, [SHOW 2] Intel has borrowed 100 million dollars at a fixed rate of 5.2%, but would rather pay a floating rate. Instead of refinancing their loans, they can sign a swap. [SHOW 3] In Chapter 7, we learn how interest rate and currency swaps work, how banks quote and value them, and what credit risks they create.
SOURCE: [Hull §7, p. 152; §7.1, p. 155–156]

## 7.1 Mechanics of interest rate swaps
### Scene 39: Connect Chapter 6's futures and Chapter 4's FRAs to swaps
TEMPLATE: roadmap
DEFINES: swap, plain vanilla interest rate swap
SHOW:
1. Text: "Chapter 6: Interest rate futures — single-period rate locks"
2. Text: "Chapter 7.1: A swap — an over-the-counter agreement to exchange cash flows on several future dates"
3. Text: "Plain vanilla interest rate swap: fixed rate exchanged for LIBOR on a notional principal"
SAY:
[SHOW 1] In Chapter 6, we saw how futures lock in interest rates for a single future period. [SHOW 2] A swap extends that idea: it is an over-the-counter agreement between two companies to exchange cash flows on several future dates. [SHOW 3] In the most common version—a plain vanilla interest rate swap—one company pays a predetermined fixed rate on a notional principal and receives a floating rate, usually LIBOR, on the same principal.
SOURCE: [Hull §7, p. 152; §7.1, p. 153]

### Scene 40: Walk through the Microsoft–Intel 3-year swap cash flows (Table 7.1)
TEMPLATE: cashflow_timeline
DEFINES: notional principal, fixed-rate payer, floating-rate payer
SHOW:
1. Text: "3-year swap (March 5, 2014): Notional principal = \$100,000,000; Microsoft pays 5% fixed (\$2.50M every 6 months)"
2. Text: "Sept. 5, 2014 (6m LIBOR on Mar. 5 = 4.20%): Intel pays 0.5 × 0.042 × \$100M = \$2.10M → Net: Microsoft pays \$0.40M"
3. Text: "Mar. 5, 2015 (6m LIBOR on Sept. 5 = 4.80%): Intel pays 0.5 × 0.048 × \$100M = \$2.40M → Net: Microsoft pays \$0.10M"
4. Table header: `Date | 6-month LIBOR (%) | Floating received ($M) | Fixed paid ($M) | Net cash flow ($M)`
5. Table row 1: `Sept. 5, 2015 | 5.50 | +2.65 | −2.50 | +0.15`
6. Table row 2: `Mar. 5, 2017 | — | +2.95 | −2.50 | +0.45`
SAY:
Consider a 3-year swap between Microsoft and Intel starting March 5, 2014, [SHOW 1] on a 100-million-dollar notional principal—the reference amount used only to compute interest, never exchanged. Microsoft is the fixed-rate payer at 5% per year, or 2.50 million dollars every 6 months, and Intel is the floating-rate payer at 6-month LIBOR. [SHOW 2] Each floating payment uses the LIBOR rate set 6 months earlier: 4.20% on March 5 produces 2.10 million dollars on September 5, so Microsoft pays the net difference of 0.40 million dollars. [SHOW 3] Six months later, 4.80% LIBOR means Microsoft pays 0.10 million net. [SHOW 4] Over the full 3 years, as LIBOR rises to 5.30%, [SHOW 5] 5.50%, and eventually 5.90%, [SHOW 6] the net cash flow flips in Microsoft's favor.
SOURCE: [Hull §7.1, Table 7.1, p. 153–155]

### Scene 41: Show how a swap transforms liabilities and assets
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Text: "Transforming a liability (Figure 7.2):"
2. Table header: `Company | Existing loan | Swap cash flows | Net borrowing rate`
3. Table row 1: `Microsoft | Pays LIBOR + 0.1% | Receives LIBOR, pays 5% | 5.1% fixed`
4. Table row 2: `Intel | Pays 5.2% fixed | Pays LIBOR, receives 5% | LIBOR + 0.2% floating`
5. Text: "Transforming an asset: Microsoft's 4.7% bond → LIBOR − 0.30%; Intel's LIBOR − 0.20% asset → 4.8% fixed"
SAY:
Why enter this swap? [SHOW 1] Look at how it transforms each company's debt without touching their original loans. [SHOW 2] [SHOW 3] Microsoft pays LIBOR plus 0.1% to its lenders, receives LIBOR from the swap, and pays 5% fixed—netting to a 5.1% fixed loan. [SHOW 4] Intel pays 5.2% to its lenders, pays LIBOR on the swap, and receives 5%—netting to LIBOR plus 0.2%. [SHOW 5] Swaps work the same way for investments: Microsoft can turn a 4.7% fixed bond into LIBOR minus 30 basis points, while Intel can turn a LIBOR minus 20 basis points asset into 4.8% fixed.
SOURCE: [Hull §7.1, p. 155–156]

### Scene 42: Explain the role of financial intermediaries, market makers, and Eq. (7.1)
TEMPLATE: definition_card
DEFINES: swap rate, B_{fix}, B_{fl}
SHOW:
1. Text: "Financial intermediary (Figure 7.4): earns 3–4 bps spread (0.03% × \$100M = \$30,000/yr)"
2. Text: "Swap rate: average of a market maker's bid and offer fixed rates (Table 7.3)"
3. ```latex
B_{\text{fix}} = B_{\text{fl}}
```
SAY:
[SHOW 1] In practice, Microsoft and Intel rarely deal directly; each trades with a financial intermediary that earns about 3 to 4 basis points—30,000 dollars a year on a 100-million-dollar swap—to cover its services and default risk. [SHOW 2] Large banks act as market makers, quoting bid and offer fixed rates whose average is called the swap rate. [SHOW 3] If we add a final exchange of notional principal at maturity, a swap is equivalent to exchanging a fixed-rate bond, B_fix, for a floating-rate bond, B_fl. Since a new swap at the swap rate is worth zero, Equation 7.1 tells us B_fix equals B_fl.
SOURCE: [Hull §7.1, p. 156–158]

## 7.2 Day count issues
### Scene 43: Bridge from simplified swap cash flows to real-world day counts
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "7.1: Simplified swap payments (0.5 × LIBOR × principal)"
2. Text: "7.2: Real-world day count conventions (actual/360 vs. actual/365 or 30/360)"
SAY:
[SHOW 1] In Section 7.1, we simplified every 6-month payment by multiplying the annual rate by 0.5. [SHOW 2] In Section 7.2, we bring back the day count conventions from Section 6.1 to see how actual swap payments are calculated.
SOURCE: [Hull §7.2, p. 158]

### Scene 44: Calculate exact floating and comparable fixed swap payments
TEMPLATE: worked_example
DEFINES: L, R
SHOW:
1. Text: "6-month LIBOR (US money market) uses actual/360; fixed leg usually uses actual/365 or 30/360"
2. ```latex
\text{Floating cash flow} = \frac{L R n}{360}
```
3. ```latex
\text{Mar. 5 to Sept. 5, 2014 (184 days): } \frac{184}{360} \times 100 \times 0.042 = \$2.1467\text{ million}
```
4. Text: "To compare rates: multiply 6-month LIBOR by 365/360, or fixed rate by 360/365"
SAY:
[SHOW 1] Because US 6-month LIBOR is a money market rate, it uses an actual/360 day count, whereas the fixed leg usually uses actual/365 or 30/360. [SHOW 2] Thus, a floating payment equals the principal L times the LIBOR rate R times the elapsed days n divided by 360. [SHOW 3] Between March 5 and September 5, 2014, there are 184 actual days—so at 4.2% LIBOR on 100 million dollars, the exact floating payment is 2.1467 million dollars, not 2.10 million. [SHOW 4] To compare the two sides fairly, you multiply LIBOR by 365 over 360, or the fixed rate by 360 over 365.
SOURCE: [Hull §7.2, p. 158–159]

### Scene 45: Correct the misconception that notional principal is exchanged or fixed payments are identical
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Misconception: Swap counterparties wire \$100M principal to each other, and every semiannual fixed payment is identical."
2. Text: "Correction: Interest rate swaps never exchange notional principal, and day count rules make actual payments vary slightly by period."
SAY:
[SHOW 1] Beginners sometimes picture Microsoft and Intel wiring 100 million dollars back and forth, or receiving identical fixed checks every 6 months. [SHOW 2] In reality, an interest rate swap never exchanges notional principal—only the net interest difference changes hands. And because fixed rates use actual/365 or 30/360 while LIBOR uses actual/360, the exact dollar payments vary slightly with the number of days in each period.
SOURCE: [Hull §7.1, p. 154; §7.2, p. 158–159]

### Scene 46: Recap Sections 7.1 and 7.2 and preview Confirmations and Comparative Advantage
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "7.1: Plain vanilla swaps exchange fixed for LIBOR on a notional principal (B_fix = B_fl at swap rate)"
2. Text: "7.2: Floating LIBOR uses actual/360 (LRn/360); fixed leg uses actual/365 or 30/360"
3. Text: "Next (7.3–7.4): Legal confirmations and the comparative-advantage argument"
SAY:
To recap Sections 7.1 and 7.2: [SHOW 1] a plain vanilla interest rate swap exchanges fixed payments for LIBOR on a notional principal, transforming assets or liabilities and satisfying B_fix equals B_fl at the market swap rate. [SHOW 2] Real-world payments depend on day count conventions, with LIBOR using actual/360. [SHOW 3] Next, in Sections 7.3 and 7.4, we look at how swap contracts are documented and why companies use them under the comparative-advantage argument.
SOURCE: [Hull §7.1–7.2, p. 153–159]

## 6.3 Eurodollar futures
### Scene 1: Bridge from Treasury bond futures to short-term Eurodollar futures
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "6.2: Treasury bond futures — long-term bonds (15–25 years)"
2. Text: "6.3: Eurodollar futures — short-term 3-month rates up to 10 years out"
SAY:
[SHOW 1] In Section 6.2, we saw how Treasury bond futures work for long-term government bonds with 15 to 25 years to maturity. [SHOW 2] Now we move to the short end of the yield curve: the three-month Eurodollar futures contract, the most popular interest rate futures contract in the United States. We will see how it is quoted, how it locks in short-term interest rates, and how to adjust long-dated quotes to extend the LIBOR zero curve.
SOURCE: [Hull §6.3, p. 140]

### Scene 2: Define Eurodollar futures, basis points, and the contract price formula
TEMPLATE: definition_card
DEFINES: Eurodollar, Eurodollar interest rate, Eurodollar futures contract, basis point, Q
SHOW:
1. Text: "Eurodollar: a US dollar deposited in a bank outside the United States; Eurodollar rate ≈ LIBOR"
2. Text: "Eurodollar futures contract: \$1,000,000 principal, 3-month rate, settles at 100 − R"
3. Text: "1 basis point (0.01) move in Q = \$25 gain or loss per contract"
4. ```latex
\text{Contract price} = 10{,}000\bigl[100 - 0.25(100 - Q)\bigr]
```
5. ```latex
Q = 99.725 \implies 10{,}000\bigl[100 - 0.25(100 - 99.725)\bigr] = \$999{,}312.5
```
SAY:
[SHOW 1] A Eurodollar is a US dollar deposited in a bank outside the United States, and the Eurodollar interest rate is essentially LIBOR. [SHOW 2] The CME Group's three-month Eurodollar futures contract locks in a 3-month rate on 1,000,000 dollars and settles at 100 minus the rate, so prices move opposite to interest rates. [SHOW 3] Each 1-basis-point move—0.01 in the quote—is worth 25 dollars per contract. [SHOW 4] Equation 6.2 converts the quote Q into the dollar contract price. [SHOW 5] On May 13, 2013, a quote of 99.725 equals 999,312.5 dollars.
SOURCE: [Hull §6.3, p. 140–141]

### Scene 3: Lock in a 3-month investment rate using Eurodollar futures (Example 6.3)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "Plan: Invest \$100 million for 3 months starting in September; quote = 96.50 (3.5%)"
2. Text: "Action: Buy 100 contracts (timing-adjusted: 100 × 0.9913 = 99 contracts)"
3. Text: "If 3-month rate falls to 2.6%, final settlement = 97.40 (+90 basis points)"
4. ```latex
\text{Futures gain} = 100 \times 25 \times (9{,}740 - 9{,}650) = \$225{,}000
```
5. ```latex
\text{Total return} = \$650{,}000 \text{ (interest)} + \$225{,}000 \text{ (futures)} = \$875{,}000 \text{ (3.5\%)}
```
SAY:
Suppose you plan to invest [SHOW 1] 100 million dollars for 3 months starting in September, when the Eurodollar quote is 96.50, implying a 3.5% rate. [SHOW 2] You buy 100 contracts—or 99 after multiplying by 0.9913 to adjust for futures settling 3 months before deposit interest arrives. [SHOW 3] If the 3-month rate drops to 2.6%, the settlement price rises to 97.40, a 90-basis-point gain. [SHOW 4] Your 100 contracts pay 225,000 dollars, [SHOW 5] which adds to 650,000 dollars of interest for 875,000 dollars total—locking in 3.5%.
SOURCE: [Hull §6.3, p. 142]

### Scene 4: Apply the convexity adjustment to long-dated Eurodollar futures (Example 6.4)
TEMPLATE: formula_derivation
DEFINES: convexity adjustment, \sigma, T_1, T_2
SHOW:
1. Text: "Beyond 1 year: Eurodollar futures rate > forward rate (daily settlement & settlement at T_1 vs. T_2)"
2. ```latex
\text{Forward rate} = \text{Futures rate} - \frac{1}{2}\sigma^2 T_1 T_2
```
3. ```latex
\frac{1}{2} \times 0.012^2 \times 8 \times 8.25 = 0.00475 \text{ (0.475\% or 47.5 basis points)}
```
4. ```latex
\text{Quote } 94 \rightarrow 6.038\% \text{ (cont., act/365)} \implies 6.038 - 0.475 = 5.563\%
```
SAY:
[SHOW 1] Beyond 1 year, Eurodollar futures rates exceed forward rates because futures settle daily and settle at the start of the 3-month period, T1, rather than the end, T2. [SHOW 2] Equation 6.3 subtracts a convexity adjustment, where sigma is the 1-year standard deviation of short-rate changes. [SHOW 3] In Example 6.4, with sigma equal to 0.012, T1 equal to 8, and T2 equal to 8.25, the adjustment is 0.475%, or 47.5 basis points. [SHOW 4] Converting a quote of 94 to 6.038% continuous compounding and subtracting 0.475% gives a 5.563% forward rate.
SOURCE: [Hull §6.3, p. 142–144]

### Scene 5: Extend the LIBOR zero curve with convexity-adjusted forward rates (Example 6.5)
TEMPLATE: worked_example
DEFINES: F_i, R_i
SHOW:
1. Text: "400-day LIBOR zero rate = 4.80%; forward rates: 5.30% (400–491 days), 5.50% (491–589 days)"
2. ```latex
R_{i+1} = \frac{F_i(T_{i+1} - T_i) + R_i T_i}{T_{i+1}}
```
3. ```latex
R_{491} = \frac{0.053 \times 91 + 0.048 \times 400}{491} = 0.04893 \text{ (4.893\%)}
```
4. ```latex
R_{589} = \frac{0.055 \times 98 + 0.04893 \times 491}{589} = 0.04994 \text{ (4.994\%)}
```
SAY:
Convexity-adjusted forward rates let us bootstrap the LIBOR zero curve beyond 1 year. [SHOW 1] In Example 6.5, the 400-day zero rate is 4.80%, and the next two forward rates are 5.30% and 5.50%. [SHOW 2] Equation 6.4 computes the next zero rate R_{i+1} as a time-weighted average of the prior zero rate R_i and the forward rate F_i. [SHOW 3] Weighting 0.053 over 91 days with 0.048 over 400 days divided by 491 gives 4.893%. [SHOW 4] Repeating for 98 more days gives a 589-day zero rate of 4.994%.
SOURCE: [Hull §6.3, p. 144–145]

### Scene 6: Correct the belief that Eurodollar futures rates equal forward rates at all maturities
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Misconception: 100 − Q is always the forward LIBOR rate for extending the zero curve."
2. Text: "Correction: Beyond 1 year, convert to continuous compounding (actual/365) and subtract the convexity adjustment."
SAY:
[SHOW 1] A common mistake is treating 100 minus the Eurodollar quote directly as a forward LIBOR rate at every maturity. [SHOW 2] While that is close enough up to 1 year, long-dated contracts require converting the futures rate to continuous compounding on an actual/365 basis and subtracting the convexity adjustment. By 10 years, that adjustment reaches 73.8 basis points when sigma is 0.012.
SOURCE: [Hull §6.3, p. 142–144]

### Scene 7: Recap Eurodollar futures and preview duration-based hedging
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "Eurodollar futures: \$1,000,000 principal, 1 basis point = \$25 per contract"
2. Text: "Long maturities: subtract convexity adjustment before extending the LIBOR zero curve"
3. Text: "Next (6.4): Using duration to size futures hedges for bond portfolios"
SAY:
To recap Section 6.3: [SHOW 1] Eurodollar futures track 3-month LIBOR on 1,000,000 dollars, with each basis point worth 25 dollars. [SHOW 2] For maturities past 1 year, we apply a convexity adjustment before extending the LIBOR zero curve. [SHOW 3] Next, in Section 6.4, we see how to choose the exact number of futures contracts to hedge a bond portfolio.
SOURCE: [Hull §6.3, p. 140–145]

## 6.4 Duration-based hedging strategies using futures
### Scene 8: Bridge from interest rate futures contracts to duration-based hedging
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "6.2–6.3: Treasury bond futures and Eurodollar futures mechanics"
2. Text: "6.4: Duration-based hedging — how many contracts offset a portfolio's rate risk?"
SAY:
[SHOW 1] We now understand both long-term Treasury bond futures and short-term Eurodollar futures. [SHOW 2] Section 6.4 puts them to work: if you hold a bond portfolio, how many futures contracts should you trade—and in which direction—to protect it against interest rate movements?
SOURCE: [Hull §6.4, p. 145–146]

### Scene 9: Derive the duration-based hedge ratio and direction rule
TEMPLATE: formula_derivation
DEFINES: duration-based hedge ratio, N^*, P, D_P, V_F, D_F, \Delta y
SHOW:
1. Text: "Small parallel yield shift \Delta y:  \Delta P = -P D_P \Delta y   and   \Delta V_F = -V_F D_F \Delta y"
2. ```latex
N^* = \frac{P D_P}{V_F D_F}
```
3. Text: "Rates and futures prices move oppositely: hurt by rising rates → short futures; hurt by falling rates → long futures"
SAY:
Matching dollar values fails when your portfolio and the futures contract have different sensitivities to interest rates. [SHOW 1] For a small parallel shift delta y across all maturities, the portfolio's value change depends on its value P and duration D_P, while one futures contract's change depends on its price V_F and the underlying asset's duration D_F. [SHOW 2] Equating their sensitivities gives Equation 6.5, the duration-based hedge ratio N*, which makes the combined position's duration zero. [SHOW 3] Because rates and futures prices move oppositely, bondholders hurt by rising rates short futures, while those hurt by falling rates go long.
SOURCE: [Hull §6.4, p. 145–146]

### Scene 10: Hedge a \$10 million bond portfolio with T-bond futures (Example 6.6)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "August 2: Portfolio P = \$10 million, D_P = 6.80 years (in 3 months)"
2. Text: "Dec. T-bond futures: 93-02 (93.0625) → V_F = \$93,062.50; CTD bond D_F = 9.20 years"
3. ```latex
N^* = \frac{10{,}000{,}000 \times 6.80}{93{,}062.50 \times 9.20} = 79.42
```
4. Text: "Hedge action: Short 79 T-bond futures contracts"
SAY:
Let us apply Equation 6.5 in Example 6.6. [SHOW 1] On August 2, a fund manager holds 10 million dollars in government bonds with a duration of 6.80 years in 3 months. [SHOW 2] December Treasury bond futures trade at 93-02, making one 100,000-dollar contract worth 93,062.50 dollars, and the cheapest-to-deliver bond has a duration of 9.20 years. [SHOW 3] Multiplying 10,000,000 by 6.80 and dividing by 93,062.50 times 9.20 gives 79.42. [SHOW 4] To the nearest whole number, the manager shorts 79 contracts.
SOURCE: [Hull §6.4, p. 146–147]

### Scene 11: Correct the belief that duration-based hedging covers all yield curve moves
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Misconception: A duration-based hedge protects a portfolio against any interest rate change."
2. Text: "Correction: Equation (6.5) assumes only small parallel shifts; nonparallel shifts can cause poor hedge performance."
SAY:
[SHOW 1] It is tempting to assume that once N* is set, the portfolio is safe from any interest rate move. [SHOW 2] In fact, Equation 6.5 assumes only small parallel shifts in the yield curve. In practice, short-term interest rates are generally more volatile than long-term interest rates, so if the duration of the bond underlying the futures contract differs markedly from the portfolio's duration, nonparallel shifts can cause poor hedge performance.
SOURCE: [Hull §6.4, p. 145–147; Summary, p. 148]

### Scene 12: Recap duration-based hedging and preview asset–liability portfolios
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "Duration-based hedge ratio: N* = (P × D_P) / (V_F × D_F)"
2. Text: "Short futures if hurt by rising rates; long futures if hurt by falling rates"
3. Text: "Next (6.5): Hedging portfolios of assets and liabilities"
SAY:
To recap Section 6.4: [SHOW 1] the duration-based hedge ratio scales the number of futures contracts by both dollar value and duration, [SHOW 2] using a short position when rising rates hurt you and a long position when falling rates hurt you. [SHOW 3] Next, in Section 6.5, we apply duration matching to a financial institution's full portfolio of assets and liabilities.
SOURCE: [Hull §6.4, p. 145–147]

## 6.5 Hedging portfolios of assets and liabilities
### Scene 13: Bridge from single-portfolio futures hedging to balance-sheet hedging
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "6.4: Duration-based hedging for a single bond portfolio"
2. Text: "6.5: Hedging portfolios of assets and liabilities (duration matching and its limits)"
SAY:
[SHOW 1] In Section 6.4, we used duration to hedge a single bond portfolio with interest rate futures. [SHOW 2] Financial institutions face a two-sided problem: they hold assets such as loans and bonds while owing liabilities such as deposits. Section 6.5 shows how institutions use duration to hedge both sides together—and why they need extra tools beyond it.
SOURCE: [Hull §6.5, p. 147]

### Scene 14: Introduce duration matching, portfolio immunization, and nonparallel shifts
TEMPLATE: definition_card
DEFINES: duration matching, portfolio immunization, nonparallel shift
SHOW:
1. Text: "Liabilities act like short positions in bonds: rising rates reduce both asset values and liability values"
2. ```latex
\text{Average duration of assets} = \text{Average duration of liabilities}
```
3. Text: "Duration matching (portfolio immunization): protects against small parallel shifts—not nonparallel shifts"
SAY:
[SHOW 1] For a financial institution, liabilities behave like short positions in bonds: when interest rates rise, asset values fall, but the value of liabilities falls too. [SHOW 2] Setting the average duration of assets equal to the average duration of liabilities makes the net duration zero, so gains and losses offset for small parallel rate shifts. [SHOW 3] This strategy is called duration matching, or portfolio immunization. However, it does not protect against a nonparallel shift, where rates at different maturities move by different amounts.
SOURCE: [Hull §4.8, p. 94; §6.5, p. 147]

### Scene 15: Illustrate balance-sheet immunization and bucketed GAP management
TEMPLATE: concept_card
DEFINES: asset–liability management (ALM), GAP management, buckets
SHOW:
1. Text: "HYPOTHETICAL: \$100 million assets (duration 4 years) vs. \$100 million liabilities (duration 4 years)"
2. Text: "Small parallel +0.10% shift: assets and liabilities both fall by ~\$400,000 → net change ≈ \$0"
3. Text: "ALM & GAP management: divide the zero curve into buckets (0 to 1 month, 1 to 3 months, …) and test each bucket"
SAY:
[SHOW 1] Suppose a bank holds 100 million dollars in loans and owes 100 million dollars in deposits, both with a 4-year duration. [SHOW 2] If all rates rise together by 0.10%, both sides drop by roughly 400,000 dollars and offset each other. [SHOW 3] Because real yield curves do not shift in parallel, banks' asset–liability management, or ALM, committees use GAP management: they split the zero-coupon yield curve into maturity buckets—such as 0 to 1 month and 1 to 3 months—and test each bucket separately, fixing mismatches with rate adjustments or derivatives.
SOURCE: [HYPOTHETICAL; Hull §6.4, Business Snapshot 6.3, p. 147; §6.5, p. 147]

### Scene 16: Correct the belief that duration matching eliminates all interest rate risk
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Misconception: Matching asset and liability durations completely eliminates interest rate risk."
2. Text: "Correction: It only immunizes against small parallel shifts; short-term rates are usually more volatile and imperfectly correlated with long-term rates."
SAY:
[SHOW 1] It is easy to assume that once asset and liability durations match, a bank's balance sheet is completely safe from interest rate risk. [SHOW 2] In reality, duration matching only protects against small parallel shifts. Short-term rates are usually more volatile than long-term rates, are not perfectly correlated with them, and can even move in the opposite direction—so duration matching is only a first step.
SOURCE: [Hull §6.5, p. 147]

### Scene 17: Recap Section 6.5 and wrap up Chapter 6
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "Duration matching (portfolio immunization): average asset duration = average liability duration"
2. Text: "Limitation: vulnerable to nonparallel shifts → use GAP management across maturity buckets"
3. Text: "Chapter 6 complete: day counts, T-bond futures, Eurodollar futures, and duration hedging"
SAY:
To recap Section 6.5: [SHOW 1] duration matching—also called portfolio immunization—sets the average duration of assets equal to the average duration of liabilities to neutralize small parallel rate shifts. [SHOW 2] Because short-term and long-term rates do not move in lockstep, banks follow up with bucketed GAP management and interest rate derivatives. [SHOW 3] That completes Chapter 6 on interest rate futures, preparing us for interest rate and currency swaps in Chapter 7.
SOURCE: [Hull §6.4–6.5, p. 147–148]
### Scene 18: Pose Chapter 7's big question with a corporate borrowing situation
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Text: "Microsoft: borrowed \$100 million at floating rate (LIBOR + 0.1%) — wants fixed"
2. Text: "Intel: borrowed \$100 million at fixed rate (5.2%) — wants floating"
3. Text: "Chapter 7 Question: How do swaps exchange future cash flows to transform liabilities, assets, and currencies?"
SAY:
Suppose [SHOW 1] Microsoft has borrowed 100 million dollars at a floating rate tied to LIBOR, but prefers predictable fixed payments. Meanwhile, [SHOW 2] Intel has borrowed 100 million dollars at a fixed rate of 5.2%, but prefers a floating rate. Refinancing their loans would be costly, so they sign an over-the-counter contract to exchange interest payments instead. [SHOW 3] In Chapter 7, we explore how interest rate and currency swaps work, how market makers quote and value them, and what credit risks they create.
SOURCE: [Hull §7, p. 152; §7.1, p. 155–156]

## 7.1 Mechanics of interest rate swaps
### Scene 19: Bridge from Chapter 6's single-period locks to multi-date swaps
TEMPLATE: roadmap
DEFINES: swap, plain vanilla interest rate swap
SHOW:
1. Text: "Chapter 6: Interest rate futures — lock in a rate for one future period"
2. Text: "Chapter 7.1: Swap — an OTC agreement to exchange cash flows on several future dates"
3. Text: "Plain vanilla interest rate swap: fixed rate exchanged for LIBOR on a notional principal"
SAY:
[SHOW 1] In Chapter 6, we saw how interest rate futures lock in a rate for a single future period. [SHOW 2] A swap generalizes that idea: it is an over-the-counter agreement between two companies to exchange cash flows on several future dates. [SHOW 3] In the most common version—a plain vanilla interest rate swap—one party pays a predetermined fixed rate on a notional principal and receives a floating rate, usually LIBOR, on the same principal.
SOURCE: [Hull §7, p. 152; §7.1, p. 153]

### Scene 20: Walk through the Microsoft–Intel 3-year swap cash flows (Table 7.1)
TEMPLATE: cashflow_timeline
DEFINES: notional principal, fixed-rate payer, floating-rate payer
SHOW:
1. Text: "3-year swap (Mar. 5, 2014): Notional principal = \$100 million; Microsoft pays 5% fixed (\$2.50M every 6 months)"
2. Text: "Sept. 5, 2014 (6m LIBOR on Mar. 5 = 4.20%): Intel pays 0.5 × 0.042 × \$100M = \$2.10M → Net: −\$0.40M"
3. Text: "Mar. 5, 2015 (6m LIBOR on Sept. 5 = 4.80%): Intel pays 0.5 × 0.048 × \$100M = \$2.40M → Net: −\$0.10M"
4. Table header: `Date | 6-month LIBOR (%) | Floating received ($M) | Fixed paid ($M) | Net cash flow ($M)`
5. Table row 1: `Sept. 5, 2015 | 5.50 | +2.65 | −2.50 | +0.15`
6. Table row 2: `Mar. 5, 2017 | — | +2.95 | −2.50 | +0.45`
SAY:
Consider a 3-year swap starting March 5, 2014, [SHOW 1] on a 100-million-dollar notional principal—the reference amount used only to compute interest, never exchanged. Microsoft is the fixed-rate payer at 5% per annum, or 2.50 million dollars every 6 months, and Intel is the floating-rate payer at 6-month LIBOR. [SHOW 2] Each floating payment uses the LIBOR rate set 6 months earlier: 4.20% on March 5 produces 2.10 million dollars on September 5, so Microsoft pays the 0.40-million-dollar net difference. [SHOW 3] Six months later, 4.80% LIBOR means Microsoft pays 0.10 million net. [SHOW 4] As LIBOR climbs to 5.30%, [SHOW 5] 5.50%, and 5.90%, [SHOW 6] net cash flows turn positive for Microsoft.
SOURCE: [Hull §7.1, Table 7.1, p. 153–155]

### Scene 21: Show how a swap transforms liabilities and assets
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Text: "Transforming a liability (Figure 7.2):"
2. Table header: `Company | Existing loan | Swap cash flows | Net borrowing rate`
3. Table row 1: `Microsoft | Pays LIBOR + 0.1% | Receives LIBOR, pays 5% | 5.1% fixed`
4. Table row 2: `Intel | Pays 5.2% fixed | Pays LIBOR, receives 5% | LIBOR + 0.2% floating`
5. Text: "Transforming an asset (Figure 7.3): Microsoft's 4.7% bond → LIBOR − 30 bps; Intel's LIBOR − 20 bps → 4.8% fixed"
SAY:
Why use this swap? [SHOW 1] Look at how it transforms each company's debt without touching their original loans. [SHOW 2] [SHOW 3] Microsoft pays LIBOR plus 0.1% to its outside lenders, receives LIBOR in the swap, and pays 5% fixed—netting to a 5.1% fixed rate. [SHOW 4] Intel pays 5.2% to its lenders, pays LIBOR in the swap, and receives 5%—netting to LIBOR plus 0.2%. [SHOW 5] Swaps transform investments the same way: Microsoft can turn a 4.7% bond into LIBOR minus 30 basis points, while Intel can turn an investment yielding LIBOR minus 20 basis points into 4.8% fixed.
SOURCE: [Hull §7.1, p. 155–156]

### Scene 22: Explain financial intermediaries, market makers, and Eq. (7.1)
TEMPLATE: definition_card
DEFINES: swap rate, B_{fix}, B_{fl}
SHOW:
1. Text: "Financial intermediary (Figure 7.4): earns 3–4 bps spread (0.03% × \$100M = \$30,000/yr)"
2. Text: "Swap rate: average of a market maker's bid and offer fixed rates (Table 7.3)"
3. ```latex
B_{\text{fix}} = B_{\text{fl}}
```
SAY:
[SHOW 1] In practice, companies rarely deal directly; each trades with a financial intermediary that earns about 3 to 4 basis points—30,000 dollars per year on 100 million dollars—to cover its services and default risk. [SHOW 2] Large banks act as market makers, quoting bid and offer fixed rates whose average is the swap rate. [SHOW 3] If we add a final exchange of notional principal at maturity, a swap equals a fixed-rate bond, B_fix, exchanged for a floating-rate bond, B_fl. Since a new swap at the swap rate is worth zero, Equation 7.1 shows B_fix equals B_fl.
SOURCE: [Hull §7.1, p. 156–158]

## 7.2 Day count issues
### Scene 23: Bridge from simplified swap cash flows to real-world day counts
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "7.1: Simplified swap payments (0.5 × LIBOR × principal)"
2. Text: "7.2: Real-world day count conventions (actual/360 vs. actual/365 or 30/360)"
SAY:
[SHOW 1] In Section 7.1, we simplified every 6-month payment by multiplying the annual rate by 0.5. [SHOW 2] In Section 7.2, we bring back the day count conventions from Chapter 6 to see how actual swap payments are calculated.
SOURCE: [Hull §7.2, p. 158]

### Scene 24: Calculate exact floating and comparable fixed swap payments
TEMPLATE: worked_example
DEFINES: L, R
SHOW:
1. Text: "6-month LIBOR (US money market) uses actual/360; fixed leg usually uses actual/365 or 30/360"
2. ```latex
\text{Floating cash flow} = \frac{L R n}{360}
```
3. ```latex
\text{Mar. 5 to Sept. 5, 2014 (184 days): } \frac{184}{360} \times 100 \times 0.042 = \$2.1467\text{ million}
```
4. Text: "To compare rates: multiply 6-month LIBOR by 365/360, or fixed rate by 360/365"
SAY:
[SHOW 1] Because US 6-month LIBOR is a money market rate, it uses an actual/360 day count, while the fixed leg usually uses actual/365 or 30/360. [SHOW 2] A floating payment equals the principal L times the LIBOR rate R times the elapsed days n divided by 360. [SHOW 3] Between March 5 and September 5, 2014, there are 184 days, so at 4.2% LIBOR on 100 million dollars, the exact floating payment is 2.1467 million dollars—not 2.10 million. [SHOW 4] To compare the two rates fairly, multiply 6-month LIBOR by 365 over 360, or multiply the fixed rate by 360 over 365.
SOURCE: [Hull §7.2, p. 158–159]

### Scene 25: Recap day count issues in swaps
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "Floating LIBOR leg: actual/360 → LRn / 360"
2. Text: "Fixed leg: actual/365 or 30/360 → payments vary slightly by period"
3. Text: "Next (7.3): Legal confirmations and business day calendars"
SAY:
To recap Section 7.2: [SHOW 1] LIBOR-based floating payments use actual/360, [SHOW 2] while fixed payments typically use actual/365 or 30/360, so exact dollar payments vary slightly with calendar days. [SHOW 3] Next, in Section 7.3, we look at the legal confirmations that specify these day counts and payment calendars.
SOURCE: [Hull §7.2, p. 158–159]

## 7.3 Confirmations
### Scene 26: Bridge to swap confirmations, ISDA Master Agreements, and business day conventions
TEMPLATE: roadmap
DEFINES: confirmation, ISDA Master Agreement, following business day convention
SHOW:
1. Text: "7.2: Day count rules determine exact payment amounts"
2. Text: "7.3: Confirmations — legal contracts specifying dates, calendars, and conventions"
3. Text: "ISDA Master Agreement + Confirmation (Business Snapshot 7.1): e.g., Saturday Mar. 5, 2016 → paid Mar. 7, 2016"
SAY:
[SHOW 1] Section 7.2 showed how day count rules shape payment amounts. [SHOW 2] Section 7.3 explains how those terms are documented in a confirmation, the legal agreement signed by both parties. [SHOW 3] Confirmations are standardized under an International Swaps and Derivatives Association—or ISDA—Master Agreement, which governs all trades between two parties. As shown in Business Snapshot 7.1, a confirmation sets the holiday calendar and business day rule: under the following business day convention, a payment scheduled for Saturday, March 5, 2016, shifts to Monday, March 7, 2016.
SOURCE: [Hull §7.3, Business Snapshot 7.1, p. 159–160]

## 7.4 The comparative-advantage argument
### Scene 27: Bridge from swap mechanics to why companies use swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "7.1–7.3: How swaps work, count days, and get documented"
2. Text: "7.4: Why do companies enter swaps? The comparative-advantage argument—and its flaw"
SAY:
[SHOW 1] Now that we know how swaps operate, count days, and get documented, [SHOW 2] Section 7.4 asks why swaps became so popular. A classic explanation is the comparative-advantage argument—and just as important, the hidden credit-risk catch behind it.
SOURCE: [Hull §7.4, p. 159–162]

### Scene 28: Present the AAACorp vs. BBBCorp borrowing rates (Table 7.4)
TEMPLATE: comparison_table
DEFINES: comparative advantage
SHOW:
1. Text: "AAACorp (wants floating) & BBBCorp (wants fixed) each need \$10 million for 5 years"
2. Table header: `Company | Fixed rate | Floating rate`
3. Table row 1: `AAACorp | 4.0% | 6-month LIBOR − 0.1%`
4. Table row 2: `BBBCorp | 5.2% | 6-month LIBOR + 0.6%`
5. Text: "Fixed spread a = 1.2% vs. Floating spread b = 0.7% → Total apparent gain = a − b = 0.5%"
SAY:
Suppose [SHOW 1] AAACorp wants a floating-rate loan and BBBCorp wants a fixed-rate loan, each for 10 million dollars over 5 years. [SHOW 2] [SHOW 3] Because AAACorp has a better credit rating, it gets lower rates in both markets. [SHOW 4] [SHOW 5] Notice the spreads: BBBCorp pays 1.2% more in fixed-rate markets, but only 0.7% more in floating-rate markets. That difference gives AAACorp a comparative advantage in fixed markets and BBBCorp one in floating markets, creating a total apparent gain of 1.2% minus 0.7%, or 0.5%.
SOURCE: [Hull §7.4, Table 7.4, p. 160–161]

### Scene 29: Execute the comparative-advantage swap with an intermediary (Figure 7.7)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "AAACorp borrows fixed at 4%; BBBCorp borrows floating at LIBOR + 0.6%"
2. Text: "Intermediary swap: AAACorp pays LIBOR, receives 4.33%; BBBCorp pays 4.37%, receives LIBOR"
3. ```latex
\text{AAACorp net} = 4\% - 4.33\% + \text{LIBOR} = \text{LIBOR} - 0.33\% \quad (\text{gain: } 0.23\%)
```
4. ```latex
\text{BBBCorp net} = (\text{LIBOR} + 0.6\%) + 4.37\% - \text{LIBOR} = 4.97\% \quad (\text{gain: } 0.23\%)
```
5. Text: "Financial institution spread = 4.37% − 4.33% = 0.04% (4 basis points) → Total = 0.50%"
SAY:
To capture that 0.50% gain, [SHOW 1] AAACorp borrows fixed at 4% and BBBCorp borrows floating at LIBOR plus 0.6%. [SHOW 2] They then swap through a financial institution. [SHOW 3] AAACorp pays 4% to lenders, receives 4.33% fixed, and pays LIBOR—netting LIBOR minus 0.33%, a 0.23% savings. [SHOW 4] BBBCorp pays LIBOR plus 0.6% to lenders, pays 4.37% fixed, and receives LIBOR—netting 4.97%, also a 0.23% savings. [SHOW 5] The bank keeps 4 basis points, and the three gains sum to 0.50%.
SOURCE: [Hull §7.4, Figure 7.7, p. 161–162]

### Scene 30: Expose the flaw in the comparative-advantage argument
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Misconception: BBBCorp truly locks in a 4.97% fixed rate for 5 years via comparative advantage."
2. Text: "Correction: 4.0% and 5.2% are 5-year rates, while LIBOR + 0.6% is a 6-month rate; if BBBCorp's credit worsens, its floating spread can rise."
SAY:
[SHOW 1] It looks like BBBCorp has locked in a 4.97% fixed rate for 5 years. [SHOW 2] That is largely an illusion. The 4.0% and 5.2% quotes are 5-year fixed rates, whereas LIBOR plus 0.6% is a 6-month rate. Every 6 months, lenders can raise BBBCorp's spread—say, to LIBOR plus 1.6%, pushing its cost to 5.97%—or refuse to roll over the loan. The spread difference simply reflects BBBCorp's rising default risk over 5 years.
SOURCE: [Hull §7.4, p. 162–163]

## Chapter 6 Review and Bridge to Chapter 7
### Scene 18: Recap the six core takeaways of Chapter 6 in teaching order
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "1. Day counts & quotes: actual/actual (US Treasuries), 30/360 (corporates), actual/360 (money markets); Cash price = Quoted price + Accrued interest"
2. ```latex
\text{2. T-bills: } P = \frac{360}{n}(100 - Y) \qquad \text{3. T-bond futures: } F_0 = (S_0 - I)e^{rT} \text{ (using CTD bond)}
```
3. ```latex
\text{4. Eurodollar futures (\$25/bp): } 10{,}000\bigl[100 - 0.25(100 - Q)\bigr]
```
4. ```latex
\text{5. Convexity & zero curve: } \text{Forward} = \text{Futures} - \frac{1}{2}\sigma^2 T_1 T_2, \quad R_{i+1} = \frac{F_i(T_{i+1}-T_i) + R_i T_i}{T_{i+1}}
```
5. ```latex
\text{6. Duration hedging & ALM: } N^* = \frac{P D_P}{V_F D_F}; \quad D_{\text{assets}} = D_{\text{liabilities}} \text{ (+ GAP buckets)}
```
SAY:
Let us review the six big ideas of Chapter 6. [SHOW 1] First, day count rules govern accrued interest, and Treasury bond cash prices equal the quoted clean price plus accrued interest. [SHOW 2] Second, Treasury bills are quoted on a 360-day discount basis, while Treasury bond futures are priced from the cheapest-to-deliver bond using Equation 6.1. [SHOW 3] Third, Eurodollar futures lock in 3-month LIBOR with each basis point worth 25 dollars. [SHOW 4] Fourth, long-dated Eurodollar quotes need a convexity adjustment before bootstrapping the LIBOR zero curve. [SHOW 5] Finally, the duration-based hedge ratio and duration matching neutralize small parallel yield shifts, with GAP management handling nonparallel shifts.
SOURCE: [Hull §6.1–6.5, p. 132–148]

### Scene 19: Retrieval check on Eurodollar futures and convexity adjustments
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Text: "Question 1: Why can't we use 100 − Q directly as the forward LIBOR rate for an 8-year Eurodollar futures contract?"
2. Text: "Answer: Daily settlement and settlement at T_1 (not T_2) make the futures rate higher than the forward rate."
3. ```latex
\text{Forward rate} = \text{Futures rate} - \frac{1}{2}\sigma^2 T_1 T_2 \quad (\text{Eq. 6.3})
```
SAY:
Time for a quick check. [SHOW 1] Why can we not use 100 minus Q directly as the forward LIBOR rate for an 8-year Eurodollar futures contract? Think about the contract mechanics for a moment. [PAUSE 3s] [SHOW 2] Because Eurodollar futures are settled daily and settle at the start of the 3-month period, T1, rather than the end, T2, the futures rate sits above the forward rate. [SHOW 3] We must convert the futures rate to continuous compounding and subtract the convexity adjustment in Equation 6.3—which grows roughly with the square of maturity.
SOURCE: [Hull §6.3, p. 142–144]

### Scene 20: Retrieval check on duration-based hedging direction and limits
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Text: "Question 2: A fund holds \$10 million in bonds and fears rising rates. Should it go long or short T-bond futures, and what risk remains after setting N*?"
2. Text: "Answer: Short T-bond futures (rates ↑ ⇒ futures prices ↓). Remaining risk: nonparallel yield curve shifts (and CTD switches)."
SAY:
Here is a second check. [SHOW 1] Suppose a fund holds 10 million dollars in bonds and worries that interest rates will rise. Should it go long or short Treasury bond futures, and what risk remains after choosing N*? [PAUSE 3s] [SHOW 2] It should go short, because rising rates push futures prices down, generating a gain on the short position to offset bond losses. Even with N* set, the hedge only protects against small parallel shifts—so nonparallel shifts, or a change in which bond is cheapest to deliver, can still cause hedge error.
SOURCE: [Hull §6.4, p. 145–147; Summary, p. 148]

### Scene 21: Bridge from Chapter 6 (Interest Rate Futures) to Chapter 7 (Swaps)
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Chapter 6 → Chapter 7 (Swaps):"
2. Text: "• Day count conventions (6.1) → exact fixed and LIBOR swap payments (7.2)"
3. Text: "• Eurodollar futures (6.3) extend LIBOR zero curve to 2–5 years → swaps extend it further (7.6)"
4. Text: "• Duration & GAP mismatches (6.4–6.5) → solved by swapping fixed and floating cash flows (7.1)"
SAY:
[SHOW 1] Everything in Chapter 6 feeds directly into Chapter 7 on swaps. [SHOW 2] First, the day count conventions from Section 6.1 determine the exact dollar payments on a swap's fixed and LIBOR legs. [SHOW 3] Second, convexity-adjusted Eurodollar futures build the LIBOR zero curve out to 2 to 5 years, where swap rates take over to extend the curve to longer maturities. [SHOW 4] Third, when banks face duration or GAP mismatches between assets and liabilities, swaps offer a flexible over-the-counter way to transform fixed cash flows into floating ones—and vice versa.
SOURCE: [Hull §6.1, 6.3–6.5, p. 132–147; §7.1–7.2, 7.6, p. 153–159, 164]
## 7.5 The nature of swap rates
### Scene 31: Bridge from comparative advantage to what swap rates actually represent
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "7.4: Comparative-advantage spreads reflect 5-year vs. 6-month credit risk"
2. Text: "7.5: The nature of swap rates — why swap rates sit below 5-year AA borrowing rates"
SAY:
[SHOW 1] In Section 7.4, we saw that the apparent gain from comparative advantage comes from comparing 5-year fixed rates with 6-month floating rates. [SHOW 2] Section 7.5 explains what a swap rate really measures in terms of credit risk—and why a 5-year swap rate is lower than a 5-year AA corporate borrowing rate.
SOURCE: [Hull §7.5, p. 163]

### Scene 32: Explain swap rates as continually refreshed LIBOR rates
TEMPLATE: concept_card
DEFINES: continually refreshed LIBOR rate
SHOW:
1. Text: "How to earn the 5-year swap rate:"
2. Text: "1. Lend for 6 months to a AA borrower, then relend for 10 consecutive 6-month periods to AA borrowers"
3. Text: "2. Swap the LIBOR income for the 5-year swap rate"
4. Text: "5-year swap rate < 5-year AA borrowing rate (borrowers are always AA at the start of each 6-month period)"
SAY:
Like LIBOR, swap rates are not risk-free, yet they are close to risk-free in normal markets. [SHOW 1] A financial institution can earn the 5-year swap rate by combining two steps. [SHOW 2] First, it lends principal for 6 months to a AA-rated borrower and relends it across 10 consecutive 6-month periods—always to borrowers rated AA at the start of each period. [SHOW 3] Second, it swaps that LIBOR income for the 5-year swap rate. [SHOW 4] Because each borrower is freshly AA every 6 months—rather than locked in for 5 years—the 5-year swap rate is lower than a 5-year AA borrowing rate, acting as a continually refreshed LIBOR rate.
SOURCE: [Hull §7.5, p. 163]

## 7.6 Determining the LIBOR/swap zero rates
### Scene 33: Bridge from swap rates to extending the LIBOR/swap zero curve
TEMPLATE: roadmap
DEFINES: LIBOR/swap zero curve
SHOW:
1. Text: "7.5: Swap rates represent continually refreshed AA LIBOR rates"
2. Text: "7.6: Determining the LIBOR/swap zero curve beyond Eurodollar futures"
SAY:
[SHOW 1] Now that we know what swap rates represent, [SHOW 2] we can use them to build the long end of the LIBOR/swap zero curve. Direct LIBOR quotes only reach 12 months, and Eurodollar futures typically extend the curve to 2 to 5 years. Beyond that, traders bootstrap swap rates.
SOURCE: [Hull §7.6, p. 164]

### Scene 34: Bootstrap the 2-year LIBOR/swap zero rate from swap par yields (Example 7.1)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "At swap initiation: B_fix = B_fl = notional principal → swap rates define par yield bonds"
2. Text: "Example 7.1: 6m, 12m, 18m zero rates = 4%, 4.5%, 4.8% (cont.); 2-year swap rate = 5% (semiannual)"
3. ```latex
2.5e^{-0.04 \times 0.5} + 2.5e^{-0.045 \times 1.0} + 2.5e^{-0.048 \times 1.5} + 102.5e^{-2R} = 100
```
4. ```latex
R = 4.953\%
```
SAY:
When we discount at the LIBOR/swap zero curve, a newly issued floating-rate bond paying LIBOR is always worth par. [SHOW 1] Since B_fix equals B_fl at the swap rate, a fixed-rate bond paying the swap rate also sells at par. [SHOW 2] In Example 7.1, the 6-month, 12-month, and 18-month zero rates are 4%, 4.5%, and 4.8% with continuous compounding, and the 2-year swap rate is 5%. [SHOW 3] A 2-year bond with a 100-dollar principal and 2.5-dollar semiannual coupons must therefore equal 100 today. [SHOW 4] Solving for the 2-year zero rate R gives 4.953%.
SOURCE: [Hull §7.6, Example 7.1, p. 164]

## 7.7 Valuation of interest rate swaps
### Scene 35: Bridge from zero-curve bootstrapping to valuing existing swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "7.6: Bootstrapping the LIBOR/swap zero curve"
2. Text: "7.7: Valuation of interest rate swaps — bond decomposition vs. portfolio of FRAs"
SAY:
[SHOW 1] With the LIBOR/swap zero curve in place, [SHOW 2] Section 7.7 turns to valuation. A new swap is worth close to zero, but once interest rates move, its value becomes positive to one side and negative to the other. We can value it in two equivalent ways: as two bonds or as a portfolio of FRAs.
SOURCE: [Hull §7.7, p. 164–165]

### Scene 36: Derive swap valuation in terms of fixed-rate and floating-rate bonds
TEMPLATE: formula_derivation
DEFINES: V_{swap}, k^*, t^*, r^*
SHOW:
1. Text: "Floating-rate payer: V_swap = B_fix − B_fl     |     Fixed-rate payer: V_swap = B_fl − B_fix"
2. Text: "Immediately after next payment at t*, floating bond is worth L; just before payment, it is worth L + k*"
3. ```latex
B_{\text{fl}} = (L + k^*)e^{-r^* t^*}
```
SAY:
[SHOW 1] Adding a final exchange of principal turns a swap into two bonds: the floating-rate payer is long B_fix and short B_fl, while the fixed-rate payer holds the opposite position. [SHOW 2] Valuing the floating-rate bond is remarkably simple. Right after the next payment at time t*, the bond resets to LIBOR and is worth its notional principal L. Just before that payment of k*, it is worth L plus k*. [SHOW 3] Discounting that single cash flow back to today at the t*-maturity zero rate r* gives the exact value of the floating-rate bond.
SOURCE: [Hull §7.7, Figure 7.8, p. 165]

### Scene 37: Value a 1.25-year swap using bond prices (Example 7.2 & Table 7.5)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "Receive 6m LIBOR, pay 3% fixed (semiannual) on L = \$100M; 1.25 years left; last LIBOR = 2.9%"
2. Text: "Zero rates: 2.8% (3m), 3.2% (9m), 3.4% (15m) → discount factors 0.9930, 0.9763, 0.9584"
3. ```latex
B_{\text{fix}} = 1.5(0.9930) + 1.5(0.9763) + 101.5(0.9584) = \$100.2306\text{ million}
```
4. ```latex
B_{\text{fl}} = (100 + 1.4500) \times 0.9930 = \$100.7423\text{ million}
```
5. ```latex
V_{\text{swap}} = 100.7423 - 100.2306 = +\$0.5117\text{ million}
```
SAY:
Let us value the swap in Example 7.2. [SHOW 1] A financial institution receives 6-month LIBOR and pays 3% fixed on 100 million dollars with 1.25 years remaining, and the last LIBOR fixing was 2.9%. [SHOW 2] Discounting at the 3-, 9-, and 15-month zero rates gives discount factors of 0.9930, 0.9763, and 0.9584. [SHOW 3] Discounting the 1.5-, 1.5-, and 101.5-million-dollar fixed cash flows yields 100.2306 million dollars for B_fix. [SHOW 4] Adding the 1.4500-million-dollar floating payment to 100 and discounting 3 months gives 100.7423 million dollars for B_fl. [SHOW 5] Subtracting gives a swap value of plus 0.5117 million dollars.
SOURCE: [Hull §7.7, Example 7.2, Table 7.5, p. 165–166]

### Scene 38: Value the same swap as a portfolio of FRAs (Example 7.3 & Table 7.6)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "1. Compute forward LIBOR rates from zero curve → 2. Compute net cash flows → 3. Discount to today"
2. Text: "0.25 yr (known): −1.5000 + 1.4500 = −0.0500 → PV = −\$0.0497M"
3. Text: "0.75 yr: forward rate = 3.4% (cont.) = 3.429% (semiannual) → +1.7145 − 1.5000 = +0.2145 → PV = +\$0.2094M"
4. Text: "1.25 yr: +1.8672 − 1.5000 = +0.3672 → PV = +\$0.3519M   ⇒   Total = +\$0.5117M"
SAY:
We get the exact same answer by viewing the swap as a portfolio of FRAs in Example 7.3. [SHOW 1] We compute forward LIBOR rates from the zero curve, assume those rates are realized, and discount the net cash flows. [SHOW 2] At 0.25 years, the already-known exchange has a present value of minus 0.0497 million dollars. [SHOW 3] Between 3 and 9 months, the forward rate is 3.429% semiannually, giving a net inflow of 0.2145 million and a present value of 0.2094 million. [SHOW 4] Adding the 15-month FRA's present value of 0.3519 million gives a total of plus 0.5117 million dollars.
SOURCE: [Hull §7.7, Example 7.3, Table 7.6, p. 166–168]

## 7.8 Term structure effects
### Scene 39: Bridge from FRA valuation to how yield curve slope shapes individual FRAs
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "7.7: A new swap's total value—the sum of its underlying FRAs—is close to zero"
2. Text: "7.8: Term structure effects — why early and late FRAs have opposite signs"
SAY:
[SHOW 1] Section 7.7 showed that a swap is a portfolio of FRAs whose total value starts near zero. [SHOW 2] Section 7.8 highlights a subtle consequence: the sum being zero does not mean each individual FRA is worth zero. The slope of the yield curve gives early and late FRAs opposite signs.
SOURCE: [Hull §7.8, p. 168]

### Scene 40: Correct the misconception that every FRA inside a new swap is worth zero
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Misconception: Because a new swap is worth zero, each underlying FRA is worth zero."
2. Text: "Correction: Upward-sloping curve + pay fixed → early FRAs have negative value and later FRAs have positive value (Figure 7.9)."
SAY:
[SHOW 1] It is easy to assume that if a new swap is worth zero, every individual cash flow exchange inside it is also worth zero. [SHOW 2] In fact, when the yield curve is upward-sloping, forward rates rise with maturity—so early forward rates sit below the swap's fixed rate and later forward rates sit above it. For a fixed-rate payer, early FRAs therefore have negative value while later FRAs have positive value, which matters when we evaluate credit risk.
SOURCE: [Hull §7.8, Figure 7.9, p. 168]

### Scene 41: Recap Sections 7.5–7.8 and preview currency swaps
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "7.5–7.6: Swap rates are continually refreshed LIBOR rates and extend the LIBOR/swap zero curve"
2. Text: "7.7–7.8: Value swaps via bonds (B_fl vs. B_fix) or FRAs; yield curve slope gives early/late FRAs opposite values"
3. Text: "Next (7.9–7.11): Currency swaps — exchanging principal and interest across currencies"
SAY:
To recap Sections 7.5 through 7.8: [SHOW 1] swap rates act as continually refreshed AA LIBOR rates that extend the LIBOR/swap zero curve via bootstrapping. [SHOW 2] We can value any interest rate swap either as the difference between a floating-rate bond and a fixed-rate bond or as a portfolio of FRAs, where the yield curve slope creates positive and negative FRA values. [SHOW 3] Next, in Sections 7.9 through 7.11, we apply these same tools to currency swaps.
SOURCE: [Hull §7.5–7.8, p. 163–168]
## 7.9 Fixed-for-fixed currency swaps
### Scene 42: Bridge from single-currency interest rate swaps to currency swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "7.1–7.8: Interest rate swaps — fixed vs. floating in one currency (no principal exchange)"
2. Text: "7.9: Fixed-for-fixed currency swaps — principal and fixed interest exchanged across two currencies"
SAY:
[SHOW 1] Up to now, every swap we have studied exchanged fixed and floating cash flows in a single currency without exchanging principal. [SHOW 2] Section 7.9 introduces fixed-for-fixed currency swaps, which exchange both principal and fixed interest payments in one currency for principal and fixed interest payments in another currency.
SOURCE: [Hull §7.9, p. 168]

### Scene 43: Walk through the IBM–British Petroleum currency swap (Table 7.7)
TEMPLATE: cashflow_timeline
DEFINES: fixed-for-fixed currency swap
SHOW:
1. Text: "5-year swap (Feb. 1, 2014): IBM pays 5% on £10 million and receives 6% on \$15 million"
2. Text: "Initial exchange (Feb. 1, 2014): IBM pays \$15.00 million and receives £10.00 million"
3. Text: "Annual interest (2015–2018): IBM receives +\$0.90 million and pays −£0.50 million"
4. Text: "Final exchange (Feb. 1, 2019): IBM receives +\$15.90 million and pays −£10.50 million"
5. Text: "Transforms: \$15M 6% USD bond → £10M 5% GBP loan (or £10M 5% UK asset → \$15M 6% US asset)"
SAY:
[SHOW 1] In a fixed-for-fixed currency swap, both sides pay fixed rates in different currencies. Consider a 5-year deal between IBM and British Petroleum starting February 1, 2014, on principals of 15 million dollars and 10 million pounds. [SHOW 2] Unlike an interest rate swap, principals are exchanged at the start: IBM pays 15.00 million dollars and receives 10.00 million pounds. [SHOW 3] Each year, IBM receives 6% in dollars—0.90 million—and pays 5% in sterling—0.50 million. [SHOW 4] At maturity in 2019, principals are re-exchanged alongside the final interest. [SHOW 5] This lets IBM transform a 6% dollar bond into a 5% sterling loan, or a UK asset into a US investment.
SOURCE: [Hull §7.9, Table 7.7, p. 168–170]

### Scene 44: Explain comparative advantage in currency swaps (Table 7.8 & Figure 7.11)
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Text: "General Electric wants 20 million AUD; Qantas Airways wants 18 million USD (spot = 0.9000 USD/AUD)"
2. Table header: `Company | USD fixed rate | AUD fixed rate`
3. Table row 1: `General Electric | 5.0% | 7.6%`
4. Table row 2: `Qantas Airways | 7.0% | 8.0%`
5. Text: "Spreads: 2.0% (USD) vs. 0.4% (AUD) → Total gain = 1.6% (GE 0.7%, Qantas 0.7%, Bank 0.2%)"
SAY:
Currency swaps can also be driven by comparative advantage, often stemming from tax rules. [SHOW 1] Suppose General Electric wants 20 million Australian dollars and Qantas Airways wants 18 million US dollars at an exchange rate of 0.9000. [SHOW 2] [SHOW 3] General Electric has lower borrowing costs in both currencies, [SHOW 4] yet Qantas pays 2% more in US dollars and only 0.4% more in Australian dollars. [SHOW 5] General Electric borrows US dollars at 5.0%, Qantas borrows Australian dollars at 8.0%, and they swap through a bank. Each company saves 0.7% per year, and the bank earns 0.2%—splitting the 1.6% total gain.
SOURCE: [Hull §7.9, Table 7.8, Figure 7.11, p. 170–172]

## 7.10 Valuation of fixed-for-fixed currency swaps
### Scene 45: Bridge from currency swap cash flows to valuation methods
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "7.9: Fixed-for-fixed currency swap cash flows and principal exchanges"
2. Text: "7.10: Valuation via two bonds (B_D and B_F) or a portfolio of FX forward contracts"
SAY:
[SHOW 1] Now that we know how fixed-for-fixed currency swaps are structured, [SHOW 2] Section 7.10 values them using the same two frameworks from Section 7.7: decomposing the swap into two bonds—one in each currency—or into a portfolio of foreign exchange forward contracts.
SOURCE: [Hull §7.10, p. 172]

### Scene 46: Value a currency swap in terms of bond prices (Example 7.4 & Table 7.9)
TEMPLATE: worked_example
DEFINES: B_D, B_F, S_0
SHOW:
1. Text: "Receive 5% on 1,200M yen, pay 8% on \$10M (3 yrs left); rates: 4% (JPY), 9% (USD); 110 yen = \$1"
2. ```latex
V_{\text{swap}} = S_0 B_F - B_D
```
3. ```latex
B_D = 0.8e^{-0.09 \times 1} + 0.8e^{-0.09 \times 2} + 10.8e^{-0.09 \times 3} = \$9.6439\text{ million}
```
4. ```latex
B_F = 60e^{-0.04 \times 1} + 60e^{-0.04 \times 2} + 1{,}260e^{-0.04 \times 3} = 1{,}230.55\text{ million yen}
```
5. ```latex
V_{\text{swap}} = \frac{1{,}230.55}{110} - 9.6439 = \$1.5430\text{ million}
```
SAY:
In Example 7.4, [SHOW 1] a financial institution receives 5% on 1,200 million yen and pays 8% on 10 million dollars for 3 more years, with flat rates of 4% in Japan and 9% in the US. [SHOW 2] Equationally, the swap's dollar value equals the spot exchange rate S0 times the foreign bond B_F, minus the domestic bond B_D. [SHOW 3] Discounting the dollar cash flows at 9% gives 9.6439 million dollars for B_D. [SHOW 4] Discounting the yen cash flows at 4% gives 1,230.55 million yen for B_F. [SHOW 5] Dividing by 110 yen per dollar and subtracting gives 1.5430 million dollars.
SOURCE: [Hull §7.10, Example 7.4, Table 7.9, p. 172–173]

### Scene 47: Value the same currency swap as a portfolio of forward contracts (Example 7.5 & Table 7.10)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "Spot rate = 0.009091 USD/yen; r = 9% (USD), r_f = 4% (JPY)"
2. ```latex
F_1 = 0.009091 e^{(0.09 - 0.04) \times 1} = 0.009557 \quad (\text{and } F_2 = 0.010047, \; F_3 = 0.010562)
```
3. Text: "Year 1: 60M yen × 0.009557 − \$0.8M = −\$0.2266M → PV = −\$0.2071M"
4. Text: "Year 2: −\$0.1647M  |  Year 3 interest: −\$0.1269M  |  Year 3 principal: +\$2.0417M  ⇒  Total = \$1.5430M"
SAY:
We can verify that result by treating each exchange as a forward contract in Example 7.5. [SHOW 1] The spot rate is 0.009091 dollars per yen. [SHOW 2] Using interest rate parity from Chapter 5, the 1-, 2-, and 3-year forward rates are 0.009557, 0.010047, and 0.010562. [SHOW 3] Assuming these forward rates occur, Year 1's 60 million yen converts to 0.5734 million dollars, leaving a net outflow of 0.2266 million dollars, worth minus 0.2071 million today. [SHOW 4] Summing the present values across all 3 years—including the final principal exchange—gives the exact same 1.5430 million dollars.
SOURCE: [Hull §7.10, Example 7.5, Table 7.10, p. 173–175]

### Scene 48: Correct misconceptions about currency swap principals and forward values
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Misconception: Currency swaps never exchange principal, and every forward contract inside a new swap is worth zero."
2. Text: "Correction: Currency swaps exchange principals at start and end; when interest rates differ, early and final forwards have opposite signs."
SAY:
[SHOW 1] Two traps often trip up learners in currency swaps: assuming principal is never exchanged—as in interest rate swaps—and assuming every forward inside a new swap starts at zero value. [SHOW 2] In fact, currency swaps exchange principals at both the beginning and the end. Moreover, when one currency has a higher interest rate, the party paying that high-rate currency has negative-value early forwards and a positive-value final principal exchange, which directly affects credit exposure.
SOURCE: [Hull §7.9, p. 168; §7.10, p. 174–175]

## 7.11 Other currency swaps
### Scene 49: Bridge from fixed-for-fixed to floating-rate currency swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "7.9–7.10: Fixed-for-fixed currency swaps"
2. Text: "7.11: Fixed-for-floating and floating-for-floating currency swaps"
SAY:
[SHOW 1] Sections 7.9 and 7.10 covered currency swaps where both currencies pay fixed rates. [SHOW 2] Section 7.11 extends those ideas to two other popular structures: fixed-for-floating and floating-for-floating currency swaps.
SOURCE: [Hull §7.11, p. 175]

### Scene 50: Decompose fixed-for-floating and floating-for-floating currency swaps
TEMPLATE: concept_card
DEFINES: fixed-for-floating currency swap, floating-for-floating currency swap
SHOW:
1. Text: "Fixed-for-floating currency swap: e.g., pay sterling LIBOR on £7M, receive 3% on \$10M"
2. Text: "Decomposition: fixed-for-fixed currency swap + 1 interest rate swap (in sterling)"
3. Text: "Floating-for-floating currency swap: e.g., pay sterling LIBOR on £7M, receive dollar LIBOR on \$10M"
4. Text: "Decomposition: fixed-for-fixed currency swap + 2 interest rate swaps (1 in each currency)"
SAY:
[SHOW 1] A fixed-for-floating currency swap exchanges a floating rate in one currency—such as sterling LIBOR on 7 million pounds—for a fixed rate in another, such as 3% on 10 million dollars, with principals exchanged at start and end. [SHOW 2] It equals a fixed-for-fixed currency swap plus one interest rate swap in sterling. [SHOW 3] A floating-for-floating currency swap exchanges floating rates in two currencies, [SHOW 4] which equals a fixed-for-fixed currency swap plus two interest rate swaps. Both are valued by assuming forward rates are realized and discounting each currency at its own risk-free rate.
SOURCE: [Hull §7.11, p. 175–176]

## 7.12 Credit risk
### Scene 51: Bridge from swap valuation to counterparty credit risk
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "7.1–7.11: Mechanics and mark-to-market valuation of swaps"
2. Text: "7.12: Credit risk — what happens if a swap counterparty defaults?"
SAY:
[SHOW 1] Because swaps are private over-the-counter contracts that can gain or lose millions as rates move, [SHOW 2] Section 7.12 examines credit risk: what a financial institution stands to lose if a counterparty defaults, and how central clearing and credit default swaps address that risk.
SOURCE: [Hull §7.12, p. 176–178]

### Scene 52: Explain swap credit exposure, central clearing, and credit default swaps
TEMPLATE: concept_card
DEFINES: credit exposure, credit default swap (CDS), reference entity, CDS spread
SHOW:
1. Text: "Single uncollateralized swap exposure = max(Swap value, 0) (Figure 7.14)"
2. Text: "Currency swaps have higher credit risk than interest rate swaps (principals exchanged at end)"
3. Text: "Central counterparties (CCPs): LCH.Clearnet cleared > \$350 trillion notional in 2013"
4. Text: "Credit default swap (CDS): buyer pays CDS spread (e.g., 120 bps = \$1.2M/yr on \$100M) for default protection on a reference entity"
SAY:
If a counterparty defaults on an uncollateralized swap, [SHOW 1] the institution loses only when the swap has a positive value—far less than a loan of the same principal. [SHOW 2] Currency swaps carry greater credit risk than interest rate swaps because principals are exchanged at maturity. [SHOW 3] To curb this risk, regulators require standardized swaps to clear through central counterparties like LCH.Clearnet, which cleared over 350 trillion dollars in 2013. [SHOW 4] Separately, a credit default swap, or CDS, acts like default insurance: a buyer pays an annual CDS spread—say 1.2 million dollars on 100 million—and receives the loss if the reference entity defaults.
SOURCE: [Hull §7.12, Figure 7.14, p. 176–178]

## 7.13 Other types of swaps
### Scene 53: Bridge from credit risk to nonstandard swap variations
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "7.1–7.12: Plain vanilla, currency, and credit default swaps"
2. Text: "7.13: Other types of swaps — customizing principals, tenors, assets, and options"
SAY:
[SHOW 1] Having mastered plain vanilla interest rate swaps, currency swaps, and credit default swaps, [SHOW 2] Section 7.13 surveys how financial engineers customize swap principals, reset timing, underlying assets, and embedded options.
SOURCE: [Hull §7.13, p. 178]

### Scene 54: Survey variations on interest rate swaps
TEMPLATE: definition_card
DEFINES: basis swap, amortizing swap, step-up swap, forward swap, constant maturity swap (CMS), constant maturity Treasury (CMT) swap, compounding swap, LIBOR-in-arrears swap, accrual swap
SHOW:
1. Text: "Reference & principal tweaks: basis swap (two floating rates), amortizing swap (principal ↓), step-up swap (principal ↑), forward swap (delayed start)"
2. Text: "Rate-benchmark tweaks: CMS swap (LIBOR vs. swap rate), CMT swap (LIBOR vs. Treasury yield)"
3. Text: "Timing & accrual tweaks: compounding swap (single end payment), LIBOR-in-arrears (set & paid same day), accrual swap (accrues in a rate range)"
SAY:
Standard swaps are easily tailored. [SHOW 1] A basis swap exchanges two different floating rates, such as commercial paper for LIBOR; an amortizing swap shrinks principal over time, a step-up swap grows it, and a forward swap delays the start. [SHOW 2] A constant maturity swap, or CMS, exchanges LIBOR for a longer-term swap rate, while a CMT swap uses a Treasury yield. [SHOW 3] Finally, a compounding swap rolls interest to one final payment, a LIBOR-in-arrears swap sets and pays LIBOR on the same date, and an accrual swap accrues interest only while the rate stays within a range.
SOURCE: [Hull §7.13, p. 178–179]

### Scene 55: Survey diff swaps, equity swaps, embedded options, and exotic swaps
TEMPLATE: definition_card
DEFINES: diff swap, equity swap, extendable swap, puttable swap, swaption, commodity swap, volatility swap
SHOW:
1. Text: "Diff swap (quanto): interest rate in one currency applied to principal in another (e.g., US LIBOR on £10M)"
2. Text: "Equity swap: total return on an equity index (e.g., S&P 500) exchanged for fixed or floating interest"
3. Text: "Embedded options: extendable swap (extend life), puttable swap (terminate early), swaption (option to enter a swap)"
4. Text: "Commodity swap (series of commodity forwards) & volatility swap (preagreed vs. realized volatility)"
SAY:
Swaps also cross asset classes and add option features. [SHOW 1] A diff swap—or quanto—applies one currency's interest rate to another currency's principal. [SHOW 2] An equity swap exchanges an index's total return, including dividends, for fixed or floating interest. [SHOW 3] Extendable and puttable swaps let a party lengthen or end a swap early, while swaptions grant the right to enter a swap later. [SHOW 4] Commodity swaps bundle commodity forwards, and volatility swaps exchange fixed volatility for realized volatility—leaving swap design limited mostly by imagination.
SOURCE: [Hull §7.13, p. 179–180]

### Scene 56: Recap Chapter 7 and preview Chapter 8
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "7.1–7.6: Interest rate swaps transform assets/liabilities; swap rates extend the LIBOR/swap zero curve"
2. Text: "7.7–7.11: Value interest rate and currency swaps as two bonds OR a portfolio of forwards/FRAs"
3. Text: "7.12–7.13: Credit exposure = max(swap value, 0); CCPs and CDSs manage credit risk; custom swap structures"
4. Text: "Next (Chapter 8): Securitization and the credit crisis of 2007"
SAY:
To wrap up Chapter 7: [SHOW 1] interest rate swaps exchange fixed and floating cash flows on a notional principal and extend the LIBOR/swap zero curve. [SHOW 2] Both interest rate and currency swaps can be valued either as two bonds or as a portfolio of forwards or FRAs. [SHOW 3] Because OTC swaps create counterparty credit risk, central clearing and credit default swaps play vital roles alongside custom swap variations. [SHOW 4] In Chapter 8, we examine securitization and the 2007 credit crisis.
SOURCE: [Hull §7 Summary, p. 180–181; §8, p. 184]

