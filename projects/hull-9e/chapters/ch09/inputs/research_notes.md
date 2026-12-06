## Chapter overview

- **The learner's big question:** After the 2007 credit crisis showed that banks are not risk-free, what interest rate should derivatives dealers use as the "risk-free" discount rate, and how should they adjust derivative prices for counterparty credit risk, collateral, and a bank's own funding costs? [Hull Ch. 9 intro, p. 200; §9.1, pp. 200–202]

- **Prerequisites from earlier chapters:**
  - **Chapter 2 (OTC markets and collateralization):** How over-the-counter (OTC) derivatives are cleared bilaterally under Credit Support Annexes (CSAs) with daily valuation and collateral, or cleared through central counterparties (CCPs) [Hull §2.5, pp. 32–35; §9.1, p. 202].
  - **Chapter 4 (Interest rates and FRAs):** The role of the risk-free rate in no-arbitrage valuation, the definition of LIBOR (London Interbank Offered Rate) and the effective federal funds rate, and how Forward Rate Agreements (FRAs) are valued by assuming forward rates are realized and discounting at the risk-free rate [Hull §4.1, pp. 78–79; §4.7, pp. 88–90; §9.1, pp. 200–201].
  - **Chapter 5 (Valuing forward contracts):** How a forward contract is valued by discounting the difference between the current forward price and the delivery price at the risk-free rate [Hull §5.7, p. 112; §9.1, p. 200; §9.3, p. 205].
  - **Chapter 7 (Swaps):** How plain vanilla LIBOR-for-fixed interest rate swaps work, why swap rates act as "continually refreshed" LIBOR rates, how to bootstrap a zero curve from par yield bonds, and how to value swaps as portfolios of FRAs [Hull §7.5–7.7, pp. 163–168; §9.1–9.2, pp. 200–204].
  - **Chapter 8 (Securitization and the credit crisis of 2007):** How the 2007 credit crisis led to mandatory central clearing of standardized OTC derivatives through CCPs and legislated collateral arrangements for bilateral trades [Hull §8.4, p. 196; §9 Summary, p. 210].

- **Key ideas in teaching order:**
  - **Why Treasury rates and LIBOR are flawed proxies for the risk-free rate (§9.1):** Derivatives valuation requires discounting at a risk-free rate, but dealers avoid Treasury rates because regulatory demand, lower bank capital requirements, and favorable US state tax treatment keep Treasury yields artificially low [Hull §9.1, pp. 200–201]. Before 2008, dealers used LIBOR (the short-term unsecured borrowing rate for AA-rated banks) as a risk-free proxy, but the 2007 crisis exposed bank default risk, prompting a switch to overnight indexed swap (OIS) rates for collateralized trades [Hull §9.1, pp. 201–202].
  - **What an OIS is and why the OIS rate is nearly risk-free (§9.2):** An overnight indexed swap (OIS) exchanges a fixed rate (the OIS rate) for the geometric average of daily overnight interbank rates (such as the effective federal funds rate in the US, SONIA in the UK, or EONIA in the eurozone) over a period [Hull §9.2, pp. 202–203]. Because overnight lenders can stop lending immediately if a bank's credit quality deteriorates, the OIS rate is a "continually refreshed" overnight rate that is much closer to risk-free than 3-month LIBOR, with the 3-month LIBOR–OIS spread serving as a measure of market stress (spiking to 364 basis points in October 2008) [Hull §9.2, pp. 203–204].
  - **Bootstrapping the OIS zero curve (§9.2):** Like LIBOR-for-fixed swaps, OIS rates with periodic settlements define par yield bonds that can be bootstrapped into an OIS zero curve [Hull §9.2, p. 204]. For longer maturities where OIS swaps are less liquid, dealers either assume a constant spread below the LIBOR/swap curve or use long-dated fed-funds-for-LIBOR basis swaps [Hull §9.2, pp. 204–205].
  - **Valuing swaps and FRAs consistently with OIS discounting (§9.3):** Switching to OIS discounting changes forward LIBOR rates because forward LIBOR must be solved so that newly issued mid-market LIBOR-for-fixed swaps still have zero value when discounted at OIS rates [Hull §9.3, pp. 205–206]. Swaps and FRAs are then valued by projecting cash flows using these OIS-consistent forward LIBOR curves and discounting at the OIS zero curve [Hull §9.3, p. 206].
  - **OIS vs. LIBOR discounting: market practice vs. finance theory (§9.4):** Dealers typically use OIS discounting for collateralized derivatives (funded by collateral earning overnight rates) and LIBOR or higher rates for non-collateralized derivatives [Hull §9.4, pp. 206–207]. However, finance theory states that an investment's value depends on its risk and cash flows rather than how it is funded, implying the nearly risk-free OIS curve should be used regardless of collateralization [Hull §9.4, p. 207].
  - **Adjusting for credit risk and collateral: CVA, DVA, and CRA (§9.5):** Discounting at the risk-free rate yields a derivative's "no-default value" (\\(f_{\text{nd}}\\)), which is then adjusted separately for Credit Value Adjustment (CVA, the present value of expected loss from counterparty default, which reduces value) and Debit/Debt Value Adjustment (DVA, the present value of expected gain from the bank's own default, which increases value) [Hull §9.5, pp. 207–208]. If cash collateral earns a rate different from the risk-free rate, a Collateral Rate Adjustment (CRA) is also subtracted [Hull §9.5, pp. 208–209].
  - **Funding costs and the Funding Value Adjustment (FVA) debate (§9.6):** Some banks apply a Funding Value Adjustment (FVA) to non-collateralized derivatives so that the discount rate reflects the bank's average funding cost rather than the risk-free rate [Hull §9.6, pp. 209–210]. Hull explains that funding costs should not affect project or derivative valuation—and warns that FVA can create arbitrage opportunities between high- and low-funding-cost dealers [Hull §9.6, pp. 209–210].

- **What later chapters build on this chapter:**
  - **Chapter 24 (Credit risk):** Builds on Section 9.1's discussion of why Treasury rates are too low to serve as risk-free benchmarks for credit spreads, and develops the full Monte Carlo and analytical framework for calculating CVA, DVA, netting, cure periods, and collateral effects introduced in Section 9.5 [Hull §24.4, p. 550; §24.7, pp. 555–561].
  - **Chapter 29 (Interest rate derivatives: The standard market models):** Extends Black's model for interest rate caps/floors and European swaptions to OIS discounting, using Section 9.3's approach to compute OIS-consistent forward LIBOR and forward swap rates and discounting with the OIS zero curve [Hull §29.2–29.4, pp. 683, 687–688].
  - **Chapter 31 (Interest rate derivatives: Models of the short rate):** Notes that the shift toward OIS discounting (Chapter 9) requires applying short-rate models to the OIS rate alongside a separate model for the LIBOR–OIS spread [Hull Ch. 31 intro, p. 706].
  - **Chapter 32 (HJM, LMM, and multiple zero curves):** Dedicates Section 32.3 to multiple-curve modeling under OIS discounting, distinguishing forward LIBOR under OIS discounting from forward LIBOR under LIBOR discounting, building separate LIBOR curves by tenor, and jointly modeling the OIS curve and LIBOR–OIS spread [Hull §32.3, pp. 753–755].
  - **Chapter 33 (Swaps Revisited):** Applies Section 9.3's OIS-discounting forward-rate framework to value nonstandard swaps such as basis swaps and cancelable compounding swaps [Hull Ch. 33 intro, p. 760; §33.1, p. 761; §33.6, p. 771].

READY.

## 9.1 The risk-free rate

### 1. Likely beginner question or confusion
If US Treasury bills and Treasury bonds are backed by the US government, why don't derivatives dealers simply use Treasury interest rates as the "risk-free" rate—and why did they stop trusting LIBOR after 2007? [Hull §9.1, pp. 200–202]

### 2. Plain-language explanation
When a bank values a derivative—such as a forward contract, a forward rate agreement (FRA), or a swap—it uses a no-arbitrage argument: build a riskless portfolio and discount its future cash flows at the **risk-free rate** [Hull §9.1, pp. 200–201]. Because almost every derivative's valuation depends on risk-free discounting, choosing the right real-world proxy for that rate matters [Hull §9.1, p. 201].

Beginners naturally expect government Treasury rates to be the risk-free benchmark, but derivatives dealers consider Treasury bill and bond yields artificially low for three reasons: regulatory rules force financial institutions to buy Treasuries (pushing prices up and yields down), banks hold much less capital against Treasuries than against other very low-risk investments, and US Treasuries are exempt from state taxes [Hull §9.1, Business Snapshot 9.1, p. 200].

