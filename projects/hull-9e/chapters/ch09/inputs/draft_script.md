### Scene 1: Pose the chapter's core valuation question after the 2007 crisis
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. A bank values a derivatives contract by discounting future cash flows.
2. Before 2007, banks treated interbank borrowing rates as safe benchmarks.
3. In 2007, bank credit risk spiked and broke that assumption.
4. Big question: Which benchmark rate should dealers use now?
SAY:
Imagine you work at a bank pricing a derivatives contract [SHOW 1]. To find its value today, you discount its expected future cash flows using a safe benchmark interest rate. Before 2007, dealers treated the rate at which major banks lent to each other as practically safe [SHOW 2]. Then the 2007 credit crisis hit, and suddenly even large banks looked risky [SHOW 3]. That raises Chapter 9's big question: if interbank loans are no longer seen as safe, what benchmark rate should derivatives dealers use instead [SHOW 4]?
SOURCE: [Hull Ch. 9 intro, p. 200; §9.1, pp. 200–201]

## 9.1 The risk-free rate

### Scene 2: Connect Chapter 8's crisis aftermath to choosing a discount rate
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Chapter 8: The 2007 crisis led to stricter collateral and clearing rules.
2. Section 9.1: Choosing a post-crisis benchmark discount rate.
3. Next in 9.2: How the new benchmark works in practice.
SAY:
In Chapter 8, we saw how the 2007 credit crisis reshaped derivatives markets through central clearing and stricter collateral rules [SHOW 1]. Now, in Section 9.1, we ask how that crisis changed the way dealers discount derivatives [SHOW 2]. We will see why government bond yields are avoided, why the old banking benchmark lost trust, and how a new benchmark emerged—which we will unpack in Section 9.2 [SHOW 3].
SOURCE: [Hull §8.4, p. 196; §9.1, pp. 200–202]

### Scene 3: Define the risk-free rate from no-arbitrage valuation
TEMPLATE: definition_card
DEFINES: risk-free rate
SHOW:
1. Valuation idea: Build a riskless portfolio and discount at a safe rate.
2. **Risk-free rate**: The interest rate earned without assuming any risks (unit: % per annum).
SAY:
Whenever a bank values a forward contract or swap, it uses a no-arbitrage argument: combine the derivative with other trades to form a riskless portfolio, and discount its payoff at a completely safe rate [SHOW 1]. In finance, that benchmark is called the **risk-free rate**—the rate of interest you can earn without taking any default or market risk [SHOW 2]. Because nearly every derivative price depends on this rate, picking the right real-world proxy matters enormously.
SOURCE: [Hull §5.3, p. 106; §9.1, pp. 200–201; Glossary, p. 835]

### Scene 4: Explain why dealers avoid US Treasury rates as the risk-free proxy
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Why not use US Treasury bills and bonds?
2. 1. Regulation: Financial institutions must buy Treasuries, pushing yields down.
3. 2. Capital rules: Banks hold much less capital against Treasuries.
4. 3. Taxes: US Treasuries are exempt from state-level taxes.
SAY:
You might wonder: why not just use US Treasury bills and bonds as the risk-free rate [SHOW 1]? Derivatives dealers argue that Treasury yields are artificially too low for three reasons. First, regulations force financial institutions to hold Treasuries, which boosts demand and pushes yields down [SHOW 2]. Second, banks are required to hold far less capital against Treasuries than against other very safe investments [SHOW 3]. Third, US Treasuries are not taxed at the state level, making investors accept lower yields [SHOW 4].
SOURCE: [Hull §9.1, Business Snapshot 9.1, p. 200]

### Scene 5: Introduce LIBOR and show how the 2007 crisis broke it
TEMPLATE: definition_card
DEFINES: LIBOR (London Interbank Offered Rate), TED spread
SHOW:
1. **LIBOR (London Interbank Offered Rate)**: Short-term unsecured borrowing rate for AA-rated banks, up to 1 year (unit: % per annum).
2. **TED spread**: 3-month LIBOR minus 3-month Treasury rate (unit: basis points).
3. Normal markets: less than 50 basis points.
4. October 2007 to May 2009: rarely below 100 basis points.
5. October 2008 peak: over 450 basis points.
SAY:
Before 2008, dealers used **LIBOR**—the London Interbank Offered Rate, an unsecured short-term borrowing rate for AA-rated banks—as their risk-free proxy [SHOW 1]. We can track trust in LIBOR using the **TED spread**, the gap between 3-month LIBOR and the 3-month Treasury rate [SHOW 2]. In normal markets, that spread stays below 50 basis points [SHOW 3]. Between October 2007 and May 2009, it rarely dropped below 100 basis points [SHOW 4], and in October 2008 it soared past 450 basis points, proving LIBOR carried real default risk [SHOW 5].
SOURCE: [Hull §4.1, p. 78; §9.1, pp. 200–201]

