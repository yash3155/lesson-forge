## Chapter overview

**The learner's big question this chapter answers**
How do we measure, compare, and extract interest rates from market instruments so we can price bonds, value forward interest-rate contracts, and measure how sensitive a bond portfolio is to interest rate changes [Hull Ch. 4, p. 77; 51]? Because interest rates are a factor in the valuation of virtually all derivatives, this chapter builds the core interest-rate toolkit used throughout the rest of the book [Hull Ch. 4, p. 77; 51].

**Prerequisites from earlier chapters**
- **Chapter 1 (Introduction):** Understands forward contracts (over-the-counter, or OTC, agreements to buy or sell an asset at a future time for a set price), futures contracts (exchange-traded), and the basic intuition that forward prices are linked to spot prices through borrowing and lending at an interest rate [Hull Ch. 1, pp. 1–18; 2, 40, 42, 43].
- **Chapter 2 (Mechanics of futures markets):** Knows how futures markets operate, including contract specifications, margin accounts, daily settlement, and how OTC markets use collateralization [Hull Ch. 2, pp. 24–44; 3, 45].
- **Chapter 3 (Hedging strategies using futures):** Sees how hedging an equity portfolio with futures causes the hedged position to grow at the risk-free rate [Hull §3.5, p. 62; 50].

**The 5–8 key ideas in teaching order**
1. **Types of rates and the "risk-free" benchmark:** Interest rates depend on credit risk (the risk of borrower default) and are often quoted in basis points (1 basis point = 0.01% per annum) [Hull §4.1, p. 77; 52, 53]. Key benchmarks include **Treasury rates** (government borrowing in its own currency, treated as risk-free), **LIBOR** (London Interbank Offered Rate, an unsecured short-term borrowing rate between AA-rated banks), the **federal funds rate** (overnight unsecured rate in the US), and **repo rates** (secured borrowing via repurchase agreements) [Hull §4.1, pp. 77–79; 53–57].
2. **Measuring interest rates and continuous compounding:** The compounding frequency (annual, semiannual, quarterly, or continuous) defines the units in which a rate is measured, and rates can be converted between frequencies; **continuous compounding** is used as the standard convention throughout the book for pricing derivatives [Hull §4.2, pp. 79–82; 59, 61–63].
3. **Zero rates, bond pricing, and bootstrapping:** An \\(n\\)-year **zero rate** (spot rate) is the interest rate earned on an investment lasting \\(n\\) years with no intermediate payments [Hull §4.3, p. 82; 65]. A bond's theoretical price discounts each cash flow at its corresponding zero rate (unlike **bond yield**, a single discount rate for all cash flows, or **par yield**, the coupon rate that sets a bond's price equal to its par value), and the **bootstrap method** builds the **zero curve** step-by-step from Treasury bills and coupon-bearing bonds [Hull §4.4–4.5, pp. 82–86; 66–70, 72].
4. **Forward rates:** **Forward interest rates** are the future interest rates for future time periods implied by today's zero rates; with continuous compounding, the forward rate combines with earlier zero rates to produce the overall average zero rate, and its limit for a very short future period is the **instantaneous forward rate** [Hull §4.6, pp. 86–88; 74, 76, 79].
5. **Forward rate agreements (FRAs):** An **FRA** is an OTC contract that fixes the interest rate (typically against LIBOR) on a principal for a future period; it has zero value at inception when the fixed rate equals the forward rate and is valued later by assuming forward rates are realized and discounting at the risk-free rate [Hull §4.7, pp. 88–91; 81, 88, 90].
6. **Duration and convexity:** **Duration** is the weighted-average time of a bond's cash flows and estimates the percentage price change for a small parallel shift in yields (\\(\Delta B / B = -D \Delta y\\), or using **modified duration** \\(D^*\\) for discrete compounding) [Hull §4.8, pp. 91–95; 92, 93, 95, 96]. **Convexity** measures the curvature of the price–yield relationship to improve accuracy for larger parallel yield shifts [Hull §4.9, pp. 95–96; 97, 98].
7. **Theories of the term structure of interest rates:** Three theories explain the shape of the zero curve: **expectations theory** (forward rates equal expected future zero rates), **market segmentation theory** (rates at different maturities are determined independently by supply and demand), and **liquidity preference theory** (depositors prefer short maturities and borrowers prefer long maturities, so banks raise long-term rates to match asset and liability maturities, making upward-sloping curves most common) [Hull §4.10, pp. 96–98; 99, 103, 104].

**What later chapters build on this chapter**
- **Chapter 5 (Determination of forward and futures prices):** Uses the continuously compounded risk-free zero rate \\(r\\) to price forward and futures contracts and extends the Chapter 4 FRA valuation logic ("assuming forward values are realized") to value forward contracts [Hull §5.3, p. 106; §5.7, pp. 112–113; 124, 134, 136].
- **Chapter 6 (Interest rate futures):** Introduces day-count and quotation conventions, applies a convexity adjustment to convert Eurodollar futures rates into forward rates for bootstrapping the LIBOR zero curve, and uses duration to hedge bond portfolios and match asset/liability durations [Hull Ch. 4, p. 77; Ch. 6, pp. 132, 140–148; 52, 161, 174–183].
- **Chapter 7 (Swaps):** Uses LIBOR, bootstrapping from swap rates to extend the LIBOR/swap zero curve, and the Chapter 4 FRA valuation principle (viewing a swap as a portfolio of FRAs or two bonds) to value interest rate and currency swaps [Hull §7.1, §7.5–7.7, pp. 153, 163–168; 194, 218–229].
- **Chapter 9 (OIS discounting, credit issues, and funding costs):** Revisits the Chapter 4 "risk-free" rate discussion, explaining the post-2007 shift from LIBOR to **overnight indexed swap (OIS)** rates for discounting collateralized derivatives and adjusting forward LIBOR calculations [Hull §4.1, p. 79; Ch. 9, pp. 200–206; 58, 255–263].
- **Chapters 15 and 18 (Option valuation models):** Use the continuously compounded risk-free zero rate \\(r\\) for maturity \\(T\\) in the Black–Scholes–Merton model and Black's model for futures options [Hull §15, p. 335; §18.8, p. 393; 272, 278].
- **Chapter 24 (Credit risk):** Adapts the Section 4.5 bootstrap method to extract default intensities (hazard rates) from corporate bond prices and yield spreads [Hull §24.4, p. 550; 287].
- **Chapters 28–33 (Advanced interest rate derivatives and models):** Build on forward rates, instantaneous forward rates, zero-coupon bond prices, duration/convexity, and the "assume forward rates are realized" framework to price bond options, caps/floors, swaptions, and nonstandard swaps, and to model multiple zero curves (LIBOR and OIS) [Hull Ch. 28–33, pp. 655–772; 309–312, 323, 332, 346, 360, 377, 386, 389].

READY

## 4.1 Types of rates

### 1. Likely beginner question or confusion
"Isn't there just one interest rate in an economy? Why do financial markets quote so many different rates—Treasury rates, LIBOR, fed funds, and repo rates—and which one is actually 'risk-free'?"

### 2. Plain-language explanation
Imagine lending money to three different borrowers: the US government, a major bank without any collateral, and a major bank that hands you government bonds as security until it pays you back. Even in the same currency, you would not charge all three the same interest rate, because the chance of not getting paid back—called **credit risk** (the risk that a borrower defaults and fails to pay promised interest and principal)—is different in each case [Hull §4.1, p. 77]. The higher the credit risk, the higher the interest rate the borrower must promise [Hull §4.1, p. 77].

Because interest rate differences are often very small, markets measure them in **basis points**, where 1 basis point equals 0.01% per annum [Hull §4.1, p. 77]. Four major rate types appear throughout derivatives markets:

- **Treasury rates:** The rates earned on Treasury bills and Treasury bonds, which are instruments a government uses to borrow in its own currency [Hull §4.1, p. 77]. Because a government is assumed to have no chance of defaulting on debt in its own currency, Treasury rates are treated as totally risk-free [Hull §4.1, p. 77].
- **LIBOR (London Interbank Offered Rate):** An unsecured short-term borrowing rate between banks, published each business day by the British Bankers Association (BBA) at 11:30 a.m. (UK time) for 10 currencies and 15 borrowing periods ranging from one day to one year [Hull §4.1, p. 78]. Banks submitting quotes typically hold an AA credit rating (the second-best category after AAA), so LIBOR estimates the short-term unsecured borrowing rate for an AA-rated financial institution [Hull §4.1, pp. 78–79].
- **The federal funds rate:** In the United States, banks must hold cash reserves with the Federal Reserve; at the end of a day, banks with surplus reserves lend overnight to banks needing funds [Hull §4.1, p. 78]. The size-weighted average of these brokered overnight unsecured transactions is the **effective federal funds rate**, which the central bank monitors and can influence through its own transactions [Hull §4.1, p. 78]. (Similar overnight averages exist elsewhere, such as SONIA in the UK and EONIA in the euro zone [Hull §4.1, p. 79].)
- **Repo rates:** Unlike LIBOR and federal funds rates, **repo** (repurchase agreement) rates are *secured* borrowing rates [Hull §4.1, p. 79]. One institution sells securities to another and agrees to buy them back later at a slightly higher price; the price difference is the interest, and the securities act as collateral [Hull §4.1, p. 79]. Because the transaction is backed by securities, a carefully structured repo involves very little credit risk and generally carries a rate slightly below the corresponding federal funds rate [Hull §4.1, p. 79].

When valuing derivatives, practitioners build a riskless portfolio and require it to earn the **"risk-free" rate** [Hull §4.1, p. 79]. Traditionally, derivatives dealers used LIBOR as their proxy for the risk-free rate—even though LIBOR carries a small chance of AA-bank default—though market practice has been changing toward other proxies [Hull §4.1, p. 79].

### 3. Concrete intuitive example
**HYPOTHETICAL:** Suppose two banks need to borrow \$10 million overnight in US dollars. Bank A borrows unsecured in the US interbank market at the effective federal funds rate, say 2.00%. Bank B borrows the same \$10 million through an **overnight repo**, handing over \$10 million worth of Treasury securities today and agreeing to buy them back tomorrow for a slightly higher price [Hull §4.1, p. 79]. Because Bank B's lender can keep the securities if Bank B fails to pay, the lender faces very little credit risk and charges a repo rate slightly below 2.00% [Hull §4.1, p. 79]. Meanwhile, an AA-rated bank borrowing unsecured overnight in London at overnight LIBOR has historically paid on average about 6 basis points (0.06%) more than the effective federal funds rate (outside the August 2007 to December 2008 period), reflecting timing effects, the pool of borrowers, and settlement differences between London and New York [Hull §4.1, p. 79].

### 4. Step-by-step mechanics, formulas and calculations
There are no numbered equations or worked numerical examples in Section 4.1 [Hull §4.1, pp. 77–79]. Key quantitative facts and mechanics stated in the section:

1. **Basis point conversion:**
```latex
1\text{ basis point} = 0.01\%\text{ per annum} = 0.0001\text{ per annum}
```
Where:
- \\(\text{basis point}\\): standard unit for quoting small interest rate differences, equal to one-hundredth of 1% per year [Hull §4.1, p. 77].

2. **LIBOR fixing procedure (daily by the BBA):**
   - Collect estimates from participating banks (typically AA-rated) of the rate at which they could borrow funds just prior to 11:00 a.m. (UK time) for each of 10 currencies and 15 borrowing periods (1 day to 1 year) [Hull §4.1, p. 78].
   - Discard the top quarter and bottom quarter of quotes for each currency/borrowing-period combination [Hull §4.1, p. 78].
   - Average the remaining quotes and publish the LIBOR fixings at 11:30 a.m. (UK time) [Hull §4.1, p. 78].

3. **Repo loan interest:** The borrower sells securities for an initial price and repurchases them later at a slightly higher price; the interest paid equals the difference between the repurchase price and the initial sale price [Hull §4.1, p. 79].

### 5. Terms, acronyms, symbols and units defined
- **Credit risk** — The risk that a borrower defaults and fails to pay interest and principal as promised — dimensionless probability/risk [Hull §4.1, p. 77].
- **Basis point** — One-hundredth of a percentage point of interest — \\(0.01\%\\) per annum (\\(0.0001\\)) [Hull §4.1, p. 77].
- **Treasury rates** — Rates earned on Treasury bills and Treasury bonds issued by a government in its own currency, treated as totally risk-free — % per annum [Hull §4.1, p. 77].
- **LIBOR (London Interbank Offered Rate)** — Unsecured short-term borrowing rate between banks (typically AA-rated), published daily by the BBA for 10 currencies and 15 maturities (1 day to 1 year) — % per annum [Hull §4.1, p. 78].
- **BBA (British Bankers Association)** — Organization that collects bank quotes and publishes daily LIBOR fixings at 11:30 a.m. (UK time) [Hull §4.1, p. 78].
- **AAA / AA credit rating** — Creditworthiness categories; AAA is the best category and AA is the second best [Hull §4.1, p. 79, fn. 1].
- **Federal funds rate / Effective federal funds rate** — Overnight unsecured borrowing rate between US financial institutions on reserves held at the Federal Reserve; the "effective" rate is the transaction-size-weighted average of brokered trades — % per annum [Hull §4.1, p. 78].
- **SONIA (Sterling Overnight Index Average)** — Average of brokered overnight unsecured rates in the UK — % per annum [Hull §4.1, p. 79].
- **EONIA (Euro Overnight Index Average)** — Average of brokered overnight unsecured rates in the euro zone — % per annum [Hull §4.1, p. 79].
- **Repo (Repurchase agreement) / Repo rate** — Secured borrowing arrangement where securities are sold and repurchased later at a slightly higher price; the implied interest rate is the repo rate (available as **overnight repo** or longer **term repo**) — % per annum [Hull §4.1, p. 79].

### 6. Common misconception and correction
- **Misconception:** "LIBOR is a risk-free interest rate because banks traditionally use it as the risk-free rate in derivatives pricing."
- **Correction:** LIBOR is *not* risk-free, because there is a small chance that an AA-rated financial institution will default on a short-term unsecured loan [Hull §4.1, p. 79]. It was traditionally used as a convenient *proxy* for the risk-free rate, whereas Treasury rates are treated as totally risk-free in a government's own currency [Hull §4.1, pp. 77, 79].

### 7. Connections
- **Backward:** Relies on Chapter 1's introduction to OTC derivatives and Chapter 3's finding that a hedged portfolio grows at the risk-free interest rate [Hull §3.5, p. 62; §4.1, p. 79].
- **Forward:** Chapter 6 examines Eurodollar futures (which trade on 3-month LIBOR) [Hull §6.3, p. 140]; Chapter 7 uses LIBOR as the floating reference rate in interest rate swaps [Hull §7.1, p. 153]; Chapter 9 revisits the "risk-free" rate choice, explaining why derivatives dealers shifted from LIBOR to OIS (overnight indexed swap) rates for collateralized transactions after the 2007 crisis [Hull §4.1, p. 79; Ch. 9, pp. 200–206]; Chapter 25 compares total return swaps to repos as low-credit-risk financing tools [Hull §25.7, p. 582].

### 8. Retrieval check
1. **Question:** Why is a repo rate generally slightly lower than the corresponding federal funds rate?
   **Answer:** A repo is a *secured* borrowing arrangement backed by securities (if the borrower defaults, the lender keeps the securities), so it involves very little credit risk compared with unsecured overnight borrowing in the federal funds market [Hull §4.1, p. 79].
2. **Question:** How does the BBA calculate a daily LIBOR fixing from the bank quotes it receives?
   **Answer:** It collects borrowing-rate estimates just prior to 11:00 a.m. (UK time), discards the top quarter and bottom quarter of the quotes for each currency and borrowing period, and averages the remaining quotes for publication at 11:30 a.m. (UK time) [Hull §4.1, p. 78].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Chapter 4, Section 4.1, pp. 77–79.
- **Printed numbers copied:**
  - `0.01%` per annum = 1 basis point (p. 77)
  - `10` currencies, `15` borrowing periods, `11:30 a.m.` (UK time), `11:00 a.m.` (UK time) (p. 78)
  - `6` basis points (`0.06%`), August `2007` to December `2008` (p. 79)

---

## 4.2 Measuring interest rates

### 1. Likely beginner question or confusion
"If a bank quotes an interest rate of 10% per year, doesn't \$100 always become \$110 after one year? Why does compounding frequency change the final dollar amount, and what on earth does 'continuous compounding' mean in practice?"