Before the 2007 credit crisis, dealers used **LIBOR** (the London Interbank Offered Rate, an unsecured short-term borrowing rate for AA-rated banks) as their risk-free proxy [Hull §4.1, p. 78; §9.1, pp. 200–201]. However, LIBOR is not totally risk-free because a AA-rated bank can still default on a short-term loan [Hull §4.1, p. 79; §9.1, p. 200]. After the 2007 crisis, most banks switched their discount rate for **collateralized** transactions from LIBOR to **overnight indexed swap (OIS)** rates, while continuing to use LIBOR (or an even higher rate) for **non-collateralized** transactions [Hull §9.1, pp. 200–202]. Banks justify this split by arguing that a derivative's discount rate should reflect their average funding cost: collateralized trades are funded by the posted collateral (whose cost is close to OIS), whereas non-collateralized trades are thought to cost at least LIBOR to fund [Hull §9.1, pp. 201–202].

### 3. Concrete intuitive example
Imagine a bank has two identical interest rate swaps on its desk [Hull §9.1, pp. 201–202]:
- **Swap 1 (collateralized):** The bank and its counterparty post cash collateral daily to cover market value changes, so the position is funded by that collateral at an overnight rate tracked by OIS [Hull §2.5, p. 35; §9.1, pp. 201–202].
- **Swap 2 (non-collateralized):** No collateral is posted, so the bank funds the trade using its general unsecured borrowing, which it estimates costs at least LIBOR [Hull §9.1, pp. 201–202].

After the 2007 crisis, the bank discounts Swap 1's cash flows using OIS rates, but discounts Swap 2's cash flows using LIBOR or a higher rate—even though the underlying contract cash flows are identical [Hull §9.1, pp. 201–202]. (Label: `HYPOTHETICAL` illustration of the bank practice described in [Hull §9.1, pp. 201–202].)

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations, worked examples, or tables appear in Section 9.1 (`NOT IN SOURCE`) [Hull §9.1, pp. 200–202].

### 5. Terms, acronyms, symbols and units defined
- **Risk-free rate** — The rate of interest that can be earned without assuming any risks; used to discount riskless portfolios in no-arbitrage valuation — unit: % per annum (or decimal) [Hull §5.3, p. 106; §9.1, p. 200; Glossary, p. 835].
- **LIBOR (London Interbank Offered Rate)** — The short-term unsecured borrowing rate between banks, estimated daily for AA-rated financial institutions across multiple currencies and maturities up to one year — unit: % per annum [Hull §4.1, p. 78; §7.1, p. 153; Glossary, p. 830].
- **OIS (Overnight Indexed Swap)** — A swap in which a fixed interest rate for a period is exchanged for the geometric average of daily overnight rates during that period; used post-crisis as the risk-free discount proxy for collateralized derivatives — unit: % per annum (for the OIS rate) [Hull §9.1, pp. 200–202; §9.2, p. 202; Glossary, p. 833].
- **Collateralized transaction** — A derivatives transaction governed by a collateral arrangement (such as daily mark-to-market margining) where cash or securities are posted to cover exposure — unit: none [Hull §2.5, pp. 34–35; §9.1, pp. 201–202].

### 6. Common misconception and correction
- **Misconception:** After the 2007 credit crisis, banks abandoned LIBOR everywhere and switched all derivatives to a single, truer risk-free rate [Hull §9.1, pp. 201–202].
- **Correction:** Banks switched to OIS rates for **collateralized** transactions, but for **non-collateralized** transactions they continued to use LIBOR or an even higher discount rate because they tied the discount rate to their average funding costs rather than a pure risk-free rate [Hull §9.1, pp. 201–202].

### 7. Connections
- **Backward:** Relies on Section 2.5 (collateralization and margining in OTC markets) [Hull §2.5, pp. 34–35; §9.1, p. 202], Section 4.1 (LIBOR and the risk-free rate) [Hull §4.1, pp. 78–79], Section 4.7 (valuing FRAs by discounting at the risk-free rate) [Hull §4.7, p. 90; §9.1, p. 200], Section 5.7 (valuing forward contracts at the risk-free rate) [Hull §5.7, p. 112; §9.1, p. 200], and Chapter 7 (valuing swaps using LIBOR as the risk-free rate) [Hull Ch. 7 intro, p. 152; §9.1, p. 200].
- **Forward:** Leads directly into Section 9.4 (comparing OIS vs. LIBOR discounting) [Hull §9.4, pp. 206–207], Section 9.6 (funding costs and FVA) [Hull §9.6, pp. 209–210], and Section 24.4 (explaining why Treasury rates are too low to serve as risk-free benchmarks for credit spreads) [Hull §24.4, p. 550].

### 8. Retrieval check
1. **Question:** Give the three reasons derivatives dealers argue that US Treasury bill and bond yields are artificially low [Hull §9.1, Business Snapshot 9.1, p. 200].
   **Answer:** (1) Financial institutions must buy Treasuries to satisfy regulatory requirements, increasing demand and lowering yields; (2) banks are required to hold much less capital against Treasuries than against other very low-risk investments; and (3) US Treasuries receive favorable tax treatment because they are not taxed at the state level [Hull §9.1, Business Snapshot 9.1, p. 200].
2. **Question:** Why did banks use OIS for collateralized trades but keep LIBOR (or higher rates) for non-collateralized trades after the 2007 crisis [Hull §9.1, pp. 201–202]?
   **Answer:** Because they believed the discount rate should reflect their average funding costs: collateralized derivatives are funded by collateral (estimated by OIS), whereas non-collateralized derivatives have average funding costs considered to be at least as high as LIBOR [Hull §9.1, pp. 201–202].

### 9. Sources and verification notes
- Pages used: Printed pp. 200–202 (plus cross-references to pp. 34–35, 78–79, 90, 106, 112, 152–153, 550, 830, 833, 835).
- Printed numbers copied: `2007` (credit crisis start year, p. 200); no other numerical examples or tables appear in Section 9.1 (`NOT IN SOURCE`).

---

## 9.2 The OIS rate

### 1. Likely beginner question or confusion
How can a swap based on *overnight* loans tell us a "risk-free" interest rate for 3 months or 5 years—and why is it safer than lending at 3-month LIBOR [Hull §9.2, pp. 202–204]?

### 2. Plain-language explanation
In the US, banks borrow and lend unsecured funds overnight at the **federal funds rate**, and the transaction-size-weighted average of brokered trades is called the **effective federal funds rate** (the UK uses **SONIA** and the eurozone uses **EONIA**), which central banks monitor and may influence through their own transactions [Hull §9.2, p. 202].

An **overnight indexed swap (OIS)** lets a bank swap a series of uncertain daily overnight rates for a known **OIS rate** (the fixed rate in the swap) [Hull §9.2, pp. 202–203]. Specifically, if a bank borrows or lends overnight every day for a period—rolling both principal and interest forward each day—its total interest over the period equals the **geometric average** of the daily overnight rates [Hull §9.2, pp. 202–203]. In an OIS, one party pays the fixed OIS rate and the other pays that geometric average [Hull §9.2, p. 203]. Just as a LIBOR-for-fixed swap rate is a "continually refreshed" 3-month or 6-month LIBOR rate, an OIS rate is a "continually refreshed" overnight rate [Hull §7.5, p. 163; §9.2, p. 203].

Why is the 3-month OIS rate lower and safer than 3-month LIBOR? If Bank A lends to Bank B for 3 months at LIBOR, Bank A is exposed to Bank B's default risk for the full 3 months [Hull §9.2, p. 203]. By contrast, overnight lenders to Bank A can simply stop lending the very next day if Bank A's credit quality deteriorates [Hull §9.2, pp. 203–204]. That makes the OIS rate very close to risk-free, leaving only two tiny sources of risk: a sudden default on an overnight interbank loan before the borrower is excluded, or a default on the OIS swap itself (which is very small, especially if collateralized) [Hull §9.2, p. 204]. The gap between 3-month LIBOR and 3-month OIS—the **3-month LIBOR–OIS spread**—measures stress in financial markets [Hull §9.2, pp. 203–204].

To build an **OIS zero curve** for discounting, dealers bootstrap OIS rates just like they bootstrap LIBOR/swap rates: short-term OIS rates (such as 1-month and 3-month) give short zero rates directly, while longer OIS contracts with periodic settlements define par yield bonds [Hull §9.2, p. 204]. Because long-dated OIS swaps are less liquid than LIBOR-for-fixed swaps, dealers extend the curve beyond the longest reliable OIS maturity either by assuming a constant spread below the LIBOR/swap curve or by using long-dated fed-funds-for-LIBOR basis swaps [Hull §9.2, pp. 204–205].