### Scene 6: Clarify how banks actually split their discounting after 2007
TEMPLATE: misconception_split
DEFINES: collateralized transaction, non-collateralized transaction, OIS (Overnight Indexed Swap)
SHOW:
1. Misconception: After 2007, banks switched all derivatives to a single new risk-free rate.
2. Reality: Banks split trades into **collateralized transactions** (cash or securities posted daily) and **non-collateralized transactions** (no collateral posted).
3. Collateralized trades: Discounted using **OIS (Overnight Indexed Swap)** rates.
4. Non-collateralized trades: Still discounted at LIBOR or higher.
SAY:
Many beginners assume that after 2007, banks abandoned LIBOR everywhere and switched to one new rate [SHOW 1]. In reality, banks split their derivatives book in two [SHOW 2]. For **collateralized transactions**—trades where parties post collateral to cover market value changes—banks switched to **OIS**, or overnight indexed swap rates [SHOW 3]. Yet for **non-collateralized transactions**, banks kept discounting at LIBOR or higher, arguing that uncollateralized trades cost at least LIBOR to fund [SHOW 4].
SOURCE: [Hull §2.5, pp. 34–35; §9.1, pp. 201–202]

## 9.2 The OIS rate

### Scene 7: Link 9.1's post-crisis shift to how OIS rates actually work
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section 9.1: Banks adopted OIS rates to discount collateralized derivatives.
2. Section 9.2: What an OIS is, why it is nearly risk-free, and how to build its curve.
SAY:
In Section 9.1, we saw that banks moved away from LIBOR toward OIS rates for collateralized derivatives [SHOW 1]. In Section 9.2, we look inside an OIS contract to see how an overnight swap works, why its rate is much closer to risk-free than 3-month LIBOR, and how dealers turn market OIS quotes into a full discount curve [SHOW 2].
SOURCE: [Hull §9.2, pp. 202–205]

### Scene 8: Define overnight interbank benchmark rates
TEMPLATE: definition_card
DEFINES: federal funds rate, effective federal funds rate, SONIA, EONIA
SHOW:
1. Situation: Banks borrow and lend excess cash overnight, unsecured.
2. **Federal funds rate**: US overnight unsecured interbank borrowing/lending rate (unit: % per annum).
3. **Effective federal funds rate**: Transaction-size-weighted average of brokered US overnight trades (unit: % per annum).
4. **SONIA**: UK overnight benchmark; **EONIA**: Eurozone overnight benchmark (unit: % per annum).
SAY:
At the end of each business day, banks with extra cash lend it overnight to banks that are short [SHOW 1]. In the United States, this unsecured overnight rate is the **federal funds rate** [SHOW 2]. Its official daily benchmark, the **effective federal funds rate**, is the weighted average of brokered overnight trades, weighted by transaction size [SHOW 3]. The UK uses a similar benchmark called **SONIA**, and the eurozone uses **EONIA** [SHOW 4].
SOURCE: [Hull §9.2, p. 202]

### Scene 9: Explain the mechanics and intuition of an OIS rate
TEMPLATE: concept_card
DEFINES: OIS rate
SHOW:
1. Rolling an overnight loan daily earns the geometric average of daily overnight rates.
2. In an OIS, one party swaps that uncertain floating average for a fixed rate.
3. **OIS rate**: The fixed interest rate exchanged in an overnight indexed swap (unit: % per annum).
4. Typical OIS lives: 1 month or 3 months (up to 5 to 10 years, settled in 3-month subperiods).
SAY:
Suppose a bank borrows overnight every single day for 3 months, rolling both principal and interest forward [SHOW 1]. Its total borrowing cost equals the geometric average of those daily overnight rates. An OIS lets the bank swap that uncertain daily average for a fixed interest rate [SHOW 2]. That fixed rate is the **OIS rate** [SHOW 3]. Most OIS contracts last 1 month or 3 months, though longer contracts of 5 to 10 years settle in 3-month subperiods [SHOW 4].
SOURCE: [Hull §9.2, pp. 202–203]

### Scene 10: Work through Example 9.1 on a 3-month US OIS settlement
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Example 9.1: 3-month US OIS, notional `$100 million`, fixed OIS rate `3%`, realized geometric average `2.8%`.
2. Formula (symbolic):
```latex
\text{Payment} = \Delta t \times (\text{OIS rate} - \text{Realized overnight average}) \times \text{Notional}
```
3. Substituted values:
```latex
\text{Payment} = 0.25 \times (0.030 - 0.028) \times \$100,000,000
```
4. Result:
```latex
\text{Payment} = \$50,000
```
SAY:
Let's walk through Example 9.1 [SHOW 1]. A 3-month US OIS has a notional principal of 100 million dollars, a fixed OIS rate of 3%, and a realized geometric average overnight rate of 2.8%. Ignoring day count conventions, we multiply the 0.25-year period by the rate difference and the notional [SHOW 2]. Substituting 0.030 minus 0.028 times 100,000,000 dollars [SHOW 3] gives a net payment of 50,000 dollars from the fixed-rate payer to the floating-rate payer [SHOW 4].
SOURCE: [Hull §9.2, Example 9.1, p. 203]

### Scene 11: Show why 3-month OIS is safer than 3-month LIBOR and track the spread
TEMPLATE: line_chart
DEFINES: 3-month LIBOR–OIS spread
SHOW:
1. Bank A borrows `$100 million` overnight for 3 months, lends at 3-month LIBOR, and swaps overnight for 3-month OIS.
2. Overnight lenders can walk away tomorrow; 3-month LIBOR carries 3-month default risk.
3. **3-month LIBOR–OIS spread**: Excess of 3-month LIBOR over 3-month OIS (unit: basis points).
4. Chart (Figure 9.1, January 2002 to May 2013, 0 to 400 basis points): Normal `10` basis points; October 2008 peak `364` basis points; December 2011 `50` basis points.
SAY:
Why is 3-month OIS lower than 3-month LIBOR? Imagine Bank A borrows 100 million dollars overnight for 3 months, lends it to Bank B for 3 months at LIBOR, and uses an OIS to lock in the OIS rate [SHOW 1]. Bank A's overnight lenders can stop lending the very next day if trouble hits, whereas Bank A is exposed to Bank B's default for all 3 months [SHOW 2]. The **3-month LIBOR–OIS spread** measures this market stress [SHOW 3]. Normally around 10 basis points, it hit 364 basis points in October 2008 and 50 basis points in December 2011 [SHOW 4].
SOURCE: [Hull §9.2, Figure 9.1, pp. 203–204]

