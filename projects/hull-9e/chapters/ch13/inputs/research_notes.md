## Chapter overview

- **The learner's big question:** How can we find the fair price of an option—including an **American option** that can be exercised early—by modeling possible future asset prices on a discrete-time **binomial tree** (a branching diagram of up and down percentage moves) without needing to know the real-world probabilities of those price movements [Hull Ch. 13, pp. 274–275, 293]?

- **Prerequisites from earlier chapters:**
  - **Chapters 1, 5, and 11 (No-arbitrage principle):** Understanding that market participants quickly eliminate riskless profit opportunities, so derivatives can be priced by assuming no arbitrage exists [Hull Ch. 1, p. 1; §5.3–5.4, Ch. 5, p. 104; Ch. 11, p. 234].
  - **Chapters 4 and 9 (Continuous compounding and the risk-free rate):** Knowing how to discount future cash flows using a continuously compounded **risk-free interest rate** (\\(r\\)) [Hull Ch. 4, p. 77; Ch. 9, p. 200].
  - **Chapter 5 (Assets with known yields):** Treating stock indices and foreign currencies as assets that provide a continuous yield [Hull Ch. 5, p. 104].
  - **Chapters 10 and 11 (Option mechanics and early exercise):** Distinguishing **call** options (right to buy) from **put** options (right to sell), and **European** options (exercisable only at expiration) from **American** options (exercisable at any time up to expiration) [Hull Ch. 10, p. 213; Ch. 11, p. 234].
  - **Chapter 12 (Option and underlying portfolios):** Combining an option with the underlying asset to construct a portfolio with a desired risk profile [Hull Ch. 12, p. 254].

- **Key ideas in teaching order:**
  - **One-step binomial model and no-arbitrage pricing:** When an asset can move to only two possible prices over a single step, combining a position in the asset with a short option creates a riskless portfolio that must earn the risk-free rate, uniquely determining the option price without real-world probabilities [Hull §13.1, pp. 274–277].
  - **Risk-neutral valuation:** The no-arbitrage price equals the option's expected future payoff in a **risk-neutral world** (where the asset's expected return is \\(r\\) and the up-move probability is \\(p\\)) discounted at the risk-free rate \\(r\\) [Hull §13.2, pp. 278–280].
  - **Two-step and multi-step trees:** Extending the model to multiple time steps for calls and puts by computing payoffs at the final nodes and working backward through the tree one step at a time [Hull §13.3–13.4, pp. 280–284].
  - **Valuing American options:** Testing at every earlier node during backward induction whether immediate early exercise yields more than holding the option for another step [Hull §13.5, pp. 284–285].
  - **Delta (\\(\Delta\\)) and dynamic hedging:** Defining **delta** as the ratio of the change in option price to the change in stock price across a step, and observing that delta changes over time so a hedge must be periodically rebalanced [Hull §13.6, pp. 285–286].
  - **Matching volatility (\\(\sigma\\)) and increasing steps:** Choosing the up and down multipliers \\(u\\) and \\(d\\) to match the asset's volatility over step length \\(\Delta t\\), using many steps (e.g., 30 or more in practice, or up to 500 in DerivaGem) for accuracy, and seeing that European tree prices converge to the Black–Scholes–Merton formula as steps approach infinity [Hull §13.7–13.10, pp. 286–290; Appendix, pp. 298–301].
  - **Options on other assets:** Adjusting the growth factor \\(a\\) in the risk-neutral probability \\(p\\) to value options on stock indices, foreign currencies, and futures contracts [Hull §13.11, pp. 290–293].

- **What later chapters build on this chapter:**
  - **Chapter 15 (The Black–Scholes–Merton model):** Builds on the continuous-time limit of the binomial tree, no-arbitrage hedging, and the risk-neutral valuation principle [Hull Ch. 13, p. 274; Ch. 15, p. 321].
  - **Chapter 16 (Employee stock options):** Modifies binomial tree rollback rules to incorporate vesting, forfeiture, and employee early exercise [Hull Ch. 16, p. 354].
  - **Chapters 17 and 18 (Index, currency, and futures options):** Apply multistep binomial trees to American options on indices, currencies, and futures [Hull Ch. 17, p. 367; Ch. 18, p. 383].
  - **Chapter 19 (The Greek letters):** Expands on delta (\\(\Delta\\)) and dynamic portfolio rebalancing introduced in Section 13.6 [Hull §13.6, p. 285; Ch. 19, p. 399].
  - **Chapter 21 (Basic numerical procedures):** Extends binomial trees to dividend-paying stocks, alternative tree constructions, trinomial trees, time-dependent parameters, and control variates [Hull Ch. 21, p. 450].
  - **Chapters 27, 28, 31, 34, and 35:** Generalize tree methods and risk-neutral valuation to convertible bonds, path-dependent and barrier options, correlated assets, martingales and measures, short-rate interest rate trees, and commodity/real-option trees [Hull Ch. 27, p. 624; Ch. 28, p. 655; Ch. 31, p. 706].

READY.

## 13.1 A one-step binomial model and a no-arbitrage argument

### 1. Likely beginner question or confusion
How can we figure out the fair price of an option today if we do not know whether the stock price is likely to go up or down—or how probable either move is [Hull §13.1, pp. 274–277]?

### 2. Plain-language explanation
A **binomial tree** is a diagram showing the different paths a stock price might follow over the life of an option, assuming that in each time step the price can move to only one of two possible values: up by a certain percentage or down by a certain percentage [Hull Ch. 13, p. 274; §13.1, p. 276].

In a **one-step binomial model**, there are only two securities (the stock and the option) and only two possible future outcomes at the end of the step [Hull §13.1, p. 275]. Because of this, we can always combine a long position (buying) in a specific number of shares of the stock with a short position (selling) in one option so that the combined **portfolio** has the exact same dollar value whether the stock goes up or goes down [Hull §13.1, p. 275].

Once that portfolio has no uncertainty—making it **riskless**—the **no-arbitrage principle** (the rule that riskless profit opportunities cannot persist in financial markets) requires that the portfolio earn exactly the **risk-free interest rate** [Hull §13.1, p. 275]. Knowing the portfolio's guaranteed future value and discounting it at the risk-free rate tells us what the portfolio must cost today, which immediately reveals the unique, arbitrage-free price of the option [Hull §13.1, pp. 275–276].

### 3. Concrete intuitive example
Consider a stock currently priced at \$20, where it is known that in 3 months the stock price will be either \$22 or \$18 [Hull §13.1, p. 274]. Suppose we want to value a 3-month **European call option** (the right, but not the obligation, to buy the stock at expiration) with a **strike price** of \$21 [Hull §13.1, p. 274].
- If the stock finishes at \$22, exercising the option to buy at \$21 yields a payoff of \$1 [Hull §13.1, p. 274].
- If the stock finishes at \$18, the option expires worthless with a payoff of \$0 [Hull §13.1, p. 274].

Instead of guessing the probability of \$22 versus \$18, imagine selling 1 call option and buying 0.25 shares of the stock (or equivalently, selling 400 options and buying 100 shares) [Hull §13.1, pp. 275–276]:
- If the stock rises to \$22, the 0.25 shares are worth \$5.50 (\$22 × 0.25) and you owe \$1 on the short option, leaving \$4.50 [Hull §13.1, p. 275].
- If the stock falls to \$18, the 0.25 shares are worth \$4.50 (\$18 × 0.25) and you owe \$0 on the short option, again leaving \$4.50 [Hull §13.1, p. 275].

Because the portfolio is worth \$4.50 in both states, it is completely riskless [Hull §13.1, p. 275]. With a 12% per annum risk-free interest rate, \$4.50 in 3 months has a present value of \$4.367 today [Hull §13.1, p. 275]. Since 0.25 shares cost \$5.00 today (\$20 × 0.25), the option must sell for \$0.633 so that the net cost of the portfolio (\$5.00 − \$0.633) equals \$4.367 [Hull §13.1, p. 275].

### 4. Step-by-step mechanics, formulas and calculations

#### Generalization of the One-Step Model
Consider a stock with current price \\(S_0\\) and a derivative (such as an option) with current price \\(f\\) and maturity \\(T\\) [Hull §13.1, p. 276]. Over time \\(T\\), the stock price moves either up to \\(S_0 u\\) (with \\(u > 1\\)) and option payoff \\(f_u\\), or down to \\(S_0 d\\) (with \\(d < 1\\)) and option payoff \\(f_d\\) [Hull §13.1, p. 276].

Form a portfolio consisting of a long position in \\(\Delta\\) shares and a short position in 1 option [Hull §13.1, p. 276]. Equating the portfolio value in the up state (\\(S_0 u \Delta - f_u\\)) and the down state (\\(S_0 d \Delta - f_d\\)) gives Equation (13.1) [Hull §13.1, pp. 276–277]:

```latex
\Delta = \frac{f_u - f_d}{S_0 u - S_0 d} \quad (13.1)
```
Where:
- \\(\Delta\\): number of shares held long per option shorted (dimensionless) [Hull §13.1, p. 276].
- \$f_u\\(: option payoff if the stock price moves up (currency, e.g.,\\)) [Hull §13.1, p. 276].
- \$f_d\\(: option payoff if the stock price moves down (currency, e.g.,\\)) [Hull §13.1, p. 276].
- \$S_0\\(: initial stock price at time zero (currency, e.g.,\\)) [Hull §13.1, p. 276].
- \\(u\\): proportional up-movement multiplier (\\(u > 1\\), dimensionless) [Hull §13.1, p. 276].
- \\(d\\): proportional down-movement multiplier (\\(d < 1\\), dimensionless) [Hull §13.1, p. 276].

With continuous compounding at the risk-free interest rate \\(r\\), the present value of the riskless portfolio is \\((S_0 u \Delta - f_u)e^{-rT}\\), which must equal the cost of setting up the portfolio today, \\(S_0 \Delta - f\\) [Hull §13.1, p. 277]. Substituting \\(\Delta\\) from Equation (13.1) and simplifying yields Equations (13.2) and (13.3) [Hull §13.1, p. 277]:

```latex
f = e^{-rT}[p f_u + (1 - p) f_d] \quad (13.2)
```
Where:
- \$f\\(: current price of the option at time zero (currency, e.g.,\\)) [Hull §13.1, pp. 276–277].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.1, p. 277].
- \\(T\\): life of the option (years) [Hull §13.1, p. 276].
- \\(p\\): weighting parameter defined in Equation (13.3) (dimensionless) [Hull §13.1, p. 277].
- \$f_u, f_d\\(: option payoffs in the up and down states, respectively (currency, e.g.,\\)) [Hull §13.1, p. 276].

```latex
p = \frac{e^{rT} - d}{u - d} \quad (13.3)
```
Where:
- \\(p\\): weighting parameter (interpreted in Section 13.2 as the risk-neutral probability of an up movement; dimensionless) [Hull §13.1, p. 277; §13.2, p. 278].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.1, p. 277].
- \\(T\\): time to maturity (years) [Hull §13.1, p. 276].
- \\(u, d\\): up and down stock price multipliers (dimensionless) [Hull §13.1, p. 276].

#### Worked Numerical Example (Book Example, Figure 13.1)
**Inputs:** \\(S_0 = \$20\\), \\(K = \$21\\), \\(T = 3\text{ months} = 0.25\text{ years}\\) (or \\(3/12\\)), \\(r = 0.12\\) (12% per annum), up stock price \\(= \$22\\) (\\(u = 1.1\\)), down stock price \\(= \$18\\) (\\(d = 0.9\\)), \\(f_u = 1\\), \\(f_d = 0\\) [Hull §13.1, pp. 274–275, 277].

**Method 1 — Direct no-arbitrage portfolio:**
1. Equate up and down portfolio values: \\(22\Delta - 1 = 18\Delta\\), which gives \\(\Delta = 0.25\\) [Hull §13.1, p. 275].
2. Compute guaranteed terminal value: \\(22 \times 0.25 - 1 = 4.5\\) (or \\(18 \times 0.25 = 4.5\\)) [Hull §13.1, p. 275].
3. Discount at the risk-free rate: \\(4.5 e^{-0.12 \times 3/12} = 4.367\\) [Hull §13.1, p. 275].
4. Equate to initial portfolio cost: \\(20 \times 0.25 - f = 5 - f = 4.367\\), giving \\(f = 0.633\\) (\$0.633) [Hull §13.1, p. 275].

**Method 2 — Using Equations (13.3) and (13.2):**
1. Calculate \\(p\\) from Equation (13.3):
   \\[p = \frac{e^{0.12 \times 3/12} - 0.9}{1.1 - 0.9} = 0.6523\\]
   (and \\(1 - p = 0.3477\\)) [Hull §13.1, p. 277].
2. Calculate \\(f\\) from Equation (13.2):
   \\[f = e^{-0.12 \times 0.25}(0.6523 \times 1 + 0.3477 \times 0) = 0.633\\]
   [Hull §13.1, p. 277].

### 5. Terms, acronyms, symbols and units defined
- **Binomial tree** — a diagram representing different possible paths a stock price might follow over an option's life, where in each step the price moves up or down by a specified percentage — no unit [Hull Ch. 13, p. 274].
- **Arbitrage (no-arbitrage argument)** — locking in a riskless profit by trading in two or more markets; assuming no arbitrage means riskless portfolios must earn the risk-free rate — no unit [Hull §1.9, p. 15; §13.1, pp. 274–275].
- **\$S_0\\(** — current stock price at time zero — currency (e.g.,\\)) [Hull §13.1, p. 276].
- **\$f\\(** — current price of the option (or derivative) — currency (e.g.,\\)) [Hull §13.1, p. 276].
- **\\(T\\)** — life of the option (time to expiration) — years [Hull §13.1, p. 276].
- **\\(u\\), \\(d\\)** — proportional up-movement multiplier (\\(u > 1\\), percentage increase \\(u - 1\\)) and down-movement multiplier (\\(d < 1\\), percentage decrease \\(1 - d\\)) — dimensionless [Hull §13.1, p. 276].
- **\$f_u\\(,\\)f_d\\(** — option payoffs at time\\)T\$ if the stock moves up to \$S_0 u\\(or down to\\)S_0 d\\(, respectively — currency (e.g., \\)) [Hull §13.1, p. 276].
- **\\(\Delta\\) (delta)** — number of shares held long per option shorted to make the portfolio riskless; equals the ratio of the change in option price to the change in stock price — dimensionless (shares per option) [Hull §13.1, pp. 275–277].
- **\\(r\\)** — continuously compounded risk-free interest rate — per annum (decimal) [Hull §13.1, pp. 275, 277].
- **\\(p\\)** — weighting factor in Equations (13.2) and (13.3) — dimensionless [Hull §13.1, p. 277].

### 6. Common misconception and correction
- **Misconception:** If the real-world probability of the stock going up increases (say, from 0.5 to 0.9), a call option's price must go up and a put option's price must go down [Hull §13.1, p. 277].
- **Correction:** Equation (13.2) does not contain the real-world probabilities of up or down moves at all; the option price is the same whether the up-move probability is 0.5 or 0.9 [Hull §13.1, p. 277]. This happens because we are valuing the option *in terms of the current stock price* \\(S_0\\), and investors' expectations about future up or down probabilities are already baked into \\(S_0\\) [Hull §13.1, pp. 277–278].

### 7. Connections
- **Backward:** Relies on the **no-arbitrage principle** (Chapters 1, 5, and 11), **continuous compounding** at the risk-free rate (Chapter 4), and **European call option payoffs** (Chapter 10) [Hull §1.9, p. 15; §5.3, p. 104; §10.1, p. 213; §13.1, pp. 274–275].
- **Forward:** Leads directly to **risk-neutral valuation** (Section 13.2), **two-step and multi-step trees** (Sections 13.3–13.5), **delta hedging** (Section 13.6 and Chapter 19), and the continuous-time no-arbitrage hedging argument in **Black–Scholes–Merton** (Chapter 15) [Hull §13.1, p. 276; §13.2, p. 278; §15.6, p. 332; §19.4, p. 402].

### 8. Retrieval check
1. **Question:** In a one-step binomial model where \\(S_0 = \$20\\), \\(S_0 u = \$22\\), \\(S_0 d = \$18\\), \\(f_u = \$1\\), and \\(f_d = \$0\\), how many shares must you hold for each call option shorted to eliminate all risk?
   **Answer:** \\(\Delta = (1 - 0)/(22 - 18) = 0.25\\) shares per option shorted (e.g., 100 shares for 400 options shorted) [Hull §13.1, pp. 275–276].
2. **Question:** If the option's market price in that example were greater than \$0.633, how could an arbitrageur profit?
   **Answer:** By setting up the riskless portfolio (buying 0.25 shares and shorting 1 option); it would cost less than \$4.367 to set up and would therefore earn more than the risk-free rate [Hull §13.1, p. 275].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Chapter 13 introduction and Section 13.1, printed pages 274–278 [Hull Ch. 13, pp. 274–278].
- **Printed numbers copied:** \$20, 3 months, \$22, \$18, \$21, \$1, \$0, \\(22\Delta - 1\\), \\(18\Delta\\), \\(\Delta = 0.25\\), 400 options, 100 shares, 4.5, 12% (\\(r = 0.12\\)), \\(4.367\\), \\(5 - f\\), \\(f = 0.633\\), \\(u = 1.1\\), \\(d = 0.9\\), \\(T = 0.25\\) (\\(3/12\\)), \\(p = 0.6523\\), \\(1 - p = 0.3477\\), probabilities 0.5 and 0.9 [Hull §13.1, pp. 274–277].

---

## 13.2 Risk-neutral valuation

### 1. Likely beginner question or confusion
In the real world, investors hate risk and demand higher expected returns for riskier investments like call options—so how can we possibly get the right real-world option price by pretending investors are risk-neutral and discounting everything at the risk-free rate [Hull §13.2, pp. 278–280]?

### 2. Plain-language explanation
**Risk-neutral valuation** is a foundational pricing principle stating that when we value a derivative, we can act as if we live in a **risk-neutral world**—a hypothetical world where investors do not demand any extra expected return for taking on risk [Hull §13.2, p. 278]. In a risk-neutral world, two things are true:
1. The expected return on the stock (and any other investment) is simply the risk-free interest rate \\(r\\) [Hull §13.2, p. 278].
2. The discount rate applied to any expected future payoff is also the risk-free interest rate \\(r\\) [Hull §13.2, p. 278].

Remarkably, this shortcut produces the **exact same option price** in the real world as in a risk-neutral world [Hull §13.2, p. 278]. In the real world, if you tried to calculate the option's expected payoff using real-world probabilities, you would not know what risk-adjusted discount rate to apply—because an option is riskier than the stock itself, so its required return is higher than the stock's required return by an unknown amount [Hull §13.2, pp. 279–280]. Risk-neutral valuation sidesteps that problem completely: it shows that the parameter \\(p\\) from Equation (13.3) is the exact up-move probability that makes the stock grow at rate \\(r\\) on average, so the option's price is simply its expected payoff under \\(p\\), discounted at \\(r\\) [Hull §13.2, pp. 278–279].

### 3. Concrete intuitive example
Return to the Section 13.1 stock currently at \$20, moving in 3 months to either \$22 or \$18, with a 12% risk-free rate and a 3-month European call option struck at \$21 [Hull §13.2, p. 279].

In a **risk-neutral world**, the stock's expected value in 3 months must equal \$20 growing at the 12% risk-free rate: \\(20 e^{0.12 \times 3/12}\\) [Hull §13.2, p. 279]. Setting the expected price \\(22p + 18(1 - p)\\) equal to \\(20 e^{0.12 \times 3/12}\\) forces the risk-neutral up probability \\(p\\) to be 0.6523 [Hull §13.2, p. 279]. Using \\(p = 0.6523\\), the option's expected payoff in 3 months is \\(0.6523 \times \$1 + 0.3477 \times \$0 = \$0.6523\\) [Hull §13.2, p. 279]. Discounting \$0.6523 at 12% gives \\(0.6523 e^{-0.12 \times 3/12} = \$0.633\\)—matching the no-arbitrage price from Section 13.1 [Hull §13.2, p. 279].

Now compare this to the **real world** where investors demand, say, a 16% expected return on the stock [Hull §13.2, p. 279]. Then the real-world up probability \\(p^*\\) must be 0.7041, giving a higher real-world expected option payoff of \$0.7041 [Hull §13.2, pp. 279–280]. Yet the option's price today is still \$0.633—meaning the market implicitly discounts that real-world expected payoff at a much higher rate of 42.58% per annum [Hull §13.2, p. 280, fn. 1]. Risk-neutral valuation avoids needing to know either 16% or 42.58% [Hull §13.2, pp. 278–280].

### 4. Step-by-step mechanics, formulas and calculations

#### Proof that \\(p\\) Makes the Stock Grow at the Risk-Free Rate
If \\(p\\) is the probability of an up movement in a risk-neutral world (with \\(u > e^{rT}\\) so that \\(0 < p < 1\\)), the expected stock price \\(E(S_T)\\) at time \\(T\\) is:
\\[E(S_T) = p S_0 u + (1 - p) S_0 d = p S_0 (u - d) + S_0 d\\]
Substituting \\(p = \frac{e^{rT} - d}{u - d}\\) from Equation (13.3) yields Equation (13.4) [Hull §13.2, p. 278]:

```latex
E(S_T) = S_0 e^{rT} \quad (13.4)
```
Where:
- \$E(S_T)\\(: expected stock price at time\\)T\$ in a risk-neutral world (currency, e.g., \$) [Hull §13.2, p. 278].
- \$S_0\\(: initial stock price at time zero (currency, e.g.,\\)) [Hull §13.1, p. 276; §13.2, p. 278].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.1, p. 277; §13.2, p. 278].
- \\(T\\): time to maturity (years) [Hull §13.1, p. 276; §13.2, p. 278].

Thus, under probability \\(p\\), the stock price grows on average at the risk-free rate \\(r\\), and Equation (13.2) states that the option price today equals its expected payoff in a risk-neutral world, \\(p f_u + (1 - p) f_d\\), discounted at \\(r\\) [Hull §13.2, p. 278].