### 3. Concrete intuitive example
Suppose Bank A tries to earn a spread by: (1) borrowing \$100 million overnight for 3 months (rolling principal and interest forward each night), (2) lending that \$100 million to Bank B for 3 months at 3-month LIBOR, and (3) entering an OIS to swap its overnight borrowing cost for the fixed 3-month OIS rate [Hull §9.2, p. 203]. Bank A now receives 3-month LIBOR and (as long as it stays creditworthy in the overnight market) pays the 3-month OIS rate [Hull §9.2, p. 203]. Yet 3-month OIS is generally *lower* than 3-month LIBOR—because Bank A demands compensation for the risk that Bank B defaults during those 3 months, whereas Bank A's overnight lenders can walk away at any sign of trouble [Hull §9.2, p. 203].

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations appear in Section 9.2 (`NOT IN SOURCE`) [Hull §9.2, pp. 202–205] [112–121].

#### Worked Example: Example 9.1 (3-month US OIS settlement) [Hull §9.2, p. 203]
- **Inputs:**
  - Notional principal: \$100 million (`$100,000,000`) [Hull §9.2, p. 203]
  - Fixed rate (OIS rate): 3% per annum (`0.030`) [Hull §9.2, p. 203]
  - Realized geometric average of overnight effective federal funds rates over 3 months: 2.8% per annum (`0.028`) [Hull §9.2, p. 203]
  - Period: 3 months (`0.25` years, ignoring day count conventions) [Hull §9.2, p. 203]
- **Calculation:** Because the realized geometric average (2.8%) is less than the fixed OIS rate (3%), the fixed-rate payer pays the floating-rate payer [Hull §9.2, p. 203]:

```latex
\text{Payment} = 0.25 \times (0.030 - 0.028) \times \$100,000,000 = \$50,000
```
Where: `0.25` is the accrual period in years (3 months, ignoring day count conventions); `0.030` is the fixed OIS rate per annum (3%); `0.028` is the realized geometric average of overnight effective federal funds rates per annum (2.8%); `$100,000,000` is the notional principal in US dollars; and `$50,000` is the net payment from the fixed-rate payer to the floating-rate payer at the end of the 3-month period [Hull §9.2, p. 203].

#### Bootstrapping & Curve Extension Illustrations [Hull §9.2, pp. 204–205]
1. **Par yield bond equivalence (5-year quarterly OIS):** If the 5-year OIS rate is `3.5%` with quarterly settlements, then at the end of each quarter:

```latex
0.25 \times 3.5\% = 0.875\%
```
Where: `0.25` is the quarterly accrual fraction in years; `3.5%` is the 5-year OIS rate per annum; and `0.875%` is the fixed quarterly coupon exchanged for the geometric average of overnight rates during the quarter, meaning a 5-year bond paying a quarterly coupon at `3.5%` per annum is assumed to sell for par [Hull §9.2, p. 204].

2. **Extending the OIS curve with a constant spread:** If there is no reliable OIS data beyond 5 years, and the 5-year OIS rate is `4.7%` while the 5-year LIBOR-for-fixed swap rate is `4.9%`, OIS rates are assumed to be `20` basis points less than the corresponding LIBOR/swap rates for all maturities beyond 5 years [Hull §9.2, pp. 204–205].

3. **Extending with fed-funds-for-LIBOR basis swaps (Footnote 2):** If the 30-year LIBOR swap rate is `5%` and LIBOR is swapped for the average federal funds rate plus `20` basis points, the 30-year OIS rate might be approximated as `4.8%` (after day count adjustments)—though Hull notes this is an approximation because fed-funds-for-LIBOR swaps exchange the *arithmetic* average rather than the *geometric* average of overnight rates, so a convexity adjustment is theoretically needed [Hull §9.2, fn. 2, p. 205].

#### Figure 9.1: The LIBOR–OIS Spread from January 2002 to May 2013 [Hull §9.2, pp. 203–204]
- Vertical axis: spread in basis points (`0` to `400`) [Hull §9.2, Figure 9.1, p. 204].
- Normal market conditions: about `10` basis points [Hull §9.2, p. 203].
- October 2008 all-time high: `364` basis points [Hull §9.2, p. 203].
- End of December 2011 (European sovereign debt concerns such as Greece): about `50` basis points [Hull §9.2, p. 203].

### 5. Terms, acronyms, symbols and units defined
- **Effective federal funds rate** — The weighted average (weighted by transaction size) of interest rates in brokered overnight unsecured interbank loans in the US — unit: % per annum [Hull §9.2, p. 202].
- **SONIA (Sterling Overnight Index Average)** — The UK equivalent of the effective federal funds rate (average of brokered overnight rates in sterling) — unit: % per annum [Hull §9.2, p. 202].
- **EONIA (Euro Overnight Index Average)** — The eurozone equivalent of the effective federal funds rate (average of brokered overnight rates in euros) — unit: % per annum [Hull §9.2, p. 202].
- **OIS rate** — The fixed interest rate in an overnight indexed swap, exchanged for the geometric average of daily overnight rates over the period — unit: % per annum [Hull §9.2, p. 203].
- **3-month LIBOR–OIS spread** — The excess of the 3-month LIBOR rate over the 3-month OIS rate; used as a gauge of stress in financial markets — unit: basis points (1 basis point = 0.01%) [Hull §9.2, pp. 203–204; Glossary, p. 819, p. 831].
- **OIS zero curve** — The zero-coupon yield curve constructed (bootstrapped) from OIS rates when OIS rates are used for discounting — unit: % per annum vs. maturity in years [Hull §9.2, p. 204].

### 6. Common misconception and correction
- **Misconception:** The OIS rate is completely risk-free, and fed-funds-for-LIBOR basis swaps can be subtracted directly from LIBOR swap rates to get exact long-term OIS rates [Hull §9.2, p. 204, fn. 2 p. 205].
- **Correction:** The OIS rate is *very close* to risk-free, not 100% risk-free, because an overnight loan or the OIS swap itself could still default [Hull §9.2, p. 204]. Also, subtracting a fed-funds-for-LIBOR basis spread from a LIBOR swap rate is only an approximation because fed funds swaps use the *arithmetic* average of overnight rates rather than the *geometric* average used in OIS [Hull §9.2, fn. 2, p. 205].

### 7. Connections
- **Backward:** Relies on Section 4.1 (definition of the federal funds rate) [Hull §4.1, pp. 78–79; §9.2, p. 202], Section 7.5 (why swap rates are continually refreshed short-term rates) [Hull §7.5, p. 163; §9.2, p. 203], and Section 7.6 (bootstrapping a zero curve from par yield bonds, which requires the bootstrapped rate to match the discount rate) [Hull §7.6, p. 164; §9.2, p. 204].
- **Forward:** Used in Section 9.3 (valuing swaps and FRAs using the OIS zero curve) [Hull §9.3, p. 205], Section 29.4 (OIS discounting for caps, floors, and swaptions) [Hull §29.4, p. 688], and Section 32.3 (modeling the OIS zero curve alongside multiple LIBOR curves) [Hull §32.3, pp. 753–755].

### 8. Retrieval check
1. **Question:** Why is the 3-month OIS rate generally lower than 3-month LIBOR, and what does a spike in the 3-month LIBOR–OIS spread indicate [Hull §9.2, pp. 203–204]?
   **Answer:** Overnight lenders bear much less credit risk than 3-month LIBOR lenders because they can stop lending immediately if a bank's credit quality declines, so 3-month LIBOR includes compensation for 3-month default risk [Hull §9.2, p. 203]. A spike in the spread (such as 364 basis points in October 2008) indicates heightened financial market stress and reluctance among banks to lend to each other for 3-month periods [Hull §9.2, p. 203].
2. **Question:** In Example 9.1, a 3-month US OIS on \$100 million has a fixed OIS rate of 3% and a realized geometric average overnight rate of 2.8%. Who pays whom, and how much (ignoring day count conventions) [Hull §9.2, p. 203]?
   **Answer:** The fixed-rate payer pays the floating-rate payer `0.25 * (0.030 - 0.028) * $100,000,000 = $50,000` [Hull §9.2, p. 203].

### 9. Sources and verification notes
- Pages used: Printed pp. 202–205 (plus cross-references to pp. 78–79, 163–164, 688, 753–755, 819, 831, 833) [27, 28, 89, 91, 112–121, 124, 254, 322, 325, 369, 380, 382].
- Printed numbers copied:
  - Example 9.1 (p. 203): `$100 million`, `3%`, `2.8%`, `0.25`, `0.030`, `0.028`, `$100,000,000`, `$50,000`.
  - LIBOR–OIS spread & Figure 9.1 (pp. 203–204): `10 basis points` (normal), `364 basis points` (October 2008), `50 basis points` (end of December 2011), y-axis `0` to `400`, x-axis `2002` to `2013`.
  - OIS zero curve & extension examples (pp. 204–205): `3.5%`, `0.25 * 3.5% = 0.875%`, `4.7%`, `4.9%`, `20 basis points`, `30 years`, `5%`, `4.8%` (fn. 2).