### Scene 12: Bootstrap and extend the OIS zero curve
TEMPLATE: formula_derivation
DEFINES: OIS zero curve, basis swap
SHOW:
1. **OIS zero curve**: Zero-coupon yield curve bootstrapped from OIS rates (unit: % per annum vs. years).
2. 5-year quarterly OIS at `3.5%` acts like a par bond paying:
```latex
0.25 \times 3.5\% = 0.875\% \text{ per quarter}
```
3. Constant-spread extension: 5-year OIS `4.7%` vs. 5-year LIBOR swap `4.9%` → subtract `20` basis points beyond 5 years.
4. **Basis swap** extension: 30-year LIBOR swap `5%` minus `20` basis points → `4.8%` approximate OIS rate.
SAY:
To discount cash flows, dealers bootstrap OIS quotes into an **OIS zero curve** [SHOW 1]. Just like LIBOR swaps, a 5-year quarterly OIS at 3.5% behaves like a par bond paying 0.875% each quarter, letting us solve for zero rates [SHOW 2]. Because long OIS trades are less liquid beyond 5 years, dealers either assume a constant spread—such as 20 basis points below LIBOR swaps when 5-year OIS is 4.7% versus 4.9% [SHOW 3]—or use fed-funds-for-LIBOR **basis swaps** out to 30 years, where a 5% LIBOR swap minus 20 basis points gives an approximate 4.8% OIS rate [SHOW 4].
SOURCE: [Hull §9.2, pp. 204–205, fn. 2]

### Scene 13: Recap Sections 9.1 and 9.2
TEMPLATE: recap
DEFINES: none
SHOW:
1. Treasury yields are kept artificially low by regulation, capital rules, and taxes.
2. Post-2007, banks switched collateralized trades from LIBOR to OIS rates.
3. OIS swaps fixed rates for geometric averages of overnight rates, making them nearly risk-free.
4. OIS quotes are bootstrapped and extended into the OIS zero curve for discounting.
SAY:
To recap: dealers avoid Treasury yields because regulation, capital rules, and state taxes keep them artificially low [SHOW 1]. After 2007 exposed bank default risk in LIBOR, dealers adopted OIS rates for collateralized trades [SHOW 2]. Because overnight lenders can pull back daily, OIS rates are much closer to risk-free than 3-month LIBOR [SHOW 3]. Bootstrapping those OIS rates gives us the OIS zero curve—which we will use in Section 9.3 to value swaps and forward rate agreements [SHOW 4].
SOURCE: [Hull §9.1–9.2, pp. 200–205]

## 9.3 Valuing swaps and FRAs with OIS discounting

### Scene 14: Connect the OIS zero curve to valuing forwards, FRAs, and swaps
TEMPLATE: roadmap
DEFINES: OIS discounting
SHOW:
1. Section 9.2: Built the OIS zero curve from overnight indexed swap rates.
2. **OIS discounting**: Discounting expected derivative cash flows using the OIS zero curve instead of the LIBOR/swap zero curve.
3. Section 9.3: How OIS discounting works for forward contracts, FRAs, and swaps.
SAY:
In Section 9.2, we saw how dealers bootstrap market OIS quotes into an OIS zero curve [SHOW 1]. Now we put that curve to work through **OIS discounting**—discounting expected derivative cash flows at OIS zero rates rather than LIBOR [SHOW 2]. For a simple forward contract on an asset, we just plug the OIS zero rate in as the discount rate. For swaps and forward rate agreements, however, we have one extra step, which we will work through in Section 9.3 [SHOW 3].
SOURCE: [Hull §9.3, p. 205]

### Scene 15: Value a forward contract using the OIS zero curve
TEMPLATE: formula_derivation
DEFINES: f, F_0, K, r, T
SHOW:
1. Situation: You hold an existing forward contract to buy an asset for delivery price `K` at time `T`.
2. Variables: `f` = contract value today; `F_0` = today's forward price for maturity `T`; `r` = OIS zero rate for maturity `T`.
3. Formula (symbolic, Equation 5.4):
```latex
f = (F_0 - K)e^{-rT}
```
4. Intuition: Lock in the known payoff `(F_0 - K)` at delivery and discount at the OIS zero rate `r`.
SAY:
Suppose you already hold a forward contract to buy an asset at a locked-in delivery price `K` in `T` years [SHOW 1]. To find its value `f` today, you compare your old delivery price `K` with today's market forward price `F_0` for that same maturity, using the OIS zero rate `r` [SHOW 2]. Equation 5.4 values the contract by taking today's forward price minus your delivery price and discounting that difference back to today at the OIS zero rate [SHOW 3]. Because that payoff is known for certain today, we discount it at our best risk-free proxy [SHOW 4].
SOURCE: [Hull §5.7, p. 112; §9.3, p. 205, fn. 3]

