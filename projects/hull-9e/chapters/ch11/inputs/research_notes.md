## Chapter overview

**The learner's big question:** Without assuming a specific mathematical model for how stock prices move, what factors drive the price of a stock option, what strict price boundaries and call–put relationships must hold to prevent riskless profit (arbitrage), and when—if ever—should an American option be exercised early [Hull Ch. 11 intro, p. 234; §11.3, p. 238]?

**Prerequisites from earlier chapters:**
- **Chapter 1 (Introduction):** Basic definitions of **call options** (right to buy an asset for a set price by a set date), **put options** (right to sell), and **arbitrage** (locking in a riskless profit) [Hull §1.5, p. 1; Ch. 1, p. 1].
- **Chapter 4 (Interest Rates):** How **continuously compounded interest rates** and present-value discounting work, which are used to compare cash flows across time throughout the chapter [Hull Ch. 4 intro, p. 77; §11.3, p. 239].
- **Chapter 5 (Determination of Forward and Futures Prices):** The **no-arbitrage market assumptions** (such as frictionless trading for large investment banks) that Chapter 11 reuses to derive option price relationships [Hull §11.2, p. 238].
- **Chapter 10 (Mechanics of Options Markets):** The distinction between **European options** (exercisable only at expiration) and **American options** (exercisable at any time up to expiration), option payoff formulas at expiration, **intrinsic value**, **time value**, and how cash dividends and ex-dividend dates affect stock options [Hull §10.1, p. 213; §10.2, p. 215; §10.4, p. 221].

**Key ideas in teaching order:**
1. **Six factors that move stock option prices:** Option values depend on the current stock price, strike price, time to expiration, stock price volatility, the risk-free interest rate, and expected future dividends—and changing one factor while holding the others fixed pushes call and put prices in predictable directions (with time to expiration uncertain for European options when large dividends occur) [Hull §11.1, pp. 234–238].
2. **No-arbitrage assumptions and notation:** Using the same frictionless-market assumptions as forward pricing (Chapter 5) and standard symbols for European and American calls and puts lets us prove price rules that hold regardless of any stock-price model [Hull §11.2, p. 238; §11.3, p. 238].
3. **Upper and lower bounds for option prices:** Arbitrage arguments establish ceilings (a call cannot be worth more than the stock; a put cannot be worth more than its strike price, or the present value of the strike if European) and model-free floors for European calls and puts on non-dividend-paying stocks [Hull §11.3, pp. 238–241].
4. **Put–call parity:** For European options with the same strike price and expiration date on a non-dividend-paying stock, a portfolio of a call plus cash equal to the discounted strike price must have the exact same value as a put plus one share of the stock; for American options, this tight equality becomes an upper-and-lower-bound inequality [Hull §11.4, pp. 241–245].
5. **Why American calls on non-dividend-paying stocks are never exercised early:** Because waiting preserves both the time value of delaying payment of the strike price and the downside protection of not owning the stock, an American call on a non-dividend-paying stock is never exercised early and has the same value as a European call [Hull §11.5, pp. 245–246].
6. **Why American puts on non-dividend-paying stocks can be exercised early:** Unlike a call, an American put should be exercised early if it is sufficiently deep in the money (because receiving the strike cash immediately is worth more than waiting when upside is capped at the strike), making an American put worth more than its European counterpart [Hull §11.6, pp. 246–249].
7. **How known dividends change bounds, parity, and early exercise:** When known cash dividends are expected during the option's life, subtracting their present value adjusts the European bounds and put–call parity, and it can become optimal to exercise an American call early—specifically, immediately before an ex-dividend date [Hull §11.7, pp. 249–250].

**What later chapters build on this chapter:**
- **Chapter 12 (Trading Strategies Involving Options):** Uses put–call parity to explain covered calls and protective puts, applies the European call lower bound to principal-protected notes, and relies on American calls equaling European calls (with no dividends) when analyzing box spreads [Hull §12.1, p. 255; §12.2, pp. 256–257; §12.3, p. 263].
- **Chapter 13 (Binomial Trees) & Chapter 21 (Basic Numerical Procedures):** Extend option pricing to numerical methods, checking put–call parity and valuing American options where no exact analytic formula exists [Hull Ch. 11 Summary, p. 251; §13.1, p. 274; §21.3, p. 460].
- **Chapter 15 (The Black–Scholes–Merton Model):** Uses Chapter 11's no-early-exercise result to value American calls on non-dividend-paying stocks with the European Black–Scholes–Merton formula, and extends Chapter 11's dividend early-exercise analysis [Hull §15.8, p. 337; §15.12, p. 344].
- **Chapter 17 (Options on Stock Indices and Currencies) & Chapter 18 (Futures Options):** Adapt Chapter 11's lower bounds and put–call parity to assets paying a continuous dividend yield, stock indices, currencies, and futures contracts [Hull §17.3, pp. 371–373; §18.4–18.5, pp. 387–388].
- **Chapter 19 (The Greek Letters):** Uses put–call parity to relate the risk exposure of writing a covered call to writing a naked put [Hull §19.2, p. 400].
- **Chapter 20 (Volatility Smiles):** Uses put–call parity to prove that the volatility smile is identical for European calls and puts of the same strike and maturity [Hull §20.1, pp. 431–432].
- **Chapter 26 (Exotic Options):** Uses put–call parity to value chooser options [Hull §26.8, p. 603].

READY.

## 11.1 Factors affecting option prices

### 1. Likely beginner question or confusion
- "If I know whether a stock is going up or down, isn't that all that matters for pricing an option—why do interest rates, dividends, or volatility change an option's price, and why would a longer-lasting European option ever be worth less than a shorter-lasting one?"

### 2. Plain-language explanation
A stock option's price is driven by six variables: the current stock price (\\(S_0\\)), the strike price (\\(K\\)), the time to expiration (\\(T\\)), the stock price's volatility (\\(\sigma\\)), the risk-free interest rate (\\(r\\)), and expected future dividends [Hull §11.1, p. 234]. In this section, we look at how changing **one** factor at a time—while holding the other five fixed—pushes call and put prices up or down [Hull §11.1, p. 234]:

- **Current stock price (\\(S_0\\)) and strike price (\\(K\\)):** A **call option** (the right to buy a share at \\(K\\)) pays off the amount by which the stock price exceeds the strike price, so it becomes more valuable when the stock price rises and less valuable when the strike price rises [Hull §11.1, p. 234]. A **put option** (the right to sell a share at \\(K\\)) pays off the amount by which the strike price exceeds the stock price, so it moves in the opposite direction: less valuable when the stock price rises, and more valuable when the strike price rises [Hull §11.1, pp. 234–235].
- **Time to expiration (\\(T\\)):** For **American options** (which can be exercised at any time up to expiration), more time never hurts: a longer-life option gives its owner every exercise opportunity the shorter-life option has, plus extra time, so its value increases or stays the same [Hull §11.1, p. 235]. For **European options** (which can be exercised only at expiration), more time *usually* increases value, but not always—if a large dividend is expected during the extra time, the resulting drop in the stock price can make the longer-life European call worth less than the shorter-life one [Hull §11.1, p. 235].
- **Volatility (\\(\sigma\\)):** **Volatility** is roughly a measure of how uncertain we are about future stock price movements [Hull §11.1, p. 235]. Higher volatility widens the range of possible future stock prices—both very high and very low [Hull §11.1, p. 235]. For a stockholder, big gains and big losses tend to offset each other, but an option holder has limited downside risk (the most you can lose is the option's price) while keeping the upside [Hull §11.1, p. 235]. Therefore, higher volatility increases the value of **both** calls and puts [Hull §11.1, p. 235].
- **Risk-free interest rate (\\(r\\)):** Holding all other variables (including the stock price) fixed, higher interest rates tend to increase the expected return investors require from the stock and decrease the present value of any future cash flow received by the option holder [Hull §11.1, p. 237]. Together, these two effects increase the value of call options and decrease the value of put options [Hull §11.1, p. 237].
- **Amount of future dividends:** Cash dividends cause the stock price to drop on the **ex-dividend date** (the date after which new buyers no longer receive the upcoming dividend) [Hull §11.1, p. 238]. For dividends whose ex-dividend dates fall during the option's life, larger expected dividends decrease call values and increase put values [Hull §11.1, p. 238].

### 3. Concrete intuitive example
Consider two European call options on the same stock with the same strike price: one expires in **1 month**, and the other expires in **2 months** [Hull §11.1, p. 235]. Suppose the company is expected to pay a **very large dividend in 6 weeks** (holding the dividend amount and timing fixed) [Hull §11.1, p. 235, fn. 1].
- The 1-month call expires *before* the 6-week dividend, so the stock price has not yet dropped from paying that dividend [Hull §11.1, p. 235].
- The 2-month call expires *after* the 6-week dividend, when the dividend has caused the stock price to decline [Hull §11.1, p. 235].
- Because a European call can be exercised only at expiration, the 2-month European call cannot avoid that dividend drop, so the shorter-lived 1-month European call can actually be worth more than the 2-month European call [Hull §11.1, p. 235].

### 4. Step-by-step mechanics, formulas and calculations
There are no numbered equations in Section 11.1 [Hull §11.1, pp. 234–238].

**Book baseline numerical illustration (used for Figures 11.1 and 11.2):**
- Inputs: \\(S_0 = 50\\), \\(K = 50\\), \\(r = 5\%\\) per annum, \\(\sigma = 30\%\\) per annum, \\(T = 1\\) year, and no dividends [Hull §11.1, p. 234].
- Printed European option prices for this baseline:
  - European call price: \\(c = 7.116\\) [Hull §11.1, p. 234].
  - European put price: \\(p = 4.677\\) [Hull §11.1, p. 234].

**Table 11.1: Summary of the effect on the price of a stock option of increasing one variable while keeping all others fixed** [Hull §11.1, Table 11.1, p. 234]:

| Variable | European call | European put | American call | American put |
| --- | :---: | :---: | :---: | :---: |
| Current stock price | \\(+\\) | \\(-\\) | \\(+\\) | \\(-\\) |
| Strike price | \\(-\\) | \\(+\\) | \\(-\\) | \\(+\\) |
| Time to expiration | \\(?\\) | \\(?\\) | \\(+\\) | \\(+\\) |
| Volatility | \\(+\\) | \\(+\\) | \\(+\\) | \\(+\\) |
| Risk-free rate | \\(+\\) | \\(-\\) | \\(+\\) | \\(-\\) |
| Amount of future dividends | \\(-\\) | \\(+\\) | \\(-\\) | \\(+\\) |

*Table key:* \\(+\\) indicates that an increase in the variable causes the option price to increase or stay the same; \\(-\\) indicates that an increase in the variable causes the option price to decrease or stay the same; \\(?\\) indicates that the relationship is uncertain [Hull §11.1, Table 11.1, p. 234].

### 5. Terms, acronyms, symbols and units defined
- **Current stock price (\\(S_0\\))** — today's market price of one share of the underlying stock — currency per share (e.g., dollars) [Hull §11.1, p. 234; §11.2, p. 238].
- **Strike price (\\(K\\))** — the fixed price at which the option holder can buy (call) or sell (put) one share (also called exercise price) — currency per share [Hull §11.1, p. 234; §10.1, p. 213].
- **Time to expiration (\\(T\\))** — the remaining life of the option until its expiration date — years (e.g., \\(T = 1\\) year) [Hull §11.1, p. 234].
- **Volatility (\\(\sigma\\))** — a measure of how uncertain we are about future stock price movements (defined precisely in Chapter 15) — percent per annum (e.g., \\(30\%\\) per annum) [Hull §11.1, pp. 234–235].
- **Risk-free interest rate (\\(r\\))** — the interest rate on a risk-free investment maturing at expiration — percent per annum (e.g., \\(5\%\\) per annum) [Hull §11.1, p. 234; §11.2, p. 238].
- **Ex-dividend date** — the date on which a dividend causes the stock price to decline by the dividend effect [Hull §11.1, p. 238].
- **European call (\\(c\\)) / European put (\\(p\\))** — options that can be exercised only on the expiration date itself [Hull §10.1, p. 213; §11.2, p. 238].
- **American call (\\(C\\)) / American put (\\(P\\))** — options that can be exercised at any time up to the expiration date [Hull §10.1, p. 213; §11.2, p. 238].

### 6. Common misconception and correction
- **Misconception:** "When interest rates rise in the real world, call prices must go up because Table 11.1 has a \\(+\\) next to the risk-free rate for calls."
- **Correction:** Table 11.1 holds all other variables—including the stock price—fixed [Hull §11.1, pp. 234, 237]. In practice, when interest rates rise, stock prices tend to fall, and the combined effect of a higher interest rate and a falling stock price can actually cause a call option's value to **decrease** and a put option's value to **increase** [Hull §11.1, p. 237].

### 7. Connections
- **Backward:** Builds on Chapter 1 (Tables 1.2 and 1.3 showing call/put prices by strike and maturity) [Hull §1.5, p. 10] and Chapter 10 (definitions of European vs. American options, strike price, expiration date, and cash dividends not adjusting option terms) [Hull §10.1, p. 213; §10.4, p. 222].
- **Forward:** Sections 11.3–11.7 prove the bounds, parity, and early-exercise rules behind these signs [Hull §11.3–11.7, pp. 238–250]; Chapter 15 defines volatility (\\(\sigma\\)) precisely and gives the Black–Scholes–Merton formulas used to generate Figures 11.1 and 11.2 [Hull §11.1, p. 235; §15.4, p. 326]; Chapter 19 quantifies these sensitivities as the "Greek letters" (delta, theta, vega, rho) [Hull §19.4–19.9, pp. 404–417].

### 8. Retrieval check
1. **Question:** Why does increasing volatility (\\(\sigma\\)) increase the value of *both* call and put options, even though higher volatility means the stock is just as likely to do poorly as to do well?
   **Answer:** Unlike a stockholder, an option holder has limited downside risk (losing at most the option price) while keeping the upside from favorable moves—gains for a call, declines for a put—so both calls and puts gain value as volatility rises [Hull §11.1, p. 235].
2. **Question:** Under what circumstance can a 1-month European call option be worth more than an otherwise identical 2-month European call option on the same stock?
   **Answer:** When a very large dividend is expected between month 1 and month 2 (for example, in 6 weeks), because the dividend causes the stock price to decline before the 2-month option expires [Hull §11.1, p. 235].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives* (9th ed.), §11.1, printed pp. 234–238 (and Table 11.1 on p. 234; Figures 11.1–11.2 on pp. 236–237).
- **Printed numbers copied:** \\(S_0 = 50\\), \\(K = 50\\), \\(r = 5\%\\) per annum, \\(\sigma = 30\%\\) per annum, \\(T = 1\\) year, \\(c = 7.116\\), \\(p = 4.677\\) [p. 234]; 1 month, 2 months, 6 weeks [p. 235]; Table 11.1 signs (\\(+\\), \\(-\\), \\(?\\)) [p. 234].

---

## 11.2 Assumptions and notation

### 1. Likely beginner question or confusion
- "Aren't real stock markets full of brokerage fees, different tax brackets, and different borrowing vs. lending rates—so how can simple formulas without those details possibly describe real option prices?"

### 2. Plain-language explanation
To prove exact bounds and relationships between option prices without assuming a complex stock-price model, we do **not** need every small investor to trade for free [Hull §11.2, p. 238; §5.3, p. 106]. We only need **some** key market participants—such as large investment banks—to face negligible transaction costs, uniform tax treatment on net trading profits, and the ability to borrow and lend at the same risk-free rate [Hull §11.2, p. 238; §5.3, p. 106]. Because these large institutions actively hunt for **arbitrage** (riskless profit) opportunities, any mispricing that violates no-arbitrage rules disappears very quickly [Hull §11.2, p. 238]. That lets us reasonably assume **no arbitrage opportunities** exist and set up a clean, shared notation for the rest of the chapter [Hull §11.2, p. 238].

### 3. Concrete intuitive example
**HYPOTHETICAL** (grounded in Hull's Chapter 1 illustration of how investment banks eliminate arbitrage [Hull §1.7, p. 16]): Suppose a stock option's price briefly drifts out of line with its theoretical floor by \$0.20 per share. A retail investor paying high commissions might not profit after fees, so the retail investor does nothing. However, a large investment bank with negligible transaction costs and access to the risk-free rate can immediately trade the mispriced option against the stock to lock in a riskless profit—and its trading pushes prices back into line before the mispricing can persist [Hull §11.2, p. 238; §1.7, p. 16].

### 4. Step-by-step mechanics, formulas and calculations
There are no numbered equations or worked numerical examples in Section 11.2 [Hull §11.2, p. 238].

**Market participant assumptions** (assumed true for some market participants, such as large investment banks) [Hull §11.2, p. 238]:
1. There are no transaction costs [Hull §11.2, p. 238].
2. All trading profits (net of trading losses) are subject to the same tax rate [Hull §11.2, p. 238].
3. Borrowing and lending are possible at the risk-free interest rate [Hull §11.2, p. 238].
4. These market participants take advantage of arbitrage opportunities as they arise, so any available arbitrage opportunities disappear very quickly; therefore, we assume there are **no arbitrage opportunities** [Hull §11.2, p. 238].

**Interest-rate sign condition:**
```latex
r > 0
```
Where:
- \\(r\\): continuously compounded nominal risk-free rate of interest for an investment maturing in time \\(T\\), in \\(\text{year}^{-1}\\) (or \\(\%\\) per annum) [Hull §11.2, p. 238].

*Reason:* \\(r\\) is the **nominal** rate of interest, not the real rate [Hull §11.2, p. 238]. We assume \\(r > 0\\) because otherwise a risk-free investment would provide no advantage over holding cash (if \\(r < 0\\), cash would be preferable to a risk-free investment) [Hull §11.2, p. 238].

### 5. Terms, acronyms, symbols and units defined
- **\\(S_0\\)** — current stock price — currency per share [Hull §11.2, p. 238].
- **\\(K\\)** — strike price of option — currency per share [Hull §11.2, p. 238].
- **\\(T\\)** — time to expiration of option — years [Hull §11.2, p. 238].
- **\\(S_T\\)** — stock price on the expiration date — currency per share [Hull §11.2, p. 238].
- **\\(r\\)** — continuously compounded nominal risk-free rate of interest for an investment maturing in time \\(T\\) (assumed \\(r > 0\\)) — per annum [Hull §11.2, p. 238].
- **\\(C\\)** — value of an American call option to buy one share — currency per option [Hull §11.2, p. 238].
- **\\(P\\)** — value of an American put option to sell one share — currency per option [Hull §11.2, p. 238].
- **\\(c\\)** — value of a European call option to buy one share — currency per option [Hull §11.2, p. 238].
- **\\(p\\)** — value of a European put option to sell one share — currency per option [Hull §11.2, p. 238].
- **Nominal vs. real interest rate** — \\(r\\) is the nominal (stated money) interest rate, not the inflation-adjusted real rate [Hull §11.2, p. 238].

### 6. Common misconception and correction
- **Misconception:** "The no-arbitrage assumption requires every single investor in the market to pay zero commissions and borrow at the risk-free rate."
- **Correction:** It only needs to hold (or approximately hold) for a few key market participants—such as large investment banks—whose trading eliminates arbitrage opportunities for everyone [Hull §11.2, p. 238; §5.3, p. 106].

### 7. Connections
- **Backward:** Directly adapts the frictionless-market assumptions from Chapter 5 (§5.3) used for forward and futures pricing [Hull §11.2, p. 238; §5.3, p. 106], and uses Chapter 4's continuous compounding convention for \\(r\\) [Hull §4.2, p. 81].
- **Forward:** Every bound, put–call parity equation, and early-exercise proof in Sections 11.3–11.7 uses this exact notation and the \\(r > 0\\) and no-arbitrage assumptions [Hull §11.3–11.7, pp. 238–250].

### 8. Retrieval check
1. **Question:** What is the difference in notation between \\(C, P\\) and \\(c, p\\) in Chapter 11?
   **Answer:** Capital letters \\(C\\) and \\(P\\) denote the values of **American** call and put options (to buy or sell one share), whereas lowercase letters \\(c\\) and \\(p\\) denote the values of **European** call and put options [Hull §11.2, p. 238].
2. **Question:** Why does Hull assume \\(r > 0\\) for the nominal risk-free interest rate?
   **Answer:** If \\(r\\) were not positive (\\(r \le 0\\)), a risk-free investment would offer no advantage over holding cash—and if \\(r < 0\\), holding cash would actually be preferable to a risk-free investment [Hull §11.2, p. 238].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives* (9th ed.), §11.2, printed p. 238 (with cross-reference to §5.3, p. 106 and §1.7, p. 16).
- **Printed numbers/symbols copied:** Assumptions 1–3, condition \\(r > 0\\) (and \\(r < 0\\)), and symbols \\(S_0, K, T, S_T, r, C, P, c, p\\) [p. 238].

## 11.3 Upper and lower bounds for option prices

### 1. Likely beginner question or confusion
- "If I don't know a mathematical formula for predicting future stock prices, how can I possibly know what the minimum or maximum fair price of an option should be—and why isn't the minimum price of a European call option simply today's stock price minus the strike price (\\(S_0 - K\\))?"

### 2. Plain-language explanation
Even without any model of how stock prices move or how volatile they are, the **no-arbitrage** assumption (that you cannot lock in a risk-free profit for zero net cost) pins down strict ceilings (**upper bounds**) and floors (**lower bounds**) for option prices, assuming only that the nominal risk-free interest rate is positive (\\(r > 0\\)) [Hull §11.3, p. 238]. If a market price ever steps above its upper bound or below its lower bound, an arbitrageur can immediately lock in a riskless profit [Hull §11.3, p. 238].

- **Upper bounds (the ceilings):**
  - A **call option** gives you the right to buy one share of stock for a set price [Hull §11.3, p. 238]. No matter what happens, the right to buy a share can never be worth more than owning the share itself, so both European calls (\\(c\\)) and American calls (\\(C\\)) cannot exceed the current stock price (\\(S_0\\)) [Hull §11.3, pp. 238–239].
  - An **American put option** gives you the right to sell one share for the strike price \\(K\\) at any time [Hull §11.3, p. 239]. Even if the stock price falls all the way to zero, the most you can ever receive is \\(K\\), so \\(P \le K\\) [Hull §11.3, p. 239].
  - A **European put option** can only be exercised at expiration (time \\(T\\)), when it cannot be worth more than \\(K\\) [Hull §11.3, p. 239]. Therefore, today it cannot be worth more than the **present value** of \\(K\\), which is \\(Ke^{-rT}\\) [Hull §11.3, p. 239].

- **Lower bounds (the floors) when the stock pays no dividends:**
  - First, because you never *have* to exercise an option, the worst that can happen is that it expires worthless—so an option's price can never be negative (\\(c \ge 0\\) and \\(p \ge 0\\)) [Hull §11.3, pp. 239–241].
  - For a **European call**, the floor is \\(\max(S_0 - Ke^{-rT}, 0)\\), not \\(S_0 - K\\) [Hull §11.3, p. 240]. Why? Because buying the call lets you delay paying the strike price \\(K\\) until expiration \\(T\\), and delaying a payment is valuable when interest rates are positive (\\(r > 0\\)): you only need \\(Ke^{-rT}\\) set aside today to pay \\(K\\) at time \\(T\\) [Hull §11.3, pp. 239–240].
  - For a **European put**, the floor is \\(\max(Ke^{-rT} - S_0, 0)\\) [Hull §11.3, p. 241]. Notice that this floor uses the *discounted* strike price \\(Ke^{-rT}\\) because you do not receive \\(K\\) until expiration \\(T\\) [Hull §11.3, pp. 240–241].

### 3. Concrete intuitive example
Suppose a non-dividend-paying stock is trading at \\(S_0 = \$20\\), the strike price is \\(K = \$18\\), the risk-free interest rate is \\(r = 10\%\\) per annum, and the time to expiration is \\(T = 1\\) year [Hull §11.3, p. 239]. The theoretical minimum price of the European call is \\(20 - 18e^{-0.1} = \$3.71\\) [Hull §11.3, p. 239].

Now imagine the market mistakenly prices this European call at **\\(\$3.00\\)**—below its \\(\$3.71\\) floor [Hull §11.3, p. 239]. An arbitrageur can immediately lock in a riskless profit by **shorting** (borrowing and selling) the stock for \\(\$20.00\\) and **buying** the call for \\(\$3.00\\), leaving a net cash inflow of \\(\$17.00\\) today [Hull §11.3, p. 239]. Investing that \\(\$17.00\\) at \\(10\%\\) for 1 year grows it to \\(17e^{0.1} = \$18.79\\) [Hull §11.3, p. 239]. At the end of the year:
- If the stock price finishes above \\(\$18.00\\), the arbitrageur exercises the call to buy the share for \\(\$18.00\\), returns it to close the short position, and keeps a guaranteed profit of \\(\$18.79 - \$18.00 = \$0.79\\) [Hull §11.3, p. 239].
- If the stock price finishes below \\(\$18.00\\) (say, at \\(\$17.00\\)), the arbitrageur buys the share in the open market for \\(\$17.00\\), closes the short position, and makes an even larger profit of \\(\$18.79 - \$17.00 = \$1.79\\) [Hull §11.3, p. 239].

### 4. Step-by-step mechanics, formulas and calculations

**Upper bounds (all stocks):**
Equation (11.1) — upper bound for European and American calls [Hull §11.3, p. 239]:
```latex
c \le S_0 \quad \text{and} \quad C \le S_0
```
Where:
- \\(c\\): value of a European call option to buy one share, in currency per option [Hull §11.2, p. 238].
- \\(C\\): value of an American call option to buy one share, in currency per option [Hull §11.2, p. 238].
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].

Equation (11.2) — upper bound for an American put [Hull §11.3, p. 239]:
```latex
P \le K
```
Where:
- \\(P\\): value of an American put option to sell one share, in currency per option [Hull §11.2, p. 238].
- \\(K\\): strike price of the option, in currency per share [Hull §11.2, p. 238].

Equation (11.3) — upper bound for a European put [Hull §11.3, p. 239]:
```latex
p \le Ke^{-rT}
```
Where:
- \\(p\\): value of a European put option to sell one share, in currency per option [Hull §11.2, p. 238].
- \\(K\\): strike price of the option, in currency per share [Hull §11.2, p. 238].
- \\(r\\): continuously compounded nominal risk-free interest rate for an investment maturing in time \\(T\\), in per annum (\\(\text{year}^{-1}\\)) [Hull §11.2, p. 238].
- \\(T\\): time to expiration of the option, in years [Hull §11.2, p. 238].

**Lower bound for a European call (non-dividend-paying stock):**
Compare two portfolios [Hull §11.3, pp. 239–240]:
1. **Portfolio A:** one European call option plus a zero-coupon bond paying \\(K\\) at time \\(T\\) (worth \\(c + Ke^{-rT}\\) today) [Hull §11.3, pp. 239–240].
2. **Portfolio B:** one share of the stock (worth \\(S_0\\) today) [Hull §11.3, pp. 239–240].

At time \\(T\\), if \\(S_T > K\\), Portfolio A is worth \\((S_T - K) + K = S_T\\); if \\(S_T < K\\), the call expires worthless and Portfolio A is worth \\(K\\) [Hull §11.3, p. 239]. Thus, Portfolio A is worth \\(\max(S_T, K)\\), which is always at least as large as Portfolio B's value of \\(S_T\\) [Hull §11.3, pp. 239–240]. By no-arbitrage, \\(c + Ke^{-rT} \ge S_0\\), and since \\(c \ge 0\\), we obtain Equation (11.4) [Hull §11.3, p. 240]:
```latex
c \ge \max(S_0 - Ke^{-rT}, 0)
```
Where:
- \\(c\\): value of a European call option on a non-dividend-paying stock, in currency per option [Hull §11.2, p. 238; §11.3, p. 240].
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].
- \\(K\\): strike price, in currency per share [Hull §11.2, p. 238].
- \\(r\\): continuously compounded nominal risk-free interest rate, in per annum [Hull §11.2, p. 238].
- \\(T\\): time to expiration, in years [Hull §11.2, p. 238].