#### Worked Numerical Example — One-Step Example Revisited (Book Example)
**Inputs:** \\(S_0 = \$20\\), up price \\(= \$22\\), down price \\(= \$18\\), \\(K = \$21\\), \\(T = 3/12\\) years, \\(r = 0.12\\) (12% per annum), \\(f_u = 1\\), \\(f_d = 0\\) [Hull §13.2, p. 279].
1. Set expected stock price equal to \\(S_0 e^{rT}\\):
   \\[22p + 18(1 - p) = 20 e^{0.12 \times 3/12}\\]
   which simplifies to \\(4p = 20 e^{0.12 \times 3/12} - 18\\), giving \\(p = 0.6523\\) (and \\(1 - p = 0.3477\\)) [Hull §13.2, p. 279].
2. Compute expected option payoff in the risk-neutral world:
   \\[0.6523 \times 1 + 0.3477 \times 0 = 0.6523\\]
   [Hull §13.2, p. 279].
3. Discount at the risk-free rate:
   \\[0.6523 e^{-0.12 \times 3/12} = \$0.633\\]
   [Hull §13.2, p. 279].

#### Worked Numerical Example — Real World vs. Risk-Neutral World (Book Example)
**Inputs:** Real-world expected return on the stock \\(= 16\%\\) per annum (\\(0.16\\)) [Hull §13.2, p. 279].
1. Find the real-world up-move probability \\(p^*\\):
   \\[22 p^* + 18(1 - p^*) = 20 e^{0.16 \times 3/12}\\]
   which gives \\(p^* = 0.7041\\) [Hull §13.2, p. 279].
2. Compute the real-world expected payoff:
   \\[p^* \times 1 + (1 - p^*) \times 0 = 0.7041\\]
   [Hull §13.2, p. 280].
3. Implied real-world discount rate for the call option (Footnote 1): Since the true option value is \\(0.633\\), the real-world discount rate must be \\(42.58\%\\) because:
   \\[0.633 = 0.7041 e^{-0.4258 \times 3/12}\\]
   [Hull §13.2, p. 280, fn. 1].

### 5. Terms, acronyms, symbols and units defined
- **Risk-neutral valuation** — the principle that a derivative can be priced by assuming investors are risk-neutral: setting the expected return on the underlying asset equal to the risk-free rate and discounting the expected payoff at the risk-free rate — no unit [Hull §13.2, pp. 278–279].
- **Risk-neutral world** — a hypothetical world where investors do not require a higher expected return to compensate for increased risk, so all assets have an expected return equal to \\(r\\) — no unit [Hull §13.2, p. 278].
- **\\(p\\)** — probability of an up movement in a risk-neutral world — dimensionless [Hull §13.2, p. 278].
- **\\(p^*\\)** — probability of an up movement in the real world — dimensionless [Hull §13.2, p. 279].
- **\$E(S_T)\\(** — expected stock price at time\\)T\$ (in a risk-neutral world) — currency (e.g., \$) [Hull §13.2, p. 278].

### 6. Common misconception and correction
- **Misconception:** Risk-neutral valuation only works if real-world investors actually are risk-neutral, or \\(p\\) is the real-world probability that the stock will rise [Hull §13.2, pp. 278–279].
- **Correction:** The real world is *not* risk-neutral, and \\(p\\) is generally *not* the real-world probability of an up move (\\(p = 0.6523\\) vs. \\(p^* = 0.7041\\) in the book's example) [Hull §13.2, pp. 278–279]. Assuming a risk-neutral world is a mathematical device that gives the exact right derivative price for *all* worlds, because moving between a risk-neutral world and a risk-averse world changes both the asset's expected growth rate and the option's discount rate in a way that cancels out [Hull §13.2, pp. 278–279; §15.7, p. 335].

### 7. Connections
- **Backward:** Directly interprets Equations (13.2) and (13.3) derived via no-arbitrage in Section 13.1 [Hull §13.1, p. 277; §13.2, p. 278].
- **Forward:** Underpins multi-step binomial trees (Sections 13.3–13.11), the derivation of Black–Scholes–Merton (Chapter 13 Appendix and Section 15.7), numerical trees and Monte Carlo simulation (Chapter 21), credit risk valuation (Chapter 24), martingales and measures (Chapter 28), and real options (Chapter 35, which explicitly revisits the 42.58% real-world discount rate example) [Hull §13.3, p. 280; §15.7, p. 335; §21.1, p. 451; §28.1, p. 655; §35.1, p. 792].

### 8. Retrieval check
1. **Question:** What are the two rules of a risk-neutral world when valuing a derivative?
   **Answer:** (1) The expected return on a stock (or any other investment) is the risk-free rate \\(r\\), and (2) the discount rate used for the expected payoff on the derivative is also the risk-free rate \\(r\\) [Hull §13.2, p. 278].
2. **Question:** Why is it impractical to value an option by discounting its real-world expected payoff directly?
   **Answer:** Because an option is riskier than the underlying stock, so the required real-world discount rate for the option's payoff is higher than the stock's expected return, and there is no easy way to know how much higher it should be [Hull §13.2, pp. 279–280].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Section 13.2, printed pages 278–280 (including Footnote 1 on page 280) [Hull §13.2, pp. 278–280].
- **Printed numbers copied:** \$20, \$22, \$18, 3 months (\\(3/12\\)), \$21, 12% (\\(0.12\\)), \\(p = 0.6523\\), \\(0.3477\\), \\(0.6523\\) expected value, \$0.633, 16% (\\(0.16\\)), \\(p^* = 0.7041\\), \\(42.58\%\\) (\\(0.4258\\)) [Hull §13.2, pp. 279–280].

## 13.3 Two-step binomial trees

### 1. Likely beginner question or confusion
A real stock does not move only once before an option expires—so how do we value an option when the stock can take multiple up or down steps, and do we have to track every possible path separately [Hull §13.3, pp. 280–283]?

### 2. Plain-language explanation
We extend the one-step model by chaining steps together into a **two-step binomial tree**, where at the end of each time step the stock price can move up by a proportional amount \\(u\\) or down by a proportional amount \\(d\\) [Hull §13.3, pp. 280, 282]. Notice that an up move followed by a down move (\\(S_0 u d\\)) lands at the same middle stock price as a down move followed by an up move (\\(S_0 d u\\)) [Hull §13.3, p. 282].

To find the option price today, we work **backward** from the end of the tree to the beginning—a process called rolling back through the tree [Hull §13.3, pp. 280–282]:
1. At the **final nodes** (expiration), we already know the exact option payoff [Hull §13.3, p. 280].
2. At each **intermediate node** (one step before expiration), the future looks just like a one-step binomial tree, so we apply the one-step risk-neutral valuation formula to compute the option value at that node [Hull §13.3, pp. 280–281].
3. Stepping back one more time to the **initial node**, we apply the same one-step formula to the intermediate option values to get today's option price [Hull §13.3, pp. 281–282].

Alternatively, for a European option, we can jump straight from the final payoffs to today's price in one formula by weighting each final payoff by its risk-neutral path probability and discounting over the full life of the option [Hull §13.3, pp. 282–283].

### 3. Concrete intuitive example
Suppose a stock currently sells for \\(\$20\\) and, over each of two 3-month steps, can either rise by \\(10\%\\) or fall by \\(10\%\\) [Hull §13.3, p. 280]. The risk-free interest rate is \\(12\%\\) per annum, and we want to value a 6-month European call option with a strike price of \\(\$21\\) [Hull §13.3, p. 280].

- **After 3 months (Step 1):** The stock is either at \\(\$22\\) (node B) or \\(\$18\\) (node C) [Hull §13.3, p. 281].
- **After 6 months (Step 2 / Expiration):** From \\(\$22\\), it can reach \\(\$24.2\\) (node D) or \\(\$19.8\\) (node E); from \\(\$18\\), it can reach \\(\$19.8\\) (node E) or \\(\$16.2\\) (node F) [Hull §13.3, p. 281].
- **Payoffs at expiration:** Only node D (\\(\$24.2\\)) finishes above the \\(\$21\\) strike price, giving a payoff of \\(\$24.2 - \$21 = \$3.2\\); nodes E and F pay \\(\$0\\) [Hull §13.3, p. 280].
- **Working backward to 3 months:** At node C (\\(\$18\\)), both branches lead to \\(\$0\\), so the option is worth \\(\$0\\) [Hull §13.3, pp. 280–281]. At node B (\\(\$22\\)), using the risk-neutral up-move probability \\(p = 0.6523\\), the discounted expected payoff over one 3-month step is \\(\$2.0257\\) [Hull §13.3, p. 281].
- **Working backward to today (Node A):** Combining node B (\\(\$2.0257\\)) and node C (\\(\$0\\)) with the same \\(p = 0.6523\\) and discounting over 3 months gives today's option price of \\(\$1.2823\\) [Hull §13.3, pp. 281–282].

### 4. Step-by-step mechanics, formulas and calculations

#### General Two-Step Formulas
Let the length of each time step be \\(\Delta t\\) years, with initial stock price \\(S_0\\), up multiplier \\(u\\), down multiplier \\(d\\), and continuously compounded risk-free rate \\(r\\) [Hull §13.3, p. 282]. Replacing \\(T\\) with \\(\Delta t\\) in the one-step formulas gives Equations (13.5) and (13.6) [Hull §13.3, p. 282]:

```latex
f = e^{-r \Delta t}[p f_u + (1 - p) f_d] \quad (13.5)
```
Where:
- \\(f\\): option value at the start of a single time step (currency, e.g., \\(\$\\)) [Hull §13.1, p. 276; §13.3, p. 282].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.3, p. 282].
- \\(\Delta t\\): length of one time step (years) [Hull §13.3, p. 282].
- \\(p\\): risk-neutral probability of an up movement (dimensionless) [Hull §13.3, p. 282].
- \\(f_u, f_d\\): option values at the end of the step following an up or down movement, respectively (currency, e.g., \\(\$\\)) [Hull §13.1, p. 276; §13.3, p. 282].

```latex
p = \frac{e^{r \Delta t} - d}{u - d} \quad (13.6)
```
Where:
- \\(p\\): risk-neutral probability of an up movement (dimensionless) [Hull §13.3, p. 282].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.3, p. 282].
- \\(\Delta t\\): length of one time step (years) [Hull §13.3, p. 282].
- \\(u, d\\): proportional up and down stock price multipliers per step (dimensionless) [Hull §13.3, p. 282].

In a two-step tree (Figure 13.6), let \\(f_{uu}\\), \\(f_{ud}\\), and \\(f_{dd}\\) be the option payoffs at the upper (\\(S_0 u^2\\)), middle (\\(S_0 u d\\)), and lower (\\(S_0 d^2\\)) final nodes [Hull §13.3, pp. 282–283]. Repeated application of Equation (13.5) gives Equations (13.7), (13.8), and (13.9) [Hull §13.3, p. 282]:

```latex
f_u = e^{-r \Delta t}[p f_{uu} + (1 - p) f_{ud}] \quad (13.7)
```
Where:
- \\(f_u\\): option value at the upper intermediate node \\(S_0 u\\) (currency, e.g., \\(\$\\)) [Hull §13.3, p. 282].
- \\(f_{uu}, f_{ud}\\): option payoffs at final nodes \\(S_0 u^2\\) and \\(S_0 u d\\), respectively (currency, e.g., \\(\$\\)) [Hull §13.3, p. 282].
- \\(r, \Delta t, p\\): risk-free rate (per annum), step length (years), and risk-neutral up probability (dimensionless) [Hull §13.3, p. 282].

```latex
f_d = e^{-r \Delta t}[p f_{ud} + (1 - p) f_{dd}] \quad (13.8)
```
Where:
- \\(f_d\\): option value at the lower intermediate node \\(S_0 d\\) (currency, e.g., \\(\$\\)) [Hull §13.3, p. 282].
- \\(f_{ud}, f_{dd}\\): option payoffs at final nodes \\(S_0 u d\\) and \\(S_0 d^2\\), respectively (currency, e.g., \\(\$\\)) [Hull §13.3, p. 282].
- \\(r, \Delta t, p\\): risk-free rate (per annum), step length (years), and risk-neutral up probability (dimensionless) [Hull §13.3, p. 282].

```latex
f = e^{-r \Delta t}[p f_u + (1 - p) f_d] \quad (13.9)
```
Where:
- \\(f\\): initial option price at time zero (currency, e.g., \\(\$\\)) [Hull §13.3, p. 282].
- \\(f_u, f_d\\): option values at the upper and lower intermediate nodes (currency, e.g., \\(\$\\)) [Hull §13.3, p. 282].
- \\(r, \Delta t, p\\): risk-free rate (per annum), step length (years), and risk-neutral up probability (dimensionless) [Hull §13.3, p. 282].

Substituting Equations (13.7) and (13.8) into Equation (13.9) gives Equation (13.10) [Hull §13.3, p. 282]:

```latex
f = e^{-2r \Delta t}[p^2 f_{uu} + 2p(1 - p) f_{ud} + (1 - p)^2 f_{dd}] \quad (13.10)
```
Where:
- \\(f\\): initial European option price at time zero (currency, e.g., \\(\$\\)) [Hull §13.3, pp. 282–283].
- \\(p^2, 2p(1 - p), (1 - p)^2\\): risk-neutral probabilities of reaching the upper (\\(S_0 u^2\\)), middle (\\(S_0 u d\\)), and lower (\\(S_0 d^2\\)) final nodes, respectively (dimensionless) [Hull §13.3, p. 283].
- \\(f_{uu}, f_{ud}, f_{dd}\\): option payoffs at the upper, middle, and lower final nodes (currency, e.g., \\(\$\\)) [Hull §13.3, p. 282].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.3, p. 282].
- \\(\Delta t\\): length of each time step (years), so \\(2 \Delta t\\) is total option life (years) [Hull §13.3, p. 282].

#### Worked Numerical Example (Figures 13.3, 13.4, and 13.5)
**Inputs:** \\(S_0 = \$20\\), \\(K = \$21\\), two time steps of 3 months each (\\(\Delta t = 0.25\\) years or \\(3/12\\)), \\(u = 1.1\\), \\(d = 0.9\\), \\(r = 0.12\\) (12% per annum) [Hull §13.3, pp. 280–281].
1. **Final node payoffs:**
   - Node D (stock \\(= 24.2\\)): \\(24.2 - 21 = 3.2\\) [Hull §13.3, p. 280].
   - Node E (stock \\(= 19.8\\)): out of the money, value \\(= 0\\) (\\(0.0\\)) [Hull §13.3, pp. 280–281].
   - Node F (stock \\(= 16.2\\)): out of the money, value \\(= 0\\) (\\(0.0\\)) [Hull §13.3, pp. 280–281].
2. **Risk-neutral probability:** Since \\(u, d, r,\\) and \\(\Delta t\\) are the same at every node, \\(p = 0.6523\\) and \\(1 - p = 0.3477\\) at every node [Hull §13.3, pp. 281–282].
3. **Intermediate nodes (3 months):**
   - Node C (stock \\(= 18\\)): leads only to E and F (both \\(0\\)), so option value \\(= 0\\) (\\(0.0\\)) [Hull §13.3, pp. 280–281].
   - Node B (stock \\(= 22\\)):
     \\[e^{-0.12 \times 3/12}(0.6523 \times 3.2 + 0.3477 \times 0) = 2.0257\\]
     [Hull §13.3, p. 281].
4. **Initial node A (time 0):**
   \\[e^{-0.12 \times 3/12}(0.6523 \times 2.0257 + 0.3477 \times 0) = 1.2823\\]
   The value of the option is **\\(\$1.2823\\)** [Hull §13.3, p. 282].

### 5. Terms, acronyms, symbols and units defined
- **Two-step binomial tree** — a binomial tree dividing the option's life into two sequential time steps of length \\(\Delta t\\), producing three final stock prices (\\(S_0 u^2\\), \\(S_0 ud\\), \\(S_0 d^2\\)) — no unit [Hull §13.3, pp. 280, 282–283].
- **\\(\Delta t\\)** — length of a single time step in the binomial tree — years [Hull §13.3, p. 282].
- **\\(f_{uu}, f_{ud}, f_{dd}\\)** — option payoffs at the end of two steps after two up moves (\\(S_0 u^2\\)), one up and one down move (\\(S_0 u d\\)), and two down moves (\\(S_0 d^2\\)) — currency (e.g., \\(\$\\)) [Hull §13.3, pp. 282–283].
- **\\(p^2, 2p(1 - p), (1 - p)^2\\)** — risk-neutral probabilities of reaching the upper, middle, and lower final nodes in a two-step tree — dimensionless [Hull §13.3, p. 283].

### 6. Common misconception and correction
- **Misconception:** Because there are four paths in a two-step tree (up-up, up-down, down-up, down-down), the middle final node \\(S_0 u d\\) has the same risk-neutral probability as the top and bottom nodes, or requires separate tracking for up-down vs. down-up [Hull §13.3, pp. 282–283].
- **Correction:** Both the up-down and down-up paths land on the exact same stock price \\(S_0 u d\\), each with probability \\(p(1 - p)\\), so the middle node's probability is \\(2p(1 - p)\\) [Hull §13.3, pp. 282–283]. In Equation (13.10), the coefficient \\(2\\) accounts for both paths [Hull §13.3, p. 282].

### 7. Connections
- **Backward:** Repeatedly applies the one-step risk-neutral valuation formula (Equations 13.2 and 13.3) from Sections 13.1 and 13.2 [Hull §13.1, p. 277; §13.2, p. 278; §13.3, pp. 280–282].
- **Forward:** Extends directly to valuing **puts** (Section 13.4), **American options** (Section 13.5), **delta** over multiple steps (Section 13.6), and general \\(n\\)-step trees (Sections 13.9 and Chapter 13 Appendix) [Hull §13.4, p. 283; §13.5, p. 284; §13.6, p. 285; §13.9, p. 288; Appendix, p. 298].

### 8. Retrieval check
1. **Question:** Why is the risk-neutral probability \\(p\\) the same at every node in Figure 13.4?
   **Answer:** Because \\(u\\) and \\(d\\) (the proportional up and down movements) are the same at every node and the time steps \\(\Delta t\\) have the same length [Hull §13.3, p. 282].
2. **Question:** In Equation (13.10), what does \\(2p(1 - p)\\) represent?
   **Answer:** It is the risk-neutral probability that the middle final node (\\(S_0 u d\\)) will be reached at the end of the two steps [Hull §13.3, p. 283].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Section 13.3, printed pages 280–283 [Hull §13.3, pp. 280–283].
- **Printed numbers copied:** \\(\$20\\), \\(10\%\\), 3 months (\\(3/12\\), \\(T = 0.25\\)), \\(12\%\\) (\\(r = 0.12\\)), 6-month option, \\(\$21\\), \\(22\\), \\(18\\), \\(24.2\\), \\(19.8\\), \\(16.2\\), \\(24.2 - 21 = 3.2\\), \\(0\\) (\\(0.0\\)), \\(u = 1.1\\), \\(d = 0.9\\), \\(p = 0.6523\\), \\(1 - p = 0.3477\\), \\(2.0257\\), \\(1.2823\\) (\\(\$1.2823\\)) [Hull §13.3, pp. 280–283].

---

## 13.4 A put example

### 1. Likely beginner question or confusion
Does the binomial tree method—and the risk-neutral probability \\(p\\)—change when we switch from a call option to a put option [Hull §13.4, pp. 283–284]?

### 2. Plain-language explanation
No—the stock price tree and the risk-neutral probability \\(p\\) depend only on the stock's up/down moves (\\(u\\) and \\(d\\)), the risk-free rate (\\(r\\)), and the step length (\\(\Delta t\\)), *not* on whether the option is a call or a put [Hull §13.3, p. 282; §13.4, pp. 283–284]. The only thing that changes is the **payoff at the final nodes**: for a put option with strike price \\(K\\), the payoff at maturity is \\(\max(K - S_T, 0)\\) instead of \\(\max(S_T - K, 0)\\) [Hull §10.1, p. 215; §13.4, p. 283]. Once those terminal payoffs are written down, we use the exact same backward-induction formula (Equation 13.5) or two-step formula (Equation 13.10) to find the put's price today [Hull §13.4, pp. 283–284].

### 3. Concrete intuitive example
Consider a 2-year European put option with a strike price of \\(\$52\\) on a stock currently priced at \\(\$50\\) [Hull §13.4, p. 283]. Suppose there are two 1-year time steps, the stock either rises by \\(20\%\\) or falls by \\(20\%\\) in each step, and the risk-free interest rate is \\(5\%\\) per annum [Hull §13.4, p. 283].

- **After 1 year (Step 1):** The stock is either at \\(\$60\\) (\\(50 \times 1.2\\)) or \\(\$40\\) (\\(50 \times 0.8\\)) [Hull §13.4, p. 284].
- **After 2 years (Expiration):** The three possible final stock prices are \\(\$72\\), \\(\$48\\), and \\(\$32\\) [Hull §13.4, p. 283].
- **Put payoffs at expiration (strike \\(\$52\\)):**
  - At \\(\$72\\): expires worthless (\\(\$0\\)) [Hull §13.4, pp. 283–284].
  - At \\(\$48\\): pays \\(\$52 - \$48 = \$4\\) [Hull §13.4, pp. 283–284].
  - At \\(\$32\\): pays \\(\$52 - \$32 = \$20\\) [Hull §13.4, pp. 283–284].
- **Working backward:** Using the risk-neutral probability \\(p = 0.6282\\), the put is worth \\(\$1.4147\\) at the \\(\$60\\) node and \\(\$9.4636\\) at the \\(\$40\\) node, which rolls back to a price today of **\\(\$4.1923\\)** [Hull §13.4, pp. 283–284].

### 4. Step-by-step mechanics, formulas and calculations

#### Formulas Used
This section applies Equation (13.6) for \\(p\\), and either Equation (13.10) directly or Equation (13.5) step by step (both equations are stated in Section 13.3) [Hull §13.3, p. 282; §13.4, pp. 283–284].

#### Worked Numerical Example (Book Example, Figure 13.7)
**Inputs:** \\(S_0 = \$50\\), \\(K = \$52\\), two time steps of 1 year (\\(\Delta t = 1\\)), \\(u = 1.2\\) (up \\(20\%\\)), \\(d = 0.8\\) (down \\(20\%\\)), \\(r = 0.05\\) (\\(5\%\\) per annum) [Hull §13.4, p. 283].

1. **Calculate \\(p\\) using Equation (13.6):**
   \\[p = \frac{e^{0.05 \times 1} - 0.8}{1.2 - 0.8} = 0.6282\\]
   So \\(1 - p = 1 - 0.6282 = 0.3718\\) [Hull §13.4, p. 283].