### Scene 16: Explain why swaps require OIS-consistent forward LIBOR rates
TEMPLATE: concept_card
DEFINES: mid-market swap rate, forward LIBOR rate (F)
SHOW:
1. **Mid-market swap rate**: Average of bid and offer fixed rates; a newly issued swap at this rate has zero value (unit: % per annum).
2. **Forward LIBOR rate (`F`)**: The future LIBOR rate implied today for a future period (unit: % per annum).
3. Valuation rule: Assume forward LIBOR rates are realized, then discount cash flows at the risk-free rate.
4. Key link: Changing the discount rate from LIBOR to OIS forces `F` to change so new mid-market swaps still equal zero.
SAY:
Valuing a swap or forward rate agreement takes an extra step. A brand-new swap traded at the **mid-market swap rate**—the average of the dealer's bid and offer fixed rates—must be worth zero [SHOW 1]. To value swaps, dealers project floating payments using the **forward LIBOR rate**, `F`, and discount every cash flow at the risk-free rate [SHOW 2, SHOW 3]. If we switch the discount curve from LIBOR to OIS, the old forward rates would no longer make a new swap worth zero, so we must solve for new OIS-consistent forward LIBOR rates [SHOW 4].
SOURCE: [Hull §7.1, p. 158; §9.3, pp. 205–206]

### Scene 17: Work through Example 9.2 using LIBOR discounting
TEMPLATE: worked_example
DEFINES: R
SHOW:
1. Example 9.2: 1-year LIBOR = `5%`, 2-year LIBOR-for-fixed swap rate (annual payments) = `6%`, principal = `100`. `R` = 2-year LIBOR/swap zero rate.
2. Solve for `R` (symbolic par bond):
```latex
\frac{6}{1 + R_1} + \frac{100 + 6}{(1 + R)^2} = 100
```
3. Substituted & result for `R`:
```latex
\frac{6}{1.05} + \frac{106}{(1 + R)^2} = 100 \implies R = 6.030\%
```
4. Solve for year-2 forward LIBOR `F` (symbolic → substituted → result):
```latex
F = \frac{(1 + R)^2}{1 + R_1} - 1 = \frac{1.06030^2}{1.05} - 1 = 7.0707\%
```
5. Zero-value check:
```latex
\frac{1}{1.05} + \frac{6 - 100F}{1.06030^2} = 0 \implies F = 7.0707\%
```
SAY:
Let's see this in Example 9.2 using LIBOR discounting [SHOW 1]. With a 1-year LIBOR rate of 5% and a 2-year swap rate of 6%, a 2-year 6% coupon bond must sell at par, 100 [SHOW 2]. Discounting the first 6-dollar coupon at 1.05 and the final 106 payment gives a 2-year zero rate `R` of 6.030% [SHOW 3]. From those zero rates, the 1-year forward LIBOR rate starting in 1 year is 1.06030 squared divided by 1.05, minus 1, which equals 7.0707% [SHOW 4]. Checking the swap's net cash flows—plus 1 in year 1 and 6 minus 100 times `F` in year 2—confirms `F` equals 7.0707% [SHOW 5].
SOURCE: [Hull §9.3, Example 9.2, p. 205]

### Scene 18: Work through Example 9.3 using OIS discounting
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Example 9.3: Same 1-year LIBOR = `5%`, 2-year swap rate = `6%`. OIS zero rates: `4.5%` (1-year), `5.5%` (2-year), about `50` basis points lower.
2. Zero-value swap equation (symbolic):
```latex
\frac{6 - 5}{1 + R_{\text{OIS},1}} + \frac{6 - 100F}{(1 + R_{\text{OIS},2})^2} = 0
```
3. Substituted values:
```latex
\frac{1}{1.045} + \frac{6 - 100F}{1.055^2} = 0
```
4. Result:
```latex
F = 7.0651\%
```
SAY:
Now let's keep the exact same 5% 1-year LIBOR and 6% 2-year swap rate in Example 9.3, but switch to OIS discounting with 1-year and 2-year OIS zero rates of 4.5% and 5.5% [SHOW 1]. We again set the swap's present value to zero: the year-1 net inflow of 1 plus the year-2 net cash flow of 6 minus 100 times `F`, discounted by the OIS rates [SHOW 2]. Substituting 1.045 in the first denominator and 1.055 squared in the second [SHOW 3] gives a forward LIBOR rate `F` of 7.0651% [SHOW 4].
SOURCE: [Hull §9.3, Example 9.3, pp. 205–206]

### Scene 19: Correct the misconception that forward LIBOR stays fixed under OIS
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: Switching to OIS discounting only changes the discount factors; the forward LIBOR curve stays the same.
2. Reality: Forward LIBOR shifts (`7.0707%` to `7.0651%`, over half a basis point) so mid-market swaps still equal zero.
3. Market practice: Build separate forward LIBOR curves for 3-month, 6-month, and other tenors using swaps and basis swaps (e.g., 1-month for 6-month LIBOR).
4. Valuation: Project cash flows from the OIS-consistent forward LIBOR curve, then discount at OIS zero rates.
SAY:
A common mistake is thinking OIS discounting only changes the discount factors while leaving forward LIBOR untouched [SHOW 1]. In Examples 9.2 and 9.3, switching to OIS shifted forward LIBOR from 7.0707% to 7.0651%—more than half a basis point, which traders cannot ignore [SHOW 2]. In practice, dealers build separate OIS-consistent forward curves for 3-month, 6-month, and other payment frequencies, using basis swaps like 1-month for 6-month LIBOR to fill in details [SHOW 3]. They then project swap or FRA cash flows from those curves and discount at OIS zero rates [SHOW 4].
SOURCE: [Hull §9.3, pp. 205–206, fn. 4]

