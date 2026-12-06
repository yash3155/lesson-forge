### Scene 1: Pose Chapter 7's big question using the 1981 IBM–World Bank deal
TEMPLATE: concept_card
DEFINES: swap, over-the-counter (OTC)
SHOW:
1. `1981: IBM (German deutsche marks & Swiss francs) ↔ World Bank (US dollars)`
2. `Big question: How can two companies trade future cash flows without issuing new debt?`
3. `Swap — an over-the-counter (OTC) agreement between two companies to exchange cash flows in the future`
SAY:
In 1981, the World Bank had US dollar borrowings and wanted German deutsche marks and Swiss francs, while IBM already held borrowings in those European currencies [SHOW 1]. Instead of issuing new debt, they agreed to pay each other's interest [SHOW 2]. That deal launched the market for a swap: an over-the-counter agreement between two companies to exchange cash flows in the future [SHOW 3].
SOURCE: [Hull Ch. 7, p. 152] [57–58]

---

## 7.1 Mechanics of interest rate swaps

### Scene 2: Link the opening swap concept to interest rate swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.1 — Mechanics of interest rate swaps`
2. `Lesson path: Cash flows → Bond equivalence → Transforming loans & assets → Market makers`
SAY:
Now that we know a swap trades future cash flows, Section 7.1 zooms in on the most common type: trading fixed interest for floating interest [SHOW 1]. We will trace the exact cash flows, see why a swap mirrors two bonds, transform loans and assets, and meet the market makers who quote swap rates [SHOW 2].
SOURCE: [Hull §7.1, p. 153] [59–61]

### Scene 3: Introduce the Microsoft–Intel swap and core terminology
TEMPLATE: definition_card
DEFINES: interest rate swap, London Interbank Offered Rate (LIBOR), LIBOR-for-fixed swap, fixed-rate payer, floating-rate payer, notional principal (notional)
SHOW:
1. `3-year deal (March 5, 2014) between Microsoft and Intel on $100 million`
2. `Interest rate swap: exchange fixed interest for floating interest on a notional principal`
3. `Microsoft (fixed-rate payer) pays 5% per annum (semiannual compounding)`
4. `Intel (floating-rate payer) pays 6-month LIBOR (London Interbank Offered Rate)`
5. `Notional principal (notional): $100 million — used only to calculate interest, never exchanged`
SAY:
Picture a hypothetical 3-year deal started on March 5, 2014, between Microsoft and Intel on 100 million dollars [SHOW 1]. This is an interest rate swap, and because the floating leg uses the London Interbank Offered Rate—or LIBOR, the rate AA-rated banks borrow at—it is a LIBOR-for-fixed swap [SHOW 2]. Microsoft, the fixed-rate payer, pays 5% per year compounded semiannually [SHOW 3]. Intel, the floating-rate payer, pays 6-month LIBOR [SHOW 4]. That 100 million dollars is the notional principal: it only sizes the interest payments and is never exchanged [SHOW 5].
SOURCE: [Hull §7.1, pp. 153–155] [59–65]

### Scene 4: Walk through Microsoft's semiannual cash flows (Table 7.1)
TEMPLATE: cashflow_timeline
DEFINES: none
SHOW:
1. `Sept. 5, 2014 (using Mar. 5, 2014 LIBOR = 4.20%):`
2. `Floating received: +$2.10 million | Fixed paid: −$2.50 million | Net: −$0.40 million`
3. `Mar. 5, 2015 (using Sept. 5, 2014 LIBOR = 4.80%):`
4. `Floating received: +$2.40 million | Fixed paid: −$2.50 million | Net: −$0.10 million`
5. `Remaining 4 exchanges (Sept. 2015–Mar. 2017): Net = +0.15, +0.25, +0.30, +0.45 ($ millions)`
SAY:
Payments occur every 6 months, and each floating payment uses the 6-month LIBOR rate set 6 months earlier [SHOW 1]. On September 5, 2014, using March's 4.2% LIBOR, Intel owes 0.5 times 0.042 times 100 million dollars, or 2.1 million dollars, while Microsoft owes 2.5 million dollars fixed—so Microsoft pays only the 0.4 million dollar net difference [SHOW 2]. Six months later, with LIBOR at 4.8% [SHOW 3], Intel owes 2.4 million dollars, so Microsoft pays just 0.1 million dollars [SHOW 4]. Over all 6 exchanges, Table 7.1 tracks these net flows as LIBOR rises [SHOW 5].
SOURCE: [Hull §7.1, pp. 153–154, Table 7.1] [62–66]

### Scene 5: Correct the misconception that a swap is unrelated to bonds (Table 7.2)
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: An interest rate swap is completely different from holding or issuing bonds.`
2. `Correction: Adding +$100 million and −$100 million at maturity (Mar. 5, 2017: +102.95 vs. −102.50) leaves the +0.45 net flow unchanged.`
3. `Result: Microsoft = long a floating-rate bond + short a fixed-rate bond; Intel = the reverse.`
SAY:
Many beginners think a swap has nothing to do with bonds because no principal changes hands [SHOW 1]. Yet imagine adding an exchange of 100 million dollars for 100 million dollars at the end of Table 7.1 on March 5, 2017 [SHOW 2]. Those equal principals cancel out with zero financial value, leaving the exact same net cash flow of 0.45 million dollars. Viewed this way, Microsoft is simply long a floating-rate bond and short a fixed-rate bond, while Intel holds the opposite pair [SHOW 3].
SOURCE: [Hull §7.1, pp. 154–155, Table 7.2]

### Scene 6: Transform a liability or an asset using the swap (Figures 7.2 & 7.3)
TEMPLATE: worked_example
DEFINES: basis point
SHOW:
1. `Basis point = 0.01% (one-hundredth of 1%)`
2. `Liability (Microsoft): pays (LIBOR + 0.1%) − receives LIBOR + pays 5% = 5.1% fixed`
3. `Liability (Intel): pays 5.2% + pays LIBOR − receives 5% = LIBOR + 0.2% (LIBOR + 20 basis points)`
4. `Asset: Microsoft 4.7% bond → LIBOR − 30 basis points; Intel LIBOR − 20 basis points → 4.8% fixed`
SAY:
Why enter a swap? First, define a basis point as one-hundredth of 1%, or 0.01% [SHOW 1]. Suppose Microsoft borrowed 100 million dollars at LIBOR plus 10 basis points. Adding the swap cancels LIBOR and locks in 5.1% fixed [SHOW 2]. Meanwhile, Intel's 5.2% fixed loan transforms into a floating rate of LIBOR plus 20 basis points [SHOW 3]. Swaps transform assets the same way: Microsoft turns a 4.7% bond into LIBOR minus 30 basis points, while Intel turns LIBOR minus 20 basis points into 4.8% fixed [SHOW 4].
SOURCE: [Hull §7.1, pp. 155–156, Figures 7.2–7.3] [68–73]

### Scene 7: Explain financial intermediaries, market makers, and Equation (7.1) (Table 7.3)
TEMPLATE: formula_derivation
DEFINES: market maker, warehousing, swap rate, B_fix, B_fl
SHOW:
1. `Market maker (warehousing): quotes 3 to 4 basis points bid–offer spread (e.g., 2-year: 6.03% bid, 6.06% offer → 6.045% swap rate)`
2. `Value of a new swap at the swap rate = 0`
3. ```latex
B_{\text{fix}} = B_{\text{fl}} \quad (7.1)
```
SAY:
In practice, companies deal through a bank acting as a market maker—warehousing swaps even without an immediate offsetting client—and earning a bid–offer spread of about 3 or 4 basis points [SHOW 1]. The average of the bid and offer fixed rates is the swap rate, such as 6.045% for a 2-year swap in Table 7.3. Because a new swap priced at the swap rate is worth zero [SHOW 2], Equation 7.1 tells us that the value of the underlying fixed-rate bond equals the value of the underlying floating-rate bond [SHOW 3].
SOURCE: [Hull §7.1, pp. 157–158, Table 7.3, Eq. (7.1)] [74–79]

---

## 7.2 Day count issues

### Scene 8: Link Section 7.1's simplified numbers to real-world day counts
TEMPLATE: roadmap
DEFINES: day count convention
SHOW:
1. `Where we are: Section 7.2 — Day count issues`
2. `Link to 7.1: Table 7.1 ignored day count conventions; real swap payments depend on exact calendar days`
SAY:
In Section 7.1, we simplified every 6-month period to an exact half-year [SHOW 1]. Now in Section 7.2, we see how day count conventions—the rules from Section 6.1 for counting days between payments—adjust those swap cash flows in practice [SHOW 2].
SOURCE: [Hull §7.2, p. 158]

### Scene 9: Correct the 0.5-year LIBOR payment misconception with the Actual/360 formula
TEMPLATE: misconception_split
DEFINES: actual/360, L, R, n
SHOW:
1. `Misconception: 6-month LIBOR at 4.2% on $100 million always pays 0.5 × 0.042 × $100 million = $2.10 million.`
2. `Correction: US 6-month LIBOR uses actual/360, and March 5, 2014 to September 5, 2014 has 184 days.`
3. ```latex
\text{Floating cash flow} = \frac{L R n}{360}
```
4. ```latex
\text{Floating cash flow} = 100 \times 0.042 \times \frac{184}{360}
```
5. ```latex
\text{Floating cash flow} = \$2.1467\text{ million}
```
SAY:
A common mistake is assuming 6-month LIBOR at 4.2% on 100 million dollars pays exactly 2.10 million dollars [SHOW 1]. In reality, US 6-month LIBOR is quoted on an actual/360 basis, and March 5, 2014 to September 5, 2014 spans 184 actual days [SHOW 2]. So the floating cash flow equals principal times the LIBOR rate times actual days divided by 360 [SHOW 3]. Plugging in 100 million dollars, 0.042, and 184 over 360 [SHOW 4] gives 2.1467 million dollars instead of 2.10 million [SHOW 5].
SOURCE: [Hull §7.2, pp. 158–159] [79–80]

### Scene 10: Compare fixed-rate and floating-rate day count conventions
TEMPLATE: comparison_table
DEFINES: actual/365, 30/360
SHOW:
1. `Floating leg (LIBOR): actual/360 (1 year of 365 days earns 365/360 × quoted rate)`
2. `Fixed leg (swap): actual/365 or 30/360 (applies to a full year)`
3. `To compare rates: multiply 6-month LIBOR by 365/360, or multiply fixed rate by 360/365`
SAY:
Because LIBOR uses actual/360, a full 365-day year earns 365/360 times the quoted LIBOR rate [SHOW 1]. By contrast, the fixed rate in a swap is usually quoted on an actual/365 or 30/360 basis, so fixed payments can also vary slightly across dates [SHOW 2]. To compare the two rates directly, you either multiply 6-month LIBOR by 365/360 or multiply the fixed rate by 360/365 [SHOW 3].
SOURCE: [Hull §7.2, p. 159]

### Scene 11: Recap Sections 7.1 and 7.2
TEMPLATE: recap
DEFINES: none
SHOW:
1. `7.1: Interest rate swaps trade fixed for floating on a notional principal (= two bonds; B_fix = B_fl at swap rate)`
2. `7.2: Actual cash flows use actual/360 for LIBOR (LRn/360) and actual/365 or 30/360 for fixed`
SAY:
To wrap up: an interest rate swap exchanges fixed for floating interest on a notional principal, transforms assets or liabilities, and equals the difference between two bonds—with both bonds equal at the swap rate [SHOW 1]. In practice, day counts like actual/360 for LIBOR and actual/365 or 30/360 for fixed determine every exact payment [SHOW 2].
SOURCE: [Hull §7.1–7.2, pp. 153–159] [59–81]

## 7.3 Confirmations

### Scene 12: Link day count rules to the legal agreement behind a swap
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.3 — Confirmations`
2. `Link to 7.2: Day counts, payment dates, and default rules must be written into a binding legal contract`
SAY:
In Section 7.2, we saw how day count conventions shape every swap payment [SHOW 1]. Now in Section 7.3, we look at the legal paperwork that locks in those exact day counts, payment calendars, and default rules so both sides know their exact obligations [SHOW 2].
SOURCE: [Hull §7.3, p. 159]

### Scene 13: Introduce swap confirmations and ISDA Master Agreements (Business Snapshot 7.1)
TEMPLATE: definition_card
DEFINES: confirmation, International Swaps and Derivatives Association (ISDA), Master Agreement
SHOW:
1. `Trade: Microsoft (5.015% fixed, Actual/365) ↔ Goldman Sachs (6-month LIBOR, Actual/360) on USD 100 million`
2. `Dates: Trade 27-February-2014 | Effective 5-March-2014 | Termination 5-March-2017`
3. `International Swaps and Derivatives Association (ISDA) — sets standard Master Agreements for all OTC trades between two parties`
4. `Confirmation — the signed legal agreement specifying one swap's exact terms`
SAY:
Look at the 3-year swap between Microsoft and Goldman Sachs from Section 7.1 [SHOW 1]. Both sides must agree on the trade date of 27-February-2014, effective date of 5-March-2014, and termination date of 5-March-2017 [SHOW 2]. Rather than drafting a full contract from scratch each time, the International Swaps and Derivatives Association, or ISDA, provides standard Master Agreements defining terminology and default rules across all trades between two parties [SHOW 3]. Each individual swap then needs only a signed confirmation listing its specific terms [SHOW 4].
SOURCE: [Hull §7.3, pp. 159–160, Business Snapshot 7.1]

### Scene 14: Walk through business day conventions when a payment falls on a weekend
TEMPLATE: worked_example
DEFINES: following business day convention, modified following business day convention, preceding business day convention, modified preceding business day convention
SHOW:
1. `Scheduled payment dates: Each 5-March and 5-September (5-September-2014 to 5-March-2017)`
2. `Calendar check: March 5, 2016 is a Saturday (Holiday calendar: US)`
3. `Following business day convention → payment moves to next business day: March 7, 2016`
4. `Other conventions: modified following (stays in same month), preceding, modified preceding`
SAY:
In Business Snapshot 7.1, payments are scheduled for every 5-March and 5-September [SHOW 1]. What happens when March 5, 2016 falls on a Saturday [SHOW 2]? Because the trade uses the US holiday calendar and the following business day convention, the payment shifts to the next US business day, Monday, March 7, 2016 [SHOW 3]. Other contracts use the modified following business day convention—moving backward if the next business day lands in a new month—or the preceding and modified preceding conventions [SHOW 4].
SOURCE: [Hull §7.3, pp. 159–160, Business Snapshot 7.1, fn. 4]

---

## 7.4 The comparative-advantage argument

### Scene 15: Link swap documentation to why companies use swaps in the first place
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.4 — The comparative-advantage argument`
2. `Big question: Why would a high-rated firm swap with a lower-rated firm that pays more in every market?`
SAY:
Now that we know how swaps work and how they are documented, Section 7.4 asks why companies use them to transform liabilities [SHOW 1]. Specifically, how can a top-rated borrower save money by swapping with a riskier borrower that faces higher rates everywhere [SHOW 2]?
SOURCE: [Hull §7.4, pp. 159–160]

### Scene 16: Present Table 7.4 and define comparative advantage
TEMPLATE: comparison_table
DEFINES: AAA, BBB, comparative advantage
SHOW:
1. `Loan needed: $10 million for 5 years (AAACorp wants floating; BBBCorp wants fixed)`
2. `AAACorp (AAA credit rating): 4.0% fixed | 6-month LIBOR − 0.1% floating`
3. `BBBCorp (BBB credit rating): 5.2% fixed | 6-month LIBOR + 0.6% floating`
4. `Spreads: Fixed difference = 1.2% | Floating difference = 0.7%`
5. `Comparative advantage: AAACorp in fixed-rate markets; BBBCorp in floating-rate markets`
SAY:
Suppose AAACorp, with an AAA credit rating, wants a floating-rate loan, while BBBCorp, with a BBB credit rating, wants a fixed-rate loan, both for 10 million dollars over 5 years [SHOW 1]. Table 7.4 shows AAACorp pays less in both markets [SHOW 2, SHOW 3]. Yet BBBCorp pays 1.2% more than AAACorp in fixed markets and only 0.7% more in floating markets [SHOW 4]. That smaller relative penalty gives BBBCorp a comparative advantage in floating-rate markets, and AAACorp a comparative advantage in fixed-rate markets [SHOW 5].
SOURCE: [Hull §7.4, pp. 160–161, Table 7.4, fn. 5–6] [137–139, 142]

### Scene 17: Derive the total apparent gain formula line by line
TEMPLATE: formula_derivation
DEFINES: a, b
SHOW:
1. ```latex
\text{Total apparent gain} = a - b
```
2. ```latex
\text{Total apparent gain} = 1.2\% - 0.7\%
```
3. ```latex
\text{Total apparent gain} = 0.5\%
```
SAY:
How big is the combined interest saving from exploiting that gap? The total apparent gain always equals the difference between the two companies' fixed-rate borrowing costs minus the difference between their floating-rate borrowing costs [SHOW 1]. Here, the fixed-rate spread is 1.2% and the floating-rate spread is 0.7% [SHOW 2]. Subtracting 0.7% from 1.2% leaves a total apparent gain of 0.5% per year to share among the participants [SHOW 3].
SOURCE: [Hull §7.4, p. 162]

### Scene 18: Trace the cash flows with and without a financial intermediary (Figures 7.6 & 7.7)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. `Direct swap (Fig. 7.6): AAACorp borrows 4% fixed, receives 4.35%, pays LIBOR → nets LIBOR − 0.35% (0.25% gain)`
2. `Direct swap (Fig. 7.6): BBBCorp borrows LIBOR + 0.6%, receives LIBOR, pays 4.35% → nets 4.95% (0.25% gain)`
3. `With intermediary (Fig. 7.7): AAACorp nets LIBOR − 0.33% (0.23% gain) | BBBCorp nets 4.97% (0.23% gain)`
4. `Intermediary spread: 4 basis points (0.04%) → Total gain: 0.23% + 0.23% + 0.04% = 0.50%`
SAY:
Each firm borrows where it has a comparative advantage, then swaps. In a direct swap, AAACorp borrows at 4%, receives 4.35% from BBBCorp, and pays LIBOR—netting LIBOR minus 0.35%, a 0.25% saving [SHOW 1]. BBBCorp borrows at LIBOR plus 0.6%, receives LIBOR, and pays 4.35%—netting 4.95%, also saving 0.25% [SHOW 2]. When a financial institution steps between them, AAACorp nets LIBOR minus 0.33% and BBBCorp nets 4.97%, each gaining 0.23% [SHOW 3], while the intermediary earns 4 basis points, or 0.04%, totaling 0.50% [SHOW 4].
SOURCE: [Hull §7.4, pp. 161–162, Figures 7.6–7.7] [140–144]

### Scene 19: Correct the misconception that BBBCorp locks in 4.97% risk-free
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: BBBCorp locks in a 4.97% fixed rate for 5 years, beating 5.2% by 0.23% risk-free.`
2. `Correction: 4.0% and 5.2% are 5-year rates, while LIBOR − 0.1% and LIBOR + 0.6% are 6-month rates reviewed every 6 months.`
3. `If BBBCorp's credit declines and its loan rolls over at LIBOR + 1.6% → effective rate jumps to 5.97%.`
4. `AAACorp locks in LIBOR − 0.33% for 5 years, but bears the financial institution's default risk.`
SAY:
It is tempting to think BBBCorp has locked in 4.97% fixed for 5 years [SHOW 1]. In reality, this comparative advantage is largely illusory: fixed quotes apply for 5 years, whereas floating quotes are reviewed every 6 months [SHOW 2]. If BBBCorp's credit worsens and its lender raises the rollover spread to LIBOR plus 1.6%, BBBCorp's effective rate jumps to 5.97%—and markets expect its spread to rise on average [SHOW 3]. Meanwhile, AAACorp locks in LIBOR minus 0.33% for 5 years, but takes on the financial institution's default risk [SHOW 4].
SOURCE: [Hull §7.4, pp. 162–163] [145–148]
## 7.5 The nature of swap rates

