### Scene 1: Pose the chapter's big question with a concrete option-pricing dilemma
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Stock price today: `$20`
2. Stock price in `3 months`: `$22` (up) or `$18` (down)
3. European call option: strike price `$21`, expires in `3 months`
4. Question: What is the option's fair price today?
SAY: Suppose a stock trades at 20 dollars today. [SHOW 1] In 3 months, we know it will be either 22 dollars or 18 dollars. [SHOW 2] Now consider a European call option giving you the right to buy that stock for 21 dollars in 3 months. If the stock hits 22 dollars, the option pays 1 dollar; if it drops to 18 dollars, the option pays 0. [SHOW 3] How can we find the fair price for this option today, without even knowing how likely the stock is to rise or fall? [SHOW 4]
SOURCE: [Book §13.1, p. 274]

---

## 13.1 A one-step binomial model and a no-arbitrage argument

### Scene 2: Introduce the chapter roadmap and the one-step binomial model
TEMPLATE: roadmap
DEFINES: binomial tree, random walk
SHOW:
1. Chapter 13 Roadmap: 1-step tree -> Risk-neutral valuation -> Multi-step trees
2. `binomial tree`: diagram of possible stock price paths over an option's life
3. `random walk`: stock moves up or down by a percentage amount each step
SAY: To answer that question, [SHOW 1] we will start with a 1-step model, uncover risk-neutral valuation, and later scale up to multi-step trees. [SHOW 2] Our core tool is a binomial tree, a diagram mapping the possible paths a stock price might follow over an option's life. [SHOW 3] It assumes the stock follows a random walk, moving up or down by a fixed percentage in each time step. Let us see how this solves our 20-dollar stock puzzle.
SOURCE: [Book Ch. 13, p. 274]

### Scene 3: Build a riskless portfolio in the \$20 stock example
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Figure 13.1: `$20` -> `$22` (`$1` option) or `$18` (`$0` option)
2. Portfolio: Long `0.25` shares, Short `1` option (or buy `100` shares, sell `400` options)
3. Up outcome (`$22`): `22 * 0.25 - 1 = 4.5`
4. Down outcome (`$18`): `18 * 0.25 = 4.5`
SAY: Look at our 20-dollar stock again. [SHOW 1] Instead of guessing whether it rises to 22 dollars or falls to 18 dollars, [SHOW 2] we combine 0.25 shares of the stock with 1 short call option—or, in whole shares, buy 100 shares and sell 400 options. [SHOW 3] If the stock rises to 22 dollars, 0.25 shares are worth 5.50 dollars minus the 1-dollar option payout, leaving 4.5. [SHOW 4] If the stock falls to 18 dollars, the option expires worthless and 0.25 shares are still worth 4.5. Either way, the portfolio ends at 4.5 with zero risk.
SOURCE: [Book §13.1, pp. 274–276]

### Scene 4: Price the option by discounting the riskless portfolio
TEMPLATE: worked_example
DEFINES: arbitrage opportunities, f
SHOW:
1. `arbitrage opportunities`: riskless profits above the risk-free rate
2. Risk-free rate: `12%` per annum; Present value of `4.5`:
```latex
4.5 e^{-0.12 \times 3/12} = 4.367
```
3. Today's portfolio cost (`f` = option price):
```latex
20 \times 0.25 - f = 5 - f
```
4. Solve for `f`:
```latex
5 - f = 4.367 \implies f = 0.633
```
SAY: [SHOW 1] If there are no arbitrage opportunities in the market, a completely riskless portfolio must earn the risk-free interest rate. [SHOW 2] With a 12% annual risk-free rate over 3 months, we discount 4.5 back to today, giving a present value of 4.367. [SHOW 3] Today, buying 0.25 shares at 20 dollars and selling 1 option at price f costs 5 minus f. [SHOW 4] Setting 5 minus f equal to 4.367 tells us the option price f must be 0.633 dollars. Any other price would let traders lock in riskless profit.
SOURCE: [Book §13.1, pp. 275–276]

### Scene 5: Define delta and derive the general one-step formula
TEMPLATE: formula_derivation
DEFINES: S_0, u, d, T, f_u, f_d, delta (\Delta), r, p
SHOW:
1. General tree: `S_0` moves over time `T` to `S_0 u` (`f_u`) or `S_0 d` (`f_d`)
2. `delta` (`\Delta`): shares held per option sold to make the portfolio riskless
3. Equation `(13.1)`:
```latex
\Delta = \frac{f_u - f_d}{S_0 u - S_0 d} \quad (13.1)
```
4. Equations `(13.2)` and `(13.3)` (`r` = risk-free rate):
```latex
f = e^{-rT}[p f_u + (1 - p) f_d] \quad (13.2)
```
```latex
p = \frac{e^{rT} - d}{u - d} \quad (13.3)
```
SAY: Let us generalize this. [SHOW 1] Suppose a stock starts at S_0 and over time T moves either up to S_0 times u with option payoff f_u, or down to S_0 times d with payoff f_d. [SHOW 2] We buy delta shares for each option sold so both outcomes match. [SHOW 3] Solving that equality gives Equation 13.1: delta equals the change in option value divided by the change in stock price. [SHOW 4] Discounting the riskless payoff at the risk-free rate r yields Equation 13.2, where the option price is a weighted average of f_u and f_d discounted back, with weight p defined in Equation 13.3.
SOURCE: [Book §13.1, pp. 276–277]

### Scene 6: Verify the general formula on the \$20 numerical example
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Inputs: `u = 1.1`, `d = 0.9`, `r = 0.12`, `T = 0.25`, `f_u = 1`, `f_d = 0`
2. Equation `(13.3)` line by line:
```latex
p = \frac{e^{rT} - d}{u - d} = \frac{e^{0.12 \times 3/12} - 0.9}{1.1 - 0.9} = 0.6523
```
3. Equation `(13.2)` line by line:
```latex
f = e^{-rT}[p f_u + (1 - p) f_d] = e^{-0.12 \times 0.25}(0.6523 \times 1 + 0.3477 \times 0) = 0.633
```
SAY: Let us plug our 20-dollar example into those general formulas. [SHOW 1] A move to 22 or 18 means u is 1.1 and d is 0.9, with r equal to 0.12, T equal to 0.25 years, f_u equal to 1, and f_d equal to 0. [SHOW 2] In Equation 13.3, we subtract 0.9 from the 3-month risk-free growth factor and divide by 1.1 minus 0.9, giving p equals 0.6523. [SHOW 3] Putting p into Equation 13.2 weights the 1-dollar payoff by 0.6523 and discounts for 0.25 years at 0.12, giving 0.633—the exact same answer.
SOURCE: [Book §13.1, p. 277]