2. **Identify final stock prices and put payoffs:**
   - Upper final node (\\(S_0 u^2 = \$72\\)): \\(f_{uu} = 0\\) [Hull §13.4, pp. 283–284].
   - Middle final node (\\(S_0 u d = \$48\\)): \\(f_{ud} = 4\\) [Hull §13.4, pp. 283–284].
   - Lower final node (\\(S_0 d^2 = \$32\\)): \\(f_{dd} = 20\\) [Hull §13.4, pp. 283–284].

3. **Method 1 — Direct calculation using Equation (13.10):**
   \\[f = e^{-2 \times 0.05 \times 1}(0.6282^2 \times 0 + 2 \times 0.6282 \times 0.3718 \times 4 + 0.3718^2 \times 20) = 4.1923\\]
   The value of the put is **\\(\$4.1923\\)** [Hull §13.4, p. 283].

4. **Method 2 — Step-by-step rollback using Equation (13.5) (Figure 13.7):**
   - Intermediate upper node (stock price \\(= 60\\)): option value \\(= 1.4147\\) [Hull §13.4, pp. 283–284].
   - Intermediate lower node (stock price \\(= 40\\)): option value \\(= 9.4636\\) [Hull §13.4, pp. 283–284].
   - Initial node (stock price \\(= 50\\)): option value \\(= 4.1923\\) [Hull §13.4, pp. 283–284].

### 5. Terms, acronyms, symbols and units defined
- **European put option** — an option giving the holder the right to sell the underlying asset for strike price \\(K\\) on the expiration date only, paying \\(\max(K - S_T, 0)\\) — no unit [Hull §10.1, pp. 213, 215; §13.4, p. 283].
- **\\(f_{uu}, f_{ud}, f_{dd}\\)** — terminal put payoffs at the upper, middle, and lower final nodes — currency (e.g., \\(\$\\)) [Hull §13.4, p. 283].

### 6. Common misconception and correction
- **Misconception:** For a put option, you should reverse \\(p\\) and \\(1 - p\\) (or use a different formula for \\(p\\)) because puts gain value when the stock falls rather than rises [Hull §13.4, pp. 283–284].
- **Correction:** \\(p\\) is always the risk-neutral probability of an **up** stock movement and \\(1 - p\\) is always the risk-neutral probability of a **down** stock movement, regardless of whether you are pricing a call or a put [Hull §13.3, p. 282; §13.4, p. 283]. Putting the put payoffs (\\(0, 4, 20\\)) at the terminal nodes automatically causes the lower branches to carry the positive payoffs [Hull §13.4, pp. 283–284].

### 7. Connections
- **Backward:** Uses Equations (13.5), (13.6), and (13.10) from Section 13.3 and European put payoffs from Section 10.1 [Hull §10.1, p. 215; §13.3, p. 282; §13.4, p. 283].
- **Forward:** This exact tree (Figure 13.7) is immediately modified in **Section 13.5** to show how **American** early exercise raises the put's value (from \\(\$4.1923\\) to \\(\$5.0894\\)), and is reused in **Section 13.6** to compute put deltas [Hull §13.5, pp. 284–285; §13.6, p. 286].

### 8. Retrieval check
1. **Question:** In the Section 13.4 European put example (\\(S_0 = \$50\\), \\(K = \$52\\), \\(u = 1.2\\), \\(d = 0.8\\), \\(r = 5\%\\)), what are the three possible final stock prices and their put payoffs?
   **Answer:** Stock prices of \\(\$72\\), \\(\$48\\), and \\(\$32\\), with put payoffs of \\(f_{uu} = 0\\), \\(f_{ud} = 4\\), and \\(f_{dd} = 20\\) [Hull §13.4, p. 283].
2. **Question:** Why is it valid to use Equation (13.10) directly for the European put in Section 13.4, without needing to check intermediate nodes?
   **Answer:** Because the put is **European**, so it cannot be exercised early at intermediate nodes—its value depends only on the terminal payoffs and their risk-neutral probabilities [Hull §13.4, pp. 283–284; §13.5, p. 284].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Section 13.4, printed pages 283–284 [Hull §13.4, pp. 283–284].
- **Printed numbers copied:** 2-year, \\(\$52\\), \\(\$50\\), 1 year (\\(\Delta t = 1\\)), \\(20\%\\) (\\(u = 1.2\\), \\(d = 0.8\\)), \\(5\%\\) (\\(r = 0.05\\)), \\(p = 0.6282\\), \\(0.3718\\), \\(\$72\\), \\(\$48\\), \\(\$32\\), \\(f_{uu} = 0\\), \\(f_{ud} = 4\\), \\(f_{dd} = 20\\), \\(4.1923\\) (\\(\$4.1923\\)), \\(60\\), \\(1.4147\\), \\(40\\), \\(9.4636\\) [Hull §13.4, pp. 283–284].

## 13.5 American options

### 1. Likely beginner question or confusion
Since an **American option** can be exercised at *any* time before expiration rather than only at the end, can we still use the single two-step formula from Section 13.3—and if not, how do we decide at each intermediate step whether to exercise now or wait [Hull §13.5, pp. 284–285]?

### 2. Plain-language explanation
We cannot jump straight from the final payoffs to today's price in one step for an American option, because the holder has the right to **exercise early** along the way [Hull §13.5, p. 284]. Instead, we must work **backward** through the binomial tree one step at a time, from the final nodes to the beginning [Hull §13.5, p. 284].

At the final nodes (expiration), an American option has the exact same payoff as a European option [Hull §13.5, p. 284]. At every **earlier node**, the option holder faces a choice: hold the option for one more step, or exercise it immediately [Hull §13.5, p. 284]. Therefore, the value of the option at any earlier node is simply the **greater** of two numbers:
1. The **continuation value** given by Equation (13.5)—what the option is worth if you keep it alive for another step [Hull §13.5, p. 284].
2. The **early exercise payoff** (intrinsic value)—what you get if you exercise the option immediately at that node [Hull §13.5, p. 284].

### 3. Concrete intuitive example
Take the exact same 2-year put option from Section 13.4 (stock currently at \\(\$50\\), strike price \\(\$52\\), up \\(20\%\\) or down \\(20\%\\) each 1-year step, risk-free rate \\(5\%\\) per annum, and \\(p = 0.6282\\)), except now make it an **American put option** (Figure 13.8) [Hull §13.4, p. 283; §13.5, pp. 284–285].

- **After 2 years (Final nodes):** The payoffs are unchanged: \\(\$0\\) at \\(\$72\\), \\(\$4\\) at \\(\$48\\), and \\(\$20\\) at \\(\$32\\) [Hull §13.5, pp. 284–285].
- **At 1 year, upper node B (stock \\(= \$60\\)):** Holding the put is worth \\(\$1.4147\\). Exercising early to sell a \\(\$60\\) stock for \\(\$52\\) gives a negative payoff of \\(-8\\) (\\(\$52 - \$60\\)), which you would never do. So you hold, and the node value stays \\(\$1.4147\\) [Hull §13.5, p. 284].
- **At 1 year, lower node C (stock \\(= \$40\\)):** Holding the put is worth \\(\$9.4636\\), but exercising immediately to sell a \\(\$40\\) stock for \\(\$52\\) pays \\(\$12\\) right now. Since \\(\$12 > \$9.4636\\), early exercise is optimal, and the option's value at node C jumps from \\(\$9.4636\\) to \\(\$12.0\\) [Hull §13.5, pp. 284–285].
- **Today, initial node A (stock \\(= \$50\\)):** Rolling back the updated values (\\(\$1.4147\\) at B and \\(\$12.0\\) at C) gives a continuation value of \\(\$5.0894\\). Immediate exercise today only pays \\(\$52 - \$50 = \$2\\), so we do not exercise today. The American put is worth **\\(\$5.0894\\)** (compared to \\(\$4.1923\\) for the European put) [Hull §13.4, p. 283; §13.5, pp. 284–285].

### 4. Step-by-step mechanics, formulas and calculations

#### Backward Induction Rule for American Options
There is no new numbered equation introduced in Section 13.5; instead, at every earlier node, the option value is the greater of the value given by **Equation (13.5)** and the payoff from early exercise [Hull §13.5, p. 284]:

```latex
f = \max\!\left(e^{-r \Delta t}[p f_u + (1 - p) f_d],\; \text{payoff from early exercise}\right)
```
Where:
- \\(f\\): American option value at the current node (currency, e.g., \\(\$\\)) [Hull §13.5, p. 284].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.3, p. 282; §13.5, p. 284].
- \\(\Delta t\\): length of one time step (years) [Hull §13.3, p. 282; §13.5, p. 284].
- \\(p\\): risk-neutral probability of an up movement from Equation (13.6) (dimensionless) [Hull §13.3, p. 282; §13.5, p. 284].
- \\(f_u, f_d\\): American option values at the up and down nodes one step ahead (currency, e.g., \\(\$\\)) [Hull §13.3, p. 282; §13.5, p. 284].
- \\(\text{payoff from early exercise}\\): \\(S - K\\) for a call or \\(K - S\\) for a put, where \\(S\\) is the stock price at the node and \\(K\\) is the strike price (currency, e.g., \\(\$\\)) [Hull §13.5, pp. 284–285].

#### Worked Numerical Example (Book Example, Figure 13.8)
**Inputs:** \\(S_0 = \$50\\), \\(K = \$52\\), two 1-year steps (\\(\Delta t = 1\\)), \\(u = 1.2\\), \\(d = 0.8\\), \\(r = 0.05\\) (\\(5\%\\) per annum), \\(p = 0.6282\\), \\(1 - p = 0.3718\\) [Hull §13.4, p. 283; §13.5, pp. 284–285].

1. **Final nodes (unchanged from Figure 13.7):**
   - Stock \\(= 72\\): option value \\(= 0\\) [Hull §13.5, pp. 284–285].
   - Stock \\(= 48\\): option value \\(= 4\\) [Hull §13.5, pp. 284–285].
   - Stock \\(= 32\\): option value \\(= 20\\) [Hull §13.5, pp. 284–285].

2. **Node B (stock \\(= 60\\)):**
   - Value from Equation (13.5) \\(= 1.4147\\) [Hull §13.5, p. 284].
   - Payoff from early exercise \\(= -8\\) (negative) [Hull §13.5, p. 284].
   - Early exercise is not optimal; value at node B \\(= 1.4147\\) [Hull §13.5, p. 284].

3. **Node C (stock \\(= 40\\)):**
   - Value from Equation (13.5) \\(= 9.4636\\) [Hull §13.5, p. 284].
   - Payoff from early exercise \\(= 12\\) [Hull §13.5, p. 284].
   - Since \\(12 > 9.4636\\), early exercise is optimal; value at node C \\(= 12\\) (shown as \\(12.0\\) in Figure 13.8) [Hull §13.5, pp. 284–285].

4. **Initial node A (stock \\(= 50\\)):**
   - Value from Equation (13.5):
     \\[e^{-0.05 \times 1}(0.6282 \times 1.4147 + 0.3718 \times 12.0) = 5.0894\\]
     [Hull §13.5, p. 285].
   - Payoff from early exercise \\(= 2\\) [Hull §13.5, p. 285].
   - Since \\(5.0894 > 2\\), early exercise is not optimal at node A. The value of the option is **\\(\$5.0894\\)** [Hull §13.5, p. 285].

### 5. Terms, acronyms, symbols and units defined
- **American option** — an option that can be exercised at any time up to and including the expiration date — no unit [Hull §10.1, p. 213; §13.5, p. 284].
- **Early exercise** — exercising an American option at an intermediate node before the expiration date — no unit [Hull §10.1, p. 215; §13.5, p. 284].

### 6. Common misconception and correction
- **Misconception:** Whenever an American option is in the money at an intermediate node (such as node A, where \\(S_0 = \$50 < K = \$52\\), giving an immediate exercise payoff of \\(\$2\\)), you should exercise it immediately to lock in the gain [Hull §13.5, pp. 284–285].
- **Correction:** You should exercise early only when the immediate exercise payoff exceeds the continuation value from holding the option [Hull §13.5, p. 284]. At node A, exercising immediately yields \\(\$2\\), whereas holding the option is worth \\(\$5.0894\\), so exercising early would throw away \\(\$3.0894\\) of value [Hull §13.5, p. 285].

### 7. Connections
- **Backward:** Uses the two-step European put tree (Figure 13.7) from Section 13.4, Equation (13.5) from Section 13.3, and the early-exercise properties of American options from Chapter 11 [Hull §11.5–11.6, pp. 244–248; §13.3, p. 282; §13.4, p. 283; §13.5, p. 284].
- **Forward:** This exact tree is recalculated with volatility-matched \\(u\\) and \\(d\\) in **Section 13.8** (Figure 13.10) and **Section 13.10** (DerivaGem), and the backward-induction test is generalized to \\(N\\) steps in **Chapter 21**, employee stock options in **Chapter 16**, and American lookback/shout/Bermudan options in **Chapters 26 and 27** [Hull §13.8, p. 288; §13.10, p. 289; §16.4, p. 360; §21.1, p. 452; §26.12, p. 613; §27.5, p. 638].

### 8. Retrieval check
1. **Question:** How does the valuation of an American option on a binomial tree differ from that of a European option?
   **Answer:** At the final nodes, both have the same payoffs; at every earlier node, the American option's value is the greater of the Equation (13.5) continuation value and the payoff from immediate early exercise [Hull §13.5, p. 284].
2. **Question:** In Figure 13.8, why is early exercise optimal at node C (\\(S = \$40\\)) but not at node A (\\(S = \$50\\))?
   **Answer:** At node C, the early exercise payoff of \\(\$12\\) exceeds the continuation value of \\(\$9.4636\\); at node A, the early exercise payoff of \\(\$2\\) is less than the continuation value of \\(\$5.0894\\) [Hull §13.5, pp. 284–285].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Section 13.5, printed pages 284–285 [Hull §13.5, pp. 284–285].
- **Printed numbers copied:** \\(1.4147\\), \\(-8\\), \\(9.4636\\), \\(12\\) (\\(12.0\\)), \\(0.05\\), \\(1\\), \\(0.6282\\), \\(0.3718\\), \\(5.0894\\) (\\(\$5.0894\\)), \\(2\\), \\(72\\), \\(0\\), \\(60\\), \\(50\\), \\(48\\), \\(4\\), \\(40\\), \\(32\\), \\(20\\) [Hull §13.5, pp. 284–285].

---

## 13.6 Delta

### 1. Likely beginner question or confusion
When we build a riskless hedge with shares and options, does the required number of shares stay fixed until the option expires, or does it change as the stock price moves [Hull §13.6, pp. 285–286]?

### 2. Plain-language explanation
**Delta** (\\(\Delta\\)) is the ratio of the change in the option's price to the change in the underlying stock's price across a step [Hull §13.6, p. 285]. It tells us the exact number of shares of the stock we should hold for each option we sell (short) to create a riskless portfolio—a practice called **delta hedging** [Hull §13.6, p. 285].
- For a **call option**, delta is **positive** (when the stock rises, the call rises), so we hedge a short call by *buying* shares [Hull §13.6, p. 285].
- For a **put option**, delta is **negative** (when the stock rises, the put falls), so hedging a short put requires *shorting* shares (or holding a long stock position to hedge a long put) [Hull §13.6, p. 285].

Looking at a two-step binomial tree reveals a crucial fact: **delta changes over time** depending on which path the stock takes [Hull §13.6, p. 286]. Because delta does not stay constant, a hedger cannot just set up a portfolio once and walk away—to keep the hedge riskless, the stock holding must be **adjusted periodically** as time passes and the stock price moves [Hull §13.6, p. 286].

### 3. Concrete intuitive example
Consider the two-step European call option from Figure 13.4 (\\(S_0 = \$20\\), \\(K = \$21\\)) [Hull §13.3, p. 281; §13.6, p. 286]:
- **Over the first 3-month step:** The stock can move from \\(\$18\\) to \\(\$22\\) (a \\(\$4\\) spread), while the option moves from \\(\$0\\) to \\(\$2.0257\\). That gives \\(\Delta = 0.5064\\), so a trader who shorts 1,000 calls holds about 506.4 shares initially [Hull §13.6, p. 286].
- **Over the second 3-month step:**
  - If the stock *rose* to \\(\$22\\) in step 1, it can now finish at \\(\$24.2\\) or \\(\$19.8\\), while the option finishes at \\(\$3.2\\) or \\(\$0\\). Delta jumps to **0.7273**, meaning the trader must buy *more* shares to stay hedged [Hull §13.6, p. 286].
  - If the stock *fell* to \\(\$18\\) in step 1, both final branches pay \\(\$0\\), so delta drops to **0**, meaning the trader sells all shares because the option is guaranteed to expire worthless [Hull §13.6, p. 286].

### 4. Step-by-step mechanics, formulas and calculations

#### Delta Formula on a Binomial Tree Step
Section 13.6 applies Equation (13.1) from Section 13.1 to any single step of a binomial tree [Hull §13.1, p. 277; §13.6, pp. 285–286]:

```latex
\Delta = \frac{f_u - f_d}{S_u - S_d}
```
Where:
- \\(\Delta\\): delta of the option over the step (dimensionless, shares per option) [Hull §13.6, p. 285].
- \\(f_u, f_d\\): option prices at the up and down nodes at the end of the step (currency, e.g., \\(\$\\)) [Hull §13.1, p. 276; §13.6, pp. 285–286].
- \\(S_u, S_d\\): stock prices at the up and down nodes at the end of the step (currency, e.g., \\(\$\\)) [Hull §13.1, p. 276; §13.6, pp. 285–286].

#### Worked Numerical Examples (Book Examples)

1. **One-step call option (Figure 13.1):**
   - **Inputs:** Stock moves to \\(\$22\\) (option \\(= \$1\\)) or \\(\$18\\) (option \\(= \$0\\)) [Hull §13.6, p. 285].
   - **Calculation:**
     \\[\frac{1 - 0}{22 - 18} = 0.25\\]
     [Hull §13.6, p. 285].

2. **Two-step call option (Figure 13.4):**
   - **First time step** (stock \\(\$22\\) vs. \\(\$18\\), option \\(2.0257\\) vs. \\(0\\)):
     \\[\frac{2.0257 - 0}{22 - 18} = 0.5064\\]
     [Hull §13.6, p. 286].
   - **Second time step after an upward first move** (stock \\(24.2\\) vs. \\(19.8\\), option \\(3.2\\) vs. \\(0\\)):
     \\[\frac{3.2 - 0}{24.2 - 19.8} = 0.7273\\]
     [Hull §13.6, p. 286].
   - **Second time step after a downward first move** (stock \\(19.8\\) vs. \\(16.2\\), option \\(0\\) vs. \\(0\\)):
     \\[\frac{0 - 0}{19.8 - 16.2} = 0\\]
     [Hull §13.6, p. 286].

3. **Two-step European put option (Figure 13.7):**
   - **First time step** (stock \\(60\\) vs. \\(40\\), option \\(1.4147\\) vs. \\(9.4636\\)):
     \\[\frac{1.4147 - 9.4636}{60 - 40} = -0.4024\\]
     [Hull §13.6, p. 286].
   - **Second time step after an upward first move** (stock \\(72\\) vs. \\(48\\), option \\(0\\) vs. \\(4\\)):
     \\[\frac{0 - 4}{72 - 48} = -0.1667\\]
     [Hull §13.6, p. 286].
   - **Second time step after a downward first move** (stock \\(48\\) vs. \\(32\\), option \\(4\\) vs. \\(20\\)):
     \\[\frac{4 - 20}{48 - 32} = -1.0000\\]
     [Hull §13.6, p. 286].

### 5. Terms, acronyms, symbols and units defined
- **Delta (\\(\Delta\\))** — the ratio of the change in the price of a stock option to the change in the price of the underlying stock; equals the number of shares to hold per option shorted to form a riskless portfolio — dimensionless (shares per option) [Hull §13.6, p. 285].
- **Greek letter (or "Greek")** — a sensitivity parameter (such as delta) used in the pricing and hedging of options — no unit [Hull §13.6, p. 285].
- **Delta hedging** — constructing a riskless portfolio by combining an option position with an offsetting position of \\(\Delta\\) units of the underlying stock — no unit [Hull §13.6, p. 285].

### 6. Common misconception and correction
- **Misconception:** Because a one-step binomial hedge eliminates all risk with a single trade of \\(\Delta\\) shares, a multi-step option can also be hedged once at time zero and left untouched until expiration [Hull §13.6, p. 286].
- **Correction:** In multi-step trees (and in reality), delta changes over time as the stock price moves (from \\(0.5064\\) to \\(0.7273\\) or \\(0\\) for the call, and from \\(-0.4024\\) to \\(-0.1667\\) or \\(-1.0000\\) for the put) [Hull §13.6, p. 286]. Maintaining a riskless hedge requires **periodically adjusting** (rebalancing) the stock holding [Hull §13.6, p. 286].

### 7. Connections
- **Backward:** Builds directly on \\(\Delta\\) in Equation (13.1) from Section 13.1 and the two-step trees in Figures 13.4 and 13.7 from Sections 13.3 and 13.4 [Hull §13.1, p. 277; §13.3, p. 281; §13.4, p. 284; §13.6, pp. 285–286].
- **Forward:** Expanded extensively in **Chapter 19 (The Greek Letters)**—which covers continuous-time delta, dynamic rebalancing, gamma, theta, vega, and rho—and in **Section 21.1** (Equation 21.8, estimating delta from multi-step trees) [Hull §13.6, p. 286; §19.4, pp. 402–409; §21.1, p. 456].

### 8. Retrieval check
1. **Question:** Why is the delta of a call option positive while the delta of a put option is negative?
   **Answer:** Because when the underlying stock price increases, a call option's price increases (positive ratio) whereas a put option's price decreases (negative ratio) [Hull §13.6, pp. 285–286].
2. **Question:** In Figure 13.7, what happens to the put option's delta if the stock falls from \\(\$50\\) to \\(\$40\\) in the first step, and what does that require a delta hedger to do?
   **Answer:** Delta changes from \\(-0.4024\\) to \\(-1.0000\\), meaning the hedger must periodically adjust (increase the magnitude of) the stock hedge to maintain a riskless position [Hull §13.6, p. 286].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Section 13.6, printed pages 285–286 [Hull §13.6, pp. 285–286].