**Worked Example — Example 11.1 (European call lower bound):** [Hull §11.3, p. 240]
- Inputs: \\(S_0 = 51\\), \\(K = 50\\), \\(T = 0.5\\) years (6 months), \\(r = 0.12\\) (12% per annum) [Hull §11.3, p. 240].
- Calculation:
  1. Compute \\(S_0 - Ke^{-rT} = 51 - 50e^{-0.12 \times 0.5}\\) [Hull §11.3, p. 240].
  2. Printed result: **\\(\$3.91\\)** [Hull §11.3, p. 240].

**Lower bound for a European put (non-dividend-paying stock):**
Compare two portfolios [Hull §11.3, pp. 240–241]:
1. **Portfolio C:** one European put option plus one share (worth \\(p + S_0\\) today) [Hull §11.3, pp. 240–241].
2. **Portfolio D:** a zero-coupon bond paying \\(K\\) at time \\(T\\) (worth \\(Ke^{-rT}\\) today) [Hull §11.3, pp. 240–241].

At time \\(T\\), if \\(S_T < K\\), the put is exercised and Portfolio C is worth \\((K - S_T) + S_T = K\\); if \\(S_T > K\\), the put expires worthless and Portfolio C is worth \\(S_T\\) [Hull §11.3, p. 240]. Thus, Portfolio C is worth \\(\max(S_T, K)\\), which is always at least as large as Portfolio D's value of \\(K\\) [Hull §11.3, pp. 240–241]. By no-arbitrage, \\(p + S_0 \ge Ke^{-rT}\\), and since \\(p \ge 0\\), we obtain Equation (11.5) [Hull §11.3, p. 241]:
```latex
p \ge \max(Ke^{-rT} - S_0, 0)
```
Where:
- \\(p\\): value of a European put option on a non-dividend-paying stock, in currency per option [Hull §11.2, p. 238; §11.3, p. 241].
- \\(K\\): strike price, in currency per share [Hull §11.2, p. 238].
- \\(r\\): continuously compounded nominal risk-free interest rate, in per annum [Hull §11.2, p. 238].
- \\(T\\): time to expiration, in years [Hull §11.2, p. 238].
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].

**Worked Example — Put arbitrage illustration:** [Hull §11.3, p. 240]
- Inputs: \\(S_0 = \$37\\), \\(K = \$40\\), \\(r = 5\%\\) per annum, \\(T = 0.5\\) years, and market put price \\(p = \$1.00\\) [Hull §11.3, p. 240].
- Steps:
  1. Theoretical lower bound: \\(Ke^{-rT} - S_0 = 40e^{-0.05 \times 0.5} - 37 = \$2.01\\) [Hull §11.3, p. 240].
  2. Since \\(\$1.00 < \$2.01\\), borrow \\(\$38.00\\) for 6 months to buy both the put (\\(\$1.00\\)) and the stock (\\(\$37.00\\)) [Hull §11.3, p. 240].
  3. Loan repayment in 6 months: \\(38e^{0.05 \times 0.5} = \$38.96\\) [Hull §11.3, p. 240].
  4. If \\(S_T < \$40.00\\), exercise put to sell stock for \\(\$40.00\\), repay loan, profit \\(= \$40.00 - \$38.96 = \$1.04\\) [Hull §11.3, p. 240].
  5. If \\(S_T > \$40.00\\) (e.g., \\(\$42.00\\)), discard put, sell stock for \\(\$42.00\\), repay loan, profit \\(= \$42.00 - \$38.96 = \$3.04\\) [Hull §11.3, p. 240].

**Worked Example — Example 11.2 (European put lower bound):** [Hull §11.3, p. 241]
- Inputs: \\(S_0 = 38\\), \\(K = 40\\), \\(T = 0.25\\) years (3 months), \\(r = 0.10\\) (10% per annum) [Hull §11.3, p. 241].
- Calculation:
  1. Compute \\(Ke^{-rT} - S_0 = 40e^{-0.1 \times 0.25} - 38\\) [Hull §11.3, p. 241].
  2. Printed result: **\\(\$1.01\\)** [Hull §11.3, p. 241].

### 5. Terms, acronyms, symbols and units defined
- **Upper bound** — the maximum possible arbitrage-free price of an option — currency per option [Hull §11.3, pp. 238–239].
- **Lower bound** — the minimum possible arbitrage-free price of an option — currency per option [Hull §11.3, pp. 239–241].
- **Present value of strike price (\\(Ke^{-rT}\\))** — the amount of cash invested today at the continuously compounded risk-free rate \\(r\\) that grows to \\(K\\) at time \\(T\\) — currency per share [Hull §11.3, pp. 239–240].
- **Zero-coupon bond** — a bond that pays no intermediate coupons and pays a single face value (here, \\(K\\)) at maturity \\(T\\) — currency [Hull §11.3, pp. 239–240].
- **Shorting a stock** — selling borrowed shares today with the obligation to buy them back later to close out the position — shares [Hull §11.3, p. 239].

### 6. Common misconception and correction
- **Misconception:** "A European put option can never trade below its intrinsic value \\(K - S_0\\)."
- **Correction:** That is only true for an *American* put (which can be exercised immediately). A *European* put has a lower bound of \\(\max(Ke^{-rT} - S_0, 0)\\), which is *less* than \\(K - S_0\\) whenever \\(r > 0\\) and \\(T > 0\\) [Hull §11.3, p. 241; §11.6, p. 248]. Because you cannot exercise a European put early, you must wait until expiration to receive \\(K\\) [Hull §11.3, pp. 239, 241].

### 7. Connections
- **Backward:** Relies on Chapter 4's continuous discounting (\\(e^{-rT}\\)) [Hull §4.2, p. 81], Chapter 10's expiration payoff formulas (\\(\max(S_T - K, 0)\\) and \\(\max(K - S_T, 0)\\)) [Hull §10.2, pp. 215–216], and Section 11.2's no-arbitrage assumptions and \\(r > 0\\) [Hull §11.2, p. 238].
- **Forward:** Portfolios A and C from §11.3 are combined in §11.4 to prove put–call parity [Hull §11.4, p. 241]; Equation (11.4) is used in §11.5 to prove that American calls on non-dividend-paying stocks are never exercised early [Hull §11.5, p. 246]; §11.7 adds dividends \\(D\\) to Equations (11.4) and (11.5) [Hull §11.7, p. 249]; Chapter 12 uses Equation (11.4) to analyze principal-protected notes [Hull §12.1, p. 255]; and Chapters 17 and 18 adapt these bounds to dividend-yield assets, currencies, and futures [Hull §17.3, p. 372; §18.5, p. 388].

### 8. Retrieval check
1. **Question:** Why is the upper bound for a European put \\(Ke^{-rT}\\), whereas the upper bound for an American put is \\(K\\)?
   **Answer:** An American put can be exercised at any time for at most \\(K\\), so \\(P \le K\\); a European put can only be exercised at maturity \\(T\\) for at most \\(K\\), so its value today cannot exceed the present value \\(Ke^{-rT}\\) [Hull §11.3, p. 239].
2. **Question:** In Example 11.1 (\\(S_0 = \$51\\), \\(K = \$50\\), \\(T = 0.5\\), \\(r = 12\%\\)), why is the lower bound for the European call \\(\$3.91\\) rather than \\(\$1.00\\)?
   **Answer:** Because the lower bound is \\(S_0 - Ke^{-rT} = 51 - 50e^{-0.12 \times 0.5} = \$3.91\\); holding the call lets the buyer earn interest on the strike price until expiration [Hull §11.3, p. 240].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives* (9th ed.), §11.3, printed pp. 238–241.
- **Printed numbers copied:** Equations (11.1)–(11.5) [pp. 239–241]; call arbitrage example: \\(S_0 = \$20\\), \\(K = \$18\\), \\(r = 10\%\\), \\(T = 1\\) year, \\(3.71\\) (\\(\$3.71\\)), \\(\$3.00\\), \\(\$20.00 - \$3.00 = \$17.00\\), \\(\$18.79\\), \\(\$18.00\\), \\(\$0.79\\), \\(\$17.00\\), \\(\$1.79\\) [p. 239]; Example 11.1: \\(S_0 = 51\\), \\(K = 50\\), \\(T = 0.5\\), \\(r = 0.12\\), \\(\$3.91\\) [p. 240]; put arbitrage example: \\(S_0 = \$37\\), \\(K = \$40\\), \\(r = 5\%\\), \\(T = 0.5\\) years, \\(\$2.01\\), \\(\$1.00\\), \\(\$38.00\\), \\(\$38.96\\), \\(\$40.00\\), \\(\$1.04\\), \\(\$42.00\\), \\(\$3.04\\) [p. 240]; Example 11.2: \\(S_0 = 38\\), \\(K = 40\\), \\(T = 0.25\\), \\(r = 0.10\\), \\(\$1.01\\) [p. 241].