### Scene 7: Address the misconception about the stock's expected return and probabilities
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: Higher chance of stock rising -> higher call option price
2. Reality: Option price is `0.633` whether up probability is `0.5` or `0.9`
3. Why: Stock price `S_0` already reflects future probabilities; we price the option relative to `S_0`
SAY: [SHOW 1] Here is a classic trap: surely if the stock's chance of rising jumps from 0.5 to 0.9, the call option must become more valuable? [SHOW 2] Surprisingly, no—the formula gives the exact same price of 0.633 whether the up probability is 0.5 or 0.9. [SHOW 3] That is because we are not pricing the option in isolation; we are pricing it relative to the current stock price S_0. The market's beliefs about future probabilities are already baked into S_0, so we do not count them twice.
SOURCE: [Book §13.1, pp. 277–278]

---

## 13.2 Risk-neutral valuation

### Scene 8: Link no-arbitrage pricing to the risk-neutral valuation principle
TEMPLATE: roadmap
DEFINES: risk-neutral, risk-neutral world, risk-neutral valuation
SHOW:
1. Link from 13.1: Real-world probabilities never appeared in Equation `(13.2)`
2. `risk-neutral`: investors do not require extra expected return for taking risk
3. `risk-neutral valuation`: assuming a `risk-neutral world` gives the right option price for our real world too
SAY: [SHOW 1] Notice that in Section 13.1, the real-world probability of the stock rising never appeared in our formula. [SHOW 2] That leads to one of the most powerful ideas in finance. Imagine a world where investors are risk-neutral—meaning they do not demand extra expected return to compensate for risk. [SHOW 3] Risk-neutral valuation states that pricing a derivative as if we lived in a risk-neutral world gives the exact right price for the real world too, freeing us from having to guess investors' risk preferences.
SOURCE: [Book §13.2, p. 278]

### Scene 9: Interpret p as the risk-neutral probability and verify expected stock growth
TEMPLATE: formula_derivation
DEFINES: E(S_T)
SHOW:
1. Risk-neutral world rules: expected return on all investments = `r`; discount rate = `r`
2. Expected stock price `E(S_T)` at time `T`:
```latex
E(S_T) = p S_0 u + (1 - p) S_0 d = p S_0 (u - d) + S_0 d
```
3. Substitute `p = (e^{rT} - d)/(u - d)` -> Equation `(13.4)`:
```latex
E(S_T) = S_0 e^{rT} \quad (13.4)
```
SAY: [SHOW 1] In a risk-neutral world, every investment has an expected return equal to the risk-free rate r, and every expected payoff is discounted at r. That means we can treat p as the probability of an up move in a risk-neutral world. [SHOW 2] To check this, write the expected future stock price E of S_T as p times S_0 u plus 1 minus p times S_0 d. [SHOW 3] When we substitute p from Equation 13.3, the u and d terms cancel out, leaving Equation 13.4: the stock grows on average at the risk-free rate r.
SOURCE: [Book §13.2, pp. 278–279]

### Scene 10: Revisit the \$20 call example using risk-neutral valuation
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Find `p` so expected stock price grows at `12%`:
```latex
22p + 18(1 - p) = 20 e^{0.12 \times 3/12} \implies 4p = 20 e^{0.12 \times 3/12} - 18 \implies p = 0.6523
```
2. Expected option payoff in risk-neutral world:
```latex
0.6523 \times 1 + 0.3477 \times 0 = 0.6523
```
3. Discount at `12%`:
```latex
0.6523 e^{-0.12 \times 3/12} = 0.633
```
SAY: Let us re-solve our 20-dollar call option using risk-neutral valuation. [SHOW 1] First, we find the risk-neutral probability p that makes the expected stock price grow at 12%: 22 p plus 18 times 1 minus p equals 20 grown for 3 months at 12%, which gives p equals 0.6523. [SHOW 2] Next, we compute the option's expected payoff: 0.6523 times 1 plus 0.3477 times 0 equals 0.6523. [SHOW 3] Finally, we discount 0.6523 back 3 months at the 12% risk-free rate, giving 0.633 dollars—identical to our no-arbitrage result.
SOURCE: [Book §13.2, p. 279]

### Scene 11: Contrast real-world and risk-neutral probabilities and discount rates
TEMPLATE: comparison_table
DEFINES: p^*
SHOW:
1. `p^*`: probability of an up movement in the real world
2. Comparison table:
| Feature | Risk-neutral world | Real world (`16%` stock return) |
|---|---|---|
| Up probability | `p = 0.6523` | `p^* = 0.7041` |
| Expected payoff | `0.6523` | `0.7041` |
| Discount rate | `12%` (known) | `42.58%` (unknown in advance) |
| Option price | `$0.633` | `$0.633` |
SAY: [SHOW 1] Be careful not to confuse p with the real-world up probability, which we call p-star. [SHOW 2] Suppose in the real world investors expect a 16% return on the stock. Solving 22 p-star plus 18 times 1 minus p-star equals 20 grown at 16% gives p-star equals 0.7041, and a higher expected payoff of 0.7041. So why not use p-star? Because an option is riskier than the stock, so its real-world discount rate—actually 42.58% here—is higher than 16% and unknown in advance. Risk-neutral valuation solves this because the discount rate is always 12%.
SOURCE: [Book §13.2, pp. 279–280]

### Scene 12: Recap how no-arbitrage and risk-neutral valuation work together
TEMPLATE: recap
DEFINES: none
SHOW:
1. Path 1 (No-arbitrage): Hedge with `\Delta` shares -> earn risk-free rate `r`
2. Path 2 (Risk-neutral): Find `p` so stock earns `r` -> discount expected payoff at `r`
3. Both give `$0.633`; Next: Two-step trees (Section 13.3)
SAY: [SHOW 1] We now have two equivalent ways to price a one-step option. Using no-arbitrage, we hold delta shares against one short option to build a riskless portfolio earning the risk-free rate r. [SHOW 2] Using risk-neutral valuation, we find the risk-neutral probability p that makes the stock grow at r, then discount the expected option payoff at r. [SHOW 3] Both paths give 0.633 dollars. Next, in Section 13.3, we extend this machinery to two-step binomial trees.
SOURCE: [Book §13.2, pp. 278–280]

## 13.3 Two-step binomial trees

### Scene 13: Link one-step pricing to two-step binomial trees
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Previous: 1-step tree (`3 months`, `$0.633`)
2. Next: 2-step tree (`6 months`, two `3-month` steps)
3. Core idea: Work backward from the final payoffs one step at a time
SAY: In Section 13.2, we priced a 3-month call option using a 1-step tree and got 0.633 dollars. [SHOW 1] Now we extend that exact machinery to a 2-step binomial tree covering 6 months in two 3-month steps. [SHOW 2] Instead of jumping straight from expiration to today, we will calculate the final payoffs first and work backward through the tree one step at a time. [SHOW 3] Let us see how this works with our 20-dollar stock.
SOURCE: [Book §13.3, p. 280]