### Scene 20: Link Section 7.4's credit-risk insight to the riskiness of swap rates
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.5 — The nature of swap rates`
2. `Link to 7.4: Rolling 6-month credit exposure behaves differently from a 5-year loan`
SAY:
In Section 7.4, we saw why 5-year fixed-rate loans and 6-month floating-rate loans carry very different default risks [SHOW 1]. Now in Section 7.5, we apply that same logic to swap rates themselves—explaining why long-term swap rates are close to risk-free even though LIBOR only goes out to 12 months [SHOW 2].
SOURCE: [Hull §7.5, p. 163]

### Scene 21: Replicate the 5-year and 7-year swap rates with consecutive 6-month LIBOR loans
TEMPLATE: concept_card
DEFINES: AA, "continually refreshed" LIBOR rate
SHOW:
1. `LIBOR: rate at which AA-rated (second-highest credit rating) banks borrow up to 12 months`
2. `To earn the 5-year swap rate: lend for 6 months to an AA borrower, relend every 6 months to AA borrowers + swap LIBOR for the 5-year swap rate`
3. `5-year swap rate = credit risk of 10 consecutive 6-month LIBOR loans`
4. `7-year swap rate = credit risk of 14 consecutive 6-month LIBOR loans`
5. `"Continually refreshed" LIBOR rate (Collin-Dufesne and Solnik)`
SAY:
Remember from Section 4.1 that LIBOR is the rate at which AA-rated banks—the second-highest credit rating—borrow for up to 12 months [SHOW 1]. A bank can earn the 5-year swap rate by lending for 6 months to an AA borrower, relending every 6 months to other AA borrowers, and swapping that LIBOR income for the 5-year swap rate [SHOW 2]. That matches the credit risk of 10 consecutive 6-month LIBOR loans [SHOW 3], while a 7-year swap rate matches 14 consecutive 6-month loans [SHOW 4]. That is why researchers call swap rates continually refreshed LIBOR rates [SHOW 5].
SOURCE: [Hull §7.5, p. 163, fn. 8]

### Scene 22: Correct the misconception that a 5-year swap rate equals a 5-year AA borrowing rate
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: A 5-year swap rate equals the 5-year borrowing rate for an AA-rated bank (or is completely risk-free).`
2. `Correction: Swap rates are not risk-free, and 5-year swap rates are less than 5-year AA borrowing rates.`
3. `Reason: 10 consecutive 6-month loans to borrowers who are AA at the start of each period are much safer than one 5-year loan.`
SAY:
Beginners often assume a 5-year swap rate equals a 5-year AA borrowing rate, or that it is completely risk-free [SHOW 1]. In fact, swap rates are not risk-free—though they are close in normal markets—and 5-year swap rates are lower than 5-year AA borrowing rates [SHOW 2]. Lending for 10 successive 6-month periods to borrowers who are AA at the start of each period is far safer than lending to one borrower for 5 years when you only know it is AA at the start [SHOW 3].
SOURCE: [Hull §7.5, p. 163]

---

## 7.6 Determining the LIBOR/swap zero rates

### Scene 23: Link swap rates to constructing the LIBOR/swap zero curve
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.6 — Determining the LIBOR/swap zero rates`
2. `Link to 7.5: Extending the zero curve beyond 12 months using Eurodollar futures and swap rates`
SAY:
Section 7.5 showed us what swap rates represent economically [SHOW 1]. Now in Section 7.6, we put those swap rates to work—combining them with short-term LIBOR and Eurodollar futures to build a complete zero-coupon yield curve beyond 12 months [SHOW 2].
SOURCE: [Hull §7.6, p. 164]

### Scene 24: Show how swap rates define par yield bonds for bootstrapping
TEMPLATE: definition_card
DEFINES: LIBOR/swap zero curve, par yield bond, bootstrap method
SHOW:
1. `12 months: direct LIBOR rates → 2 years (sometimes 5 years): Eurodollar futures → longer maturities: swap rates`
2. `LIBOR/swap zero curve — zero-coupon yield curve built from LIBOR, Eurodollar futures, and swap rates`
3. `Newly issued floating-rate bond paying 6-month LIBOR = par (when discounted at LIBOR/swap zero curve)`
4. `By Eq. (7.1), B_fix = B_fl = notional principal → swap rates define par yield bonds (Table 7.3: 2-year = 6.045%, 3-year = 6.225%)`
5. `Bootstrap method — solve for zero rates step by step from shortest to longest maturity`
SAY:
Direct LIBOR quotes stop at 12 months, so traders use Eurodollar futures out to 2 years—sometimes 5 years—and then swap rates beyond that [SHOW 1] to build the LIBOR/swap zero curve [SHOW 2]. Why do swap rates work? A newly issued floating-rate bond paying 6-month LIBOR is always worth par when discounted at this curve [SHOW 3]. Since Equation 7.1 says the fixed and floating bonds are equal at the swap rate, the fixed bond also equals par—making swap rates par yield bonds, like 6.045% for 2 years in Table 7.3 [SHOW 4]. We then apply the bootstrap method to extract zero rates [SHOW 5].
SOURCE: [Hull §7.6, p. 164, fn. 9–10]

### Scene 25: Correct the misconception that a swap rate is already a zero rate
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: A 2-year swap rate of 5% means the 2-year LIBOR/swap zero rate is 5%.`
2. `Correction: 5% is a par yield (the coupon rate on a 2-year bond selling at par), not a zero rate.`
3. `To get the 2-year zero rate, you must discount each coupon at its own zero rate and solve for the 2-year rate.`
SAY:
It is easy to mistake a 2-year swap rate of 5% for the 2-year zero rate [SHOW 1]. In reality, 5% is a par yield—the semiannual coupon rate that makes a 2-year bond sell for par—not a zero-coupon rate [SHOW 2]. Because intermediate coupons are paid every 6 months and discounted at earlier zero rates, you must solve the par bond equation to find the true 2-year zero rate [SHOW 3].
SOURCE: [Hull §7.6, p. 164]

### Scene 26: Walk through Example 7.1 line by line
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. `Inputs: 6-, 12-, 18-month zero rates = 4%, 4.5%, 4.8% (continuous); 2-year semiannual swap rate = 5%; principal = $100`
2. ```latex
2.5e^{-0.04 \times 0.5} + 2.5e^{-0.045 \times 1.0} + 2.5e^{-0.048 \times 1.5} + 102.5e^{-2R} = 100
```
3. ```latex
R = 4.953\%
```
SAY:
Let us walk through Example 7.1. Suppose the 6-month, 12-month, and 18-month continuously compounded zero rates are 4%, 4.5%, and 4.8%, and the 2-year semiannual swap rate is 5% [SHOW 1]. That 5% swap rate means a 2-year, 100-dollar bond paying 2.5 dollars every 6 months sells for 100 dollars. Discounting the three 2.5-dollar coupons at 4%, 4.5%, and 4.8%, and the final 102.5-dollar payment at the unknown 2-year rate over 2 years, must equal 100 [SHOW 2]. Solving this equation gives a 2-year zero rate of 4.953% [SHOW 3].
SOURCE: [Hull §7.6, p. 164, Example 7.1]

### Scene 27: Recap Sections 7.5 and 7.6
TEMPLATE: recap
DEFINES: none
SHOW:
1. `7.5: Swap rates = "continually refreshed" LIBOR rates (less risky than 5-year AA loans)`
2. `7.6: Swap rates define par yield bonds → bootstrap the LIBOR/swap zero curve beyond 12 months`
SAY:
To recap: swap rates behave like continually refreshed LIBOR rates, making a 5-year swap rate safer and lower than a 5-year AA borrowing rate [SHOW 1]. Because newly issued swaps at the swap rate define par yield bonds, we can bootstrap them alongside LIBOR and Eurodollar futures to build the LIBOR/swap zero curve [SHOW 2].
SOURCE: [Hull §7.5–7.6, pp. 163–164]

🎬 Ready to continue with **Section 7.7 (Valuation of interest rate swaps)** and **Section 7.8 (Term structure effects)** starting at Scene 28 whenever you say the word.
## 7.7 Valuation of interest rate swaps

### Scene 28: Link the LIBOR/swap zero curve to valuing an existing swap
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.7 — Valuation of interest rate swaps`
2. `Link to 7.6: Use the LIBOR/swap zero curve to find a swap's mark-to-market value after initiation`
SAY:
In Section 7.6, we built the LIBOR/swap zero curve from LIBOR, Eurodollar futures, and swap rates [SHOW 1]. Now in Section 7.7, we put that curve to work to value an existing interest rate swap—whose value starts near zero at initiation, but turns positive or negative as market interest rates move [SHOW 2].
SOURCE: [Hull §7.7, pp. 164–165]

### Scene 29: Derive swap valuation in terms of bond prices
TEMPLATE: formula_derivation
DEFINES: V_swap, k^*, t^*, r^*
SHOW:
1. `Floating-rate payer (receives fixed, pays floating):`
2. ```latex
V_{\text{swap}} = B_{\text{fix}} - B_{\text{fl}}
```
3. `Fixed-rate payer (receives floating, pays fixed):`
4. ```latex
V_{\text{swap}} = B_{\text{fl}} - B_{\text{fix}}
```
5. ```latex
B_{\text{fl}} = (L + k^*)e^{-r^* t^*}
```
SAY:
Just like in Table 7.2, adding principal payments at maturity turns a swap into two bonds [SHOW 1]. For the floating-rate payer, the swap value equals the fixed-rate bond minus the floating-rate bond [SHOW 2]. For the fixed-rate payer [SHOW 3], it is the floating-rate bond minus the fixed-rate bond [SHOW 4]. We value the fixed-rate bond by discounting its coupons and principal. For the floating-rate bond, we only need the next already-known floating payment plus principal, discounted from the next payment date using the corresponding LIBOR/swap zero rate [SHOW 5].
SOURCE: [Hull §7.7, p. 165, Figure 7.8]

### Scene 30: Correct the misconception about forecasting future floating payments
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: To value B_fl, you must forecast every future LIBOR payment until maturity.`
2. `Correction: Immediately after any payment date, B_fl = L (par).`
3. `Just before the next payment at time t^*, B_fl = L + k^* → discount that single cash flow.`
SAY:
Beginners often think valuing the floating-rate bond requires forecasting every future LIBOR payment through maturity [SHOW 1]. In fact, immediately after any payment date, a floating-rate bond paying LIBOR is a fair deal worth its notional principal [SHOW 2]. Therefore, immediately before the next payment date, it is worth the notional principal plus that single already-determined floating payment—so today's value is just the present value of that one cash flow [SHOW 3].
SOURCE: [Hull §7.7, p. 165, Figure 7.8]

### Scene 31: Walk through Example 7.2 using the bond-price method (Table 7.5)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. `Inputs: Pay 3% fixed (semiannual), receive 6-month LIBOR on $100 million; 1.25 years left; zero rates 2.8% (3m), 3.2% (9m), 3.4% (15m); last LIBOR = 2.9%`
2. ```latex
k^* = 0.5 \times 0.029 \times 100 = \$1.4500\text{ million}
```
3. `Table 7.5: B_fix = 1.4895 + 1.4644 + 97.2766 = 100.2306 ($ millions)`
4. ```latex
B_{\text{fl}} = 101.4500 \times 0.9930 = 100.7423
```
5. ```latex
V_{\text{swap}} = 100.7423 - 100.2306 = 0.5117
```
SAY:
Let us walk through Example 7.2. A bank receives 6-month LIBOR and pays 3% on 100 million dollars with 1.25 years left, while zero rates are 2.8%, 3.2%, and 3.4%, and last period's LIBOR was 2.9% [SHOW 1]. That makes the next floating payment 1.4500 million dollars [SHOW 2]. Discounting the fixed payments of 1.5, 1.5, and 101.5 gives a fixed-bond value of 100.2306 million dollars [SHOW 3]. Discounting 101.4500 million dollars at 0.9930 gives a floating-bond value of 100.7423 million dollars [SHOW 4]. Subtracting gives +0.5117 million dollars, or −0.5117 million dollars for the opposite side [SHOW 5].
SOURCE: [Hull §7.7, pp. 165–166, Example 7.2, Table 7.5]

### Scene 32: Value the same swap as a portfolio of FRAs (Example 7.3, Table 7.6)
TEMPLATE: worked_example
DEFINES: forward rate agreement (FRA)
SHOW:
1. `Forward rate agreement (FRA): an agreement to exchange a fixed rate for LIBOR over a future period; valued by assuming forward rates are realized`
2. `3 months (0.25 yr): Fixed = −1.5000, Floating = +1.4500 → PV = −0.0497 ($ millions)`
3. ```latex
\text{9-month forward rate} = \frac{0.032 \times 0.75 - 0.028 \times 0.25}{0.5} = 0.034 \text{ (3.4\% continuous, 3.429\% semiannual)}
```
4. `9 months: Floating = 100 × 0.03429 × 0.5 = +1.7145; Net = +0.2145 → PV = +0.2094`
5. `15 months: Net = +0.3672 → PV = +0.3519 | Total V_swap = +0.5117 ($ millions)`
SAY:
The second approach treats every remaining exchange after the first as a forward rate agreement, or FRA, valued by assuming today's forward LIBOR rates will be realized [SHOW 1]. At 3 months, the already-known exchange has a present value of −0.0497 million dollars [SHOW 2]. For 9 months, the continuous forward rate between 3 and 9 months is 0.034, or 3.429% semiannually [SHOW 3], producing a floating inflow of 1.7145 million dollars and a present value of +0.2094 million dollars [SHOW 4]. Adding the 15-month FRA's +0.3519 million dollars gives +0.5117 million dollars—matching Example 7.2 [SHOW 5].
SOURCE: [Hull §7.7, pp. 166–167, Example 7.3, Table 7.6]

---

## 7.8 Term structure effects

### Scene 33: Link FRA decomposition to the shape of the yield curve
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.8 — Term structure effects`
2. `Link to 7.7: A new swap is worth zero overall, but what about each individual FRA inside it?`
SAY:
In Section 7.7, we saw that a swap is a portfolio of FRAs [SHOW 1]. Now in Section 7.8, we ask what the slope of the yield curve does to the values of those individual FRAs at the moment a new swap is signed [SHOW 2].
SOURCE: [Hull §7.8, p. 168]

### Scene 34: Correct the misconception that every FRA in a new swap is worth zero
TEMPLATE: misconception_split
DEFINES: term structure of interest rates
SHOW:
1. `Misconception: Because a new swap is worth zero, each individual FRA inside it is also worth zero.`
2. `Correction: Only the sum of the FRAs is zero; individual FRAs have positive and negative values.`
3. `Term structure of interest rates: upward-sloping → early forward rates < 5.0%, later forward rates > 5.0%`
SAY:
It is easy to assume that if a brand-new swap is worth zero, every individual exchange inside it must also be worth zero [SHOW 1]. In reality, only the sum of the underlying FRAs is close to zero [SHOW 2]. When the term structure of interest rates—the relationship between interest rates and maturities—slopes upward, forward rates start below Microsoft's 5.0% fixed rate on early dates and rise above 5.0% on later dates [SHOW 3].
SOURCE: [Hull §7.8, p. 168]

### Scene 35: Plot individual FRA values against maturity (Figure 7.9)
TEMPLATE: line_chart
DEFINES: none
SHOW:
1. `Microsoft (pays 5.0% fixed, receives LIBOR): FRA > 0 if forward rate > 5.0%; = 0 if 5.0%; < 0 if < 5.0%`
2. `Figure 7.9(a) (positive early, negative late): upward-sloping + receive fixed, OR downward-sloping + receive floating`
3. `Figure 7.9(b) (negative early, positive late): upward-sloping + receive floating, OR downward-sloping + receive fixed`
SAY:
For Microsoft, paying 5.0% fixed and receiving LIBOR, an FRA has positive value whenever the forward rate exceeds 5.0% and negative value when it is below 5.0% [SHOW 1]. Figure 7.9(a) shows positive early FRAs and negative later FRAs—which happens when the curve slopes upward and you receive fixed, or slopes downward and you receive floating [SHOW 2]. Figure 7.9(b) shows the reverse: negative early FRAs and positive later FRAs [SHOW 3].
SOURCE: [Hull §7.8, pp. 168–169, Figure 7.9]

### Scene 36: Recap Sections 7.7 and 7.8
TEMPLATE: recap
DEFINES: none
SHOW:
1. `7.7: Value an interest rate swap either as two bonds (B_fl − B_fix) or as FRAs assuming forward rates are realized`
2. `7.8: A zero-value swap can still have offsetting positive and negative FRAs depending on yield-curve slope`
SAY:
To recap: you can value an interest rate swap either as the difference between a fixed-rate bond and a floating-rate bond, or as a portfolio of FRAs assuming forward rates are realized—both give the exact same value [SHOW 1]. And even when a new swap is worth zero overall, an upward- or downward-sloping yield curve creates offsetting positive and negative FRAs across maturities [SHOW 2].
SOURCE: [Hull §7.7–7.8, pp. 164–169]

🎬 Ready to continue with **Section 7.9 (Fixed-for-fixed currency swaps)** and **Section 7.10 (Valuation of fixed-for-fixed currency swaps)** starting at Scene 37 whenever you say the word.

## 7.5 The nature of swap rates

