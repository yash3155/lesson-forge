### Scene 1: Chapter 4 big question — which rate applies and how is it measured?
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Text: `A bank quotes 10% per annum on a 1-year deposit of $100.`
2. Text: `A trader needs a "risk-free" rate to value a derivative.`
3. Text: `Two questions: Which rate applies? How is it measured?`
SAY:
Suppose a bank offers 10% per annum on a 1-year deposit of \$100 [SHOW 1], while across the trading floor a derivatives analyst needs a safe benchmark rate to value a contract [SHOW 2]. Both situations depend on interest rates, yet neither number is as simple as it looks. Which rate applies when different borrowers carry different risks, and how much does 10% actually pay at the end of the year [SHOW 3]? In this lesson, we answer both questions.
SOURCE: [Hull Ch. 4, p. 77; §4.2, p. 79]

## 4.1 Types of rates

### Scene 2: Where we are and why rate types matter
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: `Section 4.1: Types of rates`
2. Text: `Treasury rates -> LIBOR -> Fed funds -> Repo rates -> "Risk-free" proxy`
SAY:
We begin Section 4.1 by sorting through the main interest rates quoted in financial markets [SHOW 1]. Almost every derivative's value depends on interest rates, so knowing which rate applies to which borrower is essential. We will move from government borrowing rates to interbank rates, overnight central bank reserve rates, and collateralized loans [SHOW 2], before seeing which rate traders use as their benchmark.
SOURCE: [Hull Ch. 4, p. 77; §4.1, pp. 77–79]

### Scene 3: Credit risk and basis points
TEMPLATE: concept_card
DEFINES: interest rate, credit risk, basis point (0.01% per annum)
SHOW:
1. Text: `Lender lends money -> Borrower promises to pay interest and principal`
2. Text: `Higher credit risk (chance of default) -> Higher promised interest rate`
3. Text: `1 basis point = 0.01% per annum`
SAY:
When you lend money to a borrower, they promise to pay you back with extra money on top—that promised return defines the interest rate [SHOW 1]. Naturally, if there is a higher chance the borrower will default and fail to pay as promised—what we call credit risk—you demand a higher interest rate to compensate [SHOW 2]. Because rate differences can be tiny, markets measure them in basis points, where 1 basis point equals 0.01% per annum [SHOW 3].
SOURCE: [Hull §4.1, p. 77]

### Scene 4: Treasury rates — government borrowing in its own currency
TEMPLATE: definition_card
DEFINES: Treasury rates
SHOW:
1. Text: `Government borrows in its own currency (Treasury bills & Treasury bonds)`
2. Text: `Treasury rates: totally risk-free (assumed no default in own currency)`
3. Text: `Examples: US Treasury rates (US dollars), Japanese Treasury rates (yen)`
SAY:
Start with the safest borrower in a country: the national government borrowing in its own currency through Treasury bills and Treasury bonds [SHOW 1]. The rates investors earn on these instruments are called Treasury rates, and they are treated as totally risk-free because a government is assumed never to default on obligations in its own currency [SHOW 2]. For example, US Treasury rates apply to US dollar borrowing, and Japanese Treasury rates apply to yen borrowing [SHOW 3].
SOURCE: [Hull §4.1, p. 77]

### Scene 5: LIBOR — unsecured interbank borrowing
TEMPLATE: definition_card
DEFINES: LIBOR (London Interbank Offered Rate)
SHOW:
1. Text: `LIBOR: London Interbank Offered Rate (unsecured short-term interbank borrowing)`
2. Text: `10 currencies, 15 borrowing periods (1 day to 1 year), published at 11:30 a.m. (UK time)`
3. Text: `Top quarter and bottom quarter discarded; remaining averaged (AA-rated banks)`
SAY:
Next, imagine large banks lending cash to each other without collateral for short periods [SHOW 1]. That rate is LIBOR, short for London Interbank Offered Rate. Traditionally, the British Bankers Association collects quotes just prior to 11:00 a.m. UK time across 10 currencies and 15 periods from 1 day to 1 year, publishing at 11:30 a.m. [SHOW 2]. It discards the top quarter and bottom quarter of quotes and averages the rest, estimating the borrowing rate for a AA-rated bank [SHOW 3].
SOURCE: [Hull §4.1, p. 78]

### Scene 6: The fed funds rate — overnight bank reserves
TEMPLATE: definition_card
DEFINES: federal funds rate, effective federal funds rate, SONIA, EONIA
SHOW:
1. Text: `Surplus reserves at Federal Reserve <-> Banks needing overnight funds`
2. Text: `Federal funds rate (overnight) | Effective federal funds rate (size-weighted average)`
3. Text: `UK: SONIA | Euro zone: EONIA | Overnight LIBOR ~6 basis points (0.06%) higher`
SAY:
In the United States, banks must hold reserves at the Federal Reserve; at day's end, banks with surplus funds lend overnight to banks that need funds [SHOW 1]. This overnight rate is the federal funds rate, and the size-weighted average of brokered trades is the effective federal funds rate [SHOW 2]. The UK uses SONIA and the euro zone uses EONIA. Outside August 2007 to December 2008, overnight LIBOR averaged about 6 basis points, or 0.06%, higher than effective fed funds [SHOW 3].
SOURCE: [Hull §4.1, pp. 78–79]

### Scene 7: Repo rates — secured borrowing with collateral
TEMPLATE: definition_card
DEFINES: repo (repurchase agreement), repo rate, overnight repo, term repo
SHOW:
1. Text: `Sell securities today -> Buy them back later at a slightly higher price`
2. Text: `Repo rate = implied interest (very little credit risk; securities act as collateral)`
3. Text: `Overnight repo (rolled over day to day) vs. Term repo (longer term); below fed funds rate`
SAY:
Unlike LIBOR and federal funds, a repo—or repurchase agreement—is a secured loan [SHOW 1]. A financial institution sells securities it owns and agrees to buy them back later at a slightly higher price; the difference is interest at the repo rate [SHOW 2]. Because the lender keeps the securities if the borrower defaults, credit risk is minimal. Most are overnight repos rolled over day to day, though longer term repos exist, and repo rates sit slightly below fed funds [SHOW 3].
SOURCE: [Hull §4.1, p. 79]

### Scene 8: Misconception check — is LIBOR truly risk-free?
TEMPLATE: misconception_split
DEFINES: risk-free rate
SHOW:
1. Text: `Risk-free rate: the return required on a riskless portfolio in derivatives valuation.`
2. Text: `Misconception: LIBOR is completely risk-free because derivatives dealers use it.`
3. Text: `Correction: LIBOR is a proxy, not risk-free — a AA-rated bank still has a small chance of default.`
SAY:
Derivatives are valued by building a riskless portfolio that must earn the risk-free rate [SHOW 1]. Many beginners hear that traders use LIBOR for this and assume LIBOR itself is completely risk-free [SHOW 2]. That is not true. LIBOR is only a traditional proxy: there is still a small chance that a AA-rated financial institution will default on a short-term loan [SHOW 3]. In Chapter 9, we will see how practitioners have revisited this choice.
SOURCE: [Hull §4.1, p. 79]

## 4.2 Measuring interest rates

### Scene 9: Where we are — from rate types to compounding units
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: `Section 4.1: Which rate? (Treasury, LIBOR, fed funds, repo)`
2. Text: `Section 4.2: How is that rate measured? (Compounding frequency & continuous compounding)`
SAY:
Now that we know the main types of interest rates from Section 4.1 [SHOW 1], Section 4.2 asks how any quoted rate is actually measured [SHOW 2]. Saying a 1-year deposit pays 10% per annum sounds straightforward, yet the exact dollar payout depends entirely on how often interest is compounded. Let's see why compounding frequency acts just like a unit of measurement.
SOURCE: [Hull §4.2, pp. 79–80]

### Scene 10: How compounding frequency changes \$100 at 10% (Table 4.1)
TEMPLATE: comparison_table
DEFINES: compounding frequency
SHOW:
1. Text: `Invest $100 for 1 year at 10% per annum — Table 4.1:`
2. Table row: `Annually (m = 1) | $110.00`
3. Table row: `Semiannually (m = 2) | $110.25`
4. Table row: `Quarterly (m = 4) | $110.38`
5. Table rows: `Monthly (m = 12) -> $110.47 | Weekly (m = 52) -> $110.51 | Daily (m = 365) -> $110.52`
SAY:
Suppose you deposit \$100 for 1 year at 10% per annum [SHOW 1]. With annual compounding, you earn 10% once and end with \$110.00 [SHOW 2]. With semiannual compounding, you earn 5% after 6 months and reinvest it, giving \$110.25 [SHOW 3]. Quarterly compounding pays 2.5% every 3 months, reaching \$110.38 [SHOW 4]. Monthly, weekly, and daily compounding push it to \$110.47, \$110.51, and \$110.52 [SHOW 5]. Compounding frequency is simply the unit of measurement, like kilometers versus miles.
SOURCE: [Hull §4.2, p. 80]