### Scene 14: Build the two-step stock price tree and final option payoffs
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Initial stock price: `$20` (node A); step length: `3 months`; up/down move: `10%` (`u = 1.1`, `d = 0.9`)
2. Month `3`: `$22` (node B) or `$18` (node C)
3. Month `6`: `$24.2` (node D), `$19.8` (node E), `$16.2` (node F)
4. `6-month` European call payoffs (`$21` strike): D = `3.2` (`24.2 - 21`), E = `0.0`, F = `0.0`
SAY: Suppose the stock starts at 20 dollars at node A, and in each 3-month step it can rise by 10% or fall by 10%. [SHOW 1] After 3 months, the stock is either 22 dollars at node B or 18 dollars at node C. [SHOW 2] After 6 months, it reaches 24.2 at node D, 19.8 at node E, or 16.2 at node F. [SHOW 3] [SHOW 4] For a 6-month European call with a 21-dollar strike price, only node D finishes in the money, paying 3.2, while nodes E and F pay 0.
SOURCE: [Book §13.3, pp. 280–281]

### Scene 15: Roll backward to find the option values at nodes C, B, and A
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Node C (`$18`): leads to E (`0.0`) or F (`0.0`) -> option value = `0.0`
2. Node B (`$22`, `r = 0.12`, `T = 0.25`, `p = 0.6523`):
```latex
f_B = e^{-rT}[p f_u + (1 - p) f_d]
```
3. Substitute into node B:
```latex
f_B = e^{-0.12 \times 3/12}(0.6523 \times 3.2 + 0.3477 \times 0) = 2.0257
```
4. Node A (`$20`):
```latex
f_A = e^{-0.12 \times 3/12}(0.6523 \times 2.0257 + 0.3477 \times 0) = 1.2823
```
SAY: Now we work backward. [SHOW 1] At node C, both branches lead to 0 at expiration, so the option at node C is worth 0. [SHOW 2] At node B, we treat the upper branch as its own 1-step tree with a 12% risk-free rate and a 0.6523 up probability. [SHOW 3] Weighting 3.2 by 0.6523 and 0 by 0.3477, then discounting for 3 months at 12%, gives 2.0257 at node B. [SHOW 4] Finally, rolling back to node A weights 2.0257 at B and 0 at C, discounting again for 3 months to give 1.2823 dollars today.
SOURCE: [Book §13.3, pp. 280–281]

### Scene 16: Generalize the two-step tree formulas
TEMPLATE: formula_derivation
DEFINES: \Delta t, f_{uu}, f_{ud}, f_{dd}
SHOW:
1. `\Delta t`: length of one time step in years; `f_{uu}`, `f_{ud}`, `f_{dd}`: final payoffs at `S_0 u^2`, `S_0 u d`, `S_0 d^2`
2. Equations `(13.5)` and `(13.6)` (replacing `T` with `\Delta t`):
```latex
f = e^{-r\Delta t}[p f_u + (1 - p) f_d] \quad (13.5)
```
```latex
p = \frac{e^{r\Delta t} - d}{u - d} \quad (13.6)
```
3. Intermediate nodes, Equations `(13.7)`–`(13.9)`:
```latex
f_u = e^{-r\Delta t}[p f_{uu} + (1 - p) f_{ud}] \quad (13.7), \qquad f_d = e^{-r\Delta t}[p f_{ud} + (1 - p) f_{dd}] \quad (13.8)
```
```latex
f = e^{-r\Delta t}[p f_u + (1 - p) f_d] \quad (13.9)
```
4. Combined 2-step formula, Equation `(13.10)`:
```latex
f = e^{-2r\Delta t}[p^2 f_{uu} + 2p(1 - p) f_{ud} + (1 - p)^2 f_{dd}] \quad (13.10)
```
SAY: Let us write this generally. [SHOW 1] Call the length of each step delta-t years, and label the three final payoffs f-u-u, f-u-d, and f-d-d. [SHOW 2] Replacing T with delta-t turns our 1-step pricing and probability rules into Equations 13.5 and 13.6. [SHOW 3] Applying Equation 13.5 to the upper and lower branches gives Equations 13.7 and 13.8, and rolling those into today gives Equation 13.9. [SHOW 4] Substituting them together yields Equation 13.10: the initial option price equals the risk-neutral expected final payoff, weighted by the node probabilities p squared, 2 p times 1 minus p, and 1 minus p squared, discounted back two steps.
SOURCE: [Book §13.3, pp. 281–282]

### Scene 17: Clarify the misconception about time step length and probability p
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: You must recalculate a new `p` at every node, or use total option life `T` in `p`
2. Reality: When `u`, `d`, and `\Delta t` are constant across the tree, `p` is identical at every node
3. Rule: Always use the single-step length `\Delta t` in Equation `(13.6)`
SAY: [SHOW 1] Beginners often think they need to recalculate a brand-new risk-neutral probability p at every node, or accidentally plug the option's total life into the probability formula. [SHOW 2] In fact, when the up and down multipliers and step lengths are the same across the tree, Equation 13.6 gives the exact same probability p at every single node. [SHOW 3] Just remember to use the single-step duration delta-t, not the total maturity of the option.
SOURCE: [Book §13.3, pp. 281–282]

---

## 13.4 A put example

### Scene 18: Connect two-step call pricing to European put options
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Link from 13.3: Equations `(13.5)`, `(13.6)`, and `(13.10)` work for any European payoff
2. Section 13.4: Apply the 2-step tree to a `2-year` European put option
SAY: [SHOW 1] The two-step formulas we just derived in Section 13.3—Equations 13.5, 13.6, and 13.10—do not care whether the final payoff comes from a call or a put. [SHOW 2] In Section 13.4, we test this directly by pricing a 2-year European put option using the exact same procedure.
SOURCE: [Book §13.4, p. 283]

### Scene 19: Set up the 2-year European put tree and compute p
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Inputs: `S_0 = $50`, `K = $52`, `2-year` European put, two `1-year` steps (`\Delta t = 1`), `u = 1.2`, `d = 0.8`, `r = 5%` (`0.05`)
2. Equation `(13.6)` symbolic:
```latex
p = \frac{e^{r\Delta t} - d}{u - d}
```
3. Substitute values and result:
```latex
p = \frac{e^{0.05 \times 1} - 0.8}{1.2 - 0.8} = 0.6282
```
4. Final stock prices (`$72`, `$48`, `$32`) and put payoffs: `f_{uu} = 0`, `f_{ud} = 4`, `f_{dd} = 20`
SAY: Consider a 2-year European put with a 52-dollar strike price on a 50-dollar stock, moving up or down 20% in each 1-year step with a 5% risk-free rate. [SHOW 1] [SHOW 2] We start with Equation 13.6 for the risk-neutral up probability. [SHOW 3] Subtracting 0.8 from the 1-year risk-free growth factor at 5% and dividing by 1.2 minus 0.8 gives p equals 0.6282. [SHOW 4] At expiration, the stock can be 72, 48, or 32 dollars, giving put payoffs of 0, 4, and 20 dollars.
SOURCE: [Book §13.4, p. 283]