## 9.3 Valuing swaps and FRAs with OIS discounting

### 1. Likely beginner question or confusion
If a bank switches its discount rate from LIBOR to the OIS rate, can it just take the same forward LIBOR rates it used before and discount the swap's cash flows at OIS instead [Hull §9.3, pp. 205–206]?

### 2. Plain-language explanation
Once you have built the **OIS zero curve**, valuing simple instruments like a forward contract on an asset is straightforward: you simply use the OIS zero rate for maturity \\(T\\) as the risk-free discount rate \\(r\\) in the forward valuation formula [Hull §9.3, p. 205].

For **interest rate swaps** and **forward rate agreements (FRAs)**, however, there is an extra step [Hull §9.3, p. 205]. Remember that a newly issued mid-market LIBOR-for-fixed swap (where the fixed rate equals the market swap rate) must be worth zero [Hull §7.1, p. 158; §9.3, p. 205]. Swaps are valued by assuming that **forward LIBOR rates** are realized and then discounting the resulting cash flows at the risk-free rate [Hull §7.7, p. 166; §9.3, p. 205]. If you change the discount curve from LIBOR to OIS, those same cash flows would no longer discount to zero unless you also recalculate the forward LIBOR rates [Hull §9.3, pp. 205–206].

Therefore, under OIS discounting, dealers solve for **OIS-consistent forward LIBOR rates**—the forward rates that make every newly issued mid-market LIBOR-for-fixed swap worth zero when discounted with the OIS zero curve [Hull §9.3, pp. 205–206]. Using swaps with different payment frequencies (such as 3-month swaps for 3-month forward rates, 6-month swaps for 6-month forward rates, and basis swaps for extra detail), dealers build separate forward LIBOR curves for each tenor [Hull §9.3, p. 206, fn. 4]. To value any swap or FRA, they project the floating cash flows from the appropriate OIS-consistent forward LIBOR curve and discount all cash flows using the OIS zero curve [Hull §9.3, p. 206].

### 3. Concrete intuitive example
Suppose the 1-year LIBOR rate is 5% and the 2-year LIBOR-for-fixed swap rate (with annual payments) is 6% [Hull §9.3, Examples 9.2–9.3, p. 205]. In year 1, the fixed-rate receiver gets 6% and pays 5%, which is a guaranteed net inflow of \$1 per \$100 of principal [Hull §9.3, Example 9.2, p. 205] [188–189]. Because a brand-new swap must have a total present value of zero, the expected net cash flow in year 2 must be negative enough to offset that +\$1 inflow in year 1 [Hull §9.3, Examples 9.2–9.3, pp. 205–206] [188–190].

If the bank discounts using LIBOR (about 5% for year 1 and 6.030% for year 2), the year-2 forward LIBOR rate needed to make the swap worth zero is **7.0707%** [Hull §9.3, Example 9.2, p. 205] [187–189]. If the bank instead discounts using lower OIS rates (4.5% for year 1 and 5.5% for year 2), the +\$1 inflow in year 1 has a slightly higher present value, and the year-2 cash flow is also discounted less heavily—so the year-2 forward LIBOR rate that balances the swap to zero shifts to **7.0651%** [Hull §9.3, Example 9.3, pp. 205–206] [189–190].

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations appear in Section 9.3 (`NOT IN SOURCE`), though it references Equation (5.4) for forward contracts [Hull §9.3, p. 205].

#### Referenced Forward Valuation Formula (from §5.7, applied in §9.3) [Hull §5.7, p. 112; §9.3, p. 205]

```latex
f = (F_0 - K)e^{-rT}
```
Where: `f` is the value of a long forward contract today (in currency units, e.g., dollars); `F_0` is the forward price applicable to a contract negotiated today (typically obtained by interpolating between market forward prices, in currency units); `K` is the delivery price of the existing contract (in currency units); `r` is the OIS zero rate for maturity `T` (continuously compounded, per annum as a decimal); and `T` is the time to delivery (in years) [Hull §5.7, p. 112; §9.3, p. 205, fn. 3].

#### Worked Example: Example 9.2 (Forward LIBOR rate with LIBOR discounting) [Hull §9.3, p. 205] [187–189]
- **Inputs:**
  - 1-year LIBOR rate: `5%` (annually compounded) [Hull §9.3, p. 205]
  - 2-year LIBOR-for-fixed swap rate (annual payments): `6%` (annually compounded) [Hull §9.3, p. 205]
  - Discounting method: LIBOR rates [Hull §9.3, p. 205]
- **Step 1 — Solve for the 2-year LIBOR/swap zero rate (`R`):** Because a 2-year bond with a `6%` coupon sells at par (`100`) under LIBOR discounting [Hull §9.3, p. 205]:

```latex
\frac{6}{1.05} + \frac{106}{(1 + R)^2} = 100
```
Where: `6` is the year-1 coupon per `100` of principal; `1.05` is `1` plus the 1-year LIBOR rate (`5%`); `106` is the year-2 coupon plus principal per `100` of principal; `R` is the 2-year LIBOR/swap zero rate (annually compounded, as a decimal); and `100` is the par value [Hull §9.3, p. 205].
- **Printed result:** `R = 6.030%` [Hull §9.3, p. 205].
- **Step 2 — Calculate the 1-year forward LIBOR rate (`F`) beginning in 1 year:**

```latex
F = \frac{1.06030^2}{1.05} - 1 = 7.0707\%
```
Where: `1.06030` is `1 + R` for year 2; `1.05` is `1` plus the 1-year LIBOR rate; and `F` is the forward LIBOR rate for the 1-year period starting in 1 year (annually compounded) [Hull §9.3, p. 205].
- **Check (zero-value swap equation):** Receiving `6%` and paying LIBOR per `100` of principal gives `+1` at year 1 (`6 - 5`) and `6 - 100F` at year 2 [Hull §9.3, p. 205] [188–189]:

```latex
\frac{1}{1.05} + \frac{6 - 100F}{1.06030^2} = 0
```
Where: `1` is the net year-1 cash flow per `100` of principal; `6 - 100F` is the net year-2 cash flow per `100` of principal assuming forward rate `F` is realized; `1.05` and `1.06030^2` are the LIBOR discount factors for years 1 and 2; solving gives `F = 7.0707%` [Hull §9.3, p. 205] [188–189].

#### Worked Example: Example 9.3 (Forward LIBOR rate with OIS discounting) [Hull §9.3, pp. 205–206] [189–190]
- **Inputs:**
  - 1-year LIBOR rate: `5%` (annually compounded) [Hull §9.3, p. 205]
  - 2-year LIBOR-for-fixed swap rate (annual payments): `6%` (annually compounded) [Hull §9.3, p. 205]
  - 1-year OIS zero rate: `4.5%` (annually compounded) [Hull §9.3, p. 205]
  - 2-year OIS zero rate: `5.5%` (annually compounded; about `50` basis points below LIBOR zero rates) [Hull §9.3, p. 205]
- **Calculation — Solve for `F` so that the mid-market swap has zero value under OIS discounting:**

```latex
\frac{1}{1.045} + \frac{6 - 100F}{1.055^2} = 0
```
Where: `1` is the year-1 net cash flow (`6 - 5`) per `100` of principal; `1.045` is `1` plus the 1-year OIS zero rate (`4.5%`); `6 - 100F` is the year-2 net cash flow per `100` of principal assuming forward LIBOR rate `F` is realized; and `1.055^2` is the 2-year OIS discount factor (`1 + 0.055` squared) [Hull §9.3, pp. 205–206] [189–190].
- **Printed result:** `F = 7.0651%` (a difference of a little more than half a basis point compared to `7.0707%` under LIBOR discounting) [Hull §9.3, p. 206].

### 5. Terms, acronyms, symbols and units defined
- **Forward LIBOR rate (`F`)** — The future LIBOR rate implied today for a specified future period; under OIS discounting, it is solved so that newly issued mid-market LIBOR-for-fixed swaps have zero value when discounted at OIS zero rates — unit: % per annum (or decimal) [Hull §9.3, pp. 205–206] [186, 189–190].
- **OIS discounting** — Valuing derivatives by discounting expected cash flows at the OIS zero curve rather than the LIBOR/swap zero curve — unit: none [Hull §9.3, pp. 205–206].
- **Mid-market swap rate** — The average of the bid and offer fixed rates quoted by a swap market maker, at which a newly issued swap has zero value — unit: % per annum [Hull §7.1, p. 158; §9.3, p. 205] [100–101, 186].
- **Basis swap** — A swap in which one floating reference rate is exchanged for another floating reference rate (e.g., 1-month LIBOR for 6-month LIBOR); used to help construct complete forward LIBOR curves across different accrual periods — unit: none [Hull §9.3, fn. 4, p. 206].