## 9.4 OIS vs. LIBOR: Which is correct?

### Scene 20: Bridge from OIS mechanics to the discounting debate
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section 9.3: Showed how to value forwards, FRAs, and swaps using OIS discounting.
2. Section 9.4: When do banks actually use OIS vs. LIBOR—and which one does finance theory say is right?
SAY:
In Section 9.3, we learned how to recalculate forward LIBOR rates and value swaps and FRAs under OIS discounting [SHOW 1]. That raises a practical question for Section 9.4: if dealers use OIS for collateralized trades but still use LIBOR for non-collateralized trades, which discount curve is actually correct [SHOW 2]?
SOURCE: [Hull §9.4, pp. 206–207]

### Scene 21: Compare dealer practice for collateralized and non-collateralized trades
TEMPLATE: comparison_table
DEFINES: LCH.Clearnet
SHOW:
1. **LCH.Clearnet**: Major central counterparty clearing over `$350 trillion` in interest rate swaps in `2013` with initial and variation margin.
2. | Transaction type | Discount rate used by dealers | Dealer rationale |
|---|---|---|
| Collateralized (e.g., CSAs, LCH.Clearnet) | OIS rates | Funded by collateral earning overnight federal funds rate |
| Non-collateralized | LIBOR (or higher) | Funded by bank's unsecured borrowing (higher funding cost) |
SAY:
To see how dealers split their books, look at central counterparties like **LCH.Clearnet**, which cleared over 350 trillion dollars of interest rate swaps in 2013 using initial and variation margin [SHOW 1]. For collateralized trades like those, dealers use OIS discounting because the position is funded by cash collateral, which usually earns the overnight federal funds rate linked to OIS [SHOW 2]. For non-collateralized trades, however, most dealers still discount at LIBOR or higher, arguing that uncollateralized positions cost more to fund [SHOW 2].
SOURCE: [Hull §9.4, pp. 206–207, fn. 5]

### Scene 22: Correct the funding-cost misconception using finance theory
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: Non-collateralized derivatives should be discounted at LIBOR because their funding cost is higher.
2. Reality: Finance theory says an investment's value depends on its risk and expected cash flows, not how it is funded.
3. Conclusion: Always discount riskless portfolios at the best risk-free proxy—the OIS zero curve—whether collateralized or not.
SAY:
This funding-cost argument sounds intuitive, but it leads to a major misconception [SHOW 1]. A long-established principle in finance says that the value of an investment should not depend on how it is funded—only its risk and expected cash flows matter [SHOW 2]. When we value a derivative by setting up a riskless portfolio, finance theory requires discounting at the best available proxy for the risk-free rate. Since the OIS zero curve is as close to risk-free as we can get, it should be used whether a trade is collateralized or not [SHOW 3].
SOURCE: [Hull §9.4, p. 207]

### Scene 23: Recap Sections 9.3 and 9.4
TEMPLATE: recap
DEFINES: none
SHOW:
1. Under OIS discounting, forward LIBOR rates are recalculated so new mid-market swaps still equal zero.
2. Swaps and FRAs project cash flows from OIS-consistent forward LIBOR curves and discount at OIS zero rates.
3. Dealers use OIS for collateralized trades and LIBOR for non-collateralized trades, citing funding costs.
4. Finance theory favors OIS discounting for all trades; credit risk is handled separately next in Section 9.5.
SAY:
To recap: switching to OIS discounting requires recalculating forward LIBOR rates so that new mid-market swaps still have zero value [SHOW 1]. Dealers then project swap and FRA cash flows from those OIS-consistent forward curves and discount at OIS zero rates [SHOW 2]. While banks often restrict OIS discounting to collateralized trades and use LIBOR for non-collateralized ones [SHOW 3], finance theory says OIS should be used for both—and any credit risk should be handled separately, which we turn to in Section 9.5 [SHOW 4].
SOURCE: [Hull §9.3–9.4, pp. 205–207]

## 9.5 Credit risk: CVA and DVA

### Scene 24: Connect OIS discounting to credit risk adjustments
TEMPLATE: roadmap
DEFINES: no-default value (f_nd)
SHOW:
1. Section 9.4: Finance theory supports discounting at the OIS zero curve for all trades.
2. **No-default value (`f_{\text{nd}}`)**: Value of a derivatives portfolio assuming neither side will ever default (unit: currency units).
3. Section 9.5: How banks adjust `f_{\text{nd}}` separately for credit risk and collateral interest.
SAY:
In Section 9.4, we concluded that finance theory favors discounting at the nearly risk-free OIS zero curve whether a trade is collateralized or not [SHOW 1]. That calculation gives us what Hull calls the **no-default value**, `f_{\text{nd}}`—what a derivatives portfolio would be worth if neither side could ever default [SHOW 2]. In Section 9.5, we see how banks adjust that no-default value in a separate step when deals are cleared bilaterally and default is possible [SHOW 3].
SOURCE: [Hull §9.5, pp. 207–208]