### Scene 20: Value the European put using Equation (13.10) and step-by-step rollback
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Equation `(13.10)` symbolic:
```latex
f = e^{-2r\Delta t}[p^2 f_{uu} + 2p(1 - p) f_{ud} + (1 - p)^2 f_{dd}]
```
2. Substitute values and result:
```latex
f = e^{-2 \times 0.05 \times 1}(0.6282^2 \times 0 + 2 \times 0.6282 \times 0.3718 \times 4 + 0.3718^2 \times 20) = 4.1923
```
3. Step-by-step rollback (Figure 13.7): stock `60` -> put `1.4147`; stock `40` -> put `9.4636`; stock `50` -> put `$4.1923`
SAY: [SHOW 1] Using Equation 13.10, we can price the European put in one calculation. [SHOW 2] We multiply each final payoff—0, 4, and 20—by its two-step risk-neutral probability using p equals 0.6282 and 1 minus p equals 0.3718, then discount back 2 years at 5%, giving 4.1923 dollars. [SHOW 3] Working backward one step at a time with Equation 13.5 gives intermediate put values of 1.4147 when the stock is 60 and 9.4636 when the stock is 40, arriving at the same 4.1923 dollars today.
SOURCE: [Book §13.4, pp. 283–284]

### Scene 21: Recap two-step trees and preview American options
TEMPLATE: recap
DEFINES: none
SHOW:
1. Two-step European call (`$20` stock, `$21` strike): `$1.2823`
2. Two-step European put (`$50` stock, `$52` strike): `$4.1923`
3. Next: American options and early exercise (Section 13.5)
SAY: In Sections 13.3 and 13.4, we scaled our binomial model to two steps, pricing a 6-month European call at 1.2823 dollars [SHOW 1] and a 2-year European put at 4.1923 dollars. [SHOW 2] So far, both options could only be exercised at expiration. Next, in Section 13.5, we will see why step-by-step backward induction becomes essential when we allow early exercise for American options. [SHOW 3]
SOURCE: [Book §13.3–13.4, pp. 280–284]

## 13.5 American options

### Scene 22: Link European put pricing to American options and early exercise
TEMPLATE: roadmap
DEFINES: American option, early exercise
SHOW:
1. Previous (Section 13.4): 2-year European put priced at `$4.1923`
2. `American option`: an option that can be exercised at any time up to expiration
3. `early exercise`: exercising an option before its expiration date
4. Rule at each node: `max(`Equation `(13.5)` continuation value, `early exercise` payoff`)`
SAY: In Section 13.4, we priced a 2-year European put at 4.1923 dollars because the holder had to wait until expiration. [SHOW 1] An American option, however, gives the holder the right to exercise at any time up to expiration. [SHOW 2] To value this early exercise feature on a binomial tree, [SHOW 3] we still start at expiration with the exact same final payoffs and work backward. [SHOW 4] At every earlier node, we compare the discounted continuation value from Equation 13.5 against the immediate early exercise payoff and take whichever is larger.
SOURCE: [Book §13.5, pp. 284–285]

### Scene 23: Test early exercise at nodes B and C of the 2-year put tree
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Final nodes (Figure 13.8): `$72` -> `0`, `$48` -> `4`, `$32` -> `20`
2. Node B (`$60`, strike `$52`): continuation = `1.4147`; early exercise = `52 - 60 = -8` -> value = `1.4147`
3. Node C (`$40`, strike `$52`): continuation = `9.4636`; early exercise = `52 - 40 = 12` (`12.0`) -> value = `12.0`
SAY: Let us convert the 2-year European put from Figure 13.7 into an American put in Figure 13.8. [SHOW 1] The stock prices, the 0.6282 up probability, and the final payoffs of 0, 4, and 20 are unchanged. [SHOW 2] At node B, where the stock is 60 dollars, waiting is worth 1.4147, while exercising early against a 52-dollar strike loses 8 dollars, so we wait and keep 1.4147. [SHOW 3] At node C, where the stock is 40 dollars, waiting is worth 9.4636, but exercising immediately pays 12 dollars. Since 12 is greater, early exercise is optimal, making node C worth 12.0.
SOURCE: [Book §13.5, pp. 284–285]

### Scene 24: Roll back to node A and compare European and American put prices
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Equation `(13.5)` at node A (`$50`):
```latex
f = e^{-r\Delta t}[p f_u + (1 - p) f_d]
```
2. Substitute values (`r = 0.05`, `\Delta t = 1`, `p = 0.6282`, `f_u = 1.4147`, `f_d = 12.0`):
```latex
f = e^{-0.05 \times 1}(0.6282 \times 1.4147 + 0.3718 \times 12.0) = 5.0894
```
3. Early exercise at node A (`$50`, strike `$52`): `52 - 50 = 2` -> American put = `$5.0894` (vs. `$4.1923` European)
SAY: Now we roll back to the initial node A, where the stock is 50 dollars. [SHOW 1] Using Equation 13.5, we weight the upper and lower node values by their risk-neutral probabilities and discount back 1 year at 5%. [SHOW 2] Plugging in 1.4147 at node B and 12.0 at node C gives a continuation value of 5.0894 dollars. [SHOW 3] Exercising immediately at node A would only pay 52 minus 50, or 2 dollars. Since 5.0894 beats 2, we do not exercise today, and the American put is worth 5.0894 dollars—nearly 0.90 dollars more than the European put.
SOURCE: [Book §13.5, pp. 284–285]

### Scene 25: Address the misconception about early exercise and one-shot discounting
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: You can price an American option by taking `max(`Equation `(13.10)`, immediate exercise at time `0)`
2. Reality: Early exercise happens at intermediate nodes (like node C = `12.0`), which increases node A from `4.1923` to `5.0894`
3. Rule: Always work backward node by node, testing `max(continuation, immediate payoff)` at every step
SAY: [SHOW 1] A common shortcut mistake is trying to price an American option by taking the European formula from Equation 13.10 and simply comparing it to immediate exercise at time 0. [SHOW 2] That fails completely here: at time 0, immediate exercise is only 2 dollars, which would miss the 12-dollar early exercise opportunity at node C that lifts the option's value from 4.1923 to 5.0894. [SHOW 3] You must work backward step by step and test for early exercise at every single node.
SOURCE: [Book §13.5, pp. 284–285]