---

## 11.4 Put–call parity

### 1. Likely beginner question or confusion
- "A call lets me *buy* a stock and a put lets me *sell* a stock—why should their prices be locked together by an exact equation, and why does that equation break down into an inequality when the options are American?"

### 2. Plain-language explanation
**Put–call parity** is one of the most important relationships in options pricing [Hull Ch. 11 intro, p. 234; §11.4, p. 242]. It connects the price of a European call (\\(c\\)) and a European put (\\(p\\)) that have the **same strike price (\\(K\\)) and same expiration date (\\(T\\))** on a non-dividend-paying stock [Hull §11.4, p. 241].

The key insight comes from comparing the two portfolios we already built in Section 11.3 [Hull §11.4, p. 241]:
- **Portfolio A:** 1 European call + cash equal to \\(Ke^{-rT}\\) (a zero-coupon bond paying \\(K\\) at expiration) [Hull §11.4, p. 241].
- **Portfolio C:** 1 European put + 1 share of the stock [Hull §11.4, p. 241].

At expiration \\(T\\), both portfolios end up worth the exact same amount: \\(\max(S_T, K)\\) [Hull §11.4, p. 242]. If the stock finishes above \\(K\\), Portfolio A exercises the call and ends up with one share worth \\(S_T\\), while Portfolio C lets the put expire and keeps its share worth \\(S_T\\) [Hull §11.4, p. 242]. If the stock finishes below \\(K\\), Portfolio A lets the call expire and keeps its \\(K\\) in cash, while Portfolio C exercises the put to sell its share for \\(K\\) in cash [Hull §11.4, p. 242]. Because neither European option can be exercised before \\(T\\), and both portfolios are guaranteed to have the exact same value at \\(T\\), they **must** cost the exact same amount today: \\(c + Ke^{-rT} = p + S_0\\) [Hull §11.4, p. 242].

For **American options**, this exact equality does **not** hold because early exercise can disrupt the symmetry before time \\(T\\) [Hull §11.4, p. 244]. Instead, no-arbitrage gives a tight two-sided inequality bounding the difference \\(C - P\\) between \\(S_0 - K\\) and \\(S_0 - Ke^{-rT}\\) [Hull §11.4, p. 244].

### 3. Concrete intuitive example
Suppose a non-dividend-paying stock costs \\(S_0 = \$31\\), the strike price is \\(K = \$30\\), the risk-free rate is \\(r = 10\%\\) per annum, and both European options expire in 3 months (\\(T = 0.25\\)) [Hull §11.4, pp. 242–243]. The call costs \\(c = \$3\\) and the put costs \\(p = \$2.25\\) [Hull §11.4, p. 242].
- **Portfolio A** (call + discounted strike) costs \\(3 + 30e^{-0.1 \times 3/12} = \$32.26\\) [Hull §11.4, p. 242].
- **Portfolio C** (put + stock) costs \\(2.25 + 31 = \$33.25\\) [Hull §11.4, p. 242].

Because Portfolio C is overpriced relative to Portfolio A, an arbitrageur **buys the cheaper Portfolio A** (buys the call for \\(\$3\\)) and **shorts the more expensive Portfolio C** (shorts the put for \\(\$2.25\\) and shorts the stock for \\(\$31\\)), generating an upfront cash inflow of \\(-3 + 2.25 + 31 = \$30.25\\) [Hull §11.4, pp. 242–243]. Investing \\(\$30.25\\) at \\(10\%\\) for 3 months grows to \\(30.25e^{0.1 \times 0.25} = \$31.02\\) [Hull §11.4, p. 242]. At expiration, whether the stock finishes above \\(\$30\\) (arbitrageur exercises the call) or below \\(\$30\\) (short put is exercised against the arbitrageur), the arbitrageur buys one share for \\(\$30.00\\), closes the short stock position, and pockets a riskless profit of \\(\$31.02 - \$30.00 = \$1.02\\) [Hull §11.4, pp. 242–243].

### 4. Step-by-step mechanics, formulas and calculations

**Table 11.2: Values of Portfolio A and Portfolio C at time \\(T\\)** [Hull §11.4, Table 11.2, p. 242]:

| Portfolio | Security | \\(S_T > K\\) | \\(S_T < K\\) |
| --- | --- | :---: | :---: |
| **Portfolio A** | Call option | \\(S_T - K\\) | \\(0\\) |
| | Zero-coupon bond | \\(K\\) | \\(K\\) |
| | *Total* | \\(S_T\\) | \\(K\\) |
| **Portfolio C** | Put option | \\(0\\) | \\(K - S_T\\) |
| | Share | \\(S_T\\) | \\(S_T\\) |
| | *Total* | \\(S_T\\) | \\(K\\) |

**Put–call parity for European options on a non-dividend-paying stock** — Equation (11.6) [Hull §11.4, p. 242]:
```latex
c + Ke^{-rT} = p + S_0
```
Where:
- \\(c\\): value of a European call option, in currency per option [Hull §11.2, p. 238].
- \\(K\\): strike price of both the call and put options, in currency per share [Hull §11.2, p. 238; §11.4, p. 241].
- \\(r\\): continuously compounded nominal risk-free interest rate, in per annum [Hull §11.2, p. 238].
- \\(T\\): time to expiration of both options, in years [Hull §11.2, p. 238; §11.4, p. 241].
- \\(p\\): value of a European put option, in currency per option [Hull §11.2, p. 238].
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].

**Worked Examples — Table 11.3: Arbitrage opportunities when put–call parity does not hold** [Hull §11.4, pp. 242–243, Table 11.3]:
Common inputs: \\(S_0 = \$31\\), \\(K = \$30\\), \\(r = 10\%\\) per annum, \\(T = 3\\) months (\\(0.25\\) years), \\(c = \$3\\) [Hull §11.4, pp. 242–243]. Thus \\(c + Ke^{-rT} = 3 + 30e^{-0.1 \times 3/12} = \$32.26\\) [Hull §11.4, pp. 242–243].

- **Case 1: Three-month put price \\(= \$2.25\\)** (\\(p + S_0 = 2.25 + 31 = \$33.25 > \$32.26\\)) [Hull §11.4, pp. 242–243]:
  1. Action now: Buy call for \\(\$3\\), short put to realize \\(\$2.25\\), short stock to realize \\(\$31\\); invest net proceeds \\(-3 + 2.25 + 31 = \$30.25\\) for 3 months [Hull §11.4, pp. 242–243].
  2. Proceeds in 3 months: \\(30.25e^{0.1 \times 0.25} = \$31.02\\) [Hull §11.4, p. 242].
  3. Action in 3 months if \\(S_T > 30\\): Receive \\(\$31.02\\) from investment; exercise call to buy stock for \\(\$30\\) (close short); net profit \\(= \$31.02 - \$30.00 = \$1.02\\) [Hull §11.4, pp. 242–243].
  4. Action in 3 months if \\(S_T < 30\\): Receive \\(\$31.02\\) from investment; put exercised against arbitrageur, so buy stock for \\(\$30\\) (close short); net profit \\(= \$1.02\\) [Hull §11.4, p. 243].

- **Case 2: Three-month put price \\(= \$1\\)** (\\(p + S_0 = 1 + 31 = \$32.00 < \$32.26\\)) [Hull §11.4, p. 243]:
  1. Action now: Borrow \\(\$31 + \$1 - \$3 = \$29\\) for 3 months; short call to realize \\(\$3\\), buy put for \\(\$1\\), buy stock for \\(\$31\\) [Hull §11.4, p. 243].
  2. Loan repayment in 3 months: \\(29e^{0.1 \times 0.25} = \$29.73\\) [Hull §11.4, p. 243].
  3. Action in 3 months if \\(S_T > 30\\): Call exercised against arbitrageur, sell stock for \\(\$30\\); use \\(\$29.73\\) to repay loan; net profit \\(= \$30.00 - \$29.73 = \$0.27\\) [Hull §11.4, p. 243].
  4. Action in 3 months if \\(S_T < 30\\): Exercise put to sell stock for \\(\$30\\); use \\(\$29.73\\) to repay loan; net profit \\(= \$0.27\\) [Hull §11.4, p. 243].

**Put–call relationship for American options (no dividends)** — Equation (11.7) [Hull §11.4, p. 244]:
```latex
S_0 - K \le C - P \le S_0 - Ke^{-rT}
```
Where:
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].
- \\(K\\): strike price of both American options, in currency per share [Hull §11.2, p. 238].
- \\(C\\): value of an American call option, in currency per option [Hull §11.2, p. 238].
- \\(P\\): value of an American put option, in currency per option [Hull §11.2, p. 238].
- \\(r\\): continuously compounded nominal risk-free interest rate, in per annum [Hull §11.2, p. 238].
- \\(T\\): time to expiration, in years [Hull §11.2, p. 238].

**Worked Example — Example 11.3 (American option bounds):** [Hull §11.4, pp. 244–245]
- Inputs: \\(K = \$20.00\\), \\(T = 5\\) months (\\(5/12\\) years), \\(C = \$1.50\\), \\(S_0 = \$19.00\\), \\(r = 10\%\\) per annum [Hull §11.4, pp. 244–245].
- Steps:
  1. Substitute into Equation (11.7): \\(19 - 20 \le C - P \le 19 - 20e^{-0.1 \times 5/12}\\) [Hull §11.4, p. 245].
  2. Printed intermediate result: \\(1 \ge P - C \ge 0.18\\) [Hull §11.4, p. 245].
  3. With \\(C = \$1.50\\), add \\(1.50\\) across the inequality: \\(P\\) must lie between **\\(\$1.68\\)** and **\\(\$2.50\\)** [Hull §11.4, p. 245].

### 5. Terms, acronyms, symbols and units defined
- **Put–call parity** — the exact no-arbitrage relationship between the price of a European call and a European put with the same strike price and expiration date (\\(c + Ke^{-rT} = p + S_0\\) without dividends) — currency [Hull §11.4, p. 242].
- **Capital structure interpretation (Business Snapshot 11.1)** — equity in a levered firm with 5-year zero-coupon debt of face value \\(K\\) equals a European call (\\(c\\)) on the firm's assets \\(A_T\\), while the debt equals \\(\text{PV}(K) - p\\), giving \\(c + \text{PV}(K) = p + A_0\\) — currency [Hull §11.4, Business Snapshot 11.1, pp. 243–244].

### 6. Common misconception and correction
- **Misconception:** "Put–call parity means a European call and a European put with the same strike and expiration must have the same price (\\(c = p\\))."
- **Correction:** \\(c\\) and \\(p\\) are equal only when \\(S_0 = Ke^{-rT}\\) (that is, when the stock price equals the present value of the strike price) [Hull §11.4, p. 242]. In general, \\(c + Ke^{-rT} = p + S_0\\), so when \\(S_0 > Ke^{-rT}\\) the call costs more than the put, and when \\(S_0 < Ke^{-rT}\\) the put costs more than the call [Hull §11.4, p. 242].

### 7. Connections
- **Backward:** Directly combines Portfolio A and Portfolio C from §11.3 [Hull §11.3, pp. 239–240; §11.4, p. 241].
- **Forward:** §11.7 adds the present value of dividends \\(D\\) to get Equations (11.10) and (11.11) [Hull §11.7, p. 250]; Chapter 12 uses put–call parity to relate protective puts to calls, covered calls to puts, and call vs. put butterfly spreads [Hull §12.2, pp. 256–257; §12.3, p. 265]; Chapters 17 and 18 adapt put–call parity to dividend-yield assets, currencies, and futures [Hull §17.3, p. 372; §18.4, p. 387]; Chapter 20 uses it to show that European calls and puts share the exact same volatility smile [Hull §20.1, pp. 431–432]; and Chapter 26 uses it to decompose chooser options [Hull §26.8, p. 603].

### 8. Retrieval check
1. **Question:** Why do Portfolio A (one European call + \\(Ke^{-rT}\\) cash) and Portfolio C (one European put + one share) have to sell for the same price today?
   **Answer:** Both portfolios are guaranteed to have the identical payoff \\(\max(S_T, K)\\) at expiration \\(T\\), and because neither option is American, neither can be exercised early; by no-arbitrage, identical future payoffs require identical values today [Hull §11.4, p. 242].