### 6. Common misconception and correction
- **Misconception:** Switching to OIS discounting only changes the discount factors; the forward LIBOR curve stays the same as it was under LIBOR discounting [Hull §9.3, pp. 205–206] [185–186, 190].
- **Correction:** Forward LIBOR rates *do* change when you switch from LIBOR discounting to OIS discounting (for example, from `7.0707%` to `7.0651%` in Examples 9.2 and 9.3), because forward LIBOR must be calibrated so that par mid-market swaps still have zero value under the new OIS discount curve [Hull §9.3, pp. 205–206].

### 7. Connections
- **Backward:** Relies on Section 4.7 (valuing FRAs by assuming forward rates are realized) [Hull §4.7, p. 90], Section 5.7 (Equation 5.4 for valuing forward contracts) [Hull §5.7, p. 112], Section 7.6 (bootstrapping par yield bonds) [Hull §7.6, p. 164; §9.3, p. 205], and Section 7.7 (valuing swaps as portfolios of FRAs) [Hull §7.7, p. 166].
- **Forward:** Directly used in Section 29.4 (OIS discounting for caps, floors, and European swaptions) [Hull §29.4, p. 688] [282–283], Section 32.3 (distinguishing `F_LD` from `F_OD` when handling multiple zero curves) [Hull §32.3, p. 754] [334–335], and Chapter 33 (valuing nonstandard swaps under OIS discounting) [Hull Ch. 33 intro, p. 760; §33.1, p. 761].

### 8. Retrieval check
1. **Question:** When a bank switches from LIBOR discounting to OIS discounting, why must it recalculate forward LIBOR rates [Hull §9.3, pp. 205–206]?
   **Answer:** Because newly issued mid-market LIBOR-for-fixed swaps must still have zero value; changing the discount curve from LIBOR to OIS requires solving for new forward LIBOR rates that make those swaps worth zero under OIS discounting [Hull §9.3, pp. 205–206].
2. **Question:** In Examples 9.2 and 9.3, how much did the 1-year-forward 1-year LIBOR rate change when switching from LIBOR discounting to OIS discounting (50 bps lower) [Hull §9.3, pp. 205–206]?
   **Answer:** It changed from `7.0707%` (LIBOR discounting) to `7.0651%` (OIS discounting)—a difference of a little more than half a basis point [Hull §9.3, pp. 205–206].

### 9. Sources and verification notes
- Pages used: Printed pp. 205–206 (plus cross-references to pp. 90, 112, 158, 164, 166, 688, 754, 760–761) [40, 57, 100–101, 116, 125, 185–192, 282–283, 334–335, 345, 349].
- Printed numbers copied:
  - Referenced equation: `(5.4)` (p. 205).
  - Example 9.2 (p. 205): `1-year`, `5%`, `2-year`, `6%`, `100`, `6`, `106`, `1.05`, `6.030%`, `1.06030`, `7.0707%`, `+1` (`1`).
  - Example 9.3 (pp. 205–206): `1-year`, `5%`, `2-year`, `6%`, `4.5%`, `5.5%`, `50` basis points, `1.045`, `1.055`, `7.0651%`.
  - Footnote 4 (p. 206): `1-month`, `6-month`.

---

## 9.4 OIS vs. LIBOR: Which is correct?

### 1. Likely beginner question or confusion
If collateralized trades are funded at OIS and non-collateralized trades cost at least LIBOR to fund, isn't it common sense for a bank to discount each trade at its own funding cost [Hull §9.4, pp. 206–207] [191–193]?

### 2. Plain-language explanation
In practice, most derivatives dealers use **OIS discounting** for collateralized derivatives (including trades cleared through central counterparties such as LCH.Clearnet) and **LIBOR discounting** (or higher) for non-collateralized derivatives [Hull §9.4, pp. 206–207, fn. 5] [191–192, 195]. Their usual explanation is **funding costs**: collateralized positions are funded by cash collateral, which typically earns the overnight federal funds rate (closely tied to OIS), whereas non-collateralized positions require the bank to raise funds at LIBOR or above [Hull §9.4, pp. 206–207].

Hull argues that this funding-cost rationale is flawed [Hull §9.4, p. 207]. A foundational principle of finance is that **the value of an investment should not depend on how it is funded**—what matters is the investment's risk and its expected cash flows [Hull §9.4, p. 207]. When valuing derivatives by setting up a riskless portfolio, finance theory requires discounting at the best available proxy for the **risk-free rate** [Hull §9.4, p. 207]. Because the OIS zero curve is as close to risk-free as we can get, finance theory implies that **OIS discounting should be used regardless of whether the transaction is collateralized** [Hull §9.4, p. 207].

### 3. Concrete intuitive example
Suppose a dealer clears one plain vanilla swap through LCH.Clearnet (a central counterparty requiring initial margin and variation margin) and holds an identical swap bilaterally with a corporate client who posts no collateral [Hull §9.4, pp. 206–207, fn. 5] [191–192, 195]. Under current market practice, the dealer discounts the cleared swap at OIS and the non-collateralized swap at LIBOR because of how each is funded [Hull §9.4, pp. 206–207] [191–192]. Under finance theory, however, the "no-default" value of both swaps should be discounted at the OIS zero curve, and any difference in default risk or collateral interest should be handled separately (via CVA, DVA, and CRA in Section 9.5) [Hull §9.4–9.5, pp. 207–208] [193–194, 197]. (Label: `HYPOTHETICAL` illustration based on [Hull §9.4, pp. 206–207, fn. 5] [191–193, 195].)

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations, worked examples, or tables appear in Section 9.4 (`NOT IN SOURCE`) [Hull §9.4, pp. 206–207] [191–193, 195].

### 5. Terms, acronyms, symbols and units defined
- **Collateralized derivative** — A derivative governed by a collateral agreement (such as a Credit Support Annex or CCP margin rules) where collateral is posted to cover market value changes — unit: none [Hull §2.5, pp. 34–35; §9.4, pp. 206–207, fn. 5] [23, 191–192, 195].
- **Non-collateralized derivative** — A derivative with no collateral agreement, where dealers traditionally argue funding costs are at least LIBOR — unit: none [Hull §9.1, p. 202; §9.4, pp. 206–207].
- **LCH.Clearnet** — A major central counterparty (CCP) for interest rate swaps (clearing over \$350 trillion in notional principal in 2013) whose transactions are collateralized with initial and variation margin and valued using OIS discounting — unit: none [Hull §7.12, p. 178; §9.4, fn. 5, p. 207].

### 6. Common misconception and correction
- **Misconception:** LIBOR discounting is theoretically correct for non-collateralized derivatives because a bank's funding cost for uncollateralized trades is at least LIBOR [Hull §9.4, pp. 206–207] [192–193].
- **Correction:** Finance theory states that an investment's value depends on its risk and expected cash flows, not on how it is funded; therefore, the nearly risk-free OIS zero curve is the theoretically correct discount rate for both collateralized and non-collateralized derivatives [Hull §9.4, p. 207].

### 7. Connections
- **Backward:** Relies on Section 2.5 (collateral agreements and CCP initial/variation margin) [Hull §2.5, pp. 34–35; §9.4, pp. 206–207], Section 9.1 (why dealers split OIS vs. LIBOR) [Hull §9.1, pp. 201–202], and Section 9.2 (why OIS is the closest proxy to risk-free) [Hull §9.2, p. 204].
- **Forward:** Sets up Section 9.5 (separating credit risk and collateral rate effects into CVA, DVA, and CRA rather than burying them in the discount rate) [Hull §9.5, pp. 207–209] [194, 196–198] and Section 9.6 (critiquing the Funding Value Adjustment, FVA) [Hull §9.6, pp. 209–210] [198–202].

### 8. Retrieval check
1. **Question:** What is the standard reason dealers give for discounting collateralized derivatives at OIS and non-collateralized derivatives at LIBOR [Hull §9.4, pp. 206–207]?
   **Answer:** Funding costs: collateralized trades are funded by collateral earning the federal funds rate (linked to OIS), whereas non-collateralized trades are assumed to have higher funding costs [Hull §9.4, pp. 206–207].
2. **Question:** Why does finance theory reject that reasoning, and which curve does Hull conclude should be used for discounting [Hull §9.4, p. 207]?
   **Answer:** Finance theory holds that an investment's value depends on its risk and expected cash flows, not how it is funded, so the best proxy for the risk-free rate—the OIS zero curve—should be used regardless of collateralization [Hull §9.4, p. 207].

### 9. Sources and verification notes
- Pages used: Printed pp. 206–207 (plus cross-references to pp. 34–35, 178, 201–204, 207–210) [23, 152, 175, 181, 191–202].
- Printed numbers copied:
  - Footnote 5 (p. 207): `$350 trillion`, `2013`.
  - No equations, worked examples, or tables appear in Section 9.4 (`NOT IN SOURCE`).