---

## 13.6 Delta

### Scene 26: Connect option valuation to hedging with delta
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Previous (Sections 13.1–13.5): Pricing European and American options on a tree
2. Next (Section 13.6): Measuring how option prices move with the stock (`\Delta`) to hedge risk
SAY: So far, we have focused on finding the fair price of European and American options. [SHOW 1] Now, in Section 13.6, we turn to how traders actually manage the risk of those options. [SHOW 2] We revisit delta, the key sensitivity measure that tells us how much an option's price reacts to a move in the underlying stock, and how many shares we need to hold to stay hedged.
SOURCE: [Book §13.6, pp. 285–286]

### Scene 27: Define delta hedging and sign rules for calls and puts
TEMPLATE: definition_card
DEFINES: Greek, delta hedging
SHOW:
1. Concrete idea: If stock rises `$4` (`$18` to `$22`) and call rises `$1` (`$0` to `$1`), ratio = `1 / 4 = 0.25`
2. `Greek` (or `Greek letter`): risk parameter used in pricing and hedging options
3. `delta` (`\Delta`): change in option price divided by change in stock price (`> 0` for calls, `< 0` for puts)
4. `delta hedging`: holding `\Delta` shares per option shorted to create a riskless portfolio
SAY: Suppose a stock moves from 18 dollars to 22 dollars—a 4-dollar change—while a call option moves from 0 to 1 dollar, giving a ratio of 0.25. [SHOW 1] That ratio is delta, our first Greek letter, a standard name for option risk parameters. [SHOW 2] Formally, delta is the change in the option price divided by the change in the stock price: it is positive for call options and negative for put options. [SHOW 3] Holding delta shares of stock for each option shorted creates a riskless portfolio—a practice known as delta hedging. [SHOW 4]
SOURCE: [Book §13.6, p. 285]

### Scene 28: Compute delta across the one-step and two-step call trees
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Equation `(13.1)` symbolic:
```latex
\Delta = \frac{f_u - f_d}{S_0 u - S_0 d}
```
2. Figure 13.1 (1-step call):
```latex
\Delta = \frac{1 - 0}{22 - 18} = 0.25
```
3. Figure 13.4 (2-step call, step 1):
```latex
\Delta = \frac{2.0257 - 0}{22 - 18} = 0.5064
```
4. Figure 13.4 (step 2 after up move / after down move):
```latex
\Delta = \frac{3.2 - 0}{24.2 - 19.8} = 0.7273, \qquad \Delta = \frac{0 - 0}{19.8 - 16.2} = 0
```
SAY: Let us calculate delta using Equation 13.1 on our call examples. [SHOW 1] In the 1-step tree of Figure 13.1, the option changes from 0 to 1 while the stock changes from 18 to 22, giving delta equals 0.25. [SHOW 2] In the 2-step tree of Figure 13.4, over the first step the option changes from 0 to 2.0257 over the same 4-dollar stock spread, so delta is 0.5064. [SHOW 3] Over the second step, if the stock moved up first, delta rises to 0.7273; if it moved down first, both final payoffs are 0, so delta drops to 0. [SHOW 4]
SOURCE: [Book §13.6, pp. 285–286]

### Scene 29: Compute delta for the two-step European put tree
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Figure 13.7 (2-step European put, step 1):
```latex
\Delta = \frac{1.4147 - 9.4636}{60 - 40} = -0.4024
```
2. Figure 13.7 (step 2 after up move):
```latex
\Delta = \frac{0 - 4}{72 - 48} = -0.1667
```
3. Figure 13.7 (step 2 after down move):
```latex
\Delta = \frac{4 - 20}{48 - 32} = -1.0000
```
SAY: Now look at the 2-step European put in Figure 13.7. [SHOW 1] At the end of the first step, the option value is 1.4147 when the stock is 60 and 9.4636 when the stock is 40, giving a negative delta of minus 0.4024. [SHOW 2] Over the second step, if the stock goes up first, the put moves from 4 to 0 across 48 to 72, so delta becomes minus 0.1667. [SHOW 3] If the stock goes down first, the put moves from 20 to 4 across 32 to 48, so delta becomes minus 1.0000, moving dollar-for-dollar in the opposite direction of the stock.
SOURCE: [Book §13.6, p. 286]

### Scene 30: Recap why delta changes over time and preview volatility matching
TEMPLATE: recap
DEFINES: none
SHOW:
1. Figure 13.4 call delta: `0.5064` -> `0.7273` or `0`
2. Figure 13.7 put delta: `-0.4024` -> `-0.1667` or `-1.0000`
3. Takeaway: Maintaining a riskless hedge requires adjusting stock holdings periodically
4. Next (Section 13.7): Matching `u` and `d` to stock volatility `\sigma`
SAY: Both two-step examples reveal a crucial fact: delta changes over time. [SHOW 1] For the call, delta shifts from 0.5064 to either 0.7273 or 0; [SHOW 2] for the put, it shifts from minus 0.4024 to either minus 0.1667 or minus 1.0000. [SHOW 3] That means a trader cannot set a hedge once and forget it—to keep a portfolio riskless, you must adjust your stock holdings periodically, a topic we will explore fully in Chapter 19. [SHOW 4] Next, in Section 13.7, we learn how to choose u and d to match a real stock's volatility.
SOURCE: [Book §13.6, p. 286]

## 13.7 Matching volatility with u and d

### Scene 31: Connect earlier arbitrary tree moves to volatility matching
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Earlier trees: `10%` moves (`u = 1.1`, `d = 0.9`) or `20%` moves (`u = 1.2`, `d = 0.8`)
2. Question: How do we choose `u` and `d` for a real stock?
3. Answer: Match `u` and `d` to the stock's price uncertainty over each time step `\Delta t`
SAY: In Sections 13.1 through 13.6, we assumed a stock moved up or down by 10% or 20% in each step, and learned how to price options and compute delta from that tree. [SHOW 1] In practice, we cannot just guess those percentages. [SHOW 2] To build a realistic tree, we must choose the up multiplier u and down multiplier d so they match how uncertain the stock actually is over a time step of length delta-t. [SHOW 3] Let us see how to do that in Section 13.7.
SOURCE: [Book §13.7, p. 286]