### Scene 11: General formula for discrete compounding — Equation (4.1)
TEMPLATE: formula_derivation
DEFINES: A, n, R, m, equivalent annual interest rate
SHOW:
1. Text: `Invest A for n years at rate R per annum, compounded m times per year:`
2. ```latex
A\left(1 + \frac{R}{m}\right)^{mn}
```
3. ```latex
= 100\left(1 + \frac{0.1}{4}\right)^{4 \times 1}
```
4. ```latex
= 100(1.025)^4 = \$110.38
```
SAY:
Let's turn this pattern into a general formula [SHOW 1]. If you invest an initial amount A for n years at an annual rate R compounded m times per year, each compounding step multiplies your balance by 1 plus R divided by m, repeated m times n times [SHOW 2]. When m equals 1, R is called the equivalent annual interest rate. For \$100 at 10% quarterly for 1 year, we substitute A equals 100, R equals 0.1, m equals 4, and n equals 1 [SHOW 3], giving \$110.38 [SHOW 4].
SOURCE: [Hull §4.2, p. 80]

### Scene 12: Continuous compounding and discounting — Equation (4.2)
TEMPLATE: formula_derivation
DEFINES: continuous compounding, e, discounting
SHOW:
1. Text: `As m tends to infinity -> continuous compounding (e ≈ 2.71828)`
2. ```latex
Ae^{Rn}
```
3. ```latex
= 100e^{0.1 \times 1}
```
4. ```latex
= \$110.52 \quad (\text{discounting multiplies by } e^{-Rn})
```
SAY:
What happens as the compounding frequency m tends to infinity? That limit is continuous compounding, which derivatives pricing uses almost everywhere [SHOW 1]. An investment A growing for n years at continuously compounded rate R becomes A times e raised to R times n, where e is approximately 2.71828 [SHOW 2]. For \$100 at 10% for 1 year, we compute 100 times e to the 0.1 [SHOW 3], giving \$110.52—matching daily compounding—while discounting backward multiplies by e to the minus R times n [SHOW 4].
SOURCE: [Hull §4.2, p. 81]

### Scene 13: Converting between discrete and continuous rates — Equations (4.3) and (4.4)
TEMPLATE: formula_derivation
DEFINES: Rc, Rm
SHOW:
1. Text: `Equating terminal values: A e^(Rc * n) = A (1 + Rm / m)^(m * n)`
2. ```latex
R_c = m\ln\left(1 + \frac{R_m}{m}\right)
```
3. ```latex
R_m = m\left(e^{R_c/m} - 1\right)
```
SAY:
Because banks often quote discrete rates while derivatives formulas use continuous compounding, we need to convert between them. Let Rc be the continuously compounded rate and Rm be the equivalent rate compounded m times per annum; both must grow an amount A to the exact same terminal value over n years [SHOW 1]. Taking natural logarithms gives the continuous rate Rc from Rm [SHOW 2], and inverting with the exponential function gives the discrete rate Rm from Rc [SHOW 3].
SOURCE: [Hull §4.2, p. 81]

### Scene 14: Worked conversions — Examples 4.1 and 4.2
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. ```latex
R_c = m\ln\left(1 + \frac{R_m}{m}\right)
```
2. ```latex
= 2\ln\left(1 + \frac{0.1}{2}\right) = 0.09758 \text{ (9.758\% per annum)}
```
3. ```latex
R_m = m\left(e^{R_c/m} - 1\right)
```
4. ```latex
= 4\left(e^{0.08/4} - 1\right) = 0.0808 \text{ (8.08\% per annum)}
```
5. Text: `Quarterly interest on $1,000 loan = $1,000 × (0.0808 / 4) = $20.20`
SAY:
Let's work through two examples. In Example 4.1, we convert 10% per annum with semiannual compounding to continuous compounding using Equation (4.3) [SHOW 1]. Setting m to 2 and Rm to 0.1 gives 2 times the natural log of 1 plus 0.05, which equals 0.09758, or 9.758% per annum [SHOW 2]. In Example 4.2, a lender quotes 8% continuous with quarterly payments, so we use Equation (4.4) [SHOW 3]. With m at 4 and Rc at 0.08, we get 0.0808, or 8.08% per annum [SHOW 4], requiring \$20.20 each quarter on a \$1,000 loan [SHOW 5].
SOURCE: [Hull §4.2, pp. 81–82]

### Scene 15: Lesson recap and bridge to zero rates
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: `Section 4.1: Treasury rates, LIBOR, fed funds, and repo rates differ by credit risk and collateral.`
2. Text: `Section 4.2: Compounding frequency sets the unit; continuous compounding uses Ae^(Rn) and e^(-Rn).`
3. Text: `Next (Section 4.3): Zero rates — pure single-payout rates over n years.`
SAY:
To wrap up, Section 4.1 showed how credit risk and collateral separate Treasury rates, LIBOR, fed funds, and repo rates, and why LIBOR is only a proxy for the risk-free rate [SHOW 1]. Section 4.2 showed that compounding frequency is a unit of measurement, and how to convert between discrete and continuous rates [SHOW 2]. Next, in Section 4.3, we look at zero-coupon rates, which measure returns when all cash arrives in a single payout at maturity [SHOW 3].
SOURCE: [Hull §4.1–4.3, pp. 77–82]

## 4.3 Zero rates

### Scene 16: Where we are and why zero rates matter
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: `Section 4.2: Continuous compounding (Ae^(Rn))`
2. Text: `Section 4.3: Zero rates — pure single-payout rates`
SAY:
In Section 4.2, we saw how compounding frequency works as a unit of measurement and how continuous compounding grows an investment exponentially [SHOW 1]. Now in Section 4.3, we look at the cleanest building block in interest rate markets: the zero rate [SHOW 2]. Before we can value complex bonds, we need a rate that measures a pure, single-payout investment from today to a future date.
SOURCE: [Hull §4.2–4.3, pp. 81–82]

### Scene 17: Defining the n-year zero-coupon interest rate
TEMPLATE: definition_card
DEFINES: n-year zero-coupon interest rate, n-year spot rate, n-year zero rate, n-year zero
SHOW:
1. Text: `Invest $100 today for n years -> Receive all interest and principal at year n (no intermediate payments).`
2. Text: `n-year zero-coupon interest rate (n-year spot rate / n-year zero rate / n-year zero)`
3. Text: `Example: 5-year zero rate = 5% per annum (continuously compounded)`
SAY:
Imagine putting \$100 into an investment that starts today and lasts for n years, where you receive zero payments along the way and collect all your interest and principal in one lump sum at the end of year n [SHOW 1]. The annual interest rate earned on that single-payout investment is called the n-year zero-coupon interest rate—also known as the n-year spot rate, n-year zero rate, or simply the n-year zero [SHOW 2]. For instance, suppose the 5-year zero rate with continuous compounding is quoted as 5% per annum [SHOW 3].
SOURCE: [Hull §4.3, p. 82]

### Scene 18: Growing \$100 at a 5-year zero rate
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. ```latex
Ae^{Rn}
```
2. ```latex
= 100e^{0.05 \times 5}
```
3. ```latex
= 128.40
```
SAY:
Let's see how much that \$100 grows to over 5 years. Because there are no intermediate payouts, we apply our continuous compounding formula from Section 4.2, multiplying the initial amount by e raised to the rate times the number of years [SHOW 1]. Substituting an initial amount of 100, a rate of 0.05, and a horizon of 5 years gives 100 times e to the 0.05 times 5 [SHOW 2]. Calculating that out, the \$100 grows to \$128.40 at the end of 5 years [SHOW 3].
SOURCE: [Hull §4.3, p. 82]

### Scene 19: Misconception check — do coupon bonds directly reveal zero rates?
TEMPLATE: misconception_split
DEFINES: coupon
SHOW:
1. Text: `5-year government bond paying a 6% coupon`
2. Text: `Misconception: The bond's price by itself determines the 5-year Treasury zero rate.`
3. Text: `Correction: Coupons pay cash before year 5, so the price mixes earlier maturities.`
SAY:
Most interest rates we observe directly in the market are not pure zero rates. Consider a 5-year government bond that pays a 6% coupon—periodic interest payments made before maturity [SHOW 1]. A common mistake is thinking that this bond's price directly tells you the 5-year Treasury zero rate [SHOW 2]. In reality, it does not, because part of the bond's return arrives as coupons prior to the end of year 5 [SHOW 3]. Later in Section 4.5, we will see how to extract zero rates from coupon-bearing bonds.
SOURCE: [Hull §4.3, p. 82]

## 4.4 Bond pricing

### Scene 20: Where we are — from zero rates to pricing bonds
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: `Section 4.3: Zero rates (single payout at maturity)`
2. Text: `Section 4.4: Bond pricing, bond yield, and par yield`
SAY:
Now that Section 4.3 has defined pure zero rates for single payouts [SHOW 1], Section 4.4 puts them to work pricing real-world bonds that make multiple payments over time [SHOW 2]. We will calculate a bond's theoretical price by discounting each payment separately, then see how traders summarize that price with two standard measures: bond yield and par yield.
SOURCE: [Hull §4.3–4.4, pp. 82–83]

### Scene 21: How a bond's theoretical price is built
TEMPLATE: definition_card
DEFINES: principal, par value, face value, theoretical price of a bond
SHOW:
1. Text: `Bond cash flows: periodic coupons + principal (par value / face value) at maturity`
2. Text: `Theoretical price = present value of all cash flows received by the bond's owner`
3. Text: `More accurate approach: use a different zero rate for each cash flow`
SAY:
Most bonds pay periodic coupons to the holder and repay the bond's principal—also called its par value or face value—at the end of its life [SHOW 1]. The theoretical price of a bond is the present value of all the cash flows the owner will receive [SHOW 2]. While bond traders sometimes discount every cash flow at the same rate, a more accurate approach is to discount each cash flow using the specific zero rate for that payment's maturity [SHOW 3].
SOURCE: [Hull §4.4, p. 82]