2. **Question:** Why does put–call parity fail as an exact equality for American options, and what replaces it when there are no dividends?
   **Answer:** American options can be exercised before maturity \\(T\\), breaking the portfolio-matching argument; instead, no-arbitrage gives the two-sided inequality \\(S_0 - K \le C - P \le S_0 - Ke^{-rT}\\) [Hull §11.4, p. 244].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives* (9th ed.), §11.4, printed pp. 241–245 (including Table 11.2 on p. 242, Table 11.3 on p. 243, Business Snapshot 11.1 on pp. 243–244, and Example 11.3 on pp. 244–245).
- **Printed numbers copied:** Equation (11.6) [p. 242]; Table 11.2 [p. 242]; arbitrage illustration & Table 11.3: \\(S_0 = \$31\\), \\(K = \$30\\), \\(r = 10\%\\), 3 months, \\(c = \$3\\), \\(p = \$2.25\\), \\(\$32.26\\), \\(\$33.25\\), \\(\$30.25\\), \\(\$31.02\\), \\(\$30.00\\), \\(\$1.02\\), \\(p = \$1\\), \\(\$32.00\\), \\(\$29\\), \\(\$29.73\\), \\(\$0.27\\) [pp. 242–243]; Business Snapshot 11.1: five years, \\(A_0 = c + [\text{PV}(K) - p]\\) [pp. 243–244]; Equation (11.7) [p. 244]; Example 11.3: \\(K = \$20.00\\), 5 months, \\(C = \$1.50\\), \\(S_0 = \$19.00\\), \\(r = 10\%\\), \\(1 \ge P - C \ge 0.18\\), \\(\$1.00\\), \\(\$0.18\\), \\(\$1.68\\), \\(\$2.50\\) [pp. 244–245].

## 11.5 Calls on a non-dividend-paying stock

### 1. Likely beginner question or confusion
- "If an American call option is deep in the money—say, the stock is at \$70 and my strike price is \$40—why wouldn't I exercise it right away to grab the \$30 profit instead of waiting?"

### 2. Plain-language explanation
It is **never optimal** to exercise an **American call option** (which can be exercised at any time up to expiration) on a **non-dividend-paying stock** before its expiration date [Hull §11.5, p. 245]. There are two intuitive reasons for this [Hull §11.5, p. 246]:

1. **The time value of money:** Exercising a call means paying the strike price \\(K\\) to buy the stock [Hull §11.5, pp. 245–246]. From the option holder's perspective, the later you pay out the strike price, the better—because you can earn interest on that cash in the meantime, and since the stock pays no dividends, you sacrifice no dividend income by waiting [Hull §11.5, pp. 245–246].
2. **Free downside insurance:** Holding the call option instead of the stock itself acts like insurance against the stock price falling below the strike price \\(K\\) [Hull §11.5, p. 246]. If you exercise early and hand over \\(K\\) for the share, that insurance vanishes—if the stock later crashes below \\(K\\), you suffer the loss [Hull §11.5, pp. 245–246].

Even if you want to lock in your profit and walk away before expiration, you are better off **selling the option** in the market (where it trades for more than its intrinsic value \\(S_0 - K\\)) rather than exercising it [Hull §11.5, p. 246]. Because an American call on a non-dividend-paying stock is never exercised early, it behaves identically to a European call and must have the exact same price: \\(C = c\\) [Hull §11.5, p. 246].

### 3. Concrete intuitive example
Consider an American call option on a non-dividend-paying stock with **1 month** to expiration when the current stock price is **\\(\$70\\)** and the strike price is **\\(\$40\\)** [Hull §11.5, p. 245]. Because the option is deep in the money, an investor might be tempted to exercise immediately [Hull §11.5, p. 245]. However, if the investor plans to hold the stock for more than 1 month, keeping the option and exercising it at the end of the month is strictly better [Hull §11.5, p. 245]:
- The **\\(\$40\\)** strike price is paid out 1 month later, allowing the investor to earn interest on \\(\$40\\) for that month while sacrificing no dividends [Hull §11.5, p. 245].
- There is also some chance (however remote) that the stock price falls below \\(\$40\\) in 1 month; if it does, the investor simply chooses not to exercise and avoids buying an overpriced share [Hull §11.5, p. 245].

### 4. Step-by-step mechanics, formulas and calculations
There are no new numbered equations in Section 11.5; the proof builds on Equation (11.4) and Equation (11.1) from Section 11.3 [Hull §11.5, p. 246].

**Formal proof that early exercise is never optimal:**
1. From Equation (11.4), a European call on a non-dividend-paying stock satisfies \\(c \ge S_0 - Ke^{-rT}\\) [Hull §11.3, p. 240; §11.5, p. 246].
2. Since an American call gives its owner every exercise opportunity a European call has (plus early exercise), \\(C \ge c\\), which gives [Hull §11.5, p. 246]:
```latex
C \ge S_0 - Ke^{-rT}
```
Where:
- \\(C\\): value of an American call option to buy one share, in currency per option [Hull §11.2, p. 238].
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].
- \\(K\\): strike price of the option, in currency per share [Hull §11.2, p. 238].
- \\(r\\): continuously compounded nominal risk-free interest rate (assumed \\(r > 0\\)), in per annum [Hull §11.2, p. 238].
- \\(T\\): time to expiration of the option, in years [Hull §11.2, p. 238].

3. Given \\(r > 0\\) and \\(T > 0\\), it follows that \\(e^{-rT} < 1\\), so [Hull §11.5, p. 246]:
```latex
C > S_0 - K
```
Where:
- \\(C\\): value of an American call option to buy one share, in currency per option [Hull §11.2, p. 238].
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].
- \\(K\\): strike price of the option, in currency per share [Hull §11.2, p. 238].

4. Because \\(C\\) is always strictly greater than the option's **intrinsic value** (\\(S_0 - K\\)) prior to maturity, whereas exercising early would yield only \\(S_0 - K\\), it can never be optimal to exercise early [Hull §11.5, p. 246].

**Equivalence and bounds (when there are no dividends):**
Since an American call is never exercised early, it is equivalent to a European call [Hull §11.5, p. 246]:
```latex
C = c
```
Where:
- \\(C\\): value of an American call option on a non-dividend-paying stock, in currency per option [Hull §11.2, p. 238; §11.5, p. 246].
- \\(c\\): value of the corresponding European call option, in currency per option [Hull §11.2, p. 238; §11.5, p. 246].

Combining Equations (11.1) and (11.4), the lower and upper bounds for both European and American calls (illustrated in Figure 11.3) are [Hull §11.5, p. 246]:
```latex
\max(S_0 - Ke^{-rT}, 0) \le c = C \le S_0
```
Where:
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].
- \\(K\\): strike price of the option, in currency per share [Hull §11.2, p. 238].
- \\(r\\): continuously compounded nominal risk-free interest rate, in per annum [Hull §11.2, p. 238].
- \\(T\\): time to expiration, in years [Hull §11.2, p. 238].
- \\(c, C\\): values of European and American call options, in currency per option [Hull §11.2, p. 238].

*(Figure 11.4 further shows that as \\(r\\), \\(T\\), or stock price volatility increases, the call price curve shifts upward/leftward above the lower bound \\(\max(S_0 - Ke^{-rT}, 0)\\) [Hull §11.5, pp. 246–247].)*

### 5. Terms, acronyms, symbols and units defined
- **Intrinsic value (of a call)** — the greater of the excess of the stock price over the strike price and zero, \\(\max(S_0 - K, 0)\\) — currency per option [Hull §11.5, p. 246; Glossary, p. 830].
- **Deep in the money (call)** — a call option where the current stock price \\(S_0\\) is far above the strike price \\(K\\) — dimensionless state [Hull §10.4, p. 220; §11.5, p. 245].
- **Early exercise** — exercising an American option at any time prior to its expiration date \\(T\\) — action [Hull §11.5, pp. 245–246].

### 6. Common misconception and correction
- **Misconception:** "If I hold a deep-in-the-money American call on a non-dividend-paying stock and want to cash out my profit today, I should exercise the option and immediately sell the stock."
- **Correction:** Exercising early forfeits the remaining time value (both the interest on delaying \\(K\\) and the downside insurance) [Hull §11.5, p. 246]. Because \\(C > S_0 - K\\) prior to maturity, you make more money by **selling the call option** in the market than by exercising it [Hull §11.5, p. 246].

### 7. Connections
- **Backward:** Relies on Section 11.2's assumption \\(r > 0\\) [Hull §11.2, p. 238] and Section 11.3's Equations (11.1) and (11.4) [Hull §11.3, pp. 239–240].
- **Forward:** Contrasts with Section 11.7, where expected dividends can make it optimal to exercise an American call immediately before an ex-dividend date [Hull §11.7, p. 249]; used in Chapter 12 (§12.3) when analyzing box spreads with CBOE American calls [Hull §12.3, p. 263]; and used in Chapter 15 (§15.8) so the European Black–Scholes–Merton call formula (15.20) also values American calls on non-dividend-paying stocks [Hull §15.8, p. 337].

### 8. Retrieval check
1. **Question:** What are the two reasons it is never optimal to exercise an American call option on a non-dividend-paying stock early?
   **Answer:** (1) Waiting delays paying out the strike price \\(K\\), allowing the holder to earn interest on \\(K\\) (time value of money) without sacrificing any dividends; and (2) holding the option preserves downside insurance against the stock price falling below \\(K\\) before expiration [Hull §11.5, p. 246].
2. **Question:** How does the price of an American call (\\(C\\)) compare to a European call (\\(c\\)) on the same non-dividend-paying stock with the same strike and expiration?
   **Answer:** They are equal (\\(C = c\\)), because the American call is never exercised early [Hull §11.5, p. 246].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives* (9th ed.), §11.5, printed pp. 245–247 (including Figures 11.3 and 11.4 on p. 247).
- **Printed numbers copied:** \\(1\\) month, \\(\$70\\), \\(\$40\\) [p. 245]; Equations (11.1) and (11.4) referenced, \\(C = c\\), \\(r > 0\\), \\(T > 0\\), \\(C > S_0 - K\\), \\(\max(S_0 - Ke^{-rT}, 0)\\), \\(S_0\\) [p. 246].

---

## 11.6 Puts on a non-dividend-paying stock

### 1. Likely beginner question or confusion
- "If you should *never* exercise an American call early on a non-dividend-paying stock, why is it sometimes smart to exercise an American *put* early on the very same stock?"

### 2. Plain-language explanation
Unlike a call option, **it can be optimal to exercise an American put option on a non-dividend-paying stock early**—and at any time during its life, it *should* always be exercised early if it is **sufficiently deep in the money** [Hull §11.6, p. 246].

Why the asymmetry between calls and puts? With a call, waiting lets you delay *paying* cash (\\(K\\)). With a put, exercising lets you *receive* cash (\\(K\\)) immediately [Hull §11.6, p. 247]. While holding a put option provides insurance against further stock price drops, your maximum possible payoff is capped at \\(K\\) (because a stock price cannot go below zero) [Hull §11.6, pp. 246–247]. When the stock price is very low, there is almost no extra upside left to gain from waiting, so it is better to give up the remaining insurance, exercise early, and collect \\(K\\) right now to start earning interest [Hull §11.6, p. 247].

In general, early exercise of an American put becomes **more attractive** as [Hull §11.6, p. 247]:
- the stock price \\(S_0\\) decreases,
- the risk-free interest rate \\(r\\) increases, and
- the stock price volatility decreases.

Because early exercise is sometimes optimal, an American put is always worth **more** than the corresponding European put (\\(P > p\\)) [Hull §11.6, p. 248]. Moreover, since an American put's value merges into its intrinsic value \\(K - S_0\\) when \\(S_0\\) is sufficiently low, the lower-priced European put must sometimes trade **below** its intrinsic value \\(K - S_0\\) [Hull §11.6, p. 248].

### 3. Concrete intuitive example
Consider an extreme situation for an American put on a non-dividend-paying stock: the strike price is **\\(\$10\\)** and the stock price is **virtually zero** [Hull §11.6, p. 246].
- By exercising immediately, the investor receives an immediate gain of **\\(\$10\\)** [Hull §11.6, p. 246].
- If the investor waits, the gain might turn out to be *less* than \\(\$10\\) (if the stock price rises), and it can *never* be more than \\(\$10\\) (because negative stock prices are impossible) [Hull §11.6, p. 246].
- Furthermore, receiving \\(\$10\\) today is strictly preferable to receiving \\(\$10\\) in the future (when \\(r > 0\\)) [Hull §11.6, pp. 247–248]. Therefore, the option should be exercised immediately [Hull §11.6, p. 247].