### Scene 32: Define volatility and set up the risk-neutral return variance
TEMPLATE: definition_card
DEFINES: volatility (\sigma)
SHOW:
1. Concrete idea: Over a short step `\Delta t`, the stock returns `u - 1` (probability `p`) or `d - 1` (probability `1 - p`)
2. `volatility` (`\sigma`): defined so that `\sigma \sqrt{\Delta t}` is the standard deviation of the stock's return in a short time `\Delta t` (variance = `\sigma^2 \Delta t`)
3. Equation `(13.11)`:
```latex
p = \frac{e^{r\Delta t} - d}{u - d} \quad (13.11)
```
SAY: During a short time step delta-t, the stock delivers a return of u minus 1 with risk-neutral probability p, or d minus 1 with probability 1 minus p. [SHOW 1] To measure that uncertainty, we use volatility, denoted sigma, defined so that the standard deviation of the stock's return over a short period delta-t is sigma times the square root of delta-t—meaning the variance is sigma squared times delta-t. [SHOW 2] As shown in Equation 13.11, once u and d are chosen, p is fixed so the expected return equals the risk-free rate r. [SHOW 3]
SOURCE: [Book §13.7, p. 286]

### Scene 33: Derive the Cox, Ross, and Rubinstein formulas for u and d
TEMPLATE: formula_derivation
DEFINES: none
SHOW:
1. Variance of return = `E(X^2) - [E(X)]^2`, Equation `(13.12)`:
```latex
p(u - 1)^2 + (1 - p)(d - 1)^2 - [p(u - 1) + (1 - p)(d - 1)]^2 = \sigma^2 \Delta t \quad (13.12)
```
2. Substitute `p` from `(13.11)` -> Equation `(13.13)`:
```latex
e^{r\Delta t}(u + d) - ud - e^{2r\Delta t} = \sigma^2 \Delta t \quad (13.13)
```
3. Ignore `\Delta t^2` and higher powers -> Cox, Ross, and Rubinstein (`1979`) solution:
```latex
u = e^{\sigma\sqrt{\Delta t}}, \qquad d = e^{-\sigma\sqrt{\Delta t}}
```
SAY: Remember that the variance of any variable is the expected value of its square minus the square of its expected value. Setting the binomial return's variance equal to sigma squared times delta-t gives Equation 13.12. [SHOW 1] When we substitute p from Equation 13.11 and simplify, the expression reduces to Equation 13.13. [SHOW 2] Ignoring terms involving delta-t squared and higher powers, a clean solution—introduced by Cox, Ross, and Rubinstein in 1979—sets u equal to e to the power of sigma times the square root of delta-t, and d equal to e to the minus sigma times the square root of delta-t. [SHOW 3]
SOURCE: [Book §13.7, p. 286]

### Scene 34: Show that matching volatility in the real world gives the same u and d
TEMPLATE: formula_derivation
DEFINES: \mu, Girsanov's theorem
SHOW:
1. `\mu`: expected return of the stock in the real world (per annum)
2. Real-world up probability, Equation `(13.14)` (`p^* u + (1 - p^*) d = e^{\mu \Delta t}`):
```latex
p^* = \frac{e^{\mu\Delta t} - d}{u - d} \quad (13.14)
```
3. Variance equation with `p^*` -> replaces `r` with `\mu` in `(13.13)` -> same `u = e^{\sigma\sqrt{\Delta t}}` and `d = e^{-\sigma\sqrt{\Delta t}}`
4. `Girsanov's theorem`: moving between the risk-neutral world and the real world changes expected return, not volatility
SAY: What if we matched volatility in the real world instead of the risk-neutral world? [SHOW 1] Call the stock's real-world expected return mu. Matching that expected return gives Equation 13.14 for the real-world up probability p-star. [SHOW 2] Matching the real-world variance produces the exact same equation as 13.13 with r replaced by mu—and when we ignore higher powers of delta-t, it yields the exact same u and d. [SHOW 3] This reflects Girsanov's theorem: when we move between the risk-neutral world and the real world, the expected return changes, but volatility remains the same. [SHOW 4]
SOURCE: [Book §13.7, pp. 286–287]

### Scene 35: Address the misconception that risk-neutrality changes stock volatility
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: Risk-neutral pricing changes both the expected return and the volatility, so `u` and `d` differ from the real world
2. Reality: By `Girsanov's theorem`, volatility `\sigma` is identical in both worlds (`u` and `d` stay the same)
3. What changes: Only the up probability shifts from `p^*` (real world) to `p` (risk-neutral world)
SAY: [SHOW 1] A common misconception is that moving into a risk-neutral world alters the stock's volatility as well as its expected return, requiring different up and down step sizes. [SHOW 2] In reality, Girsanov's theorem tells us that volatility sigma—and therefore the multipliers u and d—remains completely unchanged between the real world and the risk-neutral world. [SHOW 3] Only the probability of an up move shifts, from p-star in the real world to p in the risk-neutral world.
SOURCE: [Book §13.7, pp. 286–287]

---

## 13.8 The binomial tree formulas

### Scene 36: Connect volatility matching to the complete set of tree formulas
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Link from 13.7: Derived `u = e^{\sigma\sqrt{\Delta t}}` and `d = e^{-\sigma\sqrt{\Delta t}}`
2. Section 13.8: Assemble Equations `(13.15)`–`(13.18)` and re-value the `2-year` American put with `30%` volatility
SAY: [SHOW 1] Now that Section 13.7 has given us the volatility-matched formulas for u and d, we have every piece needed to build a binomial tree from real market inputs. [SHOW 2] In Section 13.8, we gather these four defining equations into one compact toolkit and apply them to re-price our 2-year American put option using an actual 30% volatility.
SOURCE: [Book §13.8, p. 288]

### Scene 37: Present the four defining binomial tree equations
TEMPLATE: formula_derivation
DEFINES: growth factor (a)
SHOW:
1. Equations `(13.15)` and `(13.16)` (volatility matching):
```latex
u = e^{\sigma\sqrt{\Delta t}} \quad (13.15), \qquad d = e^{-\sigma\sqrt{\Delta t}} \quad (13.16)
```
2. `growth factor` (`a`): risk-neutral growth factor over one time step `\Delta t`
3. Equations `(13.17)` and `(13.18)`:
```latex
p = \frac{a - d}{u - d} \quad (13.17), \qquad a = e^{r\Delta t} \quad (13.18)
```
SAY: Four equations completely define the binomial tree. [SHOW 1] Equations 13.15 and 13.16 set the up and down multipliers from the stock's volatility sigma and the step length delta-t. [SHOW 2] Next, we define the growth factor a as the risk-neutral growth over one step. [SHOW 3] Equation 13.18 sets a equal to e to the r times delta-t, and Equation 13.17 computes the risk-neutral up probability p as a minus d divided by u minus d.
SOURCE: [Book §13.8, p. 288]