### Scene 22: Treasury zero rates for our 2-year bond example (Table 4.2)
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Text: `Table 4.2: Treasury zero rates (continuously compounded)`
2. Table row: `0.5 years | 5.0%`
3. Table row: `1.0 years | 5.8%`
4. Table row: `1.5 years | 6.4%`
5. Table row: `2.0 years | 6.8%`
SAY:
To see this in action, look at the continuously compounded Treasury zero rates in Table 4.2 [SHOW 1]. A payment arriving in 0.5 years is discounted at 5.0% [SHOW 2]. A payment at 1.0 year uses 5.8% [SHOW 3]. At 1.5 years, the zero rate is 6.4% [SHOW 4], and at 2.0 years, it is 6.8% [SHOW 5]. Each future date has its own discount rate.
SOURCE: [Hull §4.4, p. 82]

### Scene 23: Calculating the theoretical bond price
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: `2-year Treasury bond: $100 principal, 6% per annum semiannually ($3 every 6 months)`
2. ```latex
\text{Bond price} = \sum (\text{cash flow}) \times e^{-(\text{zero rate}) \times (\text{time})}
```
3. ```latex
= 3e^{-0.05 \times 0.5} + 3e^{-0.058 \times 1.0} + 3e^{-0.064 \times 1.5} + 103e^{-0.068 \times 2.0}
```
4. ```latex
= 98.39 \text{ (\$98.39)}
```
SAY:
Suppose a 2-year Treasury bond with a \$100 principal pays coupons of 6% per annum semiannually—meaning \$3 every 6 months, plus the \$100 principal at year 2 [SHOW 1]. To find its theoretical price, we discount each cash flow at the zero rate for its date and add them together [SHOW 2]. We discount \$3 at 5.0% for 0.5 years, \$3 at 5.8% for 1.0 year, \$3 at 6.4% for 1.5 years, and \$103 at 6.8% for 2.0 years [SHOW 3]. Summing those present values gives \$98.39 [SHOW 4].
SOURCE: [Hull §4.4, pp. 82–83]

### Scene 24: Finding the bond yield
TEMPLATE: worked_example
DEFINES: bond yield, y
SHOW:
1. Text: `Bond yield (y): single discount rate equating present value of all cash flows to market price ($98.39)`
2. ```latex
3e^{-y \times 0.5} + 3e^{-y \times 1.0} + 3e^{-y \times 1.5} + 103e^{-y \times 2.0} = 98.39
```
3. ```latex
y = 6.76\% \text{ (solved iteratively, e.g., Newton–Raphson)}
```
SAY:
Now suppose that \$98.39 is also the bond's market price. A bond's yield, denoted y, is the single discount rate that, when applied to every cash flow, produces a price equal to the market price [SHOW 1]. Replacing all four individual zero rates with one continuously compounded rate y gives an equation summing the discounted \$3 coupons and \$103 final payment to 98.39 [SHOW 2]. Solving this iteratively—using trial and error or the Newton–Raphson method—gives a bond yield of 6.76% [SHOW 3].
SOURCE: [Hull §4.4, p. 83]

### Scene 25: Defining and deriving the par yield
TEMPLATE: formula_derivation
DEFINES: par yield, c, d, A, m
SHOW:
1. Text: `Par yield (c): coupon rate making bond price equal to par value (100)`
2. ```latex
\frac{c}{2}e^{-0.05 \times 0.5} + \frac{c}{2}e^{-0.058 \times 1.0} + \frac{c}{2}e^{-0.064 \times 1.5} + \left(100 + \frac{c}{2}\right)e^{-0.068 \times 2.0} = 100
```
3. ```latex
c = 6.87 \text{ (6.87\% per annum semiannual; 6.75\% continuous)}
```
4. ```latex
100 = A\frac{c}{m} + 100d \implies c = \frac{(100 - 100d)m}{A}
```
SAY:
Another key benchmark is the par yield, denoted c: the coupon rate that makes a bond's price equal its par value of 100 [SHOW 1]. Assuming semiannual coupons of c divided by 2, we set the discounted cash flows using Table 4.2 equal to 100 [SHOW 2], which solves to a 2-year par yield of 6.87% per annum with semiannual compounding, or 6.75% continuously compounded [SHOW 3]. More generally, if d is the present value of \$1 at maturity, A is the value of an annuity paying \$1 on each coupon date, and m is payments per year, setting 100 equal to the coupons plus principal gives the general par yield formula [SHOW 4].
SOURCE: [Hull §4.4, pp. 83–84]

### Scene 26: Verifying the general par yield formula
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: `m = 2 payments per year | d = e^(-0.068 × 2) = 0.87284 | A = 3.70027`
2. ```latex
c = \frac{(100 - 100d)m}{A}
```
3. ```latex
= \frac{(100 - 100 \times 0.87284) \times 2}{3.70027}
```
4. ```latex
= 6.87\% \text{ per annum}
```
SAY:
Let's verify that general formula on our 2-year bond. With 2 payments per year, discounting \$1 at 6.8% for 2 years gives d equals 0.87284, and summing the \$1 discount factors across all four coupon dates gives an annuity value A of 3.70027 [SHOW 1]. Starting from our par yield formula [SHOW 2], we substitute d, m, and A into the numerator and denominator [SHOW 3], confirming a par yield of 6.87% per annum [SHOW 4].
SOURCE: [Hull §4.4, p. 84]

### Scene 27: Recap and bridge to bootstrapping zero rates
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: `Section 4.3: n-year zero rate = single-payout rate with no intermediate payments.`
2. Text: `Section 4.4: Theoretical bond price uses each cash flow's zero rate; bond yield uses one rate; par yield sets price to 100.`
3. Text: `Next (Section 4.5): Determining Treasury zero rates via the bootstrap method.`
SAY:
To recap, Section 4.3 introduced the n-year zero rate as the return on a single-payout investment with no intermediate cash flows [SHOW 1]. Section 4.4 showed how to price a coupon bond accurately using a separate zero rate for each payment, and how bond yield and par yield summarize that pricing [SHOW 2]. Next, in Section 4.5, we turn this around and learn the bootstrap method for extracting Treasury zero rates directly from market bond prices [SHOW 3].
SOURCE: [Hull §4.3–4.5, pp. 82–84]

## 4.5 Determining Treasury zero rates

### Scene 28: Where we are — extracting zero rates from market prices
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: `Section 4.4: Used Treasury zero rates to price coupon bonds`
2. Text: `Section 4.5: How do trading desks determine Treasury zero rates from market prices?`
SAY:
In Section 4.4, we took a table of Treasury zero rates as given and used them to calculate a bond's theoretical price [SHOW 1]. Now, in Section 4.5, we flip the problem around [SHOW 2]. In real markets, most government bonds pay coupons, so pure zero rates are not always handed to us directly. Let's see how trading desks extract Treasury zero rates from actual bond prices.
SOURCE: [Hull §4.4–4.5, pp. 82–84]

### Scene 29: Observing strips and introducing the bootstrap method
TEMPLATE: definition_card
DEFINES: strips, bootstrap method
SHOW:
1. Text: `Method 1: Observe yields on strips (coupons sold separately from principal)`
2. Text: `Method 2: Bootstrap method — extract zero rates step by step from T-bills and coupon bonds`
3. Text: `Start with short-term zero-coupon bonds -> move to longer coupon-bearing bonds`
SAY:
One way to find Treasury zero rates is to observe yields on strips—zero-coupon bonds synthetically created by traders when they sell the coupons on a Treasury bond separately from its principal [SHOW 1]. A second, very popular approach uses Treasury bills and coupon-bearing bonds through a step-by-step procedure called the bootstrap method [SHOW 2]. You start with short-term bonds that pay no coupons, then move progressively to longer-term coupon bonds, ensuring each new zero rate matches market prices [SHOW 3].
SOURCE: [Hull §4.5, p. 84]

### Scene 30: Calculating zero rates for short-term bonds in Table 4.3
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Table rows (Table 4.3, first 3 bonds): `0.25 yr, $0 coupon, price $97.5 | 0.50 yr, $0 coupon, price $94.9 | 1.00 yr, $0 coupon, price $90.0`
2. ```latex
100 = B e^{Rn}
```
3. ```latex
100 = 97.5e^{R \times 0.25} \implies R = 10.127\% \text{ per annum}
```
4. ```latex
100 = 94.9e^{R \times 0.5} \implies R = 10.469\% \quad | \quad 100 = 90e^{R \times 1.0} \implies R = 10.536\%
```
SAY:
Look at the first three bonds in Table 4.3, each with a \$100 principal and no coupons, lasting 0.25, 0.50, and 1.00 years [SHOW 1]. Because they have only one payout, the bond price grows continuously to 100 at maturity [SHOW 2]. For the 3-month bond costing 97.5, compounding for 0.25 years gives a zero rate of 10.127% per annum [SHOW 3]. Repeating this for 94.9 over 0.5 years and 90.0 over 1.0 year gives 10.469% and 10.536% [SHOW 4].
SOURCE: [Hull §4.5, p. 84]