### 2. Plain-language explanation
Saying "the interest rate is 10% per annum" is incomplete until you specify *how often* interest is calculated and added to the balance—its **compounding frequency** [Hull §4.2, pp. 79–80]. If interest is compounded once a year (**annual compounding**), \$100 earns \$10 at year-end and becomes \$110.00 [Hull §4.2, p. 80]. If it is compounded twice a year (**semiannual compounding**), you earn 5% in the first 6 months (\$105), and then earn 5% on \$105 in the second 6 months, ending with \$110.25 [Hull §4.2, p. 80].

Hull compares compounding frequencies to units of distance like miles and kilometers: they are simply different units for measuring the same underlying rate of return [Hull §4.2, p. 80]. A 10% rate with semiannual compounding produces the exact same \$110.25 at year-end as a 10.25% rate with annual compounding, so the two rates are equivalent [Hull §4.2, p. 80].

If we keep increasing the compounding frequency—quarterly, monthly, weekly, daily—the year-end value edges slightly higher and approaches a mathematical limit as the number of compounding periods per year (\\(m\\)) goes to infinity [Hull §4.2, pp. 80–81]. That limit is **continuous compounding** [Hull §4.2, p. 81]. In practice, continuous compounding gives virtually the same result as daily compounding (to two decimal places, both turn \$100 at 10% into \$110.52 after one year) [Hull §4.2, p. 81]. Because it makes formulas far cleaner, Hull uses continuous compounding as the default unit throughout the book unless stated otherwise [Hull §4.2, p. 81].

### 3. Concrete intuitive example
Suppose you deposit \$100 for 1 year at a quoted rate of 10% per annum [Hull §4.2, p. 80]. Table 4.1 shows how your year-end balance changes solely because of the compounding frequency [Hull §4.2, p. 80]:
- Compounded once a year (\\(m = 1\\)): **\$110.00** [Hull §4.2, p. 80].
- Compounded every 6 months (\\(m = 2\\), 5% per 6 months): **\$110.25** [Hull §4.2, p. 80].
- Compounded every 3 months (\\(m = 4\\), 2.5% per 3 months): **\$110.38** [Hull §4.2, p. 80].
- Compounded monthly (\\(m = 12\\)): **\$110.47** [Hull §4.2, p. 80].
- Compounded weekly (\\(m = 52\\)): **\$110.51** [Hull §4.2, p. 80].
- Compounded daily (\\(m = 365\\)): **\$110.52** [Hull §4.2, p. 80].
- Compounded continuously (\\(m \to \infty\\)): **\$110.52** [Hull §4.2, p. 81].

### 4. Step-by-step mechanics, formulas and calculations

#### Table 4.1 (printed verbatim)
Effect of the compounding frequency on the value of \$100 at the end of 1 year when the interest rate is 10% per annum [Hull §4.2, p. 80]:

| Compounding frequency | Value of \$100 at end of year (\$) |
|---|---|
| Annually (\\(m = 1\\)) | 110.00 |
| Semiannually (\\(m = 2\\)) | 110.25 |
| Quarterly (\\(m = 4\\)) | 110.38 |
| Monthly (\\(m = 12\\)) | 110.47 |
| Weekly (\\(m = 52\\)) | 110.51 |
| Daily (\\(m = 365\\)) | 110.52 |

#### Formula 1: Terminal value with discrete compounding — Equation (4.1) [Hull §4.2, p. 80]
```latex
A \left(1 + \frac{R}{m}\right)^{mn}
```
Where:
- \$A\$: initial amount invested (currency, e.g., \$)
- \\(R\\): interest rate per annum (decimal per year, e.g., \\(0.10\\) for \\(10\%\\))
- \\(m\\): compounding frequency (number of compounding periods per year, dimensionless)
- \\(n\\): investment horizon (years)

*(Special case \\(m = 1\\): \\(A(1 + R)^n\\), where \\(R\\) is sometimes called the **equivalent annual interest rate** [Hull §4.2, p. 80].)*

#### Formula 2: Terminal value with continuous compounding — Equation (4.2) [Hull §4.2, p. 81]
```latex
A e^{Rn}
```
Where:
- \$A\$: initial amount invested (currency, e.g., \$)
- \\(e\\): base of the natural logarithm, approximately \\(2.71828\\) (dimensionless)
- \\(R\\): continuously compounded interest rate per annum (decimal per year)
- \\(n\\): investment horizon (years)

*(Discounting a future sum at a continuously compounded rate \\(R\\) for \\(n\\) years multiplies it by \\(e^{-Rn}\\) [Hull §4.2, p. 81].)*

#### Formulas 3 & 4: Converting between discrete and continuous compounding — Equations (4.3) and (4.4) [Hull §4.2, p. 81]
Equating terminal values \\(A e^{R_c n} = A \left(1 + \frac{R_m}{m}\right)^{mn}\\) gives \\(e^{R_c} = \left(1 + \frac{R_m}{m}\right)^m\\), which yields [Hull §4.2, p. 81]:

Equation (4.3) — discrete to continuous:
```latex
R_c = m \ln \left(1 + \frac{R_m}{m}\right)
```
Equation (4.4) — continuous to discrete:
```latex
R_m = m \left(e^{R_c / m} - 1\right)
```
Where:
- \\(R_c\\): equivalent interest rate with continuous compounding (decimal per year)
- \\(R_m\\): equivalent interest rate with compounding \\(m\\) times per annum (decimal per year)
- \\(m\\): compounding frequency (times per year)
- \\(\ln\\): natural logarithm function (inverse of \\(e^x\\))

#### Worked Example 4.1 [Hull §4.2, pp. 81–82]
- **Inputs:** Quoted rate \\(R_m = 0.1\\) (\\(10\%\\) per annum) with semiannual compounding (\\(m = 2\\)).
- **Step 1:** Substitute \\(m = 2\\) and \\(R_m = 0.1\\) into Equation (4.3):
  \\[R_c = 2 \ln\left(1 + \frac{0.1}{2}\right)\\]
- **Printed result:** \\(0.09758\\), or **\\(9.758\%\\) per annum** with continuous compounding.

#### Worked Example 4.2 [Hull §4.2, p. 82]
- **Inputs:** Lender quotes \\(R_c = 0.08\\) (\\(8\%\\) per annum) with continuous compounding; interest is paid quarterly (\\(m = 4\\)); loan principal is \\(\$1,000\\).
- **Step 1:** Substitute \\(m = 4\\) and \\(R_c = 0.08\\) into Equation (4.4):
  \\[R_m = 4\left(e^{0.08/4} - 1\right)\\]
- **Printed result (rate):** \\(0.0808\\), or **\\(8.08\%\\) per annum** with quarterly compounding.
- **Step 2 (quarterly payment):** On a \\(\$1,000\\) loan, \\(8.08\%\\) per year divided across \\(4\\) quarters gives \\(\$1,000 \times 0.0808 / 4 = \$20.20\\).
- **Printed result (payment):** **\$20.20** each quarter.

### 5. Terms, acronyms, symbols and units defined
- **Compounding frequency (\\(m\\))** — Number of times per year that interest is calculated and added to principal; defines the units of an interest rate — times per year [Hull §4.2, p. 80].
- **Equivalent annual interest rate** — An interest rate measured with annual compounding (\\(m = 1\\)) — % per annum [Hull §4.2, p. 80].
- **Continuous compounding** — The limit of compounding as the frequency \\(m\\) tends to infinity; sometimes called the **force of interest** by actuaries — % per annum [Hull §4.2, p. 81, fn. 3].
- **\$A\$** — Initial amount invested — currency (e.g., \$) [Hull §4.2, p. 80].
- **\\(n\\)** — Length of the investment period — years [Hull §4.2, p. 80].
- **\\(e\\)** — Mathematical constant, base of the natural logarithm, approximately \\(2.71828\\) — dimensionless [Hull §4.2, p. 81].
- **\\(\ln x\\)** — Natural logarithm function, the inverse of \\(e^x\\) (if \\(y = \ln x\\), then \\(x = e^y\\)) — dimensionless [Hull §4.2, p. 81].
- **\\(R_c\\)** — Continuously compounded interest rate — decimal (or %) per annum [Hull §4.2, p. 81].
- **\\(R_m\\)** — Equivalent interest rate compounded \\(m\\) times per annum — decimal (or %) per annum [Hull §4.2, p. 81].

### 6. Common misconception and correction
- **Misconception:** "Continuous compounding gives a dramatically higher return than daily or monthly compounding, or requires special financial instruments."
- **Correction:** Continuous compounding is simply a unit of measurement (like kilometers vs. miles), not a different investment return [Hull §4.2, p. 80]. Numerically, it is almost identical to daily compounding (\\(100\\) at \\(10\%\\) for 1 year gives \\(\$110.52\\) under both daily and continuous compounding to two decimal places) [Hull §4.2, p. 81].

### 7. Connections
- **Backward:** Measures the rates introduced in Section 4.1 (Treasury, LIBOR, fed funds, repo) on a consistent mathematical footing [Hull §4.1–4.2, pp. 77–81].
- **Forward:** Continuous compounding becomes the standard rate convention for zero rates and bond pricing (§4.3–4.4), bootstrapping (§4.5), forward rates (§4.6), FRA discounting (§4.7), duration (§4.8), forward and futures pricing (Chapter 5, including dividend yields in §5.6), and option pricing models such as Black–Scholes–Merton (Chapter 15) [Hull §4.2–4.8, pp. 81–94; §5.6, p. 111].

### 8. Retrieval check
1. **Question:** A bank quotes a rate of 10% per annum with semiannual compounding. What is the equivalent continuously compounded rate?
   **Answer:** Using Equation (4.3) with \\(m = 2\\) and \\(R_m = 0.1\\), \\(R_c = 2 \ln(1 + 0.1/2) = 0.09758\\), or \\(9.758\%\\) per annum [Hull §4.2, pp. 81–82].
2. **Question:** Why is continuous compounding slightly *lower* than an equivalent semiannually compounded rate (e.g., 9.758% vs. 10%)?
   **Answer:** Because continuous compounding compounds interest infinitely often, a smaller nominal rate (\\(9.758\%\\)) grows to the same year-end dollar amount as a larger rate (\\(10\%\\)) compounded only twice a year [Hull §4.2, pp. 80–82].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Chapter 4, Section 4.2, pp. 79–82.
- **Printed numbers copied:**
  - Table 4.1: `$100`, `1` year, `10%` per annum; `110.00` (\\(m=1\\)), `110.25` (\\(m=2\\)), `110.38` (\\(m=4\\)), `110.47` (\\(m=12\\)), `110.51` (\\(m=52\\)), `110.52` (\\(m=365\\)) (p. 80)
  - Text calculations: `$100 × 1.1 = $110`, `5%` every `6` months, `$100 × 1.05 × 1.05 = $110.25`, `2.5%` every `3` months, `$100 × 1.025^4 = $110.38`, `10.25%` annual = `10%` semiannual (p. 80)
  - Continuous compounding: `e ≈ 2.71828`, `A = 100`, `n = 1`, `R = 0.1`, `100e^{0.1} = $110.52` (p. 81)
  - Example 4.1: `10%` semiannual, `m = 2`, `R_m = 0.1`, `2 ln(1 + 0.1/2) = 0.09758`, `9.758%` (pp. 81–82)
  - Example 4.2: `8%` continuous, `m = 4`, `R_c = 0.08`, `4(e^{0.08/4} - 1) = 0.0808`, `8.08%`, `$1,000` loan, `$20.20` each quarter (p. 82)

## 4.3 Zero rates

### 1. Likely beginner question or confusion
"If a 5-year government bond pays a 6% coupon every year, isn't 6% the 5-year interest rate? Why do we need something called a 'zero rate'?"

### 2. Plain-language explanation
Imagine putting \$100 into a locked savings account for 5 years where you receive **no payments at all** along the way—all the interest and your original \$100 are paid to you in one lump sum at the end of year 5 [Hull §4.3, p. 82; 426]. The annual interest rate you earn on that pure, single-payout investment is the **5-year zero-coupon interest rate**, also called the **5-year spot rate**, **5-year zero rate**, or simply the **5-year zero** [Hull §4.3, p. 82; 426].

In real bond markets, most bonds are *not* pure zero-coupon investments [Hull §4.3, p. 82; 427]. A 5-year government bond with a 6% coupon pays you cash every 6 months before year 5 arrives [Hull §4.3, p. 82; 427]. Because you get some of your money back early, that 6% coupon bond's price reflects a mix of short-term and long-term rates rather than a single pure 5-year zero rate [Hull §4.3, p. 82; 427].

### 3. Concrete intuitive example
Suppose the **5-year zero rate** with continuous compounding is quoted as **5% per annum** [Hull §4.3, p. 82; 426]. If you invest **\$100** today for 5 years with no intermediate payments, your money grows to **\$128.40** at the end of 5 years [Hull §4.3, p. 82; 426, 427]. By contrast, if you buy a 5-year government bond that pays a **6% coupon**, its price does not by itself tell you the 5-year Treasury zero rate, because part of your return arrives as coupon payments prior to the end of year 5 [Hull §4.3, p. 82; 427].

### 4. Step-by-step mechanics, formulas and calculations
There are no numbered equations in Section 4.3 [Hull §4.3, p. 82; 426, 427]. Applying the continuous compounding growth formula from Section 4.2 to a pure zero-rate investment [Hull §4.2, p. 81; §4.3, p. 82; 422, 426, 427]:

```latex
A e^{Rn}
```
Where:
- \$A\$: initial amount invested (currency, e.g., \$)
- \$R\$: \\(n\\)-year continuously compounded zero rate (decimal per year)
- \$n\$: investment horizon (years)

**Worked example (from text) [Hull §4.3, p. 82; 426, 427]:**
- **Inputs:** Initial investment \\(A = \$100\\), maturity \\(n = 5\\) years, 5-year continuously compounded zero rate \\(R = 0.05\\) (5% per annum).
- **Calculation:**
  \\[100 e^{0.05 \times 5} = 128.40\\]
- **Printed result:** **\$128.40** realized at the end of 5 years, with no intermediate payments.

### 5. Terms, acronyms, symbols and units defined
- **\$n\$-year zero-coupon interest rate (zero rate / spot rate / \$n\$-year zero)** — The rate of interest earned on an investment that starts today and lasts for \$n\$ years, where all interest and principal are realized at the end of \$n\$ years with no intermediate payments — % per annum [Hull §4.3, p. 82; 426].
- **Coupon** — A periodic interest payment made to a bondholder prior to maturity — currency (e.g., \$) or % of principal per annum [Hull §4.3, p. 82; §4.4, p. 82; 427, 428].

### 6. Common misconception and correction
- **Misconception:** "The coupon rate on a 5-year government bond (e.g., 6%) is the 5-year Treasury zero rate."
- **Correction:** A coupon-bearing bond pays cash flows prior to maturity, so its price does not by itself determine the 5-year Treasury zero rate; zero rates must be extracted from coupon-bearing bond prices (as shown in Section 4.5) [Hull §4.3, p. 82; 427].

### 7. Connections
- **Backward:** Uses the continuous compounding convention (\\(A e^{Rn}\\)) from Section 4.2 and applies to the Treasury rates introduced in Section 4.1 [Hull §4.1–4.3, pp. 77–82; 421, 426].
- **Forward:** Zero rates are used immediately in Section 4.4 to price coupon-bearing bonds, in Section 4.5 to construct the Treasury zero curve via bootstrapping, in Section 4.6 to compute forward rates, and in Chapter 5 as the risk-free rate \$r\$ for pricing forward and futures contracts [Hull §4.4–4.6, pp. 82–88; §5.3, p. 106; 427, 433, 438, 476].

### 8. Retrieval check
1. **Question:** What is the defining feature of an \\(n\\)-year zero-coupon interest rate?
   **Answer:** All interest and principal are realized in a single payout at the end of \\(n\\) years, with no intermediate payments [Hull §4.3, p. 82; 426].
2. **Question:** If the 5-year zero rate (continuously compounded) is 5% per annum, what does \$100 grow to in 5 years?
   **Answer:** \\(100 e^{0.05 \times 5} = \$128.40\\) [Hull §4.3, p. 82; 426, 427].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Chapter 4, Section 4.3, p. 82.
- **Printed numbers copied:**
  - `5`-year zero rate, `5%` per annum, `$100`, `100 e^{0.05 × 5} = 128.40` (p. 82)
  - `5`-year government bond, `6%` coupon, year `5` (p. 82)

---

## 4.4 Bond pricing

### 1. Likely beginner question or confusion
"Why do bond traders talk about three different things—a bond's theoretical price, its bond yield, and its par yield? Aren't they all just saying what the bond is worth?"