- **Printed numbers copied:** \\(1\\), \\(0\\), \\(22\\), \\(18\\), \\(0.25\\), \\(2.0257\\), \\(0.5064\\), \\(3.2\\), \\(24.2\\), \\(19.8\\), \\(0.7273\\), \\(16.2\\), \\(1.4147\\), \\(9.4636\\), \\(60\\), \\(40\\), \\(-0.4024\\), \\(4\\), \\(72\\), \\(48\\), \\(-0.1667\\), \\(20\\), \\(32\\), \\(-1.0000\\) [Hull §13.6, pp. 285–286].

## 13.7 Matching volatility with u and d

### 1. Likely beginner question or confusion
In the earlier examples, we were simply told that the stock goes up by 10% or 20% in each step—but in real life, how do we choose the up multiplier \\(u\\) and down multiplier \\(d\\) so that our binomial tree actually reflects how volatile a real stock is [Hull §13.7, pp. 286–287]?

### 2. Plain-language explanation
To build a realistic binomial tree with time step \\(\Delta t\\), we need three parameters: the up multiplier \\(u\\), the down multiplier \\(d\\), and the risk-neutral up-move probability \\(p\\) [Hull §13.7, p. 286]. Once \\(u\\) and \\(d\\) are chosen, \\(p\\) is automatically locked in by the requirement that the stock's expected return in a risk-neutral world equals the risk-free rate \\(r\\) [Hull §13.7, p. 286].

We choose \\(u\\) and \\(d\\) to match the stock's **volatility** (\\(\sigma\\)) [Hull §13.7, p. 286]. Volatility is defined so that over a short time step \\(\Delta t\\), the standard deviation of the stock's return is \\(\sigma\sqrt{\Delta t}\\), which means the **variance** of the return is \\(\sigma^2 \Delta t\\) [Hull §13.7, p. 286]. By setting the variance of the two-outcome binomial return (either \\(u - 1\\) with probability \\(p\\), or \\(d - 1\\) with probability \\(1 - p\\)) equal to \\(\sigma^2 \Delta t\\) and ignoring tiny terms of order \\(\Delta t^2\\) and higher, we get the standard Cox–Ross–Rubinstein (1979) formulas: \\(u = e^{\sigma\sqrt{\Delta t}}\\) and \\(d = e^{-\sigma\sqrt{\Delta t}}\\) [Hull §13.7, pp. 286–287].

Crucially, if we repeat this exact same variance-matching calculation in the **real world** (using the real-world expected return \\(\mu\\) and real-world up probability \\(p^*\\)), we get the **exact same formulas** for \\(u\\) and \\(d\\) [Hull §13.7, p. 287]. This reflects **Girsanov's theorem**: moving between the real world and the risk-neutral world changes the stock's expected return, but leaves its volatility unchanged [Hull §13.7, p. 287].

### 3. Concrete intuitive example
**HYPOTHETICAL:** Suppose a stock has an annual volatility of \\(\sigma = 20\%\\) (\\(0.20\\)), and we divide 1 year into four 3-month steps (\\(\Delta t = 0.25\\) years).
- Using the volatility-matching formulas, \\(\sigma\sqrt{\Delta t} = 0.20 \times \sqrt{0.25} = 0.10\\).
- So \\(u = e^{0.10} \approx 1.1052\\) (about a \\(10.52\%\\) up move per quarter) and \\(d = e^{-0.10} \approx 0.9048\\) (about a \\(9.52\%\\) down move per quarter).
- Notice that if we shrink the time step \\(\Delta t\\) (e.g., to 1 month or 1 day), \\(\sqrt{\Delta t}\\) shrinks too, automatically making each individual step smaller so the overall annual volatility stays at \\(20\%\\).

*(For the book's own numerical application of these formulas, see Section 13.8 [Hull §13.8, p. 288].)*

### 4. Step-by-step mechanics, formulas and calculations

#### Step 1: Risk-Neutral Probability Condition
Over a time step \\(\Delta t\\), \\(p\\) must be chosen so that the expected return equals the risk-free rate \\(r\\), giving Equation (13.11) [Hull §13.7, p. 286]:

```latex
p = \frac{e^{r \Delta t} - d}{u - d} \quad (13.11)
```
Where:
- \\(p\\): risk-neutral probability of an up movement (dimensionless) [Hull §13.7, pp. 286–287].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.7, p. 286].
- \\(\Delta t\\): length of one time step (years) [Hull §13.7, p. 286].
- \\(u, d\\): proportional up and down stock price multipliers per step (dimensionless) [Hull §13.7, p. 286].

#### Step 2: Matching Variance in the Risk-Neutral World
Using the variance definition \\(\text{Var}(X) = E(X^2) - [E(X)]^2\\) for a return equal to \\(u - 1\\) with probability \\(p\\) and \\(d - 1\\) with probability \\(1 - p\\), volatility is matched when the variance equals \\(\sigma^2 \Delta t\\), giving Equation (13.12) [Hull §13.7, p. 286]:

```latex
p(u - 1)^2 + (1 - p)(d - 1)^2 - [p(u - 1) + (1 - p)(d - 1)]^2 = \sigma^2 \Delta t \quad (13.12)
```
Where:
- \\(p\\): risk-neutral probability of an up movement (dimensionless) [Hull §13.7, p. 286].
- \\(u, d\\): up and down stock price multipliers (dimensionless) [Hull §13.7, p. 286].
- \\(\sigma\\): volatility of the stock (or other asset) (per annum, decimal) [Hull §13.7, p. 286].
- \\(\Delta t\\): length of one time step (years) [Hull §13.7, p. 286].

Substituting \\(p\\) from Equation (13.11) into Equation (13.12) simplifies to Equation (13.13) [Hull §13.7, p. 286]:

```latex
e^{r \Delta t}(u + d) - ud - e^{2r \Delta t} = \sigma^2 \Delta t \quad (13.13)
```
Where:
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.7, p. 286].
- \\(\Delta t\\): length of one time step (years) [Hull §13.7, p. 286].
- \\(u, d\\): up and down stock price multipliers (dimensionless) [Hull §13.7, p. 286].
- \\(\sigma\\): volatility of the stock (per annum, decimal) [Hull §13.7, p. 286].

When terms in \\(\Delta t^2\\) and higher powers of \\(\Delta t\\) are ignored, a solution to Equation (13.13) is the Cox, Ross, and Rubinstein (1979) choice [Hull §13.7, p. 286]:

```latex
u = e^{\sigma \sqrt{\Delta t}} \quad \text{and} \quad d = e^{-\sigma \sqrt{\Delta t}}
```
Where:
- \\(u, d\\): proportional up and down stock price multipliers per step (dimensionless) [Hull §13.7, p. 286].
- \\(\sigma\\): volatility of the stock (per annum, decimal) [Hull §13.7, p. 286].
- \\(\Delta t\\): length of one time step (years) [Hull §13.7, p. 286].

#### Step 3: Matching Variance in the Real World
Let \\(p^*\\) be the real-world probability of an up movement and \\(\mu\\) be the real-world expected return (Figure 13.9) [Hull §13.7, p. 287]. Requiring \\(p^* u + (1 - p^*) d = e^{\mu \Delta t}\\) gives Equation (13.14) [Hull §13.7, p. 287]:

```latex
p^* = \frac{e^{\mu \Delta t} - d}{u - d} \quad (13.14)
```
Where:
- \\(p^*\\): real-world probability of an up movement (dimensionless) [Hull §13.7, p. 287].
- \\(\mu\\): expected return on the stock in the real world (per annum, decimal) [Hull §13.7, p. 287].
- \\(\Delta t\\): length of one time step (years) [Hull §13.7, p. 287].
- \\(u, d\\): up and down stock price multipliers (dimensionless) [Hull §13.7, p. 287].

Combining Equation (13.14) with the real-world variance-matching equation (Equation 13.12 with \\(p\\) replaced by \\(p^*\\)) gives [Hull §13.7, p. 287]:

```latex
e^{\mu \Delta t}(u + d) - ud - e^{2\mu \Delta t} = \sigma^2 \Delta t
```
Where:
- \\(\mu\\): real-world expected return (per annum, decimal) [Hull §13.7, p. 287].
- \\(\Delta t\\): length of one time step (years) [Hull §13.7, p. 287].
- \\(u, d\\): up and down stock price multipliers (dimensionless) [Hull §13.7, p. 287].
- \\(\sigma\\): volatility of the stock in the real world (per annum, decimal) [Hull §13.7, p. 287].

Ignoring terms in \\(\Delta t^2\\) and higher powers of \\(\Delta t\\), this has the exact same solution: \\(u = e^{\sigma \sqrt{\Delta t}}\\) and \\(d = e^{-\sigma \sqrt{\Delta t}}\\) [Hull §13.7, p. 287].

### 5. Terms, acronyms, symbols and units defined
- **Volatility (\\(\sigma\\))** — measure of uncertainty about stock returns, defined so that the standard deviation of the return in a short time \\(\Delta t\\) is \\(\sigma\sqrt{\Delta t}\\) — per annum (decimal) [Hull §13.7, p. 286; §15.4, p. 326].
- **Variance of return** — \\(E(X^2) - [E(X)]^2\\), equal to \\(\sigma^2 \Delta t\\) over time step \\(\Delta t\\) — dimensionless (squared return) [Hull §13.7, p. 286].
- **\\(\mu\\)** — expected return on the stock in the real world — per annum (decimal) [Hull §13.7, p. 287].
- **\\(p^*\\)** — probability of an up movement in the real world (also called the probability under the \\(P\\)-measure, whereas \\(p\\) is under the \\(Q\\)-measure) — dimensionless [Hull §13.7, p. 287, fn. 3].
- **Girsanov's theorem** — the result that when moving from the risk-neutral world to the real world, the expected return from the stock price changes, while its volatility remains the same — no unit [Hull §13.7, p. 287].

### 6. Common misconception and correction
- **Misconception:** Because the risk-neutral world uses a different expected return (\\(r\\) instead of \\(\mu\\)), you need a different volatility or different \\(u\\) and \\(d\\) step sizes in the risk-neutral world than in the real world [Hull §13.7, p. 287].
- **Correction:** When terms in \\(\Delta t^2\\) and higher are ignored, both the risk-neutral world and the real world yield the exact same formulas \\(u = e^{\sigma \sqrt{\Delta t}}\\) and \\(d = e^{-\sigma \sqrt{\Delta t}}\\) [Hull §13.7, p. 287]. By Girsanov's theorem, changing between the real world and the risk-neutral world changes the expected return, not the volatility [Hull §13.7, p. 287].

### 7. Connections
- **Backward:** Builds on Equation (13.6) for \\(p\\) from Section 13.3 and the distinction between \\(p\\) and \\(p^*\\) from Section 13.2 [Hull §13.2, p. 279; §13.3, p. 282; §13.7, pp. 286–287].
- **Forward:** Directly defines the tree equations in **Section 13.8** (Equations 13.15–13.18), is used in the **Chapter 13 Appendix** to derive Black–Scholes–Merton, and is revisited in **Section 15.4** (volatility), **Section 21.1** (determination of \\(p, u, d\\)), and **Section 21.6** (Monte Carlo simulation) [Hull §13.8, p. 288; Appendix, p. 298; §15.4, p. 326; §21.1, p. 451; §21.6, p. 471, fn. 12].

### 8. Retrieval check
1. **Question:** What are the Cox, Ross, and Rubinstein (1979) formulas for \\(u\\) and \\(d\\) that match a stock's volatility \\(\sigma\\) over a time step \\(\Delta t\\)?
   **Answer:** \\(u = e^{\sigma \sqrt{\Delta t}}\\) and \\(d = e^{-\sigma \sqrt{\Delta t}}\\) [Hull §13.7, p. 286].
2. **Question:** According to Girsanov's theorem as discussed in Section 13.7, what changes and what stays the same when we move from the real world to the risk-neutral world?
   **Answer:** The stock's expected return changes (from \\(\mu\\) to \\(r\\)), while its volatility \\(\sigma\\) remains the same [Hull §13.7, p. 287].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Section 13.7, printed pages 286–287 (and Footnote 3) [Hull §13.7, pp. 286–287].
- **Printed numbers copied:** Cox, Ross, and Rubinstein (1979); Equations (13.11), (13.12), (13.13), and (13.14); \\(\Delta t^2\\) [Hull §13.7, pp. 286–287]. (The numerical example in Section 3 is explicitly labeled `HYPOTHETICAL`.)

---

## 13.8 The binomial tree formulas

### 1. Likely beginner question or confusion
Now that we have derived \\(u\\), \\(d\\), and \\(p\\), what is the exact set of formulas we plug numbers into to build a binomial tree from scratch—and how much does using volatility-matched \\(u\\) and \\(d\\) change our earlier American put price [Hull §13.8, p. 288]?

### 2. Plain-language explanation
Section 13.8 packages the results from Sections 13.3 and 13.7 into a clean four-equation recipe—Equations (13.15) through (13.18)—that completely defines a Cox–Ross–Rubinstein binomial tree for a non-dividend-paying stock [Hull §13.8, p. 288]:
1. Compute the up multiplier \\(u = e^{\sigma\sqrt{\Delta t}}\\) [Hull §13.8, p. 288].
2. Compute the down multiplier \\(d = e^{-\sigma\sqrt{\Delta t}} = 1/u\\) [Hull §13.8, p. 288].
3. Compute the risk-neutral growth factor per step \\(a = e^{r \Delta t}\\) [Hull §13.8, p. 288].
4. Compute the risk-neutral probability of an up move \\(p = (a - d)/(u - d)\\) [Hull §13.8, p. 288].

Once these four numbers are calculated, we build the stock price tree forward from \\(S_0\\), compute the option payoffs at the final nodes, and roll backward step by step (checking for early exercise at each node if the option is American) [Hull §13.5, p. 284; §13.8, p. 288].

### 3. Concrete intuitive example
Revisit the 2-year American put option from Figure 13.8: stock price \\(S_0 = \$50\\), strike price \\(K = \$52\\), risk-free rate \\(r = 5\%\\) per annum, and two 1-year steps (\\(\Delta t = 1\\)) [Hull §13.8, p. 288]. Before, we arbitrarily assumed \\(u = 1.2\\) and \\(d = 0.8\\), which gave an option price of \\(\$5.0894\\) [Hull §13.5, p. 285; §13.8, p. 288].

Now suppose the stock's volatility is \\(30\%\\) per annum (\\(\sigma = 0.30\\)) [Hull §13.8, p. 288]. Plugging \\(\sigma = 0.3\\) and \\(\Delta t = 1\\) into the four formulas gives \\(u = 1.3499\\), \\(d = 0.7408\\), \\(a = 1.0513\\), and \\(p = 0.5097\\) [Hull §13.8, p. 288]. Because \\(30\%\\) volatility produces wider stock swings (up to \\(\$91.11\\) or down to \\(\$27.44\\) instead of \\(\$72\\) and \\(\$32\\)), the American put becomes much more valuable: rolling back through Figure 13.10 gives **\\(\$7.43\\)** (with early exercise occurring at the end of step 1 if the stock drops to the lower node of \\(\$37.04\\)) [Hull §13.8, p. 288].

### 4. Step-by-step mechanics, formulas and calculations

#### The Four Binomial Tree Equations
When the length of each time step is \\(\Delta t\\), Equations (13.15) to (13.18) define the tree [Hull §13.8, p. 288]:

```latex
u = e^{\sigma \sqrt{\Delta t}} \quad (13.15)
```
Where:
- \\(u\\): proportional up-movement multiplier per time step (dimensionless) [Hull §13.8, p. 288].
- \\(\sigma\\): stock price volatility (per annum, decimal) [Hull §13.7, p. 286; §13.8, p. 288].
- \\(\Delta t\\): length of one time step (years) [Hull §13.8, p. 288].

```latex
d = e^{-\sigma \sqrt{\Delta t}} \quad (13.16)
```
Where:
- \\(d\\): proportional down-movement multiplier per time step, equal to \\(1/u\\) (dimensionless) [Hull §13.8, p. 288].
- \\(\sigma\\): stock price volatility (per annum, decimal) [Hull §13.7, p. 286; §13.8, p. 288].
- \\(\Delta t\\): length of one time step (years) [Hull §13.8, p. 288].

```latex
p = \frac{a - d}{u - d} \quad (13.17)
```
Where:
- \\(p\\): risk-neutral probability of an up movement (dimensionless) [Hull §13.7, p. 286; §13.8, p. 288].
- \\(a\\): risk-neutral growth factor per time step defined in Equation (13.18) (dimensionless) [Hull §13.8, p. 288].
- \\(u, d\\): up and down stock price multipliers (dimensionless) [Hull §13.8, p. 288].

```latex
a = e^{r \Delta t} \quad (13.18)
```
Where:
- \\(a\\): risk-neutral growth factor per time step (dimensionless) [Hull §13.8, p. 288].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.7, p. 286; §13.8, p. 288].
- \\(\Delta t\\): length of one time step (years) [Hull §13.8, p. 288].

#### Worked Numerical Example (Book Example, Figure 13.10)
**Inputs:** \\(S_0 = \$50\\), \\(K = \$52\\), \\(r = 5\%\\) (\\(0.05\\)), life \\(= 2\\) years, \\(2\\) time steps (\\(\Delta t = 1\\)), volatility \\(\sigma = 30\%\\) (\\(0.3\\)) [Hull §13.8, p. 288].

1. **Compute tree parameters from Equations (13.15)–(13.18):**
   \\[u = e^{0.3 \times \sqrt{1}} = 1.3499\\]
   \\[d = \frac{1}{1.3499} = 0.7408\\]
   \\[a = e^{0.05 \times 1} = 1.0513\\]
   \\[p = \frac{1.053 - 0.7408}{1.3499 - 0.7408} = 0.5097\\]
   *(CHECK: The numerator is printed as `1.053` in the text, whereas \\(a = 1.0513\\) directly above; using \\(a = 1.0513\\) gives \\((1.0513 - 0.7408)/(1.3499 - 0.7408) = 0.50977\\), or \\(0.5097\\) with unrounded \\(a, u, d\\).)* [Hull §13.8, p. 288].

2. **Node values in Figure 13.10 (upper number = stock price; lower number = option value):**
   - **Time 0 (initial node):** Stock \\(= 50\\), Option \\(= 7.43\\) [Hull §13.8, p. 288].
   - **Time 1 (after 1 step):**
     - Upper node: Stock \\(= 67.49\\), Option \\(= 0.93\\) [Hull §13.8, p. 288].
     - Lower node: Stock \\(= 37.04\\), Option \\(= 14.96\\) (exercised early here, since \\(52 - 37.04 = 14.96\\)) [Hull §13.8, p. 288].
   - **Time 2 (final nodes):**
     - Upper node: Stock \\(= 91.11\\), Option \\(= 0\\) [Hull §13.8, p. 288].
     - Middle node: Stock \\(= 50\\), Option \\(= 2\\) [Hull §13.8, p. 288].
     - Lower node: Stock \\(= 27.44\\), Option \\(= 24.56\\) [Hull §13.8, p. 288].

The value of the American put option is **7.43** [Hull §13.8, p. 288].

### 5. Terms, acronyms, symbols and units defined
- **\\(a\\)** — growth factor per step, equal to \\(e^{r \Delta t}\\) for a non-dividend-paying stock — dimensionless [Hull §13.8, p. 288].
- **\\(u, d\\)** — up and down step-size multipliers, \\(e^{\sigma\sqrt{\Delta t}}\\) and \\(e^{-\sigma\sqrt{\Delta t}}\\) — dimensionless [Hull §13.8, p. 288].
- **\\(p\\)** — probability of an up move in a risk-neutral world, \\((a - d)/(u - d)\\) — dimensionless [Hull §13.8, p. 288].

### 6. Common misconception and correction
- **Misconception:** Because \\(u\\) and \\(d\\) are reciprocals (\\(d = 1/u\\)), the risk-neutral probability \\(p\\) must always be \\(0.5\\) [Hull §13.8, p. 288].
- **Correction:** In the Cox–Ross–Rubinstein tree, \\(p = (a - d)/(u - d)\\) is generally *not* \\(0.5\\) (in Figure 13.10, \\(p = 0.5097\\)), because \\(a = e^{r\Delta t}\\) is greater than \\(1\\) when \\(r > 0\\) and \\(u - 1 > 1 - d\\) [Hull §13.8, p. 288]. *(An alternative tree where \\(p = 0.5\\) is always true is covered later in Section 21.4 [Hull §21.4, p. 465].)*

### 7. Connections
- **Backward:** Consolidates Equation (13.6) from Section 13.3, the American put setup in Figure 13.8 from Section 13.5, and the volatility-matching derivation from Section 13.7 [Hull §13.3, p. 282; §13.5, p. 285; §13.7, p. 286; §13.8, p. 288].
- **Forward:** Used directly in **Section 13.9** (5-step tree), **Section 13.10** (DerivaGem), **Section 13.11** (modifying \\(a\\) for indices, currencies, and futures), **Section 17.6**, **Section 18.6**, and **Section 21.1** [Hull §13.9, p. 288; §13.10, p. 289; §13.11, p. 290; §17.6, p. 377; §18.6, p. 388; §21.1, p. 451].

### 8. Retrieval check
1. **Question:** Given \\(r = 5\%\\), \\(\sigma = 30\%\\), and \\(\Delta t = 1\\) year, what are the values of \\(u\\), \\(d\\), \\(a\\), and \\(p\\) from Equations (13.15)–(13.18)?
   **Answer:** \\(u = 1.3499\\), \\(d = 0.7408\\), \\(a = 1.0513\\), and \\(p = 0.5097\\) [Hull §13.8, p. 288].
2. **Question:** In Figure 13.10, why is the option value at the lower node after 1 step equal to \\(14.96\\)?
   **Answer:** Because the stock price at that node is \\(37.04\\) and the option is exercised early for \\(52 - 37.04 = 14.96\\) [Hull §13.8, p. 288].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Section 13.8, printed page 288 (including Figure 13.10) [Hull §13.8, p. 288].