### Scene 31: Bootstrapping the 1.5-year zero rate
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: `Table 4.3, Bond 4: 1.50 years, $8 annual coupon ($4 every 6 months), price $96.0`
2. ```latex
4e^{-0.10469 \times 0.5} + 4e^{-0.10536 \times 1.0} + 104e^{-R \times 1.5} = 96
```
3. ```latex
e^{-1.5R} = 0.85196
```
4. ```latex
R = -\ln(0.85196) / 1.5 = 0.10681 \text{ (10.681\%)}
```
SAY:
Now move to the fourth bond in Table 4.3, which lasts 1.50 years, sells for \$96, and pays \$4 at 6 months, \$4 at 1 year, and \$104 at 1.5 years [SHOW 1]. We discount the first two coupons using our 6-month rate of 10.469% and 1-year rate of 10.536%, leaving only the 1.5-year zero rate unknown [SHOW 2]. Isolating that unknown exponential term gives 0.85196 [SHOW 3]. Taking the negative natural log and dividing by 1.5 yields 0.10681, or 10.681% [SHOW 4].
SOURCE: [Hull §4.5, pp. 84–85]

### Scene 32: Bootstrapping the 2-year zero rate and completing Table 4.4
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: `Table 4.3, Bond 5: 2.00 years, $12 annual coupon ($6 every 6 months), price $101.6`
2. ```latex
6e^{-0.10469 \times 0.5} + 6e^{-0.10536 \times 1.0} + 6e^{-0.10681 \times 1.5} + 106e^{-R \times 2.0} = 101.6
```
3. ```latex
R = 0.10808 \text{ (10.808\%)}
```
4. Table 4.4: `0.25 yr: 10.127% | 0.50 yr: 10.469% | 1.00 yr: 10.536% | 1.50 yr: 10.681% | 2.00 yr: 10.808%`
SAY:
Finally, take the 2-year bond selling for \$101.6 with a \$12 annual coupon, paying \$6 every 6 months [SHOW 1]. We discount the 0.5-year, 1-year, and 1.5-year \$6 coupons using the three zero rates we already found, plus the final \$106 at the unknown 2-year rate, setting the sum equal to 101.6 [SHOW 2]. Solving gives 0.10808, or 10.808% [SHOW 3], completing all five continuously compounded zero rates in Table 4.4 [SHOW 4].
SOURCE: [Hull §4.5, pp. 84–85]

### Scene 33: Plotting and interpolating the zero curve (Figure 4.1)
TEMPLATE: line_chart
DEFINES: zero curve
SHOW:
1. Chart points (Figure 4.1 / Table 4.4): `(0.25, 10.127%), (0.50, 10.469%), (1.00, 10.536%), (1.50, 10.681%), (2.00, 10.808%)`
2. Text: `Zero curve: linear between bootstrapped points; horizontal before first and beyond last point`
3. Text: `1.25-year zero rate = 0.5 × 10.536 + 0.5 × 10.681 = 10.6085%`
4. Text: `Bond-price interpolation: 2.3-yr 6% (98) and 2.7-yr 6.5% (99) -> 2.5-yr 6.25% (98.5)`
SAY:
Plotting these zero rates against maturity creates the zero curve [SHOW 1]. Analysts commonly assume the zero curve is linear between bootstrapped points and horizontal before the first point and beyond the last [SHOW 2]. For example, halfway between 1.00 and 1.50 years, the 1.25-year zero rate is 10.6085% [SHOW 3]. When real bonds lack exact maturities like 1.5 or 2.0 years, analysts interpolate bond prices first—for instance, estimating a 2.5-year, 6.25% bond at 98.5 from 2.3-year and 2.7-year bonds [SHOW 4].
SOURCE: [Hull §4.5, pp. 85–86]

## 4.6 Forward rates

### Scene 34: Where we are — from today's zero curve to future rates
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: `Section 4.5: Built today's zero curve using the bootstrap method`
2. Text: `Section 4.6: What future interest rates are implied by today's zero curve?`
SAY:
In Section 4.5, we learned how to bootstrap today's zero curve from market bond prices [SHOW 1]. Now, in Section 4.6, we ask what that curve tells us about the future [SHOW 2]. If a 1-year zero rate and a 2-year zero rate are different today, they imply a specific interest rate for the second year alone—and as we will see, banks can even lock that rate in.
SOURCE: [Hull §4.5–4.6, pp. 84–86]

### Scene 35: Intuition and definition of forward interest rates (Table 4.5)
TEMPLATE: definition_card
DEFINES: forward interest rate
SHOW:
1. Text: `1-year zero rate = 3.0% ($103.05 in 1 yr) | 2-year zero rate = 4.0% ($108.33 in 2 yrs)`
2. Text: `Forward interest rate: future rate implied by today's zero rates (5.0% for year 2)`
3. Table 4.5 rows: `Yr 1: 3.0% | Yr 2: 4.0% (fwd 5.0%) | Yr 3: 4.6% (fwd 5.8%) | Yr 4: 5.0% (fwd 6.2%) | Yr 5: 5.3% (fwd 6.5%)`
SAY:
Suppose the 1-year continuously compounded zero rate is 3.0% and the 2-year zero rate is 4.0%, growing \$100 to \$103.05 in 1 year and \$108.33 in 2 years [SHOW 1]. To turn \$103.05 into \$108.33 during the second year, year 2 must earn 5.0% per annum. That implied future rate is a forward interest rate [SHOW 2]. Table 4.5 lists the zero rates and implied 1-year forward rates out to 5 years [SHOW 3].
SOURCE: [Hull §4.6, pp. 86–87]

### Scene 36: General forward rate formula — Equation (4.5)
TEMPLATE: formula_derivation
DEFINES: R1, R2, T1, T2, RF
SHOW:
1. Text: `R1, R2 = zero rates for maturities T1, T2 | RF = forward rate between T1 and T2`
2. ```latex
R_F = \frac{R_2 T_2 - R_1 T_1}{T_2 - T_1}
```
3. ```latex
= \frac{0.05 \times 4 - 0.046 \times 3}{4 - 3}
```
4. ```latex
= 0.062 \text{ (6.2\% per annum)}
```
SAY:
Let's write the general formula. Call R1 and R2 the continuously compounded zero rates for maturities T1 and T2, and RF the forward rate between T1 and T2 [SHOW 1]. In Equation (4.5), we take total cumulative interest to T2, subtract total cumulative interest to T1, and divide by the time gap [SHOW 2]. For year 4 in Table 4.5, we plug in 0.05 over 4 years minus 0.046 over 3 years, divided by 1 year [SHOW 3], giving 0.062, or 6.2% [SHOW 4].
SOURCE: [Hull §4.6, p. 87]

### Scene 37: Misconception check — where forward rates sit relative to zero rates
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. ```latex
R_F = R_2 + (R_2 - R_1)\frac{T_1}{T_2 - T_1}
```
2. Text: `Misconception: On an upward-sloping zero curve, the forward rate lies between R1 and R2.`
3. Text: `Correction: When R2 > R1, RF is greater than R2 (and less than R2 when R2 < R1).`
SAY:
Rewriting Equation (4.5) as Equation (4.6) shows the forward rate equals R2 plus an adjustment proportional to R2 minus R1 [SHOW 1]. Beginners often assume that if the zero curve slopes upward, the forward rate for the next period must sit between R1 and R2 [SHOW 2]. That is false. Because R2 exceeds R1, the adjustment is positive, so the forward rate RF is actually greater than R2—pulling the average up—and less than R2 when downward sloping [SHOW 3].
SOURCE: [Hull §4.6, p. 87]

### Scene 38: Instantaneous forward rate and zero-coupon bond prices
TEMPLATE: formula_derivation
DEFINES: instantaneous forward rate, P(0, T)
SHOW:
1. Text: `Take limit as T2 approaches T1 = T:`
2. ```latex
R_F = R + T\frac{\partial R}{\partial T}
```
3. Text: `P(0, T) = price of zero-coupon bond maturing at T = e^(-RT)`
4. ```latex
R_F = -\frac{\partial}{\partial T}\ln P(0, T)
```
SAY:
What if we shrink the future window so T2 approaches T1, calling that common maturity T [SHOW 1]? Equation (4.6) then gives the instantaneous forward rate for a very short period starting at T: the zero rate R plus T times the slope of the zero curve [SHOW 2]. Equivalently, if P(0, T) is the price today of a zero-coupon bond paying \$1 at time T [SHOW 3], the instantaneous forward rate equals minus the derivative of the natural log of that bond price with respect to T [SHOW 4].
SOURCE: [Hull §4.6, pp. 87–88]

### Scene 39: Locking in forward rates and yield curve plays
TEMPLATE: cashflow_timeline
DEFINES: yield curve play
SHOW:
1. Text: `Borrow $100 at 3% for 1 year -> Cash outflow at year 1: 100e^(0.03 × 1) = $103.05`
2. Text: `Invest $100 at 4% for 2 years -> Cash inflow at year 2: 100e^(0.04 × 2) = $108.33`
3. Text: `Since 108.33 = 103.05e^(0.05), forward rate of 5% is locked in for year 2`
4. Text: `Yield curve play (Business Snapshot 4.1): borrow short, invest long, speculating rates differ from forwards`
SAY:
A large institution that can borrow and lend at Table 4.5 rates can actually lock in forward rates. Borrow \$100 at 3% for 1 year, creating a \$103.05 outflow at year 1 [SHOW 1], and invest \$100 at 4% for 2 years, creating a \$108.33 inflow at year 2 [SHOW 2]. Because 108.33 equals 103.05 compounded at 5%, the bank locks in a 5% return in year 2 [SHOW 3]. Conversely, rolling over short-term borrowing to fund a long-term investment is a yield curve play [SHOW 4].
SOURCE: [Hull §4.6, pp. 87–88]