### 2. Plain-language explanation
Most bonds pay periodic **coupons** along the way and repay the bond's **principal** (also called its **par value** or **face value**) at maturity [Hull §4.4, p. 82; 427]. To find a bond's **theoretical price**, you calculate the present value of every future cash flow [Hull §4.4, p. 82; 427]. Although traders sometimes discount every cash flow at a single rate, the more accurate method discounts each cash flow using the **zero rate** that matches that specific payment date [Hull §4.4, p. 82; 427].

Once you have a bond's market price, two summary rates are commonly quoted:
- **Bond yield:** The *single* discount rate that, when applied to all of the bond's cash flows, produces a present value equal to the bond's market price [Hull §4.4, p. 83; 429]. It is a convenient summary average of the zero rates, found by trial and error (or an iterative method like Newton–Raphson) [Hull §4.4, p. 83; 430, 432].
- **Par yield:** For a given maturity, the coupon rate that makes a bond's price equal to its par (principal) value [Hull §4.4, p. 83; 430]. Usually the bond is assumed to pay semiannual coupons [Hull §4.4, p. 83; 430].

### 3. Concrete intuitive example
Consider a **2-year Treasury bond** with a **\$100 principal** that pays a **6% per annum coupon semiannually**—meaning it pays **\$3** at 0.5, 1.0, and 1.5 years, and **\$103** (\$3 coupon + \$100 principal) at 2.0 years [Hull §4.4, pp. 82–83; 428, 429]. Using the Treasury zero rates in Table 4.2 (5.0%, 5.8%, 6.4%, and 6.8% continuously compounded), you discount each payment at its own maturity's zero rate and add them up to get a theoretical bond price of **\$98.39** [Hull §4.4, pp. 82–83; 428, 429].

If the market price is also **\$98.39**, the **bond yield** is the single continuously compounded rate \\(y = 6.76\%\\) that discounts all four cash flows to \$98.39 [Hull §4.4, p. 83; 429, 430]. Meanwhile, if you wanted a 2-year bond to sell for exactly its **par value of \$100** under those same zero rates, its coupon rate—the **2-year par yield**—would have to be **6.87% per annum** (with semiannual compounding) [Hull §4.4, p. 83; 430, 431].

### 4. Step-by-step mechanics, formulas and calculations

#### Table 4.2 (printed verbatim)
Treasury zero rates [Hull §4.4, p. 82; 428]:

| Maturity (years) | Zero rate (%) (continuously compounded) |
|---|---|
| 0.5 | 5.0 |
| 1.0 | 5.8 |
| 1.5 | 6.4 |
| 2.0 | 6.8 |

#### Calculation 1: Theoretical bond price (worked example) [Hull §4.4, pp. 82–83; 428, 429]
- **Inputs:** 2-year Treasury bond, principal = \\(\$100\\), coupon = \\(6\%\\) per annum paid semiannually (\\(\$3\\) every 6 months); zero rates from Table 4.2: \\(5.0\%\\) (0.5 yr), \\(5.8\%\\) (1.0 yr), \\(6.4\%\\) (1.5 yr), \\(6.8\%\\) (2.0 yr).
- **Step 1:** Discount each cash flow using the zero rate for its maturity:
  \\[3e^{-0.05 \times 0.5} + 3e^{-0.058 \times 1.0} + 3e^{-0.064 \times 1.5} + 103e^{-0.068 \times 2.0} = 98.39\\]
- **Printed result:** **\$98.39**

#### Calculation 2: Bond yield (worked example) [Hull §4.4, p. 83; 429, 430, 432]
- **Inputs:** Market price = \\(\$98.39\\), cash flows = \\(\$3\\) at 0.5, 1.0, 1.5 years and \\(\$103\\) at 2.0 years.
- **Equation to solve for single continuously compounded yield \\(y\\):**
  \\[3e^{-y \times 0.5} + 3e^{-y \times 1.0} + 3e^{-y \times 1.5} + 103e^{-y \times 2.0} = 98.39\\]