### 4. Step-by-step mechanics, formulas and calculations
There are no new numbered equations in Section 11.6; the bounds combine Equations (11.2), (11.3), and (11.5) from Section 11.3 [Hull §11.6, pp. 247–248].

**Bounds for a European put (no dividends):**
From Equations (11.3) and (11.5) [Hull §11.6, p. 247]:
```latex
\max(Ke^{-rT} - S_0, 0) \le p \le Ke^{-rT}
```
Where:
- \\(p\\): value of a European put option to sell one share, in currency per option [Hull §11.2, p. 238].
- \\(K\\): strike price of the option, in currency per share [Hull §11.2, p. 238].
- \\(r\\): continuously compounded nominal risk-free interest rate, in per annum [Hull §11.2, p. 238].
- \\(T\\): time to expiration, in years [Hull §11.2, p. 238].
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].

**Bounds for an American put (no dividends):**
Because an American put can be exercised at any time, its value must be at least its intrinsic value \\(P \ge \max(K - S_0, 0)\\)—a stronger lower bound than Equation (11.5) [Hull §11.6, p. 247]. Combining this with Equation (11.2) (\\(P \le K\\)) gives [Hull §11.6, pp. 247–248]:
```latex
\max(K - S_0, 0) \le P \le K
```
Where:
- \\(P\\): value of an American put option to sell one share, in currency per option [Hull §11.2, p. 238].
- \\(K\\): strike price of the option, in currency per share [Hull §11.2, p. 238].
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].

**Behavior of the price curves (Figures 11.5, 11.6, and 11.7):**
- **Figure 11.5:** Shows the shaded arbitrage-free regions for European puts (\\(\max(Ke^{-rT} - S_0, 0) \le p \le Ke^{-rT}\\)) and American puts (\\(\max(K - S_0, 0) \le P \le K\\)) [Hull §11.6, p. 248].
- **Figure 11.6 (American put):** Provided \\(r > 0\\), when \\(S_0\\) is at or below a critical low threshold (**point \\(A\\)**), early exercise is optimal and the American put price merges into its intrinsic value \\(K - S_0\\) [Hull §11.6, p. 248]. The curve shifts upward/rightward as \\(T\\) increases, volatility increases, or \\(r\\) decreases [Hull §11.6, p. 248].
- **Figure 11.7 (European put):** Lies strictly below the American put curve [Hull §11.6, pp. 248–249]. At **point \\(E\\)** (where \\(S_0 = 0\\)), the European put price is \\(Ke^{-rT}\\) [Hull §11.6, p. 249]. At **point \\(B\\)** (at a higher stock price than point \\(A\\)), the European put price equals its intrinsic value \\(K - S_0\\), and to the left of point \\(B\\) it trades *below* its intrinsic value [Hull §11.6, pp. 248–249].

### 5. Terms, acronyms, symbols and units defined
- **Intrinsic value (of a put)** — the greater of the excess of the strike price over the stock price and zero, \\(\max(K - S_0, 0)\\) — currency per option [Hull §11.6, p. 248; Glossary, p. 830].
- **Point \\(A\\) (Figure 11.6)** — the stock price at or below which it is optimal to exercise an American put immediately, where the American put curve merges into \\(K - S_0\\) — currency per share [Hull §11.6, pp. 248–249].
- **Point \\(B\\) (Figure 11.7)** — the stock price at which a European put's value equals its intrinsic value \\(K - S_0\\) (higher than point \\(A\\)) — currency per share [Hull §11.6, p. 249].
- **Point \\(E\\) (Figure 11.7)** — the European put price when \\(S_0 = 0\\), equal to \\(Ke^{-rT}\\) — currency per option [Hull §11.6, p. 249].

### 6. Common misconception and correction
- **Misconception:** "An option can never be worth less than its intrinsic value, so a European put must always be worth at least \\(K - S_0\\)."
- **Correction:** Only an *American* put is guaranteed to be worth at least \\(\max(K - S_0, 0)\\) [Hull §11.6, p. 247]. A *European* put cannot be exercised early, so when \\(S_0\\) is very low (below point \\(B\\) in Figure 11.7) it trades **below** its intrinsic value \\(K - S_0\\), approaching \\(Ke^{-rT}\\) (not \\(K\\)) as \\(S_0 \to 0\\) [Hull §11.6, pp. 248–249].

### 7. Connections
- **Backward:** Relies on Section 11.2's \\(r > 0\\) assumption [Hull §11.2, p. 238] and Section 11.3's Equations (11.2), (11.3), and (11.5) [Hull §11.3, pp. 239–241].
- **Forward:** Explains why box spreads using American options behave differently from European box spreads in Chapter 12 (§12.3, where a deep-in-the-money short American put may be exercised against you immediately) [Hull §12.3, p. 263], why Chapter 15 (§15.8) notes there is no exact analytic formula for an American put on a non-dividend-paying stock [Hull §15.8, p. 337], and why numerical methods—such as binomial trees in Chapter 13 (§13.5) and Chapter 21 (e.g., Example 21.1)—are required to value American puts [Hull §13.5, p. 285; §15.8, p. 337; §21.1, p. 453].

### 8. Retrieval check
1. **Question:** Why does early exercise of an American put become more attractive when interest rates (\\(r\\)) increase and volatility decreases?
   **Answer:** Higher interest rates make receiving the strike cash \\(K\\) immediately more valuable (time value of money), while lower volatility reduces the chance of further large stock-price drops, making the put's remaining insurance less valuable [Hull §11.6, p. 247; Practice Question 11.13, p. 251].
2. **Question:** In Figures 11.6 and 11.7, why must point \\(B\\) (where the European put equals its intrinsic value) occur at a higher stock price than point \\(A\\) (where the American put merges into its intrinsic value)?
   **Answer:** Because the American put curve lies strictly above the European put curve, so the European put curve crosses the intrinsic-value line \\(K - S_0\\) at a higher stock price \\(S_0\\) than where the American put curve merges into it [Hull §11.6, p. 249].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives* (9th ed.), §11.6, printed pp. 246–249 (including Figures 11.5, 11.6, and 11.7 on pp. 248–249).
- **Printed numbers copied:** \\(\$10\\) [pp. 246–247]; Equations (11.2), (11.3), and (11.5) referenced, \\(\max(Ke^{-rT} - S_0, 0) \le p \le Ke^{-rT}\\), \\(P \ge \max(K - S_0, 0)\\), \\(\max(K - S_0, 0) \le P \le K\\) [pp. 247–248]; points \\(A\\), \\(B\\), \\(E\\), \\(S_0 = 0\\), \\(Ke^{-rT}\\) [pp. 248–249].

## 11.7 Effect of dividends

### 1. Likely beginner question or confusion
- "In Section 11.5, we proved that you should *never* exercise an American call option early. Why does paying a dividend suddenly change that rule—and why would the *only* good moment to exercise early be right before the ex-dividend date?"

### 2. Plain-language explanation
Sections 11.3 through 11.6 assumed that the underlying stock pays no dividends during the option's life [Hull §11.7, p. 249]. In reality, many stocks pay cash dividends [Hull §10.4, p. 221; §11.7, p. 249]. Because most exchange-traded stock options last less than 1 year, it is often reasonable to assume that the dividends paid during the option's life are **known** in advance [Hull §11.7, p. 249].

To fold dividends into our earlier formulas, we define **\\(D\\)** as the **present value** of all dividends whose **ex-dividend dates** (the dates after which new buyers no longer receive the upcoming dividend) fall during the option's life [Hull §11.7, p. 249]. Because a stock price drops on its ex-dividend date when the dividend is paid out, owning a share during the option's life effectively gives you two pieces: the share's value *without* those dividends, plus cash equal to \\(D\\) [Hull §11.1, p. 238; §11.7, p. 249].

Adding \\(D\\) changes three things from earlier in the chapter:
1. **European lower bounds:** Subtracting \\(D\\) from \\(S_0\\) (equivalently, adding \\(D\\) to the cash bond \\(Ke^{-rT}\\)) lowers the floor for a European call and raises the floor for a European put [Hull §11.7, pp. 249–250].
2. **Put–call parity:** In European put–call parity, the cash side becomes \\(D + Ke^{-rT}\\), so \\(c + D + Ke^{-rT} = p + S_0\\) [Hull §11.7, p. 250]. For American options, the lower bound of \\(C - P\\) drops by \\(D\\) to \\(S_0 - D - K\\), while the upper bound remains \\(S_0 - Ke^{-rT}\\) [Hull §11.7, p. 250].
3. **Early exercise of American calls:** With dividends, we can no longer say an American call will never be exercised early [Hull §11.7, p. 250]. Why? Because if you hold the call, you miss out on the dividend, and the stock price drops on the ex-dividend date [Hull §11.1, p. 238; §11.7, p. 250]. If the dividend is large enough, it can be optimal to exercise the American call **immediately prior to an ex-dividend date** to capture the dividend—and it is **never** optimal to exercise a call at any other time [Hull §11.7, p. 250].

### 3. Concrete intuitive example
**HYPOTHETICAL:** Suppose an investor holds an American call option with a strike price of \\(K = \$50\\) on a stock currently trading at \\(S_0 = \$65\\), with 2 months left until expiration. Tomorrow is the stock's **ex-dividend date** for a large \\(\$4\\) cash dividend.
- If the investor **waits** until after tomorrow's ex-dividend date, the stock price is expected to drop by the \\(\$4\\) dividend to around \\(\$61\\), and the investor receives none of that \\(\$4\\) cash.
- If the investor **exercises immediately prior to the ex-dividend date**, the investor pays \\(\$50\\) to own the share in time to collect the \\(\$4\\) dividend, and still owns a share worth about \\(\$61\\) afterward.
- Exercising 2 weeks *earlier* or 2 weeks *later* makes no sense: between ex-dividend dates, no dividend is being paid, so waiting preserves both interest on the \\(\$50\\) strike price and downside insurance [Hull §11.5, p. 246; §11.7, p. 250]. Only the moment **immediately before** an ex-dividend date can justify exercising an American call early [Hull §11.7, p. 250].

### 4. Step-by-step mechanics, formulas and calculations
There are no worked numerical examples printed inside Section 11.7 [Hull §11.7, pp. 249–250].

**Redefined portfolios (for known dividends with present value \\(D\\)):** [Hull §11.7, p. 249]
- **Portfolio A:** one European call option plus an amount of cash equal to \\(D + Ke^{-rT}\\) [Hull §11.7, p. 249].
- **Portfolio B:** one share of the stock [Hull §11.7, p. 249].
- **Portfolio C:** one European put option plus one share of the stock [Hull §11.7, p. 249].
- **Portfolio D:** an amount of cash equal to \\(D + Ke^{-rT}\\) [Hull §11.7, p. 249].

**Lower bound for a European call (dividend-paying stock)** — Equation (11.8) [Hull §11.7, p. 249]:
```latex
c \ge \max(S_0 - D - Ke^{-rT}, 0)
```
Where:
- \\(c\\): value of a European call option to buy one share, in currency per option [Hull §11.2, p. 238].
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].
- \\(D\\): present value of the dividends anticipated during the life of the option (assuming each dividend occurs at its ex-dividend date), in currency per share [Hull §11.7, p. 249].
- \\(K\\): strike price of the option, in currency per share [Hull §11.2, p. 238].
- \\(r\\): continuously compounded nominal risk-free interest rate, in per annum [Hull §11.2, p. 238].
- \\(T\\): time to expiration of the option, in years [Hull §11.2, p. 238].

**Lower bound for a European put (dividend-paying stock)** — Equation (11.9) [Hull §11.7, p. 250]:
```latex
p \ge \max(D + Ke^{-rT} - S_0, 0)
```
Where:
- \\(p\\): value of a European put option to sell one share, in currency per option [Hull §11.2, p. 238].
- \\(D\\): present value of the dividends during the life of the option, in currency per share [Hull §11.7, p. 249].
- \\(K\\): strike price of the option, in currency per share [Hull §11.2, p. 238].
- \\(r\\): continuously compounded nominal risk-free interest rate, in per annum [Hull §11.2, p. 238].
- \\(T\\): time to expiration of the option, in years [Hull §11.2, p. 238].
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].