## 9.5 Credit risk: CVA and DVA

### 1. Likely beginner question or confusion
If a bank already switches its discount rate from LIBOR to OIS, or uses a higher discount rate for risky counterparties, isn't that how it accounts for credit risk—and why would a bank's *own* risk of defaulting actually *increase* the value of its derivatives portfolio [Hull §9.5, pp. 207–208]?

### 2. Plain-language explanation
First, the discount rate (whether OIS or LIBOR) is **not** used to allow for credit risk [Hull §9.5, p. 207]. Standard derivative formulas calculate the **no-default value** (\\(f_{\text{nd}}\\))—what the portfolio would be worth if neither side could ever default [Hull §9.5, pp. 207–208]. Credit risk is handled in a separate step [Hull §9.5, p. 207].

When derivatives are cleared bilaterally (without a central counterparty), two adjustments are made [Hull §9.5, pp. 207–208; Summary, p. 210] [132–135, 146]:
1. **Credit Value Adjustment (CVA):** The counterparty might default and fail to pay what it owes the bank [Hull §9.5, pp. 207–208] [132–134]. CVA is the bank's estimate of the present value of the expected cost of a counterparty default, so it is **subtracted** from \\(f_{\text{nd}}\\) [Hull §9.5, pp. 207–208] [132, 134–135].
2. **Debit (or Debt) Value Adjustment (DVA):** The bank itself might default and fail to pay what it owes the counterparty [Hull §9.5, p. 208]. While that is a loss to the counterparty, it is an equal and opposite expected gain to the bank (because the bank might not have to make its required payments), so DVA is **added** to the portfolio's value [Hull §9.5, p. 208; §24.7, p. 555].

If the two parties have a **collateral agreement**, two further complications arise [Hull §9.5, pp. 208–209] [136–138]. First, collateral reduces—but does not eliminate—credit exposure, because a defaulting party is typically assumed to stop posting collateral (and stop returning excess collateral) several days before an early termination [Hull §9.5, p. 208]. Second, cash collateral normally earns interest [Hull §9.5, p. 209]. If that interest rate equals the risk-free rate (such as the effective federal funds rate when OIS is used as the risk-free rate), no extra adjustment is needed; otherwise, the bank subtracts a **Collateral Rate Adjustment (CRA)** [Hull §9.5, p. 209] [137–138].

### 3. Concrete intuitive example
`HYPOTHETICAL` (illustrating the mechanics described in [Hull §9.5, pp. 207–209] [132–138]): Suppose a bank holds a portfolio of interest rate swaps with a corporate client whose no-default value (\\(f_{\text{nd}}\\)) to the bank is \$10 million [Hull §9.5, p. 208].
- If the client is likely to default at times when the swaps are profitable to the bank, the bank estimates the present value of its expected default loss (CVA) at \$0.4 million, reducing the portfolio's value to \$9.6 million [Hull §9.5, pp. 207–208] [132–135].
- Because the bank itself also has a small chance of defaulting when the swaps are against the bank, the bank estimates the present value of the expected gain from its own default (DVA) at \$0.1 million, bringing the credit-adjusted value to \$9.7 million [Hull §9.5, p. 208] [135–136].
- If the swaps are collateralized with cash earning the effective federal funds rate and the bank uses OIS as the risk-free rate, the CRA is zero [Hull §9.5, p. 209].

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations, worked examples, or tables appear in Section 9.5 (`NOT IN SOURCE`) [Hull §9.5, pp. 207–209] [131–138]. The unnumbered formulas printed in Section 9.5 are:

1. **Credit Value Adjustment (CVA)** [Hull §9.5, p. 208] [133–134]:
```latex
\text{CVA} = \sum_{i=1}^{N} q_i v_i
```
Where: `N` is the number of time intervals into which the life `T` (in years) of the longest outstanding derivatives transaction between the bank and the counterparty is divided; `q_i` is the probability of an early termination during the `i`th interval arising from a counterparty default (dimensionless); and `v_i` is the present value of the expected loss of the derivatives portfolio if there is an early termination at the midpoint of the `i`th interval (in currency units, e.g., dollars) [Hull §9.5, pp. 207–208] [133–134].

2. **Portfolio value adjusted for counterparty default only** [Hull §9.5, p. 208] [134–135]:
```latex
f_{\text{nd}} - \text{CVA}
```
Where: `f_{\text{nd}}` is the no-default value of the derivatives portfolio to the bank (in currency units); and `CVA` is the credit value adjustment (in currency units) [Hull §9.5, p. 208] [134–135].

3. **Debit (or Debt) Value Adjustment (DVA)** [Hull §9.5, p. 208]:
```latex
\text{DVA} = \sum_{i=1}^{N} q_i^* v_i^*
```
Where: `N` is the number of time intervals; `q_i^*` is the probability of a default by the bank during the `i`th interval (dimensionless); and `v_i^*` is the present value of the bank's gain (and the counterparty's loss) if the bank defaults at the midpoint of the `i`th interval (in currency units) [Hull §9.5, p. 208].

4. **Portfolio value adjusted for both CVA and DVA** [Hull §9.5, p. 208] [135–136]:
```latex
f_{\text{nd}} - \text{CVA} + \text{DVA}
```
Where: `f_{\text{nd}}` is the no-default value of the portfolio (in currency units); `CVA` is the credit value adjustment (in currency units); and `DVA` is the debit (or debt) value adjustment (in currency units) [Hull §9.5, p. 208] [134–136].

5. **Portfolio value including Collateral Rate Adjustment (CRA)** [Hull §9.5, p. 209] [137–138]:
```latex
f_{\text{nd}} - \text{CVA} + \text{DVA} - \text{CRA}
```
Where: `f_{\text{nd}}` is the no-default value of the portfolio (in currency units); `CVA` is the credit value adjustment (in currency units); `DVA` is the debit (or debt) value adjustment (in currency units); and `CRA` is the collateral rate adjustment, defined as the present value of the expected excess of actual net interest paid on cash collateral over the net interest that would be paid if the interest rate equaled the risk-free rate (in currency units; can be positive or negative) [Hull §9.5, p. 209] [137–138].