### Scene 38: Compute u, d, a, and p for the 2-year American put with 30% volatility
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Inputs: `S_0 = $50`, `K = $52`, `r = 5%` (`0.05`), `2 years`, `2` steps (`\Delta t = 1`), `\sigma = 30%` (`0.3`)
2. Up and down multipliers (`(13.15)` and `(13.16)`):
```latex
u = e^{0.3\sqrt{1}} = 1.3499, \qquad d = \frac{1}{1.3499} = 0.7408
```
3. Growth factor (`(13.18)`):
```latex
a = e^{0.05 \times 1} = 1.0513
```
4. Risk-neutral up probability (`(13.17)`):
```latex
p = \frac{1.0513 - 0.7408}{1.3499 - 0.7408} = 0.5097
```
SAY: Let us revisit the 2-year American put from Figure 13.8: stock price 50 dollars, strike price 52 dollars, risk-free rate 5%, and 2 one-year steps so delta-t is 1—but now with 30% volatility. [SHOW 1] Using Equations 13.15 and 13.16, u is e to the 0.3 times the square root of 1, or 1.3499, and d is 1 over 1.3499, or 0.7408. [SHOW 2] Equation 13.18 gives the 1-year growth factor a as e to the 0.05, or 1.0513. [SHOW 3] Plugging these into Equation 13.17 gives a risk-neutral up probability p of 0.5097. [SHOW 4]
SOURCE: [Book §13.8, p. 288]

### Scene 39: Evaluate the Figure 13.10 American put tree
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Stock prices in Figure 13.10: `50` -> `67.49` or `37.04` -> `91.11`, `50`, `27.44`
2. Final put payoffs (`K = 52`): `91.11` -> `0`; `50` -> `2`; `27.44` -> `24.56`
3. Year `1` nodes: `67.49` -> `0.93` (continue); `37.04` -> `14.96` (early exercise: `52 - 37.04 = 14.96`)
4. Time `0` node: `50` -> `7.43` (vs. `5.0894` when `u = 1.2`, `d = 0.8`)
SAY: Figure 13.10 shows the resulting two-step tree. [SHOW 1] Multiplying 50 by 1.3499 and 0.7408 gives year-1 stock prices of 67.49 and 37.04, and year-2 prices of 91.11, 50, and 27.44. [SHOW 2] Against the 52-dollar strike, the final put payoffs are 0, 2, and 24.56. [SHOW 3] Rolling back to year 1 gives 0.93 at the upper node and 14.96 at the lower node, where early exercise is optimal. [SHOW 4] Rolling back to today gives an American put value of 7.43—higher than the 5.0894 we found when we assumed 20% steps.
SOURCE: [Book §13.8, p. 288]

### Scene 40: Recap the four tree equations and preview increasing the number of steps
TEMPLATE: recap
DEFINES: none
SHOW:
1. Four defining equations: `(13.15)` `u = e^{\sigma\sqrt{\Delta t}}`, `(13.16)` `d = e^{-\sigma\sqrt{\Delta t}}`, `(13.17)` `p = (a - d)/(u - d)`, `(13.18)` `a = e^{r\Delta t}`
2. Figure 13.10 result (`2` steps, `\sigma = 30%`): `7.43`
3. Next (Section 13.9): Increasing the number of steps beyond `2` for practical accuracy
SAY: [SHOW 1] We now have the complete four-equation recipe—Equations 13.15 through 13.18—to turn a stock's volatility into a binomial tree. [SHOW 2] With two steps and 30% volatility, our 2-year American put is worth 7.43. [SHOW 3] Of course, two steps is still too rough for real trading—so in Section 13.9, we scale these exact same four equations up to 30 or more steps.
SOURCE: [Book §13.8, pp. 288–289]

## 13.9 Increasing the number of steps

### Scene 41: Link two-step volatility trees to multi-step valuation
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Previous (Section 13.8): `2` steps with `30%` volatility gave `7.43`
2. Problem: `1` or `2` steps is unrealistically simple and gives only a rough approximation
3. Next (Section 13.9): Scale the tree to `30` or more time steps
SAY: In Section 13.8, we used a 2-step binomial tree with 30% volatility and priced our 2-year American put at 7.43. [SHOW 1] Clearly, assuming a stock makes only 1 or 2 moves over 2 years is unrealistically simple, so 7.43 is only a very rough approximation. [SHOW 2] To get an accurate price in practice, analysts divide the option's life into 30 or more time steps. [SHOW 3] Let us see what happens when we scale up the tree.
SOURCE: [Book §13.9, p. 288]

### Scene 42: Show how 30 steps create 31 terminal prices and 1 billion paths
TEMPLATE: concept_card
DEFINES: terminal stock prices
SHOW:
1. Concrete setup: Divide option life into `30` time steps, each with a binomial move
2. `terminal stock prices`: the distinct stock prices at the end of the tree (`31` prices for `30` steps)
3. Implicit paths considered: `2^{30}` (about `1 billion`) possible stock price paths
SAY: Suppose we divide the life of an option into 30 time steps, with one up-or-down binomial move in every step. [SHOW 1] At expiration, the tree ends at 31 distinct terminal stock prices—the final stock prices at the end of the option's life. [SHOW 2] Because each step branches in 2 directions, a 30-step tree implicitly considers 2 to the power of 30, or about 1 billion, possible stock price paths, giving a much more realistic picture of how a stock moves. [SHOW 3]
SOURCE: [Book §13.9, p. 288]

### Scene 43: Recalculate u, d, a, and p for a 5-step version of Figure 13.10
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Inputs (`5` steps over `2` years): `\Delta t = 2/5 = 0.4`, `r = 0.05`, `\sigma = 0.3`
2. Equations `(13.15)` and `(13.16)` (symbolic -> substituted -> result):
```latex
u = e^{\sigma\sqrt{\Delta t}} = e^{0.3\sqrt{0.4}} = 1.2089
```
```latex
d = \frac{1}{u} = \frac{1}{1.2089} = 0.8272
```
3. Equation `(13.18)` (symbolic -> substituted -> result):
```latex
a = e^{r\Delta t} = e^{0.05 \times 0.4} = 1.0202
```
4. Equation `(13.17)` (symbolic -> substituted -> result):
```latex
p = \frac{a - d}{u - d} = \frac{1.0202 - 0.8272}{1.2089 - 0.8272} = 0.5056
```
SAY: What if we use 5 steps instead of 2 in Figure 13.10? Dividing 2 years by 5 gives a step length of 0.4 years, with r equal to 0.05 and volatility equal to 0.3. [SHOW 1] Using Equations 13.15 and 13.16, we raise e to 0.3 times the square root of 0.4, giving u equals 1.2089, and take 1 over 1.2089 to get d equals 0.8272. [SHOW 2] Equation 13.18 grows 1 dollar for 0.4 years at 5%, giving a equals 1.0202. [SHOW 3] Equation 13.17 then gives a risk-neutral up probability p of 0.5056. [SHOW 4]
SOURCE: [Book §13.9, pp. 288–289]