### Scene 40: Recap and bridge to forward rate agreements
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: `Section 4.5: Bootstrap method extracts Treasury zero rates sequentially to build the zero curve.`
2. Text: `Section 4.6: Forward rates are future rates implied by today's zero curve (RF = (R2T2 - R1T1)/(T2 - T1)).`
3. Text: `Next (Section 4.7): Forward rate agreements (FRAs) — contracts that lock in a future rate.`
SAY:
To recap, Section 4.5 showed how the bootstrap method extracts Treasury zero rates step by step from market bond prices to form the zero curve [SHOW 1]. Section 4.6 showed how today's zero rates imply forward interest rates for future periods, and why upward-sloping curves produce forward rates above the longer zero rate [SHOW 2]. Next, in Section 4.7, we look at forward rate agreements—over-the-counter contracts built directly on these forward rates [SHOW 3].
SOURCE: [Hull §4.5–4.7, pp. 84–88]

## 4.7 Forward rate agreements

### Scene 41: Where we are — locking in forward rates
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: `Section 4.6: Forward rates (future rates implied by today's zero curve)`
2. Text: `Section 4.7: Forward rate agreements (FRAs) — contracts that fix a future rate`
SAY:
In Section 4.6, we saw how today's zero rates imply forward interest rates for future periods [SHOW 1]. Now, in Section 4.7, we look at a practical over-the-counter contract built on those rates: the forward rate agreement [SHOW 2]. Instead of just calculating an implied future rate on paper, companies and banks use this contract to lock in the interest rate on future borrowing or lending.
SOURCE: [Hull §4.6–4.7, pp. 86–88]

### Scene 42: Defining the forward rate agreement (FRA)
TEMPLATE: definition_card
DEFINES: forward rate agreement (FRA), RK, RM, L
SHOW:
1. Text: `Fix the interest rate on borrowing or lending principal L between future times T1 and T2 (usually at LIBOR).`
2. Text: `Forward rate agreement (FRA): OTC contract exchanging fixed rate RK for realized LIBOR RM.`
3. Text: `Compounding frequency of RK, RF, and RM matches the period length T2 − T1 (e.g., 0.5 = semiannual, 0.25 = quarterly).`
SAY:
Suppose a company wants to fix the interest rate that will apply to borrowing or lending a principal L between future times T1 and T2, where the benchmark is normally LIBOR [SHOW 1]. An over-the-counter contract that does this is called a forward rate agreement, or FRA: one side receives a fixed rate RK and pays the actual LIBOR rate RM observed at T1 [SHOW 2]. Matching market practice, RK, RF, and RM are compounded at a frequency equal to the period length—semiannual for 0.5 years, quarterly for 0.25 years [SHOW 3].
SOURCE: [Hull §4.7, pp. 88–89]

### Scene 43: Cash flows on a 3-month FRA — Example 4.3
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: `Example 4.3: Receive 4% fixed, pay 3-month LIBOR on $100 million for 3 months starting in 3 years (quarterly compounding).`
2. Text: `If 3-month LIBOR = 4.5%:`
3. ```latex
100,000,000 \times (0.04 - 0.045) \times 0.25 = -\$125,000 \quad (\text{at 3.25-year point})
```
4. ```latex
\frac{-125,000}{1 + 0.045 \times 0.25} = -\$123,609 \quad (\text{at 3-year point})
```
SAY:
Look at Example 4.3. A company enters an FRA to receive 4% fixed and pay 3-month LIBOR on \$100 million for a 3-month period starting in 3 years [SHOW 1]. If 3-month LIBOR turns out to be 4.5% [SHOW 2], the lender loses 0.5% for 0.25 years on \$100 million, paying -\$125,000 at the 3.25-year point [SHOW 3]. Because FRAs usually settle at the start of the period, discounting by 1 plus 0.045 times 0.25 gives -\$123,609 at year 3, while the opposite party receives +\$125,000 or +\$123,609 [SHOW 4].
SOURCE: [Hull §4.7, pp. 88–89]

### Scene 44: General FRA payoff formulas — Equations (4.7) and (4.8)
TEMPLATE: formula_derivation
DEFINES: none
SHOW:
1. Text: `Company X (receives fixed RK) and Company Y (pays fixed RK) for period T1 to T2:`
2. ```latex
L(R_K - R_M)(T_2 - T_1) \quad (\text{Eq. 4.7, to X at } T_2)
```
3. ```latex
L(R_M - R_K)(T_2 - T_1) \quad (\text{Eq. 4.8, to Y at } T_2)
```
4. ```latex
\frac{L(R_K - R_M)(T_2 - T_1)}{1 + R_M(T_2 - T_1)} \quad \text{and} \quad \frac{L(R_M - R_K)(T_2 - T_1)}{1 + R_M(T_2 - T_1)} \quad (\text{settled at } T_1)
```
SAY:
We can write these payoffs generally for company X, who lends and receives fixed, and company Y, who borrows and pays fixed [SHOW 1]. At time T2, company X receives the principal multiplied by the fixed-minus-LIBOR rate spread and the period length [SHOW 2], while company Y receives the opposite sign [SHOW 3]. When the FRA settles early at time T1, each T2 payoff is divided by 1 plus the realized LIBOR rate times the period length to discount it back to T1 [SHOW 4].
SOURCE: [Hull §4.7, p. 89]

### Scene 45: Misconception check — valuing an FRA and mark-to-market value
TEMPLATE: misconception_split
DEFINES: mark-to-market (MTM) value
SHOW:
1. Text: `Mark-to-market (MTM) value: market value of a derivative at a particular time (0 at inception when RK = RF).`
2. Text: `Misconception: Valuing an FRA requires forecasting future LIBOR, and all rates in the formula use continuous compounding.`
3. Text: `Correction: Assume forward rates are realized (RM = RF) and discount at continuous risk-free rate R2; RK and RF use T2 − T1 compounding.`
SAY:
When an FRA starts, RK equals today's forward rate RF, so its value is zero; later, as rates move, it gains or loses mark-to-market, or MTM, value [SHOW 1]. Beginners often think valuing an FRA requires forecasting future LIBOR and using continuous compounding for every rate [SHOW 2]. In fact, you value an FRA by assuming today's forward rate is realized and discounting at the continuous risk-free zero rate R2, while RK and RF keep their period-length compounding [SHOW 3].
SOURCE: [Hull §4.7, pp. 89–90]

### Scene 46: FRA valuation formulas — Equations (4.9) and (4.10)
TEMPLATE: formula_derivation
DEFINES: VFRA
SHOW:
1. Text: `Pair the FRA receiving RK with an offsetting FRA paying RF (value = 0):`
2. ```latex
\text{Total payoff at } T_2 = L(R_K - R_F)(T_2 - T_1)
```
3. ```latex
V_{\text{FRA}} = L(R_K - R_F)(T_2 - T_1)e^{-R_2 T_2} \quad (\text{Eq. 4.9, } R_K \text{ received})
```
4. ```latex
V_{\text{FRA}} = L(R_F - R_K)(T_2 - T_1)e^{-R_2 T_2} \quad (\text{Eq. 4.10, } R_K \text{ paid})
```
SAY:
To see why this works, pair an FRA receiving RK with a zero-value FRA paying today's forward rate RF [SHOW 1]. Realized LIBOR cancels out, leaving a certain payoff at T2 equal to the principal times the fixed-minus-forward spread and the period length [SHOW 2]. Discounting that certain payoff at the continuous risk-free rate R2 gives Equation (4.9) for the MTM value VFRA when RK is received [SHOW 3], and reversing the rate difference gives Equation (4.10) when RK is paid [SHOW 4].
SOURCE: [Hull §4.7, p. 90]

### Scene 47: Valuing an FRA in practice — Example 4.4
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: `Example 4.4: T1 = 1.5 yrs, T2 = 2 yrs, RF = 5% (semiannual), RK = 5.8% (semiannual), L = $100 million, R2 = 4% (continuous).`
2. ```latex
V_{\text{FRA}} = L(R_K - R_F)(T_2 - T_1)e^{-R_2 T_2}
```
3. ```latex
= 100,000,000 \times (0.058 - 0.050) \times 0.5e^{-0.04 \times 2}
```
4. ```latex
= \$369,200
```
SAY:
Let's apply this in Example 4.4. Between 1.5 and 2 years, forward LIBOR is 5% and a company receives 5.8% fixed on \$100 million, both semiannually compounded, while the 2-year continuous risk-free rate is 4% [SHOW 1]. Starting from Equation (4.9) [SHOW 2], we multiply \$100 million by the 0.058 minus 0.050 spread, times the 0.5-year period, and discount for 2 years at 4% [SHOW 3]. That gives an FRA value of \$369,200 [SHOW 4].
SOURCE: [Hull §4.7, pp. 90–91]