### Scene 1: Link Section 7.4's credit-risk insight to the nature of swap rates
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.5 — The nature of swap rates`
2. `Link to 7.4: Rolling 6-month credit exposure behaves differently from a 5-year loan`
SAY:
In Section 7.4, we saw why 5-year fixed-rate loans and 6-month floating-rate loans carry very different default risks [SHOW 1]. Now in Section 7.5, we apply that same insight to swap rates themselves—explaining why long-term swap rates sit close to risk-free even though LIBOR only goes out to 12 months [SHOW 2].
SOURCE: [Hull §7.5, p. 163] [136–137]

### Scene 2: Replicate 5-year and 7-year swap rates with consecutive 6-month LIBOR loans
TEMPLATE: concept_card
DEFINES: AA, "continually refreshed" LIBOR rate
SHOW:
1. `LIBOR: rate at which AA-rated (second-highest credit rating) banks borrow up to 12 months`
2. `Earn the 5-year swap rate: lend for 6 months to a AA borrower, relend every 6 months to AA borrowers, and swap LIBOR for the 5-year swap rate`
3. `5-year swap rate = credit risk of 10 consecutive 6-month LIBOR loans`
4. `7-year swap rate = credit risk of 14 consecutive 6-month LIBOR loans`
5. `"Continually refreshed" LIBOR rate (Collin-Dufesne and Solnik)`
SAY:
Remember from Section 4.1 that LIBOR is the rate at which AA-rated banks—the second-highest credit rating—borrow for up to 12 months [SHOW 1]. A financial institution can earn the 5-year swap rate by lending for 6 months to a AA borrower, relending every 6 months to other AA borrowers, and swapping that LIBOR income for the 5-year swap rate [SHOW 2]. That matches the credit risk of 10 consecutive 6-month LIBOR loans [SHOW 3], while a 7-year swap rate matches 14 consecutive 6-month loans [SHOW 4]. That is why researchers call swap rates continually refreshed LIBOR rates [SHOW 5].
SOURCE: [Hull §7.5, p. 163, fn. 8] [136–138]

### Scene 3: Correct the misconception that a 5-year swap rate equals a 5-year AA borrowing rate
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: A 5-year swap rate equals the 5-year borrowing rate for a AA-rated bank (or is completely risk-free).`
2. `Correction: Swap rates are not risk-free, and 5-year swap rates are less than 5-year AA borrowing rates.`
3. `Reason: 10 consecutive 6-month loans to borrowers who are AA at the start of each period are much safer than one 5-year loan.`
SAY:
Beginners often assume a 5-year swap rate equals a 5-year AA borrowing rate, or that it is completely risk-free [SHOW 1]. In fact, swap rates are not risk-free—though they are reasonably close in normal market conditions—and 5-year swap rates are lower than 5-year AA borrowing rates [SHOW 2]. Lending for 10 successive 6-month periods to borrowers who are always AA at the start of each period is far safer than lending to one borrower for 5 years when you only know it is AA at the start [SHOW 3].
SOURCE: [Hull §7.5, p. 163] [137–138]

---

## 7.6 Determining the LIBOR/swap zero rates

### Scene 4: Link swap rates to constructing the LIBOR/swap zero curve
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.6 — Determining the LIBOR/swap zero rates`
2. `Link to 7.5: Extending the zero curve beyond 12 months using Eurodollar futures and swap rates`
SAY:
Section 7.5 showed us what swap rates represent economically [SHOW 1]. Now in Section 7.6, we put those swap rates to work—combining them with short-term LIBOR and Eurodollar futures to build a complete zero-coupon yield curve beyond 12 months [SHOW 2].
SOURCE: [Hull §7.6, p. 164]

### Scene 5: Show how swap rates define par yield bonds for bootstrapping
TEMPLATE: definition_card
DEFINES: LIBOR/swap zero curve, par yield bond, bootstrap method
SHOW:
1. `12 months: direct LIBOR rates → 2 years (sometimes 5 years): Eurodollar futures → longer maturities: swap rates`
2. `LIBOR/swap zero curve — zero-coupon yield curve built from LIBOR, Eurodollar futures, and swap rates`
3. `Newly issued floating-rate bond paying 6-month LIBOR = par (when discounted at LIBOR/swap zero curve)`
4. `By Eq. (7.1), B_fix = B_fl = notional principal → swap rates define par yield bonds (Table 7.3: 2-year = 6.045%, 3-year = 6.225%)`
5. `Bootstrap method — solve for zero rates step by step from shortest to longest maturity`
SAY:
Direct LIBOR observations stop at 12 months, so traders use Eurodollar futures out to 2 years—sometimes 5 years—and swap rates beyond that [SHOW 1] to build the LIBOR/swap zero curve [SHOW 2]. Why do swap rates work? A newly issued floating-rate bond paying 6-month LIBOR is always worth par when discounted at this curve [SHOW 3]. Since Equation 7.1 says the fixed and floating bonds are equal at the swap rate, the fixed bond also equals par—defining par yield bonds, like 6.045% for 2 years in Table 7.3 [SHOW 4]. We then apply the bootstrap method to extract zero rates [SHOW 5].
SOURCE: [Hull §7.6, p. 164, fn. 9–10] [139–141]

### Scene 6: Correct the misconception that a swap rate is already a zero rate
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: A 2-year swap rate of 5% means the 2-year LIBOR/swap zero rate is 5%.`
2. `Correction: 5% is a par yield (the coupon rate on a 2-year bond selling at par), not a zero rate.`
3. `To get the 2-year zero rate, you must discount each coupon at its own zero rate and solve for the 2-year rate.`
SAY:
It is easy to mistake a 2-year swap rate of 5% for the 2-year zero rate [SHOW 1]. In reality, 5% is a par yield—the semiannual coupon rate that makes a 2-year bond sell for par—not a zero-coupon rate [SHOW 2]. Because intermediate coupons are paid every 6 months and discounted at earlier zero rates, you must solve the par bond equation to find the true 2-year zero rate [SHOW 3].
SOURCE: [Hull §7.6, p. 164] [140–142]

### Scene 7: Walk through Example 7.1 line by line
TEMPLATE: worked_example
DEFINES: R
SHOW:
1. `Inputs: 6-, 12-, 18-month zero rates = 4%, 4.5%, 4.8% (continuous); 2-year semiannual swap rate = 5%; principal = $100`
2. ```latex
2.5e^{-0.04 \times 0.5} + 2.5e^{-0.045 \times 1.0} + 2.5e^{-0.048 \times 1.5} + 102.5e^{-2R} = 100
```
3. ```latex
R = 4.953\%
```
SAY:
Let us walk through Example 7.1. Suppose the 6-month, 12-month, and 18-month continuously compounded zero rates are 4%, 4.5%, and 4.8%, and the 2-year semiannual swap rate is 5% [SHOW 1]. That 5% swap rate means a 2-year, 100-dollar bond paying 2.5 dollars every 6 months sells for par. Discounting the three 2.5-dollar coupons at 4%, 4.5%, and 4.8%, plus the final 102.5-dollar payment at the unknown 2-year zero rate over 2 years, must equal 100 [SHOW 2]. Solving this equation gives a 2-year zero rate of 4.953% [SHOW 3].
SOURCE: [Hull §7.6, p. 164, Example 7.1] [141–142]

### Scene 8: Recap Sections 7.5 and 7.6
TEMPLATE: recap
DEFINES: none
SHOW:
1. `7.5: Swap rates = "continually refreshed" LIBOR rates (less risky than 5-year AA loans)`
2. `7.6: Swap rates define par yield bonds → bootstrap the LIBOR/swap zero curve beyond 12 months`
SAY:
To recap: swap rates behave like continually refreshed LIBOR rates, making a 5-year swap rate safer and lower than a 5-year AA borrowing rate [SHOW 1]. Because newly issued swaps at the swap rate define par yield bonds, we can bootstrap them alongside LIBOR and Eurodollar futures to build the LIBOR/swap zero curve [SHOW 2].
SOURCE: [Hull §7.5–7.6, pp. 163–164] [136–142]

🎬 Would you like me to continue with the narration script for **Sections 7.7 and 7.8** or **Sections 7.9 and 7.10** next?

## 7.7 Valuation of interest rate swaps

### Scene 9: Link the LIBOR/swap zero curve to valuing an existing swap
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.7 — Valuation of interest rate swaps`
2. `Link to 7.6: Use the LIBOR/swap zero curve to find a swap's value after initiation`
SAY:
In Section 7.6, we built the LIBOR/swap zero curve from LIBOR, Eurodollar futures, and swap rates [SHOW 1]. Now in Section 7.7, we use that curve to value an existing interest rate swap—which starts worth close to zero at initiation, but can turn positive or negative as market rates move [SHOW 2].
SOURCE: [Hull §7.7, pp. 164–165]

### Scene 10: Derive swap valuation in terms of bond prices
TEMPLATE: formula_derivation
DEFINES: V_swap, k^*, t^*, r^*
SHOW:
1. `Floating-rate payer (receives fixed, pays floating):`
2. ```latex
V_{\text{swap}} = B_{\text{fix}} - B_{\text{fl}}
```
3. `Fixed-rate payer (receives floating, pays fixed):`
4. ```latex
V_{\text{swap}} = B_{\text{fl}} - B_{\text{fix}}
```
5. ```latex
B_{\text{fl}} = (L + k^*)e^{-r^* t^*}
```
SAY:
Just as in Table 7.2, adding principal payments at maturity turns a swap into two bonds without changing its value [SHOW 1]. For the floating-rate payer, the swap value equals the fixed-rate bond minus the floating-rate bond [SHOW 2]. For the fixed-rate payer [SHOW 3], it is the floating-rate bond minus the fixed-rate bond [SHOW 4]. We value the fixed-rate bond like any coupon bond. For the floating-rate bond, we only discount the notional principal plus the next already-known floating payment back from the next payment date using that maturity's LIBOR/swap zero rate [SHOW 5].
SOURCE: [Hull §7.7, p. 165, Figure 7.8]

### Scene 11: Correct the misconception about forecasting future floating payments
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: To value B_fl, you must forecast every future LIBOR payment until maturity.`
2. `Correction: Immediately after any payment date, B_fl = L (par).`
3. `Just before the next payment at time t^*, B_fl = L + k^* → discount that single cash flow.`
SAY:
Beginners often assume valuing the floating-rate bond means forecasting every future LIBOR payment through maturity [SHOW 1]. In fact, immediately after any payment date, a floating-rate bond paying LIBOR is a fair deal worth its notional principal [SHOW 2]. Immediately before the next payment date, it is worth the notional principal plus that single already-determined floating payment—so today's value is simply the present value of that one cash flow [SHOW 3].
SOURCE: [Hull §7.7, p. 165, Figure 7.8]

### Scene 12: Walk through Example 7.2 using the bond-price method (Table 7.5)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. `Inputs: Receive 6-month LIBOR, pay 3% (semiannual) on $100 million; 1.25 years left; zero rates 2.8% (3m), 3.2% (9m), 3.4% (15m); last LIBOR = 2.9%`
2. ```latex
k^* = 0.5 \times 0.029 \times 100 = \$1.4500\text{ million}
```
3. `Table 7.5: B_fix = 1.4895 + 1.4644 + 97.2766 = 100.2306 ($ millions)`
4. ```latex
B_{\text{fl}} = 101.4500 \times 0.9930 = 100.7423
```
5. ```latex
V_{\text{swap}} = 100.7423 - 100.2306 = 0.5117
```
SAY:
Let us walk through Example 7.2. A financial institution receives 6-month LIBOR and pays 3% on 100 million dollars with 1.25 years left, while zero rates are 2.8%, 3.2%, and 3.4%, and last period's LIBOR was 2.9% [SHOW 1]. That makes the next floating payment 1.4500 million dollars [SHOW 2]. Discounting the fixed cash flows of 1.5, 1.5, and 101.5 gives a fixed-bond value of 100.2306 million dollars [SHOW 3]. Discounting 101.4500 million dollars by 0.9930 gives a floating-bond value of 100.7423 million dollars [SHOW 4]. Subtracting gives 0.5117 million dollars, or −0.5117 million dollars for the opposite side [SHOW 5].
SOURCE: [Hull §7.7, pp. 165–166, Example 7.2, Table 7.5]

### Scene 13: Value the same swap as a portfolio of FRAs (Example 7.3, Table 7.6)
TEMPLATE: worked_example
DEFINES: forward rate agreement (FRA)
SHOW:
1. `Forward rate agreement (FRA): an agreement to exchange a fixed rate for LIBOR over a future period; valued by assuming forward rates are realized`
2. `0.25 years: Fixed = −1.5000, Floating = +1.4500 → PV = −0.0497 ($ millions)`
3. ```latex
\text{Forward rate (3 to 9 months)} = \frac{0.032 \times 0.75 - 0.028 \times 0.25}{0.5} = 0.034 \text{ (3.4\% continuous, 3.429\% semiannual)}
```
4. `0.75 years: Floating = 100 × 0.03429 × 0.5 = +1.7145; Net = +0.2145 → PV = +0.2094`
5. `1.25 years: Net = +0.3672 → PV = +0.3519 | Total V_swap = +0.5117 ($ millions)`
SAY:
The second approach treats every remaining exchange after the first as a forward rate agreement, or FRA, valued by assuming today's forward rates are realized [SHOW 1]. At 0.25 years, the already-known exchange has a present value of −0.0497 million dollars [SHOW 2]. For 0.75 years, the continuous forward rate from 3 to 9 months is 0.034, or 3.429% semiannually [SHOW 3], giving a floating inflow of 1.7145 million dollars and a present value of +0.2094 million dollars [SHOW 4]. Adding the 1.25-year FRA's +0.3519 million dollars gives +0.5117 million dollars—matching Example 7.2 [SHOW 5].
SOURCE: [Hull §7.7, pp. 166–167, Example 7.3, Table 7.6]

---

## 7.8 Term structure effects

### Scene 14: Link FRA decomposition to the shape of the yield curve
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.8 — Term structure effects`
2. `Link to 7.7: A new swap is worth zero overall, but what about each individual FRA inside it?`
SAY:
In Section 7.7, we saw that an interest rate swap is a portfolio of FRAs [SHOW 1]. Now in Section 7.8, we ask what the slope of the yield curve does to the values of those individual FRAs at the moment a new swap is signed [SHOW 2].
SOURCE: [Hull §7.8, p. 168]

### Scene 15: Correct the misconception that every FRA in a new swap is worth zero
TEMPLATE: misconception_split
DEFINES: term structure of interest rates
SHOW:
1. `Misconception: Because a new swap is worth zero, each individual FRA inside it is also worth zero.`
2. `Correction: Only the sum of the FRAs is close to zero; individual FRAs have positive and negative values.`
3. `Term structure of interest rates: upward-sloping → early forward rates < 5.0%, later forward rates > 5.0%`
SAY:
It is easy to assume that if a new swap is worth zero, every individual exchange inside it must also be worth zero [SHOW 1]. In reality, only the sum of the underlying FRAs is close to zero [SHOW 2]. When the term structure of interest rates—how interest rates vary across maturities—is upward-sloping, forward rates start below Microsoft's 5.0% fixed rate on early dates and rise above 5.0% on later dates [SHOW 3].
SOURCE: [Hull §7.8, p. 168]

### Scene 16: Plot individual FRA values against maturity (Figure 7.9)
TEMPLATE: line_chart
DEFINES: none
SHOW:
1. `Microsoft (pays 5.0% fixed, receives LIBOR): FRA > 0 if forward rate > 5.0%; = 0 if 5.0%; < 0 if < 5.0%`
2. `Figure 7.9(a) (positive early, negative late): upward-sloping + receive fixed, OR downward-sloping + receive floating`
3. `Figure 7.9(b) (negative early, positive late): upward-sloping + receive floating, OR downward-sloping + receive fixed`
SAY:
For Microsoft, paying 5.0% fixed and receiving LIBOR, an FRA has positive value whenever the forward rate exceeds 5.0% and negative value when it is below 5.0% [SHOW 1]. Figure 7.9(a) shows positive early FRAs and negative later FRAs—which happens when the curve slopes upward and you receive fixed, or slopes downward and you receive floating [SHOW 2]. Figure 7.9(b) shows the reverse: negative early FRAs and positive later FRAs [SHOW 3].
SOURCE: [Hull §7.8, pp. 168–169, Figure 7.9]

### Scene 17: Recap Sections 7.7 and 7.8
TEMPLATE: recap
DEFINES: none
SHOW:
1. `7.7: Value an interest rate swap either as two bonds (B_fl − B_fix) or as FRAs assuming forward rates are realized`
2. `7.8: A zero-value swap can still have offsetting positive and negative FRAs depending on yield-curve slope`
SAY:
To recap: you can value an interest rate swap either as the difference between a fixed-rate bond and a floating-rate bond, or as a portfolio of FRAs assuming forward rates are realized—both give the exact same value [SHOW 1]. And even when a new swap is worth zero overall, an upward- or downward-sloping yield curve creates offsetting positive and negative FRAs across maturities [SHOW 2].
SOURCE: [Hull §7.7–7.8, pp. 164–169]

🎬 Ready to continue with **Sections 7.9 and 7.10** (currency swaps and their valuation) whenever you'd like.
## 7.9 Fixed-for-fixed currency swaps

### Scene 18: Link single-currency interest rate swaps to currency swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.9 — Fixed-for-fixed currency swaps`
2. `Link to 7.8: Moving from one currency (interest rate swaps) to exchanging principal and fixed interest in two currencies`
SAY:
Up to Section 7.8, every cash flow in our swaps was in a single currency [SHOW 1]. Now in Section 7.9, we cross borders into currency swaps—where two companies exchange both principal and fixed-rate interest payments in two different currencies [SHOW 2].
SOURCE: [Hull §7.9, p. 168]

### Scene 19: Introduce the IBM–British Petroleum deal and define a fixed-for-fixed currency swap
TEMPLATE: definition_card
DEFINES: fixed-for-fixed currency swap
SHOW:
1. `5-year deal (February 1, 2014): IBM ↔ British Petroleum`
2. `IBM pays 5% fixed in sterling (£10 million) | receives 6% fixed in dollars ($15 million), paid once a year`
3. `Principals ($15 million and £10 million) are exchanged at the start and again at the end`
4. `Fixed-for-fixed currency swap — exchanging principal and fixed-rate interest in one currency for principal and fixed-rate interest in another`
SAY:
Picture a hypothetical 5-year deal started on February 1, 2014, between IBM and British Petroleum [SHOW 1]. Once a year, IBM pays 5% fixed in sterling on 10 million pounds and receives 6% fixed in US dollars on 15 million dollars [SHOW 2]. Unlike interest rate swaps, the two principals—chosen to be roughly equal at initiation—are exchanged at both the beginning and the end of the swap [SHOW 3]. Because both interest rates are fixed, this is a fixed-for-fixed currency swap [SHOW 4].
SOURCE: [Hull §7.9, pp. 168–169, Figure 7.10]

### Scene 20: Trace IBM's cash flows (Table 7.7) and transform liabilities or assets
TEMPLATE: cashflow_timeline
DEFINES: none
SHOW:
1. `Feb. 1, 2014 (start): −$15.00 million | +£10.00 million`
2. `Feb. 1, 2015–2018 (annual interest): +$0.90 million (6% × $15 million) | −£0.50 million (5% × £10 million)`
3. `Feb. 1, 2019 (maturity): +$15.90 million | −£10.50 million`
4. `Transforms: $15 million 6% USD bond → £10 million 5% sterling loan | £10 million 5% UK asset → $15 million 6% USD asset`
SAY:
Table 7.7 tracks every cash flow to IBM [SHOW 1]. On February 1, 2014, IBM pays 15.00 million dollars and receives 10.00 million pounds. Each year from 2015 through 2018, IBM receives 0.90 million dollars in interest and pays 0.50 million pounds [SHOW 2]. On February 1, 2019, principals reverse alongside the final coupons, giving +15.90 million dollars and −10.50 million pounds [SHOW 3]. Just like interest rate swaps, this converts a 6% dollar bond into a 5% sterling loan, or a 5% UK investment into a 6% dollar investment [SHOW 4].
SOURCE: [Hull §7.9, pp. 169–171, Table 7.7]