### 5. Terms, acronyms, symbols and units defined
- **No-default value (\\(f_{\text{nd}}\\))** — The value of a derivatives portfolio assuming that neither side will default — unit: currency units (e.g., dollars) [Hull §9.5, pp. 207–208].
- **CVA (Credit Value Adjustment)** — The bank's estimate of the present value of the expected cost to the bank of a counterparty default; subtracted from \\(f_{\text{nd}}\\) — unit: currency units (e.g., dollars) [Hull §9.5, pp. 207–208].
- **DVA (Debit or Debt Value Adjustment)** — The present value of the expected gain to the bank from its own default (equal to the counterparty's expected loss); added to \\(f_{\text{nd}}\\) — unit: currency units (e.g., dollars) [Hull §9.5, p. 208].
- **\\(T\\)** — The life of the longest outstanding derivatives transaction between the bank and the counterparty — unit: years [Hull §9.5, p. 207].
- **\\(N\\)** — The number of time intervals into which the \\(T\\)-year horizon is divided for CVA/DVA calculation — unit: dimensionless count [Hull §9.5, p. 208].
- **\\(q_i\\), \\(q_i^*\\)** — The probability of early termination during the \\(i\\)th interval due to a counterparty default (\\(q_i\\)) or a default by the bank (\\(q_i^*\\)) — unit: dimensionless probability [Hull §9.5, p. 208].
- **\\(v_i\\), \\(v_i^*\\)** — The present value of the bank's expected loss if the counterparty defaults at the midpoint of the \\(i\\)th interval (\\(v_i\\)), or the bank's expected gain if the bank defaults at the midpoint of the \\(i\\)th interval (\\(v_i^*\\)) — unit: currency units [Hull §9.5, p. 208].
- **CRA (Collateral Rate Adjustment)** — The present value of the expected excess of actual net interest paid on cash collateral over the net interest that would be paid if the interest rate equaled the risk-free rate; subtracted from \\(f_{\text{nd}} - \text{CVA} + \text{DVA}\\) — unit: currency units [Hull §9.5, p. 209] [137–138].

### 6. Common misconception and correction
- **Misconception:** Banks account for a counterparty's credit risk by raising the discount rate used to value the derivative [Hull §9.5, p. 207].
- **Correction:** The discount rate is used only to compute the **no-default value** (\\(f_{\text{nd}}\\)); credit risk is accounted for separately by subtracting CVA (counterparty default cost), adding DVA (gain from the bank's own default), and, if cash collateral earns a non-risk-free rate, subtracting CRA [Hull §9.5, pp. 207–209] [131–138].

### 7. Connections
- **Backward:** Relies on Section 2.5 (bilateral clearing, CSAs, collateral, and haircuts) [Hull §2.5, pp. 33–35] [36–39], Section 7.12 (credit risk in swaps) [Hull §7.12, pp. 176–177] [98–100], and Section 9.4 (using the OIS curve for no-default discounting) [Hull §9.4, p. 207].
- **Forward:** Expanded in full detail in Section 24.7 (calculating risk-neutral default probabilities \\(q_i\\) and \\(q_i^*\\) from credit spreads, Monte Carlo simulation of exposures \\(v_i\\) and \\(v_i^*\\), netting, cure periods, and wrong-way risk) [Hull §24.7, pp. 555–561] [191–208].

### 8. Retrieval check
1. **Question:** Starting from the no-default value \\(f_{\text{nd}}\\), what is the formula for the value of a collateralized derivatives portfolio after accounting for counterparty default, own default, and collateral interest [Hull §9.5, p. 209]?
   **Answer:** \\(f_{\text{nd}} - \text{CVA} + \text{DVA} - \text{CRA}\\) [Hull §9.5, p. 209].
2. **Question:** When is the Collateral Rate Adjustment (CRA) equal to zero [Hull §9.5, p. 209]?
   **Answer:** When the interest rate paid on cash collateral equals the risk-free rate—for example, when overnight cash collateral balances earn the effective federal funds rate and the OIS rate is used as the risk-free rate [Hull §9.5, p. 209] [137–138].

### 9. Sources and verification notes
- Pages used: Printed pp. 207–209 (plus cross-references to pp. 33–35, 176–177, 210, 555–561) [36–39, 98–100, 131–138, 146, 191–208].
- Printed numbers copied: No numerical examples, tables, or numbered equations appear in Section 9.5 (`NOT IN SOURCE`) [Hull §9.5, pp. 207–209] [131–138].

---

## 9.6 Funding costs

### 1. Likely beginner question or confusion
If a bank has to pay 7% on average to borrow money, shouldn't it reject a risk-free project or derivative that only earns 6%—and shouldn't it discount non-collateralized derivatives at its own funding cost [Hull §9.6, pp. 209–210] [138–141]?

### 2. Plain-language explanation
Hull starts with a corporate-finance puzzle: suppose the risk-free rate is 5% and a bank's average funding cost is 7% [Hull §9.6, p. 209]. If a **risk-free** project offers a 6% return, the bank **should** take it [Hull §9.6, p. 209]. Why? Because the project has no risk, its cash flows should be discounted at the 5% risk-free rate—giving a positive present value [Hull §9.6, p. 209]. Taking on risk-free projects lowers the bank's overall risk and brings its borrowing costs down, so the *incremental* cost of funding a risk-free project is 5%, not 7% [Hull §9.6, p. 209]. Using average funding cost as a universal hurdle rate causes a dangerous distortion: low-risk projects look unattractive and high-risk projects look attractive, pushing the firm toward riskier investments [Hull §9.6, p. 209].

Despite this principle, many banks do use higher discount rates for non-collateralized derivatives than for collateralized derivatives (which are funded by collateral at OIS/federal funds rates) [Hull §9.6, p. 209]. Some banks formalize this by making a **Funding Value Adjustment (FVA)** on non-collateralized derivatives—adjusting the derivative's value to what it would be if the bank's average funding cost were used as the "risk-free" discount rate [Hull §9.6, p. 209].

Hull explains that FVA is controversial and flawed for three reasons [Hull §9.6, p. 210] [142–143]:
1. **Theory:** Valuation depends on the riskiness of the investment, not on how it is funded; CVA and DVA should be made, and much of the FVA debate stems from confusing FVA with DVA [Hull §9.6, p. 210].
2. **Arbitrage:** If dealers apply FVA, high-funding-cost banks will quote better prices on derivatives that *generate* funding (such as selling options), while low-funding-cost banks will quote better prices on derivatives that *require* funding—allowing end-users to buy options from high-funding-cost dealers and sell the exact same options to low-funding-cost dealers [Hull §9.6, p. 210].
3. **Accounting ("exit price"):** For daily marking-to-market, accountants value a transaction at its **exit price**—the current market price for an offsetting trade—which should clear the market (balance supply and demand) and not depend on the holding bank's funding cost [Hull §9.6, p. 210].

### 3. Concrete intuitive example
Consider the bank's project example in [Hull §9.6, p. 209] [138–139]:
- A bank currently has an average funding cost of **7%** and the risk-free rate is **5%** [Hull §9.6, p. 209].
- If the bank doubles in size by undertaking *only* risk-free projects (which earn, say, **6%**), its overall average funding cost drops to **6%**—the average of **7%** on the old projects and **5%** on the new risk-free projects [Hull §9.6, p. 209] [138–139].
- Thus, the true incremental funding cost of the new risk-free projects was **5%**, not **7%**, confirming that discounting them at 5% was right all along [Hull §9.6, p. 209].

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations, worked examples, or tables appear in Section 9.6 (`NOT IN SOURCE`) [Hull §9.6, pp. 209–210] [138–143]. Two numerical illustrations appear in the text:

1. **Incremental funding cost illustration** [Hull §9.6, p. 209] [138–139]:
   - Risk-free rate: `5%`; bank's initial average funding cost: `7%`; risk-free project return: `6%` [Hull §9.6, p. 209].
   - If the bank doubles in size by undertaking entirely risk-free projects, its average funding cost becomes the average of `7%` (old projects) and `5%` (new projects) = `6%`, showing the incremental funding cost for the new projects is `5%` [Hull §9.6, p. 209].

2. **FVA spread illustration** [Hull §9.6, p. 209, fn. 7]:
   - Bank's average funding cost: `3.8%`; bank's risk-free discount rate: `3%` [Hull §9.6, p. 209].
   - FVA captures the impact of increasing the discount rate by `80` basis points (note: as Footnote 7 explains, the interest rate is increased when used as the discount rate, *not* when used as the risk-neutral growth rate of the underlying asset, because positions in the underlying asset used to hedge the derivative can be repoed and funded at very close to the risk-free rate, whereas derivative positions cannot be repoed) [Hull §9.6, p. 209, fn. 7].

### 5. Terms, acronyms, symbols and units defined
- **FVA (Funding Value Adjustment)** — An adjustment made by some banks to the value of non-collateralized derivatives to reflect the impact of using the bank's average funding cost rather than the risk-free rate as the discount rate — unit: currency units (e.g., dollars) [Hull §9.6, p. 209; Summary, p. 210].
- **Marking-to-market** — The daily revaluation of derivatives transactions for accounting and other purposes — unit: none [Hull §9.6, p. 210].
- **Exit price** — The current market price at which a bank could enter into an offsetting transaction; used by accountants when marking-to-market — unit: currency units [Hull §9.6, p. 210].
- **Repo (Repurchase agreement)** — A procedure for borrowing money by selling securities to a counterparty and agreeing to buy them back later at a slightly higher price; underlying assets used to hedge a derivative can be repoed and funded close to the risk-free rate — unit: none [Hull §4.1, p. 79; §9.6, fn. 7, p. 209].

### 6. Common misconception and correction
- **Misconception:** A bank should use its average funding cost as the discount rate (hurdle rate) for all projects and non-collateralized derivatives [Hull §9.6, p. 209] [138, 140–141].
- **Correction:** Using average funding cost makes low-risk investments look unattractive and pushes the bank toward higher-risk investments; in finance theory, valuation depends on the riskiness of the cash flows (not how they are funded), and FVA can create arbitrage opportunities between dealers with different funding costs [Hull §9.6, pp. 209–210] [138–143].

### 7. Connections
- **Backward:** Relies on Section 4.1 (repo rates) [Hull §4.1, p. 79; §9.6, fn. 7, p. 209], Section 9.1 (why banks linked discount rates to average funding costs) [Hull §9.1, pp. 201–202], Section 9.4 (OIS vs. LIBOR discounting) [Hull §9.4, pp. 206–207] [128–130], and Section 9.5 (CVA and DVA, which are sometimes confused with FVA) [Hull §9.5–9.6, pp. 207–210] [132–135, 142].
- **Forward:** Connects to Section 35.1 (risk-adjusted discount rates in capital investment appraisal) [Hull §35.1, p. 790], while Chapter 32's multi-curve framework builds on OIS discounting rather than FVA [Hull §32.3, pp. 753–755] [303–306].

### 8. Retrieval check
1. **Question:** If a bank's average funding cost is 7% and the risk-free rate is 5%, why should it accept a risk-free project earning 6% [Hull §9.6, p. 209]?
   **Answer:** Because the project is risk-free, its cash flows should be discounted at the 5% risk-free rate (giving a positive present value); taking on risk-free projects lowers the bank's funding cost so the incremental funding cost is 5%, not 7% [Hull §9.6, p. 209] [138–139].
2. **Question:** How can FVA create an arbitrage opportunity for end-users trading options with different dealers [Hull §9.6, p. 210]?
   **Answer:** High-funding-cost dealers applying FVA offer competitive prices on derivatives that generate funding (like selling options), while low-funding-cost dealers offer competitive prices on derivatives that require funding, allowing end-users to buy options from high-funding-cost dealers and sell the same options to low-funding-cost dealers [Hull §9.6, p. 210].

### 9. Sources and verification notes
- Pages used: Printed pp. 209–210 (plus cross-references to pp. 79, 201–202, 206–208, 753–755, 790) [49, 117, 128–135, 138–143, 145–147, 303–306, 322].
- Printed numbers copied:
  - Incremental funding cost example (p. 209): `5%`, `7%`, `6%`.
  - FVA numerical illustration (p. 209): `3.8%`, `3%`, `80 basis points`.
  - No numbered equations or tables appear in Section 9.6 (`NOT IN SOURCE`).

## Fact register

### Equations
| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| `NOT IN SOURCE` | — | Chapter 9 contains no numbered equations and no appendices (Section 9.3 references Equation `(5.4)` from Chapter 5, and Section 9.5 prints unnumbered formulas for CVA, DVA, and CRA) [Hull §9.3, p. 205; §9.5, pp. 207–209]. | pp. 200–212 [643–679] |

### Worked examples

#### Example 9.1 (p. 203)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Notional principal | — | `$100 million` (written `$100,000,000` in formula) | US dollars |
| Fixed rate (OIS rate) | — | `3%` (written `0.030` in formula) | % per annum |
| Geometric average of overnight effective federal funds rates | — | `2.8%` (written `0.028` in formula) | % per annum |
| Period (ignoring day count conventions) | — | `3 months` (written `0.25` in formula) | months / years |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Payment from fixed-rate payer to floating-rate payer | — | `$50,000` (`0.25 × (0.030 − 0.028) × $100,000,000`) | US dollars | Exact (nearest dollar) |

#### Example 9.2 (p. 205)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| 1-year LIBOR rate (annually compounded) | — | `5%` | % per annum |
| 2-year LIBOR-for-fixed swap rate, annual payments (annually compounded) | — | `6%` | % per annum |
| Principal (used in zero-value check) | — | `100` | per 100 of principal [661–662] |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| 2-year LIBOR/swap zero rate | `R` | `6.030%` | % per annum (annually compounded) | 3 decimal places |
| Forward LIBOR rate for 1-year period beginning in 1 year | `F` | `7.0707%` | % per annum (annually compounded) | 4 decimal places [661–662] |
| Exchange in 1 year to party receiving fixed (check) | — | `+1` | per 100 of principal | Integer |

#### Example 9.3 (pp. 205–206)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| 1-year LIBOR rate (annually compounded) | — | `5%` | % per annum |
| 2-year LIBOR-for-fixed swap rate, annual payments (annually compounded) | — | `6%` | % per annum |
| 1-year OIS zero rate (annually compounded) | — | `4.5%` | % per annum |
| 2-year OIS zero rate (annually compounded; ~`50` basis points below LIBOR zero rates) | — | `5.5%` | % per annum |
| Principal | — | `100` | per 100 of principal [662–663] |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Forward LIBOR rate for 1-year period beginning in 1 year | `F` | `7.0651%` | % per annum (annually compounded) | 4 decimal places |

### Tables
#### Table: `NOT IN SOURCE`
Chapter 9 contains no numbered tables (`Figure 9.1` is on p. 204 and `Business Snapshot 9.1` is on p. 200) [Hull Ch. 9, pp. 200–212] [643–679].

### Other numeric facts
| Fact | Value as printed | Book page |
|---|---|---|
| Credit crisis start year | `2007` | pp. 200, 201, 210 |
| Period when market participants used LIBOR and LIBOR-for-fixed swap rates as risk-free rates | `Pre-2008` | p. 201 |
| Maximum maturity of LIBOR borrowing rates | `1 year or less` | p. 201 |
| TED spread in normal market conditions | `less than 50 basis points` | p. 201 |
| TED spread between October 2007 and May 2009 | `rarely lower than 100 basis points` | p. 201 |
| TED spread peak in October 2008 | `over 450 basis points` | p. 201 |
| Typical OIS period examples | `1 month or 3 months` | p. 202 |
| Typical OIS lives and longer-dated OIS lives | `often 3 months or less`; `as long as 5 to 10 years` | p. 203 |
| Subperiod length for OIS lasting longer than `1 year` | `3-month subperiods` | p. 203 |
| Bank A–Bank B 3-month LIBOR vs. OIS comparison | `$100 million`, `3 months` | p. 203 |
| 3-month LIBOR–OIS spread in normal market conditions | `about 10 basis points` | p. 203 |
| Credit crisis period for LIBOR–OIS spread spike | `2007–2009` | p. 203 |
| 3-month LIBOR–OIS spread all-time high (October 2008) | `364 basis points` | p. 203 |
| 3-month LIBOR–OIS spread at end of December 2011 | `about 50 basis points` | p. 203 |
| Figure 9.1 (LIBOR–OIS Spread) time span and vertical axis | `January 2002 to May 2013`; `0` to `400` (basis points) | p. 204 |
| Short-term OIS zero-rate examples | `1-month`, `3-month` | p. 204 |
| Par yield bond OIS example (5-year quarterly OIS) | `5-year` OIS rate = `3.5%`; quarterly exchange = `0.25 × 3.5% = 0.875%` | p. 204 |
| Constant-spread OIS curve extension example | Longest reliable OIS maturity = `5 years`; 5-year OIS rate = `4.7%`; 5-year LIBOR swap rate = `4.9%`; spread = `20 basis points` | pp. 204–205 [658–659] |
| Maximum maturity of US fed-funds-for-LIBOR basis swaps | `as long as 30 years` | p. 205 |
| Footnote 2 fed-funds-for-LIBOR basis swap example | `30-year` LIBOR swap rate = `5%`; spread = `20 basis points`; approximated `30-year` OIS rate = `4.8%` (`CHECK:` day count/convexity approximation noted by Hull) | p. 205, fn. 2 |
| Difference between forward LIBOR in Examples 9.2 and 9.3 (`7.0707%` vs. `7.0651%`) | `a little more than half a basis point` | p. 206 |
| Swap payment frequencies used to construct forward LIBOR curves | `every 3 months`, `every 6 months` | p. 206 |
| Footnote 4 basis swap example | `1-month LIBOR` for `6-month LIBOR` | p. 206, fn. 4 |
| Footnote 5 LCH.Clearnet cleared interest rate swap notional principal in `2013` | `over $350 trillion` | p. 207, fn. 5 |
| Incremental funding cost project example | Risk-free rate = `5%`; average funding cost = `7%`; project return = `6%`; doubling size with risk-free projects yields `6%` | p. 209 |
| FVA spread illustration | Average funding cost = `3.8%`; risk-free discount rate = `3%`; FVA rate increase = `80 basis points` | p. 209 |
| Practice Question 9.3 inputs | `3-year` LIBOR-for-fixed swap rate = `7%` instead of `6%` | p. 211 |
| Practice Question 9.4 inputs | `3-year` LIBOR-for-fixed swap rate = `7%` instead of `6%`; `3-year` OIS zero rate = `6.5%` (annually compounded) | p. 211 |
| Practice Question 9.9 inputs | Average funding cost = `5%` per annum; risk-free rate = `3%`; existing projects = `$9 million`; new risk-free projects = `$1 million` | p. 211 |
| Practice Question 9.10 inputs | OIS rates = `3.4%` per annum; `3-month` LIBOR = `3.5%` per annum; `6-month` quarterly swap rate = `3.6%` per annum (quarterly compounding) | p. 211 |
| Further Question 9.12 inputs | `1-year` LIBOR = `4%`; `2-, 3-, 4-year` swap rates = `4.2%`, `4.4%`, `4.5%`; `1-, 2-, 3-, 4-year` OIS zero rates = `3.6%`, `3.8%`, `4%`, `4.1%` per annum (annual compounding) | p. 212 |
| Further Question 9.13 inputs | `1-year` LIBOR zero = `3%`; `1–2 year` forward LIBOR = `3.2%`; `3-year` swap rate = `3.2%`; `1-, 2-, 3-year` OIS zero rates = `2.5%`, `2.7%`, `2.9%`; swap receiving `4%` on `$100 million` | p. 212 |
| Further Question 9.14 inputs | `1-year` and `10-year` LIBOR swap rates = `3%` and `X%` (`X` from `3` to `10`); OIS swap rates `50 basis points` lower | p. 212 |
| Further Question 9.15 inputs | OIS zero curve rates `40 basis points` below LIBOR zero curve rates | p. 212 |