### Scene 25: Correct the misconception that discount rates price in credit risk
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: Banks account for a counterparty's default risk by raising the discount rate.
2. Reality: The discount rate (OIS or LIBOR) only computes the no-default value `f_{\text{nd}}`.
3. Separate step: Credit risk is added or subtracted afterward at the counterparty portfolio level.
SAY:
It is easy to assume that if a counterparty looks risky, a bank simply raises the discount rate to lower the derivative's price [SHOW 1]. Hull emphasizes that the discount rate is not used to allow for credit risk [SHOW 2]. Standard valuation formulas—whether discounted at OIS or LIBOR—assume neither side defaults. Instead, banks calculate the no-default value first and then account for credit risk in a separate calculation across the entire portfolio with that counterparty [SHOW 3].
SOURCE: [Hull §9.5, p. 207]

### Scene 26: Define CVA and show how counterparty default reduces value
TEMPLATE: formula_derivation
DEFINES: CVA (Credit Value Adjustment), T, N, q_i, v_i
SHOW:
1. Situation: A counterparty defaults while owing the bank money on bilaterally cleared derivatives.
2. **CVA (Credit Value Adjustment)**: Present value of the expected cost to the bank of a counterparty default (unit: currency units).
3. Divide longest trade life `T` (years) into `N` intervals; `q_i` = default probability in interval `i`; `v_i` = present value of expected loss at interval midpoint.
4. CVA formula:
```latex
\text{CVA} = \sum_{i=1}^{N} q_i v_i
```
5. Adjusted portfolio value:
```latex
f_{\text{nd}} - \text{CVA}
```
SAY:
Suppose a bank's counterparty goes bankrupt when the derivatives portfolio is profitable for the bank [SHOW 1]. To capture this risk, the bank calculates a **credit value adjustment**, or **CVA**—the present value of the expected cost of a counterparty default [SHOW 2]. Dividing the longest trade's life `T` into `N` intervals, the bank estimates the default probability `q_i` and expected loss present value `v_i` for each interval [SHOW 3]. Summing those products gives CVA [SHOW 4], which is subtracted from the no-default value [SHOW 5].
SOURCE: [Hull §9.5, pp. 207–208]

### Scene 27: Define DVA and show how the bank's own default increases value
TEMPLATE: formula_derivation
DEFINES: DVA (Debit or Debt Value Adjustment), q_i^*, v_i^*
SHOW:
1. Situation: The bank itself defaults when the derivatives portfolio is a liability to the bank.
2. **DVA (Debit or Debt Value Adjustment)**: Present value of the expected gain to the bank from its own default (unit: currency units).
3. `q_i^*` = probability of bank default in interval `i`; `v_i^*` = present value of bank's gain (counterparty's loss) at midpoint.
4. DVA formula:
```latex
\text{DVA} = \sum_{i=1}^{N} q_i^* v_i^*
```
5. Value adjusted for both CVA and DVA:
```latex
f_{\text{nd}} - \text{CVA} + \text{DVA}
```
SAY:
There is also a flip side: the bank itself might default while owing money to its counterparty [SHOW 1]. That creates a loss for the counterparty, which is an equal and opposite expected gain for the bank, known as the **debit value adjustment**—or **debt value adjustment**, **DVA** [SHOW 2]. Using the bank's own default probabilities `q_i^*` and expected gains `v_i^*` across each interval [SHOW 3], DVA sums their products just like CVA [SHOW 4]. Adding DVA alongside subtracting CVA gives the credit-adjusted portfolio value [SHOW 5].
SOURCE: [Hull §9.5, p. 208]

### Scene 28: Illustrate CVA and DVA with a hypothetical portfolio
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. HYPOTHETICAL: Swap portfolio with no-default value `f_{\text{nd}} = \$10\text{ million}`, `CVA = \$0.4\text{ million}`, `DVA = \$0.1\text{ million}`.
2. Symbolic formula:
```latex
\text{Value} = f_{\text{nd}} - \text{CVA} + \text{DVA}
```
3. Substituted values:
```latex
\text{Value} = \$10\text{ million} - \$0.4\text{ million} + \$0.1\text{ million}
```
4. Result:
```latex
\text{Value} = \$9.7\text{ million}
```
SAY:
Let's put numbers on a hypothetical swap portfolio with a corporate client [SHOW 1]. Suppose the no-default value is 10 million dollars, the expected loss from client default is 0.4 million dollars, and the expected gain from the bank's own default is 0.1 million dollars. Starting from the no-default value, we subtract CVA and add DVA [SHOW 2]. Substituting 10 million minus 0.4 million plus 0.1 million [SHOW 3] gives a credit-adjusted value of 9.7 million dollars [SHOW 4].
SOURCE: HYPOTHETICAL

### Scene 29: Account for collateral agreements and CRA
TEMPLATE: definition_card
DEFINES: CRA (Collateral Rate Adjustment)
SHOW:
1. Collateral reduces credit exposure, but defaulting parties typically stop posting collateral days before termination.
2. **CRA (Collateral Rate Adjustment)**: Present value of expected excess net interest paid on cash collateral over risk-free interest (unit: currency units).
3. Full collateralized portfolio value:
```latex
f_{\text{nd}} - \text{CVA} + \text{DVA} - \text{CRA}
```
4. If cash collateral earns the effective federal funds rate and OIS is the risk-free rate, `CRA = 0`.
SAY:
What if the two sides post collateral? Collateral shrinks credit exposure, though not to zero, because a defaulting party usually stops posting collateral several days before termination [SHOW 1]. Cash collateral also earns interest. If that rate differs from the risk-free rate, the bank subtracts a **collateral rate adjustment**, or **CRA**—the present value of expected excess interest paid on cash collateral [SHOW 2, SHOW 3]. When overnight cash balances earn the effective federal funds rate and OIS is the risk-free rate, CRA is zero [SHOW 4].
SOURCE: [Hull §9.5, pp. 208–209]