### Scene 21: Walk through the General Electric–Qantas comparative-advantage swap (Table 7.8, Figure 7.11)
TEMPLATE: worked_example
DEFINES: USD, AUD
SHOW:
1. `Spot rate: 0.9000 USD (US dollars) per AUD (Australian dollars) | GE wants 20 million AUD; Qantas wants 18 million USD`
2. `Table 7.8: GE (5.0% USD, 7.6% AUD) | Qantas (7.0% USD, 8.0% AUD)`
3. ```latex
\text{Total gain} = 2.0 - 0.4 = 1.6\% \text{ per annum}
```
4. `Fig. 7.11: GE nets 6.9% AUD (0.7% gain) | Qantas nets 6.3% USD (0.7% gain)`
5. `Intermediary: +1.3% USD (USD 234,000/yr) and −1.1% AUD (AUD 220,000/yr) = 0.2% net gain (hedged via forward market)`
SAY:
Currency swaps can also exploit comparative advantage. Suppose General Electric wants 20 million Australian dollars, or AUD, and Qantas Airways wants 18 million US dollars, or USD, at a spot rate of 0.9000 USD per AUD [SHOW 1]. Table 7.8 shows Qantas pays 2% more than GE in USD, but only 0.4% more in AUD [SHOW 2]. Subtracting 0.4 from 2.0 gives a 1.6% per annum total gain [SHOW 3]. Through a financial institution in Figure 7.11, GE nets 6.9% AUD and Qantas nets 6.3% USD—each saving 0.7% [SHOW 4]—while the intermediary earns 0.2% net per year and hedges its AUD 220,000 outflow using forward contracts [SHOW 5].
SOURCE: [Hull §7.9, pp. 170–172, Table 7.8, Figure 7.11]

### Scene 22: Correct the misconception about currency-swap comparative advantage and principal exchanges
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: Just like in interest rate swaps, comparative advantage in currency swaps is illusory, and principals are never exchanged.`
2. `Correction: Currency-swap principals are usually exchanged at both the start and the end.`
3. `And because borrowing rates are in two different currencies—often reflecting tax rules on worldwide income—comparative advantages can be genuine.`
SAY:
Learners often carry two assumptions from interest rate swaps over to currency swaps: that principals never change hands, and that comparative advantage is always an illusion [SHOW 1]. In currency swaps, both principals are usually exchanged at initiation and again at maturity [SHOW 2]. Moreover, because we are comparing fixed borrowing rates in two different currencies—where tax treatment on worldwide income can differ across companies—comparative advantages in currency swaps are much more likely to be genuine [SHOW 3].
SOURCE: [Hull §7.9, pp. 168, 171]

---

## 7.10 Valuation of fixed-for-fixed currency swaps

### Scene 23: Link currency swap mechanics to valuation
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.10 — Valuation of fixed-for-fixed currency swaps`
2. `Link to 7.9: Two equivalent valuation methods — (1) difference between two bonds, (2) portfolio of forward FX contracts`
SAY:
In Section 7.9, we saw how fixed-for-fixed currency swaps exchange principal and fixed interest in two currencies [SHOW 1]. Now in Section 7.10, we value those swaps using the same two frameworks from Section 7.7: decomposing the swap into two bonds, or into a portfolio of forward foreign exchange contracts [SHOW 2].
SOURCE: [Hull §7.10, p. 172]

### Scene 24: Derive the bond-price valuation formulas for a currency swap
TEMPLATE: formula_derivation
DEFINES: B_D, B_F, S_0
SHOW:
1. `Two bonds: domestic-currency bond (B_D, in USD) and foreign-currency bond (B_F, in foreign currency), converted at spot rate S_0 (USD per unit of foreign currency)`
2. `Receive USD, pay foreign currency:`
3. ```latex
V_{\text{swap}} = B_D - S_0 B_F
```
4. `Receive foreign currency, pay USD:`
5. ```latex
V_{\text{swap}} = S_0 B_F - B_D
```
SAY:
Think of each leg of the currency swap as a fixed-rate bond: a domestic bond worth B_D in US dollars, and a foreign bond worth B_F in the foreign currency, which we convert to dollars using the spot exchange rate S_0 [SHOW 1]. When you receive dollars and pay the foreign currency [SHOW 2], the swap's dollar value equals the domestic bond minus the dollar value of the foreign bond [SHOW 3]. When you receive the foreign currency and pay dollars [SHOW 4], it equals the dollar value of the foreign bond minus the domestic bond [SHOW 5].
SOURCE: [Hull §7.10, pp. 172–173]

### Scene 25: Walk through Example 7.4 using the bond-price method (Table 7.9)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. `Inputs: Receive 5% yen on 1,200 million yen (60 million/yr), pay 8% USD on $10 million ($0.8 million/yr), 3 years left; flat continuous rates 4% (Japan), 9% (US); 110 yen = $1`
2. `Table 7.9: B_D = 0.7311 + 0.6682 + 0.6107 + 7.6338 = 9.6439 ($ millions)`
3. `Table 7.9: B_F = 57.65 + 55.39 + 53.22 + 1,064.30 = 1,230.55 (million yen)`
4. ```latex
V_{\text{swap}} = \frac{1,230.55}{110} - 9.6439
```
5. ```latex
V_{\text{swap}} = 1.5430\text{ million}
```
SAY:
Let us walk through Example 7.4. A bank receives 5% in yen on 1,200 million yen and pays 8% in dollars on 10 million dollars for 3 more years, with flat continuous rates of 4% in Japan and 9% in the US, and a spot rate of 110 yen per dollar [SHOW 1]. Discounting at 9% gives a dollar bond value of 9.6439 million dollars [SHOW 2], and discounting at 4% gives a yen bond value of 1,230.55 million yen [SHOW 3]. Converting the yen bond at 110 yen per dollar and subtracting the dollar bond [SHOW 4] yields a swap value of 1.5430 million dollars [SHOW 5].
SOURCE: [Hull §7.10, pp. 173–174, Example 7.4, Table 7.9]

### Scene 26: Value the same swap as a portfolio of forward FX contracts (Example 7.5, Table 7.10)
TEMPLATE: worked_example
DEFINES: r, r_f
SHOW:
1. `Inputs: Spot = 0.009091 USD/yen; US rate r = 9%; Japanese rate r_f = 4%`
2. ```latex
\text{1-year forward rate} = 0.009091\,e^{(0.09 - 0.04) \times 1} = 0.009557
```
3. `Year 1: 60 × 0.009557 = 0.5734 → Net = 0.5734 − 0.8 = −0.2266 → PV = −0.2266 e^(−0.09 × 1) = −0.2071 ($ millions)`
4. `Table 7.10 PVs: −0.2071 (yr 1), −0.1647 (yr 2), −0.1269 (yr 3 coupon), +2.0417 (yr 3 principal)`
5. `Total V_swap = $1.5430 million`
SAY:
In Example 7.5, we value each annual exchange as a forward FX contract, starting with a spot rate of 0.009091 dollars per yen, a US rate of 9%, and a Japanese rate of 4% [SHOW 1]. Using interest rate parity, the 1-year forward exchange rate is 0.009557 [SHOW 2]. Multiplying 60 million yen by 0.009557 gives 0.5734 million dollars, so subtracting the 0.8 million dollar outflow leaves −0.2266 million dollars, worth −0.2071 million dollars today [SHOW 3]. Summing all four forward present values in Table 7.10 [SHOW 4] gives 1.5430 million dollars—matching Example 7.4 [SHOW 5].
SOURCE: [Hull §7.10, pp. 174–175, Example 7.5, Table 7.10]

### Scene 27: Correct the misconception that every forward contract in a new currency swap is worth zero
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: If a new currency swap is worth zero overall, each individual forward exchange inside it is also worth zero.`
2. `Correction: When interest rates differ significantly across currencies, individual forwards have large offsetting values.`
3. `Payer of high-interest currency: negative early forwards, positive final principal exchange (payer of low-interest currency: the reverse).`
SAY:
Just as with interest rate swaps, beginners often assume that a zero-value currency swap consists of zero-value forward exchanges [SHOW 1]. In reality, when interest rates in the two currencies differ significantly, individual forward contracts have large offsetting values [SHOW 2]. The party paying the high-interest-rate currency holds negative-value early forwards and a positive-value final principal exchange, whereas the party paying the low-interest-rate currency holds positive early forwards and a negative final exchange—a key fact for credit risk [SHOW 3].
SOURCE: [Hull §7.10, pp. 175–176]

### Scene 28: Recap Sections 7.9 and 7.10
TEMPLATE: recap
DEFINES: none
SHOW:
1. `7.9: Fixed-for-fixed currency swaps exchange principals at start and end, transform assets/liabilities, and can use genuine comparative advantage`
2. `7.10: Value as two bonds (S_0 B_F − B_D or B_D − S_0 B_F) or as forward FX contracts — both yield the exact same value`
SAY:
To recap: a fixed-for-fixed currency swap exchanges principal and fixed interest in two currencies, transforming cross-currency loans or assets and often capturing genuine comparative advantages [SHOW 1]. You can value it either as the difference between a domestic bond and a converted foreign bond, or as a portfolio of forward foreign exchange contracts—both give the exact same result [SHOW 2].
SOURCE: [Hull §7.9–7.10, pp. 168–175]

🎬 Ready to continue with **Sections 7.11 (Other currency swaps), 7.12 (Credit risk), and 7.13 (Other types of swaps)** starting at Scene 29 whenever you say the word.
## 7.11 Other currency swaps

### Scene 29: Link fixed-for-fixed currency swaps to floating-rate currency swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.11 — Other currency swaps`
2. `Link to 7.10: Fixed-for-fixed valuation extends directly to swaps with floating rates in one or both currencies`
SAY:
In Section 7.10, we learned two ways to value a fixed-for-fixed currency swap [SHOW 1]. Now in Section 7.11, we see what happens when one or both legs pay a floating rate instead—and why you do not need a brand-new pricing theory to value them [SHOW 2].
SOURCE: [Hull §7.11, p. 175]

### Scene 30: Introduce fixed-for-floating and floating-for-floating currency swaps
TEMPLATE: definition_card
DEFINES: fixed-for-floating currency swap, floating-for-floating currency swap
SHOW:
1. `10-year semiannual deal: pay sterling LIBOR on £7 million, receive 3% fixed on $10 million`
2. `Fixed-for-floating currency swap — a floating interest rate in one currency is exchanged for a fixed interest rate in another`
3. `Floating-for-floating currency swap — a floating interest rate in one currency is exchanged for a floating interest rate in another (e.g., sterling LIBOR on £7 million for dollar LIBOR on $10 million)`
4. `Principals (£7 million and $10 million) are still exchanged at the start and at maturity`
SAY:
Imagine a 10-year semiannual deal where you pay sterling LIBOR on 7 million pounds and receive 3% fixed on 10 million dollars [SHOW 1]. That is a fixed-for-floating currency swap [SHOW 2]. Swap that 3% fixed dollar rate for dollar LIBOR, and you have a floating-for-floating currency swap [SHOW 3]. Just like fixed-for-fixed currency swaps, both structures still exchange principals at the start in the opposite direction to interest, and again at maturity in the same direction [SHOW 4].
SOURCE: [Hull §7.11, p. 175]

### Scene 31: Correct the misconception that mixed-rate currency swaps need a new valuation model
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: Fixed-for-floating and floating-for-floating currency swaps require a completely separate valuation model.`
2. `Correction: Decompose into a fixed-for-fixed currency swap + 1 or 2 interest rate swaps.`
3. `Example: Pay sterling LIBOR (£7 million), receive 3% ($10 million) = (a) 3% USD vs. 4% GBP currency swap + (b) 4% vs. LIBOR GBP interest rate swap`
4. `Valuation: Assume forward rates are realized in each floating currency, discount at each currency's risk-free rate, and convert at spot`
SAY:
It is easy to assume that mixing floating rates with two currencies requires a separate pricing model [SHOW 1]. In reality, every such deal breaks into pieces we already know [SHOW 2]. Paying sterling LIBOR for 3% in dollars equals a fixed-for-fixed currency swap—say 3% dollars against 4% sterling—plus a sterling interest rate swap [SHOW 3]. To value either structure, assume forward rates are realized, discount each currency at its own risk-free rate, and take the difference at current exchange rates [SHOW 4].
SOURCE: [Hull §7.11, pp. 175–176]

---

## 7.12 Credit risk

### Scene 32: Link offsetting swaps to counterparty credit risk
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.12 — Credit risk`
2. `Link to 7.11: Offsetting swaps hedge rate and currency moves, but what happens if a counterparty defaults?`
SAY:
So far we have assumed both sides always honor their swap payments [SHOW 1]. Now in Section 7.12, we examine what happens when a counterparty gets into financial trouble and defaults—and how markets manage that risk [SHOW 2].
SOURCE: [Hull §7.12, p. 176]

### Scene 33: Correct the misconception about offsetting swaps and notional default losses
TEMPLATE: misconception_split
DEFINES: credit risk, market risk
SHOW:
1. `Misconception: Offsetting swaps eliminate all risk, and a swap default loses the entire notional principal like a loan.`
2. `Correction: Offsetting swaps only hedge market risk (rate or FX moves), not credit risk (counterparty default).`
3. `Swap default loss << loan default loss (swap value is a small fraction of principal); currency swaps carry higher credit risk than interest rate swaps`
SAY:
Beginners often think an intermediary with two offsetting swaps is completely risk-free, or that a default loses the entire notional principal [SHOW 1]. In reality, offsetting swaps only hedge market risk—the risk that interest or exchange rates move against you—not credit risk, the risk of a counterparty defaulting when your swap has positive value [SHOW 2]. Swap default losses are much smaller than loan losses, though currency swaps carry larger potential losses because principals are exchanged at maturity [SHOW 3].
SOURCE: [Hull §7.12, pp. 176–177]

### Scene 34: Explain single-swap exposure (Figure 7.14) and legal risk (Business Snapshot 7.2)
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. `Microsoft swap > 0, Intel swap < 0 (no collateral): if Microsoft defaults, the bank still owes Intel and loses Microsoft's positive value`
2. `Figure 7.14: Exposure = positive swap value when value > 0; exposure = 0 when value ≤ 0`
3. `Business Snapshot 7.2 (1987 to 1989): Hammersmith and Fulham entered ~600 swaps (~6 billion pounds notional) — UK courts voided the contracts`
SAY:
Suppose a bank's uncollateralized swap with Microsoft has positive value while its offsetting swap with Intel has negative value. If Microsoft defaults, the bank still owes Intel and loses Microsoft's positive value [SHOW 1]. If a swap's value to the bank is negative, however, a bankrupt counterparty will sell or rearrange it, leaving zero exposure [SHOW 2]. Beyond market and credit risk, Business Snapshot 7.2 shows legal risk: between 1987 and 1989, Hammersmith and Fulham traded 600 swaps totaling 6 billion pounds before British courts declared them void [SHOW 3].
SOURCE: [Hull §7.12, pp. 176–177, Figure 7.14, Business Snapshot 7.2]

### Scene 35: Explain central clearing and walk through the credit default swap (CDS) example
TEMPLATE: worked_example
DEFINES: central counterparty (CCP), credit default swap (CDS), reference entity, CDS spread
SHOW:
1. `Central counterparty (CCP): requires initial and variation margin (e.g., LCH.Clearnet cleared over $350 trillion in 2013)`
2. `Credit default swap (CDS): insurance against default by a reference entity, costing an annual CDS spread`
3. `Inputs: $100 million notional, 5-year CDS, 120 basis points spread, post-default bond value = 40 cents per dollar`
4. ```latex
\text{Annual premium} = 0.0120 \times \$100\text{ million} = \$1.2\text{ million per year}
```
5. ```latex
\text{Payoff on default} = \$100\text{ million} - (0.40 \times \$100\text{ million}) = \$60\text{ million}
```
SAY:
To cut OTC credit risk, regulators require standardized swaps to clear through a central counterparty, or CCP, such as LCH.Clearnet, which cleared over 350 trillion dollars in 2013 [SHOW 1]. Firms can also hedge credit risk directly with a credit default swap, or CDS, paying an annual CDS spread against a reference entity defaulting [SHOW 2]. On a 5-year, 100 million dollar CDS at 120 basis points [SHOW 3], the buyer pays 1.2 million dollars per year [SHOW 4]. If the entity defaults with bonds worth 40 cents per dollar, the seller pays 60 million dollars [SHOW 5].
SOURCE: [Hull §7.12, p. 178]

---

## 7.13 Other types of swaps

### Scene 36: Link standard swaps to the broader world of customized OTC swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.13 — Other types of swaps`
2. `Link to 7.12: Beyond plain vanilla, currency, and credit swaps, OTC markets customize tenors, principals, indices, and options`
SAY:
We have now covered interest rate swaps, currency swaps, and credit default swaps [SHOW 1]. In our final section, Section 7.13, we survey the wide menu of customized swaps traded in over-the-counter markets—from tweaked interest rate schedules to equity, commodity, and volatility swaps [SHOW 2].
SOURCE: [Hull §7.13, p. 178]

### Scene 37: Survey variations on the standard interest rate swap
TEMPLATE: comparison_table
DEFINES: tenor, CP (commercial paper) rate, basis swap, amortizing swap, step-up swap, deferred swap (forward swap), constant maturity swap (CMS swap), constant maturity Treasury swap (CMT swap), compounding swap, LIBOR-in-arrears swap, accrual swap
SHOW:
1. `Tenor & rate: 1, 3, 6, 12 months; basis swap (e.g., 3-month commercial paper (CP) rate + 10 basis points for 3-month LIBOR)`
2. `Principal & start: amortizing swap (falling principal), step-up swap (rising principal), deferred/forward swap (future start)`
3. `Long-rate swaps: constant maturity swap (CMS: 6-month LIBOR for 10-year swap rate over 5 years); CMT (for 10-year Treasury rate)`
4. `Timing & accrual: compounding swap (1 final payment), LIBOR-in-arrears swap (rate set on payment date), accrual swap (accrues in a range)`
SAY:
Even standard interest rate swaps come in many variations. Floating tenors can be 1, 3, 6, or 12 months, and a basis swap exchanges two floating rates—like the 3-month commercial paper, or CP, rate plus 10 basis points for 3-month LIBOR [SHOW 1]. Principals can shrink in an amortizing swap, grow in a step-up swap, or start later in a deferred or forward swap [SHOW 2]. A constant maturity swap, or CMS, swaps LIBOR for a swap rate, while a CMT swap uses a Treasury rate [SHOW 3]. Compounding, LIBOR-in-arrears, and accrual swaps further tailor payment timing [SHOW 4].
SOURCE: [Hull §7.13, pp. 178–179]