## 4.8 Duration

### Scene 48: Where we are — from rate contracts to bond sensitivity
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: `Section 4.7: Valued FRAs for a single future rate period`
2. Text: `Section 4.8: Duration — how long bondholders wait & how bond prices react to yield shifts`
SAY:
In Section 4.7, we valued FRAs tied to a single future interest rate period [SHOW 1]. Now, in Section 4.8, we step up to full bonds and bond portfolios [SHOW 2]. We will define duration—a single number that measures both the average wait for a bond's cash flows and how sensitively the bond's price reacts when yields move.
SOURCE: [Hull §4.7–4.8, pp. 90–91]

### Scene 49: Intuition and definition of duration
TEMPLATE: definition_card
DEFINES: duration (D), ci, ti, B
SHOW:
1. Text: `n-year zero-coupon bond: wait = n years | n-year coupon bond: average wait < n years`
2. Text: `Duration (D): weighted-average time until bond cash flows ci at times ti are received (weight = PV of cash flow / bond price B).`
3. Text: `All discounting uses the bond's single yield y (not separate zero rates).`
SAY:
A zero-coupon bond lasting n years pays nothing until year n, so your wait is n years; a coupon bond pays cash earlier, so your average wait is less than n years [SHOW 1]. Duration, denoted D, measures that average wait: each payment time ti is weighted by the present value of its cash flow ci as a share of the bond price B [SHOW 2]. Importantly, for duration, every cash flow is discounted at the bond's single yield y rather than separate zero rates [SHOW 3].
SOURCE: [Hull §4.8, p. 91]

### Scene 50: Bond price and duration formulas — Equations (4.11) and (4.12)
TEMPLATE: formula_derivation
DEFINES: none
SHOW:
1. ```latex
B = \sum_{i=1}^{n} c_i e^{-y t_i} \quad (\text{Eq. 4.11})
```
2. ```latex
D = \frac{\sum_{i=1}^{n} t_i c_i e^{-y t_i}}{B} \quad (\text{Eq. 4.12})
```
3. ```latex
D = \sum_{i=1}^{n} t_i \left[\frac{c_i e^{-y t_i}}{B}\right] \quad (\text{weights sum to } 1.0)
```
SAY:
Here is how that looks mathematically. Equation (4.11) writes the bond price B as the sum of each cash flow ci discounted at the continuous yield y over its time ti [SHOW 1]. Equation (4.12) defines duration D by multiplying each present value by its payment time ti, summing across all payments, and dividing by B [SHOW 2]. Rewriting it as a weighted sum makes clear that the present-value weights add up to 1.0 [SHOW 3].
SOURCE: [Hull §4.8, p. 91]

### Scene 51: Computing duration step by step — Table 4.6
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Text: `3-year 10% coupon bond, $100 face value, continuous yield y = 12% ($5 every 6 months) — Table 4.6:`
2. Table row: `0.5 yrs | $5 | PV = 4.709 (5e^(-0.12×0.5)) | Weight = 0.050 | Time weight = 0.025`
3. Table rows: `1.0: 5 / 4.435 / 0.047 / 0.047 | 1.5: 5 / 4.176 / 0.044 / 0.066 | 2.0: 5 / 3.933 / 0.042 / 0.083 | 2.5: 5 / 3.704 / 0.039 / 0.098`
4. Table row: `3.0 yrs | $105 | PV = 73.256 | Weight = 0.778 | Time weight = 2.333`
5. Table row: `Total: Cash flow = 130 | B = 94.213 | Weight = 1.000 | Duration D = 2.653 years`
SAY:
Table 4.6 computes duration for a 3-year 10% coupon bond with \$100 face value and a 12% continuous yield [SHOW 1]. At 0.5 years, the \$5 coupon has present value 4.709, which is 0.050 of the bond's value, contributing 0.025 to duration [SHOW 2]. Adding the next four \$5 coupons [SHOW 3] and the final \$105 payment worth 73.256 [SHOW 4], the present values sum to a bond price of 94.213 and a duration of 2.653 years [SHOW 5].
SOURCE: [Hull §4.8, p. 92]

### Scene 52: Linking duration to price sensitivity — Equations (4.13) to (4.16)
TEMPLATE: formula_derivation
DEFINES: DV01, Gamma
SHOW:
1. ```latex
\Delta B = \frac{dB}{dy}\Delta y = -\Delta y \sum_{i=1}^{n} c_i t_i e^{-y t_i} \quad (\text{Eqs. 4.13–4.14})
```
2. ```latex
\Delta B = -BD\Delta y \quad (\text{Eq. 4.15})
```
3. ```latex
\frac{\Delta B}{B} = -D\Delta y \quad (\text{Eq. 4.16})
```
4. Text: `DV01: price change from a 1-basis-point increase in all rates | Gamma: change in DV01 from a 1-basis-point increase.`
SAY:
Frederick Macaulay's 1938 insight goes further: differentiating the bond price with respect to yield shows that a small yield change shifts the bond price in proportion to the same weighted sum [SHOW 1]. Substituting Equation (4.12) yields Equation (4.15), where the dollar price change equals minus the bond price times duration times the yield change [SHOW 2], or in percentage terms, minus duration times the yield change [SHOW 3]. Related risk metrics are DV01 and Gamma for 1-basis-point rate shifts [SHOW 4].
SOURCE: [Hull §4.8, p. 92]

### Scene 53: Testing duration's accuracy — Example 4.5
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: `Example 4.5: B = 94.213, D = 2.653, yield rises by 10 basis points (0.1%) so Δy = +0.001.`
2. ```latex
\Delta B = -94.213 \times 2.653 \Delta y = -249.95 \Delta y
```
3. ```latex
\Delta B = -249.95 \times 0.001 = -0.250 \implies 94.213 - 0.250 = 93.963
```
4. ```latex
\text{Exact price at } 12.1\%: \quad 5e^{-0.121 \times 0.5} + \dots + 105e^{-0.121 \times 3.0} = 93.963
```
SAY:
Let's test this in Example 4.5 on the Table 4.6 bond when the yield rises by 10 basis points, or +0.001 [SHOW 1]. Multiplying minus 94.213 by 2.653 gives a sensitivity of -249.95 times the yield change [SHOW 2]. Multiplying by 0.001 predicts a -0.250 price drop to 93.963 [SHOW 3]. Revaluing all six cash flows exactly at 12.1% also gives 93.963—matching to three decimal places [SHOW 4].
SOURCE: [Hull §4.8, pp. 92–93]

### Scene 54: Modified duration and dollar duration — Equation (4.17)
TEMPLATE: formula_derivation
DEFINES: modified duration (D*), dollar duration (D\$)
SHOW:
1. Text: `When yield y is compounded m times per year:`
2. ```latex
D^* = \frac{D}{1 + y/m} \quad (\text{modified duration})
```
3. ```latex
\Delta B = -BD^*\Delta y \quad (\text{Eq. 4.17})
```
4. ```latex
\Delta B = -D^{\$}\Delta y, \quad \text{where } D^{\$} = BD^* \quad (\text{dollar duration})
```
SAY:
What if the bond's yield y is quoted with discrete compounding m times per year instead of continuous compounding [SHOW 1]? Dividing duration D by 1 plus y divided by m defines modified duration, written D star [SHOW 2]. That keeps the sensitivity formula clean in Equation (4.17): the price change equals minus B times modified duration times the yield change [SHOW 3]. Multiplying modified duration by the bond price defines dollar duration, D dollar [SHOW 4].
SOURCE: [Hull §4.8, pp. 93–94]

### Scene 55: Modified duration in action — Example 4.6
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: `Example 4.6: B = 94.213, D = 2.653, semiannual yield (m = 2) = 12.3673%, Δy = +0.001 (to 12.4673%).`
2. ```latex
D^* = \frac{2.653}{1 + 0.123673/2} = 2.499
```
3. ```latex
\Delta B = -94.213 \times 2.4985 \Delta y = -235.39 \Delta y
```
4. ```latex
\Delta B = -235.39 \times 0.001 = -0.235 \implies 94.213 - 0.235 = 93.978 \quad (\text{exact at } 12.4673\% = 93.978)
```
SAY:
In Example 4.6, our Table 4.6 bond has a semiannually compounded yield of 12.3673%, and we test a 10-basis-point increase to 12.4673% [SHOW 1]. Dividing 2.653 by 1 plus 0.123673 over 2 gives a modified duration of 2.499, or 2.4985 unrounded [SHOW 2]. Equation (4.17) then gives -235.39 times the yield change [SHOW 3], predicting a -0.235 drop to 93.978, which again matches the exact recalculation at 12.4673% [SHOW 4].
SOURCE: [Hull §4.8, p. 93]

### Scene 56: Misconception check — does zero net duration eliminate all rate risk?
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: `Bond portfolio duration = price-weighted average of individual bond durations.`
2. Text: `Misconception: Matching asset and liability durations (net duration = 0) removes all interest rate risk.`
3. Text: `Correction: Zero net duration only protects against small, parallel shifts in the zero curve — not large or nonparallel shifts.`
SAY:
For a bond portfolio, duration is the price-weighted average of the individual bond durations [SHOW 1]. Because of this, many beginners assume that matching the durations of assets and liabilities—setting net duration to zero—eliminates all interest rate risk [SHOW 2]. That is a dangerous misconception. Duration only protects against small, parallel shifts where every maturity's rate moves by the same tiny amount; the portfolio remains exposed to large shifts and nonparallel shifts [SHOW 3].
SOURCE: [Hull §4.8, p. 94]