## 9.6 Funding costs

### Scene 30: Bridge from credit adjustments to the funding cost debate
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section 9.5: Separated credit risk and collateral interest into CVA, DVA, and CRA.
2. Section 9.6: Should a bank's own borrowing cost also change how it values non-collateralized derivatives?
SAY:
In Section 9.5, we separated credit risk and collateral interest from the discount rate using CVA, DVA, and CRA [SHOW 1]. Now, in Section 9.6, we tackle the most controversial question in post-crisis derivatives pricing: if a bank pays more than the risk-free rate to borrow money, should its own funding costs change the value of non-collateralized derivatives [SHOW 2]?
SOURCE: [Hull §9.6, pp. 209–210]

### Scene 31: Show why average funding cost is the wrong hurdle rate
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Risk-free rate = `5%`; bank's average funding cost = `7%`; a risk-free project returns `6%`.
2. Present value check: Discount risk-free `6%` cash flows at `5%` → positive present value (accept project).
3. Double bank size with risk-free projects:
```latex
\text{New average funding cost} = \frac{7\% + 5\%}{2} = 6\%
```
4. Incremental funding cost for the new risk-free projects is `5%`, not `7%`.
SAY:
Suppose the risk-free rate is 5%, a bank's average funding cost is 7%, and a risk-free project offers 6% [SHOW 1]. Should the bank take it? Yes: discounting risk-free cash flows at 5% gives a positive present value [SHOW 2]. Taking on safe projects lowers the bank's borrowing cost. If the bank doubles in size using only risk-free projects, its average funding cost drops to 6%—the average of 7% and 5% [SHOW 3]. That proves the incremental funding cost of the risk-free project was 5%, not 7% [SHOW 4].
SOURCE: [Hull §9.6, p. 209]

### Scene 32: Define FVA and explain hedging with repos
TEMPLATE: definition_card
DEFINES: FVA (Funding Value Adjustment), repo (repurchase agreement)
SHOW:
1. **FVA (Funding Value Adjustment)**: Adjustment to non-collateralized derivative values to reflect using the bank's average funding cost as the discount rate (unit: currency units).
2. Example: Average funding cost `3.8%` vs. risk-free rate `3%` → FVA increases discount rate by `80` basis points.
3. **Repo (repurchase agreement)**: Selling securities and agreeing to buy them back later at a slightly higher price; underlying asset hedges can be funded near the risk-free rate.
SAY:
Despite that corporate-finance rule, some banks apply a **funding value adjustment**, or **FVA**, to non-collateralized derivatives [SHOW 1]. For example, if a bank's average funding cost is 3.8% while its risk-free rate is 3%, FVA captures the effect of raising the discount rate by 80 basis points [SHOW 2]. Notice that only the discount rate changes, not the underlying asset's risk-neutral growth rate, because underlying asset hedges can be financed through a **repo**—a repurchase agreement—very close to the risk-free rate [SHOW 3].
SOURCE: [Hull §9.6, p. 209, fn. 7]

### Scene 33: Critique FVA using theory, arbitrage, and accounting exit prices
TEMPLATE: misconception_split
DEFINES: marking-to-market, exit price
SHOW:
1. Misconception: Banks should adjust non-collateralized derivative values using FVA to match their average funding cost.
2. Theory: Value depends on risk, not funding; FVA is often confused with DVA.
3. Arbitrage: Buy options from high-funding-cost dealers (who price funding-generating trades competitively) and sell to low-funding-cost dealers.
4. **Marking-to-market** uses **exit price**: Current market price for an offsetting trade, which clears supply and demand regardless of one bank's funding cost.
SAY:
Many practitioners think FVA is sound, but Hull outlines three objections [SHOW 1]. First, finance theory says risk—not funding—drives value, and FVA debates often confuse FVA with DVA [SHOW 2]. Second, FVA creates arbitrage: end-users can buy options from high-funding-cost dealers, who price funding-generating sales cheaply, and sell them to low-funding-cost dealers [SHOW 3]. Third, daily **marking-to-market** for accounting requires an **exit price**—the market-clearing price for an offsetting trade—which cannot depend on one bank's funding cost [SHOW 4].
SOURCE: [Hull §9.6, p. 210]

### Scene 34: Recap Sections 9.5 and 9.6 and wrap up Chapter 9
TEMPLATE: recap
DEFINES: none
SHOW:
1. Standard formulas give the no-default value `f_{\text{nd}}` using the risk-free (OIS) discount curve.
2. Bilateral credit risk is adjusted via `f_{\text{nd}} - \text{CVA} + \text{DVA} - \text{CRA}`.
3. Using average funding costs distorts risk decisions; FVA is controversial and can invite arbitrage.
4. Chapter 10 next: Moving from interest-rate and discounting foundations to the mechanics of options markets.
SAY:
To recap Chapter 9: discounting at the OIS zero curve gives a derivative's no-default value [SHOW 1]. Banks then adjust bilaterally cleared portfolios by subtracting CVA for counterparty default, adding DVA for their own default, and subtracting CRA if cash collateral earns a non-risk-free rate [SHOW 2]. Finally, while some banks apply FVA for funding costs, finance theory warns that it distorts risk and creates arbitrage [SHOW 3]. With Part 1's interest-rate foundations complete, Chapter 10 moves into the mechanics of options markets [SHOW 4].
SOURCE: [Hull §9.5–9.6, pp. 207–210; Ch. 9 Summary, pp. 210–211]