### Scene 38: Cover diff swaps, equity swaps, and swaps with options
TEMPLATE: definition_card
DEFINES: diff swap (quanto), equity swap, extendable swap, puttable swap, swaption
SHOW:
1. `Diff swap (quanto) — floating rate in one currency applied to principal in another (e.g., US vs. UK 3-month LIBOR on 10 million pounds)`
2. `Equity swap — total return on an equity index (e.g., S&P 500 every 6 months) exchanged for a fixed or floating rate`
3. `Extendable swap (option to extend) | Puttable swap (option to end early) | Swaption (option to enter a swap later)`
SAY:
Swaps can also cross asset classes and add flexibility. In a diff swap, or quanto, a rate observed in one currency—like US 3-month LIBOR—is applied to a principal in another currency, such as 10 million British pounds [SHOW 1]. An equity swap exchanges the total return on an index like the S&P 500 for a fixed or floating rate, letting managers shift between stocks and bonds without trading shares [SHOW 2]. Finally, extendable swaps let a party lengthen the deal, puttable swaps let it exit early, and swaptions grant the right to enter a swap later [SHOW 3].
SOURCE: [Hull §7.13, pp. 179–180]

### Scene 39: Correct the misconception that swaps only reference financial rates, and introduce exotic swaps
TEMPLATE: misconception_split
DEFINES: commodity swap, volatility swap
SHOW:
1. `Misconception: Swaps are only used for interest rates, currencies, or stock indices.`
2. `Correction: Commodity swaps bundle forward contracts on commodities; volatility swaps exchange preagreed volatility for realized historical volatility.`
3. `Exotic example: Procter and Gamble's 5/30 swap (30-day CP rate, 30-year Treasury price, and 5-year Treasury yield)`
SAY:
Many learners assume swaps only trade interest rates, currencies, or equity indices [SHOW 1]. In fact, a commodity swap bundles a series of commodity forward contracts at a single delivery price, while a volatility swap exchanges a preagreed volatility for realized historical volatility on the same notional principal [SHOW 2]. Financial engineers can even build bespoke exotics—such as Procter and Gamble's 5/30 swap with Bankers Trust, linking payments to the 30-day commercial paper rate, a 30-year Treasury bond price, and a 5-year Treasury yield [SHOW 3].
SOURCE: [Hull §7.13, p. 180]

### Scene 40: Recap Sections 7.11, 7.12, and 7.13
TEMPLATE: recap
DEFINES: none
SHOW:
1. `7.11: Fixed-for-floating and floating-for-floating currency swaps decompose into fixed-for-fixed currency swaps + interest rate swaps`
2. `7.12: Credit risk occurs only when swap value > 0; mitigated via CCPs (margin) and CDSs`
3. `7.13: OTC swaps customize tenors, principals, indices, options, commodities, and volatility`
SAY:
To wrap up Chapter 7: mixed-rate currency swaps break down into fixed-for-fixed currency swaps plus standard interest rate swaps [SHOW 1]. Credit risk arises when a counterparty defaults on a positive-value swap, and is managed with central counterparties and credit default swaps [SHOW 2]. Beyond vanilla structures, OTC swaps can tailor almost any rate, principal, asset class, or embedded option [SHOW 3].
SOURCE: [Hull §7.11–7.13, pp. 175–180] [118–134]

🎬 That completes the entire **Chapter 7** narration script (Scenes 1–40). Would you like to export this script as a formatted document, or move on to **Chapter 8** or **Chapter 9** next?
### Scene 41: Pose Chapter 8's big question using the 2007 credit crisis
TEMPLATE: concept_card
DEFINES: securitization, credit crisis (credit crunch)
SHOW:
1. `Chapters 1–7: Forwards, futures, and swaps transfer risk`
2. `2007: US mortgage products trigger a global financial meltdown`
3. `Securitization — packaging cash flows from a portfolio of loans or mortgages into securities sold to investors`
4. `Credit crisis (credit crunch) — severe 2007–2009 market freeze originating in US mortgage-backed products`
SAY:
In Chapters 1 through 7, we saw how forwards, futures, and swaps transfer risk [SHOW 1]. Chapter 8 examines another major risk-transfer tool—and how it helped spark the worst recession in 75 years [SHOW 2]. That tool is securitization: packaging cash flows from portfolios of loans, especially US mortgages, into securities sold to investors [SHOW 3]. When US house prices fell, many of those securities collapsed, triggering the credit crisis, or credit crunch, that began in 2007 [SHOW 4].
SOURCE: [Hull Ch. 8, p. 185]

---

## 8.1 Securitization

### Scene 42: Link risk transfer to how securitization works
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 8.1 — Securitization`
2. `Lesson path: 1960s MBS origins → Tranches & waterfalls → Resecuritizing into ABS CDOs`
SAY:
To understand how the 2007 crisis happened, we first need to see how securitization actually works [SHOW 1]. In Section 8.1, we trace its origins in 1960s US mortgage markets, see how cash flows are sliced into prioritized tranches via a waterfall, and watch how those slices get repackaged a second time [SHOW 2].
SOURCE: [Hull §8.1, p. 185]

### Scene 43: Introduce mortgage-backed securities and GNMA
TEMPLATE: definition_card
DEFINES: mortgage-backed security (MBS), Government National Mortgage Association (GNMA / Ginnie Mae)
SHOW:
1. `1960s problem: US banks' deposits could not keep pace with residential mortgage demand`
2. `Mortgage-backed security (MBS) — a security backed by cash flows from a portfolio of mortgages`
3. `1968: Government National Mortgage Association (GNMA, or Ginnie Mae) guaranteed qualifying mortgages for a fee`
4. `1980s: Securitization expanded to auto loans and credit cards without default guarantees`
SAY:
In the 1960s, US banks could no longer fund booming mortgage demand using customer deposits alone [SHOW 1]. Their solution was the mortgage-backed security, or MBS: pooling mortgages and selling their interest and principal cash flows to investors, freeing banks' balance sheets [SHOW 2]. In 1968, the US government created the Government National Mortgage Association—GNMA, or Ginnie Mae—to guarantee qualifying mortgages for a fee [SHOW 3]. By the 1980s, securitization expanded to auto loans and credit cards, often without default guarantees [SHOW 4].
SOURCE: [Hull §8.1, pp. 185–186] [153–154]

### Scene 44: Explain ABSs, SPVs, tranches, and the waterfall (Figures 8.1 & 8.2)
TEMPLATE: definition_card
DEFINES: asset-backed security (ABS), special purpose vehicle (SPV), tranche, senior tranche, mezzanine tranche, equity tranche, waterfall
SHOW:
1. `Asset-backed security (ABS) — $100 million loan portfolio sold to a special purpose vehicle (SPV)`
2. `Three tranches: Senior ($80 million, LIBOR + 60 bp, AAA) | Mezzanine ($15 million, LIBOR + 250 bp, BBB) | Equity ($5 million, LIBOR + 2,000 bp, unrated)`
3. `Waterfall (Fig. 8.2): Cash flows go Senior → Mezzanine → Equity; losses hit Equity (0–5%) → Mezzanine (5–20%) → Senior (>20%)`
SAY:
From 2000 to 2007, banks packaged loans into an asset-backed security, or ABS, by selling a 100 million dollar portfolio to a special purpose vehicle, or SPV [SHOW 1]. As Figure 8.1 shows, the SPV divides cash flows into three tranches: an 80 million dollar AAA-rated senior tranche paying LIBOR plus 60 basis points, a 15 million dollar BBB-rated mezzanine tranche paying LIBOR plus 250 basis points, and a 5 million dollar unrated equity tranche paying LIBOR plus 2,000 basis points [SHOW 2]. Under Figure 8.2's waterfall, cash flows top-down while losses hit bottom-up [SHOW 3].
SOURCE: [Hull §8.1, pp. 186–187, Figures 8.1–8.2] [155–158]

### Scene 45: Correct the misconception that the equity tranche has the best deal
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: Promised LIBOR + 2,000 bp makes the equity tranche the best deal in an ABS.`
2. `Correction: Promised interest and principal are not guaranteed; the equity tranche absorbs the first 5% of losses.`
3. `If portfolio losses exceed 5%, the equity tranche is wiped out before mezzanine or senior holders lose a cent.`
SAY:
At LIBOR plus 2,000 basis points, it sounds like the equity tranche has the best deal [SHOW 1]. In reality, those payments are not guaranteed: the equity tranche absorbs the very first 5% of losses on the underlying assets [SHOW 2]. If portfolio losses exceed 5%, the equity tranche loses all its principal before mezzanine or senior investors suffer any loss at all [SHOW 3].
SOURCE: [Hull §8.1, p. 187] [157–158]

### Scene 46: Walk through resecuritization into an ABS CDO (Figure 8.3 & Table 8.1)
TEMPLATE: worked_example
DEFINES: ABS CDO (Mezz ABS CDO)
SHOW:
1. `ABS CDO (Mezz ABS CDO): Portfolio of BBB mezzanine tranches (15% of ABS) sliced into 65% Senior (AAA), 25% Mezzanine (BBB), 10% Equity`
2. `Total AAA created = 80% + (65% × 15%) = 89.75% (~90% of underlying assets)`
3. ```latex
\text{ABS CDO AAA survives if underlying losses} \le 5\% + (0.35 \times 15\%) = 10.25\%
```
4. ```latex
\text{At } 17\% \text{ loss: ABS Mezz loss} = \frac{17\% - 5\%}{15\%} = 80.0\%
```
5. ```latex
\text{ABS CDO Senior loss} = \frac{80.0\% - 35.0\%}{65.0\%} = 69.2\% \text{ (Table 8.1)}
```
SAY:
Because mezzanine tranches were hard to sell, banks pooled them into an ABS CDO, slicing that 15% slice into 65% AAA senior, 25% BBB mezzanine, and 10% equity [SHOW 1]. That turned roughly 90% of the original assets into AAA paper [SHOW 2]. Yet this ABS CDO senior tranche only survives if underlying losses stay at or below 10.25% [SHOW 3]. At a 17% asset loss, the ABS mezzanine tranche loses 80.0% [SHOW 4], wiping out the CDO's equity and mezzanine tranches and inflicting a 69.2% loss on its AAA senior tranche [SHOW 5].
SOURCE: [Hull §8.1, pp. 188–189, Figure 8.3, Table 8.1] [160–163]

---

## 8.2 The US housing market

### Scene 47: Link ABS CDO structures to the US housing bubble
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 8.2 — The US housing market`
2. `Link to 8.1: Who supplied the risky mortgages that pushed losses past 10.25% and 20%?`
SAY:
In Section 8.1, we saw how an ABS CDO turns 17% underlying losses into a 69.2% loss on a AAA-rated tranche [SHOW 1]. Now in Section 8.2, we examine the US housing boom and bust from 2000 to 2009 to see what generated those massive mortgage losses [SHOW 2].
SOURCE: [Hull §8.2, p. 189]

### Scene 48: Explain subprime mortgages, teaser ARMs, and lax screening (Figure 8.4)
TEMPLATE: definition_card
DEFINES: subprime mortgage, adjustable-rate mortgage (ARM), teaser rate, loan-to-value (LTV) ratio, FICO score, NINJA
SHOW:
1. `S&P/Case–Shiller Composite-10 index (Fig. 8.4): sharp house-price surge from 2000 to 2006`
2. `Subprime mortgage — a mortgage significantly riskier than average (expanded into first mortgages in 2000–2006)`
3. `Adjustable-rate mortgage (ARM) with 2–3 year teaser rate (e.g., 6% fixed, then 6-month LIBOR + 6%; some teasers 1–2%)`
4. `Screening relied only on loan-to-value (LTV) ratio and FICO score (300–850) → "liar loans" and NINJA (no income, no job, no assets)`
SAY:
As Figure 8.4 shows, US house prices surged after 2000, fueled by low rates and subprime mortgages—loans far riskier than average [SHOW 1, SHOW 2]. To keep buyers entering, lenders offered adjustable-rate mortgages, or ARMs, with 2- to 3-year low teaser rates—sometimes 1% or 2%—before jumping to 6-month LIBOR plus 6% [SHOW 3]. Because originators planned to securitize the loans, they often checked only the loan-to-value ratio and the borrower's FICO score, creating "liar loans" and NINJA borrowers with no income, no job, and no assets [SHOW 4].
SOURCE: [Hull §8.2, pp. 189–191, Figure 8.4] [164–171]

### Scene 49: Show how nonrecourse mortgages act as a free put option
TEMPLATE: worked_example
DEFINES: nonrecourse mortgage, negative equity
SHOW:
1. `2007: Teaser rates ended → foreclosures → falling prices → negative equity (mortgage > house value)`
2. `Nonrecourse mortgage — lender can seize the house, but borrower's other assets are off-limits (= free American-style put option)`
3. `Two neighbors: $250,000 mortgage each | House worth $200,000 | Foreclosure price = $170,000`
4. `Optimal strategy: Each exercises put option (hands keys to lender) and buys neighbor's house for $170,000`
SAY:
When teaser rates expired in 2007, defaults surged, house prices fell, and borrowers hit negative equity—owing more than their homes were worth [SHOW 1]. In many US states, mortgages are nonrecourse, meaning lenders cannot touch a borrower's other assets, giving homeowners a free American-style put option [SHOW 2]. Imagine two neighbors each owing 250,000 dollars on a 200,000-dollar home that forecloses for 170,000 dollars [SHOW 3]. Their optimal move is to hand back their keys and buy each other's foreclosed house [SHOW 4].
SOURCE: [Hull §8.2, pp. 191–192] [171–174]

### Scene 50: Correct the misconception that a 35% price drop caps mortgage losses at 35%
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: A 35% drop in house prices leads to at most a 35% loss of principal on defaulting mortgages.`
2. `Correction: Foreclosed homes were often in poor condition and sold at steep discounts.`
3. `2008–2009 reality: Mortgage principal losses as high as 75% were reported on foreclosed homes.`
SAY:
It might seem that a 35% drop in house prices could cause at most a 35% loss of principal on a defaulting mortgage [SHOW 1]. In practice, foreclosed properties were frequently in poor condition and sold for a small fraction of their pre-crisis value [SHOW 2]. As a result, during 2008 and 2009, losses as high as 75% of mortgage principal were reported in some foreclosure cases [SHOW 3].
SOURCE: [Hull §8.2, p. 192]

### Scene 51: Track tranche collapses and the TED spread spike
TEMPLATE: line_chart
DEFINES: ABX index, TABX index, credit spread, TED spread
SHOW:
1. `ABX index (subprime ABS BBB tranches): lost ~80% by end of 2007; ~97% by mid-2009`
2. `TABX index (ABS CDO AAA tranches): lost ~80% by end of 2007; essentially worthless by mid-2009`
3. `2008: Major losses/rescues at UBS, Merrill Lynch, Citigroup, AIG, Bear Stearns; Lehman Brothers failed`
4. `Credit spread (loan rate − risk-free rate) & TED spread (3-month Eurodollar − 3-month Treasury): 30–50 bp normal → >450 bp in Oct. 2008`
SAY:
Those foreclosure losses devastated structured products. The ABX index showed BBB-rated subprime ABS tranches lost about 80% by late 2007 and 97% by mid-2009 [SHOW 1], while the TABX index showed AAA-rated ABS CDO tranches lost 80% by late 2007 and became essentially worthless by mid-2009 [SHOW 2]. Massive bank losses, rescues, and Lehman's failure followed in 2008 [SHOW 3]. Credit spreads surged, and the TED spread—normally 30 to 50 basis points—spiked above 450 basis points in October 2008 [SHOW 4].
SOURCE: [Hull §8.2, pp. 192–193] [176–178]

### Scene 52: Recap Sections 8.1 and 8.2
TEMPLATE: recap
DEFINES: none
SHOW:
1. `8.1: Securitization slices loans into Senior, Mezzanine, and Equity tranches via a waterfall; ABS CDOs resecuritize Mezzanine tranches`
2. `8.2: Subprime ARMs, lax screening, and nonrecourse put options burst the housing bubble, wiping out ABS and ABS CDO tranches`
SAY:
To recap: securitization pools loans into prioritized tranches via a waterfall, and ABS CDOs resecuritize mezzanine slices into fragile AAA tranches [SHOW 1]. When subprime teaser rates ended and nonrecourse defaults accelerated falling house prices, foreclosure losses reached up to 75%, wiping out both ABS and ABS CDO tranches and triggering the 2008 credit crisis [SHOW 2].
SOURCE: [Hull §8.1–8.2, pp. 185–193] [153–178]

🎬 Ready to continue with **Section 8.3 (What went wrong?)** and **Section 8.4 (The aftermath)** starting at Scene 53 whenever you'd like.

## 7.9 Fixed-for-fixed currency swaps

### Scene 1: Link single-currency interest rate swaps to currency swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.9 — Fixed-for-fixed currency swaps`
2. `Link to 7.8: Moving from one currency (interest rate swaps) to exchanging principal and fixed interest in two currencies`
SAY:
Up to Section 7.8, every cash flow in our swaps stayed in a single currency [SHOW 1]. Now in Section 7.9, we cross borders into currency swaps—where two companies exchange both principal amounts and fixed-rate interest payments in two different currencies [SHOW 2].
SOURCE: [Hull §7.9, p. 168]

### Scene 2: Introduce the IBM–British Petroleum deal and define a fixed-for-fixed currency swap
TEMPLATE: definition_card
DEFINES: fixed-for-fixed currency swap
SHOW:
1. `5-year deal (February 1, 2014): IBM ↔ British Petroleum`
2. `IBM pays 5% fixed in sterling (£10 million) | receives 6% fixed in dollars ($15 million), paid once a year`
3. `Principals ($15 million and £10 million) are exchanged at the beginning and again at the end`
4. `Fixed-for-fixed currency swap — exchanging principal and fixed interest in one currency for principal and fixed interest in another`
SAY:
Picture a hypothetical 5-year deal entered into on February 1, 2014, between IBM and British Petroleum [SHOW 1]. Once a year, IBM pays 5% fixed in sterling on 10 million pounds and receives 6% fixed in dollars on 15 million dollars [SHOW 2]. Unlike interest rate swaps, the two principals—chosen to be roughly equivalent at the start—are exchanged at both the beginning and the end of the swap [SHOW 3]. Because both interest rates are fixed, this is a fixed-for-fixed currency swap [SHOW 4].
SOURCE: [Hull §7.9, pp. 168–169, Figure 7.10]