### Scene 57: Recap and bridge to convexity
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: `Section 4.7: FRAs lock in future LIBOR; valued by assuming forward rates are realized and discounting at R2.`
2. Text: `Section 4.8: Duration D (and modified duration D*) measure price sensitivity to small parallel yield shifts.`
3. Text: `Next (Section 4.9): Convexity — fixing duration's error for larger yield shifts.`
SAY:
To recap, Section 4.7 showed how forward rate agreements lock in future LIBOR rates and can be valued by assuming today's forward rates are realized [SHOW 1]. Section 4.8 introduced duration and modified duration to measure how bond prices and portfolios react to small parallel shifts in the zero curve [SHOW 2]. Next, in Section 4.9, we add convexity to handle larger yield curve shifts accurately [SHOW 3].
SOURCE: [Hull §4.7–4.9, pp. 88–95]

## 4.9 Convexity

### Scene 58: Where we are — from duration to curvature
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: `Section 4.8: Duration D estimates bond price changes for small parallel shifts.`
2. Text: `Section 4.9: Convexity — capturing curvature for larger yield shifts.`
SAY:
In Section 4.8, we used duration to approximate how a bond's price reacts to a small shift in yield [SHOW 1]. That straight-line estimate works well for tiny moves like 10 basis points, but bond prices actually curve as yields change. Now, in Section 4.9, we introduce convexity to measure that curvature and make our bond price approximations accurate for larger yield shifts [SHOW 2].
SOURCE: [Hull §4.8–4.9, pp. 92–95]

### Scene 59: Same duration, different curvature — Figure 4.2
TEMPLATE: line_chart
DEFINES: convexity (C)
SHOW:
1. Chart points (Figure 4.2): `Two bond portfolios, X and Y, with identical slope (gradient) at Δy = 0.`
2. Chart curve X: `Portfolio X curves more sharply upward as Δy moves far from 0 (higher value for large +Δy or −Δy).`
3. Chart curve Y: `Portfolio Y has less curvature and sits below Portfolio X for large yield shifts.`
4. Text: `Convexity (C): measures the curvature in the relationship between bond price and yield.`
SAY:
Imagine two bond portfolios, X and Y, that have the exact same duration. Plotting their percentage price change against yield changes gives Figure 4.2, where both curves share the same slope at the origin, so they move identically for tiny yield shifts [SHOW 1]. For large yield shifts, however, Portfolio X bends more sharply [SHOW 2], ending up worth more than Portfolio Y whether rates jump or plunge [SHOW 3]. That curvature is measured by convexity, denoted C [SHOW 4].
SOURCE: [Hull §4.9, p. 95]

### Scene 60: Measuring convexity and the Taylor expansion — Equation (4.18)
TEMPLATE: formula_derivation
DEFINES: none
SHOW:
1. ```latex
C = \frac{1}{B}\frac{d^2 B}{dy^2} = \frac{\sum_{i=1}^{n} c_i t_i^2 e^{-y t_i}}{B}
```
2. ```latex
\Delta B = \frac{dB}{dy}\Delta y + \frac{1}{2}\frac{d^2 B}{dy^2}(\Delta y)^2 \quad (\text{Eq. 4.18})
```
3. ```latex
\frac{\Delta B}{B} = -D\Delta y + \frac{1}{2}C(\Delta y)^2
```
SAY:
Mathematically, convexity C equals the second derivative of the bond price with respect to yield, divided by the bond price—which weights each cash flow's present value by the square of its payment time [SHOW 1]. Using a second-order Taylor series expansion gives Equation (4.18), adding a curvature term to our earlier first-derivative approximation [SHOW 2]. Dividing both sides by the bond price gives the percentage price change: minus duration times the yield change, plus 1/2 times convexity times the squared yield change [SHOW 3].
SOURCE: [Hull §4.9, p. 95]

### Scene 61: Seeing convexity in a 200-basis-point shift (Hypothetical)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: `Both portfolios have D = 5 years; Portfolio X has C = 40, Portfolio Y has C = 25; Δy = +0.02 (200 basis points).`
2. ```latex
\frac{\Delta B}{B} = -D\Delta y + \frac{1}{2}C(\Delta y)^2
```
3. ```latex
\text{Portfolio X: } -5(0.02) + \frac{1}{2}(40)(0.02)^2 = -0.10 + 0.008 = -0.092 \text{ (-9.2\%)}
```
4. ```latex
\text{Portfolio Y: } -5(0.02) + \frac{1}{2}(25)(0.02)^2 = -0.10 + 0.005 = -0.095 \text{ (-9.5\%)}
```
SAY:
To see the formula in action, suppose Portfolio X and Portfolio Y both have a 5-year duration, with convexities of 40 and 25, and yields jump by 0.02, or 200 basis points [SHOW 1]. Starting from our percentage price-change formula [SHOW 2], Portfolio X combines a -10% duration drop with a +0.8% convexity boost for a -9.2% net change [SHOW 3]. Portfolio Y gets only a +0.5% convexity boost, dropping -9.5% [SHOW 4]. Higher convexity cushions the loss.
SOURCE: HYPOTHETICAL

### Scene 62: Misconception check — zero net duration and zero net convexity
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: `For a given duration, convexity is greatest when payments are spread evenly over a long period, and least when concentrated at one time.`
2. Text: `Misconception: Matching both duration and convexity (net duration = 0, net convexity = 0) eliminates all interest rate risk.`
3. Text: `Correction: It protects against relatively large parallel shifts in the zero curve, but the institution remains exposed to nonparallel shifts.`
SAY:
For a given duration, a portfolio's convexity is greatest when cash flows are spread evenly over a long period, and smallest when payments cluster around one point in time [SHOW 1]. Beginners sometimes assume that if a bank sets both net duration and net convexity to zero, it has eliminated all interest rate risk [SHOW 2]. Not quite: matching both measures makes a portfolio immune to relatively large parallel shifts in the zero curve, yet it remains exposed to nonparallel shifts [SHOW 3].
SOURCE: [Hull §4.9, pp. 95–96]

## 4.10 Theories of the term structure of interest rates

### Scene 63: Where we are — explaining the shape of the zero curve
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: `Sections 4.5–4.9: Bootstrapped the zero curve and measured sensitivity to parallel shifts.`
2. Text: `Section 4.10: What determines the shape of the zero curve in the first place?`
SAY:
Across Sections 4.5 through 4.9, we built the zero curve, extracted forward rates, and measured how duration and convexity capture parallel shifts [SHOW 1]. Now, in Section 4.10, we step back to ask a fundamental economic question: why is the zero curve sometimes upward sloping, sometimes downward sloping, and sometimes partly both [SHOW 2]? Let's compare the three classic theories.
SOURCE: [Hull §4.10, p. 96]

### Scene 64: Comparing the three term structure theories
TEMPLATE: comparison_table
DEFINES: expectations theory, market segmentation theory, liquidity preference theory
SHOW:
1. Text: `Three theories of the shape of the zero curve:`
2. Table row: `Expectations theory | Forward rate = expected future zero rate`
3. Table row: `Market segmentation theory | Short-, medium-, and long-term rates set independently by supply and demand`
4. Table row: `Liquidity preference theory | Investors prefer short maturities; borrowers prefer long -> forward rates > expected future zero rates`
SAY:
Economists propose three explanations for the shape of the zero curve [SHOW 1]. Expectations theory argues that long-term rates simply reflect expected future short-term rates, so each forward rate equals the expected future zero rate [SHOW 2]. Market segmentation theory says short-, medium-, and long-term rates need have no link because large investors stay in separate maturity buckets [SHOW 3]. The most appealing view is liquidity preference theory: savers prefer short maturities and borrowers prefer long ones, pushing forward rates above expected future zero rates [SHOW 4].
SOURCE: [Hull §4.10, p. 96]

### Scene 65: Bank maturity mismatch and net interest income — Table 4.7
TEMPLATE: comparison_table
DEFINES: net interest income
SHOW:
1. Text: `Net interest income = excess of interest received over interest paid.`
2. Table 4.7 row: `1 year | Deposit rate: 3% | Mortgage rate: 6%`
3. Table 4.7 row: `5 years | Deposit rate: 3% | Mortgage rate: 6%`
4. Text: `Depositors pick 1-year (flexibility); borrowers pick 5-year (less refinancing risk). A 3% rate rise cuts net interest income to 0.`
SAY:
To see why liquidity preference theory holds, consider a bank's net interest income—the excess of interest received over interest paid [SHOW 1]. Suppose expectations are flat, so the bank posts Table 4.7 rates: 3% on 1-year deposits and 6% on 1-year mortgages [SHOW 2], and the exact same 3% and 6% for 5-year terms [SHOW 3]. Depositors pick 1-year deposits for flexibility, while borrowers lock in 5-year mortgages. If rates then rise by 3%, deposit costs hit 6%, wiping net interest income to 0 [SHOW 4].
SOURCE: [Hull §4.10, pp. 96–97]