### Scene 35: Recap Chapter 9's key takeaways in teaching order
TEMPLATE: recap
DEFINES: none
SHOW:
1. Treasury yields are artificially low (regulation, capital, taxes); post-2007, banks switched collateralized trades from LIBOR to OIS.
2. OIS swaps a fixed rate for the geometric average of overnight rates, bootstrapping into the nearly risk-free OIS zero curve.
3. Forwards discount at the OIS zero rate:
```latex
f = (F_0 - K)e^{-rT}
```
4. Swaps and FRAs require recalculating forward LIBOR `F` so new mid-market swaps equal zero under OIS discounting.
5. Finance theory favors OIS discounting for all trades, regardless of collateralization.
6. Credit risk and collateral interest adjust the no-default value separately:
```latex
f_{\text{nd}} - \text{CVA} + \text{DVA} - \text{CRA}, \quad \text{CVA} = \sum_{i=1}^{N} q_i v_i, \quad \text{DVA} = \sum_{i=1}^{N} q_i^* v_i^*
```
7. Using FVA for average funding costs distorts risk decisions and creates arbitrage.
SAY:
Let's recap Chapter 9's seven core takeaways [SHOW 1]. Post-2007, dealers switched collateralized trades from LIBOR to OIS rates, which swap fixed rates for geometric averages of overnight rates to form a nearly risk-free OIS zero curve [SHOW 2]. We discount forwards at that OIS rate [SHOW 3], and recalculate forward LIBOR rates so new swaps still equal zero [SHOW 4]. Finance theory says OIS should be used whether a trade is collateralized or not [SHOW 5]. Credit risk and collateral interest are handled separately via CVA, DVA, and CRA [SHOW 6], while funding value adjustments remain controversial and invite arbitrage [SHOW 7].
SOURCE: [Hull §9.1–9.6, pp. 200–210; Summary, pp. 210–211]

### Scene 36: Retrieval check on OIS discounting and forward LIBOR
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Question: When a bank switches from LIBOR discounting to OIS discounting, why must it recalculate forward LIBOR rates?
2. Answer: A newly issued mid-market swap must have zero value. Changing the discount curve shifts present values, so forward LIBOR must be solved again (e.g., from `7.0707%` to `7.0651%` in Examples 9.2–9.3).
SAY:
Here is your first retrieval check [SHOW 1]. When a bank switches from LIBOR discounting to OIS discounting, why must it recalculate forward LIBOR rates instead of reusing the old ones? Take a moment to think. [PAUSE 3s] Because a newly issued mid-market swap must be worth zero [SHOW 2]. Changing the discount factors changes the present value of the swap's cash flows, so forward LIBOR has to shift—just as it moved from 7.0707% to 7.0651% in Examples 9.2 and 9.3—to keep new swaps at zero value.
SOURCE: [Hull §9.3, Examples 9.2–9.3, pp. 205–206]

### Scene 37: Retrieval check on credit and collateral adjustments
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Question: Starting from `f_{\text{nd}}`, how do CVA, DVA, and CRA adjust a bilaterally cleared collateralized portfolio, and when is `CRA = 0`?
2. Answer:
```latex
f_{\text{nd}} - \text{CVA} + \text{DVA} - \text{CRA}
```
`CRA = 0` when cash collateral earns the risk-free rate (such as the effective federal funds rate under OIS discounting).
SAY:
Now for a second retrieval check [SHOW 1]. Starting from the no-default value `f_{\text{nd}}`, how do CVA, DVA, and CRA adjust a bilaterally cleared collateralized portfolio, and when is CRA equal to zero? [PAUSE 3s] We subtract CVA for expected counterparty default losses, add DVA for expected gains from the bank's own default, and subtract CRA [SHOW 2]. CRA equals zero whenever cash collateral earns the risk-free rate—for example, when overnight cash earns the effective federal funds rate and OIS is used as the risk-free rate.
SOURCE: [Hull §9.5, pp. 207–209]

### Scene 38: Bridge from Chapter 9 to Chapter 10 (Mechanics of options markets)
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Completed Part 1 (Chapters 1–9): Forwards, futures, swaps, interest rates, and post-crisis OIS discounting.
2. Next — Chapter 10 (Mechanics of options markets): Moving from obligations (forwards/swaps) to rights (calls and puts).
3. Chapter 10 topics: Option positions, up-front cost, exchange vs. OTC markets, margin, and the Options Clearing Corporation (OCC).
SAY:
With Chapter 9 complete, we finish Part 1's foundations on forwards, futures, swaps, and post-crisis OIS discounting [SHOW 1]. In Chapter 10, Mechanics of Options Markets, we turn to a fundamentally different instrument: options [SHOW 2]. Unlike forwards or futures, where both sides commit to an obligation at zero up-front cost, an option gives its holder a right without an obligation and requires an up-front payment [SHOW 3]. Chapter 10 introduces call and put positions, exchange and over-the-counter option markets, margin rules, and the Options Clearing Corporation—setting up everything we will price using risk-free discounting later on.
SOURCE: [Hull Ch. 9 Summary, pp. 210–211; Ch. 10 intro, §10.1–10.2, §10.8, §10.12, pp. 213–217, 226–229]