- **Printed numbers copied:** \\(\$50\\), \\(\$52\\), \\(5\%\\) (\\(0.05\\)), \\(2\\) years, \\(\Delta t = 1\\), \\(30\%\\) (\\(0.3\\)), \\(u = 1.3499\\), \\(d = 0.7408\\), \\(a = 1.0513\\), \\(1.053\\) (flagged with `CHECK:`), \\(p = 0.5097\\), \\(7.43\\), \\(u = 1.2\\), \\(d = 0.8\\), \\(91.11\\), \\(0\\), \\(67.49\\), \\(0.93\\), \\(50\\), \\(2\\), \\(37.04\\), \\(14.96\\), \\(27.44\\), \\(24.56\\) [Hull §13.8, p. 288].

## 13.9 Increasing the number of steps

### 1. Likely beginner question or confusion
One or two binomial steps seem far too rough to describe how a real stock price moves—so how many steps do analysts actually use in practice, and how do the formulas change when we increase the number of steps [Hull §13.9, pp. 288–289]?

### 2. Plain-language explanation
A one-step or two-step binomial tree is unrealistically simple and gives only a very rough approximation to an option's true price [Hull §13.9, p. 288]. In practice, analysts divide the life of the option into **30 or more time steps**, where each tiny step has its own binomial up or down movement [Hull §13.9, p. 288]. With 30 steps, the tree has 31 final stock prices at expiration and implicitly considers \\(2^{30}\\)—or about 1 billion—possible stock price paths [Hull §13.9, p. 288].

Best of all, the **exact same four equations** from Section 13.8—Equations (13.15) to (13.18)—define the tree regardless of how many steps you use [Hull §13.9, p. 288]. You simply shrink the step length \\(\Delta t\\) (by dividing the option's life \\(T\\) by the number of steps) and recompute \\(u\\), \\(d\\), \\(a\\), and \\(p\\) [Hull §13.9, pp. 288–289]. As the number of steps grows and \\(\Delta t\\) becomes smaller, the binomial tree model makes the same assumptions about stock price behavior as the **Black–Scholes–Merton model** (Chapter 15), and the binomial price for a European option converges to the Black–Scholes–Merton price [Hull §13.9, p. 289].

### 3. Concrete intuitive example
Return to the 2-year American put option from Figure 13.10 (stock price \\(S_0 = \$50\\), strike price \\(K = \$52\\), risk-free rate \\(r = 5\%\\), and volatility \\(\sigma = 30\%\\)) [Hull §13.8, p. 288; §13.9, p. 288].
- With **2 steps**, each step lasted \\(\Delta t = 1\\) year [Hull §13.8, p. 288].
- If we switch to **5 steps**, each step shrinks to \\(\Delta t = 2/5 = 0.4\\) years [Hull §13.9, p. 288].
- Plugging \\(\Delta t = 0.4\\) into Equations (13.15)–(13.18) gives smaller individual moves (\\(u = 1.2089\\), \\(d = 0.8272\\)) and an updated growth factor (\\(a = 1.0202\\)) and risk-neutral up probability (\\(p = 0.5056\\)) [Hull §13.9, pp. 288–289].
- Increasing to **30 or more steps** makes the tree fine-grained enough for practical valuation, implicitly modeling \\(2^{30}\\) (about 1 billion) paths across 31 terminal stock prices [Hull §13.9, p. 288].

### 4. Step-by-step mechanics, formulas and calculations

#### Formulas Used
Section 13.9 uses Equations (13.15) to (13.18) from Section 13.8 without modification for any number of steps \\(n\\), with step length \\(\Delta t = T / n\\) [Hull §13.8, p. 288; §13.9, p. 288; Appendix, p. 298]:

```latex
u = e^{\sigma \sqrt{\Delta t}} \quad (13.15), \qquad d = e^{-\sigma \sqrt{\Delta t}} \quad (13.16), \qquad p = \frac{a - d}{u - d} \quad (13.17), \qquad a = e^{r \Delta t} \quad (13.18)
```
Where:
- \\(u, d\\): proportional up and down stock price multipliers per step (dimensionless) [Hull §13.8, p. 288; §13.9, p. 288].
- \\(\sigma\\): stock price volatility (per annum, decimal) [Hull §13.7, p. 286; §13.9, p. 288].
- \\(\Delta t\\): length of each time step, equal to \\(T/n\\) for \\(n\\) steps over option life \\(T\\) (years) [Hull §13.9, p. 288; Appendix, p. 298].
- \\(a\\): risk-neutral growth factor per time step (dimensionless) [Hull §13.8, p. 288; §13.9, pp. 288–289].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.8, p. 288; §13.9, p. 288].
- \\(p\\): risk-neutral probability of an up movement (dimensionless) [Hull §13.8, p. 288; §13.9, p. 289].

#### Worked Numerical Example (Five-Step Version of Figure 13.10)
**Inputs:** \\(T = 2\\) years divided into \\(5\\) steps, so \\(\Delta t = 2/5 = 0.4\\) years, \\(r = 0.05\\), and \\(\sigma = 0.3\\) [Hull §13.8, p. 288; §13.9, p. 288].

1. **Up multiplier (\\(u\\)):**
   \\[u = e^{0.3\sqrt{0.4}} = 1.2089\\]
   [Hull §13.9, p. 288].
2. **Down multiplier (\\(d\\)):**
   \\[d = \frac{1}{1.2089} = 0.8272\\]
   [Hull §13.9, p. 288].
3. **Growth factor (\\(a\\)):**
   \\[a = e^{0.05 \times 0.4} = 1.0202\\]
   [Hull §13.9, pp. 288–289].
4. **Risk-neutral up probability (\\(p\\)):**
   \\[p = \frac{1.0202 - 0.8272}{1.2089 - 0.8272} = 0.5056\\]
   [Hull §13.9, p. 289].

### 5. Terms, acronyms, symbols and units defined
- **Time step (\\(\Delta t\\))** — the duration of each discrete interval in the binomial tree, calculated as \\(T/n\\) where \\(n\\) is the number of steps — years [Hull §13.9, p. 288; Appendix, p. 298].
- **Terminal stock prices** — the distinct stock prices at the final nodes of the tree at expiration (31 terminal prices for a 30-step recombining tree) — currency (e.g., \\(\$\\)) [Hull §13.9, p. 288].
- **Black–Scholes–Merton model** — the continuous-time option-pricing model (covered in Chapter 15) to which a European binomial tree converges as the number of steps increases and \\(\Delta t\\) approaches zero — no unit [Hull Ch. 13, p. 274; §13.9, p. 289].

### 6. Common misconception and correction
- **Misconception:** Increasing a binomial tree to 30 steps requires tracking 1 billion separate paths (\\(2^{30}\\)) in memory, or requires new tree formulas for each number of steps [Hull §13.9, p. 288].
- **Correction:** Because the tree recombines (\\(ud = du\\)), 30 steps produce only **31 terminal stock prices**—so \\(2^{30}\\) (about 1 billion) paths are *implicitly* considered without tracking each path separately [Hull §13.9, p. 288]. Moreover, Equations (13.15) to (13.18) apply unchanged regardless of the number of steps [Hull §13.9, p. 288].

### 7. Connections
- **Backward:** Directly extends Equations (13.15) to (13.18) and the Figure 13.10 example from Section 13.8 [Hull §13.8, p. 288; §13.9, pp. 288–289].
- **Forward:** Demonstrates the 5-step tree in **Section 13.10** (DerivaGem), proves convergence to Black–Scholes–Merton in the **Chapter 13 Appendix** and **Chapter 15**, and is applied to multistep trees for futures options in **Section 18.6** and numerical convergence analysis in **Section 21.1** [Hull §13.10, p. 289; Appendix, p. 298; §18.6, p. 389; §21.1, pp. 452–454].

### 8. Retrieval check
1. **Question:** How many terminal stock prices and how many implicit stock price paths are considered in a 30-step binomial tree?
   **Answer:** There are 31 terminal stock prices and \\(2^{30}\\), or about 1 billion, possible stock price paths implicitly considered [Hull §13.9, p. 288].
2. **Question:** What happens to the European option price from a binomial tree as the number of time steps is increased?
   **Answer:** As the number of time steps increases (so \\(\Delta t\\) becomes smaller), the binomial tree price for a European option converges to the Black–Scholes–Merton price [Hull §13.9, p. 289].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Section 13.9, printed pages 288–289 [Hull §13.9, pp. 288–289].
- **Printed numbers copied:** \\(30\\) or more time steps, \\(31\\) terminal stock prices, \\(2^{30}\\), \\(1\\) billion, five steps, \\(\Delta t = 2/5 = 0.4\\), \\(r = 0.05\\), \\(\sigma = 0.3\\), \\(u = 1.2089\\), \\(d = 0.8272\\), \\(a = 1.0202\\), \\(p = 0.5056\\) [Hull §13.9, pp. 288–289].

---

## 13.10 Using DerivaGem

### 1. Likely beginner question or confusion
Calculating a 30-step or 500-step binomial tree by hand is impossible in practice—how can I use the book's accompanying software (**DerivaGem**) to build, visualize, and verify multi-step binomial trees quickly [Hull §13.10, pp. 289–290]?

### 2. Plain-language explanation
**DerivaGem 3.00** is the Excel-based software accompanying Hull's textbook that lets you compute and inspect binomial trees in seconds [Hull §13.10, p. 289]. Using the `Equity_FX_Indx_Fut_Opts_Calc` worksheet, you select the underlying asset type (such as `Equity`), choose `Binomial American` or `Binomial European` as the Option Type, enter the option's parameters and number of tree steps, and click *Calculate* [Hull §13.10, pp. 289–290].

DerivaGem can **display** trees with up to **10 steps** (highlighting nodes where early exercise occurs in red) and can **calculate** option prices using up to **500 steps** [Hull §13.10, pp. 289–290]. It also lets you switch to `Black–Scholes European` to confirm directly that a 500-step European binomial tree matches the Black–Scholes–Merton formula [Hull §13.10, p. 290].

### 3. Concrete intuitive example
Using the 2-year put option on a non-dividend-paying stock (\\(S_0 = 50\\), \\(\sigma = 30\%\\), \\(r = 5\%\\), \\(T = 2\\), \\(K = 52\\)) from Sections 13.8 and 13.9 [Hull §13.10, p. 289]:
- Setting `Binomial American` with **2 tree steps** gives an option price of **7.428** (the unrounded version of \\(7.43\\) from Figure 13.10), and clicking *Display Tree* shows the exact Figure 13.10 tree with early-exercise nodes in red [Hull §13.10, p. 289].
- Changing tree steps to **5** updates the price to **7.671**, and *Display Tree* shows the 5-step tree with the exact \\(u\\), \\(d\\), \\(a\\), and \\(p\\) values calculated in Section 13.9 [Hull §13.10, pp. 289–290].
- Increasing to **500 steps** gives an accurate American put price of **7.47** (to two decimal places) [Hull §13.10, p. 290].
- Switching Option Type to `Binomial European` with **500 steps** gives **6.76**, which matches the `Black–Scholes European` value of **6.76** [Hull §13.10, p. 290].

### 4. Step-by-step mechanics, formulas and calculations

#### Formulas Used
No new mathematical equations are introduced in Section 13.10; DerivaGem implements Equations (13.15) to (13.18) from Section 13.8 for the selected number of tree steps [Hull §13.8, p. 288; §13.10, pp. 289–290].

#### Worked Software Procedure & Results (Book Example)
**Worksheet:** `Equity_FX_Indx_Fut_Opts_Calc` in DerivaGem 3.00 [Hull §13.10, p. 289].
**Inputs:** Underlying Type = `Equity`, Option Type = `Binomial American` (then `Binomial European` and `Black–Scholes European`), button = *Put*, stock price = `50`, volatility = `30%`, risk-free rate = `5%`, time to expiration = `2`, exercise price = `52` [Hull §13.10, pp. 289–290].

1. **2-step American put:** Set tree steps = `2`, click *Put*, click *Calculate* \\(\rightarrow\\) Price = **7.428**; click *Display Tree* \\(\rightarrow\\) displays equivalent of Figure 13.10 (red numbers indicate early exercise nodes) [Hull §13.10, p. 289].
2. **5-step American put:** Change tree steps to `5`, hit *Enter*, click *Calculate* \\(\rightarrow\\) Price = **7.671**; click *Display Tree* \\(\rightarrow\\) displays 5-step tree with \\(u = 1.2089\\), \\(d = 0.8272\\), \\(a = 1.0202\\), and \\(p = 0.5056\\) [Hull §13.9, pp. 288–289; §13.10, pp. 289–290].
3. **500-step American put:** Set tree steps = `500` (maximum for calculation; display limit is `10` steps) \\(\rightarrow\\) Price (to two decimal places) = **7.47** [Hull §13.10, p. 290].
4. **500-step European put vs. Black–Scholes:** Change Option Type to `Binomial European` with `500` steps \\(\rightarrow\\) Price = **6.76**; change Option Type to `Black–Scholes European` \\(\rightarrow\\) Price = **6.76** [Hull §13.10, p. 290].

### 5. Terms, acronyms, symbols and units defined
- **DerivaGem 3.00** — the spreadsheet software accompanying Hull's textbook used to value derivatives and display binomial trees (up to 10 steps displayed, up to 500 steps calculated) — no unit [Hull §13.10, pp. 289–290].
- **Equity_FX_Indx_Fut_Opts_Calc** — the DerivaGem worksheet used to value equity, foreign exchange, index, and futures options — no unit [Hull §13.10, p. 289].
- **Underlying Type / Option Type** — DerivaGem input selectors specifying the asset class (e.g., `Equity`) and pricing model (e.g., `Binomial American`, `Binomial European`, or `Black–Scholes European`) — no unit [Hull §13.10, pp. 289–290].

### 6. Common misconception and correction
- **Misconception:** Because DerivaGem can only display trees up to 10 steps, it can only calculate option prices up to 10 steps [Hull §13.10, p. 290].
- **Correction:** The 10-step limit applies only to *displaying* the tree diagram; DerivaGem can perform the numerical calculation for up to **500 steps** [Hull §13.10, p. 290].

### 7. Connections
- **Backward:** Implements and verifies the 2-step tree from Section 13.8 (Figure 13.10) and the 5-step parameters from Section 13.9 [Hull §13.8, p. 288; §13.9, pp. 288–289; §13.10, pp. 289–290].
- **Forward:** Used immediately in **Section 13.11** (Figures 13.11–13.13 for index, currency, and futures options), **Chapter 15** (Black–Scholes–Merton pricing and implied volatility), and **Chapter 21** (Figures 21.3–21.6 and convergence analysis) [Hull §13.11, pp. 290–293; §15.11, p. 342; §21.1, pp. 452–455].

### 8. Retrieval check
1. **Question:** In DerivaGem, what is the maximum number of tree steps that can be *displayed* versus the maximum number of steps that can be *calculated*?
   **Answer:** Up to 10 steps can be displayed, while calculations can be done for up to 500 steps [Hull §13.10, p. 290].
2. **Question:** For the Section 13.10 put example (\\(S_0 = 50\\), \\(K = 52\\), \\(r = 5\%\\), \\(\sigma = 30\%\\), \\(T = 2\\)), what is the 500-step American put price compared to the 500-step European put price?
   **Answer:** The 500-step American put price is \\(7.47\\), whereas the 500-step European put price (and the Black–Scholes European price) is \\(6.76\\) [Hull §13.10, p. 290].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Section 13.10, printed pages 289–290 [Hull §13.10, pp. 289–290].
- **Printed numbers copied:** DerivaGem `3.00`, `50`, `30%`, `5%`, `2`, `52`, `2` steps, `7.428`, `5` steps, `7.671`, `10` steps, `500` steps, `7.47`, `6.76` (both `Binomial European` and `Black–Scholes European`) [Hull §13.10, pp. 289–290].

## 13.11 Options on other assets

### 1. Likely beginner question or confusion
So far we have built binomial trees only for stocks that pay no dividends—how do we adapt the tree when the underlying asset is a dividend-paying stock, a stock index, a foreign currency, or a futures contract [Hull §13.11, p. 290]?

### 2. Plain-language explanation
We can construct and use binomial trees for options on dividend-paying stocks, stock indices, foreign currencies, and futures contracts in **the exact same way** as for non-dividend-paying stocks—except that we change the **growth factor \\(a\\)** inside the risk-neutral probability \\(p\\) [Hull §13.11, p. 290].

The key idea is to ask: *how fast should the underlying asset's price grow on average over one time step \\(\Delta t\\) in a risk-neutral world?* [Hull §13.11, pp. 290–292]
1. **Stock paying a continuous dividend yield \\(q\\) (or a stock index):** In a risk-neutral world, an investor's *total* return (dividends plus capital gains) must equal the risk-free rate \\(r\\) [Hull §13.11, pp. 290–291]. Because dividends already provide \\(q\\), the asset's price itself only needs to grow at rate \\(r - q\\), so \\(a = e^{(r - q)\Delta t}\\) [Hull §13.11, pp. 290–291].
2. **Foreign currency:** Holding a foreign currency earns the foreign risk-free interest rate \\(r_f\\), which acts just like a continuous dividend yield [Hull §5.10, p. 114; §13.11, p. 291]. Therefore, the exchange rate grows at rate \\(r - r_f\\) in the domestic risk-neutral world, giving \\(a = e^{(r - r_f)\Delta t}\\) [Hull §13.11, pp. 291–292].
3. **Futures contract:** Entering a futures contract costs nothing up front [Hull §13.11, p. 292]. Consequently, in a risk-neutral world, a futures price has an expected growth rate of **zero**—meaning \\(E(F_{\Delta t}) = F_0\\), so \\(a = 1\\) [Hull §13.11, pp. 292–293].

Everything else—the volatility-matching formulas for \\(u\\) and \\(d\\), discounting at the domestic risk-free rate \\(r\\) via Equation (13.2), and checking for early exercise at intermediate nodes if the option is American—remains completely unchanged [Hull §13.11, pp. 290–293].

### 3. Concrete intuitive example
Consider three concrete applications from the book (all generated with DerivaGem) [Hull §13.11, pp. 291–293]:
- **Stock index (Example 13.1):** A stock index stands at `810` with `20%` volatility and a `2%` dividend yield, and the risk-free rate is `5%` [Hull §13.11, p. 291]. To value a 6-month European call option with strike `800` in two 3-month steps, the index's risk-neutral growth rate is \\(5\% - 2\% = 3\%\\) per annum, giving \\(a = 1.0075\\), \\(p = 0.5126\\), and an option price of **53.39** [Hull §13.11, p. 291].
- **Foreign currency (Example 13.2):** The Australian dollar is worth `0.6100` US dollars with `12%` volatility, the Australian (foreign) risk-free rate is `7%`, and the US (domestic) risk-free rate is `5%` [Hull §13.11, pp. 291–292]. Because the foreign rate exceeds the domestic rate (\\(5\% - 7\% = -2\%\\)), the growth factor is slightly below 1 (\\(a = 0.9983\\)), giving \\(p = 0.4673\\) and a 3-month American call (strike `0.6000`) value of **0.019** [Hull §13.11, p. 292].
- **Futures contract (Example 13.3):** A futures price is `31` with `30%` volatility and a `5%` risk-free rate [Hull §13.11, p. 293]. Because a futures contract requires zero initial investment, \\(a = 1\\) (zero drift), giving \\(p = 0.4626\\) and a 9-month American put (strike `30`) value of **2.84** [Hull §13.11, pp. 292–293].

### 4. Step-by-step mechanics, formulas and calculations

#### General Tree Equations Across Asset Classes
In all cases, Equations (13.15) to (13.17) still apply—\\(u = e^{\sigma\sqrt{\Delta t}}\\), \\(d = 1/u\\), and \\(p = (a - d)/(u - d)\\)—and node values are discounted at \\(e^{-r\Delta t}\\) using Equation (13.2), while only the growth factor \\(a\\) (and thus \\(p\\)) changes [Hull §13.11, pp. 290–293]:

1. **Stock paying a continuous dividend yield \\(q\\) (or stock index with dividend yield \\(q\\)):**
   Setting \\(p S_0 u + (1 - p) S_0 d = S_0 e^{(r - q)\Delta t}\\) gives [Hull §13.11, pp. 290–291]:
```latex
a = e^{(r - q)\Delta t}, \qquad p = \frac{e^{(r - q)\Delta t} - d}{u - d}
```
Where:
- \\(a\\): risk-neutral growth factor per step (dimensionless) [Hull §13.11, p. 291].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.11, p. 290].
- \\(q\\): continuously compounded dividend yield on the stock or stock index (per annum, decimal) [Hull §13.11, pp. 290–291].
- \\(\Delta t\\): length of one time step (years) [Hull §13.11, p. 290].
- \\(p\\): risk-neutral probability of an up movement (dimensionless) [Hull §13.11, p. 290].
- \\(u, d\\): up and down multipliers per step, \\(u = e^{\sigma\sqrt{\Delta t}}\\) and \\(d = 1/u\\) (dimensionless) [Hull §13.11, pp. 290–291].

2. **Foreign currency with foreign risk-free rate \\(r_f\\):**
   By analogy with the stock index case (replacing \\(q\\) with \\(r_f\\)) [Hull §13.11, p. 291]:
```latex
a = e^{(r - r_f)\Delta t}, \qquad p = \frac{e^{(r - r_f)\Delta t} - d}{u - d}
```
Where:
- \\(a\\): risk-neutral growth factor per step for the exchange rate (dimensionless) [Hull §13.11, pp. 291–292].
- \\(r\\): domestic continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.11, pp. 291–292].
- \\(r_f\\): foreign continuously compounded risk-free interest rate (per annum, decimal) [Hull §13.11, pp. 291–292].
- \\(\Delta t\\): length of one time step (years) [Hull §13.11, p. 292].
- \\(p, u, d\\): risk-neutral up probability and up/down multipliers (dimensionless) [Hull §13.11, p. 292].

3. **Futures contract:**
   Setting \\(p F_0 u + (1 - p) F_0 d = F_0\\) gives [Hull §13.11, pp. 292–293]:
```latex
a = 1, \qquad p = \frac{1 - d}{u - d}
```
Where:
- \\(a\\): risk-neutral growth factor per step for the futures price, equal to \\(1\\) (dimensionless) [Hull §13.11, p. 293].
- \\(p\\): risk-neutral probability of an up movement in the futures price (dimensionless) [Hull §13.11, pp. 292–293].
- \\(u, d\\): up and down multipliers per step, \\(u = e^{\sigma\sqrt{\Delta t}}\\) and \\(d = 1/u\\) (dimensionless) [Hull §13.11, p. 293].