### Scene 66: Adjusting long-term rates to match maturities — Table 4.8
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Text: `Asset/liability management raises 5-year rates to balance maturities (Table 4.8):`
2. Table 4.8 row: `1 year | Deposit rate: 3% | Mortgage rate: 6%`
3. Table 4.8 row: `5 years | Deposit rate: 4% | Mortgage rate: 7%`
4. Text: `Attracts 5-year deposits and 1-year mortgages. Failing to match maturities hurt US S&Ls (1980s) and Continental Illinois (1984).`
SAY:
To fix that mismatch, the bank's asset/liability management group raises 5-year rates [SHOW 1]. Keeping 1-year deposits at 3% and mortgages at 6% [SHOW 2], Table 4.8 lifts 5-year deposits to 4% and 5-year mortgages to 7% [SHOW 3]. More savers choose 5-year deposits and more borrowers choose 1-year mortgages until maturities balance. When banks fail to match maturities—as US Savings and Loans did in the 1980s and Continental Illinois did in 1984—taxpayers often end up paying the price [SHOW 4].
SOURCE: [Hull §4.10, pp. 97–98]

### Scene 67: Misconception check — what an upward-sloping yield curve means
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: `When all banks raise long-term rates to match maturities, long-term rates exceed expected future short-term rates.`
2. Text: `Misconception: An upward-sloping yield curve always means the market expects short-term interest rates to rise.`
3. Text: `Correction: The yield curve is upward sloping most of the time even when rates are expected to stay flat; it slopes downward only when a steep decline is expected.`
SAY:
Because all banks raise long-term rates to balance their books, long-term rates tend to sit above expected future short-term rates [SHOW 1]. Beginners often assume that an upward-sloping yield curve always signals that the market expects rates to rise [SHOW 2]. Under liquidity preference theory, that is false: the yield curve slopes upward most of the time even when rates are expected to stay flat, and turns downward sloping only when the market expects a steep decline in short-term rates [SHOW 3].
SOURCE: [Hull §4.10, pp. 97–98]

### Scene 68: Maturity mismatch and liquidity risk — Business Snapshot 4.2
TEMPLATE: concept_card
DEFINES: liquidity risk
SHOW:
1. Text: `Bank funds 5-year fixed-rate loans with 3-month wholesale deposits (even if interest rate risk is hedged with swaps).`
2. Text: `Liquidity risk: wholesale depositors lose confidence and refuse to roll over short-term funding.`
3. Text: `Business Snapshot 4.2: Northern Rock (3-month deposits, Sept 2007 run, UK takeover early 2008); Bear Stearns & Lehman Brothers.`
SAY:
Even if a bank funds 5-year fixed-rate loans with 3-month wholesale deposits and hedges its interest rate risk using swaps [SHOW 1], a second danger remains: liquidity risk, the risk that nervous depositors refuse to roll over short-term funding [SHOW 2]. As Business Snapshot 4.2 explains, starting in September 2007 depositors stopped rolling over Northern Rock's 3-month wholesale deposits, forcing a UK government takeover in early 2008, while Bear Stearns and Lehman Brothers suffered similar funding collapses [SHOW 3].
SOURCE: [Hull §4.10, p. 98]

### Scene 69: Chapter 4 recap
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: `Section 4.9: Convexity C adds a second-order curvature term to handle larger parallel yield shifts.`
2. Text: `Section 4.10: Liquidity preference theory explains upward-sloping curves; maturity mismatches create net interest income and liquidity risks.`
3. Text: `Chapter 4 complete: rate types, compounding, zero curves, forward rates, FRAs, duration, convexity, and term structure.`
SAY:
To wrap up, Section 4.9 showed how convexity captures the curvature of bond prices so we can handle larger parallel shifts in the zero curve [SHOW 1]. Section 4.10 explained why liquidity preference makes yield curves slope upward most of the time, and how maturity mismatches create both net interest income risk and liquidity risk [SHOW 2]. That completes Chapter 4, giving us the full interest-rate toolkit we will use throughout the rest of the book [SHOW 3].
SOURCE: [Hull §4.9–4.10, pp. 95–98]

### Scene 70: Chapter 4 recap — 7 core takeaways
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: `1. Rate types (4.1): Treasury, LIBOR, fed funds, repo; LIBOR is a traditional risk-free proxy.`
2. ```latex
2.\ \text{Compounding (4.2): } Ae^{Rn},\quad R_c = m\ln\left(1 + \frac{R_m}{m}\right),\quad R_m = m(e^{R_c/m} - 1)
```
3. ```latex
3.\ \text{Zero rates & bonds (4.3–4.4): } B = \sum_{i=1}^{n} c_i e^{-y t_i},\quad c = \frac{(100 - 100d)m}{A}
```
4. Text: `4. Bootstrap method (4.5): Extract Treasury zero rates sequentially from short T-bills to longer coupon bonds.`
5. ```latex
5.\ \text{Forwards & FRAs (4.6–4.7): } R_F = \frac{R_2 T_2 - R_1 T_1}{T_2 - T_1},\quad V_{\text{FRA}} = L(R_K - R_F)(T_2 - T_1)e^{-R_2 T_2}
```
6. ```latex
6.\ \text{Duration & convexity (4.8–4.9): } \Delta B = -BD^*\Delta y,\quad \frac{\Delta B}{B} = -D\Delta y + \frac{1}{2}C(\Delta y)^2
```
7. Text: `7. Term structure (4.10): Liquidity preference explains upward-sloping curves; maturity mismatches create rate and liquidity risk.`
SAY:
Let's review the 7 biggest takeaways from Chapter 4. First, interest rates vary by credit risk and collateral, with LIBOR serving as a traditional risk-free proxy [SHOW 1]. Second, compounding frequency is a unit of measurement, and continuous compounding lets us grow, discount, and convert rates cleanly [SHOW 2]. Third, we price bonds using zero rates for each cash flow and summarize them with bond yield and par yield [SHOW 3]. Fourth, the bootstrap method builds the zero curve step by step [SHOW 4]. Fifth, forward rates lead directly to FRA valuation [SHOW 5]. Sixth, duration and convexity measure sensitivity to parallel shifts [SHOW 6]. Seventh, liquidity preference shapes the yield curve [SHOW 7].
SOURCE: [Hull Ch. 4 Summary, pp. 98–99]

### Scene 71: Retrieval check 1 — where forward rates sit on an upward-sloping curve
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Text: `Question: The 1-year zero rate is 3.0% and the 2-year zero rate is 4.0%. Is the year-2 forward rate between 3.0% and 4.0%, or above 4.0%?`
2. ```latex
R_F = R_2 + (R_2 - R_1)\frac{T_1}{T_2 - T_1}
```
3. ```latex
= 0.04 + (0.04 - 0.03)\frac{1}{2 - 1} = 0.05 \text{ (5.0\% per annum)}
```
SAY:
Quick check before we move on. Suppose the 1-year zero rate is 3.0% and the 2-year zero rate is 4.0%. Will the implied forward rate for year 2 sit between 3.0% and 4.0%, or above 4.0%? [SHOW 1] [PAUSE 3s] It sits above 4.0%—at 5.0%. Using Equation (4.6), when the zero curve slopes upward, we add a positive adjustment to the 2-year rate [SHOW 2]. Substituting 4.0% and 3.0% gives 5.0% [SHOW 3], because year 2 must earn 5.0% to pull the 2-year average up to 4.0%.
SOURCE: [Hull §4.6, pp. 86–87]

### Scene 72: Retrieval check 2 — limits of duration and convexity matching
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Text: `Question: A bank sets net duration = 0 and net convexity = 0. Does this eliminate all interest rate risk?`
2. Text: `Answer: No — it protects against relatively large parallel shifts in the zero curve.`
3. Text: `Exposure remains: nonparallel shifts (short-term and long-term rates moving differently).`
SAY:
Here is a second check. Suppose a financial institution structures its assets and liabilities so that net duration is 0 and net convexity is 0. Has it eliminated all interest rate risk? [SHOW 1] [PAUSE 3s] No, it has not [SHOW 2]. Setting both net duration and net convexity to 0 makes the portfolio immune to relatively large parallel shifts, where every point on the zero curve moves by the same amount. However, the institution remains exposed to nonparallel shifts [SHOW 3], where short-term and long-term rates move differently.
SOURCE: [Hull §4.8–4.9, pp. 94, 96]

### Scene 73: Closing bridge — preparing for Chapter 5 (Forward and futures prices)
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: `Chapter 5: Determination of forward and futures prices (relating F0 to spot price S0)`
2. ```latex
\text{Continuous risk-free zero rate } r \implies F_0 = S_0 e^{rT},\quad (S_0 - I)e^{rT},\quad S_0 e^{(r-q)T}
```
3. ```latex
\text{FRA logic (Section 4.7)} \implies f = (F_0 - K)e^{-rT} \text{ (Section 5.7)}
```
SAY:
Everything in Chapter 4 feeds directly into Chapter 5, where we determine forward and futures prices from today's spot price by ruling out arbitrage [SHOW 1]. First, Chapter 5 uses the continuously compounded risk-free zero rate r—and our Section 4.2 conversion formulas—to express forward prices for assets with no income, known cash income, or a known yield [SHOW 2]. Second, the exact pairing trick we used to value an FRA in Section 4.7 becomes the blueprint in Section 5.7 for valuing any forward contract [SHOW 3]. Let's head into Chapter 5.
SOURCE: [Hull §5.3–5.7, pp. 106–113]