### Scene 3: Trace IBM's cash flows (Table 7.7) and transform liabilities or assets
TEMPLATE: cashflow_timeline
DEFINES: none
SHOW:
1. `February 1, 2014 (start): −$15.00 million | +£10.00 million`
2. `February 1, 2015–2018 (annual interest): +$0.90 million (6% of $15 million) | −£0.50 million (5% of £10 million)`
3. `February 1, 2019 (maturity): +$15.90 million | −£10.50 million`
4. `Transforms: $15 million 6% USD bond → £10 million 5% sterling loan | £10 million 5% UK investment → $15 million 6% USD investment`
SAY:
Table 7.7 tracks every cash flow to IBM [SHOW 1]. On February 1, 2014, IBM pays 15.00 million dollars and receives 10.00 million pounds. Each year from 2015 through 2018, IBM receives 0.90 million dollars in interest and pays 0.50 million pounds [SHOW 2]. On February 1, 2019, the principals reverse alongside the final interest payments, giving +15.90 million dollars and −10.50 million pounds [SHOW 3]. Just like interest rate swaps, this converts a 6% dollar bond into a 5% sterling loan, or a 5% UK investment into a 6% dollar investment [SHOW 4].
SOURCE: [Hull §7.9, pp. 169–170, Table 7.7]

### Scene 4: Walk through the General Electric–Qantas comparative-advantage swap (Table 7.8, Figure 7.11)
TEMPLATE: worked_example
DEFINES: USD, AUD
SHOW:
1. `Spot rate: 0.9000 USD (US dollars) per AUD (Australian dollars) | GE wants 20 million AUD; Qantas wants 18 million USD`
2. `Table 7.8: GE (5.0% USD, 7.6% AUD) | Qantas (7.0% USD, 8.0% AUD)`
3. ```latex
\text{Total gain} = a - b
```
4. ```latex
\text{Total gain} = 2.0\% - 0.4\%
```
5. ```latex
\text{Total gain} = 1.6\% \text{ per annum}
```
6. `Fig. 7.11: GE nets 6.9% AUD (0.7% gain) | Qantas nets 6.3% USD (0.7% gain) | Intermediary: +1.3% USD (USD 234,000) & −1.1% AUD (AUD 220,000) = 0.2% net`
SAY:
Currency swaps can also use comparative advantage. Suppose General Electric wants 20 million Australian dollars, or AUD, and Qantas Airways wants 18 million US dollars, or USD, at a spot rate of 0.9000 USD per AUD [SHOW 1]. Table 7.8 shows Qantas pays 2% more than GE in USD, and only 0.4% more in AUD [SHOW 2]. The total gain equals the USD rate difference minus the AUD rate difference [SHOW 3]. Subtracting 0.4% from 2.0% [SHOW 4] gives 1.6% per annum [SHOW 5]. In Figure 7.11, GE nets 6.9% AUD and Qantas nets 6.3% USD—each saving 0.7%—while the financial institution earns 0.2% net and hedges its AUD 220,000 outflow with forwards [SHOW 6].
SOURCE: [Hull §7.9, pp. 170–172, Table 7.8, Figure 7.11]

### Scene 5: Correct the misconception about currency-swap comparative advantage and principal exchanges
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: Just like in interest rate swaps, comparative advantage in currency swaps is illusory, and principals are never exchanged.`
2. `Correction: Currency-swap principals are usually exchanged at both the beginning and the end.`
3. `And because borrowing rates are in two different currencies—often reflecting tax rules on worldwide income—comparative advantages can be genuine.`
SAY:
Learners often carry two assumptions from interest rate swaps over to currency swaps: that principals never change hands, and that comparative advantage is always an illusion [SHOW 1]. In currency swaps, both principals are usually exchanged at initiation and again at maturity [SHOW 2]. Moreover, because we are comparing fixed borrowing rates in two different currencies—where tax treatment on worldwide income can differ across companies—comparative advantages in currency swaps are much more likely to be genuine [SHOW 3].
SOURCE: [Hull §7.9, pp. 168, 171]

---

## 7.10 Valuation of fixed-for-fixed currency swaps

### Scene 6: Link currency swap mechanics to valuation
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.10 — Valuation of fixed-for-fixed currency swaps`
2. `Link to 7.9: Two equivalent valuation methods — (1) difference between two bonds, (2) portfolio of forward FX contracts`
SAY:
In Section 7.9, we saw how fixed-for-fixed currency swaps exchange principal and fixed interest in two currencies [SHOW 1]. Now in Section 7.10, we value those swaps using the same two frameworks from Section 7.7: decomposing the swap into two bonds, or into a portfolio of forward foreign exchange contracts [SHOW 2].
SOURCE: [Hull §7.10, p. 172]

### Scene 7: Derive the bond-price valuation formulas for a currency swap
TEMPLATE: formula_derivation
DEFINES: V_swap, B_D, B_F, S_0
SHOW:
1. `B_D = value of domestic-currency bond (USD) | B_F = value of foreign-currency bond (foreign currency) | S_0 = spot exchange rate (USD per unit of foreign currency)`
2. `Receive USD, pay foreign currency:`
3. ```latex
V_{\text{swap}} = B_D - S_0 B_F
```
4. `Receive foreign currency, pay USD:`
5. ```latex
V_{\text{swap}} = S_0 B_F - B_D
```
SAY:
Think of each leg of the currency swap as a fixed-rate bond: a domestic bond in US dollars and a foreign bond in the foreign currency, which we convert to dollars using the spot exchange rate [SHOW 1]. When you receive dollars and pay the foreign currency [SHOW 2], the swap's dollar value equals the domestic bond minus the dollar value of the foreign bond [SHOW 3]. When you receive the foreign currency and pay dollars [SHOW 4], it equals the dollar value of the foreign bond minus the domestic bond [SHOW 5].
SOURCE: [Hull §7.10, pp. 172–173]

### Scene 8: Walk through Example 7.4 using the bond-price method (Table 7.9)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. `Inputs: Receive 5% yen on 1,200 million yen (60 million/yr), pay 8% USD on $10 million ($0.8 million/yr), 3 years left; flat continuous rates 4% (Japan), 9% (US); 110 yen = $1`
2. `Table 7.9: B_D = 0.7311 + 0.6682 + 0.6107 + 7.6338 = 9.6439 ($ millions) | B_F = 57.65 + 55.39 + 53.22 + 1,064.30 = 1,230.55 (million yen)`
3. ```latex
V_{\text{swap}} = S_0 B_F - B_D
```
4. ```latex
V_{\text{swap}} = \frac{1,230.55}{110} - 9.6439
```
5. ```latex
V_{\text{swap}} = 1.5430\text{ million}
```
SAY:
Let us walk through Example 7.4. A bank receives 5% in yen on 1,200 million yen and pays 8% in dollars on 10 million dollars for 3 more years, with flat continuous rates of 4% in Japan and 9% in the US, and a spot rate of 110 yen per dollar [SHOW 1]. Discounting at 9% gives a dollar bond of 9.6439 million dollars, and discounting at 4% gives a yen bond of 1,230.55 million yen [SHOW 2]. Using our foreign-minus-domestic bond formula [SHOW 3], we divide 1,230.55 by 110 and subtract 9.6439 [SHOW 4], yielding 1.5430 million dollars [SHOW 5].
SOURCE: [Hull §7.10, pp. 173–174, Example 7.4, Table 7.9]

### Scene 9: Value the same swap as a portfolio of forward FX contracts (Example 7.5, Table 7.10)
TEMPLATE: worked_example
DEFINES: r, r_f
SHOW:
1. `Inputs: Spot = 0.009091 dollar per yen; US rate r = 9%; Japanese rate r_f = 4%`
2. ```latex
\text{1-year forward rate} = S_0 e^{(r - r_f)T}
```
3. ```latex
\text{1-year forward rate} = 0.009091\,e^{(0.09 - 0.04) \times 1}
```
4. ```latex
\text{1-year forward rate} = 0.009557
```
5. `Year 1: 60 × 0.009557 = 0.5734 → Net = 0.5734 − 0.8 = −0.2266 → PV = −0.2266 e^(−0.09 × 1) = −0.2071 ($ millions)`
6. `Table 7.10 PVs: −0.2071 (yr 1), −0.1647 (yr 2), −0.1269 (yr 3 coupon), +2.0417 (yr 3 principal) → Total = $1.5430 million`
SAY:
In Example 7.5, we value each exchange as a forward contract, starting with a spot rate of 0.009091 dollars per yen, a US rate of 9%, and a Japanese rate of 4% [SHOW 1]. By interest rate parity, the forward exchange rate equals the spot rate grown by the interest rate differential [SHOW 2]. Plugging in 0.009091 and 9% minus 4% for 1 year [SHOW 3] gives 0.009557 [SHOW 4]. Multiplying 60 million yen by 0.009557, subtracting the 0.8 million dollar outflow, and discounting at 9% gives −0.2071 million dollars for year 1 [SHOW 5]. Summing all four forward present values gives 1.5430 million dollars [SHOW 6].
SOURCE: [Hull §7.10, pp. 174–175, Example 7.5, Table 7.10]

### Scene 10: Correct the misconception that every forward contract in a new currency swap is worth zero
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: If a new currency swap is worth zero overall, each individual forward exchange inside it is also worth zero.`
2. `Correction: When interest rates differ significantly across currencies, individual forwards have large offsetting values.`
3. `Payer of high-interest currency: negative early forwards, positive final principal exchange (payer of low-interest currency: the reverse).`
SAY:
Just as with interest rate swaps, beginners often assume that a zero-value currency swap consists of zero-value forward exchanges [SHOW 1]. In reality, when interest rates in the two currencies differ significantly, individual forward contracts have large offsetting values [SHOW 2]. The party paying the high-interest-rate currency holds negative-value early forwards and a positive-value final principal exchange, whereas the party paying the low-interest-rate currency holds positive early forwards and a negative final exchange—a key fact for credit risk [SHOW 3].
SOURCE: [Hull §7.10, pp. 175–176]

### Scene 11: Recap Sections 7.9 and 7.10
TEMPLATE: recap
DEFINES: none
SHOW:
1. `7.9: Fixed-for-fixed currency swaps exchange principals at start and end, transform assets/liabilities, and can use genuine comparative advantage`
2. `7.10: Value as two bonds (S_0 B_F − B_D or B_D − S_0 B_F) or as forward FX contracts — both yield the exact same value`
SAY:
To recap: a fixed-for-fixed currency swap exchanges principal and fixed interest in two currencies, transforming cross-currency loans or assets and often capturing genuine comparative advantages [SHOW 1]. You can value it either as the difference between a domestic bond and a converted foreign bond, or as a portfolio of forward foreign exchange contracts—both give the exact same result [SHOW 2].
SOURCE: [Hull §7.9–7.10, pp. 168–175]

🎬 Would you like to move on to **Sections 7.11–7.13** or export this script as a formatted document?
## 7.11 Other currency swaps

### Scene 12: Link fixed-for-fixed currency swaps to floating-rate currency swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.11 — Other currency swaps`
2. `Link to 7.10: Fixed-for-fixed valuation extends directly to swaps with floating rates in one or both currencies`
SAY:
In Section 7.10, we learned two ways to value a fixed-for-fixed currency swap [SHOW 1]. Now in Section 7.11, we see what happens when one or both legs pay a floating rate instead—and why you do not need a brand-new pricing theory to value them [SHOW 2].
SOURCE: [Hull §7.11, p. 175]

### Scene 13: Introduce fixed-for-floating and floating-for-floating currency swaps
TEMPLATE: definition_card
DEFINES: fixed-for-floating currency swap, floating-for-floating currency swap
SHOW:
1. `10-year semiannual deal: pay sterling LIBOR on £7 million, receive 3% fixed on $10 million`
2. `Fixed-for-floating currency swap — a floating interest rate in one currency is exchanged for a fixed interest rate in another`
3. `Floating-for-floating currency swap — a floating interest rate in one currency is exchanged for a floating interest rate in another (e.g., sterling LIBOR on £7 million for dollar LIBOR on $10 million)`
4. `Principals (£7 million and $10 million) are still exchanged at the start and at maturity`
SAY:
Imagine a 10-year semiannual deal where you pay sterling LIBOR on 7 million pounds and receive 3% fixed on 10 million dollars [SHOW 1]. That is a fixed-for-floating currency swap [SHOW 2]. Replace that 3% fixed dollar rate with dollar LIBOR, and you have a floating-for-floating currency swap [SHOW 3]. Just like fixed-for-fixed currency swaps, both structures still involve an initial exchange of principal in the opposite direction to the interest payments, and a final exchange of principal in the same direction at maturity [SHOW 4].
SOURCE: [Hull §7.11, p. 175] [143–144]

### Scene 14: Correct the misconception that mixed-rate currency swaps need a new valuation model
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: Fixed-for-floating and floating-for-floating currency swaps require a completely separate valuation model.`
2. `Correction: Decompose into a fixed-for-fixed currency swap + 1 or 2 interest rate swaps.`
3. `Example: Pay sterling LIBOR (£7 million), receive 3% ($10 million) = (a) 3% USD vs. 4% GBP currency swap + (b) 4% vs. LIBOR GBP interest rate swap`
4. `Valuation: Assume forward rates are realized in each floating currency, discount at each currency's risk-free rate, and convert at current exchange rates`
SAY:
It is easy to assume that mixing floating rates across two currencies requires a separate pricing model [SHOW 1]. In reality, every such deal breaks into pieces we already know [SHOW 2]. Paying sterling LIBOR for 3% in dollars equals a fixed-for-fixed currency swap—say 3% dollars against 4% sterling—plus a sterling interest rate swap [SHOW 3]. To value either structure, assume forward rates are realized in each floating currency, discount each currency's cash flows at its own risk-free rate, and take the difference at current exchange rates [SHOW 4].
SOURCE: [Hull §7.11, pp. 175–176] [143–145]

---

## 7.12 Credit risk

### Scene 15: Link offsetting swaps to counterparty credit risk
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.12 — Credit risk`
2. `Link to 7.11: Offsetting swaps hedge rate and currency moves, but what happens if a counterparty defaults?`
SAY:
So far we have assumed both sides always honor their swap obligations [SHOW 1]. Now in Section 7.12, we examine what happens when a counterparty runs into financial difficulties and defaults—and how markets measure and reduce that risk [SHOW 2].
SOURCE: [Hull §7.12, p. 176]

### Scene 16: Correct the misconception about offsetting swaps and notional default losses
TEMPLATE: misconception_split
DEFINES: credit risk, market risk
SHOW:
1. `Misconception: Offsetting swaps eliminate all risk, and a swap default loses the entire notional principal like a loan.`
2. `Correction: Offsetting swaps only hedge market risk (rate or FX moves), not credit risk (counterparty default).`
3. `Swap default loss << loan default loss (swap value is a small fraction of principal); currency swaps carry higher credit risk than interest rate swaps`
SAY:
Beginners often think an intermediary with two offsetting swaps is completely risk-free, or that a default loses the entire notional principal [SHOW 1]. In reality, offsetting swaps only hedge market risk—the risk that interest or exchange rates move against you—not credit risk, the risk of a counterparty defaulting when your swap has positive value [SHOW 2]. Potential default losses on a swap are much smaller than on a loan of the same principal, though currency swaps carry greater credit risk because principals are exchanged at maturity [SHOW 3].
SOURCE: [Hull §7.12, pp. 176–177] [145, 151–152]

### Scene 17: Explain single-swap exposure (Figure 7.14) and legal risk (Business Snapshot 7.2)
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. `Microsoft swap > 0, Intel swap < 0 (no collateral): if Microsoft defaults, the bank still owes Intel and loses Microsoft's positive value`
2. `Figure 7.14: Exposure = swap value when swap value > 0; exposure = 0 when swap value ≤ 0`
3. `Business Snapshot 7.2 (1987 to 1989): Hammersmith and Fulham entered ~600 swaps (~6 billion pounds notional) — UK courts declared them void`
SAY:
Suppose a bank's uncollateralized swap with Microsoft has positive value while its offsetting swap with Intel has negative value. If Microsoft defaults, the bank still owes Intel and loses Microsoft's positive value [SHOW 1]. If a swap's value to the bank is negative, however, a bankrupt counterparty will sell or rearrange it, leaving zero exposure [SHOW 2]. Beyond market and credit risk, Business Snapshot 7.2 shows legal risk: between 1987 and 1989, Hammersmith and Fulham traded about 600 swaps totaling 6 billion pounds before British courts declared them void [SHOW 3].
SOURCE: [Hull §7.12, pp. 176–177, Figure 7.14, Business Snapshot 7.2] [146–150, 153]

### Scene 18: Explain central clearing and walk through the credit default swap (CDS) example
TEMPLATE: worked_example
DEFINES: central counterparty (CCP), credit default swap (CDS), reference entity, CDS spread
SHOW:
1. `Central counterparty (CCP): requires initial and variation margin (e.g., LCH.Clearnet cleared over $350 trillion in 2013)`
2. `Credit default swap (CDS): insurance against default by a reference entity, costing an annual CDS spread`
3. `Inputs: $100 million notional, 5-year CDS, 120 basis points spread, post-default bond value = 40 cents per dollar`
4. ```latex
\text{Annual premium} = 0.0120 \times \$100\text{ million} = \$1.2\text{ million per year}
```
5. ```latex
\text{Payoff on default} = \$100\text{ million} - (0.40 \times \$100\text{ million}) = \$60\text{ million}
```
SAY:
To cut OTC credit risk, regulators require standardized swaps to clear through a central counterparty, or CCP, such as LCH.Clearnet, which cleared over 350 trillion dollars in 2013 [SHOW 1]. Firms can also hedge credit risk directly with a credit default swap, or CDS, paying an annual CDS spread against a reference entity defaulting [SHOW 2]. On a 5-year, 100 million dollar CDS at 120 basis points [SHOW 3], the buyer pays 1.2 million dollars per year [SHOW 4]. If the entity defaults with bonds worth 40 cents per dollar, the seller pays 60 million dollars [SHOW 5].
SOURCE: [Hull §7.12, p. 178] [153–154]

---

## 7.13 Other types of swaps

### Scene 19: Link standard swaps to the broader world of customized OTC swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.13 — Other types of swaps`
2. `Link to 7.12: Beyond plain vanilla, currency, and credit swaps, OTC markets customize tenors, principals, indices, and options`
SAY:
We have now covered interest rate swaps, currency swaps, and credit default swaps [SHOW 1]. In our final section, Section 7.13, we survey the wide menu of customized swaps traded in over-the-counter markets—from tweaked interest rate schedules to equity, commodity, and volatility swaps [SHOW 2].
SOURCE: [Hull §7.13, p. 178]