---

#### Worked Example 13.1 — European Call on a Stock Index (Figure 13.11)
**Inputs:** Index \\(= 810\\), \\(K = 800\\), \\(\sigma = 20\%\\) (\\(0.20\\)), \\(q = 2\%\\) (\\(0.02\\)), \\(r = 5\%\\) (\\(0.05\\)), life \\(= 6\\) months, two steps (\\(\Delta t = 0.25\\)) [Hull §13.11, p. 291].
1. **Tree parameters:**
   \\[\Delta t = 0.25; \quad u = e^{0.20\sqrt{0.25}} = 1.1052; \quad d = 1/u = 0.9048\\]
   \\[a = e^{(0.05 - 0.02)\times 0.25} = 1.0075\\]
   \\[p = (1.0075 - 0.9048)/(1.1052 - 0.9048) = 0.5126\\]
   [Hull §13.11, p. 291].
2. **Figure 13.11 tree values (upper = index level; lower = option value):**
   - Time `0.0000`: `810.00` / **53.39** [Hull §13.11, p. 291].
   - Time `0.2500`: `895.19` / `100.66`; `732.92` / `5.06` [Hull §13.11, p. 291].
   - Time `0.5000`: `989.34` / `189.34` (exercised); `810.00` / `10.00` (exercised); `663.17` / `0.00` [Hull §13.11, p. 291].
   The value of the option is **53.39** [Hull §13.11, p. 291].

---

#### Worked Example 13.2 — American Call on a Foreign Currency (Figure 13.12)
**Inputs:** Exchange rate \\(= 0.6100\\), \\(K = 0.6000\\), \\(\sigma = 12\%\\) (\\(0.12\\)), \\(r_f = 7\%\\) (\\(0.07\\)), \\(r = 5\%\\) (\\(0.05\\)), life \\(= 3\\) months, three steps (\\(\Delta t = 0.08333\\)) [Hull §13.11, pp. 291–292].
1. **Tree parameters:**
   \\[\Delta t = 0.08333; \quad u = e^{0.12\sqrt{0.08333}} = 1.0352; \quad d = 1/u = 0.9660\\]
   \\[a = e^{(0.05 - 0.07)\times 0.08333} = 0.9983\\]
   \\[p = (0.9983 - 0.9660)/(1.0352 - 0.9660) = 0.4673\\]
   [Hull §13.11, p. 292].
2. **Figure 13.12 tree values (upper = exchange rate; lower = option value):**
   - Time `0.0000`: `0.610` / **0.019** [Hull §13.11, p. 292].
   - Time `0.0833`: `0.632` / `0.033`; `0.589` / `0.007` [Hull §13.11, p. 292].
   - Time `0.1667`: `0.654` / `0.054` (shaded, early exercise); `0.610` / `0.015`; `0.569` / `0.000` [Hull §13.11, p. 292].
   - Time `0.2500`: `0.677` / `0.077` (shaded); `0.632` / `0.032` (shaded); `0.589` / `0.000`; `0.550` / `0.000` [Hull §13.11, p. 292].
   The value of the option is **0.019** [Hull §13.11, p. 292].

---

#### Worked Example 13.3 — American Put on a Futures Contract (Figure 13.13)
**Inputs:** Futures price \\(F_0 = 31\\), \\(K = 30\\), \\(\sigma = 30\%\\) (\\(0.3\\)), \\(r = 5\%\\) (\\(0.05\\)), life \\(= 9\\) months, three steps (\\(\Delta t = 0.25\\)) [Hull §13.11, p. 293].
1. **Tree parameters:**
   \\[\Delta t = 0.25; \quad u = e^{0.3\sqrt{0.25}} = 1.1618; \quad d = 1/u = 1/1.1618 = 0.8607; \quad a = 1\\]
   \\[p = (1 - 0.8607)/(1.1618 - 0.8607) = 0.4626\\]
   [Hull §13.11, p. 293].
2. **Figure 13.13 tree values (upper = futures price; lower = option value):**
   - Time `0.0000`: `31.00` / **2.84** [Hull §13.11, p. 293].
   - Time `0.2500`: `36.02` / `0.93`; `26.68` / `4.54` [Hull §13.11, p. 293].
   - Time `0.5000`: `41.85` / `0.00`; `31.00` / `1.76`; `22.97` / `7.03` (shaded, early exercise) [Hull §13.11, p. 293].
   - Time `0.7500`: `48.62` / `0.00`; `36.02` / `0.00`; `26.68` / `3.32` (shaded); `19.77` / `10.23` (shaded) [Hull §13.11, p. 293].
   The value of the option is **2.84** [Hull §13.11, p. 293].

### 5. Terms, acronyms, symbols and units defined
- **\\(q\\)** — known continuous dividend yield on a stock or stock index — per annum (decimal) [Hull §13.11, pp. 290–291].
- **\\(r_f\\)** — foreign continuously compounded risk-free interest rate — per annum (decimal) [Hull §13.11, pp. 291–292].
- **\\(F_0\\)** — initial futures price at time zero — currency or index points (same units as strike \\(K\\)) [Hull §13.11, pp. 292–293].
- **\\(a\\)** — risk-neutral growth factor per time step: \\(e^{(r-q)\Delta t}\\) for a dividend-paying stock/index, \\(e^{(r-r_f)\Delta t}\\) for a currency, and \\(1\\) for a futures contract — dimensionless [Hull §13.11, pp. 291–293].

### 6. Common misconception and correction
- **Misconception:** For an option on a futures contract, the growth factor \\(a\\) should be \\(e^{r\Delta t}\\) (just like a non-dividend-paying stock) because a futures contract pays no dividends [Hull §13.11, p. 292].
- **Correction:** Because it costs **nothing** to enter into a long or short futures contract, its expected growth rate in a risk-neutral world is **zero**, so \\(a = 1\\) and \\(p = (1 - d)/(u - d)\\) [Hull §13.11, pp. 292–293]. (Equivalently, as shown later in Section 18.7, a futures price behaves like a stock paying a continuous dividend yield equal to \\(r\\), so \\(r - q = r - r = 0\\) [Hull §18.7, p. 390].)

### 7. Connections
- **Backward:** Builds on Equations (13.15)–(13.18) from Section 13.8, DerivaGem from Section 13.10, known-yield and currency forward pricing from Chapter 5 (Sections 5.6, 5.9, and 5.10), and option contract mechanics from Chapter 10 [Hull §5.9–5.10, pp. 112–115; §10.3, pp. 218–219; §13.8, p. 288; §13.10, p. 290; §13.11, pp. 290–293].
- **Forward:** Directly expanded in **Section 17.6** (Equations 17.15–17.16 for American index and currency options), **Section 18.6–18.7** (binomial trees and zero drift for futures options), and **Section 21.2** (Examples 21.3 and 21.4) [Hull §17.6, p. 377; §18.6–18.7, pp. 388–390; §21.2, pp. 457–459].

### 8. Retrieval check
1. **Question:** How does the growth factor \\(a\\) in Equations (13.15)–(13.18) change when we value an option on (a) a stock index with dividend yield \\(q\\), (b) a foreign currency with foreign risk-free rate \\(r_f\\), and (c) a futures contract?
   **Answer:** (a) \\(a = e^{(r - q)\Delta t}\\), (b) \\(a = e^{(r - r_f)\Delta t}\\), and (c) \\(a = 1\\) [Hull §13.11, pp. 291–293].
2. **Question:** Why is \\(a = 1\\) for a futures option, even when the risk-free interest rate \\(r\\) is positive?
   **Answer:** Because it costs nothing to take a long or short position in a futures contract, so in a risk-neutral world a futures price has an expected growth rate of zero [Hull §13.11, p. 292].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Section 13.11, printed pages 290–293 (including Examples 13.1–13.3 and Figures 13.11–13.13) [Hull §13.11, pp. 290–293].
- **Printed numbers copied:**
  - Example 13.1 / Figure 13.11: `810` (`810.00`), `20%` (`0.20`), `2%` (`0.02`), `5%` (`0.05`), `6`-month, `800`, `0.25` (`0.2500 years, 91.25 days`), `0.9876`, `1.1052`, `0.9048`, `1.0075`, `0.5126`, `53.39`, `895.19`, `100.66`, `732.92`, `5.06`, `989.34`, `189.34`, `10.00`, `663.17`, `0.00` [Hull §13.11, p. 291].
  - Example 13.2 / Figure 13.12: `0.6100` (`0.610`), `12%` (`0.12`), `7%` (`0.07`), `5%` (`0.05`), `3`-month, `0.6000` (`0.6`), `0.08333` (`0.0833 years, 30.42 days`), `0.9958`, `1.0352`, `0.9660`, `0.9983`, `0.4673`, `0.019`, `0.632`, `0.033`, `0.589`, `0.007`, `0.654`, `0.054`, `0.015`, `0.569`, `0.000`, `0.677`, `0.077`, `0.032`, `0.550` [Hull §13.11, pp. 291–292].
  - Example 13.3 / Figure 13.13: `31` (`31.00`), `30%` (`0.3`), `5%`, `9`-month, `30`, `0.25` (`0.2500 years, 91.25 days`), `0.9876`, `1.1618`, `0.8607`, `1` (`1.000`), `0.4626`, `2.84`, `36.02`, `0.93`, `26.68`, `4.54`, `41.85`, `0.00`, `1.76`, `22.97`, `7.03`, `48.62`, `3.32`, `19.77`, `10.23` [Hull §13.11, pp. 292–293].

## 13.A1 Appendix: Derivation of the Black–Scholes–Merton option-pricing formula from a binomial tree

### 1. Likely beginner question or confusion
In Section 13.9 we were told that as we increase the number of steps in a binomial tree, the European option price converges to the famous **Black–Scholes–Merton formula**—but how does a discrete grid of up-and-down stock moves actually turn into a smooth continuous formula with natural logarithms and normal probabilities [Hull Ch. 13 Appendix, p. 298]?

### 2. Plain-language explanation
Imagine slicing an option's life \\(T\\) into \\(n\\) tiny time steps of length \\(T/n\\) and letting \\(n\\) grow larger and larger toward infinity [Hull Ch. 13 Appendix, p. 298]. At expiration, the stock price depends only on how many upward moves \\(j\\) occurred out of \\(n\\) total steps [Hull Ch. 13 Appendix, p. 298].

Because each step is an independent up-or-down "coin flip" with risk-neutral probability \\(p\\), the number of up moves \\(j\\) follows a **binomial distribution** [Hull Ch. 13 Appendix, p. 298]. A European call option only pays off when the stock finishes above the strike price \\(K\\)—that is, when the number of up moves \\(j\\) exceeds a threshold \\(\alpha\\) [Hull Ch. 13 Appendix, pp. 298–299].

When \\(n\\) is very large, a fundamental result in probability (the normal approximation to the binomial distribution) says that the discrete binomial bell curve smooths out into a **normal distribution** [Hull Ch. 13 Appendix, p. 299]. Splitting the call's expected payoff into two pieces—one for the stock component (\\(U_1\\)) and one for the strike-price component (\\(U_2\\))—and taking the limit of both pieces as \\(n \to \infty\\) transforms the binomial sum directly into the **Black–Scholes–Merton formula** [Hull Ch. 13 Appendix, pp. 299–301].

### 3. Concrete intuitive example
**HYPOTHETICAL:** Imagine a European call option on a \\(\$50\\) stock with a \\(\$50\\) strike price, \\(1\\) year to expiration, \\(r = 5\%\\), and \\(\sigma = 20\%\\).
- If you build a **10-step** tree, there are only 11 possible final stock prices, and the probability of finishing above \\(\$50\\) is a jagged staircase of binomial probabilities.
- If you increase to **1,000 steps** (and then toward \\(\infty\\)), each step lasts less than half a day, the staircase of binomial probabilities smooths into a continuous bell curve, and the exact probability of finishing in the money approaches \\(N(d_2)\\)—giving the same call price as plugging \\(S_0 = 50\\), \\(K = 50\\), \\(r = 0.05\\), \\(\sigma = 0.20\\), and \\(T = 1\\) directly into the Black–Scholes–Merton formula.

*(Note: Hull's Appendix presents the general algebraic derivation without a numerical worked example [Hull Ch. 13 Appendix, pp. 298–301].)*

### 4. Step-by-step mechanics, formulas and calculations

#### Step 1: Write the \\(n\\)-Step Binomial Call Price
Consider a tree with \\(n\\) time steps, each of length \\(T/n\\), for a European call option with strike price \\(K\\) and life \\(T\\) on a non-dividend-paying stock with initial price \\(S_0\\) [Hull Ch. 13 Appendix, p. 298]. After \\(j\\) upward movements and \\(n - j\\) downward movements, the final stock price is \\(S_0 u^j d^{n-j}\\) and the call payoff is \\(\max(S_0 u^j d^{n-j} - K, 0)\\) [Hull Ch. 13 Appendix, p. 298]. Weighting by the binomial probability \\(\frac{n!}{(n-j)!j!} p^j (1-p)^{n-j}\\) and discounting at the risk-free rate \\(r\\) gives Equation (13A.1) [Hull Ch. 13 Appendix, p. 298]:

```latex
c = e^{-rT} \sum_{j=0}^{n} \frac{n!}{(n - j)!\, j!} p^j (1 - p)^{n-j} \max(S_0 u^j d^{n-j} - K, 0) \quad (13\text{A}.1)
```
Where:
- \\(c\\): European call option price at time zero (currency, e.g., \\(\$\\)) [Hull Ch. 13 Appendix, p. 298].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull Ch. 13 Appendix, p. 298].
- \\(T\\): life of the option (years) [Hull Ch. 13 Appendix, p. 298].
- \\(n\\): total number of time steps in the binomial tree (dimensionless integer) [Hull Ch. 13 Appendix, p. 298].
- \\(j\\): number of upward stock movements (dimensionless integer, \\(0 \le j \le n\\)) [Hull Ch. 13 Appendix, p. 298].
- \\(p\\): risk-neutral probability of an upward movement per step (dimensionless) [Hull Ch. 13 Appendix, p. 298].
- \\(S_0\\): initial stock price at time zero (currency, e.g., \\(\$\\)) [Hull Ch. 13 Appendix, p. 298].
- \\(u, d\\): proportional up and down stock price multipliers per step (dimensionless) [Hull Ch. 13 Appendix, p. 298].
- \\(K\\): strike price of the call option (currency, e.g., \\(\$\\)) [Hull Ch. 13 Appendix, p. 298].

#### Step 2: Find the In-the-Money Threshold \\(\alpha\\) and Split into \\(U_1\\) and \\(U_2\\)
Terms in Equation (13A.1) are nonzero only when \\(S_0 u^j d^{n-j} > K\\), or \\(\ln(S_0/K) > -j\ln(u) - (n - j)\ln(d)\\) [Hull Ch. 13 Appendix, pp. 298–299]. Substituting \\(u = e^{\sigma\sqrt{T/n}}\\) and \\(d = e^{-\sigma\sqrt{T/n}}\\) yields \\(\ln(S_0/K) > n\sigma\sqrt{T/n} - 2j\sigma\sqrt{T/n}\\), which rearranges to \\(j > \alpha\\) where [Hull Ch. 13 Appendix, p. 299]:

```latex
\alpha = \frac{n}{2} - \frac{\ln(S_0 / K)}{2\sigma\sqrt{T/n}}
```
Where:
- \\(\alpha\\): minimum threshold for the number of upward moves \\(j\\) required for the call to finish in the money (dimensionless) [Hull Ch. 13 Appendix, p. 299].
- \\(\sigma\\): stock price volatility (per annum, decimal) [Hull §13.7, p. 286; Ch. 13 Appendix, p. 299].
- \\(n, S_0, K, T\\): number of steps, initial stock price (currency), strike price (currency), and option life (years) [Hull Ch. 13 Appendix, pp. 298–299].

Summing only over \\(j > \alpha\\) and splitting the payoff into \\(S_0 u^j d^{n-j}\\) and \\(-K\\) gives Equations (13A.2), (13A.3), and (13A.4) [Hull Ch. 13 Appendix, p. 299]:

```latex
U_1 = \sum_{j > \alpha} \frac{n!}{(n - j)!\, j!} p^j (1 - p)^{n-j} u^j d^{n-j} \quad (13\text{A}.2)
```
Where:
- \\(U_1\\): risk-neutral expected value of the stock-price factor \\(S_T / S_0\\) over the in-the-money region \\(j > \alpha\\) (dimensionless) [Hull Ch. 13 Appendix, p. 299].
- \\(n, j, p, u, d, \alpha\\): number of steps, up-move count, risk-neutral up probability, multipliers, and threshold (all dimensionless) [Hull Ch. 13 Appendix, pp. 298–299].

```latex
U_2 = \sum_{j > \alpha} \frac{n!}{(n - j)!\, j!} p^j (1 - p)^{n-j} \quad (13\text{A}.3)
```
Where:
- \\(U_2\\): risk-neutral probability that the number of upward moves \\(j\\) exceeds \\(\alpha\\), i.e., that the call finishes in the money (dimensionless) [Hull Ch. 13 Appendix, p. 299].

```latex
c = e^{-rT}(S_0 U_1 - K U_2) \quad (13\text{A}.4)
```
Where:
- \\(c\\): European call option price at time zero (currency, e.g., \\(\$\\)) [Hull Ch. 13 Appendix, p. 299].
- \\(r, T, S_0, K, U_1, U_2\\): risk-free rate (per annum), maturity (years), initial stock price (currency), strike price (currency), and the two sums defined above [Hull Ch. 13 Appendix, pp. 298–299].

#### Step 3: Take the Limit of \\(U_2\\) as \\(n \to \infty\\)
For large \\(n\\), a binomial distribution with \\(n\\) trials and success probability \\(p\\) is approximately normal with mean \\(np\\) and standard deviation \\(\sqrt{np(1 - p)}\\) [Hull Ch. 13 Appendix, p. 299]. Since \\(U_2\\) is the probability of more than \\(\alpha\\) successes, standardizing gives Equations (13A.5) and (13A.6) [Hull Ch. 13 Appendix, p. 299]:

```latex
U_2 = N\!\left(\frac{np - \alpha}{\sqrt{np(1 - p)}}\right) \quad (13\text{A}.5)
```
Where:
- \\(N(\cdot)\\): cumulative probability distribution function for a standard normal variable (dimensionless, between \\(0\\) and \\(1\\)) [Hull Ch. 13 Appendix, p. 299].
- \\(n, p, \alpha\\): number of steps, risk-neutral up probability, and threshold (dimensionless) [Hull Ch. 13 Appendix, p. 299].

Substituting \\(\alpha = \frac{n}{2} - \frac{\ln(S_0/K)}{2\sigma\sqrt{T/n}}\\) gives Equation (13A.6) [Hull Ch. 13 Appendix, p. 299]:

```latex
U_2 = N\!\left(\frac{\ln(S_0 / K)}{2\sigma\sqrt{T}\sqrt{p(1 - p)}} + \frac{\sqrt{n}\left(p - \frac{1}{2}\right)}{\sqrt{p(1 - p)}}\right) \quad (13\text{A}.6)
```
Where:
- \\(S_0, K, \sigma, T, n, p\\): initial stock price (currency), strike price (currency), volatility (per annum), maturity (years), number of steps, and risk-neutral up probability [Hull Ch. 13 Appendix, pp. 298–299].

From Equations (13.15)–(13.18), \\(p = \frac{e^{rT/n} - e^{-\sigma\sqrt{T/n}}}{e^{\sigma\sqrt{T/n}} - e^{-\sigma\sqrt{T/n}}}\\) [Hull Ch. 13 Appendix, p. 299]. Expanding the exponential functions in a series shows that as \\(n \to \infty\\), \\(p(1 - p) \to \frac{1}{4}\\) (so \\(\sqrt{p(1 - p)} \to \frac{1}{2}\\)) and \\(\sqrt{n}(p - \frac{1}{2}) \to \frac{(r - \sigma^2/2)\sqrt{T}}{2\sigma}\\), which turns Equation (13A.6) into Equation (13A.7) [Hull Ch. 13 Appendix, pp. 299–300]:

```latex
U_2 = N\!\left(\frac{\ln(S_0 / K) + (r - \sigma^2 / 2)T}{\sigma\sqrt{T}}\right) \quad (13\text{A}.7)
```
Where:
- \\(U_2\\): limiting risk-neutral probability of exercise as \\(n \to \infty\\) (dimensionless) [Hull Ch. 13 Appendix, p. 300].
- \\(S_0, K, r, \sigma, T\\): initial stock price (currency), strike price (currency), risk-free rate (per annum), volatility (per annum), and maturity (years) [Hull Ch. 13 Appendix, p. 300].

#### Step 4: Take the Limit of \\(U_1\\) as \\(n \to \infty\\)
Rewrite Equation (13A.2) as Equation (13A.8) and define a new probability weight \\(p^*\\) in Equation (13A.9) [Hull Ch. 13 Appendix, p. 300]:

```latex
U_1 = \sum_{j > \alpha} \frac{n!}{(n - j)!\, j!} (pu)^j [(1 - p)d]^{n-j} \quad (13\text{A}.8)
```
Where:
- \\(U_1, n, j, p, u, d, \alpha\\): as defined in Equation (13A.2) [Hull Ch. 13 Appendix, pp. 299–300].

```latex
p^* = \frac{pu}{pu + (1 - p)d} \quad (13\text{A}.9)
```
Where:
- \\(p^*\\): adjusted up-move probability weight used to evaluate \\(U_1\\) (dimensionless) [Hull Ch. 13 Appendix, p. 300].
- \\(p, u, d\\): risk-neutral up probability and step multipliers (dimensionless) [Hull Ch. 13 Appendix, p. 300].

Since \\(pu + (1 - p)d = e^{rT/n}\\), we have \\([pu + (1 - p)d]^n = e^{rT}\\), so \\(U_1 = e^{rT}\sum_{j>\alpha} \frac{n!}{(n-j)!j!}(p^*)^j(1 - p^*)^{n-j}\\) [Hull Ch. 13 Appendix, p. 300]. Applying the normal approximation with \\(p^*\\) and expanding \\(p^* = \frac{(e^{rT/n} - e^{-\sigma\sqrt{T/n}})e^{\sigma\sqrt{T/n}}}{(e^{\sigma\sqrt{T/n}} - e^{-\sigma\sqrt{T/n}})e^{rT/n}}\\) in a series shows that as \\(n \to \infty\\), \\(p^*(1 - p^*) \to \frac{1}{4}\\) and \\(\sqrt{n}(p^* - \frac{1}{2}) \to \frac{(r + \sigma^2/2)\sqrt{T}}{2\sigma}\\), giving Equation (13A.10) [Hull Ch. 13 Appendix, pp. 300–301]:

```latex
U_1 = e^{rT} N\!\left(\frac{\ln(S_0 / K) + (r + \sigma^2 / 2)T}{\sigma\sqrt{T}}\right) \quad (13\text{A}.10)
```
Where:
- \\(U_1\\): limiting value of the stock-component sum as \\(n \to \infty\\) (dimensionless) [Hull Ch. 13 Appendix, p. 301].
- \\(r, T, S_0, K, \sigma\\): risk-free rate (per annum), maturity (years), initial stock price (currency), strike price (currency), and volatility (per annum) [Hull Ch. 13 Appendix, p. 301].

#### Step 5: Assemble the Black–Scholes–Merton Formula
Substituting Equations (13A.7) and (13A.10) into Equation (13A.4) yields the Black–Scholes–Merton formula for a European call option [Hull Ch. 13 Appendix, p. 301]:

```latex
c = S_0 N(d_1) - K e^{-rT} N(d_2)
```
Where:
```latex
d_1 = \frac{\ln(S_0 / K) + (r + \sigma^2 / 2)T}{\sigma\sqrt{T}}, \qquad d_2 = \frac{\ln(S_0 / K) + (r - \sigma^2 / 2)T}{\sigma\sqrt{T}} = d_1 - \sigma\sqrt{T}
```
- \\(c\\): European call option price at time zero (currency, e.g., \\(\$\\)) [Hull Ch. 13 Appendix, p. 301].
- \\(S_0\\): initial stock price at time zero (currency, e.g., \\(\$\\)) [Hull Ch. 13 Appendix, pp. 298, 301].
- \\(K\\): strike price of the option (currency, e.g., \\(\$\\)) [Hull Ch. 13 Appendix, pp. 298, 301].
- \\(r\\): continuously compounded risk-free interest rate (per annum, decimal) [Hull Ch. 13 Appendix, pp. 298, 301].
- \\(T\\): time to expiration (years) [Hull Ch. 13 Appendix, pp. 298, 301].
- \\(\sigma\\): stock price volatility (per annum, decimal) [Hull Ch. 13 Appendix, pp. 299, 301].
- \\(N(\cdot)\\): cumulative standard normal distribution function (dimensionless) [Hull Ch. 13 Appendix, pp. 299, 301].
- \\(d_1, d_2\\): standardized normal arguments defined above (dimensionless) [Hull Ch. 13 Appendix, p. 301].

### 5. Terms, acronyms, symbols and units defined
- **\\(n\\)** — number of discrete time steps in the binomial tree (each of length \\(T/n\\)) — dimensionless integer [Hull Ch. 13 Appendix, p. 298].
- **\\(j\\)** — number of upward stock price movements out of \\(n\\) steps — dimensionless integer [Hull Ch. 13 Appendix, p. 298].
- **\\(\alpha\\)** — threshold number of up moves above which the European call option finishes in the money (\\(S_0 u^j d^{n-j} > K\\)) — dimensionless [Hull Ch. 13 Appendix, p. 299].
- **\\(N(x)\\)** — cumulative probability distribution function for a standard normal variable (probability that a standard normal variable is less than \\(x\\)) — dimensionless [Hull Ch. 13 Appendix, p. 299; §15.8, p. 336].
- **\\(U_1, U_2\\)** — the two binomial sums representing the stock-weighted and strike-probability components of the call price in Equation (13A.4) — dimensionless [Hull Ch. 13 Appendix, p. 299].
- **\\(p^*\\)** — in Equation (13A.9), the transformed up-move probability \\(pu / [pu + (1 - p)d]\\) used to express \\(U_1\\) as a binomial distribution — dimensionless [Hull Ch. 13 Appendix, p. 300].

### 6. Common misconception and correction
- **Misconception:** The symbol \\(p^*\\) in Equation (13A.9) is the real-world probability of an up move (just as \\(p^*\\) was used in Sections 13.2 and 13.7) [Hull §13.2, p. 279; §13.7, p. 287; Ch. 13 Appendix, p. 300].
- **Correction:** In this Appendix, Hull reuses the notation \\(p^*\\) purely as a mathematical change-of-measure weight \\(pu / [pu + (1 - p)d]\\) inside the risk-neutral world so that \\(U_1\\) can be evaluated via a binomial distribution; it has nothing to do with the real-world expected return \\(\mu\\) [Hull Ch. 13 Appendix, p. 300].

### 7. Connections
- **Backward:** Rigorously proves the convergence claim made in the Chapter 13 introduction and **Section 13.9**, using Equations (13.15)–(13.18) from **Section 13.8** and risk-neutral valuation from **Section 13.2** [Hull Ch. 13, p. 274; §13.2, p. 278; §13.8, p. 288; §13.9, p. 289; Ch. 13 Appendix, pp. 298–301].
- **Forward:** Leads directly to **Chapter 15 (The Black–Scholes–Merton Model)**, where the exact same call formula is presented in Section 15.8 and proved a second way (via lognormal integration) in the Chapter 15 Appendix, and is referenced in **Section 21.1** (Footnote 1) [Hull Ch. 13 Appendix, p. 301; §15.8, p. 335; Ch. 15 Appendix, p. 352; §21.1, p. 450, fn. 1].

### 8. Retrieval check
1. **Question:** What is the financial meaning of \\(U_2\\) in Equation (13A.3), and what does it converge to as \\(n \to \infty\\)?
   **Answer:** \\(U_2\\) is the risk-neutral probability that the number of upward stock moves exceeds \\(\alpha\\) (so the call finishes in the money), and as \\(n \to \infty\\) it converges to \\(N(d_2)\\) [Hull Ch. 13 Appendix, pp. 299–301].
2. **Question:** Why does \\(e^{-rT}\\) appear in front of \\(K N(d_2)\\) in the final Black–Scholes–Merton call formula, whereas \\(e^{-rT}\\) disappears from the \\(S_0 N(d_1)\\) term?
   **Answer:** Because in Equation (13A.4), \\(c = e^{-rT}(S_0 U_1 - K U_2)\\), and while \\(U_2\\) converges to \\(N(d_2)\\), \\(U_1\\) converges to \\(e^{rT} N(d_1)\\)—so \\(e^{-rT}\\) and \\(e^{rT}\\) cancel out in the first term [Hull Ch. 13 Appendix, pp. 299–301].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th edition, Chapter 13 Appendix, printed pages 298–301 [Hull Ch. 13 Appendix, pp. 298–301].
- **Printed numbers and symbols copied:** Equations `(13A.1)` through `(13A.10)`, limits \\(1/4\\) and \\(1/2\\) in the series expansions for \\(p(1-p)\\), \\(p^*(1-p^*)\\), \\(\sqrt{n}(p - 1/2)\\), and \\(\sqrt{n}(p^* - 1/2)\\), and the final formula \\(c = S_0 N(d_1) - K e^{-rT} N(d_2)\\) with \\(d_1\\) and \\(d_2\\) [Hull Ch. 13 Appendix, pp. 298–301]. (The example in Section 3 is explicitly labeled `HYPOTHETICAL`.)

## Fact register

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (13.1) | `\Delta = \frac{f_u - f_d}{S_0 u - S_0 d}` | $\Delta$: shares held long per short option (dimensionless); $f_u, f_d$: option payoffs in up and down states (currency); $S_0$: initial stock price (currency); $u, d$: proportional up and down multipliers (dimensionless) | 276–277 |
| (13.2) | `f = e^{-rT}[p f_u + (1 - p) f_d]` | $f$: option price at time zero (currency); $r$: continuously compounded risk-free interest rate (per annum, decimal); $T$: option life (years); $p$: weighting factor / risk-neutral up probability (dimensionless); $f_u, f_d$: up and down option payoffs (currency) | 277 |
| (13.3) | `p = \frac{e^{rT} - d}{u - d}` | $p$: weighting factor / risk-neutral up probability (dimensionless); $r$: risk-free rate (per annum, decimal); $T$: option life (years); $u, d$: up and down multipliers (dimensionless) | 277 |
| (13.4) | `E(S_T) = S_0 e^{rT}` | $E(S_T)$: expected stock price at time $T$ (currency); $S_0$: initial stock price (currency); $r$: risk-free rate (per annum, decimal); $T$: time (years) | 278 |
| (13.5) | `f = e^{-r\Delta t}[p f_u + (1 - p) f_d]` | $f$: option price at start of step (currency); $r$: risk-free rate (per annum, decimal); $\Delta t$: time step length (years); $p$: risk-neutral up probability (dimensionless); $f_u, f_d$: option values at up and down nodes (currency) | 282 |
| (13.6) | `p = \frac{e^{r\Delta t} - d}{u - d}` | $p$: risk-neutral up probability (dimensionless); $r$: risk-free rate (per annum, decimal); $\Delta t$: time step length (years); $u, d$: up and down multipliers (dimensionless) | 282 |
| (13.7) | `f_u = e^{-r\Delta t}[p f_{uu} + (1 - p) f_{ud}]` | $f_u$: option value at upper intermediate node (currency); $f_{uu}, f_{ud}$: option payoffs at $S_0 u^2$ and $S_0 u d$ (currency); $r, \Delta t, p$: as above | 282 |
| (13.8) | `f_d = e^{-r\Delta t}[p f_{ud} + (1 - p) f_{dd}]` | $f_d$: option value at lower intermediate node (currency); $f_{ud}, f_{dd}$: option payoffs at $S_0 u d$ and $S_0 d^2$ (currency); $r, \Delta t, p$: as above | 282 |
| (13.9) | `f = e^{-r\Delta t}[p f_u + (1 - p) f_d]` | $f$: initial option price (currency); $f_u, f_d$: intermediate option values (currency); $r, \Delta t, p$: as above | 282 |
| (13.10) | `f = e^{-2r\Delta t}[p^2 f_{uu} + 2p(1 - p) f_{ud} + (1 - p)^2 f_{dd}]` | $f$: initial European option price (currency); $p^2, 2p(1-p), (1-p)^2$: probabilities of upper, middle, and lower final nodes (dimensionless); $f_{uu}, f_{ud}, f_{dd}$: final payoffs (currency); $r$: risk-free rate (per annum, decimal); $\Delta t$: time step length (years) | 282 |
| (13.11) | `p = \frac{e^{r\Delta t} - d}{u - d}` | $p$: risk-neutral up probability (dimensionless); $r$: risk-free rate (per annum, decimal); $\Delta t$: time step length (years); $u, d$: up and down multipliers (dimensionless) | 286 |
| (13.12) | `p(u - 1)^2 + (1 - p)(d - 1)^2 - [p(u - 1) + (1 - p)(d - 1)]^2 = \sigma^2 \Delta t` | $p$: risk-neutral up probability (dimensionless); $u, d$: multipliers (dimensionless); $\sigma$: stock volatility (per annum, decimal); $\Delta t$: time step length (years) | 286 |
| (13.13) | `e^{r\Delta t}(u + d) - ud - e^{2r\Delta t} = \sigma^2 \Delta t` | $r$: risk-free rate (per annum, decimal); $\Delta t$: time step length (years); $u, d$: multipliers (dimensionless); $\sigma$: volatility (per annum, decimal) | 286 |
| (13.14) | `p^* = \frac{e^{\mu\Delta t} - d}{u - d}` | $p^*$: real-world up probability (dimensionless); $\mu$: real-world expected return (per annum, decimal); $\Delta t$: time step length (years); $u, d$: multipliers (dimensionless) | 287 |
| (13.15) | `u = e^{\sigma\sqrt{\Delta t}}` | $u$: up-movement multiplier (dimensionless); $\sigma$: volatility (per annum, decimal); $\Delta t$: time step length (years) | 288 |
| (13.16) | `d = e^{-\sigma\sqrt{\Delta t}}` | $d$: down-movement multiplier (dimensionless); $\sigma$: volatility (per annum, decimal); $\Delta t$: time step length (years) | 288 |
| (13.17) | `p = \frac{a - d}{u - d}` | $p$: risk-neutral up probability (dimensionless); $a$: growth factor (dimensionless); $u, d$: multipliers (dimensionless) | 288 |
| (13.18) | `a = e^{r\Delta t}` | $a$: growth factor per time step (dimensionless); $r$: risk-free rate (per annum, decimal); $\Delta t$: time step length (years) | 288 |
| (13A.1) | `c = e^{-rT}\sum_{j=0}^{n}\frac{n!}{(n-j)!j!}p^j(1-p)^{n-j}\max(S_0 u^j d^{n-j} - K, 0)` | $c$: European call price (currency); $r$: risk-free rate (per annum, decimal); $T$: option life (years); $n$: number of steps (integer); $j$: number of up moves (integer); $p$: risk-neutral up probability (dimensionless); $S_0$: initial stock price (currency); $u, d$: multipliers (dimensionless); $K$: strike price (currency) | 298 |
| (13A.2) | `U_1 = \sum_{j>\alpha}\frac{n!}{(n-j)!j!}p^j(1-p)^{n-j}u^j d^{n-j}` | $U_1$: stock-component binomial sum (dimensionless); $\alpha$: in-the-money threshold $\frac{n}{2} - \frac{\ln(S_0/K)}{2\sigma\sqrt{T/n}}$ (dimensionless); $n, j, p, u, d$: as in (13A.1) | 299 |
| (13A.3) | `U_2 = \sum_{j>\alpha}\frac{n!}{(n-j)!j!}p^j(1-p)^{n-j}` | $U_2$: risk-neutral probability that $j > \alpha$ (dimensionless); $n, j, p, \alpha$: as above | 299 |
| (13A.4) | `c = e^{-rT}(S_0 U_1 - K U_2)` | $c$: European call price (currency); $r, T, S_0, K, U_1, U_2$: as above | 299 |
| (13A.5) | `U_2 = N\left(\frac{np - \alpha}{\sqrt{np(1-p)}}\right)` | $N(\cdot)$: cumulative standard normal distribution function (dimensionless); $U_2, n, p, \alpha$: as above | 299 |
| (13A.6) | `U_2 = N\left(\frac{\ln(S_0/K)}{2\sigma\sqrt{T}\sqrt{p(1-p)}} + \frac{\sqrt{n}(p - \frac{1}{2})}{\sqrt{p(1-p)}}\right)` | $U_2, N(\cdot), S_0, K, \sigma, T, n, p$: as above | 299 |
| (13A.7) | `U_2 = N\left(\frac{\ln(S_0/K) + (r - \sigma^2/2)T}{\sigma\sqrt{T}}\right)` | $U_2$: limiting probability as $n \to \infty$ (dimensionless); $N(\cdot), S_0, K, r, \sigma, T$: as above | 300 |
| (13A.8) | `U_1 = \sum_{j>\alpha}\frac{n!}{(n-j)!j!}(pu)^j[(1-p)d]^{n-j}` | $U_1, n, j, p, u, d, \alpha$: as in (13A.2) | 300 |
| (13A.9) | `p^* = \frac{pu}{pu + (1-p)d}` | $p^*$: transformed up-move probability weight (dimensionless); $p, u, d$: as above | 300 |
| (13A.10) | `U_1 = e^{rT}N\left(\frac{\ln(S_0/K) + (r + \sigma^2/2)T}{\sigma\sqrt{T}}\right)` | $U_1$: limiting sum as $n \to \infty$ (dimensionless); $r, T, N(\cdot), S_0, K, \sigma$: as above | 301 |

---

### Worked examples

#### Example Unnumbered 1 — One-step European call (Section 13.1 & 13.2, Figure 13.1) (p. 274–280)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Initial stock price | $S_0$ | $20 | dollars |
| Up stock price | $S_0 u$ | $22 | dollars |
| Down stock price | $S_0 d$ | $18 | dollars |
| Strike price | $K$ | $21 | dollars |
| Option life | $T$ | 3 months / 0.25 (`3/12`) | months / years |
| Risk-free interest rate | $r$ | 12% (`0.12`) | per annum |
| Up multiplier | $u$ | 1.1 | dimensionless |
| Down multiplier | $d$ | 0.9 | dimensionless |
| Up option payoff | $f_u$ | $1 (`1`) | dollars |
| Down option payoff | $f_d$ | zero (`0`) | dollars |
| Real-world expected stock return (Sec. 13.2) | — | 16% (`0.16`) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Risk-neutral up probability | $p$ | `0.6523` | dimensionless | 4 decimal places |
| Risk-neutral down probability | $1 - p$ | `0.3477` | dimensionless | 4 decimal places |
| Risk-neutral expected option value | — | `0.6523` | dollars | 4 decimal places |
| Option price | $f$ | `0.633` ($0.633) | dollars | 3 decimal places |
| Delta | $\Delta$ | `0.25` | shares per option | 2 decimal places |
| Real-world up probability | $p^*$ | `0.7041` | dimensionless | 4 decimal places |
| Real-world expected payoff | — | `0.7041` | dollars | 4 decimal places |
| Real-world discount rate (fn. 1) | — | `42.58%` (`0.4258`) | per annum | 2 decimal places (%) |

#### Example Unnumbered 2 — Two-step European call (Section 13.3, Figures 13.3–13.5) (p. 280–282)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Initial stock price | $S_0$ | $20 | dollars |
| Up / down move per step | — | 10% (`u = 1.1`, `d = 0.9`) | percent / dimensionless |
| Time step | $\Delta t$ (`T` in text) | 3 months (`0.25`, `3/12`) | months / years |
| Risk-free rate | $r$ | 12% (`0.12`) | per annum |
| Option life | — | 6-month | months |
| Strike price | $K$ | $21 | dollars |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Risk-neutral up probability | $p$ | `0.6523` | dimensionless | 4 decimal places |
| Risk-neutral down probability | $1 - p$ | `0.3477` | dimensionless | 4 decimal places |
| Stock prices at 3 months | — | `22` (B), `18` (C) | dollars | exact |
| Stock prices at 6 months | — | `24.2` (D), `19.8` (E), `16.2` (F) | dollars | 1 decimal place |
| Payoff at node D | $f_{uu}$ | `3.2` | dollars | 1 decimal place |
| Payoffs at nodes E, F | $f_{ud}, f_{dd}$ | `0.0` (zero) | dollars | 1 decimal place / exact |
| Option value at node C | $f_d$ | `0.0` (zero) | dollars | 1 decimal place / exact |
| Option value at node B | $f_u$ | `2.0257` | dollars | 4 decimal places |
| Option price at node A | $f$ | `$1.2823` (`1.2823`) | dollars | 4 decimal places |

#### Example Unnumbered 3 — Two-step European put (Section 13.4, Figure 13.7) (p. 283–284)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Initial stock price | $S_0$ | $50 | dollars |
| Strike price | $K$ | $52 | dollars |
| Option life | — | 2-year | years |
| Time step | $\Delta t$ | 1 year (`1`) | years |
| Up / down move per step | — | 20% (`u = 1.2`, `d = 0.8`) | percent / dimensionless |
| Risk-free rate | $r$ | 5% (`0.05`) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Risk-neutral up probability | $p$ | `0.6282` | dimensionless | 4 decimal places |
| Risk-neutral down probability | $1 - p$ | `0.3718` | dimensionless | 4 decimal places |
| Final stock prices | — | `$72`, `$48`, `$32` | dollars | integer |
| Final put payoffs | $f_{uu}, f_{ud}, f_{dd}$ | `0`, `4`, `20` | dollars | integer |
| Intermediate stock prices (Fig. 13.7) | — | `60`, `40` | dollars | integer |
| Intermediate put values (Fig. 13.7) | $f_u, f_d$ | `1.4147`, `9.4636` | dollars | 4 decimal places |
| European put price | $f$ | `$4.1923` (`4.1923`) | dollars | 4 decimal places |

#### Example Unnumbered 4 — Two-step American put (Section 13.5, Figure 13.8) (p. 284–285)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Same as Figure 13.7 (European put) | — | $S_0 = 50$, $K = 52$, $\Delta t = 1$, $u = 1.2$, $d = 0.8$, $r = 0.05$ | — |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Node B continuation / early exercise | — | `1.4147` / `-8` | dollars | 4 dec. / integer |
| Node B option value | — | `1.4147` | dollars | 4 decimal places |
| Node C continuation / early exercise | — | `9.4636` / `12` | dollars | 4 dec. / integer |
| Node C option value (early exercise) | — | `12` (`12.0`) | dollars | integer / 1 dec. |
| Node A continuation / early exercise | — | `5.0894` / `2` | dollars | 4 dec. / integer |
| American put price at node A | — | `$5.0894` (`5.0894`) | dollars | 4 decimal places |

#### Example Unnumbered 5 — Delta calculations (Section 13.6) (p. 285–286)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Figure 13.1 stock / option values | — | `22` / `1`, `18` / `0` | dollars |
| Figure 13.4 stock / option values | — | Step 1: `22`/`2.0257`, `18`/`0`; Step 2 up: `24.2`/`3.2`, `19.8`/`0`; Step 2 down: `19.8`/`0`, `16.2`/`0` | dollars |
| Figure 13.7 stock / option values | — | Step 1: `60`/`1.4147`, `40`/`9.4636`; Step 2 up: `72`/`0`, `48`/`4`; Step 2 down: `48`/`4`, `32`/`20` | dollars |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Fig. 13.1 delta | $\Delta$ | `0.25` | shares per option | 2 decimal places |
| Fig. 13.4 step 1 delta | $\Delta$ | `0.5064` | shares per option | 4 decimal places |
| Fig. 13.4 step 2 delta (after up / down) | $\Delta$ | `0.7273` / `0` | shares per option | 4 dec. / exact |
| Fig. 13.7 step 1 delta | $\Delta$ | `-0.4024` | shares per option | 4 decimal places |
| Fig. 13.7 step 2 delta (after up / down) | $\Delta$ | `-0.1667` / `-1.0000` | shares per option | 4 decimal places |