**Put–call parity for European options (dividend-paying stock)** — Equation (11.10) [Hull §11.7, p. 250]:
```latex
c + D + Ke^{-rT} = p + S_0
```
Where:
- \\(c\\): value of a European call option, in currency per option [Hull §11.2, p. 238].
- \\(D\\): present value of the dividends during the life of the option, in currency per share [Hull §11.7, p. 249].
- \\(K\\): strike price of both the call and put options, in currency per share [Hull §11.2, p. 238].
- \\(r\\): continuously compounded nominal risk-free interest rate, in per annum [Hull §11.2, p. 238].
- \\(T\\): time to expiration of both options, in years [Hull §11.2, p. 238].
- \\(p\\): value of a European put option, in currency per option [Hull §11.2, p. 238].
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].

**Put–call relationship for American options (dividend-paying stock)** — Equation (11.11) [Hull §11.7, p. 250]:
```latex
S_0 - D - K \le C - P \le S_0 - Ke^{-rT}
```
Where:
- \\(S_0\\): current stock price, in currency per share [Hull §11.2, p. 238].
- \\(D\\): present value of the dividends during the life of the option, in currency per share [Hull §11.7, p. 249].
- \\(K\\): strike price of both American options, in currency per share [Hull §11.2, p. 238].
- \\(C\\): value of an American call option, in currency per option [Hull §11.2, p. 238].
- \\(P\\): value of an American put option, in currency per option [Hull §11.2, p. 238].
- \\(r\\): continuously compounded nominal risk-free interest rate, in per annum [Hull §11.2, p. 238].
- \\(T\\): time to expiration, in years [Hull §11.## 11.7 Effect of dividends

### 1. Likely beginner question or confusion
- "In Section 11.5, we proved that you should *never* exercise an American call option early. Why does paying a dividend suddenly change that rule—and why would the *only* good moment to exercise early be right before the ex-dividend date?"

### 2. Plain-language explanation
Sections 11.3 through 11.6 assumed that the underlying stock pays no dividends during the option's life [Hull §11.7, p. 249]. In reality, many stocks pay cash dividends [Hull §10.4, p. 221; §11.7, p. 249]. Because most exchange-traded stock options last less than 1 year, it is often reasonable to assume that the dividends paid during the option's life are **known** in advance [Hull §11.7, p. 249].

To fold dividends into our earlier formulas, we define **\\(D\\)** as the **present value** of all dividends whose **ex-dividend dates** (the dates after which new buyers no longer receive the upcoming dividend) fall during the option's life [Hull §11.7, p. 249]. Because a stock price drops on its ex-dividend date when the dividend is paid out, owning a share during the option's life effectively gives you two pieces: the share's value *without* those dividends, plus cash equal to \\(D\\) [Hull §11.1, p. 238; §11.7, p. 249].

Adding \\(D\\) changes three things from earlier in the chapter:
1. **European lower bounds:** Adding \\(D\\) to the cash bond \\(Ke^{-rT}\\) lowers the floor for a European call and raises the floor for a European put [Hull §11.7, pp. 249–250].
2. **Put–call parity:** In European put–call parity, the cash side becomes \\(D + Ke^{-rT}\\), so \\(c + D + Ke^{-rT} = p + S_0\\) [Hull §11.7, p. 250]. For American options, the lower bound of \\(C - P\\) drops by \\(D\\) to \\(S_0 - D - K\\), while the upper bound remains \\(S_0 - Ke^{-rT}\\) [Hull §11.7, p. 250].
3. **Early exercise of American calls:** With dividends, we can no longer assert that an American call will never be exercised early [Hull §11.7, p. 250]. If the dividend is large enough, it can be optimal to exercise an American call **immediately prior to an ex-dividend date** to capture the dividend before the stock price drops—and it is **never** optimal to exercise a call at any other time [Hull §11.7, p. 250].

### 3. Concrete intuitive example
**HYPOTHETICAL:** Suppose an investor holds an American call option with a strike price of \\(K = \$50\\) on a stock currently trading at \\(S_0 = \$65\\), with 2 months left until expiration. Tomorrow is the stock's **ex-dividend date** for a large \\(\$4\\) cash dividend.
- If the investor **waits** until after tomorrow's ex-dividend date, the stock price is expected to drop by the \\(\$4\\) dividend to around \\(\$61\\), and the investor receives none of that \\(\$4\\) cash.
- If the investor **exercises immediately prior to the ex-dividend date**, the investor pays \\(\$50\\) to own the share in time to collect the \\(\$4\\) dividend, and still owns a share worth about \\(\$61\\) afterward.
- Exercising 2 weeks *earlier* or 2 weeks *later* makes no sense: between ex-dividend dates, no dividend is being paid, so waiting preserves both interest on the \\(\$50\\) strike price and downside insurance [Hull §11.5, p. 246; §11.7, p. 250]. Only the moment **immediately before** an ex-dividend date can justify exercising an American call early [Hull §11.7, p. 250].

### 4. Step-by-step mechanics, formulas and calculations
There are no worked numerical examples printed inside Section 11.7 [Hull §11.7, pp. 249–250].

**Redefined portfolios (for known dividends with present value \\(D\\)):** [Hull §11.7, p. 249]
- **Portfolio A:** one European call option plus an amount of cash equal to \\(D + Ke^{-rT}\\) [Hull §11.7, p. 249].
- **Portfolio B:** one share [Hull §11.7, p. 249].
- **Portfolio C:** one European put option plus one share [Hull §11.7, p. 249].
- **Portfolio D:** an amount of cash equal to \\(D + Ke^{-rT}\\) [Hull §11.7, p. 249].

**Lower bound for a European call (dividend-paying stock)** — Equation (11.8) [Hull §11.7, p. 249]:
```latex
c \ge \max(S_0 - D - Ke^{-rT}, 0)
```
Where: \\(c\\) is the European call price (currency per option), \\(S_0\\) is the current stock price (currency per share), \\(D\\) is the present value of dividends during the option's life discounted from their ex-dividend dates (currency per share), \\(K\\) is the strike price (currency per share), \\(r\\) is the continuously compounded risk-free rate (per annum), and \\(T\\) is the time to expiration (years) [Hull §11.2, p. 238; §11.7, p. 249].

**Lower bound for a European put (dividend-paying stock)** — Equation (11.9) [Hull §11.7, p. 250]:
```latex
p \ge \max(D + Ke^{-rT} - S_0, 0)
```
Where: \\(p\\) is the European put price (currency per option), and \\(D\\), \\(K\\), \\(r\\), \\(T\\), and \\(S_0\\) are the dividend present value (currency per share), strike price (currency per share), risk-free rate (per annum), time to expiration (years), and current stock price (currency per share) [Hull §11.2, p. 238; §11.7, pp. 249–250].

**Put–call parity for European options (dividend-paying stock)** — Equation (11.10) [Hull §11.7, p. 250]:
```latex
c + D + Ke^{-rT} = p + S_0
```
Where: \\(c\\) and \\(p\\) are the European call and put prices (currency per option) with common strike \\(K\\) (currency per share) and expiration \\(T\\) (years), \\(S_0\\) is the stock price (currency per share), \\(D\\) is the present value of dividends during the option's life (currency per share), and \\(r\\) is the continuously compounded risk-free rate (per annum) [Hull §11.2, p. 238; §11.7, pp. 249–250].

**Put–call relationship for American options (dividend-paying stock)** — Equation (11.11) [Hull §11.7, p. 250]:
```latex
S_0 - D - K \le C - P \le S_0 - Ke^{-rT}
```
Where: \\(C\\) and \\(P\\) are the American call and put prices (currency per option) with common strike \\(K\\) (currency per share) and expiration \\(T\\) (years), \\(S_0\\) is the current stock price (currency per share), \\(D\\) is the present value of dividends during the option's life (currency per share), and \\(r\\) is the continuously compounded risk-free rate (per annum) [Hull §11.2, p. 238; §11.7, pp. 249–250].

### 5. Terms, acronyms, symbols and units defined
- **\\(D\\)** — present value of the dividends anticipated during the life of the option, where each dividend is assumed to occur at its ex-dividend date — currency per share [Hull §11.7, p. 249].
- **Ex-dividend date** — the date on which a dividend is assumed to occur for option-pricing purposes (investors owning shares just before this date receive the dividend, and the stock price drops on this date) — date [Hull §11.1, p. 238; §11.7, p. 249; Glossary, p. 826].

### 6. Common misconception and correction
- **Misconception:** "To calculate \\(D\\), you include every dividend paid during the option's life based on its *payment date*, and you subtract \\(D\\) from *both* sides of the American put–call inequality (11.11)."
- **Correction:** In the calculation of \\(D\\), each dividend is assumed to occur at its **ex-dividend date**, not its payment date [Hull §11.7, p. 249]. Also, in Equation (11.11), \\(D\\) is subtracted only on the **left-hand** lower bound (\\(S_0 - D - K \le C - P\\)); the right-hand upper bound remains \\(S_0 - Ke^{-rT}\\) [Hull §11.7, p. 250].

### 7. Connections
- **Backward:** Extends Equations (11.4), (11.5), (11.6), and (11.7) from Sections 11.3 and 11.4 by replacing \\(Ke^{-rT}\\) with \\(D + Ke^{-rT}\\) in Portfolios A and D [Hull §11.3, pp. 239–241; §11.4, pp. 241–244; §11.7, pp. 249–250], and revises Section 11.5's no-early-exercise rule for calls [Hull §11.5, p. 245; §11.7, p. 250].
- **Forward:** Chapter 12 (§12.2, Equation 12.1) uses Equation (11.10) to relate covered calls and protective puts with dividends [Hull §12.2, p. 256]; Chapter 15 (§15.12) values European options on dividend-paying stocks by replacing \\(S_0\\) with \\(S_0 - D\\) and derives the exact dividend-size threshold for exercising an American call just prior to an ex-dividend date [Hull §15.12, pp. 343–345]; Chapter 17 (§17.3) extends these bounds and parity to a continuous dividend yield \\(q\\) [Hull §17.3, pp. 371–373]; and Chapter 21 (§21.3) models \\(S^* = S - D\\) on recombining binomial trees [Hull §21.3, pp. 461–462].

### 8. Retrieval check
1. **Question:** How is \\(D\\) defined in Section 11.7, and what date is used when discounting each dividend to find \\(D\\)?
   **Answer:** \\(D\\) is the present value of the dividends expected during the life of the option, and each dividend is assumed to occur at the time of its **ex-dividend date** [Hull §11.7, p. 249].
2. **Question:** When dividends are expected during an American call option's life, at what specific time(s) can early exercise ever be optimal?
   **Answer:** Only **immediately prior to an ex-dividend date**; it is never optimal to exercise an American call at any other time [Hull §11.7, p. 250].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives* (9th ed.), §11.7, printed pp. 249–250.
- **Printed numbers/equations copied:** less than 1 year (life of most exchange-traded stock options) [p. 249]; Equation (11.8) [p. 249]; Equation (11.9) [p. 250]; Equation (11.10) [p. 250]; Equation (11.11) [p. 250]; cross-reference to Section 15.12 and Problem 11.19 [p. 250].

## Fact register

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| --- | --- | --- | --- |
| (11.1) | `c \le S_0 \quad \text{and} \quad C \le S_0` | \\(c\\): European call value (currency/option); \\(C\\): American call value (currency/option); \\(S_0\\): current stock price (currency/share) | [Hull §11.3, p. 239] |
| (11.2) | `P \le K` | \\(P\\): American put value (currency/option); \\(K\\): strike price (currency/share) | [Hull §11.3, p. 239] |
| (11.3) | `p \le Ke^{-rT}` | \\(p\\): European put value (currency/option); \\(K\\): strike price (currency/share); \\(r\\): continuously compounded nominal risk-free rate (per annum); \\(T\\): time to expiration (years) | [Hull §11.3, p. 239] |
| (11.4) | `c \ge \max(S_0 - Ke^{-rT}, 0)` | \\(c\\): European call value on non-dividend-paying stock (currency/option); \\(S_0\\): current stock price (currency/share); \\(K\\): strike price (currency/share); \\(r\\): risk-free rate (per annum); \\(T\\): time to expiration (years) | [Hull §11.3, p. 240] |
| (11.5) | `p \ge \max(Ke^{-rT} - S_0, 0)` | \\(p\\): European put value on non-dividend-paying stock (currency/option); \\(K\\): strike price (currency/share); \\(r\\): risk-free rate (per annum); \\(T\\): time to expiration (years); \\(S_0\\): current stock price (currency/share) | [Hull §11.3, p. 241] |
| (11.6) | `c + Ke^{-rT} = p + S_0` | \\(c\\): European call value (currency/option); \\(K\\): common strike price (currency/share); \\(r\\): risk-free rate (per annum); \\(T\\): common time to expiration (years); \\(p\\): European put value (currency/option); \\(S_0\\): current stock price (currency/share) | [Hull §11.4, p. 242] |
| (11.7) | `S_0 - K \le C - P \le S_0 - Ke^{-rT}` | \\(S_0\\): current stock price (currency/share); \\(K\\): common strike price (currency/share); \\(C\\): American call value (currency/option); \\(P\\): American put value (currency/option); \\(r\\): risk-free rate (per annum); \\(T\\): common time to expiration (years) | [Hull §11.4, p. 244] |
| (11.8) | `c \ge \max(S_0 - D - Ke^{-rT}, 0)` | \\(c\\): European call value (currency/option); \\(S_0\\): current stock price (currency/share); \\(D\\): present value of dividends during option's life, discounted from ex-dividend dates (currency/share); \\(K\\): strike price (currency/share); \\(r\\): risk-free rate (per annum); \\(T\\): time to expiration (years) | [Hull §11.7, p. 249] |
| (11.9) | `p \ge \max(D + Ke^{-rT} - S_0, 0)` | \\(p\\): European put value (currency/option); \\(D\\): present value of dividends during option's life (currency/share); \\(K\\): strike price (currency/share); \\(r\\): risk-free rate (per annum); \\(T\\): time to expiration (years); \\(S_0\\): current stock price (currency/share) | [Hull §11.7, p. 250] |
| (11.10) | `c + D + Ke^{-rT} = p + S_0` | \\(c\\): European call value (currency/option); \\(D\\): present value of dividends during option's life (currency/share); \\(K\\): common strike price (currency/share); \\(r\\): risk-free rate (per annum); \\(T\\): common time to expiration (years); \\(p\\): European put value (currency/## Fact register

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| --- | --- | --- | --- |
| (11.1) | `c \le S_0 \quad \text{and} \quad C \le S_0` | \\(c, C\\): European and American call values (currency/option); \\(S_0\\): current stock price (currency/share) | [Hull §11.3, p. 239] |
| (11.2) | `P \le K` | \\(P\\): American put value (currency/option); \\(K\\): strike price (currency/share) | [Hull §11.3, p. 239] |
| (11.3) | `p \le Ke^{-rT}` | \\(p\\): European put value (currency/option); \\(K\\): strike price (currency/share); \\(r\\): continuously compounded nominal risk-free rate (per annum); \\(T\\): time to expiration (years) | [Hull §11.3, p. 239] |
| (11.4) | `c \ge \max(S_0 - Ke^{-rT}, 0)` | \\(c, S_0, K, r, T\\): as above, for a non-dividend-paying stock | [Hull §11.3, p. 240] |
| (11.5) | `p \ge \max(Ke^{-rT} - S_0, 0)` | \\(p, K, r, T, S_0\\): as above, for a non-dividend-paying stock | [Hull §11.3, p. 241] |
| (11.6) | `c + Ke^{-rT} = p + S_0` | \\(c, p\\): European call and put values with same \\(K\\) and \\(T\\); \\(S_0, K, r, T\\): as above | [Hull §11.4, p. 242] |
| (11.7) | `S_0 - K \le C - P \le S_0 - Ke^{-rT}` | \\(C, P\\): American call and put values with same \\(K\\) and \\(T\\); \\(S_0, K, r, T\\): as above | [Hull §11.4, p. 244] |
| (11.8) | `c \ge \max(S_0 - D - Ke^{-rT}, 0)` | \\(D\\): present value of dividends during option's life, discounted from ex-dividend dates (currency/share); \\(c, S_0, K, r, T\\): as above | [Hull §11.7, p. 249] |
| (11.9) | `p \ge \max(D + Ke^{-rT} - S_0, 0)` | \\(p, D, K, r, T, S_0\\): as above | [Hull §11.7, p. 250] |
| (11.10) | `c + D + Ke^{-rT} = p + S_0` | \\(c, p, D, K, r, T, S_0\\): as above | [Hull §11.7, p. 250] |
| (11.11) | `S_0 - D - K \le C - P \le S_0 - Ke^{-rT}` | \\(C, P, S_0, D, K, r, T\\): as above | [Hull §11.7, p. 250] |

### Worked examples

#### Example 11.1 (p. 240)

| Input | Symbol | Value as printed | Unit |
| --- | --- | --- | --- |
| Stock price | \\(S_0\\) | `$51` (`51`) | dollars |
| Strike price | \\(K\\) | `$50` (`50`) | dollars |
| Time to maturity | \\(T\\) | `6 months` (`0.5`) | years |
| Risk-free interest rate | \\(r\\) | `12% per annum` (`0.12`) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| --- | --- | --- | --- | --- |
| Lower bound for European call option price | \\(S_0 - Ke^{-rT}\\) | `$3.91` | dollars | 2 decimal places |

#### Example 11.2 (p. 241)

| Input | Symbol | Value as printed | Unit |
| --- | --- | --- | --- |
| Stock price | \\(S_0\\) | `$38` (`38`) | dollars |
| Strike price | \\(K\\) | `$40` (`40`) | dollars |
| Time to maturity | \\(T\\) | `3 months` (`0.25`) | years |
| Risk-free rate of interest | \\(r\\) | `10% per annum` (`0.10`) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| --- | --- | --- | --- | --- |
| Lower bound for European put option price | \\(Ke^{-rT} - S_0\\) | `$1.01` | dollars | 2 decimal places |

#### Example 11.3 (pp. 244–245)

| Input | Symbol | Value as printed | Unit |
| --- | --- | --- | --- |
| American call option value | \\(C\\) | `$1.50` | dollars |
| Strike price | \\(K\\) | `$20.00` | dollars |
| Maturity | \\(T\\) | `5 months` (`5/12`) | years |
| Current stock price | \\(S_0\\) | `$19.00` | dollars |
| Risk-free interest rate | \\(r\\) | `10% per annum` (`0.1`) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| --- | --- | --- | --- | --- |
| Difference bounds | \\(P - C\\) | `1 >= P - C >= 0.18` (`$1.00` and `$0.18`) | dollars | 2 decimal places |
| Lower bound for American put | \\(P\\) | `$1.68` | dollars | 2 decimal places |
| Upper bound for American put | \\(P\\) | `$2.50` | dollars | 2 decimal places |

### Tables

#### Table 11.1 (p. 234)
*Summary of the effect on the price of a stock option of increasing one variable while keeping all others fixed.*

| Variable | European call | European put | American call | American put |
| --- | :---: | :---: | :---: | :---: |
| Current stock price | `+` | `−` | `+` | `−` |
| Strike price | `−` | `+` | `−` | `+` |
| Time to expiration | `?` | `?` | `+` | `+` |
| Volatility | `+` | `+` | `+` | `+` |
| Risk-free rate | `+` | `−` | `+` | `−` |
| Amount of future dividends | `−` | `+` | `−` | `+` |

*Key:* `+` indicates that an increase in the variable causes the option price to increase or stay the same; `−` indicates that an increase in the variable causes the option price to decrease or stay the same; `?` indicates that the relationship is uncertain [Hull §11.1, p. 234].

#### Table 11.2 (p. 242)
*Values of Portfolio A and Portfolio C at time \\(T\\).*

| Portfolio | Security | \\(S_T > K\\) | \\(S_T < K\\) |
| --- | --- | :---: | :---: |
| **Portfolio A** | Call option | `S_T - K` | `0` |
| | Zero-coupon bond | `K` | `K` |
| | *Total* | `S_T` | `K` |
| **Portfolio C** | Put Option | `0` | `K - S_T` |
| | Share | `S_T` | `S_T` |
| | *Total* | `S_T` | `K` |

#### Table 11.3 (p. 243)
*Arbitrage opportunities when put–call parity does not hold. Stock price = \$31; interest rate = 10%; call price = \$3. Both put and call have strike price of \$30 and three months to maturity.*

| Three-month put price = \$2.25 | Three-month put price = \$1 |
| --- | --- |
| *Action now:* | *Action now:* |
| Buy call for \$3 | Borrow \$29 for 3 months |
| Short put to realize \$2.25 | Short call to realize \$3 |
| Short the stock to realize \$31 | Buy put for \$1 |
| Invest \$30.25 for 3 months | Buy the stock for \$31 |
| *Action in 3 months if \\(S_T > 30\\):* | *Action in 3 months if \\(S_T > 30\\):* |
| Receive \$31.02 from investment | Call exercised: sell stock for \$30 |
| Exercise call to buy stock for \$30 | Use \$29.73 to repay loan |
| Net profit = \$1.02 | Net profit = \$0.27 |
| *Action in 3 months if \\(S_T < 30\\):* | *Action in 3 months if \\(S_T < 30\\):* |
| Receive \$31.02 from investment | Exercise put to sell stock for \$30 |
| Put exercised: buy stock for \$30 | Use \$29.73 to repay loan |
| Net profit = \$1.02 | Net profit = \$0.27 |

### Other numeric facts

| Fact | Value as printed | Book page |
| --- | --- | --- |
| Number of factors affecting stock option prices | `six` | [Hull §11.1, p. 234] |
| Baseline inputs for Figures 11.1 and 11.2 | `S_0 = 50`, `K = 50`, `r = 5%` per annum, `\sigma = 30%` per annum, `T = 1` year | [Hull §11.1, p. 234] |
| Baseline European call and put prices | Call price: `7.116`; Put price: `4.677` | [Hull §11.1, p. 234] |
| European call maturity vs. dividend example | `1 month`, `2 months`, dividend expected in `6 weeks` | [Hull §11.1, p. 235] |
| Figure 11.1 axis limits | `S_0`, `K`: `0` to `100`; `c, p` vs. `S_0, K`: `0` to `50`; `T`: `0.0` to `1.6`; `c, p` vs. `T`: `0` to `10` | [Hull §11.1, p. 236] |
| Figure 11.2 axis limits | `\sigma (%)`: `0` to `50` (`c, p`: `0` to `15`); `r (%)`: `0` to `8` (`c, p`: `0` to `10`) | [Hull §11.1, p. 237] |
| Call lower-bound arbitrage illustration | `S_0 = $20`, `K = $18`, `r = 10%` per annum, `T = 1` year; bound `3.71` (`$3.71`); market call `$3.00`; inflow `$20.00 - $3.00 = $17.00`; grows to `$18.79`; profits `$0.79` (when `S_T > $18.00`) and `$1.79` (when `S_T = $17.00`) | [Hull §11.3, p. 239] |
| Put lower-bound arbitrage illustration | `S_0 = $37`, `K = $40`, `r = 5%` per annum, `T = 0.5` years; bound `$2.01`; market put `$1.00`; borrow `$38.00` for `6 months`; repay `$38.96`; profits `$1.04` (when `S_T < $40.00`) and `$3.04` (when `S_T = $42.00`) | [Hull §11.3, p. 240] |
| Put–call parity arbitrage illustration (Case 1, `p = $2.25`) | `c + Ke^{-rT} = $32.26`; `p + S_0 = $33.25`; upfront cash `-$3 + $2.25 + $31 = $30.25`; grows to `$31.02`; net profit `$1.02` | [Hull §11.4, pp. 242–243] |
| Put–call parity arbitrage illustration (Case 2, `p = $1`) | `p + S_0 = $32.00`; borrow `$29` for `3 months`; repay `$29.73`; net profit `$0.27` | [Hull §11.4, p. 243] |
| Business Snapshot 11.1 (capital structure) | Early `1970s`; zero-coupon bonds maturing in `five years` | [Hull §11.4, pp. 243–244] |
| American call early-exercise illustration | `1 month` to expiration, stock price `$70`, strike price `$40`; footnote 2 mentions locking in a better profit than `$10` (CHECK: footnote 2 says `$10` while the main text example has `$70 - $40 = $30`) | [Hull §11.5, pp. 245–246] |
| American put early-exercise extreme illustration | Strike price `$10`, stock price virtually zero, immediate gain `$10` | [Hull §11.6, pp. 246–247] |
| Typical life of exchange-traded stock options | Less than `one year` | [Hull §11.7, p. 249] |
| Appendices in Chapter 11 | None (Chapter 11 contains Summary, Further reading, Practice questions, and Further questions; no appendix) | [Hull Ch. 11, pp. 250–253] |