### Scene 20: Survey variations on the standard interest rate swap
TEMPLATE: comparison_table
DEFINES: tenor, CP (commercial paper) rate, basis swap, amortizing swap, step-up swap, deferred swap (forward swap), constant maturity swap (CMS swap), constant maturity Treasury swap (CMT swap), compounding swap, LIBOR-in-arrears swap, accrual swap
SHOW:
1. `Tenor & rate: 1, 3, 6, 12 months; basis swap (e.g., 3-month commercial paper (CP) rate + 10 basis points for 3-month LIBOR)`
2. `Principal & start: amortizing swap (falling principal), step-up swap (rising principal), deferred/forward swap (future start)`
3. `Long-rate swaps: constant maturity swap (CMS: 6-month LIBOR for 10-year swap rate over 5 years); CMT (for 10-year Treasury rate)`
4. `Timing & accrual: compounding swap (1 final payment), LIBOR-in-arrears swap (rate set on payment date), accrual swap (accrues in a range)`
SAY:
Even standard interest rate swaps come in many variations. Floating tenors can be 1, 3, 6, or 12 months, and a basis swap exchanges two floating rates—like the 3-month commercial paper, or CP, rate plus 10 basis points for 3-month LIBOR [SHOW 1]. Principals can shrink in an amortizing swap, grow in a step-up swap, or start later in a deferred or forward swap [SHOW 2]. A constant maturity swap, or CMS, swaps LIBOR for a swap rate, while a CMT swap uses a Treasury rate [SHOW 3]. Compounding, LIBOR-in-arrears, and accrual swaps further tailor payment timing [SHOW 4].
SOURCE: [Hull §7.13, pp. 178–179] [155–157]

### Scene 21: Cover diff swaps, equity swaps, and swaps with options
TEMPLATE: definition_card
DEFINES: diff swap (quanto), equity swap, extendable swap, puttable swap, swaption
SHOW:
1. `Diff swap (quanto) — floating rate in one currency applied to principal in another (e.g., US vs. UK 3-month LIBOR on 10 million British pounds)`
2. `Equity swap — total return on an equity index (e.g., S&P 500 every 6 months) exchanged for a fixed or floating rate`
3. `Extendable swap (option to extend) | Puttable swap (option to end early) | Swaption (option to enter a swap later)`
SAY:
Swaps can also cross asset classes and add flexibility. In a diff swap, or quanto, a rate observed in one currency—like US 3-month LIBOR—is applied to a principal in another currency, such as 10 million British pounds [SHOW 1]. An equity swap exchanges the total return on an index like the S&P 500 for a fixed or floating rate, letting managers shift between stocks and bonds without trading shares [SHOW 2]. Finally, extendable swaps let a party lengthen the deal, puttable swaps let it exit early, and swaptions grant the right to enter a swap later [SHOW 3].
SOURCE: [Hull §7.13, pp. 179–180] [158–159]

### Scene 22: Correct the misconception that swaps only reference financial rates, and introduce exotic swaps
TEMPLATE: misconception_split
DEFINES: commodity swap, volatility swap
SHOW:
1. `Misconception: Swaps are only used for interest rates, currencies, or stock indices.`
2. `Correction: Commodity swaps bundle forward contracts on commodities; volatility swaps exchange preagreed volatility for realized historical volatility.`
3. `Exotic example: Procter and Gamble's 5/30 swap (30-day CP rate, 30-year Treasury bond price, and 5-year Treasury bond yield)`
SAY:
Many learners assume swaps only trade interest rates, currencies, or equity indices [SHOW 1]. In fact, a commodity swap bundles a series of commodity forward contracts at the same delivery price, while a volatility swap exchanges a preagreed volatility for realized historical volatility on the same notional principal [SHOW 2]. Financial engineers can even build bespoke exotics—such as Procter and Gamble's 5/30 swap with Bankers Trust, where payments depended on the 30-day commercial paper rate, a 30-year Treasury bond price, and a 5-year Treasury bond yield [SHOW 3].
SOURCE: [Hull §7.13, p. 180]

### Scene 23: Recap Sections 7.11, 7.12, and 7.13
TEMPLATE: recap
DEFINES: none
SHOW:
1. `7.11: Fixed-for-floating and floating-for-floating currency swaps decompose into fixed-for-fixed currency swaps + interest rate swaps`
2. `7.12: Credit risk occurs only when swap value > 0; mitigated via CCPs (margin) and CDSs`
3. `7.13: OTC swaps customize tenors, principals, indices, options, commodities, and volatility`
SAY:
To wrap up Chapter 7: mixed-rate currency swaps break down into fixed-for-fixed currency swaps plus standard interest rate swaps [SHOW 1]. Credit risk arises when a counterparty defaults on a positive-value swap, and is managed with central counterparties and credit default swaps [SHOW 2]. Beyond vanilla structures, OTC swaps can tailor almost any rate, principal, asset class, or embedded option [SHOW 3].
SOURCE: [Hull §7.11–7.13, pp. 175–180] [143–160]

🎬 That completes the rest of **Chapter 7** (Scenes 12–23). Would you like to export this full script as a formatted document, or start **Chapter 8 (Securitization and the credit crisis of 2007)** next?
### Scene 24: Pose Chapter 8's big question using the 2007 credit crisis
TEMPLATE: concept_card
DEFINES: securitization, credit crisis (credit crunch)
SHOW:
1. `Chapters 1–7: Forwards, futures, and swaps transfer risk`
2. `2007: US mortgage products trigger the worst recession in 75 years`
3. `Securitization — packaging cash flows from a portfolio of loans or mortgages into securities sold to investors`
4. `Credit crisis (credit crunch) — severe 2007–2009 market downturn originating in US mortgage-backed products`
SAY:
In Chapters 1 through 7, we saw how forwards, futures, and swaps transfer risk [SHOW 1]. Chapter 8 examines another major risk-transfer tool—and how it helped plunge the world into its worst recession in 75 years [SHOW 2]. That tool is securitization: packaging cash flows from portfolios of loans, especially US mortgages, into securities sold to investors [SHOW 3]. When US house prices fell, many of those products became worthless, triggering the credit crisis, or credit crunch, that started in 2007 [SHOW 4].
SOURCE: [Hull Ch. 1, pp. 1–2; Ch. 8, p. 185]

---

## 8.1 Securitization

### Scene 25: Link risk transfer to how securitization works
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 8.1 — Securitization`
2. `Lesson path: 1960s MBS origins → Tranches & waterfalls → Resecuritizing into ABS CDOs`
SAY:
To understand how the 2007 crisis unfolded, we first need to see how securitization actually works [SHOW 1]. In Section 8.1, we trace its origins in 1960s US mortgage markets, see how cash flows are sliced into prioritized tranches via a waterfall, and watch how those slices get repackaged a second time [SHOW 2].
SOURCE: [Hull §8.1, p. 185] [140–141]

### Scene 26: Introduce mortgage-backed securities and GNMA
TEMPLATE: definition_card
DEFINES: mortgage-backed security (MBS), Government National Mortgage Association (GNMA / Ginnie Mae)
SHOW:
1. `1960s problem: US banks' deposits could not keep pace with residential mortgage demand`
2. `Mortgage-backed security (MBS) — a security backed by cash flows from a portfolio of mortgages`
3. `1968: Government National Mortgage Association (GNMA, or Ginnie Mae) guaranteed qualifying mortgages for a fee`
4. `1980s: Securitization expanded to auto loans and credit cards without default guarantees`
SAY:
In the 1960s, US banks could no longer fund booming residential mortgage demand with customer deposits alone [SHOW 1]. Their solution was the mortgage-backed security, or MBS: pooling mortgages and selling their interest and principal cash flows to investors, freeing banks' balance sheets [SHOW 2]. In 1968, the US government created the Government National Mortgage Association—GNMA, or Ginnie Mae—to guarantee qualifying mortgages for a fee [SHOW 3]. By the 1980s, securitization expanded to auto loans and credit cards, often without default guarantees [SHOW 4].
SOURCE: [Hull §8.1, pp. 185–186] [141–142]

### Scene 27: Explain ABSs, SPVs, tranches, and the waterfall (Figures 8.1 & 8.2)
TEMPLATE: definition_card
DEFINES: asset-backed security (ABS), special purpose vehicle (SPV), tranche, senior tranche, mezzanine tranche, equity tranche, waterfall
SHOW:
1. `Asset-backed security (ABS) — $100 million loan portfolio sold to a special purpose vehicle (SPV)`
2. `Three tranches: Senior ($80 million, LIBOR + 60 bp, AAA) | Mezzanine ($15 million, LIBOR + 250 bp, BBB) | Equity ($5 million, LIBOR + 2,000 bp, unrated)`
3. `Waterfall (Fig. 8.2): Cash flows go Senior → Mezzanine → Equity; losses hit Equity (0–5%) → Mezzanine (5–20%) → Senior (>20%)`
SAY:
From 2000 to 2007, banks packaged loans into an asset-backed security, or ABS, by selling a 100 million dollar portfolio to a special purpose vehicle, or SPV [SHOW 1]. As Figure 8.1 shows, the SPV divides cash flows into three tranches: an 80 million dollar AAA-rated senior tranche promised LIBOR plus 60 basis points, a 15 million dollar BBB-rated mezzanine tranche promised LIBOR plus 250 basis points, and a 5 million dollar unrated equity tranche promised LIBOR plus 2,000 basis points [SHOW 2]. Under Figure 8.2's waterfall, cash flows top-down while losses hit bottom-up [SHOW 3].
SOURCE: [Hull §8.1, pp. 186–187, Figures 8.1–8.2] [143–146]

### Scene 28: Correct the misconception that the equity tranche has the best deal
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: Promised LIBOR + 2,000 bp makes the equity tranche the best deal in an ABS.`
2. `Correction: Promised interest and principal are not guaranteed; the equity tranche absorbs the first 5% of losses.`
3. `If portfolio losses exceed 5%, the equity tranche loses all its principal before mezzanine or senior holders lose a cent.`
SAY:
At LIBOR plus 2,000 basis points, it sounds like the equity tranche has the best deal [SHOW 1]. In reality, those interest and principal payments are not guaranteed: the equity tranche absorbs the very first 5% of losses on the underlying assets [SHOW 2]. If portfolio losses exceed 5%, the equity tranche loses all its principal before mezzanine or senior investors suffer any loss at all [SHOW 3].
SOURCE: [Hull §8.1, p. 187] [145–146]

### Scene 29: Walk through resecuritization into an ABS CDO (Figure 8.3 & Table 8.1)
TEMPLATE: worked_example
DEFINES: ABS CDO (Mezz ABS CDO)
SHOW:
1. `ABS CDO (Mezz ABS CDO): Portfolio of BBB mezzanine tranches (15% of ABS) sliced into 65% Senior (AAA), 25% Mezzanine (BBB), 10% Equity`
2. `Total AAA created = 80% + (65% × 15%) ≈ 90% of underlying assets`
3. ```latex
\text{ABS CDO AAA survives if underlying losses} \le 5\% + (0.35 \times 15\%) = 10.25\%
```
4. ```latex
\text{At } 17\% \text{ loss: ABS Mezz loss} = \frac{17\% - 5\%}{15\%} = 80.0\%
```
5. ```latex
\text{ABS CDO Senior loss} = \frac{80.0\% - 35.0\%}{65.0\%} = 69.2\% \text{ (Table 8.1)}
```
SAY:
Because mezzanine tranches were hard to sell, banks pooled them into an ABS CDO, slicing that 15% slice into 65% AAA senior, 25% BBB mezzanine, and 10% equity [SHOW 1]. That turned about 90% of the original assets into AAA paper [SHOW 2]. Yet this ABS CDO senior tranche only survives if underlying losses stay at or below 10.25% [SHOW 3]. At a 17% asset loss, the ABS mezzanine tranche loses 80.0% [SHOW 4], wiping out the CDO's equity and mezzanine tranches and inflicting a 69.2% loss on its AAA senior tranche [SHOW 5].
SOURCE: [Hull §8.1, pp. 188–189, Figure 8.3, Table 8.1] [148–151]

---

## 8.2 The US housing market

### Scene 30: Link ABS CDO structures to the US housing bubble
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 8.2 — The US housing market`
2. `Link to 8.1: What supplied the risky mortgages that pushed losses past 10.25% and 20%?`
SAY:
In Section 8.1, we saw how an ABS CDO turns 17% underlying losses into a 69.2% loss on a AAA-rated tranche [SHOW 1]. Now in Section 8.2, we examine the US housing boom and bust from 2000 to 2009 to see what generated those massive mortgage losses [SHOW 2].
SOURCE: [Hull §8.2, p. 189]

### Scene 31: Explain subprime mortgages, teaser ARMs, and lax screening (Figure 8.4)
TEMPLATE: definition_card
DEFINES: subprime mortgage, adjustable-rate mortgage (ARM), teaser rate, loan-to-value (LTV) ratio, FICO score, NINJA
SHOW:
1. `S&P/Case–Shiller Composite-10 index (Fig. 8.4): sharp house-price surge after 2000`
2. `Subprime mortgage — a mortgage significantly riskier than average (expanded into first mortgages in 2000–2006)`
3. `Adjustable-rate mortgage (ARM) with 2–3 year teaser rate (typically 6%, then 6-month LIBOR + 6%; some teasers 1% or 2%)`
4. `Screening relied only on loan-to-value ratio and FICO score (300–850) → "liar loans" and NINJA (no income, no job, no assets)`
SAY:
As Figure 8.4 shows, US house prices surged after 2000, fueled by low rates and subprime mortgages—loans significantly riskier than average [SHOW 1, SHOW 2]. To keep buyers entering, lenders offered adjustable-rate mortgages, or ARMs, with 2- to 3-year low teaser rates—sometimes 1% or 2%—before resetting to 6-month LIBOR plus 6% [SHOW 3]. Because originators planned to securitize the loans, they often checked only the loan-to-value ratio and the borrower's FICO score, creating "liar loans" and NINJA borrowers with no income, no job, and no assets [SHOW 4].
SOURCE: [Hull §8.2, pp. 189–191, Figure 8.4] [152–160]

### Scene 32: Show how nonrecourse mortgages act as a free put option
TEMPLATE: worked_example
DEFINES: nonrecourse mortgage, negative equity
SHOW:
1. `2007: Teaser rates ended → foreclosures → falling prices → negative equity (mortgage > house value)`
2. `Nonrecourse mortgage — lender can seize the house, but borrower's other assets are off-limits (= free American-style put option)`
3. `Two neighbors: $250,000 mortgage each | House worth $200,000 | Foreclosure price = $170,000`
4. `Optimal strategy: Each exercises put option (hands keys to lender) and buys neighbor's house for $170,000`
SAY:
When teaser rates expired in 2007, defaults surged, house prices fell, and borrowers hit negative equity—owing more than their homes were worth [SHOW 1]. In many US states, mortgages are nonrecourse, meaning lenders cannot touch a borrower's other assets, giving homeowners a free American-style put option [SHOW 2]. Imagine two neighbors each owing 250,000 dollars on a 200,000-dollar home that forecloses for 170,000 dollars [SHOW 3]. Their optimal move is to hand back their keys and buy each other's foreclosed house [SHOW 4].
SOURCE: [Hull §8.2, pp. 191–192] [159–162]

### Scene 33: Correct the misconception that a 35% price drop caps mortgage losses at 35%
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: A 35% reduction in house prices leads to at most a 35% loss of principal on defaulting mortgages.`
2. `Correction: Foreclosed houses were often in poor condition and sold at steep discounts.`
3. `2008–2009 reality: Mortgage principal losses as high as 75% were reported on foreclosed homes.`
SAY:
It might seem that a 35% drop in house prices could cause at most a 35% loss of principal on a defaulting mortgage [SHOW 1]. In practice, foreclosed houses were frequently in poor condition and sold for a small fraction of their pre-crisis value [SHOW 2]. As a result, during 2008 and 2009, losses as high as 75% of mortgage principal were reported in some foreclosure cases [SHOW 3].
SOURCE: [Hull §8.2, p. 192]

### Scene 34: Track tranche collapses and the TED spread spike
TEMPLATE: line_chart
DEFINES: ABX index, TABX index, credit spread, TED spread
SHOW:
1. `ABX index (subprime ABS BBB tranches): lost ~80% by end of 2007; ~97% by mid-2009`
2. `TABX index (ABS CDO AAA tranches): lost ~80% by end of 2007; essentially worthless by mid-2009`
3. `2008: Major losses/rescues at UBS, Merrill Lynch, Citigroup, AIG, Bear Stearns; Lehman Brothers failed`
4. `Credit spread (loan rate − risk-free rate) & TED spread (3-month Eurodollar − 3-month Treasury): 30–50 bp normal → >450 bp in Oct. 2008`
SAY:
Those foreclosure losses devastated structured products. The ABX index showed BBB-rated subprime ABS tranches lost about 80% by late 2007 and 97% by mid-2009 [SHOW 1], while the TABX index showed AAA-rated ABS CDO tranches lost about 80% by late 2007 and became essentially worthless by mid-2009 [SHOW 2]. Massive bank losses, rescues, and Lehman's failure followed in 2008 [SHOW 3]. Credit spreads surged, and the TED spread—normally 30 to 50 basis points—reached over 450 basis points in October 2008 [SHOW 4].
SOURCE: [Hull §8.2, pp. 192–193] [164–166]

### Scene 35: Recap Sections 8.1 and 8.2
TEMPLATE: recap
DEFINES: none
SHOW:
1. `8.1: Securitization slices loans into Senior, Mezzanine, and Equity tranches via a waterfall; ABS CDOs resecuritize Mezzanine tranches`
2. `8.2: Subprime ARMs, lax screening, and nonrecourse put options burst the housing bubble, wiping out ABS and ABS CDO tranches`
SAY:
To recap: securitization pools loans into prioritized tranches via a waterfall, and ABS CDOs resecuritize mezzanine slices into fragile AAA tranches [SHOW 1]. When subprime teaser rates ended and nonrecourse defaults accelerated falling house prices, foreclosure losses reached up to 75%, wiping out both ABS and ABS CDO tranches and triggering the 2008 credit crisis [SHOW 2].
SOURCE: [Hull §8.1–8.2, pp. 185–193] [140–166]

🎬 Ready to continue with **Sections 8.3 (What went wrong?) and 8.4 (The aftermath)** starting at Scene 36 whenever you say the word.

## 7.11 Other currency swaps

### Scene 1: Link fixed-for-fixed currency swaps to floating-rate currency swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.11 — Other currency swaps`
2. `Link to 7.10: Fixed-for-fixed valuation extends directly to swaps with floating rates in one or both currencies`
SAY:
In Section 7.10, we learned two ways to value a fixed-for-fixed currency swap. [SHOW 1] Now in Section 7.11, we see what happens when one or both legs pay a floating interest rate instead—and why you do not need a brand-new pricing theory to value them. [SHOW 2]
SOURCE: [Hull §7.11, p. 175]

### Scene 2: Introduce fixed-for-floating and floating-for-floating currency swaps
TEMPLATE: definition_card
DEFINES: fixed-for-floating currency swap, floating-for-floating currency swap
SHOW:
1. `10-year semiannual deal: pay sterling LIBOR on £7 million, receive 3% on $10 million`
2. `Fixed-for-floating currency swap — a floating interest rate in one currency is exchanged for a fixed interest rate in another currency`
3. `Floating-for-floating currency swap — a floating interest rate in one currency is exchanged for a floating interest rate in another (e.g., sterling LIBOR on £7 million for dollar LIBOR on $10 million)`
4. `Principals (£7 million and $10 million) are still exchanged at the start and at maturity`
SAY:
Imagine a 10-year semiannual deal where you pay sterling LIBOR on 7 million pounds and receive 3% on 10 million dollars. [SHOW 1] That is a fixed-for-floating currency swap. [SHOW 2] Replace that 3% dollar rate with dollar LIBOR, and you have a floating-for-floating currency swap. [SHOW 3] Just like fixed-for-fixed currency swaps, both structures still involve an initial exchange of principal in the opposite direction to the interest payments, and a final exchange of principal in the same direction at the end of the swap's life. [SHOW 4]
SOURCE: [Hull §7.11, p. 175]