#### Example Unnumbered 6 — Two-step American put with volatility (Section 13.8, Figure 13.10) (p. 288)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Initial stock price | $S_0$ | $50 (`50`) | dollars |
| Strike price | $K$ | $52 (`52`) | dollars |
| Risk-free rate | $r$ | 5% (`0.05`) | per annum |
| Option life | — | 2 years | years |
| Time steps / step length | $\Delta t$ | 2 steps / `1` | steps / years |
| Volatility | $\sigma$ | 30% (`0.3`) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Up multiplier | $u$ | `1.3499` | dimensionless | 4 decimal places |
| Down multiplier | $d$ | `0.7408` | dimensionless | 4 decimal places |
| Growth factor | $a$ | `1.0513` | dimensionless | 4 decimal places |
| Risk-neutral up probability (`CHECK:` numerator printed as `1.053` instead of `1.0513`) | $p$ | `0.5097` | dimensionless | 4 decimal places |
| Time 1 nodes (stock / option) | — | `67.49` / `0.93`; `37.04` / `14.96` | dollars | 2 decimal places |
| Time 2 nodes (stock / option) | — | `91.11` / `0`; `50` / `2`; `27.44` / `24.56` | dollars | 2 dec. / integer |
| American put price | — | `7.43` | dollars | 2 decimal places |

#### Example Unnumbered 7 — Five-step version of Figure 13.10 (Section 13.9) (p. 288–289)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Time steps / step length | $\Delta t$ | 5 steps / `2/5 = 0.4` | steps / years |
| Risk-free rate | $r$ | `0.05` | per annum |
| Volatility | $\sigma$ | `0.3` | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Up multiplier | $u$ | `1.2089` | dimensionless | 4 decimal places |
| Down multiplier | $d$ | `0.8272` | dimensionless | 4 decimal places |
| Growth factor | $a$ | `1.0202` | dimensionless | 4 decimal places |
| Risk-neutral up probability | $p$ | `0.5056` | dimensionless | 4 decimal places |

#### Example Unnumbered 8 — DerivaGem calculations (Section 13.10) (p. 289–290)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Stock price, volatility, risk-free rate, time, strike | — | `50`, `30%`, `5%`, `2`, `52` | $, %, %, yrs, $ |
| Tree steps tested | — | `2`, `5`, `500` | steps |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Binomial American (2 steps) | — | `7.428` | dollars | 3 decimal places |
| Binomial American (5 steps) | — | `7.671` | dollars | 3 decimal places |
| Binomial American (500 steps) | — | `7.47` | dollars | 2 decimal places |
| Binomial European (500 steps) | — | `6.76` | dollars | 2 decimal places |
| Black–Scholes European | — | `6.76` | dollars | 2 decimal places |

#### Example 13.1 (p. 291)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Current stock index | — | `810` | index points |
| Volatility | $\sigma$ | `20%` (`0.20`) | per annum |
| Dividend yield | $q$ | `2%` (`0.02`) | per annum |
| Risk-free rate | $r$ | `5%` (`0.05`) | per annum |
| Option type & life | — | European 6-month call | months |
| Strike price | $K$ | `800` | index points |
| Tree steps / step length | $\Delta t$ | two-step / `0.25` | steps / years |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Up multiplier | $u$ | `1.1052` | dimensionless | 4 decimal places |
| Down multiplier | $d$ | `0.9048` | dimensionless | 4 decimal places |
| Growth factor | $a$ | `1.0075` | dimensionless | 4 decimal places |
| Risk-neutral up probability | $p$ | `0.5126` | dimensionless | 4 decimal places |
| Option value (Figure 13.11) | — | `53.39` | index points / currency | 2 decimal places |

#### Example 13.2 (p. 291–292)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Currency value | — | `0.6100` | domestic currency per foreign unit |
| Strike price | $K$ | `0.6000` | domestic currency per foreign unit |
| Risk-free rate (domestic) | $r$ | `5%` (`0.05`) | per annum |
| Volatility | $\sigma$ | `12%` (## Fact register

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (13.1) | `\Delta = \frac{f_u - f_d}{S_0 u - S_0 d}` | $\Delta$: shares held long per short option (dimensionless); $f_u, f_d$: option payoffs in up and down states (currency); $S_0$: initial stock price (currency); $u, d$: up and down multipliers (dimensionless) | 276–277 |
| (13.2) | `f = e^{-rT}[p f_u + (1 - p) f_d]` | $f$: option price at time zero (currency); $r$: continuously compounded risk-free rate (per annum, decimal); $T$: option life (years); $p$: risk-neutral up probability (dimensionless); $f_u, f_d$: up and down payoffs (currency) | 277 |
| (13.3) | `p = \frac{e^{rT} - d}{u - d}` | $p$: risk-neutral up probability (dimensionless); $r$: risk-free rate (per annum, decimal); $T$: option life (years); $u, d$: up and down multipliers (dimensionless) | 277 |
| (13.4) | `E(S_T) = S_0 e^{rT}` | $E(S_T)$: expected stock price at time $T$ (currency); $S_0$: initial stock price (currency); $r$: risk-free rate (per annum, decimal); $T$: time (years) | 278 |
| (13.5) | `f = e^{-r\Delta t}[p f_u + (1 - p) f_d]` | $f$: option price at start of step (currency); $r$: risk-free rate (per annum, decimal); $\Delta t$: time step length (years); $p$: risk-neutral up probability (dimensionless); $f_u, f_d$: option values at up/down nodes (currency) | 282 |
| (13.6) | `p = \frac{e^{r\Delta t} - d}{u - d}` | $p$: risk-neutral up probability (dimensionless); $r$: risk-free rate (per annum, decimal); $\Delta t$: time step length (years); $u, d$: up and down multipliers (dimensionless) | 282 |
| (13.7) | `f_u = e^{-r\Delta t}[p f_{uu} + (1 - p) f_{ud}]` | $f_u$: upper intermediate option value (currency); $f_{uu}, f_{ud}$: final payoffs at $S_0 u^2$ and $S_0 ud$ (currency); $r, \Delta t, p$: as above | 282 |
| (13.8) | `f_d = e^{-r\Delta t}[p f_{ud} + (1 - p) f_{dd}]` | $f_d$: lower intermediate option value (currency); $f_{ud}, f_{dd}$: final payoffs at $S_0 ud$ and $S_0 d^2$ (currency); $r, \Delta t, p$: as above | 282 |
| (13.9) | `f = e^{-r\Delta t}[p f_u + (1 - p) f_d]` | $f$: initial option price (currency); $f_u, f_d$: intermediate option values (currency); $r, \Delta t, p$: as above | 282 |
| (13.10) | `f = e^{-2r\Delta t}[p^2 f_{uu} + 2p(1 - p) f_{ud} + (1 - p)^2 f_{dd}]` | $f$: initial European option price (currency); $p^2, 2p(1-p), (1-p)^2$: final node probabilities (dimensionless); $f_{uu}, f_{ud}, f_{dd}$: final payoffs (currency); $r, \Delta t$: as above | 282 |
| (13.11) | `p = \frac{e^{r\Delta t} - d}{u - d}` | $p$: risk-neutral up probability (dimensionless); $r$: risk-free rate (per annum, decimal); $\Delta t$: step length (years); $u, d$: multipliers (dimensionless) | 286 |
| (13.12) | `p(u - 1)^2 + (1 - p)(d - 1)^2 - [p(u - 1) + (1 - p)(d - 1)]^2 = \sigma^2 \Delta t` | $p$: risk-neutral up probability (dimensionless); $u, d$: multipliers (dimensionless); $\sigma$: volatility (per annum, decimal); $\Delta t$: step length (years) | 286 |
| (13.13) | `e^{r\Delta t}(u + d) - ud - e^{2r\Delta t} = \sigma^2 \Delta t` | $r$: risk-free rate (per annum, decimal); $\Delta t$: step length (years); $u, d$: multipliers (dimensionless); $\sigma$: volatility (per annum, decimal) | 286 |
| (13.14) | `p^* = \frac{e^{\mu\Delta t} - d}{u - d}` | $p^*$: real-world up probability (dimensionless); $\mu$: real-world expected return (per annum, decimal); $\Delta t$: step length (years); $u, d$: multipliers (dimensionless) | 287 |
| (13.15) | `u = e^{\sigma\sqrt{\Delta t}}` | $u$: up multiplier (dimensionless); $\sigma$: volatility (per annum, decimal); $\Delta t$: step length (years) | 288 |
| (13.16) | `d = e^{-\sigma\sqrt{\Delta t}}` | $d$: down multiplier (dimensionless); $\sigma$: volatility (per annum, decimal); $\Delta t$: step length (years) | 288 |
| (13.17) | `p = \frac{a - d}{u - d}` | $p$: risk-neutral up probability (dimensionless); $a$: growth factor (dimensionless); $u, d$: multipliers (dimensionless) | 288 |
| (13.18) | `a = e^{r\Delta t}` | $a$: growth factor per step (dimensionless); $r$: risk-free rate (per annum, decimal); $\Delta t$: step length (years) | 288 |
| (13A.1) | `c = e^{-rT}\sum_{j=0}^{n}\frac{n!}{(n-j)!j!}p^j(1-p)^{n-j}\max(S_0 u^j d^{n-j} - K, 0)` | $c$: European call price (currency); $r$: risk-free rate (per annum, decimal); $T$: life (years); $n$: steps (integer); $j$: up moves (integer); $p$: up probability (dimensionless); $S_0$: initial stock price (currency); $u, d$: multipliers (dimensionless); $K$: strike (currency) | 298 |
| (13A.2) | `U_1 = \sum_{j>\alpha}\frac{n!}{(n-j)!j!}p^j(1-p)^{n-j}u^j d^{n-j}` | $U_1$: stock-component sum (dimensionless); $\alpha = \frac{n}{2} - \frac{\ln(S_0/K)}{2\sigma\sqrt{T/n}}$ (dimensionless); $n, j, p, u, d$: as in (13A.1) | 299 |
| (13A.3) | `U_2 = \sum_{j>\alpha}\frac{n!}{(n-j)!j!}p^j(1-p)^{n-j}` | $U_2$: risk-neutral probability that $j > \alpha$ (dimensionless); $n, j, p, \alpha$: as above | 299 |
| (13A.4) | `c = e^{-rT}(S_0 U_1 - K U_2)` | $c$: European call price (currency); $r, T, S_0, K, U_1, U_2$: as above | 299 |
| (13A.5) | `U_2 = N\left(\frac{np - \alpha}{\sqrt{np(1-p)}}\right)` | $N(\cdot)$: standard normal CDF (dimensionless); $U_2, n, p, \alpha$: as above | 299 |
| (13A.6) | `U_2 = N\left(\frac{\ln(S_0/K)}{2\sigma\sqrt{T}\sqrt{p(1-p)}} + \frac{\sqrt{n}(p - \frac{1}{2})}{\sqrt{p(1-p)}}\right)` | $U_2, N(\cdot), S_0, K, \sigma, T, n, p$: as above | 299 |
| (13A.7) | `U_2 = N\left(\frac{\ln(S_0/K) + (r - \sigma^2/2)T}{\sigma\sqrt{T}}\right)` | $U_2$: limiting probability as $n \to \infty$ (dimensionless); $N(\cdot), S_0, K, r, \sigma, T$: as above | 300 |
| (13A.8) | `U_1 = \sum_{j>\alpha}\frac{n!}{(n-j)!j!}(pu)^j[(1-p)d]^{n-j}` | $U_1, n, j, p, u, d, \alpha$: as in (13A.2) | 300 |
| (13A.9) | `p^* = \frac{pu}{pu + (1-p)d}` | $p^*$: transformed up-move probability weight (dimensionless); $p, u, d$: as above | 300 |
| (13A.10) | `U_1 = e^{rT}N\left(\frac{\ln(S_0/K) + (r + \sigma^2/2)T}{\sigma\sqrt{T}}\right)` | $U_1$: limiting sum as $n \to \infty$ (dimensionless); $r, T, N(\cdot), S_0, K, \sigma$: as above | 301 |

---

### Worked examples

#### Example Unnumbered 1 — One-step European call, Sec. 13.1 & 13.2, Fig. 13.1 (p. 274–280)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Initial stock price | $S_0$ | `$20` | dollars |
| Up / down stock prices | $S_0 u, S_0 d$ | `$22`, `$18` | dollars |
| Strike price | $K$ | `$21` | dollars |
| Option life | $T$ | `3 months` / `0.25` (`3/12`) | months / years |
| Risk-free rate | $r$ | `12%` (`0.12`) | per annum |
| Multipliers | $u, d$ | `1.1`, `0.9` | dimensionless |
| Up / down payoffs | $f_u, f_d$ | `$1` (`1`), zero (`0`) | dollars |
| Real-world expected return (Sec. 13.2) | — | `16%` (`0.16`) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Risk-neutral probabilities | $p, 1-p$ | `0.6523`, `0.3477` | dimensionless | 4 decimal places |
| Risk-neutral expected payoff | — | `0.6523` | dollars | 4 decimal places |
| Option price | $f$ | `0.633` (`$0.633`) | dollars | 3 decimal places |
| Delta (Sec. 13.1 & 13.6) | $\Delta$ | `0.25` | shares per option | 2 decimal places |
| Real-world up probability | $p^*$ | `0.7041` | dimensionless | 4 decimal places |
| Real-world expected payoff | — | `0.7041` | dollars | 4 decimal places |
| Real-world discount rate (fn. 1) | — | `42.58%` (`0.4258`) | per annum | 2 decimal places (%) |

#### Example Unnumbered 2 — Two-step European call, Sec. 13.3, Figs. 13.3–13.5 (p. 280–282)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Initial stock price | $S_0$ | `$20` | dollars |
| Step move | — | `10%` (`u = 1.1`, `d = 0.9`) | percent / dimensionless |
| Step length / life | $\Delta t$ (`T` in text) | `3 months` (`0.25`, `3/12`) / `6-month` | months / years |
| Risk-free rate | $r$ | `12%` (`0.12`) | per annum |
| Strike price | $K$ | `$21` | dollars |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Risk-neutral probabilities | $p, 1-p$ | `0.6523`, `0.3477` | dimensionless | 4 decimal places |
| Stock prices at 3 months | — | `22` (B), `18` (C) | dollars | exact |
| Stock prices at 6 months | — | `24.2` (D), `19.8` (E), `16.2` (F) | dollars | 1 decimal place |
| Payoffs at D, E, F | $f_{uu}, f_{ud}, f_{dd}$ | `3.2` (D), `0.0` / zero (E, F) | dollars | 1 dec. / exact |
| Option values at B, C | $f_u, f_d$ | `2.0257` (B), `0.0` / zero (C) | dollars | 4 dec. / 1 dec. |
| Option price at A | $f$ | `$1.2823` (`1.2823`) | dollars | 4 decimal places |

#### Example Unnumbered 3 — Two-step European put, Sec. 13.4, Fig. 13.7 (p. 283–284)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Initial stock price | $S_0$ | `$50` | dollars |
| Strike price | $K$ | `$52` | dollars |
| Life / step length | $\Delta t$ | `2-year` / `1` year | years |
| Step move | — | `20%` (`u = 1.2`, `d = 0.8`) | percent / dimensionless |
| Risk-free rate | $r$ | `5%` (`0.05`) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Risk-neutral probabilities | $p, 1-p$ | `0.6282`, `0.3718` | dimensionless | 4 decimal places |
| Final stock prices | — | `$72`, `$48`, `$32` | dollars | integer |
| Final put payoffs | $f_{uu}, f_{ud}, f_{dd}$ | `0`, `4`, `20` | dollars | integer |
| Intermediate nodes (stock / put) | — | `60` / `1.4147`; `40` / `9.4636` | dollars | integer / 4 dec. |
| European put price | $f$ | `$4.1923` (`4.1923`) | dollars | 4 decimal places |

#### Example Unnumbered 4 — Two-step American put, Sec. 13.5, Fig. 13.8 (p. 284–285)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Same as Figure 13.7 | — | $S_0 = 50, K = 52, \Delta t = 1, u = 1.2, d = 0.8, r = 0.05$ | — |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Node B (cont. / early ex. / value) | — | `1.4147` / `-8` / `1.4147` | dollars | 4 dec. / integer |
| Node C (cont. / early ex. / value) | — | `9.4636` / `12` / `12` (`12.0`) | dollars | 4 dec. / integer / 1 dec. |
| Node A (cont. / early ex. / value) | — | `5.0894` / `2` / `$5.0894` | dollars | 4 dec. / integer |

#### Example Unnumbered 5 — Delta calculations, Sec. 13.6 (p. 285–286)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Figs. 13.1, 13.4, 13.7 node values | — | As printed in Examples 1–3 above | dollars |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Fig. 13.1 delta | $\Delta$ | `0.25` | shares per option | 2 decimal places |
| Fig. 13.4 deltas (step 1; step 2 up/down) | $\Delta$ | `0.5064`; `0.7273`, `0` | shares per option | 4 dec.; 4 dec., exact |
| Fig. 13.7 deltas (step 1; step 2 up/down) | $\Delta$ | `-0.4024`; `-0.1667`, `-1.0000` | shares per option | 4 decimal places |

#### Example Unnumbered 6 — Two-step American put with volatility, Sec. 13.8, Fig. 13.10 (p. 288)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Stock / strike price | $S_0, K$ | `$50` (`50`), `$52` (`52`) | dollars |
| Risk-free rate | $r$ | `5%` (`0.05`) | per annum |
| Life / steps / step length | $\Delta t$ | `2 years` / `two` / `1` | years / steps / years |
| Volatility | $\sigma$ | `30%` (`0.3`) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Tree parameters | $u, d, a$ | `1.3499`, `0.7408`, `1.0513` | dimensionless | 4 decimal places |
| Risk-neutral up prob. (`CHECK:` numerator printed `1.053`) | $p$ | `0.5097` | dimensionless | 4 decimal places |
| Time 1 nodes (stock / option) | — | `67.49` / `0.93`; `37.04` / `14.96` | dollars | 2 decimal places |
| Time 2 nodes (stock / option) | — | `91.11` / `0`; `50` / `2`; `27.44` / `24.56` | dollars | 2 dec. / integer |
| American put price | — | `7.43` | dollars | 2 decimal places |

#### Example Unnumbered 7 — Five-step version of Fig. 13.10, Sec. 13.9 (p. 288–289)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Steps / step length | $\Delta t$ | `five` / `2/5 = 0.4` | steps / years |
| Risk-free rate / volatility | $r, \sigma$ | `0.05`, `0.3` | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Tree parameters | $u, d, a, p$ | `1.2089`, `0.8272`, `1.0202`, `0.5056` | dimensionless | 4 decimal places |

#### Example Unnumbered 8 — DerivaGem calculations, Sec. 13.10 (p. 289–290)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Stock, volatility, rate, time, strike | — | `50`, `30%`, `5%`, `2`, `52` | $, %, %, yrs, $ |
| Tree steps | — | `2`, `5`, `500` | steps |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Binomial American (2 / 5 / 500 steps) | — | `7.428` / `7.671` / `7.47` | dollars | 3 dec. / 3 dec. / 2 dec. |
| Binomial European (500 steps) / Black–Scholes | — | `6.76` / `6.76` | dollars | 2 decimal places |

#### Example 13.1 (p. 291)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Stock index / strike | $K$ | `810` / `800` | index points |
| Volatility / dividend yield / rate | $\sigma, q, r$ | `20%`, `2%`, `5%` | per annum |
| Option / steps / step length | $\Delta t$ | European 6-month call / two-step / `0.25` | — / years |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Tree parameters | $u, d, a, p$ | `1.1052`, `0.9048`, `1.0075`, `0.5126` | dimensionless | 4 decimal places |
| Option value (Figure 13.11) | — | `53.39` | index points / currency | 2 decimal places |

#### Example 13.2 (p. 291–292)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Currency value / strike | $K$ | `0.6100` / `0.6000` | domestic per foreign unit |
| Domestic rate / foreign rate / volatility | $r, r_f, \sigma$ | `5%`, `7%`, `12%` | per annum |
| Option / steps / step length | $\Delta t$ | American 3-month call / three-step / `0.08333` | — / years |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Tree parameters | $u, d, a, p$ | `1.0352`, `0.9660`, `0.9983`, `0.4673` | dimensionless | 4 decimal places |
| Option value (Figure 13.12) | — | `0.019` | domestic currency | 3 decimal places |

#### Example 13.3 (p. 293)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Futures price / strike | $F_0, K$ | `31` / `30` | currency / points |
| Volatility / risk-free rate | $\sigma, r$ | `30%`, `5%` | per annum |
| Option / steps / step length | $\Delta t$ | 9-month American put / three-step / `0.25` | — / years |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Tree parameters | $u, d, a, p$ | `1.1618`, `0.8607`, `1`, `0.4626` | dimensionless | 4 dec. (`a` exact) |
| Option value (Figure 13.13) | — | `2.84` | currency | 2 decimal places |

---

### Tables

None in Chapter 13.

---

### Other numeric facts

| Fact | Value as printed | Book page |
|---|---|---|
| Publication year of Cox, Ross, and Rubinstein paper | `1979` | 274, 286 |
| Scaled portfolio in Section 13.1 | `400` options shorted, `100` shares (`0.25` shares/option) | 275–276 |
| One-step riskless portfolio terminal value, PV, and stock cost | `4.5`, `4.367`, `5 - f` | 275 |
| Arbitrary up-move probabilities compared in §13.1 | `0.5` and `0.9` | 277 |
| Practical binomial tree steps, terminal nodes, and implicit paths | `30 or more` time steps, `31` terminal prices, `2^{30}` (`about 1 billion`) paths | 288 |
| DerivaGem version, display limit, and calculation limit | `DerivaGem 3.00`; display `up to 10 steps`; calculate `up to 500 steps` | 289–290 |
| Limiting values in Appendix as $n \to \infty$ | $p(1-p) \to \frac{1}{4}$; $p^*(1-p^*) \to \frac{1}{4}$; $\sqrt{n}(p - \frac{1}{2}) \to \frac{(r - \sigma^2/2)\sqrt{T}}{2\sigma}$; $\sqrt{n}(p^* - \frac{1}{2}) \to \frac{(r + \sigma^2/2)\sqrt{T}}{2\sigma}$ | 300–301 |
| Practice Questions / Further Questions numbering & Question 13.27 discount rates | Questions `13.1`–`13.18` and `13.19`–`13.29`; call `42.6%`, put `-52.5%` [368–377] | 295–297 |