- **Method:** Iterative ("trial and error") procedure (such as the Newton–Raphson method: \\(y_{i+1} = y_i - f(y_i)/f'(y_i)\\) for \\(f(y) = 0\\)) [Hull §4.4, p. 83, fn. 4; 430, 432].
- **Printed result:** **\\(y = 6.76\%\\)**

#### Calculation 3: Par yield (worked example & general formula) [Hull §4.4, pp. 83–84; 430–433]
- **Inputs (2-year bond):** Par value = \\(100\\), semiannual coupon = \\(c\\) per annum (\\(c/2\\) per 6 months), zero rates from Table 4.2.
- **Step 1 (Direct equation):**
  \\[\frac{c}{2}e^{-0.05 \times 0.5} + \frac{c}{2}e^{-0.058 \times 1.0} + \frac{c}{2}e^{-0.064 \times 1.5} + \left(100 + \frac{c}{2}\right)e^{-0.068 \times 2.0} = 100\\]
- **Printed result:** **\\(c = 6.87\\)**, so the 2-year par yield is **6.87% per annum** (semiannual compounding), or **6.75% per annum** with continuous compounding [Hull §4.4, p. 83; 431].

- **General Par Yield Formula (unnumbered in book) [Hull §4.4, pp. 83–84; 431, 432]:**
  Setting par value equal to the present value of coupons plus principal gives \\(100 = A\frac{c}{m} + 100d\\), which solves to:
```latex
c = \frac{(100 - 100d)m}{A}
```
Where:
- \$c\$: par yield (coupon rate per annum that makes the bond price equal to 100, in % per annum when principal is 100)
- \$d\$: present value of \$1 received at the maturity of the bond (dollars)
- \$A\$: value of an annuity that pays \$1 on each coupon payment date (dollars)
- \$m\$: number of coupon payments per year (times per year)

- **Step 2 (Verification with general formula) [Hull §4.4, p. 84; 432, 433]:**
  - \\(m = 2\\)
  - \\(d = e^{-0.068 \times 2} = 0.87284\\)
  - \\(A = e^{-0.05 \times 0.5} + e^{-0.058 \times 1.0} + e^{-0.064 \times 1.5} + e^{-0.068 \times 2.0} = 3.70027\\)
  - Substituting into \\(c = \frac{(100 - 100d)m}{A}\\) confirms **6.87% per annum** [Hull §4.4, p. 84; 432, 433].

### 5. Terms, acronyms, symbols and units defined
- **Principal (par value / face value)** — The amount paid to the bondholder at the end of the bond's life — currency (e.g., \$100) [Hull §4.4, p. 82; 427].
- **Theoretical price of a bond** — Present value of all cash flows received by the bondholder, calculated accurately by discounting each cash flow at the zero rate for its maturity — currency (e.g., \$) [Hull §4.4, p. 82; 427].
- **Bond yield (\$y\$)** — The single discount rate that, when applied to all cash flows of a bond, sets the present value equal to the bond's market price — % per annum [Hull §4.4, p. 83; 429].
- **Par yield (\$c\$)** — The coupon rate for a given bond maturity that causes the bond price to equal its par (principal) value — % per annum [Hull §4.4, p. 83; 430].
- **\$d\$** — Present value of \$1 received at the maturity of the bond — dollars [Hull §4.4, p. 83; 431].
- **\$A\$** — Value of an annuity that pays \$1 on each coupon payment date — dollars [Hull §4.4, p. 83; 431].
- **\$m\$** — Number of coupon payments per year — times per year [Hull §4.4, p. 84; 431, 432].

### 6. Common misconception and correction
- **Misconception:** "To price a bond accurately, you discount all of its cash flows at the same rate (its yield)."
- **Correction:** Discounting all cash flows at a single rate (the bond's yield) is a shortcut that summarizes the market price; the more accurate approach for calculating a bond's theoretical price is to discount each cash flow at the *different* zero rate corresponding to that cash flow's maturity [Hull §4.4, pp. 82–83; 427, 429].

### 7. Connections
- **Backward:** Uses the zero rates defined in Section 4.3 and the continuous discounting factor \\(e^{-Rn}\\) from Section 4.2 [Hull §4.2–4.4, pp. 81–83; 422, 426, 427].
- **Forward:** Section 4.5 reverses this bond-pricing logic (using observed bond prices to bootstrap unknown zero rates) [Hull §4.5, pp. 84–85; 433]; Section 4.8 uses the bond yield equation to define and compute duration [Hull §4.8, pp. 91–92; 452]; Chapter 7 uses par yields to interpret swap rates and bootstrap the LIBOR/swap zero curve [Hull §7.6, pp. 163–164; 547].

### 8. Retrieval check
1. **Question:** How does calculating a bond's theoretical price differ from using its bond yield?
   **Answer:** Theoretical pricing discounts each cash flow at the specific zero rate for that cash flow's maturity, whereas bond yield is the single discount rate applied to *all* cash flows that equates their present value to the bond's market price [Hull §4.4, pp. 82–83; 427, 429].
2. **Question:** What is the par yield of a 2-year bond, and what compounding frequency does it normally have?
   **Answer:** It is the coupon rate that makes the bond's price equal its par value, and it normally has semiannual compounding because coupons are usually assumed to be paid every 6 months [Hull §4.4, p. 83; 430, 431].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Chapter 4, Section 4.4, pp. 82–84.
- **Printed numbers copied:**
  - Table 4.2: `0.5` yr = `5.0%`, `1.0` yr = `5.8%`, `1.5` yr = `6.4%`, `2.0` yr = `6.8%` (p. 82)
  - Theoretical bond price: `2`-year bond, `$100` principal, `6%` per annum semiannually, `$3` coupons, `6` months, `1` year, `3e^{-0.05×0.5} + 3e^{-0.058×1.0} + 3e^{-0.064×1.5} + 103e^{-0.068×2.0} = 98.39`, `$98.39` (pp. 82–83)
  - Bond yield: `y = 6.76%` (p. 83)
  - Par yield: `100`, `c = 6.87`, `6.87%` per annum (semiannual), `6.75%` per annum (continuous), `m = 2`, `d = e^{-0.068×2} = 0.87284`, `A = 3.70027` (pp. 83–84)

## 4.5 Determining Treasury zero rates

### 1. Likely beginner question or confusion
"If we need zero rates to price bonds accurately, where do those zero rates come from in the first place when most government bonds pay coupons?"

### 2. Plain-language explanation
In practice, there are two main ways to determine Treasury zero rates [Hull §4.5, p. 84]. First, traders can observe the yields on **strips**—zero-coupon bonds synthetically created when traders sell the individual coupon payments on a Treasury bond separately from its principal [Hull §4.5, p. 84]. Second, analysts can extract zero rates directly from the market prices of Treasury bills and coupon-bearing Treasury bonds using a step-by-step technique called the **bootstrap method** [Hull §4.5, p. 84].

The bootstrap method works like climbing a ladder one rung at a time [Hull §4.5, pp. 84–85]. You start with short-term bonds that pay no coupons (Treasury bills), where the zero rate can be solved directly from the bond's price and maturity [Hull §4.5, p. 84]. Once you know the short-term zero rates, you move to the next shortest coupon-bearing bond [Hull §4.5, pp. 84–85]. You discount its early coupon payments using the zero rates you already found, subtract those present values from the bond's price, and solve for the one remaining unknown zero rate at the bond's maturity [Hull §4.5, pp. 84–85]. Repeating this for progressively longer maturities produces a set of zero rates, which can be plotted against maturity to form the **zero curve** [Hull §4.5, p. 85]. Between the bootstrapped maturity points, the zero curve is commonly assumed to be linear, and horizontal before the first point and beyond the last point [Hull §4.5, p. 85]. When real-world bonds do not mature on exact intervals (such as 1.5, 2.0, and 2.5 years), analysts often interpolate between bond prices first before bootstrapping [Hull §4.5, pp. 85–86].

### 3. Concrete intuitive example
Suppose you have market prices for five Treasury bonds (Table 4.3): three short-term bonds (maturing in 0.25, 0.50, and 1.00 years) that pay no coupons, a 1.50-year bond paying an \$8 annual coupon (\$4 every 6 months) selling for \$96.0, and a 2.00-year bond paying a \$12 annual coupon (\$6 every 6 months) selling for \$101.6 [Hull §4.5, p. 84]. Because the first three bonds have only one payout at maturity, their zero rates are solved directly: 10.127% (0.25-year), 10.469% (0.50-year), and 10.536% (1.00-year) [Hull §4.5, p. 84]. Next, for the 1.5-year bond, you already know how to discount its 6-month (\$4 at 10.469%) and 1-year (\$4 at 10.536%) coupons, leaving only the 1.5-year zero rate as an unknown—which solves to 10.681% [Hull §4.5, pp. 84–85]. Finally, using the 0.5-, 1.0-, and 1.5-year zero rates to discount the first three \$6 coupons of the 2-year bond, you solve for the 2-year zero rate as 10.808% [Hull §4.5, p. 85].

### 4. Step-by-step mechanics, formulas and calculations

#### Table 4.3 (printed verbatim)
Data for bootstrap method [Hull §4.5, p. 84]:

| Bond principal (\$) | Time to maturity (years) | Annual coupon* (\$) | Bond price (\$) |
|---|---|---|---|
| 100 | 0.25 | 0 | 97.5 |
| 100 | 0.50 | 0 | 94.9 |
| 100 | 1.00 | 0 | 90.0 |
| 100 | 1.50 | 8 | 96.0 |
| 100 | 2.00 | 12 | 101.6 |

*\* Half the stated coupon is assumed to be paid every 6 months [Hull §4.5, p. 84].*

#### Formulas (no numbered equations in Section 4.5; equations used in the worked bootstrap example) [Hull §4.5, pp. 84–85]
For a zero-coupon bond turning an initial investment (bond price) \\(B\\) into principal \\(100\\) at maturity \\(n\\):
```latex
100 = B e^{Rn}
```
Where:
- \\(B\\): current market price of the zero-coupon bond (dollars)
- \\(R\\): continuously compounded \\(n\\)-year zero rate (decimal per year)
- \\(n\\): time to maturity (years)

For a coupon-bearing bond with semiannual coupons \\(c/2\\) and final payment \\(100 + c/2\\) at maturity \\(T_k\\):
```latex
\sum_{i=1}^{k-1} \frac{c}{2} e^{-R_i t_i} + \left(100 + \frac{c}{2}\right) e^{-R T_k} = B
```
Where:
- \\(c\\): annual coupon amount (dollars per year)
- \\(R_i\\): previously bootstrapped continuously compounded zero rate for coupon date \\(t_i\\) (decimal per year)
- \\(t_i\\): time to each earlier coupon payment (years)
- \\(R\\): unknown continuously compounded zero rate for maturity \\(T_k\\) (decimal per year)
- \\(T_k\\): time to maturity of the bond (years)
- \\(B\\): current market price of the bond (dollars)

#### Worked Example: Bootstrapping Table 4.3 [Hull §4.5, pp. 84–85]
1. **3-month (0.25-year) zero rate:**
   - Inputs: \\(B = 97.5\\), \\(n = 0.25\\), principal \\(= 100\\).
   - Calculation: \\(100 = 97.5 e^{R \times 0.25}\\).
   - Printed result: **10.127% per annum** [Hull §4.5, p. 84].
2. **6-month (0.50-year) zero rate:**
   - Inputs: \\(B = 94.9\\), \\(n = 0.5\\), principal \\(= 100\\).
   - Calculation: \\(100 = 94.9 e^{R \times 0.5}\\).
   - Printed result: **10.469% per annum** [Hull §4.5, p. 84].
3. **1-year (1.00-year) zero rate:**
   - Inputs: \\(B = 90.0\\), \\(n = 1.0\\), principal \\(= 100\\).
   - Calculation: \\(100 = 90 e^{R \times 1.0}\\).
   - Printed result: **10.536% per annum** [Hull §4.5, p. 84].
4. **1.5-year zero rate:**
   - Inputs: Bond price \\(= \$96\\), maturity \\(= 1.5\\) years, annual coupon \\(= \$8\\) (cash flows: \\(\$4\\) at 6 months, \\(\$4\\) at 1 year, \\(\$104\\) at 1.5 years), 6-month zero rate \\(= 10.469\%\\), 1-year zero rate \\(= 10.536\%\\) [Hull §4.5, pp. 84–85].
   - Step 1: Set present value of cash flows equal to bond price:
     \\[4e^{-0.10469 \times 0.5} + 4e^{-0.10536 \times 1.0} + 104e^{-R \times 1.5} = 96\\]
   - Step 2: Isolate the unknown exponential term:
     \\[e^{-1.5R} = 0.85196\\]
   - Step 3: Take natural logarithms and divide by \\(1.5\\):
     \\[R = -\ln(0.85196) / 1.5 = 0.10681\\]
   - Printed result: **10.681%** [Hull §4.5, p. 85].
5. **2-year zero rate:**
   - Inputs: Bond price \\(= \$101.6\\), maturity \\(= 2.0\\) years, annual coupon \\(= \$12\\) (cash flows: \\(\$6\\) at 0.5, 1.0, 1.5 years, \\(\$106\\) at 2.0 years), zero rates \\(10.469\%\\) (0.5 yr), \\(10.536\%\\) (1.0 yr), \\(10.681\%\\) (1.5 yr) [Hull §4.5, pp. 84–85].
   - Step 1: Set present value of cash flows equal to bond price:
     \\[6e^{-0.10469 \times 0.5} + 6e^{-0.10536 \times 1.0} + 6e^{-0.10681 \times 1.5} + 106e^{-R \times 2.0} = 101.6\\]
   - Printed result: **\\(R = 0.10808\\), or 10.808%** [Hull §4.5, p. 85].

#### Table 4.4 (printed verbatim)
Continuously compounded zero rates determined from data in Table 4.3 [Hull §4.5, p. 85]:

| Maturity (years) | Zero rate (%) (continuously compounded) |
|---|---|
| 0.25 | 10.127 |
| 0.50 | 10.469 |
| 1.00 | 10.536 |
| 1.50 | 10.681 |
| 2.00 | 10.808 |

#### Linear Interpolation Examples (from text)
- **Zero-curve interpolation:** Assuming the zero curve is linear between bootstrapped points, the 1.25-year zero rate is \\(0.5 \times 10.536 + 0.5 \times 10.681 = 10.6085\%\\) [Hull §4.5, p. 85].
- **Bond-price interpolation:** If a 2.3-year bond with a coupon of 6% sells for 98 and a 2.7-year bond with a coupon of 6.5% sells for 99, it might be assumed that a 2.5-year bond with a coupon of 6.25% sells for 98.5 [Hull §4.5, p. 86].

### 5. Terms, acronyms, symbols and units defined
- **Strips** — Zero-coupon bonds synthetically created by traders when they sell the coupons on a Treasury bond separately from the principal [Hull §4.5, p. 84].
- **Bootstrap method** — A step-by-step procedure for calculating the zero-coupon yield curve from market data by starting with short-term instruments and moving progressively to longer-term instruments so that the zero rates at each stage are consistent with instrument prices [Hull §4.5, p. 84; Summary, p. 98].
- **Zero curve** — A chart showing the zero rate as a function of maturity (Figure 4.1) — % per annum vs. years [Hull §4.5, p. 85].

### 6. Common misconception and correction
- **Misconception:** "To bootstrap a 2-year zero rate from a 2-year coupon bond, you need to know the exact 0.5-, 1.0-, and 1.5-year *coupon* rates, or you can just average the bond's yield."
- **Correction:** You must discount each intermediate coupon payment using the previously bootstrapped *zero rates* for those exact payment dates, so that the 2-year zero rate is the unique rate consistent with all earlier zero rates and the observed bond price [Hull §4.5, pp. 84–85].

### 7. Connections
- **Backward:** Relies on the definition of zero rates (§4.3), continuous discounting (\\(e^{-Rn}\\), §4.2), and the theoretical bond pricing equation (§4.4) [Hull §4.2–4.5, pp. 81–85].
- **Forward:** Section 4.6 uses the resulting zero curve to compute forward rates [Hull §4.6, pp. 86–88]; Chapter 6 extends the bootstrap idea using Eurodollar futures [Hull §6.3, p. 143]; Chapter 7 adapts the bootstrap method to swap rates to build the LIBOR/swap zero curve [Hull §7.6, pp. 163–164]; Chapter 9 adapts it to build the OIS zero curve [Hull §9.2, pp. 202–203]; Chapter 24 uses an analogous bootstrap approach to extract hazard rates from corporate bond prices [Hull §24.4, p. 550].

### 8. Retrieval check
1. **Question:** Why do we start the bootstrap method with zero-coupon bonds (such as Treasury bills) before moving to coupon-bearing bonds?
   **Answer:** Because zero-coupon bonds have only a single cash flow at maturity, their zero rates can be calculated directly from their prices; those short-term zero rates are then needed to discount the early coupons of longer-term coupon-bearing bonds [Hull §4.5, pp. 84–85].
2. **Question:** According to Hull, what are the standard assumptions made about the shape of the zero curve between and outside the bootstrapped maturity points?
   **Answer:** The zero curve is commonly assumed to be linear between the bootstrapped points, horizontal prior to the first point, and horizontal beyond the last point [Hull §4.5, p. 85].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Chapter 4, Section 4.5, pp. 84–86 (and Summary, p. 98).
- **Printed numbers copied:**
  - Table 4.3: Principal `100` for all five bonds; maturities `0.25`, `0.50`, `1.00`, `1.50`, `2.00` years; annual coupons `0`, `0`, `0`, `8`, `12` dollars; bond prices `97.5`, `94.9`, `90.0`, `96.0`, `101.6` dollars (p. 84)
  - Zero rate calculations: `100 = 97.5e^{R×0.25}` → `10.127%`; `100 = 94.9e^{R×0.5}` → `10.469%`; `100 = 90e^{R×1.0}` → `10.536%` (p. 84)
  - 1.5-year bond: `$4` at `6` months, `$4` at `1` year, `$104` at `1.5` years; `$96`; `4e^{-0.10469×0.5} + 4e^{-0.10536×1.0} + 104e^{-R×1.5} = 96`; `e^{-1.5R} = 0.85196`; `R = -ln(0.85196)/1.5 = 0.10681` (`10.681%`) (pp. 84–85)
  - 2-year bond: `6e^{-0.10469×0.5} + 6e^{-0.10536×1.0} + 6e^{-0.10681×1.5} + 106e^{-R×2.0} = 101.6`; `R = 0.10808` (`10.808%`) (p. 85)
  - Table 4.4: `0.25` yr = `10.127%`, `0.50` yr = `10.469%`, `1.00` yr = `10.536%`, `1.50` yr = `10.681%`, `2.00` yr = `10.808%` (p. 85)
  - Interpolation: `1.25`-year zero rate = `0.5 × 10.536 + 0.5 × 10.681 = 10.6085%` (p. 85); `2.3`-year `6%` bond at `98`, `2.7`-year `6.5%` bond at `99`, `2.5`-year `6.25%` bond at `98.5` (p. 86).

---

## 4.6 Forward rates

### 1. Likely beginner question or confusion
"If today's 1-year zero rate is 3% and 2-year zero rate is 4%, what rate is the market implying for *just* the second year—between Year 1 and Year 2—and why isn't it 4%?"

### 2. Plain-language explanation
**Forward interest rates** are the future interest rates for future periods of time implied by today's zero rates [Hull §4.6, p. 86]. Suppose a 1-year investment earns 3% per annum and a 2-year investment earns 4% per annum (both continuously compounded) [Hull §4.6, p. 86]. For a 2-year investment to average 4% per year when the first year only earns 3%, the second year has to "catch up" by earning **5%** [Hull §4.6, p. 86]. That 5% rate—covering the period from the end of Year 1 to the end of Year 2—is the **forward rate** for Year 2 [Hull §4.6, p. 86].

When rates are continuously compounded, combining rates over consecutive periods works like taking a weighted average over time [Hull §4.6, p. 86]. Because of this, whenever the zero curve is **upward sloping** (longer zero rates are higher than shorter zero rates), the forward rate for a future period ending at \\(T_2\\) must be *above* the \\(T_2\\) zero rate to pull the average up [Hull §4.6, p. 87]. Conversely, when the zero curve is **downward sloping**, the forward rate is *below* the \\(T_2\\) zero rate [Hull §4.6, p. 87].

If we shrink the future time interval \\([T_1, T_2]\\) down to an infinitesimally short moment starting at time \\(T\\), we get the **instantaneous forward rate** for maturity \\(T\\) [Hull §4.6, p. 87]. Importantly, forward rates are not just theoretical numbers: a large financial institution that can borrow and lend at today's zero rates can actually **lock in** those forward rates by borrowing for one maturity and investing for another [Hull §4.6, p. 87].

### 3. Concrete intuitive example
Using the zero rates in Table 4.5, suppose a large financial institution can borrow or lend \$100 at 3% for 1 year and 4% for 2 years [Hull §4.6, pp. 86–87].
- If it **borrows \$100 at 3% for 1 year** and **invests \$100 at 4% for 2 years**, it has a cash outflow of \\(100e^{0.03 \times 1} = \$103.05\\) at the end of Year 1 and a cash inflow of \\(100e^{0.04 \times 2} = \$108.33\\) at the end of Year 2 [Hull §4.6, p. 87]. Because \\(108.33 = 103.05e^{0.05}\\), the institution has locked in a **5%** return on \$103.05 during the second year—exactly the Year-2 forward rate [Hull §4.6, p. 87].
- Similarly, if it **borrows \$100 for 4 years at 5%** and **invests \$100 for 3 years at 4.6%**, it receives \\(100e^{0.046 \times 3} = \$114.80\\) at the end of Year 3 and repays \\(100e^{0.05 \times 4} = \$122.14\\) at the end of Year 4 [Hull §4.6, p. 87]. Since \\(122.14 = 114.80e^{0.062}\\), it has locked in borrowing for the fourth year at the **6.2%** forward rate [Hull §4.6, p. 87].

### 4. Step-by-step mechanics, formulas and calculations

#### Table 4.5 (printed verbatim)
Calculation of forward rates [Hull §4.6, p. 87]:

| Year (\\(n\\)) | Zero rate for an \\(n\\)-year investment (% per annum) | Forward rate for \\(n\\)th year (% per annum) |
|---|---|---|
| 1 | 3.0 | |
| 2 | 4.0 | 5.0 |
| 3 | 4.6 | 5.8 |
| 4 | 5.0 | 6.2 |
| 5 | 5.3 | 6.5 |

#### Formula 1: Forward interest rate — Equation (4.5) [Hull §4.6, p. 87]
```latex
R_F = \frac{R_2 T_2 - R_1 T_1}{T_2 - T_1}
```
Where:
- \\(R_F\\): continuously compounded forward interest rate for the period between \\(T_1\\) and \\(T_2\\) (decimal per year)
- \\(R_1\\): continuously compounded zero rate for maturity \\(T_1\\) (decimal per year)
- \\(R_2\\): continuously compounded zero rate for maturity \\(T_2\\) (decimal per year)
- \\(T_1\\): start time of the forward period (years)
- \\(T_2\\): end time of the forward period (years, with \\(T_2 > T_1\\))

#### Formula 2: Rewritten forward interest rate — Equation (4.6) [Hull §4.6, p. 87]
```latex
R_F = R_2 + (R_2 - R_1)\frac{T_1}{T_2 - T_1}
```
Where:
- \\(R_F, R_1, R_2, T_1, T_2\\): same meanings and units as in Equation (4.5).

#### Formula 3: Instantaneous forward rate (unnumbered in book) [Hull §4.6, pp. 87–88]
Taking the limit as \\(T_2 \to T_1 = T\\) in Equation (4.6):
```latex
R_F = R + T\frac{\partial R}{\partial T}
```
Or, expressed in terms of the zero-coupon bond price \\(P(0, T) = e^{-RT}\\):
```latex
R_F = -\frac{\partial}{\partial T}\ln P(0, T)
```
Where:
- \\(R_F\\): instantaneous forward rate for maturity \\(T\\) (applicable to a very short future period beginning at \\(T\\), decimal per year)
- \\(R\\): continuously compounded zero rate for maturity \\(T\\) (decimal per year)
- \\(T\\): future time / maturity (years)
- \\(P(0, T)\\): price at time 0 of a zero-coupon bond paying \$1 at time \\(T\\) (dollars)

#### Worked Calculations from Table 4.5 [Hull §4.6, pp. 86–87]
- **Year 2 forward rate:**
  - Inputs: \\(T_1 = 1\\), \\(T_2 = 2\\), \\(R_1 = 0.03\\), \\(R_2 = 0.04\\).
  - Verification with \$100 invested: \\(100e^{0.03 \times 1} e^{0.05 \times 1} = \$108.33\\), matching \\(100e^{0.04 \times 2} = \$108.33\\) [Hull §4.6, p. 86].
  - Printed result: **5.0% per annum** [Hull §4.6, pp. 86–87].
- **Year 3 forward rate:**
  - Inputs: 2-year zero rate \\(= 4\%\\) per annum, 3-year zero rate \\(= 4.6\%\\) per annum.
  - Printed result: **5.8% per annum** [Hull §4.6, pp. 86–87].
- **Year 4 forward rate (using Equation 4.5):**
  - Inputs: \\(T_1 = 3\\), \\(T_2 = 4\\), \\(R_1 = 0.046\\), \\(R_2 = 0.05\\).
  - Calculation: \\(R_F = \frac{0.05 \times 4 - 0.046 \times 3}{4 - 3} = 0.062\\).
  - Printed result: **\\(R_F = 0.062\\) (6.2% per annum)** [Hull §4.6, p. 87].
- **Year 5 forward rate:**
  - Printed result in Table 4.5: **6.5% per annum** [Hull §4.6, p. 87].

### 5. Terms, acronyms, symbols and units defined
- **Forward interest rate (\\(R_F\\))** — The future rate of interest implied by current zero rates for a period of time in the future (between \\(T_1\\) and \\(T_2\\)) — decimal (or %) per annum [Hull §4.6, pp. 86–87].
- **Instantaneous forward rate** — The forward rate applicable to a very short future time period beginning at time \\(T\\), obtained as \\(T_2 \to T_1\\) — decimal (or %) per annum [Hull §4.6, p. 87].
- **\\(P(0, T)\\)** — Price today (time 0) of a zero-coupon bond maturing at time \\(T\\), equal to \\(e^{-RT}\\) — dollars (per \$1 face value) [Hull §4.6, p. 87].
- **Yield curve play** — A trading strategy (such as borrowing short-term and rolling over to fund a long-term investment) speculating that future interest rates will differ from today's forward rates (Business Snapshot 4.1) [Hull §4.6, p. 88].

### 6. Common misconception and correction
- **Misconception:** "The forward rate for Year 2 is just the market's guaranteed forecast of next year's interest rate, and if the zero curve is upward sloping, the forward rate lies *between* the 1-year and 2-year zero rates."
- **Correction:** When the zero curve is upward sloping (\\(R_2 > R_1\\)), Equation (4.6) shows that \\(R_F > R_2\\)—the forward rate is *higher* than the 2-year zero rate (not between \\(R_1\\) and \\(R_2\\)) [Hull §4.6, p. 87]. Also, whether forward rates equal expected future spot rates depends on the term structure theory (discussed in §4.10) [Hull §4.10, pp. 96–98].

### 7. Connections
- **Backward:** Uses the continuously compounded zero rates from Sections 4.2, 4.3, and 4.5 [Hull §4.2–4.6, pp. 80–87].
- **Forward:** Section 4.7 uses forward rates to structure and value Forward Rate Agreements (FRAs) [Hull §4.7, pp. 88–90]; Section 4.10 relates forward rates to expected future zero rates under term structure theories [Hull §4.10, pp. 96–98]; Chapter 6 rearranges Equation (4.5) into Equation (6.4) to extend the LIBOR zero curve using Eurodollar futures [Hull §6.3, p. 143]; Chapter 7 uses Equation (4.5) to value interest rate swaps as portfolios of FRAs [Hull §7.7, p. 167]; Chapters 31 and 32 build short-rate and HJM/LMM term structure models directly on instantaneous and discrete forward rates [Hull §31.3, p. 714; §32.1–32.2, pp. 740–745].

### 8. Retrieval check
1. **Question:** If the 3-year continuously compounded zero rate is 4.6% and the 4-year continuously compounded zero rate is 5.0%, what is the continuously compounded forward rate for Year 4?
   **Answer:** Using Equation (4.5), \\(R_F = (0.05 \times 4 - 0.046 \times 3)/(4 - 3) = 0.062\\), or 6.2% per annum [Hull §4.6, p. 87].
2. **Question:** If the zero curve is upward sloping between \\(T_1\\) and \\(T_2\\), is the forward rate \\(R_F\\) greater than or less than the \\(T_2\\) zero rate \\(R_2\\)?
   **Answer:** Greater than \\(R_2\\) (\\(R_F > R_2\\)), because \\(R_F = R_2 + (R_2 - R_1)T_1/(T_2 - T_1)\\) and \\(R_2 - R_1 > 0\\) [Hull §4.6, p. 87].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Chapter 4, Section 4.6, pp. 86–88.
- **Printed numbers copied:**
  - Table 4.5: Year `1` zero `3.0%`; Year `2` zero `4.0%`, forward `5.0%`; Year `3` zero `4.6%`, forward `5.8%`; Year `4` zero `5.0%`, forward `6.2%`; Year `5` zero `5.3%`, forward `6.5%` (p. 87)
  - Text examples: `$100`, `100e^{0.03×1} = $103.05`, `100e^{0.04×2} = $108.33`, `100e^{0.03×1}e^{0.05×1} = $108.33` (p. 86); `T_1 = 3`, `T_2 = 4`, `R_1 = 0.046`, `R_2 = 0.05`, `R_F = 0.062` (p. 87); `108.33 = 103.05e^{0.05}`, `100e^{0.046×3} = $114.80`, `100e^{0.05×4} = $122.14`, `122.14 = 114.80e^{0.062}` (p. 87)
  - Business Snapshot 4.1: `5.3%`, `3%`, `2.3%` per year, `5%`, `5.8%`, `6.2%`, `6.5%` (p. 88).

## 4.7 Forward rate agreements

### 1. Likely beginner question or confusion
"If a forward rate is just a number implied by today's zero curve, how can a company actually use it to lock in a future borrowing or lending rate—and why does a contract worth zero at the start end up having a positive or negative dollar value later?"

### 2. Plain-language explanation
Imagine a company knows it will need to borrow or lend \$100 million for 3 months starting 3 years from today, and it does not want to gamble on where market interest rates will be in 3 years [Hull §4.7, p. 88]. A **forward rate agreement (FRA)** is an over-the-counter (OTC) contract designed to fix the interest rate that will apply to borrowing or lending a specified principal during a future period of time [Hull §4.7, p. 88]. The usual assumption underlying the contract is that the borrowing or lending would normally be done at **LIBOR** [Hull §4.7, p. 88].

Rather than waiting to see if the borrower or lender actually hands over the \$100 million loan, an FRA simply settles the *interest rate difference* [Hull §4.7, pp. 88–89]. If the agreed fixed rate ends up higher than the actual LIBOR rate for that future period, the borrower pays the lender the difference applied to the principal; if actual LIBOR is higher than the fixed rate, the lender pays the borrower [Hull §4.7, pp. 88–89]. Equivalently, an FRA is an agreement where one party receives interest on the principal at the fixed rate and pays realized LIBOR, while the other party pays fixed and receives LIBOR [Hull §4.7, p. 89]. Because interest is set at the start of the future period (\\(T_1\\)) and paid at the end (\\(T_2\\)), the payoff occurs at \\(T_2\\), though FRAs are usually settled at \\(T_1\\) by paying the discounted present value of that \\(T_2\\) payoff [Hull §4.7, p. 89].

For FRAs, Hull departs from continuous compounding and measures the fixed, forward, and realized LIBOR rates with a compounding frequency matching the length of the contract's period (for example, semiannual compounding for a 6-month period, or quarterly compounding for a 3-month period), corresponding to usual market practice [Hull §4.7, p. 89]. When an FRA is first entered into, the fixed rate is set equal to today's **forward LIBOR rate** for that future period, so the contract has zero value to each side [Hull §4.7, p. 89]. As time passes and interest rates change, the contract gains or loses **mark-to-market (MTM)** value [Hull §4.7, p. 89]. Valuing an FRA comes down to a two-step rule: calculate the payoff on the assumption that forward rates are realized, and discount that payoff at the risk-free rate [Hull §4.7, p. 90].

### 3. Concrete intuitive example
Suppose a company enters into an FRA designed to ensure it will receive a fixed rate of **4%** on a principal of **\$100 million** for a **3-month** period starting in **3 years** (where all interest rates are expressed with quarterly compounding) [Hull §4.7, pp. 88–89]. The FRA is an exchange where LIBOR is paid and 4% is received for that 3-month period [Hull §4.7, p. 88]. If 3-month LIBOR proves to be **4.5%** for the 3-month period, the cash flow to the lender is **−\$125,000** at the **3.25-year** point, which is equivalent to a cash flow of **−\$123,609** at the **3-year** point [Hull §4.7, p. 88]. The cash flow to the party on the opposite side of the transaction is **+\$125,000** at the 3.25-year point or **+\$123,609** at the 3-year point [Hull §4.7, p. 89].

### 4. Step-by-step mechanics, formulas and calculations

#### Setup and Notation [Hull §4.7, pp. 88–89]
Company X agrees to lend money to company Y for the future period between times \\(T_1\\) and \\(T_2\\), where \\(R_K\\), \\(R_F\\), and \\(R_M\\) are all measured with a compounding frequency reflecting the length \\(T_2 - T_1\\) (e.g., semiannual if \\(T_2 - T_1 = 0.5\\); quarterly if \\(T_2 - T_1 = 0.25\\)) [Hull §4.7, pp. 88–89].

#### Formula 1: FRA payoff at \\(T_2\\) to company X (fixed-rate receiver) — Equation (4.7) [Hull §4.7, p. 89]
```latex
L(R_K - R_M)(T_2 - T_1)
```
#### Formula 2: FRA payoff at \\(T_2\\) to company Y (fixed-rate payer) — Equation (4.8) [Hull §4.7, p. 89]
```latex
L(R_M - R_K)(T_2 - T_1)
```
Where:
- \\(L\\): principal underlying the contract (currency, e.g., \$)
- \\(R_K\\): fixed rate of interest agreed to in the FRA (decimal per year, compounded with frequency matching \\(T_2 - T_1\\))
- \\(R_M\\): actual LIBOR interest rate observed in the market at time \\(T_1\\) for the period between times \\(T_1\\) and \\(T_2\\) (decimal per year, compounded with frequency matching \\(T_2 - T_1\\))
- \\(T_1\\): start time of the future borrowing/lending period (years)
- \\(T_2\\): end time of the future borrowing/lending period (years, with \\(T_2 > T_1\\))

#### Formula 3: Payoffs when settled at \\(T_1\\) (unnumbered in book) [Hull §4.7, p. 89]
For company X (fixed-rate receiver) at time \\(T_1\\):
```latex
\frac{L(R_K - R_M)(T_2 - T_1)}{1 + R_M(T_2 - T_1)}
```
For company Y (fixed-rate payer) at time \\(T_1\\):
```latex
\frac{L(R_M - R_K)(T_2 - T_1)}{1 + R_M(T_2 - T_1)}
```
Where:
- \\(L, R_K, R_M, T_1, T_2\\): same meanings and units as in Equations (4.7) and (4.8).

#### Formula 4: Value of an FRA where \\(R_K\\) is received — Equation (4.9) [Hull §4.7, p. 90]
```latex
V_{\text{FRA}} = L(R_K - R_F)(T_2 - T_1)e^{-R_2 T_2}
```
#### Formula 5: Value of an FRA where \\(R_K\\) is paid — Equation (4.10) [Hull §4.7, p. 90]
```latex
V_{\text{FRA}} = L(R_F - R_K)(T_2 - T_1)e^{-R_2 T_2}
```
Where:
- \\(V_{\text{FRA}}\\): mark-to-market value of the FRA today (currency, e.g., \$)
- \\(L\\): principal underlying the contract (currency, e.g., \$)
- \\(R_K\\): fixed rate of interest agreed to in the FRA (decimal per year, compounding frequency matching \\(T_2 - T_1\\))
- \\(R_F\\): forward LIBOR interest rate for the period between times \\(T_1\\) and \\(T_2\\), calculated today (decimal per year, compounding frequency matching \\(T_2 - T_1\\))
- \\(T_1, T_2\\): start and end times of the future period (years)
- \\(R_2\\): continuously compounded riskless zero rate for a maturity \\(T_2\\) (decimal per year)

#### Worked Example 4.3 (FRA settlement cash flows) [Hull §4.7, pp. 88–89]
- **Inputs:** Principal \\(L = \$100,000,000\\) (\\(\$100\\) million), fixed rate \\(R_K = 4\%\\) (\\(0.04\\)), realized 3-month LIBOR \\(R_M = 4.5\%\\) (\\(0.045\\)), \\(T_1 = 3\\) years, \\(T_2 = 3.25\\) years (\\(T_2 - T_1 = 0.25\\) years), all rates expressed with quarterly compounding.
- **Step 1 (Cash flow at 3.25-year point):**
  \\[100,000,000 \times (0.04 - 0.045) \times 0.25 = -\$125,000\\]
- **Step 2 (Equivalent cash flow at 3-year point):**
  \\[-125,000 / (1 + 0.045 \times 0.25) = -\$123,609\\]
- **Printed result:** **−\$125,000** at the 3.25-year point, or **−\$123,609** at the 3-year point (and **+\$125,000** or **+\$123,609** to the opposite party) [Hull §4.7, pp. 88–89].

#### Worked Example 4.4 (FRA valuation) [Hull §4.7, pp. 90–91]
- **Inputs:** Forward LIBOR rate between \\(T_1 = 1.5\\) years and \\(T_2 = 2\\) years is \\(R_F = 5\%\\) (\\(0.050\\), semiannual compounding); fixed rate received is \\(R_K = 5.8\%\\) (\\(0.058\\), semiannual compounding); principal \\(L = \$100\\) million (\\(100,000,000\\)); 2-year risk-free rate \\(R_2 = 4\%\\) (\\(0.04\\), continuous compounding).
- **Step 1:** Substitute into Equation (4.9) with \\(T_2 - T_1 = 0.5\\):
  \\[100,000,000 \times (0.058 - 0.050) \times 0.5e^{-0.04 \times 2} = \$369,200\\]
- **Printed result:** **\$369,200** [Hull §4.7, p. 91].

### 5. Terms, acronyms, symbols and units defined
- **Forward rate agreement (FRA)** — An over-the-counter agreement that a certain fixed interest rate (usually exchanged for LIBOR) will apply to a specified principal amount for a specified future period of time [Hull §4.7, p. 88; Glossary, p. 827].
- **Mark-to-market (MTM) value** — The market value of a derivative at a particular point in time — currency (e.g., \$) [Hull §4.7, p. 89].
- **\\(R_K\\)** — Fixed rate of interest agreed to in the FRA — decimal (or %) per annum, compounded with frequency matching \\(T_2 - T_1\\) [Hull §4.7, pp. 88–89].
- **\\(R_F\\)** — Forward LIBOR interest rate for the period between times \\(T_1\\) and \\(T_2\\), calculated today — decimal (or %) per annum, compounded with frequency matching \\(T_2 - T_1\\) [Hull §4.7, pp. 88–89].
- **\\(R_M\\)** — Actual LIBOR interest rate observed in the market at time \\(T_1\\) for the period between times \\(T_1\\) and \\(T_2\\) — decimal (or %) per annum, compounded with frequency matching \\(T_2 - T_1\\) [Hull §4.7, pp. 88–89].
- **\\(L\\)** — Principal underlying the FRA contract — currency (e.g., \$) [Hull §4.7, p. 89].
- **\\(T_1, T_2\\)** — Start time and end time of the future borrowing/lending period — years [Hull §4.7, p. 88].
- **\\(R_2\\)** — Continuously compounded riskless zero rate for a maturity \\(T_2\\) — decimal (or %) per annum [Hull §4.7, p. 90].
- **\\(V_{\text{FRA}}\\)** — Value of the forward rate agreement today — currency (e.g., \$) [Hull §4.7, p. 90].

### 6. Common misconception and correction
- **Misconception:** "To value an FRA, you have to forecast what future LIBOR will actually be, and the compounding frequency of \\(R_K\\), \\(R_F\\), and \\(R_2\\) is always continuous."
- **Correction:** You do not forecast future LIBOR; you value an FRA by assuming today's forward rate is realized (\\(R_M = R_F\\)) and discounting at the risk-free rate \\(R_2\\) [Hull §4.7, p. 90]. Also, while \\(R_2\\) is continuously compounded, \\(R_K\\), \\(R_F\\), and \\(R_M\\) are expressed with a compounding frequency corresponding to \\(T_2 - T_1\\) [Hull §4.7, pp. 89–90, fn. 8].

### 7. Connections
- **Backward:** Uses LIBOR from Section 4.1, forward rates from Section 4.6, and continuous discounting \\(e^{-R_2 T_2}\\) from Section 4.2 [Hull §4.1–4.2, §4.6–4.7, pp. 78–81, 86–90].
- **Forward:** Chapter 5 extends the "assume forward values are realized" valuation argument to general forward contracts (§5.7) [Hull §5.7, pp. 112–113]; Chapter 6 contrasts Eurodollar futures with FRAs (§6.3) [Hull §6.3, pp. 142–144]; Chapter 7 values plain vanilla interest rate swaps as portfolios of FRAs (§7.7–7.8) [Hull §7.7–7.8, pp. 166–168]; Chapter 9 shows how forward LIBOR rates for FRAs are adjusted under OIS discounting (§9.3) [Hull §9.3, pp. 203–204]; Chapter 33 covers swaps where the simple "assume forward rates are realized" rule does not work without convexity/timing adjustments (§33.4) [Hull §33.4, pp. 763–766].

### 8. Retrieval check
1. **Question:** What are the two steps for valuing an FRA after it has been in existence for some time?
   **Answer:** (1) Calculate the payoff on the assumption that forward rates are realized (\\(R_M = R_F\\)), and (2) discount this payoff at the risk-free rate \\(R_2\\) [Hull §4.7, p. 90].
2. **Question:** Why is an FRA's settlement amount at \\(T_1\\) divided by \\(1 + R_M(T_2 - T_1)\\) compared with its payoff at \\(T_2\\)?
   **Answer:** Because the interest rate is set at \\(T_1\\) and paid at \\(T_2\\), so settling at \\(T_1\\) requires discounting the \\(T_2\\) payoff back to \\(T_1\\) over the period \\(T_2 - T_1\\) at the realized rate \\(R_M\\) [Hull §4.7, p. 89].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Chapter 4, Section 4.7, pp. 88–91 (and Glossary, p. 827) [30–43, 373].
- **Printed numbers copied:**
  - Example 4.3: `4%`, `$100` million (`100,000,000`), `3`-month period, `3` years, `4.5%` LIBOR, `0.04`, `0.045`, `0.25`, `-$125,000` at `3.25`-year point, `-$123,609` at `3`-year point, `+$125,000`, `+$123,609` (pp. 88–89)
  - Compounding examples: `0.5` (semiannual), `0.25` (quarterly) (p. 89)
  - Example 4.4: `1.5` years, `2` years, `5%` (`0.050`), `5.8%` (`0.058`), `$100` million (`100,000,000`), `4%` (`0.04`), `0.5`, `$369,200` (pp. 90–91).

---

## 4.8 Duration

### 1. Likely beginner question or confusion
"A 3-year bond matures in 3 years, so why does 'duration' say its average life is 2.653 years—and how can a number measured in years tell me how many dollars a bond's price will drop when interest rates rise?"

### 2. Plain-language explanation
If you hold a zero-coupon bond that lasts \\(n\\) years, you receive no payments until Year \\(n\\), so your average wait is exactly \\(n\\) years [Hull §4.8, p. 91]. However, a coupon-bearing bond lasting \\(n\\) years pays some cash prior to Year \\(n\\), so on average you receive your payments in less than \\(n\\) years [Hull §4.8, p. 91]. **Duration** (first suggested by Frederick Macaulay in 1938) measures how long on average the bondholder has to wait before receiving cash payments—a weighted average of the payment times, where each payment time is weighted by the proportion of the bond's total present value (discounted at the bond's yield \\(y\\)) provided by that cash flow [Hull §4.8, pp. 91–92].

What makes duration so useful is that taking the derivative of the bond price with respect to its yield shows that duration also measures price sensitivity to small yield changes [Hull §4.8, p. 92]. Specifically, the percentage change in a bond's price is approximately minus its duration multiplied by the change in yield (\\(\Delta B / B = -D \Delta y\\)), with the minus sign reflecting that when bond yields increase, bond prices decrease [Hull §4.8, p. 92].

When the yield \\(y\\) is expressed with discrete compounding (\\(m\\) times per year) rather than continuous compounding, dividing \\(D\\) by \\(1 + y/m\\) defines **modified duration** (\\(D^*\\)), giving \\(\Delta B = -B D^* \Delta y\\) [Hull §4.8, p. 93]. Practitioners also use **dollar duration** (\\(D^\$ = B D^*\\)) and **DV01** (the price change from a 1-basis-point increase in all rates) [Hull §4.8, pp. 92, 94]. For a **bond portfolio**, duration is the price-weighted average of the individual bond durations and estimates the impact of a small *parallel shift* in the zero-coupon yield curve [Hull §4.8, p. 94].

### 3. Concrete intuitive example
Consider a **3-year, 10% coupon bond** with a **\$100 face value** and a continuously compounded yield of **12% per annum** (\\(y = 0.12\\)) [Hull §4.8, p. 92]. Coupon payments of **\$5** are made every 6 months, plus \$100 principal at Year 3 (Table 4.6) [Hull §4.8, p. 92]. Discounting all six cash flows at 12% gives a bond price of **94.213** and a duration of **2.653 years** [Hull §4.8, p. 92]. If the yield increases by **10 basis points** (\\(= 0.1\%\\), or \\(\Delta y = +0.001\\)), the duration formula predicts the bond price will fall by **0.250**, from **94.213** to **93.963**—which matches the exact bond price recalculated at a 12.1% yield to three decimal places [Hull §4.8, pp. 92–93].

### 4. Step-by-step mechanics, formulas and calculations

#### Formula 1: Bond price in terms of yield — Equation (4.11) [Hull §4.8, p. 91]
```latex
B = \sum_{i=1}^{n} c_i e^{-y t_i}
```
#### Formula 2: Duration — Equation (4.12) [Hull §4.8, p. 91]
```latex
D = \frac{\sum_{i=1}^{n} t_i c_i e^{-y t_i}}{B}
```
*(Equivalently, \\(D = \sum_{i=1}^{n} t_i \left[\frac{c_i e^{-y t_i}}{B}\right]\\), where the weights sum to \\(1.0\\) [Hull §4.8, p. 91].)*

#### Formulas 3–6: Yield sensitivity and duration relationships — Equations (4.13)–(4.16) [Hull §4.8, p. 92]
Equation (4.13):
```latex
\Delta B = \frac{dB}{dy} \Delta y
```
Equation (4.14):
```latex
\Delta B = -\Delta y \sum_{i=1}^{n} c_i t_i e^{-y t_i}
```
Equation (4.15):
```latex
\Delta B = -B D \Delta y
```
Equation (4.16):
```latex
\frac{\Delta B}{B} = -D \Delta y
```
Where (for Equations 4.11–4.16):
- \\(B\\): bond price (or value of a bond portfolio) (currency, e.g., \$)
- \\(c_i\\): cash flow provided at time \\(t_i\\) (currency, e.g., \$)
- \\(t_i\\): time until the \\(i\\)th cash flow (years, \\(1 \le i \le n\\))
- \\(y\\): continuously compounded bond yield (decimal per year)
- \\(D\\): Macaulay duration of the bond (years)
- \\(\Delta y\\): small change in yield (or small parallel shift in the zero curve) (decimal per year)
- \\(\Delta B\\): resulting change in bond price (currency, e.g., \$)

#### Formula 7: Modified Duration — Unnumbered definitions and Equation (4.17) [Hull §4.8, p. 93]
When \\(y\\) is expressed with compounding frequency \\(m\\) times per year, \\(\Delta B = -\frac{BD\Delta y}{1 + y/m}\\) (and for annual compounding, \\(\Delta B = -\frac{BD\Delta y}{1 + y}\\)). Defining modified duration \\(D^*\\):
```latex
D^* = \frac{D}{1 + y/m}
```
gives Equation (4.17):
```latex
\Delta B = -B D^* \Delta y
```
And with **dollar duration** \\(D^\$ = B D^*\\) (unnumbered) [Hull §4.8, p. 94]:
```latex
\Delta B = -D^{\$} \Delta y
```
Where:
- \\(D^*\\): modified duration (years)
- \\(m\\): compounding frequency of the quoted yield \\(y\\) (times per year)
- \\(D^\$\\): dollar duration (currency, e.g., \$ per unit change in yield)
- \\(B, D, y, \Delta y, \Delta B\\): same meanings and units as above, with \\(y\\) compounded \\(m\\) times per year.

#### Table 4.6 (printed verbatim)
Calculation of duration [Hull §4.8, p. 92]:

| Time (years) | Cash flow (\$) | Present value | Weight | Time weight |
|---|---|---|---|---|
| 0.5 | 5 | 4.709 | 0.050 | 0.025 |
| 1.0 | 5 | 4.435 | 0.047 | 0.047 |
| 1.5 | 5 | 4.176 | 0.044 | 0.066 |
| 2.0 | 5 | 3.933 | 0.042 | 0.083 |
| 2.5 | 5 | 3.704 | 0.039 | 0.098 |
| 3.0 | 105 | 73.256 | 0.778 | 2.333 |
| Total: | 130 | 94.213 | 1.000 | 2.653 |

*(Sample row calculation: \\(5e^{-0.12 \times 0.5} = 4.709\\); weight \\(= 4.709 / 94.213 = 0.050\\) [Hull §4.8, p. 92]. CHECK: The printed "Time weight" column entries sum to \\(0.025 + 0.047 + 0.066 + 0.083 + 0.098 + 2.333 = 2.652\\), whereas the printed Total is `2.653` because intermediate rows are rounded to 3 decimal places.)*

#### Worked Example 4.5 (Duration with continuous compounding) [Hull §4.8, pp. 92–93]
- **Inputs:** From Table 4.6, \\(B = 94.213\\), \\(D = 2.653\\); yield increases by 10 basis points (\\(= 0.1\%\\)), so \\(\Delta y = +0.001\\).
- **Step 1 (Equation 4.15):**
  \\[\Delta B = -94.213 \times 2.653 \Delta y = -249.95 \Delta y\\]
- **Step 2 (Predicted price change and new price):**
  \\[\Delta B = -249.95 \times 0.001 = -0.250 \implies B_{\text{new}} = 94.213 - 0.250 = 93.963\\]
- **Step 3 (Exact bond price at 12.1% yield):**
  \\[5e^{-0.121 \times 0.5} + 5e^{-0.121 \times 1.0} + 5e^{-0.121 \times 1.5} + 5e^{-0.121 \times 2.0} + 5e^{-0.121 \times 2.5} + 105e^{-0.121 \times 3.0} = 93.963\\]
- **Printed result:** **93.963** (matches exact calculation to three decimal places) [Hull §4.8, pp. 92–93].

#### Worked Example 4.6 (Modified duration with semiannual compounding) [Hull §4.8, p. 93]
- **Inputs:** From Table 4.6, \\(B = 94.213\\), \\(D = 2.653\\); yield with semiannual compounding (\\(m = 2\\)) is \\(12.3673\%\\); yield increases by 10 basis points (\\(= 0.1\%\\), \\(\Delta y = +0.001\\)) to \\(12.4673\%\\).
- **Step 1 (Modified duration):**
  \\[D^* = \frac{2.653}{1 + 0.123673/2} = 2.499\\]
  *(CHECK: The text prints `2.499` on this line, then uses the unrounded `2.4985` in the next line: \\(\Delta B = -94.213 \times 2.4985 \Delta y\\).)*
- **Step 2 (Equation 4.17):**
  \\[\Delta B = -94.213 \times 2.4985 \Delta y = -235.39 \Delta y\\]
- **Step 3 (Predicted price change and new price):**
  \\[\Delta B = -235.39 \times 0.001 = -0.235 \implies 94.213 - 0.235 = 93.978\\]
- **Printed result:** **93.978** (matches the exact recalculation at \\(12.4673\%\\)) [Hull §4.8, p. 93].

### 5. Terms, acronyms, symbols and units defined
- **Duration (\\(D\\))** — Weighted-average time until cash flows on a bond are received, where weights are the present values of each cash flow (discounted at yield \\(y\\)) divided by the bond price — years [Hull §4.8, p. 91].
- **Modified duration (\\(D^*\\))** — \\(D / (1 + y/m)\\), adjusting Macaulay duration when yield \\(y\\) is quoted with compounding frequency \\(m\\) times per year so that \\(\Delta B = -BD^* \Delta y\\) — years [Hull §4.8, p. 93].
- **Dollar duration (\\(D^\$\\))** — Product of modified duration and bond price (\\(B D^*\\)), so that \\(\Delta B = -D^\$ \Delta y\\) — currency (e.g., \$) [Hull §4.8, p. 94].
- **DV01** — The price change of a bond (or portfolio) from a 1-basis-point increase in all rates — currency (e.g., \$) [Hull §4.8, p. 92; Glossary, p. 825].
- **Gamma** — The change in DV01 from a 1-basis-point increase in all rates [Hull §4.8, p. 92].
- **\\(c_i, t_i\\)** — Cash flow \\(c_i\\) (currency, e.g., \$) received at time \\(t_i\\) (years) [Hull §4.8, p. 91].
- **\\(B, \Delta B\\)** — Bond price (or portfolio value) and its change — currency (e.g., \$) [Hull §4.8, pp. 91–92].
- **\\(y, \Delta y\\)** — Bond yield and a small change in yield (or small parallel shift in the zero curve) — decimal (or %) per annum [Hull §4.8, pp. 91–92, 94].

### 6. Common misconception and correction
- **Misconception:** "Matching the duration of assets and liabilities (setting net duration to zero) eliminates all interest rate risk for a financial institution."
- **Correction:** Zero net duration only eliminates exposure to *small, parallel* shifts in the zero-coupon yield curve; the institution remains exposed to *large* shifts and *nonparallel* shifts [Hull §4.8, p. 94].

### 7. Connections
- **Backward:** Uses the bond price and bond yield equation from Section 4.4 and continuous discounting from Section 4.2 [Hull §4.2, §4.4, §4.8, pp. 81, 83, 91].
- **Forward:** Section 4.9 introduces **convexity** to improve accuracy for larger yield shifts [Hull §4.9, pp. 95–96]; Chapter 6 uses duration to compute the duration-based hedge ratio for interest rate futures (§6.4) and to match asset/liability durations (§6.5) [Hull §6.4–6.5, pp. 145–147] [128–130]; Chapter 22 uses modified duration in Value at Risk (VaR) models (§22.3) [Hull §22.3, p. 506]; Chapter 29 uses modified duration to convert bond-option yield volatilities into price volatilities (§29.1) [Hull §29.1, p. 676]; Chapter 31 defines an alternative duration measure \\(\hat{D}\\) for Vasicek and CIR short-rate models (§31.2) [Hull §31.2, pp. 711–712] [321–323].

### 8. Retrieval check
1. **Question:** A 3-year coupon bond has price \\(B = 94.213\\) and duration \\(D = 2.653\\) years (with continuous compounding). Using Equation (4.15), what is the predicted dollar price change if the yield increases by 10 basis points (\\(\Delta y = +0.001\\))?
   **Answer:** \\(\Delta B = -94.213 \times 2.653 \times 0.001 = -0.250\\), lowering the bond price from \\(94.213\\) to \\(93.963\\) [Hull §4.8, pp. 92–93].
2. **Question:** When calculating a bond's duration \\(D\\) in Equation (4.12), are the cash flows discounted at each maturity's zero rate or at the bond's yield \\(y\\)?
   **Answer:** All discounting is done at the bond yield rate of interest \\(y\\), not at different zero rates for each cash flow [Hull §4.8, p. 91].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Chapter 4, Section 4.8, pp. 91–94 (and Glossary, p. 825) [42–51, 371].
- **Printed numbers copied:**
  - Historical note: Frederick Macaulay, `1938` (p. 92)
  - Table 4.6: `3`-year `10%` coupon bond, `$100` face value, `12%` (`y = 0.12`), `$5` every `6` months, `5e^{-0.12×0.5} = 4.709`; rows `0.5 / 5 / 4.709 / 0.050 / 0.025`, `1.0 / 5 / 4.435 / 0.047 / 0.047`, `1.5 / 5 / 4.176 / 0.044 / 0.066`, `2.0 / 5 / 3.933 / 0.042 / 0.083`, `2.5 / 5 / 3.704 / 0.039 / 0.098`, `3.0 / 105 / 73.256 / 0.778 / 2.333`, Totals `130 / 94.213 / 1.000 / 2.653` (p. 92)
  - Example 4.5: `94.213`, `2.653`, `-249.95`, `10` basis points (`= 0.1%`), `+0.001`, `-0.250`, `93.963`, `12.1%` (pp. 92–93)
  - Example 4.6: `94.213`, `2.653`, `12.3673%`, `2.499`, `2.4985`, `-235.39`, `10` basis points (`= 0.1%`), `+0.001`, `-0.235`, `93.978`, `12.4673%` (p. 93).

## 4.9 Convexity

### 1. Likely beginner question or confusion
"If duration already tells us how much a bond's price changes when yields change, why do we need another measure called 'convexity'—and why do two bond portfolios with the exact same duration behave differently when interest rates move by a large amount?"

### 2. Plain-language explanation
Duration estimates a bond's price change using a straight-line (tangent) approximation at the current yield, which works well only for **small** yield changes [Hull §4.9, p. 95]. In reality, the relationship between a bond's price and its yield is *curved*, not a straight line [Hull §4.9, p. 95]. **Convexity** measures that curvature [Hull §4.9, p. 95].

Imagine two bond portfolios, X and Y, that have the exact same duration [Hull §4.9, p. 95]. At the origin (no yield change), both curves have the same slope, so for tiny yield shifts they change in value by the same percentage [Hull §4.9, p. 95]. For *large* yield shifts, however, Portfolio X—which has greater curvature (higher convexity)—ends up at a higher value than Portfolio Y whether yields rise sharply or fall sharply [Hull §4.9, p. 95]. By adding a second-order curvature term from a Taylor series expansion, convexity makes the bond price approximation accurate for larger parallel shifts in the yield curve [Hull §4.9, p. 95].

For a given duration, a bond portfolio's convexity is greatest when its cash flows are spread evenly over a long period of time, and smallest when its cash flows are concentrated around a single point in time [Hull §4.9, pp. 95–96]. If a financial institution matches both the duration *and* the convexity of its assets and liabilities (setting net duration = 0 and net convexity = 0), it protects itself against relatively large parallel shifts in the zero curve—though it remains exposed to nonparallel shifts [Hull §4.9, p. 96].

### 3. Concrete intuitive example
**HYPOTHETICAL:** Suppose Portfolio X and Portfolio Y both have a duration of \\(D = 5\\) years, but Portfolio X spreads its cash flows over 1 year and 10 years (giving high convexity, say \\(C = 40\\)), while Portfolio Y concentrates its cash flow at Year 5 (giving lower convexity, say \\(C = 25\\)) [Hull §4.9, pp. 95–96]. If yields rise by a small \\(0.001\\) (10 basis points), duration alone predicts \\(-5 \times 0.001 = -0.5\%\\) for both portfolios, and the convexity term \\(\frac{1}{2} C (\Delta y)^2\\) is tiny (\\(0.002\%\\) vs. \\(0.00125\%\\)). If yields jump by \\(0.02\\) (200 basis points), however, duration alone predicts \\(-10.0\%\\) for both, whereas adding the convexity term \\(\frac{1}{2} C (0.02)^2\\) adds \\(+0.8\%\\) for Portfolio X versus \\(+0.5\%\\) for Portfolio Y—so Portfolio X loses less when rates jump (and gains more if rates fall) [Hull §4.9, p. 95].

### 4. Step-by-step mechanics, formulas and calculations

*(Note: There are no worked numerical examples or tables in Section 4.9 [Hull §4.9, pp. 95–96].)*

#### Formula 1: Measure of convexity (unnumbered in book) [Hull §4.9, p. 95]
```latex
C = \frac{1}{B}\frac{d^2 B}{dy^2} = \frac{\sum_{i=1}^{n} c_i t_i^2 e^{-y t_i}}{B}
```
#### Formula 2: Second-order Taylor series expansion for bond price change — Equation (4.18) [Hull §4.9, p. 95]
```latex
\Delta B = \frac{dB}{dy}\Delta y + \frac{1}{2}\frac{d^2 B}{dy^2}(\Delta y)^2
```
#### Formula 3: Percentage bond price change with duration and convexity (unnumbered in book) [Hull §4.9, p. 95]
```latex
\frac{\Delta B}{B} = -D\Delta y + \frac{1}{2}C(\Delta y)^2
```
Where (for all three formulas):
- \\(C\\): convexity of the bond or bond portfolio (\\(\text{years}^2\\))
- \\(B\\): bond price or value of the bond portfolio (currency, e.g., \$)
- \\(\Delta B\\): change in bond price or portfolio value (currency, e.g., \$)
- \\(c_i\\): cash flow provided at time \\(t_i\\) (currency, e.g., \$)
- \\(t_i\\): time until the \\(i\\)th cash flow (years, \\(1 \le i \le n\\))
- \\(y\\): continuously compounded bond yield (decimal per year)
- \\(\Delta y\\): change in yield, or parallel shift in the zero curve (decimal per year)
- \\(D\\): Macaulay duration of the bond or portfolio (years)

### 5. Terms, acronyms, symbols and units defined
- **Convexity (\\(C\\))** — A measure of the curvature in the relationship between bond prices and bond yields, defined as \\(\frac{1}{B}\frac{d^2 B}{dy^2}\\) — \\(\text{years}^2\\) [Hull §4.9, p. 95; Glossary, p. 823].
- **\\(\frac{d^2 B}{dy^2}\\)** — Second derivative of bond price \\(B\\) with respect to yield \\(y\\) — currency per \\((\text{decimal per year})^2\\) [Hull §4.9, p. 95].
- **\\(\Delta B / B\\)** — Percentage (fractional) change in bond price or portfolio value — dimensionless [Hull §4.9, p. 95].
- **\\(\Delta y\\)** — Change in yield (or parallel shift in the zero curve) — decimal per year [Hull §4.9, pp. 95–96].

### 6. Common misconception and correction
- **Misconception:** "Setting both net duration and net convexity to zero makes a financial institution completely immune to all interest rate movements."
- **Correction:** Zero net duration and zero net convexity protect a financial institution against relatively large *parallel* shifts in the zero curve, but the institution is still exposed to *nonparallel* shifts (where short- and long-term rates move differently) [Hull §4.9, p. 96].

### 7. Connections
- **Backward:** Directly extends Section 4.8 (Duration, Equations 4.13 and 4.16) using a second-order Taylor series term, and relies on the continuously compounded bond yield formula from Sections 4.4 and 4.8 [Hull §4.4, §4.8–4.9, pp. 83, 91–95].
- **Forward:** Chapter 19 develops **gamma** as the option-pricing counterpart to bond convexity (measuring curvature with respect to the underlying asset price) [Hull §19.6, p. 411]; Chapter 30 covers **convexity adjustments** for derivatives whose payoffs depend on bond yields, interest rates, or swap rates [Hull §30.1, pp. 693–697]; Chapter 31 defines an alternative convexity measure \\(\hat{C}\\) for Vasicek and CIR short-rate models [Hull Ch. 31, Problem 31.21, p. 737]. *(Note: Chapter 6 also uses the term "convexity adjustment" for converting Eurodollar futures rates to forward rates, which Hull notes is a separate use of the phrase [Hull §6.3, p. 143; Glossary, p. 823].)*

### 8. Retrieval check
1. **Question:** How should a financial institution structure its portfolio's cash flows to maximize convexity for a given duration?
   **Answer:** Convexity tends to be greatest when the portfolio provides cash flows evenly over a long period of time, and least when payments are concentrated around one particular point in time [Hull §4.9, pp. 95–96].
2. **Question:** Why is the convexity term \\(\frac{1}{2} C (\Delta y)^2\\) always positive for a standard bond portfolio regardless of whether yields go up or down?
   **Answer:** Because \\(c_i t_i^2 e^{-y t_i} > 0\\) makes \\(C > 0\\) and \\((\Delta y)^2\\) is always positive whether \\(\Delta y\\) is positive or negative [Hull §4.9, p. 95].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Chapter 4, Section 4.9, pp. 95–96 (and Glossary, p. 823).
- **Printed numbers copied:**
  - Equation (4.18): `\frac{1}{2}` coefficient on second-order term (p. 95)
  - Percentage change formula: `\frac{1}{2}` coefficient on `C(\Delta y)^2` (p. 95).

---

## 4.10 Theories of the term structure of interest rates

### 1. Likely beginner question or confusion
"Why are long-term interest rates usually higher than short-term interest rates—and if that's true, does it mean the market expects interest rates to keep rising forever?"

### 2. Plain-language explanation
The **term structure of interest rates** (the relationship between zero rates and their maturities, plotted as the zero curve) can be upward sloping, downward sloping, or partly upward and partly downward sloping [Hull §4.10, p. 96; Glossary, p. 837]. Three theories explain why [Hull §4.10, p. 96]:

- **Expectations theory:** Argues that long-term rates simply reflect expected future short-term rates—specifically, the forward rate for any future period equals the expected future zero rate for that period [Hull §4.10, p. 96].
- **Market segmentation theory:** Argues that short-, medium-, and long-term rates need have no relationship to one another, because major investors (such as pension funds and insurance companies) stick to specific maturity segments and each segment's rate is set by its own supply and demand [Hull §4.10, p. 96].
- **Liquidity preference theory:** The most appealing theory, which explains why yield curves are *usually* upward sloping [Hull §4.10, pp. 96–98]. Investors (depositors) prefer to preserve liquidity and lend for short periods, whereas borrowers prefer to lock in fixed rates for long periods [Hull §4.10, pp. 96–97]. If banks offered the same rate for 1-year and 5-year maturities, depositors would choose 1-year deposits and borrowers would choose 5-year loans, leaving the bank with a dangerous asset/liability mismatch [Hull §4.10, p. 97]. To attract long-term deposits and encourage short-term borrowing, banks raise long-term rates [Hull §4.10, pp. 97–98]. As a result, forward rates are *higher* than expected future zero rates, and the yield curve is upward sloping most of the time—turning downward sloping only when the market expects a steep decline in short-term rates [Hull §4.10, pp. 96–98].

Beyond interest-rate risk to **net interest income** (interest received minus interest paid), maturity mismatches also create **liquidity risk** [Hull §4.10, pp. 97–98]. Even if a bank hedges its interest rate risk (for instance, with interest rate swaps), funding 5-year fixed-rate loans with 3-month wholesale deposits leaves the bank vulnerable if depositors lose confidence and refuse to roll over their short-term funding [Hull §4.10, p. 98].

### 3. Concrete intuitive example
Suppose a bank assumes future 1-year rates will stay at today's 1-year level (rate increases and decreases are equally likely) and posts the "fair" expectations-theory rates in Table 4.7: **3%** on both 1-year and 5-year deposits, and **6%** on both 1-year and 5-year mortgages [Hull §4.10, p. 97]. Depositors overwhelmingly pick 1-year deposits for flexibility, while mortgage borrowers overwhelmingly pick 5-year mortgages to avoid refinancing risk [Hull §4.10, p. 97]. If interest rates then rise by **3%**, the bank's deposit cost jumps to 6% while its mortgage income is locked at 6%, wiping out its net interest income to **zero** [Hull §4.10, p. 97]. To balance maturities, the bank raises 5-year rates to **4%** for deposits and **7%** for mortgages (Table 4.8), nudging savers toward 5-year deposits and borrowers toward 1-year mortgages [Hull §4.10, pp. 97–98].

In Business Snapshot 4.2, UK lender **Northern Rock** funded much of its mortgage portfolio with short-term wholesale deposits (some lasting only **3 months**); when depositors became nervous starting in September 2007 and refused to roll over those deposits, Northern Rock could not finance its assets and was taken over by the UK government in early 2008 [Hull §4.10, p. 98].

### 4. Step-by-step mechanics, formulas and calculations
*(Note: There are no numbered equations in Section 4.10 [Hull §4.10, pp. 96–98].)*

#### Table 4.7 (printed verbatim)
Example of rates offered by a bank to its customers [Hull §4.10, p. 97]:

| Maturity (years) | Deposit rate | Mortgage rate |
|---|---|---|
| 1 | 3% | 6% |
| 5 | 3% | 6% |

#### Table 4.8 (printed verbatim)
Five-year rates are increased in an attempt to match maturities of assets and liabilities [Hull §4.10, p. 98]:

| Maturity (years) | Deposit rate | Mortgage rate |
|---|---|---|
| 1 | 3% | 6% |
| 5 | 4% | 7% |

#### Key Structural Relationships (stated in text)
1. **Expectations theory:**
```latex
\text{Forward rate for future period} = \text{Expected future zero rate for that period}
```
2. **Liquidity preference theory:**
```latex
\text{Forward rate for future period} > \text{Expected future zero rate for that period}
```
Where:
- \\(\text{Forward rate for future period}\\): forward interest rate implied by today's zero curve (decimal or % per annum) [Hull §4.6, p. 86; §4.10, p. 96]
- \\(\text{Expected future zero rate for that period}\\): market's expected future spot zero rate (decimal or % per annum) [Hull §4.10, p. 96]

### 5. Terms, acronyms, symbols and units defined
- **Expectations theory** — Theory that long-term interest rates reflect expected future short-term rates, so each forward rate equals the expected future zero rate for that period [Hull §4.10, p. 96].
- **Market segmentation theory** — Theory that short-, medium-, and long-term rates are determined independently by supply and demand within each maturity segment because major investors do not readily switch maturities [Hull §4.10, p. 96; Glossary, p. 832].
- **Liquidity preference theory** — Theory that investors prefer short maturities and borrowers prefer long maturities, causing banks to raise long-term rates so forward rates exceed expected future zero rates and yield curves are usually upward sloping [Hull §4.10, pp. 96–98; Glossary, p. 831].
- **Net interest income** — Excess of the interest received by a bank (on loans/assets) over the interest paid (on deposits/liabilities) — currency (e.g., \$) [Hull §4.10, p. 97].
- **Liquidity risk** — Here, the risk that short-term depositors lose confidence and refuse to roll over funding, leaving an institution unable to finance long-term assets even if it has adequate equity capital [Hull §4.10, p. 98; Glossary, p. 831].

### 6. Common misconception and correction
- **Misconception:** "An upward-sloping yield curve always means the market expects short-term interest rates to rise in the future."
- **Correction:** Under **liquidity preference theory**, long-term rates tend to be higher than expected future short-term rates because banks raise long-term rates to match asset and liability maturities [Hull §4.10, pp. 97–98]. Thus, the yield curve is upward sloping most of the time—even when rates are expected to stay flat—and turns downward sloping only when the market expects a *steep decline* in short-term rates [Hull §4.10, pp. 97–98].

### 7. Connections
- **Backward:** Explains the shape of the **zero curve** constructed in Section 4.5, interprets the **forward rates** from Section 4.6, and connects to asset/liability maturity matching introduced via duration in Section 4.8 [Hull §4.5–4.6, §4.8, §4.10, pp. 84–88, 94, 96–98].
- **Forward:** Chapter 6 notes that banks use rate adjustments like those in Section 4.10 (alongside GAP management and derivatives) to fix asset/liability mismatches [Hull §6.4, Business Snapshot 6.3, p. 146]; Chapter 7 introduces **interest rate swaps** that banks use to hedge maturity mismatches [Hull §4.10, p. 98; Ch. 7, p. 152]; Chapter 8 notes that **Basel III** introduced liquidity requirements specifically to curb excessive reliance on short-term funding for long-term assets (as in Business Snapshot 4.2) [Hull §8.6, p. 196]; Chapter 36 revisits the Northern Rock and Lehman Brothers short-term funding failures as core risk-management lessons [Hull §36.2, p. 814].

### 8. Retrieval check
1. **Question:** How do expectations theory and liquidity preference theory differ in what they say about forward interest rates?
   **Answer:** Expectations theory states that a forward interest rate equals the expected future zero rate for that period, whereas liquidity preference theory argues that forward rates are *greater* than expected future zero rates [Hull §4.10, p. 96].
2. **Question:** If a bank funds 5-year fixed-rate loans with 3-month wholesale deposits and hedges its interest rate risk using interest rate swaps, what major risk does it still face?
   **Answer:** **Liquidity risk**—the risk that wholesale depositors lose confidence in the bank and refuse to roll over their 3-month funding, leaving the bank unable to finance its assets even if it has adequate equity capital [Hull §4.10, p. 98].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Chapter 4, Section 4.10, pp. 96–98 (and Summary, p. 98; Glossary, pp. 831–832, 837).
- **Printed numbers copied:**
  - Table 4.7: Maturity `1` year: Deposit rate `3%`, Mortgage rate `6%`; Maturity `5` years: Deposit rate `3%`, Mortgage rate `6%` (p. 97)
  - Text example: `3%` rise in interest rates reduces net interest income to `zero` (p. 97)
  - Table 4.8: Maturity `1` year: Deposit rate `3%`, Mortgage rate `6%`; Maturity `5` years: Deposit rate `4%`, Mortgage rate `7%` (p. 98)
  - Historical notes: `1980s` (US Savings and Loan companies), `1984` (Continental Illinois), `5`-year fixed-rate loans funded by `3`-month wholesale deposits (p. 98)
  - Business Snapshot 4.2: `2007–2009` financial crisis, July `2007`, `3` months (Northern Rock wholesale deposits), September `2007`, early `2008` (p. 98).

## Fact register

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (4.1) | `A\left(1 + \frac{R}{m}\right)^{mn}` | \\(A\\): initial amount invested (currency, e.g., \$); \\(R\\): interest rate per annum (decimal per year); \\(m\\): compounding frequency (times per year); \\(n\\): investment horizon (years) | p. 80 [Hull §4.2, p. 80] |
| (4.2) | `Ae^{Rn}` | \\(A\\): initial amount invested (currency, e.g., \$); \\(e\\): base of natural logarithm \\(\approx 2.71828\\) (dimensionless); \\(R\\): continuously compounded interest rate (decimal per year); \\(n\\): investment horizon (years) | p. 81 [Hull §4.2, p. 81; 73] |
| (4.3) | `R_c = m\ln\left(1 + \frac{R_m}{m}\right)` | \\(R_c\\): continuously compounded interest rate (decimal per year); \\(R_m\\): equivalent interest rate compounded \\(m\\) times per annum (decimal per year); \\(m\\): compounding frequency (times per year) | p. 81 [Hull §4.2, p. 81; 75] |
| (4.4) | `R_m = m\left(e^{R_c/m} - 1\right)` | \\(R_m\\): interest rate compounded \\(m\\) times per annum (decimal per year); \\(R_c\\): equivalent continuously compounded interest rate (decimal per year); \\(m\\): compounding frequency (times per year) | p. 81 [Hull §4.2, p. 81; 75] |
| (4.5) | `R_F = \frac{R_2 T_2 - R_1 T_1}{T_2 - T_1}` | \\(R_F\\): continuously compounded forward interest rate for period between \\(T_1\\) and \\(T_2\\) (decimal per year); \\(R_1\\): continuously compounded zero rate for maturity \\(T_1\\) (decimal per year); \\(R_2\\): continuously compounded zero rate for maturity \\(T_2\\) (decimal per year); \\(T_1, T_2\\): start and end times of forward period (years) | p. 87 [Hull §4.6, p. 87; 88] |
| (4.6) | `R_F = R_2 + (R_2 - R_1)\frac{T_1}{T_2 - T_1}` | \\(R_F, R_1, R_2, T_1, T_2\\): same meanings and units as in Eq. (4.5) | p. 87 [Hull §4.6, p. 87; 88] |
| (4.7) | `L(R_K - R_M)(T_2 - T_1)` | \\(L\\): principal underlying the FRA (currency, e.g., \$); \\(R_K\\): fixed rate agreed in the FRA (decimal per year, compounded over \\(T_2 - T_1\\)); \\(R_M\\): realized LIBOR observed at \\(T_1\\) for period \\([T_1, T_2]\\) (decimal per year, compounded over \\(T_2 - T_1\\)); \\(T_1, T_2\\): start and end times of period (years) | p. 89 [Hull §4.7, p. 89; 96] |
| (4.8) | `L(R_M - R_K)(T_2 - T_1)` | \\(L, R_K, R_M, T_1, T_2\\): same meanings and units as in Eq. (4.7) (cash flow to fixed-rate payer at \\(T_2\\)) | p. 89 [Hull §4.7, p. 89; 96] |
| (4.9) | `V_{\text{FRA}} = L(R_K - R_F)(T_2 - T_1)e^{-R_2 T_2}` | \\(V_{\text{FRA}}\\): value of FRA where \\(R_K\\) is received (currency, e.g., \$); \\(L\\): principal (currency, e.g., \$); \\(R_K\\): agreed fixed rate (decimal per year, compounded over \\(T_2 - T_1\\)); \\(R_F\\): forward LIBOR rate for \\([T_1, T_2]\\) calculated today (decimal per year, compounded over \\(T_2 - T_1\\)); \\(T_1, T_2\\): start and end times (years); \\(R_2\\): continuously compounded riskless zero rate for maturity \\(T_2\\) (decimal per year) | p. 90 [Hull §4.7, p. 90; 99] |
| (4.10) | `V_{\text{FRA}} = L(R_F - R_K)(T_2 - T_1)e^{-R_2 T_2}` | \\(V_{\text{FRA}}\\): value of FRA where \\(R_K\\) is paid (currency, e.g., \$); \\(L, R_K, R_F, T_1, T_2, R_2\\): same meanings and units as in Eq. (4.9) | p. 90 [Hull §4.7, p. 90; 99] |
| (4.11) | `B = \sum_{i=1}^{n} c_i e^{-y t_i}` | \\(B\\): bond price (currency, e.g., \$); \\(c_i\\): cash flow at time \\(t_i\\) (currency, e.g., \$); \\(t_i\\): time until \\(i\\)th cash flow (years); \\(y\\): continuously compounded bond yield (decimal per year); \\(n\\): number of cash flows (dimensionless) | p. 91 [Hull §4.8, p. 91; 101] |
| (4.12) | `D = \frac{\sum_{i=1}^{n} t_i c_i e^{-y t_i}}{B}` | \\(D\\): Macaulay duration of the bond (years); \\(B, c_i, t_i, y, n\\): same meanings and units as in Eq. (4.11) | p. 91 [Hull §4.8, p. 91; 101] |
| (4.13) | `\Delta B = \frac{dB}{dy}\Delta y` | \\(\Delta B\\): change in bond price (currency, e.g., \$); \\(\frac{dB}{dy}\\): first derivative of bond price with respect to yield (currency per unit yield); \\(\Delta y\\): small change in yield (decimal per year) | p. 92 [Hull §4.8, p. 92; 102] |
| (4.14) | `\Delta B = -\Delta y \sum_{i=1}^{n} c_i t_i e^{-y t_i}` | \\(\Delta B, \Delta y, c_i, t_i, y, n\\): same meanings and units as in Eqs. (4.11) and (4.13) | p. 92 [Hull §4.8, p. 92; 102] |
| (4.15) | `\Delta B = -BD\Delta y` | \\(\Delta B\\): change in bond price (currency, e.g., \$); \\(B\\): bond price (currency, e.g., \$); \\(D\\): duration (years); \\(\Delta y\\): small change in yield (decimal per year) | p. 92 [Hull §4.8, p. 92; 102] |
| (4.16) | `\frac{\Delta B}{B} = -D\Delta y` | \\(\frac{\Delta B}{B}\\): percentage (fractional) change in bond price (dimensionless); \\(D\\): duration (years); \\(\Delta y\\): small change in yield (decimal per year) | p. 92 [Hull §4.8, p. 92; 102] |
| (4.17) | `\Delta B = -BD^*\Delta y` | \\(\Delta B\\): change in bond price (currency, e.g., \$); \\(B\\): bond price (currency, e.g., \$); \\(D^* = \frac{D}{1 + y/m}\\): modified duration (years); \\(\Delta y\\): small change in yield compounded \\(m\\) times per year (decimal per year) | p. 93 [Hull §4.8, p. 93; 104, 105] |
| (4.18) | `\Delta B = \frac{dB}{dy}\Delta y + \frac{1}{2}\frac{d^2 B}{dy^2}(\Delta y)^2` | \\(\Delta B\\): change in bond price (currency, e.g., \$); \\(\frac{dB}{dy}\\): first derivative of \\(B\\) w.r.t. \\(y\\); \\(\frac{d^2 B}{dy^2}\\): second derivative of \\(B\\) w.r.t. \\(y\\); \\(\Delta y\\): change in yield (decimal per year) | p. 95 [Hull §4.9, p. 95; 107] |

### Worked examples

#### Example 4.1 (pp. 81–82)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Quoted interest rate (semiannual compounding) | \\(R_m\\) | 10% (0.1) | per annum |
| Compounding frequency | \\(m\\) | 2 | times per year |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Equivalent continuously compounded rate | \\(R_c\\) | 0.09758 (9.758%) | per annum | 5 decimal places (decimal) / 3 decimal places (%) |

[Hull §4.2, pp. 81–82; 75, 76]

#### Example 4.2 (p. 82)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Quoted interest rate (continuous compounding) | \\(R_c\\) | 8% (0.08) | per annum |
| Payment/compounding frequency (quarterly) | \\(m\\) | 4 | times per year |
| Loan principal | — | \$1,000 | dollars |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Equivalent rate with quarterly compounding | \\(R_m\\) | 0.0808 (8.08%) | per annum | 4 decimal places (decimal) / 2 decimal places (%) |
| Quarterly interest payment | — | \$20.20 | dollars per quarter | 2 decimal places |

[Hull §4.2, p. 82; 76]

#### Example 4.3 (pp. 88–89)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Agreed fixed rate (quarterly compounding) | \\(R_K\\) | 4% (0.04) | per annum |
| Principal | \\(L\\) | \$100 million (100,000,000) | dollars |
| Length of future period (3 months) | \\(T_2 - T_1\\) | 0.25 | years |
| Start time of period | \\(T_1\\) | 3 | years |
| End time of period | \\(T_2\\) | 3.25 | years |
| Realized 3-month LIBOR (quarterly compounding) | \\(R_M\\) | 4.5% (0.045) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Cash flow to lender at 3.25-year point | — | -\$125,000 | dollars | nearest dollar |
| Equivalent cash flow to lender at 3-year point | — | -\$123,609 | dollars | nearest dollar |
| Cash flow to opposite party at 3.25-year point | — | +\$125,000 | dollars | nearest dollar |
| Cash flow to opposite party at 3-year point | — | +\$123,609 | dollars | nearest dollar |

[Hull §4.7, pp. 88–89; 93, 95]

#### Example 4.4 (pp. 90–91)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Start time of future period | \\(T_1\\) | 1.5 | years |
| End time of future period | \\(T_2\\) | 2 | years |
| Length of period | \\(T_2 - T_1\\) | 0.5 | years |
| Forward LIBOR rate (semiannual compounding) | \\(R_F\\) | 5% (0.050) | per annum |
| Fixed rate received (semiannual compounding) | \\(R_K\\) | 5.8% (0.058) | per annum |
| Principal | \\(L\\) | \$100 million (100,000,000) | dollars |
| 2-year risk-free rate (continuous compounding) | \\(R_2\\) | 4% (0.04) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Value of the FRA | \\(V_{\text{FRA}}\\) | \$369,200 | dollars | nearest hundred dollars |

[Hull §4.7, pp. 90–91; 100]

#### Example 4.5 (pp. 92–93)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Bond price (from Table 4.6) | \\(B\\) | 94.213 | dollars |
| Bond duration (from Table 4.6) | \\(D\\) | 2.653 | years |
| Initial continuously compounded yield (Table 4.6) | \\(y\\) | 12% (0.12) | per annum |
| Yield increase (10 basis points) | \\(\Delta y\\) | +0.001 (0.1%) | per annum |
| New continuously compounded yield | — | 12.1% (0.121) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Slope coefficient (\\(-B \times D\\)) | — | -249.95 | dollars per unit yield | 2 decimal places |
| Predicted price change | \\(\Delta B\\) | -0.250 | dollars | 3 decimal places |
| Predicted new bond price | — | 93.963 | dollars | 3 decimal places |
| Exact recalculated bond price at 12.1% yield | — | 93.963 | dollars | 3 decimal places |

[Hull §4.8, pp. 92–93; 103, 104]

#### Example 4.6 (p. 93)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Bond price (from Table 4.6) | \\(B\\) | 94.213 | dollars |
| Bond duration (from Table 4.6) | \\(D\\) | 2.653 | years |
| Yield (semiannual compounding, \\(m=2\\)) | \\(y\\) | 12.3673% (0.123673) | per annum |
| Yield increase (10 basis points) | \\(\Delta y\\) | +0.001 (0.1%) | per annum |
| New semiannually compounded yield | — | 12.4673% | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Modified duration | \\(D^*\\) | 2.499 (CHECK: next line uses 2.4985) | years | 3 decimal places (4 decimal places in next line) |
| Slope coefficient (\\(-B \times D^*\\)) | — | -235.39 | dollars per unit yield | 2 decimal places |
| Predicted price change | \\(\Delta B\\) | -0.235 | dollars | 3 decimal places |
| Predicted new bond price | — | 93.978 | dollars | 3 decimal places |
| Exact recalculated bond price at 12.4673% yield | — | 93.978 | dollars | 3 decimal places |

[Hull §4.8, p. 93; 105]

### Tables

#### Table 4.1 (p. 80)
Effect of the compounding frequency on the value of \$100 at the end of 1 year when the interest rate is 10% per annum [Hull §4.2, p. 80; 72]:

| Compounding frequency | Value of \$100 at end of year (\$) |
|---|---|
| Annually (\\(m = 1\\)) | 110.00 |
| Semiannually (\\(m = 2\\)) | 110.25 |
| Quarterly (\\(m = 4\\)) | 110.38 |
| Monthly (\\(m = 12\\)) | 110.47 |
| Weekly (\\(m = 52\\)) | 110.51 |
| Daily (\\(m = 365\\)) | 110.52 |

#### Table 4.2 (p. 82)
Treasury zero rates [Hull §4.4, p. 82; 79]:

| Maturity (years) | Zero rate (%) (continuously compounded) |
|---|---|
| 0.5 | 5.0 |
| 1.0 | 5.8 |
| 1.5 | 6.4 |
| 2.0 | 6.8 |

#### Table 4.3 (p. 84)
Data for bootstrap method [Hull §4.5, p. 84; 83]:

| Bond principal (\$) | Time to maturity (years) | Annual coupon* (\$) | Bond price (\$) |
|---|---|---|---|
| 100 | 0.25 | 0 | 97.5 |
| 100 | 0.50 | 0 | 94.9 |
| 100 | 1.00 | 0 | 90.0 |
| 100 | 1.50 | 8 | 96.0 |
| 100 | 2.00 | 12 | 101.6 |

*\* Half the stated coupon is assumed to be paid every 6 months.*

#### Table 4.4 (p. 85)
Continuously compounded zero rates determined from data in Table 4.3 [Hull §4.5, p. 85]:

| Maturity (years) | Zero rate (%) (continuously compounded) |
|---|---|
| 0.25 | 10.127 |
| 0.50 | 10.469 |
| 1.00 | 10.536 |
| 1.50 | 10.681 |
| 2.00 | 10.808 |

#### Table 4.5 (p. 87)
Calculation of forward rates [Hull §4.6, p. 87; 89]:

| Year (\\(n\\)) | Zero rate for an \\(n\\)-year investment (% per annum) | Forward rate for \\(n\\)th year (% per annum) |
|---|---|---|
| 1 | 3.0 | |
| 2 | 4.0 | 5.0 |
| 3 | 4.6 | 5.8 |
| 4 | 5.0 | 6.2 |
| 5 | 5.3 | 6.5 |

#### Table 4.6 (p. 92)
Calculation of duration [Hull §4.8, p. 92; 103]:

| Time (years) | Cash flow (\$) | Present value | Weight | Time weight |
|---|---|---|---|---|
| 0.5 | 5 | 4.709 | 0.050 | 0.025 |
| 1.0 | 5 | 4.435 | 0.047 | 0.047 |
| 1.5 | 5 | 4.176 | 0.044 | 0.066 |
| 2.0 | 5 | 3.933 | 0.042 | 0.083 |
| 2.5 | 5 | 3.704 | 0.039 | 0.098 |
| 3.0 | 105 | 73.256 | 0.778 | 2.333 |
| Total: | 130 | 94.213 | 1.000 | 2.653 |

*(CHECK: The printed "Time weight" rows sum to `2.652`, while the printed Total is `2.653` due to 3-decimal-place rounding of intermediate rows.)*

#### Table 4.7 (p. 97)
Example of rates offered by a bank to its customers [Hull §4.10, p. 97; 110]:

| Maturity (years) | Deposit rate | Mortgage rate |
|---|---|---|
| 1 | 3% | 6% |
| 5 | 3% | 6% |

#### Table 4.8 (p. 98)
Five-year rates are increased in an attempt to match maturities of assets and liabilities [Hull §4.10, p. 98; 113]:

| Maturity (years) | Deposit rate | Mortgage rate |
|---|---|---|
| 1 | 3% | 6% |
| 5 | 4% | 7% |

### Other numeric facts

| Fact | Value as printed | Book page |
|---|---|---|
| Basis point definition | 0.01% per annum | p. 77 [Hull §4.1, p. 77; 66] |
| Number of currencies in traditional daily LIBOR calculation | 10 | p. 78 [Hull §4.1, p. 78; 67] |
| Number of LIBOR borrowing periods | 15 (ranging from one day to one year) | p. 78 [Hull §4.1, p. 78; 67] |
| BBA quote collection and LIBOR publication times (UK time) | 11:00 a.m. (quotes) / 11:30 a.m. (published) | p. 78 [Hull §4.1, p. 78; 67] |
| Average spread of overnight LIBOR over effective federal funds rate (outside Aug 2007–Dec 2008) | about 6 basis points (0.06%) | p. 79 [Hull §4.1, p. 79; 69] |
| Tumultuous period excluded from average LIBOR–fed funds spread | August 2007 to December 2008 | p. 79 [Hull §4.1, p. 79; 69] |
| Base of natural logarithm \\(e\\) | approximately 2.71828 | p. 81 [Hull §4.2, p. 81; 73] |
| Value of \$100 after 1 year at 10% continuous compounding | \$110.52 | p. 81 [Hull §4.2, p. 81; 73] |
| Value of \$100 after 5 years at 5% continuously compounded zero rate | \$128.40 | p. 82 [Hull §4.3, p. 82; 78] |
| Theoretical price of 2-year \$100-principal 6% semiannual bond (using Table 4.2) | \$98.39 | pp. 82–83 [Hull §4.4, pp. 82–83; 79, 80] |
| Bond yield of that 2-year bond (at price \$98.39) | 6.76% | p. 83 [Hull §4.4, p. 83; 80] |
| 2-year par yield (semiannual compounding / continuous compounding) | 6.87% per annum / 6.75% per annum | p. 83 [Hull §4.4, p. 83] |
| General par yield verification values (\\(m=2\\)) | \\(d = 0.87284\\), \\(A = 3.70027\\) | p. 84 [Hull §4.4, p. 84; 81] |
| Bootstrap intermediate value for 1.5-year bond | \\(e^{-1.5R} = 0.85196\\), \\(R = 0.10681\\) (10.681%) | p. 85 [Hull §4.5, p. 85; 84] |
| Bootstrap result for 2-year bond | \\(R = 0.10808\\) (10.808%) | p. 85 [Hull §4.5, p. 85; 85] |
| Linearly interpolated 1.25-year zero rate (from Table 4.4) | 10.6085% | p. 85 [Hull §4.5, p. 85; 85] |
| Bond-price interpolation illustration (2.3-yr 6% at 98; 2.7-yr 6.5% at 99) | 2.5-year 6.25% bond at 98.5 | p. 86 [Hull §4.5, p. 86] |
| Value of \$100 after 1 year at 3% and 2 years at 4% (Table 4.5) | \$103.05 (1 yr) / \$108.33 (2 yr) | p. 86 [Hull §4.6, p. 86; 86] |
| Value of \$100 after 3 years at 4.6% and 4 years at 5% (Table 4.5) | \$114.80 (3 yr) / \$122.14 (4 yr) | p. 87 [Hull §4.6, p. 87; 90] |
| Year-4 forward rate from Eq. (4.5) (\\(T_1=3, T_2=4, R_1=0.046, R_2=0.05\\)) | \\(R_F = 0.062\\) | p. 87 [Hull §4.6, p. 87; 88] |
| Business Snapshot 4.1 yield curve play profit (5.3% received vs. 3% paid) | about 2.3% per year | p. 88 [Hull §4.6, p. 88; 94] |
| Year Macaulay introduced duration | 1938 | p. 92 [Hull §4.8, p. 92; 102] |
| First-period present value and weight in Table 4.6 | \\(5e^{-0.12\times 0.5} = 4.709\\); weight \\(= 0.050\\) | p. 92 [Hull §4.8, p. 92] |
| Rate rise that reduces bank net interest income to zero in Table 4.7 | 3% | p. 97 [Hull §4.10, p. 97; 111] |
| US Savings & Loan failures and Continental Illinois failure | 1980s / 1984 | p. 98 [Hull §4.10, p. 98; 115] |
| Northern Rock wholesale deposit maturity and crisis dates (Business Snapshot 4.2) | 3 months; July 2007 (crisis start), September 2007 (depositor refusal), early 2008 (UK takeover) | p. 98 [Hull §4.10, p. 98; 114] |
| Liquidity risk example loan vs. wholesale deposit maturities | 5-year fixed-rate loans / 3-month wholesale deposits | p. 98 [Hull §4.10, p. 98; 116] |