### Scene 3: Correct the misconception that mixed-rate currency swaps need a new valuation model
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. `Misconception: Fixed-for-floating and floating-for-floating currency swaps require a completely separate valuation model.`
2. `Correction: Decompose into a fixed-for-fixed currency swap + 1 or 2 interest rate swaps.`
3. `Example: Pay sterling LIBOR (£7 million), receive 3% ($10 million) = (a) 3% USD vs. 4% GBP currency swap + (b) 4% vs. LIBOR GBP interest rate swap`
4. `Valuation: Assume forward rates are realized in each floating currency, discount at each currency's risk-free rate, and convert at current exchange rates`
SAY:
It is easy to assume that mixing floating rates across two currencies requires a separate pricing model. [SHOW 1] In reality, every such deal breaks down into pieces we already know. [SHOW 2] Paying sterling LIBOR for 3% in dollars equals a fixed-for-fixed currency swap—say 3% dollars against 4% sterling—plus a sterling interest rate swap. [SHOW 3] To value either structure, assume forward interest rates are realized in each floating currency, discount each currency's cash flows at its own risk-free rate, and take the difference at current exchange rates. [SHOW 4]
SOURCE: [Hull §7.11, pp. 175–176]

---

## 7.12 Credit risk

### Scene 4: Link offsetting swaps to counterparty credit risk
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.12 — Credit risk`
2. `Link to 7.11: Offsetting swaps hedge rate and currency moves, but what happens if a counterparty defaults?`
SAY:
So far we have assumed both sides always honor their swap contracts. [SHOW 1] Now in Section 7.12, we examine what happens when a counterparty gets into financial difficulties and defaults—and how markets measure and reduce that risk. [SHOW 2]
SOURCE: [Hull §7.12, p. 176]

### Scene 5: Correct the misconception about offsetting swaps and notional default losses
TEMPLATE: misconception_split
DEFINES: credit risk, market risk
SHOW:
1. `Misconception: Offsetting swaps eliminate all risk, and a swap default loses the entire notional principal like a loan.`
2. `Correction: Offsetting swaps only hedge market risk (rate or FX moves), not credit risk (counterparty default).`
3. `Swap default loss << loan default loss (swap value is a small fraction of principal); currency swaps carry greater credit risk than interest rate swaps`
SAY:
Beginners often think an intermediary with two offsetting swaps is completely risk-free, or that a default loses the entire notional principal. [SHOW 1] In reality, offsetting swaps only hedge market risk—the risk that interest rates or exchange rates move against you—not credit risk, the risk of a counterparty defaulting when your swap has positive value. [SHOW 2] Potential default losses on a swap are much smaller than on a loan with the same principal, though currency swaps carry greater credit risk because principals are exchanged at the end. [SHOW 3]
SOURCE: [Hull §7.12, pp. 176–177]

### Scene 6: Explain single-swap exposure (Figure 7.14) and legal risk (Business Snapshot 7.2)
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. `Microsoft swap > 0, Intel swap < 0 (no collateral): if Microsoft defaults, the bank still owes Intel and loses Microsoft's positive value`
2. `Figure 7.14: Exposure = swap value when swap value > 0; exposure = 0 when swap value ≤ 0`
3. `Business Snapshot 7.2 (1987 to 1989): Hammersmith and Fulham entered ~600 swaps (~6 billion pounds notional) — British courts declared them void`
SAY:
Suppose a bank's uncollateralized swap with Microsoft has positive value while its offsetting swap with Intel has negative value. If Microsoft defaults, the bank still has to honor Intel and loses Microsoft's positive value. [SHOW 1] If a swap's value to the bank is negative, however, a bankrupt counterparty will sell or rearrange it, leaving zero exposure. [SHOW 2] Beyond market and credit risk, Business Snapshot 7.2 shows legal risk: between 1987 and 1989, Hammersmith and Fulham traded about 600 swaps totaling 6 billion pounds before British courts declared them void. [SHOW 3]
SOURCE: [Hull §7.12, pp. 176–177, Figure 7.14, Business Snapshot 7.2]

### Scene 7: Explain central clearing and walk through the credit default swap (CDS) example
TEMPLATE: worked_example
DEFINES: central counterparty (CCP), credit default swap (CDS), reference entity, CDS spread
SHOW:
1. `Central counterparty (CCP): requires initial and variation margin (e.g., LCH.Clearnet cleared over $350 trillion in 2013)`
2. `Credit default swap (CDS): insurance against default by a reference entity, costing an annual CDS spread`
3. `Inputs: $100 million notional, 5-year CDS, 120 basis points spread, post-default bond value = 40 cents per dollar`
4. ```latex
\text{Annual premium} = \text{CDS spread} \times \text{Notional principal}
```
5. ```latex
\text{Annual premium} = 0.0120 \times \$100\text{ million} = \$1.2\text{ million per year}
```
6. ```latex
\text{Payoff on default} = \text{Notional principal} - \text{Post-default bond value}
```
7. ```latex
\text{Payoff on default} = \$100\text{ million} - (0.40 \times \$100\text{ million}) = \$60\text{ million}
```
SAY:
To cut OTC credit risk, regulators require standardized derivatives to clear through a central counterparty, or CCP, such as LCH.Clearnet, which cleared over 350 trillion dollars in 2013. [SHOW 1] Firms can also hedge credit risk with a credit default swap, or CDS, paying an annual CDS spread against a reference entity defaulting. [SHOW 2] On a 5-year, 100 million dollar CDS at 120 basis points, [SHOW 3] the annual premium equals the spread times the notional principal [SHOW 4], or 1.2 million dollars per year. [SHOW 5] If the entity defaults with bonds worth 40 cents per dollar, the payoff equals principal minus post-default bond value [SHOW 6], or 60 million dollars. [SHOW 7]
SOURCE: [Hull §7.12, p. 178]

### Scene 8: Recap Sections 7.11 and 7.12
TEMPLATE: recap
DEFINES: none
SHOW:
1. `7.11: Fixed-for-floating and floating-for-floating currency swaps decompose into fixed-for-fixed currency swaps + interest rate swaps`
2. `7.12: Credit risk occurs only when swap value > 0; mitigated via CCPs (margin) and CDSs`
SAY:
To wrap up: fixed-for-floating and floating-for-floating currency swaps break down into fixed-for-fixed currency swaps plus standard interest rate swaps, and are valued by assuming forward rates are realized. [SHOW 1] Credit risk arises when a counterparty defaults on a positive-value swap, and is managed through central counterparties and credit default swaps. [SHOW 2]
SOURCE: [Hull §7.11–7.12, pp. 175–178]

🎬 Ready to continue with **Section 7.13 (Other types of swaps)** whenever you want to wrap up Chapter 7.

## 7.13 Other types of swaps

### Scene 9: Link credit risk and standard swaps to customized OTC swaps
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Where we are: Section 7.13 — Other types of swaps`
2. `Link to 7.12: Beyond plain vanilla, currency, and credit swaps, OTC markets customize tenors, principals, indices, and options`
SAY:
We have now covered plain vanilla interest rate swaps, currency swaps, and the credit default swaps used to manage counterparty risk. [SHOW 1] In our final section, Section 7.13, we survey the wide menu of customized swaps traded in over-the-counter markets—from tweaked interest rate schedules to equity, commodity, and volatility swaps. [SHOW 2]
SOURCE: [Hull §7.13, p. 178]

### Scene 10: Survey variations on the standard interest rate swap
TEMPLATE: comparison_table
DEFINES: tenor, CP (commercial paper) rate, basis swap, amortizing swap, step-up swap, deferred swap (forward swap), constant maturity swap (CMS swap), constant maturity Treasury swap (CMT swap), compounding swap, LIBOR-in-arrears swap, accrual swap
SHOW:
1. `Tenor & rate: 1, 3, 6, or 12 months; basis swap (e.g., 3-month commercial paper (CP) rate + 10 basis points for 3-month LIBOR)`
2. `Principal & start: amortizing swap (principal reduces), step-up swap (principal increases), deferred/forward swap (future start)`
3. `Long-rate swaps: constant maturity swap (CMS: 6-month LIBOR for 10-year swap rate over 5 years); CMT (for 10-year Treasury rate)`
4. `Timing & accrual: compounding swap (1 final payment), LIBOR-in-arrears swap (rate set on payment date), accrual swap (accrues in a range)`
SAY:
Even standard interest rate swaps come in many variations. Floating payment frequencies, or tenors, can be 1, 3, 6, or 12 months, and a basis swap exchanges two floating rates—such as the 3-month commercial paper, or CP, rate plus 10 basis points for 3-month LIBOR. [SHOW 1] Principals can shrink in an amortizing swap, grow in a step-up swap, or start later in a deferred or forward swap. [SHOW 2] A constant maturity swap, or CMS, swaps 6-month LIBOR for a 10-year swap rate over 5 years, while a CMT swap uses a 10-year Treasury rate. [SHOW 3] Compounding, LIBOR-in-arrears, and accrual swaps further tailor payment timing. [SHOW 4]
SOURCE: [Hull §7.13, pp. 178–179] [115–117]

### Scene 11: Cover diff swaps, equity swaps, and swaps with embedded options
TEMPLATE: definition_card
DEFINES: diff swap (quanto), equity swap, extendable swap, puttable swap, swaption
SHOW:
1. `Diff swap (quanto) — floating rate in one currency applied to principal in another (e.g., US vs. British 3-month LIBOR on 10 million British pounds)`
2. `Equity swap — total return (dividends and capital gains) on an equity index (e.g., S&P 500 every 6 months) exchanged for fixed or floating`
3. `Extendable swap (option to extend) | Puttable swap (option to terminate early) | Swaption (option to enter a swap later)`
SAY:
Swaps can also cross asset classes and add flexibility. In a diff swap, or quanto, a rate observed in one currency—like US 3-month LIBOR—is exchanged for British 3-month LIBOR, with both applied to 10 million British pounds. [SHOW 1] An equity swap exchanges the total return of dividends and capital gains on an index like the S&P 500 every 6 months for a fixed or floating rate, letting managers shift between stocks and bonds without trading shares. [SHOW 2] Finally, extendable swaps let a party lengthen the deal, puttable swaps let it exit early, and swaptions grant the right to enter a swap later. [SHOW 3]
SOURCE: [Hull §7.13, pp. 179–180] [118–119]

### Scene 12: Correct the misconception that swaps only reference financial rates, and introduce exotic swaps
TEMPLATE: misconception_split
DEFINES: commodity swap, volatility swap
SHOW:
1. `Misconception: Swaps are only used for interest rates, currencies, or stock indices.`
2. `Correction: Commodity swaps bundle forward contracts on commodities; volatility swaps exchange preagreed volatility for realized historical volatility.`
3. `Exotic example: Procter and Gamble's 5/30 swap with Bankers Trust (30-day CP rate, 30-year Treasury bond price, and 5-year Treasury bond yield)`
SAY:
Many learners assume swaps only trade interest rates, currencies, or equity indices. [SHOW 1] In fact, a commodity swap bundles a series of commodity forward contracts at the same delivery price, while a volatility swap exchanges a preagreed volatility for realized historical volatility on the same notional principal. [SHOW 2] Financial engineers can even build bespoke exotics—such as the famous 5/30 swap between Procter and Gamble and Bankers Trust, where payments depended on the 30-day commercial paper rate, a 30-year Treasury bond price, and the yield on a 5-year Treasury bond. [SHOW 3]
SOURCE: [Hull §7.13, p. 180]

### Scene 13: Recap Section 7.13
TEMPLATE: recap
DEFINES: none
SHOW:
1. `7.13: Customized OTC swaps tailor tenors, principals (amortizing/step-up), reference rates (basis/CMS/CMT), timing (compounding/arrears/accrual), asset classes (diff/equity/commodity/volatility), and options (extendable/puttable/swaption)`
2. `Chapter 7 complete: Interest rate swaps, currency swaps, credit risk, and customized OTC structures`
SAY:
To wrap up Section 7.13, over-the-counter swaps can customize almost every contract feature: floating tenors, changing principals, long-term reference rates, payment timing, cross-currency or equity payoffs, embedded options, and even commodities or volatility. [SHOW 1] Together with plain vanilla interest rate swaps, currency swaps, and credit risk management, this completes our tour of Chapter 7. [SHOW 2]
SOURCE: [Hull §7.13, pp. 178–180] [115–122]

🎬 That wraps up **Section 7.13** and the entire **Chapter 7** narration script! If you'd like to export the full Chapter 7 script into a single formatted Markdown or Word document, or start **Chapter 8 (Securitization and the credit crisis of 2007)**, just let me know.

### Scene 14: Recap the 6 core takeaways of Chapter 7 in teaching order
TEMPLATE: recap
DEFINES: none
SHOW:
1. `1. Interest rate swaps (§7.1–7.2): Exchange fixed for floating LIBOR on a notional principal; LIBOR uses actual/360:`
   ```latex
   \text{Floating cash flow} = \frac{L R n}{360}
   ```
2. `2. Swap rates & zero curve (§7.4–7.6): At the swap rate, B_fix = B_fl (Eq. 7.1); swap rates define par yield bonds to bootstrap the LIBOR/swap zero curve`
3. `3. Interest rate swap valuation (§7.7–7.8): Value as two bonds or as FRAs (assuming forward rates are realized):`
   ```latex
   V_{\text{swap}} = B_{\text{fl}} - B_{\text{fix}}, \quad B_{\text{fl}} = (L + k^*)e^{-r^* t^*}
   ```
4. `4. Fixed-for-fixed currency swaps (§7.9–7.10): Exchange principals at start and end; value as two bonds or forward FX contracts:`
   ```latex
   V_{\text{swap}} = B_D - S_0 B_F \quad \text{or} \quad S_0 B_F - B_D
   ```
5. `5. Mixed-rate & credit risk (§7.11–7.12): Decompose mixed currency swaps into vanilla pieces; credit exposure exists only when V_swap > 0 (managed via CCPs and CDSs)`
6. `6. Customized swaps (§7.13): Tailor tenors, principals, reference rates, timing, asset classes, and embedded options`
SAY:
Let us recap Chapter 7's 6 core takeaways. First, interest rate swaps exchange fixed interest for LIBOR on a notional principal, with LIBOR payments using actual/360 [SHOW 1]. Second, at the swap rate, the fixed and floating bonds are equal, giving par yield bonds to bootstrap the LIBOR/swap zero curve [SHOW 2]. Third, swaps are valued as two bonds or as FRAs assuming forward rates are realized [SHOW 3] [123–126]. Fourth, fixed-for-fixed currency swaps exchange principals at both ends and equal the difference between domestic and converted foreign bonds [SHOW 4] [131, 139–141]. Fifth, mixed-rate currency swaps decompose into vanilla swaps, while credit risk hits only positive-value swaps [SHOW 5] [148–152]. Sixth, OTC swaps can customize almost any feature [SHOW 6] [160–165].
SOURCE: [Hull Ch. 7, pp. 152–180]

### Scene 15: Retrieval Question 1 — Value an interest rate swap from bond prices
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. `Question: A bank pays 3% fixed and receives 6-month LIBOR on $100 million. If B_fix = $100.2306 million and B_fl = $100.7423 million, what is the swap's value to the bank?`
2. ```latex
   V_{\text{swap}} = B_{\text{fl}} - B_{\text{fix}}
   ```
3. ```latex
   V_{\text{swap}} = 100.7423 - 100.2306 = +0.5117\text{ million}
   ```
SAY:
Time for a quick check. Suppose a bank pays 3% fixed and receives 6-month LIBOR on 100 million dollars. If the fixed-rate bond is worth 100.2306 million dollars and the floating-rate bond is worth 100.7423 million dollars, what is the swap's value to the bank [SHOW 1]? [PAUSE 3s] Because the bank receives floating and pays fixed, it is long the floating-rate bond and short the fixed-rate bond [SHOW 2] [123–124]. Subtracting 100.2306 from 100.7423 gives +0.5117 million dollars [SHOW 3].
SOURCE: [Hull §7.7, pp. 165–166, Example 7.2]

### Scene 16: Retrieval Question 2 — Distinguish market risk from credit risk in offsetting swaps
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. `Question: A bank has two uncollateralized offsetting swaps: Microsoft (+$3 million to bank) and Intel (−$3 million to bank). Which risk remains, and what happens if Microsoft defaults?`
2. `Answer: Market risk is hedged, but credit risk remains.`
3. `If Microsoft defaults, the bank still owes Intel and loses +$3 million (if Intel defaulted instead, exposure = $0).`
SAY:
Here is a second check. Suppose a bank holds two uncollateralized offsetting swaps: one with Microsoft worth +3 million dollars to the bank, and one with Intel worth −3 million dollars. Which risk remains, and what happens if Microsoft defaults [SHOW 1]? [PAUSE 3s] Offsetting swaps hedge market risk from rate moves, but credit risk remains [SHOW 2]. If Microsoft defaults, the bank must still honor its contract with Intel and loses the +3 million dollars of positive value in Microsoft's swap—whereas if Intel defaulted, the bank's exposure would be zero [SHOW 3] [151–152].
SOURCE: [Hull §7.12, pp. 176–177, Figure 7.14]

### Scene 17: Bridge from Chapter 7 to Chapter 8 (Securitization and the credit crisis of 2007)
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. `Next up: Chapter 8 — Securitization and the credit crisis of 2007`
2. `Risk transfer: Forwards, futures, and swaps (Ch. 1–7) → Securitization (Ch. 8)`
3. `Chapter 7 tools in Chapter 8: LIBOR + basis points (ABS tranches & subprime ARMs), credit risk vs. market risk, and credit protection (CDSs)`
SAY:
Chapters 1 through 7 showed how forwards, futures, and swaps transfer risk across the economy [SHOW 1, SHOW 2]. In Chapter 8, we examine another major risk-transfer mechanism—securitization—and how it helped spark the 2007 credit crisis [SHOW 2]. Everything you just learned in Chapter 7 carries straight into that story: ABS tranches and subprime adjustable-rate mortgages are quoted as LIBOR plus basis points, credit risk is sliced through waterfalls instead of swaps, and insurers like AIG sold credit protection on AAA-rated tranches—setting the stage for the 2008 meltdown [SHOW 3] [184, 186–187, 196, 206].
SOURCE: [Hull Ch. 8, pp. 185–193]

🎬 That completes the entire **Chapter 7** lesson! Would you like to move straight into **Chapter 8 (Securitization and the credit crisis of 2007)** next?