### Scene 44: Clarify the misconception about tree formulas and path counts
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: More steps require new tree equations or tracking `2^{30}` (`1 billion`) separate paths
2. Reality: Equations `(13.15)` to `(13.18)` stay identical for any number of steps
3. Why it stays fast: Recombining nodes mean `30` steps have only `31` terminal stock prices
SAY: [SHOW 1] It is easy to assume that jumping from 2 steps to 30 steps requires brand-new pricing formulas or tracking 1 billion individual paths one by one. [SHOW 2] In fact, Equations 13.15 to 13.18 define the tree regardless of the number of time steps—only the step length shrinks. [SHOW 3] Better yet, because an up move followed by a down move lands on the same price as down then up, 30 steps produce just 31 terminal stock prices, keeping the calculation fast.
SOURCE: [Book §13.9, p. 288]

### Scene 45: Connect increasing steps to the Black-Scholes-Merton model
TEMPLATE: definition_card
DEFINES: Black-Scholes-Merton model
SHOW:
1. As time steps increase: `\Delta t` becomes smaller
2. `Black-Scholes-Merton model`: continuous-time option-pricing model (Chapter 15) sharing the binomial tree's limiting assumptions
3. Convergence: European binomial option price -> `Black-Scholes-Merton` price
SAY: [SHOW 1] As we keep adding more time steps, the step length shrinks toward zero and the stock price moves more smoothly. [SHOW 2] In that limit, our binomial tree makes the exact same assumptions about stock price behavior as the Black-Scholes-Merton model, which we will study in Chapter 15. [SHOW 3] When we use a binomial tree to price a European option, increasing the number of steps causes the tree price to converge directly to the Black-Scholes-Merton price, as proved in the chapter appendix.
SOURCE: [Book §13.9, p. 289]

---

## 13.10 Using DerivaGem

### Scene 46: Introduce DerivaGem for building and inspecting multi-step trees
TEMPLATE: roadmap
DEFINES: DerivaGem 3.00
SHOW:
1. Link from 13.9: Calculating `30` to `500` steps by hand is impractical
2. `DerivaGem 3.00`: Excel software accompanying the book for valuing options and displaying binomial trees
SAY: [SHOW 1] In Section 13.9, we saw that accurate trees require 30 or more steps—far too many to compute by hand. [SHOW 2] Fortunately, the textbook includes DerivaGem 3.00, an Excel-based software tool that builds multi-step binomial trees in seconds. In Section 13.10, we use DerivaGem to verify our 2-step and 5-step trees and push all the way to 500 steps.
SOURCE: [Book §13.10, p. 289]

### Scene 47: Walk through the 2-step and 5-step American put in DerivaGem
TEMPLATE: worked_example
DEFINES: Equity_FX_Indx_Fut_Opts_Calc
SHOW:
1. Worksheet: `Equity_FX_Indx_Fut_Opts_Calc` (`Underlying Type`: `Equity`, `Option Type`: `Binomial American`, click `Put`)
2. Inputs: stock price `50`, volatility `30%`, risk-free rate `5%`, time `2`, exercise price `52`, tree steps `2`
3. Click `Calculate` -> Price = `7.428` (`Display Tree` shows Figure 13.10; red = early exercise)
4. Change tree steps to `5` -> `Calculate` -> Price = `7.671` (`Display Tree` shows `u`, `d`, `a`, `p`)
SAY: Open the Equity_FX_Indx_Fut_Opts_Calc worksheet, select Equity as the underlying type and Binomial American as the option type, and click Put. [SHOW 1] Enter 50 for stock price, 30% for volatility, 5% for the risk-free rate, 2 for time to expiration, 52 for strike, and 2 for tree steps. [SHOW 2] Clicking Calculate shows 7.428, and Display Tree reproduces Figure 13.10 with early-exercise nodes in red. [SHOW 3] Changing tree steps to 5 updates the price to 7.671 and displays the 5-step tree with our exact Section 13.9 parameters. [SHOW 4]
SOURCE: [Book §13.10, pp. 289–290]

### Scene 48: Clarify the display limit versus calculation limit in DerivaGem
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: Since DerivaGem only displays up to `10` steps, it can only calculate up to `10` steps
2. Display limit: Up to `10` steps can be drawn on screen
3. Calculation limit: Up to `500` steps can be calculated (`500` steps -> American put = `7.47`)
SAY: [SHOW 1] When exploring DerivaGem, you might notice that Display Tree stops at 10 steps and assume the software cannot compute larger trees. [SHOW 2] That 10-step limit applies only to drawing the diagram on screen. [SHOW 3] Behind the scenes, DerivaGem can calculate option prices for up to 500 steps. Setting tree steps to 500 in our American put example gives an accurate price of 7.47, rounded to two decimal places.
SOURCE: [Book §13.10, p. 290]

### Scene 49: Compare 500-step American, European, and Black-Scholes prices
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Compare Option Types (`S_0 = 50`, `K = 52`, `r = 5%`, `\sigma = 30%`, `T = 2`):
| Option Type | Tree Steps | Price |
|---|---|---|
| `Binomial American` | `500` | `7.47` |
| `Binomial European` | `500` | `6.76` |
| `Black-Scholes European` | — | `6.76` |
SAY: [SHOW 1] DerivaGem also lets us test the convergence we discussed in Section 13.9. With 500 steps, Binomial American gives 7.47. If we switch Option Type to Binomial European with 500 steps, the price drops to 6.76 because early exercise is no longer allowed. Switching Option Type to Black-Scholes European gives the exact same value of 6.76, confirming that the multi-step European binomial tree matches the Black-Scholes-Merton formula.
SOURCE: [Book §13.10, p. 290]

### Scene 50: Recap multi-step trees and preview options on other assets
TEMPLATE: recap
DEFINES: none
SHOW:
1. Section 13.9: `30`+ steps use Equations `(13.15)`–`(13.18)` and converge to `Black-Scholes-Merton`
2. Section 13.10: `DerivaGem 3.00` displays up to `10` steps and calculates up to `500` steps (`7.47` American, `6.76` European)
3. Next (Section 13.11): Adapting trees to stock indices, currencies, and futures
SAY: [SHOW 1] In Section 13.9, we saw that scaling a binomial tree to 30 or more steps uses the exact same four equations and converges to Black-Scholes-Merton for European options. [SHOW 2] In Section 13.10, DerivaGem 3.00 let us inspect trees up to 10 steps and compute 500-step prices—7.47 American and 6.76 European. [SHOW 3] Next, in Section 13.11, we change the Underlying Type to price options on stock indices, foreign currencies, and futures contracts.
SOURCE: [Book §13.9–13.10, pp. 288–290]

