### Scene 1: Pose the chapter's big question with a concrete situation
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Text: "Suppose you have \$1,000 to invest."
2. Text: "Goal 1: Earn stock-market upside without risking your \$1,000."
3. Text: "Goal 2: Profit from a big stock move, up or down."
4. Text: "Question: How can combining options with other assets create custom payoff patterns?"
SAY:
[SHOW 1] Suppose you have \$1,000 to invest, and you have a view on where the market is headed. [SHOW 2] Maybe you are cautious: you want stock-market upside, but you refuse to risk losing your original \$1,000. [SHOW 3] Or maybe you expect a sharp price swing, though you are unsure whether it will be up or down. [SHOW 4] In Chapter 10, we looked at a single option on its own. Here, we ask: how can combining options with bonds, stocks, or other options build almost any payoff pattern you want?
SOURCE: [Book §12, p. 254]

---

## 12.1 Principal-protected notes

### Scene 2: Link from single options to bond-plus-option products
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Combining 1 option + 1 zero-coupon bond"
2. Text: "Why it matters: Upside exposure with principal protection for conservative investors"
SAY:
[SHOW 1] We start with the most conservative combination in this chapter: pairing a single option with a zero-coupon bond. [SHOW 2] This matters because many retail investors want returns tied to a stock or index without putting their initial investment at risk. By understanding how banks assemble this package, you can see both how it works and when it actually makes sense.
SOURCE: [Book §12, p. 254; §12.1, p. 254]

### Scene 3: Define principal-protected notes via a conservative investor's dilemma
TEMPLATE: definition_card
DEFINES: principal-protected note
SHOW:
1. Text: "Situation: Conservative investor wants equity-linked return, zero risk to initial principal"
2. Text: "Intuition: Zero-coupon bond guarantees principal; option provides risky-asset upside"
3. Text: "Term: Principal-protected note"
SAY:
[SHOW 1] Imagine a conservative investor who wants a return linked to a stock or stock index, but cannot afford to lose the initial principal. [SHOW 2] The intuition is simple: set aside most of the cash in a zero-coupon bond that matures at the original investment amount, and use the remaining cash to buy a call option on the risky asset. [SHOW 3] In the retail market, this combined product is called a principal-protected note.
SOURCE: [Book §12.1, p. 254]

### Scene 4: Work through Example 12.1 for a 3-year principal-protected note
TEMPLATE: worked_example
DEFINES: PV, r, T
SHOW:
1. Text: "Example 12.1: \$1,000 investment, 3-year rate = 6% (continuous), portfolio = \$1,000, dividend yield = 1.5%, volatility < 15%"
2. Formula:
```latex
PV = \text{Principal} \times e^{-rT}
```
3. Formula:
```latex
PV = 1,000 \times e^{-0.06 \times 3}
```
4. Formula:
```latex
PV = \$835.27
```
5. Formula:
```latex
\text{Funds for call} = \$1,000 - \$835.27 = \$164.73
```
6. Text: "Payoff at 3 years: \$1,000 if portfolio falls; portfolio growth if it rises"
SAY:
[SHOW 1] Let us trace Example 12.1 with a \$1,000 investment for 3 years at a 6% continuously compounded rate, linked to a \$1,000 stock portfolio yielding 1.5% with volatility below 15%. [SHOW 2] First, we find the present value of the zero-coupon bond by discounting the principal at the risk-free rate over the 3-year life. [SHOW 3] Plugging in \$1,000, 0.06, and 3 years, [SHOW 4] the bond costs \$835.27 today. [SHOW 5] Subtracting \$835.27 from \$1,000 leaves \$164.73 to buy a 3-year at-the-money European call. [SHOW 6] At maturity, the bond guarantees \$1,000 if the portfolio falls, while the call delivers the portfolio's growth if it rises.
SOURCE: [Book §12.1, pp. 254–255]

### Scene 5: Address the misconception that principal-protected notes are risk-free and always a good deal
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Myth: Principal-protected notes are completely risk-free and always beat DIY investing"
2. Text: "Reality 1: You give up interest and dividends for the life of the note"
3. Text: "Reality 2: Banks build in a profit, and you face bank default risk (e.g., Lehman Brothers in 2008)"
4. Text: "Nuance: Banks get tighter bid–offer spreads and higher interest rates than retail investors"
SAY:
[SHOW 1] A common misconception is that a principal-protected note is completely risk-free and always beats building the position yourself. [SHOW 2] In reality, your worst-case outcome still has an opportunity cost: you lose the interest or dividends you could have earned. [SHOW 3] Also, the bank builds in a profit, and you take on the risk that the bank itself defaults—as some retail investors discovered when Lehman Brothers failed in 2008. [SHOW 4] Still, because banks face narrower bid–offer spreads and earn higher interest rates than individuals, they can sometimes add value while earning a profit.
SOURCE: [Book §12.1, p. 255]

### Scene 6: Compare how interest rates, volatility, and maturity affect bank viability
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Table header: `| Scenario | Maturity | Rate | Volatility | Funds available | Call cost | Viable for bank? |`
2. Table row: `| Base case | 3 years | 6% | 15% | $164.73 | < $164.73 | Yes |`
3. Table row: `| Low rate | 3 years | 3% | 15% | $86.07 | ~$119 | No |`
4. Table row: `| High volatility | 3 years | 6% | 25% | $164.73 | ~$221 | No |`
5. Table row: `| Longer life | 10 years | 3% | 15% | $259.18 | ~$217 | Yes |`
6. Table row: `| Longer life | 20 years | 3% | 15% | $451.19 | ~$281 | More profitable |`
SAY:
[SHOW 1] Now look from the bank's side: when can it profitably build this note? [SHOW 2] In our 3-year base case at 6% interest and 15% volatility, the bank has \$164.73, which covers the call. [SHOW 3] Drop the rate to 3%, and funds fall to \$86.07 while the call costs about \$119—no longer viable. [SHOW 4] Raise volatility to 25% at 6% interest, and the call jumps to about \$221. [SHOW 5] Extending maturity to 10 years at 3% interest gives \$259.18 against a \$217 call, [SHOW 6] and 20 years gives \$451.19 against \$281. Note that if the dividend yield were 0, it would never be profitable.
SOURCE: [Book §12.1, pp. 255–256]

---

## 12.2 Trading an option and the underlying asset

### Scene 7: Transition from bond-plus-option packages to stock-plus-option strategies
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Combining 1 option + 1 share of the underlying stock"
2. Text: "Convention: Profit = Final payoff − Initial cost (no discounting)"
3. Text: "Why it matters: Reveals how stock-plus-option positions mirror single options"
SAY:
[SHOW 1] Having seen how an option pairs with a bond, we now pair a single option directly with its underlying stock. [SHOW 2] Throughout the rest of this chapter, we follow the standard practice of measuring profit as final payoff minus initial cost, without discounting. [SHOW 3] This matters because combining a stock with one option reshapes your risk in ways that turn out to mirror the single-option payoffs you already know.
SOURCE: [Book §12.2, p. 256]

### Scene 8: Introduce covered call and protective put strategies
TEMPLATE: definition_card
DEFINES: writing a covered call, protective put
SHOW:
1. Text: "Strategy 1: Long stock + Short European call → Writing a covered call"
2. Text: "Strategy 2: Long stock + Long European put → Protective put"
3. Text: "Reverses: Short stock + Long call; Short stock + Short put"
SAY:
[SHOW 1] Suppose you already own shares of a stock and you sell a European call option on them. Because your long stock position protects—or covers—you if the stock price surges and the call is exercised, this is called writing a covered call. [SHOW 2] Conversely, if you buy a stock and also buy a European put option to protect against a price drop, you are using a protective put strategy. [SHOW 3] Reversing each pair—shorting the stock with a long call, or shorting the stock with a short put—gives the two mirror-image strategies.
SOURCE: [Book §12.2, p. 256]

### Scene 9: Derive why stock-plus-option profit patterns mirror single options using put–call parity
TEMPLATE: formula_derivation
DEFINES: p, S_0, c, K, D
SHOW:
1. Text: "Symbols: p = European put price, S_0 = stock price, c = European call price, K = strike price, D = PV of dividends"
2. Formula:
```latex
p + S_0 = c + K e^{-rT} + D
```
3. Formula:
```latex
S_0 - c = K e^{-rT} + D - p
```
SAY:
[SHOW 1] Why do these stock-plus-option profit patterns look just like single options? We can see why using put–call parity, where p and c are the European put and call prices, S_0 is the stock price, K is the strike price, and D is the present value of anticipated dividends. [SHOW 2] Equation 12.1 states that a protective put—a long put plus the stock—equals a long call plus cash equal to the discounted strike price and dividends, explaining why its profit matches a long call. [SHOW 3] Rearranging gives S_0 minus c equals that same cash minus p, showing a covered call matches a short put.
SOURCE: [Book §12.2, pp. 256–258]

### Scene 10: Summarize the four stock-plus-option positions and their single-option equivalents
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "Long stock + Short call (covered call) ↔ Short put + cash"
2. Text: "Short stock + Long call ↔ Long put − cash"
3. Text: "Long stock + Long put (protective put) ↔ Long call + cash"
4. Text: "Short stock + Short put ↔ Short call − cash"
5. Text: "Next up: Combining 2 or more options of the same type (Spreads)"
SAY:
[SHOW 1] To recap Figure 12.1: writing a covered call has the same profit shape as a short put, [SHOW 2] and its reverse—short stock plus a long call—mirrors a long put. [SHOW 3] A protective put has the same profit shape as a long call, [SHOW 4] while its reverse—short stock plus a short put—mirrors a short call. [SHOW 5] Next, in Section 12.3, we leave the underlying stock aside and see what happens when we combine 2 or more options of the same type into spreads.
SOURCE: [Book §12.2, pp. 256–258]

---

💡 If you'd like, I can continue writing the narration script for **12.3 Spreads**, **12.4 Combinations**, and **12.5 Other payoffs** in the same continuous-lesson format.
share me the prompt first with the improvemnt you can sense
### Scene 1: Pose Chapter 13's big question with a concrete situation
TEMPLATE: concept_card
DEFINES: binomial tree, random walk
SHOW:
1. Text: "Suppose a stock trades at \$20 today."
2. Text: "In 3 months, it will be either \$22 or \$18."
3. Text: "A 3-month European call has strike price \$21: it pays \$1 if the stock hits \$22, or \$0 if it drops to \$18."
4. Text: "Question: How do we price this option without knowing the real-world odds of up vs. down?"
SAY:
[SHOW 1] Suppose a stock trades at \$20 today. [SHOW 2] Over the next 3 months, it follows a simple random walk: it will either jump to \$22 or fall to \$18. [SHOW 3] We want to value a 3-month European call option with a strike price of \$21, which pays \$1 at \$22 and \$0 at \$18. [SHOW 4] Representing these paths as a diagram gives a binomial tree. Our big question in Chapter 13 is: how can we price an option on this tree without even knowing the real-world probabilities of an up or down move?
SOURCE: [Book §13, p. 274; §13.1, p. 274]

---

## 13.1 A one-step binomial model and a no-arbitrage argument

### Scene 2: Link from Chapter 12's option payoffs to pricing options on a tree
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Moving from option payoff diagrams (Chapter 12) to option pricing (Chapter 13)"
2. Text: "Why it matters: No-arbitrage pricing on a 1-step tree is the foundation for American options and Black–Scholes–Merton"
SAY:
[SHOW 1] In Chapter 12, we saw how options combine to shape terminal payoffs. Now we turn to pricing those options, starting with a 1-step binomial model. [SHOW 2] This matters because the no-arbitrage logic we build on a single step scales up to value American options and leads directly to the Black–Scholes–Merton model in Chapter 15.
SOURCE: [Book §13, p. 274; §13.1, p. 274]

### Scene 3: Build a riskless portfolio to price the 1-step call option
TEMPLATE: worked_example
DEFINES: f
SHOW:
1. Text: "Portfolio: Long \u0394 shares + Short 1 call option (price = f)"
2. Formula:
```latex
22\Delta - 1 = 18\Delta
```
3. Formula:
```latex
\Delta = 0.25
```
4. Formula:
```latex
\text{PV of portfolio} = 4.5 e^{-0.12 \times 3/12} = 4.367
```
5. Formula:
```latex
20 \times 0.25 - f = 4.367 \implies f = 0.633
```
SAY:
[SHOW 1] To price the \$21-strike call, we hold a long position in some number of shares and short 1 call option, whose price today is f. [SHOW 2] At 3 months, the portfolio is worth 22 times the shares minus 1 if the stock rises, or 18 times the shares if it falls. [SHOW 3] Setting both outcomes equal gives 0.25 shares per call, making the portfolio worth \$4.50 either way. [SHOW 4] Discounting \$4.50 at the 12% risk-free rate gives \$4.367 today. [SHOW 5] Since 0.25 shares cost \$5, the call price must be \$0.633.
SOURCE: [Book §13.1, pp. 274–276]

### Scene 4: Generalize the 1-step binomial pricing formulas
TEMPLATE: formula_derivation
DEFINES: u, d, f_u, f_d, p
SHOW:
1. Text: "Stock moves from S_0 to S_0 u (payoff f_u) or S_0 d (payoff f_d) over time T"
2. Formula:
```latex
\Delta = \frac{f_u - f_d}{S_0 u - S_0 d}
```
3. Formula:
```latex
f = e^{-rT}\left[p f_u + (1 - p) f_d\right]
```
4. Formula:
```latex
p = \frac{e^{rT} - d}{u - d}
```
5. Formula:
```latex
p = \frac{e^{0.12 \times 3/12} - 0.9}{1.1 - 0.9} = 0.6523, \quad f = e^{-0.12 \times 0.25}(0.6523 \times 1 + 0.3477 \times 0) = 0.633
```
SAY:
[SHOW 1] Now generalize: over time T, a stock moves from S_0 to S_0 u with option payoff f_u, or to S_0 d with payoff f_d. [SHOW 2] Equation 13.1 sets the share holding to the change in option payoff divided by the change in stock price. [SHOW 3] Substituting this into our no-arbitrage portfolio gives Equation 13.2: the option price equals a weighted average of f_u and f_d discounted at the risk-free rate, [SHOW 4] where p in Equation 13.3 depends only on r, T, u, and d. [SHOW 5] Plugging in our example's numbers gives p equal to 0.6523 and f equal to 0.633.
SOURCE: [Book §13.1, pp. 276–277]

### Scene 5: Address the misconception that a higher probability of an up move raises a call's price
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Myth: If the real-world probability of an up move rises from 0.5 to 0.9, a call option becomes worth more"
2. Text: "Reality: Equation (13.2) does not depend on the real-world up/down probabilities at all"
3. Text: "Why: We value the option in terms of the stock price, which already embeds those probabilities"
SAY:
[SHOW 1] It feels natural to assume that if the probability of a stock moving up increases—say from 0.5 to 0.9—a call option must be worth more and a put worth less. [SHOW 2] Yet Equation 13.2 gives the exact same option price in both cases, because real-world probabilities never appear in the formula. [SHOW 3] The reason is that we are not valuing the option in isolation; we are valuing it relative to the current stock price, and investors' views about future up or down moves are already reflected in that stock price.
SOURCE: [Book §13.1, pp. 277–278]

---

## 13.2 Risk-neutral valuation

### Scene 6: Link the algebraic parameter p to the principle of risk-neutral valuation
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Interpreting p from Equation (13.3)"
2. Text: "Why it matters: Explains why we can price derivatives as if investors do not demand risk premiums"
SAY:
[SHOW 1] In Section 13.1, p emerged purely from algebra when we eliminated risk. Next, we give p an economic meaning. [SHOW 2] This matters because it unlocks risk-neutral valuation—the single most powerful pricing principle in derivatives, allowing us to compute expected payoffs and discount them at the risk-free rate without knowing investors' risk preferences.
SOURCE: [Book §13.2, p. 278]

### Scene 7: Define risk-neutral valuation and contrast it with the real world
TEMPLATE: definition_card
DEFINES: risk-neutral valuation, risk-neutral world
SHOW:
1. Text: "Term: Risk-neutral world — investors require no extra expected return for taking risk"
2. Formula:
```latex
E(S_T) = p S_0 u + (1 - p) S_0 d = S_0 e^{rT}
```
3. Text: "Term: Risk-neutral valuation — expected return is r, and expected payoffs are discounted at r"
4. Text: "Real world (expected return 16%): p* = 0.7041, option discount rate = 42.58% — hard to know!"
SAY:
[SHOW 1] Imagine a risk-neutral world where investors do not demand higher expected returns for taking risk. [SHOW 2] When p from Equation 13.3 is used as the up-move probability, Equation 13.4 shows the stock's expected price grows at the risk-free rate r. [SHOW 3] Risk-neutral valuation states that pricing an option in this artificial risk-neutral world gives the exact same, correct price as in the real world. [SHOW 4] In our example, if the real-world stock return is 16%, the real up probability is 0.7041 and the option's true discount rate is 42.58%—impossible to guess directly, which is why risk-neutral valuation is so useful.
SOURCE: [Book §13.2, pp. 278–280]

---

## 13.3 Two-step binomial trees

### Scene 8: Extend 1-step risk-neutral pricing to multi-step trees
TEMPLATE: roadmap
DEFINES: \Delta t
SHOW:
1. Text: "Where we are: Extending from 1 time step to 2 steps of length \u0394t"
2. Text: "Why it matters: Stepping backward node by node handles realistic multi-period price paths"
SAY:
[SHOW 1] A single time step is too simple for real markets. Now we extend our model to 2 steps, each of length \u0394t years. [SHOW 2] This matters because once we know how to roll backward from the final nodes one step at a time, we can extend the exact same procedure to trees with dozens or hundreds of steps.
SOURCE: [Book §13.3, pp. 280–282]

### Scene 9: Work through the 2-step call option tree
TEMPLATE: worked_example
DEFINES: f_{uu}, f_{ud}, f_{dd}
SHOW:
1. Text: "Setup: S_0 = \$20, \u00b110% per 3-month step (\u0394t = 0.25), r = 12%, 6-month call with K = \$21"
2. Text: "Final nodes (6 months): \$24.20 (payoff \$3.20), \$19.80 (\$0), \$16.20 (\$0)"
3. Formula:
```latex
f_u = e^{-0.12 \times 3/12}(0.6523 \times 3.2 + 0.3477 \times 0) = 2.0257, \quad f_d = 0
```
4. Formula:
```latex
f = e^{-0.12 \times 3/12}(0.6523 \times 2.0257 + 0.3477 \times 0) = 1.2823
```
5. Formula:
```latex
f = e^{-2r\Delta t}\left[p^2 f_{uu} + 2p(1 - p) f_{ud} + (1 - p)^2 f_{dd}\right]
```
SAY:
[SHOW 1] Consider a 6-month call with strike \$21 on a \$20 stock that moves up or down 10% every 3 months, with r equal to 12% and p equal to 0.6523. [SHOW 2] At 6 months, only the top node at \$24.20 finishes in the money, paying \$3.20. [SHOW 3] Rolling back 1 step gives \$2.0257 at the upper 3-month node and \$0 at the lower node. [SHOW 4] Rolling back again to today gives an option value of \$1.2823. [SHOW 5] Equation 13.10 confirms this equals the discounted risk-neutral expected payoff across the final nodes f_{uu}, f_{ud}, and f_{dd}.
SOURCE: [Book §13.3, pp. 280–282]

---

## 13.4 A put example

### Scene 10: Apply the 2-step tree to a European put option
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Pricing a European put on a 2-step tree"
2. Text: "Why it matters: Same tree mechanics apply to puts, setting up early-exercise testing for American puts"
SAY:
[SHOW 1] Having priced calls on a 2-step tree, we now apply the exact same machinery to a European put option. [SHOW 2] This example is especially important because it will serve as our direct benchmark in the next section when we test for early exercise on an American put.
SOURCE: [Book §13.4, p. 283]

### Scene 11: Work through the 2-step European put example
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "Setup: 2-year European put, K = \$52, S_0 = \$50, \u0394t = 1 year, u = 1.2, d = 0.8, r = 5%"
2. Formula:
```latex
p = \frac{e^{0.05 \times 1} - 0.8}{1.2 - 0.8} = 0.6282
```
3. Text: "Final stock prices (payoffs): \$72 (\$0), \$48 (\$4), \$32 (\$20)"
4. Formula:
```latex
f = e^{-2 \times 0.05 \times 1}\left(0.6282^2 \times 0 + 2 \times 0.6282 \times 0.3718 \times 4 + 0.3718^2 \times 20\right) = 4.1923
```
SAY:
[SHOW 1] Consider a 2-year European put with strike \$52 on a \$50 stock that moves up or down 20% each year, with a 5% risk-free rate. [SHOW 2] Using Equation 13.6, the risk-neutral probability of an up move is 0.6282. [SHOW 3] At year 2, the stock can reach \$72, \$48, or \$32, giving put payoffs of \$0, \$4, and \$20. [SHOW 4] Plugging these into Equation 13.10 and discounting for 2 years at 5% yields a European put price of \$4.1923.
SOURCE: [Book §13.4, pp. 283–284]

---

## 13.5 American options

### Scene 12: Transition from European to American option valuation
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Testing for early exercise at intermediate nodes"
2. Text: "Why it matters: Binomial trees can value American options even when no closed-form formula exists"
SAY:
[SHOW 1] In Section 13.4, the European put could only be exercised at year 2. Now we allow early exercise at any node for an American option. [SHOW 2] This matters because there is no exact analytic formula for an American put, making binomial trees one of the most widely used tools in practice.
SOURCE: [Book §13.5, p. 284]

### Scene 13: Re-value the 2-year put as an American option
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "Rule at each node: Value = max(Continuation value from Eq. 13.5, Early exercise payoff)"
2. Text: "Node B (S = \$60): Continuation = \$1.4147 vs. Early exercise = −\$8 → Hold (\$1.4147)"
3. Text: "Node C (S = \$40): Continuation = \$9.4636 vs. Early exercise = \$12 → Exercise (\$12.0)"
4. Formula:
```latex
\text{Node A } (S = \$50): \quad e^{-0.05 \times 1}(0.6282 \times 1.4147 + 0.3718 \times 12.0) = 5.0894
```
SAY:
[SHOW 1] Working backward through the same tree, at each earlier node we take the greater of the continuation value and the immediate exercise payoff. [SHOW 2] At the upper year-1 node of \$60, continuation is \$1.4147 while early exercise is negative, so we hold. [SHOW 3] At the lower year-1 node of \$40, continuation is \$9.4636, but exercising immediately pays \$12, so early exercise is optimal. [SHOW 4] Discounting back to today gives \$5.0894—above the \$2 immediate payoff, so the American put is worth \$5.0894.
SOURCE: [Book §13.5, pp. 284–285]

---

## 13.6 Delta

### Scene 14: Link the hedge ratio from 13.1 to the concept of delta
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Naming and tracking the hedge ratio across the tree"
2. Text: "Why it matters: Reveals that riskless hedging requires periodic rebalancing"
SAY:
[SHOW 1] Remember the share holding we solved for in Section 13.1 to make a 1-step portfolio riskless? Now we formally name it delta and track it across a 2-step tree. [SHOW 2] This matters because watching delta change from one step to the next shows why traders must rebalance their hedges periodically.
SOURCE: [Book §13.6, pp. 285–286]

### Scene 15: Define delta and delta hedging, and track delta across two steps
TEMPLATE: definition_card
DEFINES: delta, delta hedging
SHOW:
1. Text: "Term: Delta (\u0394) — ratio of change in option price to change in underlying stock price"
2. Text: "Term: Delta hedging — holding \u0394 shares per shorted option to create a riskless portfolio"
3. Formula:
```latex
\text{Fig. 13.1: } \Delta = \frac{1 - 0}{22 - 18} = 0.25
```
4. Formula:
```latex
\text{Fig. 13.4: Step 1 } \Delta = \frac{2.0257 - 0}{22 - 18} = 0.5064 \longrightarrow \text{Step 2 } \Delta = 0.7273 \text{ or } 0
```
5. Formula:
```latex
\text{Fig. 13.7 (put): Step 1 } \Delta = \frac{1.4147 - 9.4636}{60 - 40} = -0.4024 \longrightarrow \text{Step 2 } \Delta = -0.1667 \text{ or } -1.0000
```
SAY:
[SHOW 1] The delta of a stock option is the ratio of the change in the option price to the change in the stock price—positive for calls, negative for puts. [SHOW 2] Holding delta shares for each option shorted to remove risk is called delta hedging. [SHOW 3] In our 1-step call, delta was 0.25. [SHOW 4] In our 2-step call, delta starts at 0.5064 and shifts to 0.7273 or 0 after 1 step. [SHOW 5] In the European put, delta starts at minus 0.4024 and moves to minus 0.1667 or minus 1.0000—proving hedges must be adjusted over time.
SOURCE: [Book §13.6, pp. 285–286]

---

## 13.7–13.8 Matching volatility and the binomial tree formulas

### Scene 16: Move from arbitrary up/down guesses to volatility-calibrated trees
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Choosing u and d to match the stock's volatility \u03c3"
2. Text: "Why it matters: Grounds the tree in observable market volatility rather than arbitrary percentages"
SAY:
[SHOW 1] So far, we assumed arbitrary percentage moves like 10% or 20%. Now we connect the tree's step sizes u and d directly to the stock's volatility. [SHOW 2] This matters because it turns the binomial tree into a practical pricing engine calibrated to real market data.
SOURCE: [Book §13.7, p. 286; §13.8, p. 288]

### Scene 17: Derive the Cox–Ross–Rubinstein formulas and apply them to the 2-year put
TEMPLATE: formula_derivation
DEFINES: \sigma, a, Girsanov's theorem
SHOW:
1. Text: "Volatility (\u03c3): Variance of return over step \u0394t equals \u03c3\u00b2\u0394t (same in real and risk-neutral worlds by Girsanov's theorem)"
2. Formula:
```latex
u = e^{\sigma\sqrt{\Delta t}}, \quad d = e^{-\sigma\sqrt{\Delta t}}
```
3. Formula:
```latex
p = \frac{a - d}{u - d}, \quad a = e^{r\Delta t}
```
4. Formula:
```latex
S_0 = 50, K = 52, r = 5\%, T = 2, \Delta t = 1, \sigma = 30\% \implies u = 1.3499, d = 0.7408, a = 1.0513, p = 0.5097
```
5. Text: "2-year American put value = \$7.43 (exercised at lower year-1 node)"
SAY:
[SHOW 1] Volatility, \u03c3, is defined so the return's variance over step \u0394t is \u03c3 squared \u0394t; by Girsanov's theorem, volatility stays the same whether we are in the real or risk-neutral world. [SHOW 2] Matching this variance gives Equations 13.15 and 13.16 for u and d, [SHOW 3] while Equations 13.17 and 13.18 define p using the growth factor a. [SHOW 4] Reprising our 2-year American put with 30% volatility gives u equal to 1.3499, d equal to 0.7408, a equal to 1.0513, and p equal to 0.5097, [SHOW 5] yielding an option value of \$7.43.
SOURCE: [Book §13.7, pp. 286–288; §13.8, pp. 288–289]

---

## 13.9–13.11 Increasing steps, DerivaGem, and options on other assets

### Scene 18: Link 2-step stock trees to multi-step trees and other asset classes
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Scaling to 30–500 steps and adapting a for indices, currencies, and futures"
2. Text: "Why it matters: Delivers accurate prices across all major exchange-traded underlyings"
SAY:
[SHOW 1] A 2-step tree is only a rough approximation. Next, we scale up to 30 or more steps—using DerivaGem up to 500 steps—and adapt the growth factor a for stock indices, currencies, and futures. [SHOW 2] This matters because the exact same tree framework prices options across virtually every major asset class.
SOURCE: [Book §13.9–13.11, pp. 288–294]

### Scene 19: Show convergence as steps increase and adapt a for indices, currencies, and futures
TEMPLATE: comparison_table
DEFINES: q, r_f, F_0
SHOW:
1. Text: "Steps: 30 steps = 31 terminal prices (~1 billion paths); 500 steps → \$7.47 (American) and \$6.76 (European, matching Black–Scholes)"
2. Table header: `| Underlying | Growth factor a | Example | Parameters | Tree value |`
3. Table row: `| Stock index (yield q) | e^{(r - q)\Delta t} | Ex. 13.1 (2-step) | S_0=810, K=800, \sigma=20%, q=2%, r=5%, 6m call | 53.39 |`
4. Table row: `| Currency (foreign rate r_f) | e^{(r - r_f)\Delta t} | Ex. 13.2 (3-step) | S_0=0.6100, K=0.6000, \sigma=12%, r_f=7%, r=5%, 3m Am. call | 0.019 |`
5. Table row: `| Futures (F_0) | 1 | Ex. 13.3 (3-step) | F_0=31, K=30, \sigma=30%, r=5%, 9m Am. put | 2.84 |`
SAY:
[SHOW 1] In practice, analysts use 30 or more steps—over 1 billion paths—and with 500 steps our American put converges to \$7.47 while the European put hits \$6.76, matching Black–Scholes–Merton. [SHOW 2] To price other underlyings, only the growth factor a changes while u and d stay the same. [SHOW 3] For a stock index yielding q, a uses r minus q, giving 53.39 in Example 13.1. [SHOW 4] For a currency with foreign rate r_f, a uses r minus r_f, giving 0.019 in Example 13.2. [SHOW 5] For futures, a equals 1, giving 2.84 in Example 13.3.
SOURCE: [Book §13.9–13.11, pp. 288–294]

### Scene 20: Recap the Chapter 13 binomial tree toolkit
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "13.1–13.2 No-arbitrage & risk-neutral valuation: Real-world up/down probabilities do not affect option prices"
2. Text: "13.3–13.5 Multi-step & American options: Roll backward; take max(continuation, early exercise)"
3. Text: "13.6 Delta: Hedge ratio \u0394 changes over time, requiring periodic rebalancing"
4. Text: "13.7–13.11 Calibration & other assets: u = e^{\u03c3\u221a\u0394t}, d = 1/u, and adjust a for dividends, currencies, or futures"
SAY:
[SHOW 1] To recap Chapter 13: no-arbitrage pricing on a 1-step tree leads to risk-neutral valuation, showing real-world probabilities do not enter the formula. [SHOW 2] Rolling backward across multi-step trees values European options, and comparing continuation against early exercise at each node values American options. [SHOW 3] Tracking delta across steps shows why hedges must be rebalanced. [SHOW 4] Finally, calibrating u and d to volatility and adjusting the growth factor a extends binomial trees to indices, currencies, and futures.
SOURCE: [Book §13.1–13.11, pp. 274–294]

---

🎬 Want me to continue with the **Chapter 13 Appendix** (deriving the Black–Scholes–Merton formula from a binomial tree) or move on to **Chapter 14 (Wiener processes and Itô's lemma)**?
## Appendix (Chapter 13) Derivation of the Black–Scholes–Merton option-pricing formula from a binomial tree

### Scene 21: Link multi-step binomial trees to the Black–Scholes–Merton limit
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Letting the number of binomial steps n → ∞"
2. Text: "Why it matters: Proves that the discrete binomial model converges to the Black–Scholes–Merton formula"
SAY:
[SHOW 1] In Section 13.9, we saw that increasing the number of steps in a binomial tree brings a European option price closer to the Black–Scholes–Merton value. Now, in the Chapter 13 Appendix, we let the number of steps n approach infinity. [SHOW 2] This matters because it bridges discrete-time trees and continuous-time pricing, proving why both approaches yield the exact same European call formula.
SOURCE: [Book §13 Appendix, p. 298]

### Scene 22: Express the n-step European call price as two binomial sums
TEMPLATE: formula_derivation
DEFINES: n, j, U_1, U_2
SHOW:
1. Text: "Setup: n steps of length T/n; j up moves and n − j down moves give S_0 u^j d^{n−j}"
2. Formula:
```latex
c = e^{-rT} \sum_{j=0}^{n} \frac{n!}{(n - j)!\, j!} p^j (1 - p)^{n - j} \max(S_0 u^j d^{n - j} - K,\, 0)
```
3. Formula:
```latex
c = e^{-rT}(S_0 U_1 - K U_2)
```
4. Formula:
```latex
U_1 = \sum_{j > \alpha} \frac{n!}{(n - j)!\, j!} p^j (1 - p)^{n - j} u^j d^{n - j}, \quad U_2 = \sum_{j > \alpha} \frac{n!}{(n - j)!\, j!} p^j (1 - p)^{n - j}
```
SAY:
[SHOW 1] Divide the option's life T into n steps of length T divided by n. After j up moves and n minus j down moves, the final stock price is S_0 u^j d^{n - j}. [SHOW 2] Equation 13A.1 prices the European call by taking the risk-neutral expected payoff across all j and discounting at rate r. [SHOW 3] Keeping only the in-the-money paths where j exceeds a threshold alpha splits the sum into Equation 13A.4: discounted S_0 U_1 minus K U_2, [SHOW 4] where Equations 13A.2 and 13A.3 define U_1 and U_2.
SOURCE: [Book §13 Appendix, pp. 298–299]

### Scene 23: Take the limit as n approaches infinity to obtain Black–Scholes–Merton
TEMPLATE: formula_derivation
DEFINES: N(x), d_1, d_2
SHOW:
1. Text: "As n → ∞, the binomial distribution approaches a normal distribution with cumulative function N(x)"
2. Formula:
```latex
U_2 \longrightarrow N\left(\frac{\ln(S_0 / K) + (r - \sigma^2 / 2)T}{\sigma\sqrt{T}}\right)
```
3. Formula:
```latex
U_1 \longrightarrow e^{rT} N\left(\frac{\ln(S_0 / K) + (r + \sigma^2 / 2)T}{\sigma\sqrt{T}}\right)
```
4. Formula:
```latex
c = S_0 N(d_1) - K e^{-rT} N(d_2), \quad d_1 = \frac{\ln(S_0 / K) + (r + \sigma^2 / 2)T}{\sigma\sqrt{T}}, \quad d_2 = d_1 - \sigma\sqrt{T}
```
SAY:
[SHOW 1] As n grows large, the binomial distribution converges to a normal distribution, whose cumulative probability function is N(x). [SHOW 2] Expanding the exponentials in u, d, and p shows that U_2 converges to Equation 13A.7, which is N of d_2. [SHOW 3] Reweighting the up probability to p* = pu / [pu + (1 − p)d] turns U_1 into Equation 13A.10, which is e^{rT} times N of d_1. [SHOW 4] Substituting U_1 and U_2 back into Equation 13A.4 gives the celebrated Black–Scholes–Merton European call formula.
SOURCE: [Book §13 Appendix, pp. 299–301]

---

## 14.1 The Markov property

### Scene 24: Transition from discrete binomial trees to continuous-time stochastic processes
TEMPLATE: roadmap
DEFINES: stochastic process, discrete-time, continuous-time, continuous-variable, discrete-variable
SHOW:
1. Text: "Where we are: Moving from discrete-time trees (Chapter 13) to continuous-time stochastic processes (Chapter 14)"
2. Text: "Classifications: Discrete-time vs. continuous-time; discrete-variable vs. continuous-variable"
3. Text: "Why it matters: Sets up the continuous-time stock-price model and Itô's lemma for Chapter 15"
SAY:
[SHOW 1] In Chapter 13, stock prices moved in discrete steps on a tree. Now, in Chapter 14, we model variables that change over time in an uncertain way—called stochastic processes—in continuous time. [SHOW 2] Stochastic processes can be discrete-time or continuous-time, and discrete-variable or continuous-variable. [SHOW 3] Building a continuous-time, continuous-variable process for stock prices matters because it gives us Itô's lemma and forms the foundation of the Black–Scholes–Merton model in Chapter 15.
SOURCE: [Book §14, p. 302]

### Scene 25: Define the Markov property for stock prices
TEMPLATE: definition_card
DEFINES: Markov process
SHOW:
1. Text: "Situation: A stock is trading at \$100 today"
2. Text: "Intuition: Its price 1 week, 1 month, or 1 year ago adds no extra information for predicting its future distribution"
3. Text: "Term: Markov process — only the current value of a variable is relevant for predicting the future"
SAY:
[SHOW 1] Suppose a stock is trading at \$100 right now. [SHOW 2] If we want to forecast its probability distribution at a future date, does it matter whether the stock was \$80 or \$120 a week ago, a month ago, or a year ago? Under the usual stock-price assumption, the past path is irrelevant—only today's \$100 price matters. [SHOW 3] A stochastic process with this property, where only the present value is relevant for predicting the future, is called a Markov process.
SOURCE: [Book §14.1, pp. 302–303]

### Scene 26: Address the misconception that the Markov property makes historical data useless
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Myth: If stock prices are Markov, historical stock data has no use at all"
2. Text: "Reality 1: The particular path followed in the past is irrelevant for predicting the future"
3. Text: "Reality 2: Statistical properties of past data are still useful for estimating parameters such as volatility"
SAY:
[SHOW 1] A common misconception is that if stock prices follow a Markov process, historical price data is completely useless. [SHOW 2] What the Markov property actually says is that the particular path a stock followed in the past—whether it rose or fell to reach \$100—does not change the probability distribution of its future price. [SHOW 3] However, as Hull notes, statistical properties of the stock's price history remain useful for estimating the parameters of the process, such as its volatility.
SOURCE: [Book §14.1, p. 303]

---

## 14.2 Continuous-time stochastic processes

### Scene 27: Link the Markov property to continuous-time Wiener processes
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Turning a Markov process into a precise continuous-time building block"
2. Text: "Why it matters: Creates the random shock term dz that drives all financial models in this book"
SAY:
[SHOW 1] Knowing that a stock price is Markov tells us that future changes over nonoverlapping periods are independent. Now we turn that idea into a formal continuous-time process. [SHOW 2] This matters because the resulting process—the Wiener process—provides the exact random shock term dz used throughout derivatives pricing.
SOURCE: [Book §14.2, pp. 303–305]

### Scene 28: Define a Wiener process and work through Example 14.1
TEMPLATE: definition_card
DEFINES: Wiener process, Brownian motion, z, \epsilon, dz, \phi(m, v)
SHOW:
1. Text: "Term: Wiener process (Brownian motion) — Markov process with mean change 0 and variance rate 1.0 per year; \u03d5(m, v) = normal with mean m, variance v"
2. Formula:
```latex
\Delta z = \epsilon\sqrt{\Delta t}, \quad \epsilon \sim \phi(0, 1)
```
3. Formula:
```latex
z(T) - z(0) = \sum_{i=1}^{N} \epsilon_i \sqrt{\Delta t} \sim \phi(0, T)
```
4. Text: "Example 14.1: z(0) = 25 → after 1 year: mean 25, std dev 1.0; after 5 years: mean 25, std dev \u221a5 = 2.236"
SAY:
[SHOW 1] A variable z follows a Wiener process—also known in physics as Brownian motion—if it is a Markov process with a mean change of 0 and a variance rate of 1.0 per year, where phi of m, v denotes a normal distribution with mean m and variance v. [SHOW 2] Over a small interval delta t, Equation 14.1 sets the change in z equal to a standard normal variable epsilon times the square root of delta t, and changes in different intervals are independent. [SHOW 3] Over a longer period T, Equation 14.2 gives a normal change with mean 0 and standard deviation square root of T. [SHOW 4] In Example 14.1, starting at 25, uncertainty grows with the square root of time: 1.0 after 1 year and 2.236 after 5 years.
SOURCE: [Book §14.2, pp. 303–305]

### Scene 29: Define generalized Wiener processes and Itô processes, and work through Example 14.2
TEMPLATE: worked_example
DEFINES: drift rate, variance rate, generalized Wiener process, Itô process, a, b, x
SHOW:
1. Text: "Terms: Drift rate = mean change per unit time; variance rate = variance per unit time"
2. Formula:
```latex
dx = a\,dt + b\,dz \quad \text{(generalized Wiener process, constants } a, b\text{)}
```
3. Text: "Example 14.2: Cash starts at 50 (in \$000s), drift a = 20/yr, variance rate b^2 = 900/yr"
4. Text: "After 1 year: mean = 70, std dev = \u221a900 = 30; after 6 months: mean = 60, std dev = 30\u221a0.5 = 21.21"
5. Formula:
```latex
dx = a(x, t)\,dt + b(x, t)\,dz \quad \text{(It\^o process)}
```
SAY:
[SHOW 1] A basic Wiener process has a drift rate—mean change per unit time—of 0 and a variance rate of 1.0. [SHOW 2] Adding a constant drift a and scaling the noise by b gives Equation 14.3, a generalized Wiener process with drift rate a and variance rate b squared. [SHOW 3] In Example 14.2, a company's cash starts at 50 thousand dollars with drift 20 and variance rate 900 per year. [SHOW 4] After 1 year, cash is normal with mean 70 and standard deviation 30; after 6 months, mean 60 and standard deviation 21.21. [SHOW 5] Allowing a and b to depend on x and t gives Equation 14.4, an Itô process.
SOURCE: [Book §14.2, pp. 305–308]

---

## 14.3–14.5 The process for a stock price, parameters, and correlated processes

### Scene 30: Transition from general Itô processes to the stock-price model
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Choosing a(S, t) and b(S, t) to model a non-dividend-paying stock"
2. Text: "Why it matters: Captures percentage returns rather than dollar changes, and handles multiple correlated assets"
SAY:
[SHOW 1] In Section 14.2, we built generalized Wiener and Itô processes. Now we ask: which specific drift and noise terms fit a real stock price? [SHOW 2] This matters because investors care about percentage returns—not fixed dollar swings—and because real portfolios often depend on multiple correlated stocks.
SOURCE: [Book §14.3–14.5, pp. 308–313]

### Scene 31: Derive geometric Brownian motion for a stock price
TEMPLATE: formula_derivation
DEFINES: geometric Brownian motion, \mu, S
SHOW:
1. Text: "Situation: Investors demand the same 14% expected percentage return whether S is \$10 or \$50"
2. Text: "Intuition: Both expected dollar drift (\u03bcS) and standard deviation (\u03c3S) are proportional to S"
3. Formula:
```latex
\frac{dS}{S} = \mu\,dt + \sigma\,dz
```
4. Formula:
```latex
\frac{\Delta S}{S} = \mu\,\Delta t + \sigma\epsilon\sqrt{\Delta t} \sim \phi(\mu\,\Delta t,\, \sigma^2\,\Delta t)
```
SAY:
[SHOW 1] A generalized Wiener process with constant dollar drift fails for stocks: if investors require a 14% expected return at \$10, they also require 14% at \$50, not the same dollar gain. [SHOW 2] Similarly, return uncertainty is proportional to the stock price. [SHOW 3] Setting expected drift to mu times S and volatility to sigma times S gives Equation 14.6, geometric Brownian motion, where mu is expected return and sigma is volatility. [SHOW 4] In discrete time, Equations 14.7 and 14.9 show the short-term percentage return is normal with mean mu delta t and variance sigma squared delta t.
SOURCE: [Book §14.3, pp. 308–309]

### Scene 32: Simulate geometric Brownian motion in Example 14.3 and Table 14.1
TEMPLATE: worked_example
DEFINES: Monte Carlo simulation
SHOW:
1. Text: "Example 14.3: Non-dividend stock, \u03bc = 0.15, \u03c3 = 0.30, 1-week step (\u0394t = 0.0192)"
2. Formula:
```latex
\Delta S = 0.00288\,S + 0.0416\,S\epsilon
```
3. Text: "Monte Carlo simulation (Table 14.1): Start at \$100.00; week 1 \u03b5 = 0.52 → \u0394S = 2.45 → \$102.45"
4. Text: "Week 2 \u03b5 = 1.44 → \u0394S = 6.43 → \$108.88; after 10 weeks → \$111.54"
SAY:
[SHOW 1] In Example 14.3, a stock has a 15% expected return, 30% volatility, and a 1-week step of 0.0192 years. [SHOW 2] Plugging those into Equation 14.8 gives Equation 14.10: the weekly price change equals 0.00288 times S plus 0.0416 times S times epsilon. [SHOW 3] To visualize this, Monte Carlo simulation samples independent standard normal shocks. Starting at \$100.00 in Table 14.1, a first draw of 0.52 adds \$2.45 to reach \$102.45. [SHOW 4] A second draw of 1.44 adds \$6.43 to reach \$108.88, and continuing for 10 weeks produces one sample path ending at \$111.54.
SOURCE: [Book §14.3, pp. 309–311]

### Scene 33: Explain the parameters \mu and \sigma and correlated stochastic processes
TEMPLATE: concept_card
DEFINES: \rho
SHOW:
1. Text: "Parameters: \u03bc depends on risk and interest rates (usually irrelevant for derivative pricing); \u03c3 is critical (typically 15%–60%)"
2. Formula:
```latex
dx_1 = a_1\,dt + b_1\,dz_1, \quad dx_2 = a_2\,dt + b_2\,dz_2
```
3. Text: "Correlated processes: Sample \u03b5_1 and \u03b5_2 from a bivariate normal distribution with correlation \u03c1"
SAY:
[SHOW 1] In Section 14.4, mu depends on risk and interest rates, yet derivative prices generally do not depend on mu at all. Volatility sigma, typically 15% to 60% for stocks, is critical and approximates the 1-year return standard deviation. [SHOW 2] In Section 14.5, when two variables x_1 and x_2 follow processes driven by dz_1 and dz_2, [SHOW 3] any nonzero correlation rho means we sample their discrete shocks epsilon_1 and epsilon_2 from a bivariate normal distribution with correlation rho.
SOURCE: [Book §14.4–14.5, pp. 311–313]

---

## 14.6–14.7 Itô's lemma, the lognormal property, and Appendix

### Scene 34: Link stock-price dynamics to functions of the stock price
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Finding the stochastic process followed by any derivative G(S, t)"
2. Text: "Why it matters: Proves S and G share the same dz (enabling hedging) and shows future stock prices are lognormal"
SAY:
[SHOW 1] A stock option's price is a function of the stock price and time. Now that we have a model for the stock price S, we need the process followed by a function G of S and t. [SHOW 2] This matters for two reasons: it proves S and G share the exact same random shock dz—key to Black–Scholes–Merton—and it reveals the lognormal distribution of future stock prices.
SOURCE: [Book §14.6, p. 313]

### Scene 35: State Itô's lemma and apply it to forward contracts
TEMPLATE: formula_derivation
DEFINES: Itô's lemma, G
SHOW:
1. Text: "Term: Itô's lemma (K. Itô, 1951) — stochastic process for a function G(x, t) when dx = a(x, t) dt + b(x, t) dz"
2. Formula:
```latex
dG = \left(\frac{\partial G}{\partial x} a + \frac{\partial G}{\partial t} + \frac{1}{2}\frac{\partial^2 G}{\partial x^2} b^2\right) dt + \frac{\partial G}{\partial x} b\,dz
```
3. Formula:
```latex
dG = \left(\frac{\partial G}{\partial S}\mu S + \frac{\partial G}{\partial t} + \frac{1}{2}\frac{\partial^2 G}{\partial S^2}\sigma^2 S^2\right) dt + \frac{\partial G}{\partial S}\sigma S\,dz
```
4. Formula:
```latex
F = S e^{r(T - t)} \implies dF = (\mu - r)F\,dt + F\sigma\,dz
```
SAY:
[SHOW 1] Discovered by K. Itô in 1951, Itô's lemma gives the process for a smooth function G of x and t. [SHOW 2] Equation 14.12 includes an extra second-derivative term in the drift—stemming from the Appendix result that delta x squared approaches b squared dt rather than vanishing. [SHOW 3] Applying this to geometric Brownian motion gives Equation 14.14, where G and S are driven by the same dz. [SHOW 4] For a forward price F = S e^{r(T - t)}, Itô's lemma gives Equation 14.16: F also follows geometric Brownian motion with growth rate mu minus r.
SOURCE: [Book §14.6, pp. 313–314; §14 Appendix, pp. 319–320]

### Scene 36: Derive the lognormal property of stock prices
TEMPLATE: formula_derivation
DEFINES: lognormal distribution
SHOW:
1. Text: "Apply Itô's lemma (Eq. 14.14) to G = ln S"
2. Formula:
```latex
\frac{\partial G}{\partial S} = \frac{1}{S}, \quad \frac{\partial^2 G}{\partial S^2} = -\frac{1}{S^2}, \quad \frac{\partial G}{\partial t} = 0
```
3. Formula:
```latex
dG = \left(\mu - \frac{\sigma^2}{2}\right) dt + \sigma\,dz
```
4. Formula:
```latex
\ln S_T \sim \phi\left[\ln S_0 + \left(\mu - \frac{\sigma^2}{2}\right)T,\, \sigma^2 T\right]
```
5. Text: "Term: Lognormal distribution — natural logarithm of S_T is normally distributed"
SAY:
[SHOW 1] Next, apply Equation 14.14 to G equal to the natural log of S. [SHOW 2] The first derivative is 1 over S, the second derivative is minus 1 over S squared, and the time derivative is 0. [SHOW 3] Substituting into Itô's lemma gives Equation 14.17: the log of S follows a generalized Wiener process with constant drift mu minus half sigma squared and variance rate sigma squared. [SHOW 4] Therefore, Equation 14.19 shows the log of the terminal stock price is normal, [SHOW 5] meaning S_T itself has a lognormal distribution.
SOURCE: [Book §14.7, pp. 314–315]

### Scene 37: Recap Chapter 14's continuous-time toolkit
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "14.1–14.2 Markov & Wiener processes: Future depends only on present; dz has mean 0, variance dt"
2. Text: "14.3–14.5 Geometric Brownian motion: dS/S = \u03bc dt + \u03c3 dz; correlated assets use correlated dz's"
3. Text: "14.6–14.7 Itô's lemma & lognormality: G(S, t) shares the same dz as S; \u2202\u00b2G/\u2202S\u00b2 term shifts drift; S_T is lognormal"
4. Text: "Next up: Using Itô's lemma to derive the Black–Scholes–Merton model (Chapter 15)"
SAY:
[SHOW 1] To recap Chapter 14: stock prices are modeled as Markov processes built on Wiener shocks dz with mean 0 and variance dt. [SHOW 2] Scaling drift and volatility by the stock price gives geometric Brownian motion, which extends to correlated assets. [SHOW 3] Itô's lemma gives the process for any derivative G of S and t—sharing the exact same dz—and proves that terminal stock prices are lognormal. [SHOW 4] Next, in Chapter 15, we use Itô's lemma to eliminate dz and derive the Black–Scholes–Merton differential equation.
SOURCE: [Book §14, pp. 302–320]

---

🎬 Want me to continue with **Chapter 15 (The Black–Scholes–Merton model)** in the same format, or turn any of these chapters into a slide deck or audio briefing?

## 12.3 Spreads

### Scene 1: Link stock-plus-option positions to multi-option spreads
TEMPLATE: roadmap
DEFINES: spread trading strategy
SHOW:
1. Text: "Where we are: Moving from 1 stock + 1 option (§12.2) to 2 or more options of the same type (§12.3)"
2. Text: "Term: Spread trading strategy — 2 or more calls, or 2 or more puts"
3. Text: "Why it matters: Shapes directional or calm-market bets while capping cost and risk"
SAY:
[SHOW 1] In Section 12.2, we paired a single option with its underlying stock. Now we leave the stock aside and combine 2 or more options of the same type—all calls or all puts. [SHOW 2] A position built this way is called a spread trading strategy. [SHOW 3] This matters because trading multiple options of the same type lets you target rising, falling, or steady markets while keeping both your up-front cost and your risk bounded.
SOURCE: [Book §12.3, p. 258]

### Scene 2: Define bull spreads using call options
TEMPLATE: definition_card
DEFINES: bull spread, K_1, K_2, S_T
SHOW:
1. Text: "Situation: You expect the stock price to rise, but a single call feels too expensive"
2. Text: "Intuition: Buy a call at lower strike K_1; sell a call at higher strike K_2 (same expiration)"
3. Text: "Term: Bull spread (can also be created using puts)"
4. Formula:
```latex
\text{Payoff} = \begin{cases} 0 & \text{if } S_T \le K_1 \\ S_T - K_1 & \text{if } K_1 < S_T < K_2 \\ K_2 - K_1 & \text{if } S_T > K_2 \end{cases}
```
SAY:
[SHOW 1] Suppose you expect a stock to rise, so you want a call option, but the premium is steep. [SHOW 2] To lower the cost, you buy a European call at a lower strike price, K_1, and sell a European call at a higher strike price, K_2, with the same expiration. Selling the higher-strike call brings in cash, in exchange for capping your upside. [SHOW 3] This is a bull spread, which can also be built with puts. [SHOW 4] At expiration, with terminal stock price S_T, the payoff is 0 below K_1, S_T minus K_1 in between, and capped at K_2 minus K_1 above K_2.
SOURCE: [Book §12.3, pp. 258–259]

### Scene 3: Work through Example 12.2 for a bull call spread
TEMPLATE: worked_example
DEFINES: c_1, c_2
SHOW:
1. Text: "Example 12.2: Buy 3-month call (K_1 = \$30) at c_1 = \$3; sell 3-month call (K_2 = \$35) at c_2 = \$1"
2. Formula:
```latex
\text{Cost} = c_1 - c_2
```
3. Formula:
```latex
\text{Cost} = \$3 - \$1 = \$2
```
4. Formula:
```latex
\text{Profit} = \text{Payoff} - \text{Cost}
```
5. Formula:
```latex
\text{Profit} = \begin{cases} 0 - 2 = -2 & \text{if } S_T \le 30 \\ (S_T - 30) - 2 = S_T - 32 & \text{if } 30 < S_T < 35 \\ (35 - 30) - 2 = 3 & \text{if } S_T > 35 \end{cases}
```
SAY:
[SHOW 1] Let us trace Example 12.2: you buy a 3-month European call with strike \$30 for \$3 and sell a 3-month European call with strike \$35 for \$1. [SHOW 2] The initial cost is the price of the call bought minus the price of the call sold. [SHOW 3] Subtracting \$1 from \$3 gives a \$2 cost. [SHOW 4] Profit equals final payoff minus initial cost. [SHOW 5] Below \$30, payoff is 0 so profit is minus 2; between \$30 and \$35, profit is the stock price minus 32; above \$35, payoff is \$5 so profit is capped at 3.
SOURCE: [Book §12.3, pp. 258–259]

### Scene 4: Define bear spreads using put options
TEMPLATE: definition_card
DEFINES: bear spread
SHOW:
1. Text: "Situation: You expect the stock price to decline, and want to reduce the put cost"
2. Text: "Intuition: Buy a put at higher strike K_2; sell a put at lower strike K_1 (K_1 < K_2)"
3. Text: "Term: Bear spread (can also be created using calls)"
4. Formula:
```latex
\text{Payoff} = \begin{cases} K_2 - K_1 & \text{if } S_T \le K_1 \\ K_2 - S_T & \text{if } K_1 < S_T < K_2 \\ 0 & \text{if } S_T > K_2 \end{cases}
```
SAY:
[SHOW 1] Now flip the outlook: suppose you expect the stock price to fall, but want to limit your up-front cash outflow. [SHOW 2] You buy a European put with a higher strike price, K_2, and sell a European put with a lower strike price, K_1. Collecting the cheaper put's price lowers your cost, while capping your gain if the stock plunges. [SHOW 3] This is a bear spread, and it can also be built using calls. [SHOW 4] Its payoff is K_2 minus K_1 below K_1, K_2 minus the stock price in between, and 0 above K_2.
SOURCE: [Book §12.3, pp. 260–261]

### Scene 5: Work through Example 12.3 for a bear put spread
TEMPLATE: worked_example
DEFINES: p_1, p_2
SHOW:
1. Text: "Example 12.3: Buy 3-month put (K_2 = \$35) at p_2 = \$3; sell 3-month put (K_1 = \$30) at p_1 = \$1"
2. Formula:
```latex
\text{Cost} = p_2 - p_1
```
3. Formula:
```latex
\text{Cost} = \$3 - \$1 = \$2
```
4. Formula:
```latex
\text{Profit} = \text{Payoff} - \text{Cost}
```
5. Formula:
```latex
\text{Profit} = \begin{cases} (35 - 30) - 2 = +3 & \text{if } S_T \le 30 \\ (35 - S_T) - 2 = 33 - S_T & \text{if } 30 < S_T < 35 \\ 0 - 2 = -2 & \text{if } S_T > 35 \end{cases}
```
SAY:
[SHOW 1] In Example 12.3, an investor buys a 3-month European put at strike \$35 for \$3 and sells a 3-month European put at strike \$30 for \$1. [SHOW 2] The up-front cost is the higher-strike put price minus the lower-strike put price. [SHOW 3] Paying \$3 and receiving \$1 leaves a net cost of \$2. [SHOW 4] Subtracting that \$2 cost from the payoff gives the profit. [SHOW 5] Below \$30, the \$5 payoff yields a +3 profit; between \$30 and \$35, profit is 33 minus the stock price; above \$35, both expire worthless for a loss of 2.
SOURCE: [Book §12.3, pp. 260–261]

### Scene 6: Derive the payoff and present value of a box spread
TEMPLATE: formula_derivation
DEFINES: box spread, r, T
SHOW:
1. Text: "Situation: Combine a bull call spread (K_1, K_2) and a bear put spread (K_1, K_2)"
2. Text: "Term: Box spread (risk-free rate = r, time to maturity = T)"
3. Formula:
```latex
\text{Payoff} = (K_2 - K_1) \quad \text{for all } S_T
```
4. Formula:
```latex
\text{Value} = (K_2 - K_1)e^{-rT}
```
5. Formula:
```latex
\text{Snapshot 12.1: } (60 - 55)e^{-0.08 \times 2/12} = 5e^{-0.08 \times 2/12} = \$4.93
```
SAY:
[SHOW 1] What if you combine a bull call spread and a bear put spread with the same strikes, K_1 and K_2? [SHOW 2] This 4-option package is a box spread, where r is the risk-free rate and T is time to maturity. [SHOW 3] Across every terminal stock price, the two spreads' payoffs always sum to the constant difference between the strikes. [SHOW 4] With European options, that guaranteed payoff is worth its present value discounted at the risk-free rate. [SHOW 5] With strikes \$55 and \$60, an 8% rate, and 2 months to maturity, the \$5 payoff is worth \$4.93 today.
SOURCE: [Book §12.3, pp. 262–263]

### Scene 7: Address the misconception that box-spread arbitrage works with American options
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Myth: Selling a 2-month CBOE box spread (K_1 = \$55, K_2 = \$60) for \$5.10 locks in riskless profit over \$4.93"
2. Text: "Reality 1: CBOE stock options are American, not European"
3. Text: "Reality 2: American bear put spread costs \$4.56 (vs. \$4.23 European), so American box = \$0.70 + \$4.56 = \$5.26"
4. Text: "Consequence: Your short \$60 put is exercised against you almost immediately"
SAY:
[SHOW 1] Business Snapshot 12.1 warns against a costly misconception: suppose a trader offers \$5.10 for you to sell a 2-month CBOE box spread with strikes \$55 and \$60, above the \$4.93 European value. Easy arbitrage? [SHOW 2] In reality, box-spread arbitrage works only with European options, whereas CBOE stock options are American. [SHOW 3] Because American puts cost more, the American bear put spread is \$4.56 instead of \$4.23, making the American box worth \$5.26—more than \$5.10. [SHOW 4] Worse, the \$60 put you sold would be exercised against you almost immediately.
SOURCE: [Book §12.3, p. 263]

### Scene 8: Work through a butterfly spread numerical example
TEMPLATE: worked_example
DEFINES: butterfly spread, K_3
SHOW:
1. Text: "Situation: Stock is \$61; you expect little movement over the next 6 months"
2. Text: "Term: Butterfly spread — buy 1 call at K_1 = \$55 (\$10), buy 1 call at K_3 = \$65 (\$5), sell 2 calls at K_2 = \$60 (\$7 each)"
3. Formula:
```latex
\text{Cost} = c_1 + c_3 - 2c_2
```
4. Formula:
```latex
\text{Cost} = \$10 + \$5 - (2 \times \$7) = \$1
```
5. Text: "If S_T < \$55 or S_T > \$65: payoff = \$0, net loss = \$1; profit between \$56 and \$64; max profit = \$4 at S_T = \$60"
SAY:
[SHOW 1] Suppose a stock is \$61 and you expect very little movement over the next 6 months. [SHOW 2] You can build a butterfly spread by buying 1 call at \$55 for \$10, buying 1 call at a higher strike K_3 of \$65 for \$5, and selling 2 calls at the midpoint \$60 for \$7 each. [SHOW 3] The initial cost equals the two outer call prices minus twice the middle call price. [SHOW 4] Adding \$10 and \$5 and subtracting 2 times \$7 gives a \$1 cost. [SHOW 5] Outside \$55 to \$65 you lose \$1; between \$56 and \$64 you profit, peaking at \$4 at \$60.
SOURCE: [Book §12.3, pp. 263–264]

### Scene 9: Introduce calendar spreads and diagonal spreads
TEMPLATE: definition_card
DEFINES: calendar spread, neutral calendar spread, bullish calendar spread, bearish calendar spread, reverse calendar spread, diagonal spread
SHOW:
1. Text: "Situation: Options share the same strike price K, but have different expiration dates"
2. Text: "Term: Calendar spread — sell short-maturity option, buy longer-maturity option (profits if S_T is near K)"
3. Text: "Variants: Neutral (K near current price), bullish (higher K), bearish (lower K), reverse (buy short, sell long)"
4. Text: "Term: Diagonal spread — both strike price and expiration date differ"
SAY:
[SHOW 1] So far, all options in a spread shared the same expiration date. What if we match the strike price instead and vary the expiration? [SHOW 2] Selling a short-maturity option and buying a longer-maturity one at the same strike creates a calendar spread, which profits if the stock finishes near the strike when the short option expires. [SHOW 3] Picking a strike near today's price gives a neutral calendar spread; a higher strike is a bullish calendar spread; a lower strike is a bearish calendar spread; flipping the legs gives a reverse calendar spread. [SHOW 4] Varying both strike and expiration creates a diagonal spread.
SOURCE: [Book §12.3, pp. 265–266]

---

## 12.4 Combinations

### Scene 10: Transition from same-type spreads to mixed call-and-put combinations
TEMPLATE: roadmap
DEFINES: combination
SHOW:
1. Text: "Where we are: Moving from same-type options (§12.3) to both calls and puts on the same stock (§12.4)"
2. Text: "Term: Combination"
3. Text: "Why it matters: Lets you profit from large price swings without betting on direction"
SAY:
[SHOW 1] Every spread in Section 12.3 used options of a single type—either all calls or all puts. Now we mix both calls and puts on the same stock. [SHOW 2] An option strategy that takes positions in both calls and puts on the same stock is called a combination. [SHOW 3] This matters because combinations let you bet on big price moves even when you have no idea whether the stock will surge or plunge.
SOURCE: [Book §12.4, p. 266]

### Scene 11: Work through a straddle example
TEMPLATE: worked_example
DEFINES: straddle, bottom straddle, top straddle, K
SHOW:
1. Text: "Situation: Stock is \$69; you expect a big 3-month move in either direction"
2. Text: "Term: Straddle (bottom straddle) — buy 3-month call (\$4) and 3-month put (\$3) at strike K = \$70"
3. Formula:
```latex
\text{Initial investment} = c + p
```
4. Formula:
```latex
\text{Initial investment} = \$4 + \$3 = \$7
```
5. Text: "S_T = \$69 → loss \$6; worst-case S_T = \$70 → loss \$7; S_T = \$90 → profit \$13; S_T = \$55 → profit \$8 (reverse = top straddle)"
SAY:
[SHOW 1] Suppose a stock trades at \$69 and you expect a big move within 3 months, up or down. [SHOW 2] You can set up a straddle—also called a bottom straddle—by buying both a call for \$4 and a put for \$3 at the same strike price K of \$70. [SHOW 3] The initial investment is the call price plus the put price, [SHOW 4] totaling \$7. [SHOW 5] If the stock stays at \$69, the put pays \$1 so you lose \$6; at \$70 you lose all \$7. Jump to \$90 and you make \$13; drop to \$55 and you make \$8. Selling both instead is a risky top straddle.
SOURCE: [Book §12.4, pp. 267–268]

### Scene 12: Address the misconception that straddles profit whenever a big move is expected
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Myth: Buying a straddle before a takeover bid or major lawsuit is an easy win"
2. Text: "Reality 1: If other investors expect the same jump, call and put prices are already higher"
3. Text: "Reality 2: Higher premiums shift the V-shaped profit curve down, demanding a bigger move"
4. Text: "Takeaway: Your view must differ from the market's—and be right"
SAY:
[SHOW 1] Business Snapshot 12.2 highlights a classic misconception: if a company faces a takeover bid or a major lawsuit, buying a straddle seems like an obvious winner. [SHOW 2] In reality, if most market participants expect the same big move, option prices are already bid up. [SHOW 3] Paying higher premiums shifts the straddle's V-shaped profit pattern downward, so the stock has to move much farther before you break even. [SHOW 4] To profit from a straddle, your expectation of a big move must differ from the rest of the market—and turn out to be right.
SOURCE: [Book §12.4, p. 268]

### Scene 13: Compare strips, straps, and strangles
TEMPLATE: comparison_table
DEFINES: strip, strap, strangle, bottom vertical combination, top vertical combination
SHOW:
1. Table header: `| Combination | Position | Strike(s) | Market view | Key trade-off |`
2. Table row: `| Strip | Long 1 call + Long 2 puts | Same K | Big move, drop more likely | Tilted toward downside profit |`
3. Table row: `| Strap | Long 2 calls + Long 1 put | Same K | Big move, rise more likely | Tilted toward upside profit |`
4. Table row: `| Strangle (bottom vertical combination) | Long 1 put (K_1) + Long 1 call (K_2) | K_1 < K_2 | Big move, direction uncertain | Smaller loss near center, needs bigger move to profit (sale = top vertical combination) |`
SAY:
[SHOW 1] Three related combinations tailor your bet on a big move. [SHOW 2] A strip—1 long call and 2 long puts at the same strike—bets on a big move where a drop is more likely. [SHOW 3] A strap—2 long calls and 1 long put at the same strike—bets on a big move where a rise is more likely. [SHOW 4] A strangle, or bottom vertical combination, buys a put at K_1 and a call at a higher K_2: it loses less in the middle, but needs a larger swing to profit; selling both is a risky top vertical combination.
SOURCE: [Book §12.4, pp. 268–269]

### Scene 14: Recap spreads and combinations
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "12.3 Spreads (same option type): Bull & bear (direction), box (constant payoff), butterfly (calm market), calendar & diagonal (different expirations)"
2. Text: "12.4 Combinations (calls + puts): Straddle (symmetric big move), strip & strap (tilted big move), strangle (wider strikes)"
3. Text: "Next up: Using butterfly spikes to approximate any payoff (§12.5)"
SAY:
[SHOW 1] To recap: in Section 12.3, we combined options of the same type into spreads—bull and bear spreads for directional views, box spreads for constant European payoffs, butterfly spreads for calm markets, and calendar and diagonal spreads across expirations. [SHOW 2] In Section 12.4, we mixed calls and puts into combinations—straddles, strips, straps, and strangles—to trade large price swings. [SHOW 3] Next, in Section 12.5, we see how narrow butterfly spreads act as building blocks to approximate any terminal payoff shape.
SOURCE: [Book §12.3–12.4, pp. 258–269]

---

🎬 Want me to continue with **12.5 Other payoffs**, or turn these 14 scenes into a slide deck or audio briefing?
## 12.5 Other payoffs

### Scene 15: Link named combinations to arbitrary terminal payoff engineering
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Moving from named combinations (§12.4) to building any payoff shape (§12.5)"
2. Text: "Why it matters: Shows how standard European options act as universal building blocks"
SAY:
[SHOW 1] In Section 12.4, we combined calls and puts into named strategies like straddles and strangles. Now, in Section 12.5, we ask a broader question: can we construct any payoff pattern we want at expiration? [SHOW 2] This matters because it reveals how standard European options serve as universal building blocks for custom financial payoffs.
SOURCE: [Book §12.5, p. 269]

### Scene 16: Show how narrow butterfly spreads act as spike building blocks
TEMPLATE: concept_card
DEFINES: spike payoff, T
SHOW:
1. Text: "Idealized setting: European options expiring at time T exist for every possible strike price"
2. Text: "Building block: Butterfly spread (long K_1, long K_3, short 2 at K_2, with K_3 − K_2 = K_2 − K_1) forms a spike payoff"
3. Formula:
```latex
K_1 < K_2 < K_3, \quad K_3 - K_2 = K_2 - K_1
```
4. Text: "As K_1 and K_3 move closer together, the spike becomes smaller — combining many small spikes approximates any payoff function"
SAY:
[SHOW 1] Imagine that European options expiring at time T were available at every single possible strike price. [SHOW 2] Recall from Section 12.3 that a butterfly spread—buying options at K_1 and K_3 while selling 2 options at the midpoint K_2—produces a triangular spike payoff centered at K_2. [SHOW 3] Here the outer strikes sit equal distances above and below K_2. [SHOW 4] As K_1 and K_3 move closer together, the spike shrinks, and combining many tiny spikes in the right proportions approximates any payoff function at time T as accurately as desired.
SOURCE: [Book §12.5, pp. 269–270]

### Scene 17: Recap spreads, combinations, and custom payoff construction
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "12.3 Spreads (same option type): Bull, bear, box, butterfly, calendar, and diagonal spreads"
2. Text: "12.4 Combinations (calls + puts): Straddles, strips, straps, and strangles"
3. Text: "12.5 Other payoffs: Narrow butterfly spikes approximate any terminal payoff function at time T"
SAY:
[SHOW 1] To wrap up this lesson: in Section 12.3, we built spreads using options of the same type—bull and bear spreads for directional views, box spreads, butterfly spreads, plus calendar and diagonal spreads across expirations. [SHOW 2] In Section 12.4, we mixed calls and puts into straddles, strips, straps, and strangles to trade large price swings. [SHOW 3] Finally, Section 12.5 showed that narrow butterfly spikes can be combined to approximate any payoff function at expiration.
SOURCE: [Book §12.3–12.5, pp. 258–270]

---

🎬 Would you like to turn this complete **12.3–12.5** script into a slide deck or an audio briefing, or move on to **Chapter 13 (Binomial trees)**?
## 13.1 A one-step binomial model and a no-arbitrage argument

### Scene 18: Link Chapter 12's option payoffs to pricing options on a tree
TEMPLATE: roadmap
DEFINES: binomial tree, random walk
SHOW:
1. Text: "Where we are: Moving from option payoffs at expiration (Chapter 12) to pricing options today (Chapter 13)"
2. Text: "Model: Stock follows a random walk on a binomial tree"
3. Text: "Why it matters: No-arbitrage pricing on 1 step scales to American options and Black–Scholes–Merton"
SAY:
[SHOW 1] In Chapter 12, we focused on what option strategies pay off at expiration. Now, in Chapter 13, we ask what an option is worth today. [SHOW 2] We model the stock as following a random walk on a binomial tree—a diagram showing percentage up or down moves over each time step. [SHOW 3] Mastering this 1-step no-arbitrage argument matters because it scales directly to American options and converges to the Black–Scholes–Merton model.
SOURCE: [Book §13, p. 274; §13.1, p. 274]

### Scene 19: Build a riskless portfolio to price a 1-step call option
TEMPLATE: worked_example
DEFINES: f, \Delta
SHOW:
1. Text: "Situation: Stock is \$20; in 3 months it will be \$22 or \$18. Value a 3-month call with strike \$21 (r = 12%)"
2. Text: "Portfolio: Buy \u0394 shares and short 1 call option (current price = f)"
3. Formula:
```latex
22\Delta - 1 = 18\Delta
```
4. Formula:
```latex
\Delta = 0.25
```
5. Formula:
```latex
\text{PV of portfolio} = 4.5 e^{-0.12 \times 3/12} = 4.367
```
6. Formula:
```latex
20 \times 0.25 - f = 4.367 \implies f = 0.633
```
SAY:
[SHOW 1] Suppose a \$20 stock will be either \$22 or \$18 in 3 months, and we want to price a 3-month European call with a \$21 strike when the risk-free rate is 12%. [SHOW 2] We buy delta shares and short 1 call, whose price today is f. [SHOW 3] Setting the up-move value equal to the down-move value removes all risk, [SHOW 4] requiring 0.25 shares per call and guaranteeing \$4.50 in 3 months. [SHOW 5] Discounting \$4.50 at 12% gives \$4.367 today. [SHOW 6] Subtracting from the \$5 share cost yields a call price of \$0.633.
SOURCE: [Book §13.1, pp. 274–276]

### Scene 20: Generalize the 1-step binomial pricing formulas
TEMPLATE: formula_derivation
DEFINES: S_0, u, d, f_u, f_d, p, r, T
SHOW:
1. Text: "General 1-step tree: Stock S_0 moves to S_0 u (option payoff f_u) or S_0 d (payoff f_d) over time T at rate r"
2. Formula:
```latex
\Delta = \frac{f_u - f_d}{S_0 u - S_0 d}
```
3. Formula:
```latex
f = e^{-rT}\left[p f_u + (1 - p) f_d\right]
```
4. Formula:
```latex
p = \frac{e^{rT} - d}{u - d}
```
5. Formula:
```latex
p = \frac{e^{0.12 \times 3/12} - 0.9}{1.1 - 0.9} = 0.6523, \quad f = e^{-0.12 \times 0.25}(0.6523 \times 1 + 0.3477 \times 0) = 0.633
```
SAY:
[SHOW 1] Now generalize: over time T at risk-free rate r, a stock S_0 moves up by factor u with option payoff f_u, or down by factor d with payoff f_d. [SHOW 2] Equation 13.1 sets the share holding to the change in option payoff divided by the change in stock price. [SHOW 3] Substituting this into our riskless portfolio gives Equation 13.2: the option price equals a weighted average of f_u and f_d discounted at r, [SHOW 4] where p in Equation 13.3 depends only on r, T, u, and d. [SHOW 5] Plugging in our example's numbers gives p equal to 0.6523 and f equal to 0.633.
SOURCE: [Book §13.1, pp. 276–277]

### Scene 21: Address the misconception that a higher up-move probability raises a call's price
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Myth: If the real-world probability of an up move rises from 0.5 to 0.9, a call option becomes worth more"
2. Text: "Reality: Equation (13.2) gives the exact same option price in both cases"
3. Text: "Why: We value the option in terms of the stock price, which already embeds those probabilities"
SAY:
[SHOW 1] It seems intuitive that if the real-world probability of an up move rises from 0.5 to 0.9, a call option should be worth more and a put worth less. [SHOW 2] Yet Equation 13.2 gives the exact same price in both cases, because real-world probabilities never appear in the formula. [SHOW 3] The key is that we are valuing the option relative to the current stock price, and investors' expectations of future up or down moves are already built into that stock price.
SOURCE: [Book §13.1, pp. 277–278]

---

## 13.2 Risk-neutral valuation

### Scene 22: Link the parameter p to the principle of risk-neutral valuation
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Giving economic meaning to p from Equation (13.3)"
2. Text: "Why it matters: Allows us to price derivatives without knowing investors' risk aversion"
SAY:
[SHOW 1] In Section 13.1, p emerged purely from no-arbitrage algebra. Now we give p a clear economic interpretation. [SHOW 2] This matters because it establishes risk-neutral valuation—a principle that lets us price derivatives as if investors require no extra return for risk, bypassing our ignorance of real-world risk aversion.
SOURCE: [Book §13.2, p. 278]

### Scene 23: Define risk-neutral valuation and revisit the 1-step example
TEMPLATE: definition_card
DEFINES: risk-neutral world, risk-neutral valuation
SHOW:
1. Text: "Term: Risk-neutral world — investors require no extra expected return for taking risk"
2. Text: "Term: Risk-neutral valuation — expected return on all assets is r, and expected payoffs are discounted at r"
3. Formula:
```latex
22p + 18(1 - p) = 20e^{0.12 \times 3/12} \implies p = 0.6523
```
4. Formula:
```latex
f = (0.6523 \times 1 + 0.3477 \times 0)e^{-0.12 \times 3/12} = \$0.633
```
SAY:
[SHOW 1] Imagine a risk-neutral world where investors do not demand higher expected returns for bearing risk. [SHOW 2] Risk-neutral valuation states that assuming this world—where every asset earns the risk-free rate and expected payoffs are discounted at the risk-free rate—produces the exact right option price for the real world too. [SHOW 3] Setting the 3-month expected stock price in our example equal to \$20 growing at 12% gives p equal to 0.6523. [SHOW 4] Discounting the expected payoff at 12% gives \$0.633, matching our no-arbitrage result.
SOURCE: [Book §13.2, pp. 278–280]

---

## 13.3 Two-step binomial trees

### Scene 24: Extend 1-step pricing to a 2-step tree
TEMPLATE: roadmap
DEFINES: \Delta t
SHOW:
1. Text: "Where we are: Extending from 1 time step to 2 steps of length \u0394t"
2. Text: "Why it matters: Rolling backward step by step handles multi-period trees of any size"
SAY:
[SHOW 1] One time step is too coarse for real markets. Next, we extend our tree to 2 steps, each of length delta t years. [SHOW 2] This matters because rolling backward one step at a time from the final nodes is the exact algorithm used for trees with hundreds of steps.
SOURCE: [Book §13.3, pp. 280–282]

### Scene 25: Work through the 2-step call option tree
TEMPLATE: worked_example
DEFINES: f_u, f_d, f_{uu}, f_{ud}, f_{dd}
SHOW:
1. Text: "Setup: S_0 = \$20, \u00b110% per 3-month step (\u0394t = 0.25), r = 12%, 6-month call with K = \$21 (p = 0.6523)"
2. Text: "Final nodes at 6 months: \$24.20 (payoff \$3.20), \$19.80 (\$0), \$16.20 (\$0)"
3. Formula:
```latex
f_u = e^{-0.12 \times 3/12}(0.6523 \times 3.2 + 0.3477 \times 0) = 2.0257, \quad f_d = 0
```
4. Formula:
```latex
f = e^{-0.12 \times 3/12}(0.6523 \times 2.0257 + 0.3477 \times 0) = 1.2823
```
5. Formula:
```latex
f = e^{-2r\Delta t}\left[p^2 f_{uu} + 2p(1 - p) f_{ud} + (1 - p)^2 f_{dd}\right]
```
SAY:
[SHOW 1] Consider a 6-month call with strike \$21 on a \$20 stock that moves up or down 10% every 3 months, with r equal to 12% and p equal to 0.6523. [SHOW 2] At 6 months, only the top node at \$24.20 finishes in the money, paying \$3.20. [SHOW 3] Rolling back 1 step gives f_u equal to 2.0257 at the upper 3-month node and f_d equal to 0 at the lower node. [SHOW 4] Rolling back to today gives \$1.2823. [SHOW 5] Equation 13.10 confirms this equals the discounted risk-neutral expected payoff across f_{uu}, f_{ud}, and f_{dd}.
SOURCE: [Book §13.3, pp. 280–282]

---

## 13.4–13.5 A put example and American options

### Scene 26: Apply the 2-step tree to European and American puts
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Pricing a 2-year European put (§13.4), then allowing early exercise (§13.5)"
2. Text: "Why it matters: Trees value American options where no closed-form formula exists"
SAY:
[SHOW 1] Having priced calls on a 2-step tree, we now price a 2-year European put and then convert it into an American put by testing for early exercise at each node. [SHOW 2] This matters because there is no exact analytic formula for an American put, making binomial trees indispensable in practice.
SOURCE: [Book §13.4–13.5, pp. 283–285]

### Scene 27: Price the 2-year European and American put options
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "Setup: 2-year put, K = \$52, S_0 = \$50, \u0394t = 1 year, u = 1.2, d = 0.8, r = 5% (p = 0.6282)"
2. Text: "Final nodes (year 2): \$72 (payoff \$0), \$48 (\$4), \$32 (\$20)"
3. Formula:
```latex
\text{European put: } f = e^{-2 \times 0.05 \times 1}\left(0.6282^2 \times 0 + 2 \times 0.6282 \times 0.3718 \times 4 + 0.3718^2 \times 20\right) = 4.1923
```
4. Text: "American put at year 1: Node B (\$60) hold \$1.4147 (vs. −\$8); Node C (\$40) exercise \$12.0 (vs. \$9.4636)"
5. Formula:
```latex
\text{American put: } f = e^{-0.05 \times 1}(0.6282 \times 1.4147 + 0.3718 \times 12.0) = 5.0894
```
SAY:
[SHOW 1] Take a 2-year put with strike \$52 on a \$50 stock that moves up or down 20% each year at a 5% rate, giving p equal to 0.6282. [SHOW 2] Year-2 payoffs are \$0, \$4, and \$20. [SHOW 3] Discounting the risk-neutral expected payoff gives a European put price of \$4.1923. [SHOW 4] For the American version, at year 1 we hold at \$60 since continuation is \$1.4147, but exercise early at \$40 because \$12 exceeds \$9.4636. [SHOW 5] Discounting back to today gives an American put value of \$5.0894.
SOURCE: [Book §13.4–13.5, pp. 283–285]

---

## 13.6–13.11 Delta, volatility calibration, and options on other assets

### Scene 28: Link tree hedging to delta, volatility matching, and multi-asset extensions
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Tracking delta (§13.6), calibrating u and d to volatility (§13.7–13.8), and extending to other assets (§13.9–13.11)"
2. Text: "Why it matters: Turns binomial trees into a calibrated, multi-asset pricing and hedging engine"
SAY:
[SHOW 1] In our final sweep through Chapter 13, we track how the hedge ratio delta changes over time, calibrate step sizes u and d to market volatility, and extend the tree to stock indices, currencies, and futures. [SHOW 2] This matters because it turns our simple tree into a practical pricing and hedging tool across major asset classes.
SOURCE: [Book §13.6–13.11, pp. 285–294]

### Scene 29: Define delta and calibrate u, d, and a across asset classes
TEMPLATE: comparison_table
DEFINES: delta hedging, \sigma, a, q, r_f, F_0
SHOW:
1. Text: "Delta (\u0394): Changes over time (e.g., 2-step call: 0.5064 → 0.7273 or 0), so delta hedging requires periodic rebalancing"
2. Formula:
```latex
u = e^{\sigma\sqrt{\Delta t}}, \quad d = e^{-\sigma\sqrt{\Delta t}}, \quad p = \frac{a - d}{u - d}
```
3. Table header: `| Underlying | Growth factor a | Example | Parameters | Tree value |`
4. Table row: `| Non-dividend stock | e^{r\Delta t} | Fig. 13.10 (2-step) | S_0=50, K=52, \sigma=30%, r=5%, 2y Am. put | 7.43 |`
5. Table row: `| Stock index (yield q) | e^{(r - q)\Delta t} | Ex. 13.1 (2-step) | S_0=810, K=800, \sigma=20%, q=2%, r=5%, 6m call | 53.39 |`
6. Table row: `| Currency (foreign rate r_f) | e^{(r - r_f)\Delta t} | Ex. 13.2 (3-step) | S_0=0.6100, K=0.6000, \sigma=12%, r_f=7%, r=5%, 3m Am. call | 0.019 |`
7. Table row: `| Futures (F_0) | 1 | Ex. 13.3 (3-step) | F_0=31, K=30, \sigma=30%, r=5%, 9m Am. put | 2.84 |`
SAY:
[SHOW 1] Delta shifts from step to step—from 0.5064 to 0.7273 or 0 in our 2-step call—so delta hedging requires periodic rebalancing. [SHOW 2] Equations 13.15 to 13.17 match volatility sigma by setting u and d to exponentials of sigma root delta t, and p in terms of growth factor a. [SHOW 3] Only a changes across asset classes, while 30 or more steps provide practical accuracy: [SHOW 4] stocks use r, giving 7.43; [SHOW 5] indices use r minus q, giving 53.39; [SHOW 6] currencies use r minus r_f, giving 0.019; [SHOW 7] futures set a to 1, giving 2.84.
SOURCE: [Book §13.6–13.11, pp. 285–294]

### Scene 30: Recap Chapter 13
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "13.1–13.2 No-arbitrage & risk-neutral valuation: Real-world probabilities drop out; expected payoffs grow and discount at r"
2. Text: "13.3–13.5 Multi-step & American trees: Roll backward; take max(continuation, early exercise)"
3. Text: "13.6–13.11 Delta, volatility & other assets: Rebalance delta; calibrate u, d to \u03c3 and adjust a for indices, currencies, and futures"
SAY:
[SHOW 1] To recap Chapter 13: no-arbitrage pricing on a 1-step tree leads to risk-neutral valuation, where real-world probabilities drop out. [SHOW 2] Rolling backward values multi-step European options, and comparing continuation against immediate exercise at each node values American options. [SHOW 3] Finally, tracking delta shows why hedges need rebalancing, and calibrating u, d, and a extends binomial trees to stocks, indices, currencies, and futures.
SOURCE: [Book §13.1–13.11, pp. 274–294]

---

🎬 Want me to continue with the **Chapter 13 Appendix** (deriving Black–Scholes–Merton from a binomial tree) and **Chapter 14 (Wiener processes and Itô's lemma)**, or convert this script into a slide deck?
## Appendix (Chapter 13) Derivation of the Black–Scholes–Merton option-pricing formula from a binomial tree

### Scene 31: Link multi-step binomial trees to the Black–Scholes–Merton limit
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Letting the number of binomial steps grow without bound"
2. Text: "Why it matters: Proves that the discrete binomial model converges to the Black–Scholes–Merton formula"
SAY:
[SHOW 1] In Section 13.9, we saw that adding more steps to a binomial tree brings a European option price closer to the Black–Scholes–Merton value. Now, in the Chapter 13 Appendix, we let the number of steps approach infinity. [SHOW 2] This matters because it bridges discrete-time trees and continuous-time pricing, proving why both approaches yield the exact same European call formula.
SOURCE: [Book §13 Appendix, p. 298]

### Scene 32: Express the n-step European call price as two binomial sums
TEMPLATE: formula_derivation
DEFINES: n, j, \alpha, U_1, U_2, c
SHOW:
1. Text: "Setup: n steps of length T/n; j up moves and n − j down moves give S_0 u^j d^{n − j}; call price = c"
2. Formula:
```latex
c = e^{-rT} \sum_{j=0}^{n} \frac{n!}{(n - j)!\, j!} p^j (1 - p)^{n - j} \max(S_0 u^j d^{n - j} - K,\, 0)
```
3. Formula:
```latex
\alpha = \frac{n}{2} - \frac{\ln(S_0 / K)}{2\sigma\sqrt{T / n}}
```
4. Formula:
```latex
U_1 = \sum_{j > \alpha} \frac{n!}{(n - j)!\, j!} p^j (1 - p)^{n - j} u^j d^{n - j}, \quad U_2 = \sum_{j > \alpha} \frac{n!}{(n - j)!\, j!} p^j (1 - p)^{n - j}
```
5. Formula:
```latex
c = e^{-rT}(S_0 U_1 - K U_2)
```
SAY:
[SHOW 1] Divide the option's life into n steps of length T over n; after j up moves and n minus j down moves, the final stock price is S_0 u^j d^{n - j}. [SHOW 2] Equation 13A.1 values the European call c as the discounted risk-neutral expected payoff across all outcomes. [SHOW 3] Only paths where j exceeds a threshold alpha finish in the money. [SHOW 4] Splitting those paths defines two sums, U_1 and U_2, in Equations 13A.2 and 13A.3, [SHOW 5] giving Equation 13A.4 for the call price.
SOURCE: [Book §13 Appendix, pp. 298–299]

### Scene 33: Take the limit as n approaches infinity to obtain Black–Scholes–Merton
TEMPLATE: formula_derivation
DEFINES: N(x), p*, d_1, d_2
SHOW:
1. Text: "As n → ∞, the binomial distribution approaches a normal distribution with cumulative function N(x)"
2. Formula:
```latex
U_2 \longrightarrow N\left(\frac{\ln(S_0 / K) + (r - \sigma^2 / 2)T}{\sigma\sqrt{T}}\right)
```
3. Formula:
```latex
p^* = \frac{pu}{pu + (1 - p)d} \implies U_1 \longrightarrow e^{rT} N\left(\frac{\ln(S_0 / K) + (r + \sigma^2 / 2)T}{\sigma\sqrt{T}}\right)
```
4. Formula:
```latex
c = S_0 N(d_1) - K e^{-rT} N(d_2), \quad d_1 = \frac{\ln(S_0 / K) + (r + \sigma^2 / 2)T}{\sigma\sqrt{T}}, \quad d_2 = d_1 - \sigma\sqrt{T}
```
SAY:
[SHOW 1] As n grows large, the binomial distribution approaches a normal distribution, whose cumulative probability function is N. [SHOW 2] Expanding the exponentials shows that U_2 converges to Equation 13A.7, which is N evaluated at d_2. [SHOW 3] Reweighting the up-move probability to p* turns U_1 into Equation 13A.10, which equals e^{rT} times N evaluated at d_1. [SHOW 4] Substituting both limits back into Equation 13A.4 produces the Black–Scholes–Merton formula for a European call option.
SOURCE: [Book §13 Appendix, pp. 299–301]

---

## 14.1 The Markov property

### Scene 34: Transition from discrete binomial trees to continuous-time stochastic processes
TEMPLATE: roadmap
DEFINES: stochastic process, discrete-time, continuous-time, continuous-variable, discrete-variable
SHOW:
1. Text: "Where we are: Moving from discrete-time trees (Chapter 13) to continuous-time stochastic processes (Chapter 14)"
2. Text: "Classifications: Discrete-time vs. continuous-time; continuous-variable vs. discrete-variable"
3. Text: "Why it matters: Develops the continuous-time stock-price model and Itô's lemma needed for Chapter 15"
SAY:
[SHOW 1] In Chapter 13, stock prices moved in discrete steps on a tree. Now, in Chapter 14, we model variables that change over time in an uncertain way—called stochastic processes. [SHOW 2] Stochastic processes can be discrete-time or continuous-time, and continuous-variable or discrete-variable. [SHOW 3] Building a continuous-time, continuous-variable model for stock prices matters because it gives us Itô's lemma and underpins the Black–Scholes–Merton model in Chapter 15.
SOURCE: [Book §14, p. 302]

### Scene 35: Define the Markov property for stock prices
TEMPLATE: definition_card
DEFINES: Markov process
SHOW:
1. Text: "Situation: A stock is trading at \$100 right now"
2. Text: "Intuition: Its price 1 week ago, 1 month ago, or 1 year ago does not change its future probability distribution"
3. Text: "Term: Markov process — only the current value of a variable is relevant for predicting the future"
SAY:
[SHOW 1] Suppose a stock is priced at \$100 right now. [SHOW 2] If we want to forecast its future probability distribution, does it matter whether the stock traded higher or lower 1 week ago, 1 month ago, or 1 year ago? Under the standard assumption for stock prices, the past path is irrelevant—only today's \$100 price matters. [SHOW 3] A stochastic process where only the current value is relevant for predicting the future is called a Markov process.
SOURCE: [Book §14.1, pp. 302–303]

### Scene 36: Address the misconception that the Markov property makes historical data useless
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Myth: If stock prices follow a Markov process, historical price data is completely useless"
2. Text: "Reality 1: The particular path followed in the past is irrelevant for predicting future distributions"
3. Text: "Reality 2: Statistical properties of past prices are still useful for estimating process parameters like volatility"
SAY:
[SHOW 1] A common misconception is that if stock prices follow a Markov process, historical price data has no value at all. [SHOW 2] What the Markov property actually states is that the specific path a stock followed to reach today's price does not affect its future probability distribution. [SHOW 3] However, statistical properties of the stock's price history remain useful for determining key parameters of the stochastic process, such as its volatility.
SOURCE: [Book §14.1, p. 303]

---

## 14.2 Continuous-time stochastic processes

### Scene 37: Link the Markov property to continuous-time Wiener processes
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Turning the Markov property into a continuous-time building block"
2. Text: "Why it matters: Creates the random shock term dz that drives financial models in later chapters"
SAY:
[SHOW 1] Knowing that a stock price is Markov means changes over nonoverlapping periods are independent. Now we turn that property into a precise continuous-time process. [SHOW 2] This matters because the resulting process—the Wiener process—supplies the exact random shock term dz used throughout derivatives pricing.
SOURCE: [Book §14.2, pp. 303–305]

### Scene 38: Define a Wiener process and work through Example 14.1
TEMPLATE: definition_card
DEFINES: Wiener process, Brownian motion, z, \epsilon, dz, \phi(m, v)
SHOW:
1. Text: "Term: Wiener process (Brownian motion) — Markov process with mean change 0 and variance rate 1.0 per year; \u03d5(m, v) = normal with mean m, variance v"
2. Formula:
```latex
\Delta z = \epsilon\sqrt{\Delta t}, \quad \epsilon \sim \phi(0, 1)
```
3. Formula:
```latex
z(T) - z(0) = \sum_{i=1}^{N} \epsilon_i \sqrt{\Delta t} \sim \phi(0, T)
```
4. Text: "Example 14.1: z(0) = 25 → after 1 year: mean 25, std dev 1.0; after 5 years: mean 25, std dev \u221a5 = 2.236"
SAY:
[SHOW 1] A variable z follows a Wiener process—also called Brownian motion—if it is a Markov process with a mean change of 0 and a variance rate of 1.0 per year, where phi of m, v denotes a normal distribution with mean m and variance v. [SHOW 2] Over a small interval delta t, Equation 14.1 sets the change in z to a standard normal variable epsilon times the square root of delta t, independent across intervals. [SHOW 3] Over period T, Equation 14.2 gives a normal change with mean 0 and variance T. [SHOW 4] In Example 14.1, starting at 25, uncertainty grows with the square root of time: 1.0 after 1 year and 2.236 after 5 years.
SOURCE: [Book §14.2, pp. 303–305]

### Scene 39: Define generalized Wiener processes and Itô processes, and work through Example 14.2
TEMPLATE: worked_example
DEFINES: drift rate, variance rate, generalized Wiener process, Itô process, b, x
SHOW:
1. Text: "Terms: Drift rate = mean change per unit time; variance rate = variance per unit time"
2. Formula:
```latex
dx = a\,dt + b\,dz \quad \text{(generalized Wiener process, constants } a, b\text{)}
```
3. Text: "Example 14.2: Cash starts at 50 (in \$000s), drift a = 20/yr, variance rate b^2 = 900/yr"
4. Text: "After 1 year: mean = 70, std dev = \u221a900 = 30; after 6 months: mean = 60, std dev = 30\u221a0.5 = 21.21"
5. Formula:
```latex
dx = a(x, t)\,dt + b(x, t)\,dz \quad \text{(It\^o process)}
```
SAY:
[SHOW 1] A basic Wiener process dz has a drift rate—mean change per unit time—of 0 and a variance rate of 1.0. [SHOW 2] Adding constant drift a and scaling noise by b gives Equation 14.3, a generalized Wiener process with drift rate a and variance rate b squared. [SHOW 3] In Example 14.2, a company's cash starts at 50 thousand dollars with drift 20 and variance rate 900 per year. [SHOW 4] After 1 year, mean is 70 and standard deviation is 30; after 6 months, mean is 60 and standard deviation is 21.21. [SHOW 5] Letting a and b depend on x and t gives Equation 14.4, an Itô process.
SOURCE: [Book §14.2, pp. 305–308]

---

## 14.3–14.5 The process for a stock price, parameters, and correlated processes

### Scene 40: Transition from general Itô processes to the stock-price model
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Choosing drift and noise terms for a non-dividend-paying stock"
2. Text: "Why it matters: Models percentage returns rather than fixed dollar changes, and handles correlated assets"
SAY:
[SHOW 1] In Section 14.2, we defined generalized Wiener and Itô processes. Now we choose the specific drift and noise terms that fit a non-dividend-paying stock. [SHOW 2] This matters because investors care about percentage returns—not constant dollar swings—and because portfolios often depend on multiple correlated variables.
SOURCE: [Book §14.3–14.5, pp. 308–313]

### Scene 41: Derive geometric Brownian motion for a stock price
TEMPLATE: formula_derivation
DEFINES: geometric Brownian motion, \mu, S
SHOW:
1. Text: "Situation: Investors require the same 14% expected return whether S is \$10 or \$50"
2. Text: "Intuition: Expected dollar drift (\u03bcS) and standard deviation (\u03c3S) are both proportional to S"
3. Formula:
```latex
\frac{dS}{S} = \mu\,dt + \sigma\,dz
```
4. Formula:
```latex
\frac{\Delta S}{S} = \mu\,\Delta t + \sigma\epsilon\sqrt{\Delta t} \sim \phi(\mu\,\Delta t,\, \sigma^2\,\Delta t)
```
SAY:
[SHOW 1] A constant dollar drift fails for stocks: if investors require a 14% expected return at \$10, they also require 14% at \$50. [SHOW 2] Return uncertainty is likewise proportional to the stock price. [SHOW 3] Setting expected drift to mu times S and volatility to sigma times S gives Equation 14.6, geometric Brownian motion, where mu is expected return and sigma is volatility. [SHOW 4] In discrete time, Equations 14.7 and 14.9 show the short-term return is normal with mean mu delta t and variance sigma squared delta t.
SOURCE: [Book §14.3, pp. 308–309]

### Scene 42: Simulate geometric Brownian motion in Example 14.3 and Table 14.1
TEMPLATE: worked_example
DEFINES: Monte Carlo simulation
SHOW:
1. Text: "Example 14.3: Non-dividend stock, \u03bc = 0.15, \u03c3 = 0.30, 1-week step (\u0394t = 0.0192)"
2. Formula:
```latex
\Delta S = 0.00288\,S + 0.0416\,S\epsilon
```
3. Text: "Monte Carlo simulation (Table 14.1): Start at \$100.00; week 1 \u03b5 = 0.52 → \u0394S = 2.45 → \$102.45"
4. Text: "Week 2 \u03b5 = 1.44 → \u0394S = 6.43 → \$108.88; after 10 weeks → \$111.54"
SAY:
[SHOW 1] In Example 14.3, a non-dividend stock has a 15% expected return, 30% volatility, and a 1-week step of 0.0192 years. [SHOW 2] Substituting into Equation 14.8 gives Equation 14.10: the weekly price change equals 0.00288 times S plus 0.0416 times S times epsilon. [SHOW 3] Monte Carlo simulation samples independent standard normal shocks. Starting at \$100.00 in Table 14.1, a first draw of 0.52 adds \$2.45 to reach \$102.45. [SHOW 4] A second draw of 1.44 adds \$6.43 to reach \$108.88, and 10 weeks end at \$111.54.
SOURCE: [Book §14.3, pp. 309–311]

### Scene 43: Explain the parameters \mu and \sigma and correlated stochastic processes
TEMPLATE: concept_card
DEFINES: \rho
SHOW:
1. Text: "Parameters: \u03bc depends on risk and interest rates; \u03c3 approximates 1-year return standard deviation"
2. Formula:
```latex
dx_1 = a_1\,dt + b_1\,dz_1, \quad dx_2 = a_2\,dt + b_2\,dz_2
```
3. Text: "Correlated processes: Sample \u03b5_1 and \u03b5_2 from a bivariate normal distribution with correlation \u03c1"
SAY:
[SHOW 1] In Section 14.4, mu depends on risk and interest rates, while volatility sigma approximates the 1-year proportional return standard deviation. [SHOW 2] In Section 14.5, when two variables x_1 and x_2 follow processes driven by dz_1 and dz_2, [SHOW 3] a nonzero correlation rho means we sample their discrete shocks epsilon_1 and epsilon_2 from a bivariate normal distribution with correlation rho, and similarly from multivariate normal distributions for three or more variables.
SOURCE: [Book §14.4–14.5, pp. 311–313]

---

## 14.6–14.7 Itô's lemma, the lognormal property, and Appendix

### Scene 44: Link stock-price dynamics to functions of the stock price
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Finding the stochastic process followed by any derivative G(S, t)"
2. Text: "Why it matters: Proves S and G share the same dz (enabling hedging) and shows terminal stock prices are lognormal"
SAY:
[SHOW 1] A stock option's price depends on the stock price and time. Now that we have geometric Brownian motion for S, we need the process followed by a function G of S and t. [SHOW 2] This matters because it proves S and G share the exact same random shock dz—essential for Black–Scholes–Merton—and reveals the lognormal property of future stock prices.
SOURCE: [Book §14.6, p. 313]

### Scene 45: State Itô's lemma and apply it to forward contracts
TEMPLATE: formula_derivation
DEFINES: Itô's lemma, G, F
SHOW:
1. Text: "Term: Itô's lemma (K. Itô, 1951) — stochastic process for G(x, t) when dx = a(x, t) dt + b(x, t) dz"
2. Formula:
```latex
dG = \left(\frac{\partial G}{\partial x} a + \frac{\partial G}{\partial t} + \frac{1}{2}\frac{\partial^2 G}{\partial x^2} b^2\right) dt + \frac{\partial G}{\partial x} b\,dz
```
3. Formula:
```latex
dG = \left(\frac{\partial G}{\partial S}\mu S + \frac{\partial G}{\partial t} + \frac{1}{2}\frac{\partial^2 G}{\partial S^2}\sigma^2 S^2\right) dt + \frac{\partial G}{\partial S}\sigma S\,dz
```
4. Formula:
```latex
F = S e^{r(T - t)} \implies dF = (\mu - r)F\,dt + F\sigma\,dz
```
SAY:
[SHOW 1] Discovered by K. Itô in 1951, Itô's lemma gives the stochastic process for a function G of x and t. [SHOW 2] Equation 14.12 includes a second-derivative drift term because, as shown in the Appendix, delta x squared becomes b squared dt rather than vanishing. [SHOW 3] Applying it to geometric Brownian motion gives Equation 14.14, where G and S share the same dz. [SHOW 4] For a forward price F = S e^{r(T - t)}, Itô's lemma gives Equation 14.16, showing F grows at excess return mu minus r.
SOURCE: [Book §14.6, pp. 313–314; §14 Appendix, pp. 319–320]

### Scene 46: Derive the lognormal property of stock prices
TEMPLATE: formula_derivation
DEFINES: lognormal distribution, S_T
SHOW:
1. Text: "Apply Itô's lemma (Eq. 14.14) to G = ln S"
2. Formula:
```latex
\frac{\partial G}{\partial S} = \frac{1}{S}, \quad \frac{\partial^2 G}{\partial S^2} = -\frac{1}{S^2}, \quad \frac{\partial G}{\partial t} = 0
```
3. Formula:
```latex
dG = \left(\mu - \frac{\sigma^2}{2}\right) dt + \sigma\,dz
```
4. Formula:
```latex
\ln S_T \sim \phi\left[\ln S_0 + \left(\mu - \frac{\sigma^2}{2}\right)T,\, \sigma^2 T\right]
```
5. Text: "Term: Lognormal distribution — natural logarithm of S_T is normally distributed"
SAY:
[SHOW 1] Next, apply Equation 14.14 to G equal to the natural log of S. [SHOW 2] The first derivative is 1 over S, the second derivative is minus 1 over S squared, and the time derivative is 0. [SHOW 3] Substituting into Itô's lemma gives Equation 14.17: the log of S follows a generalized Wiener process with constant drift mu minus half sigma squared and variance rate sigma squared. [SHOW 4] Hence, Equation 14.19 shows the log of the terminal stock price S_T is normal, [SHOW 5] meaning S_T has a lognormal distribution.
SOURCE: [Book §14.7, pp. 314–315]

### Scene 47: Recap Chapter 14's continuous-time toolkit
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "14.1–14.2 Markov & Wiener processes: Future depends only on present; dz has mean 0, variance dt"
2. Text: "14.3–14.5 Geometric Brownian motion: dS/S = \u03bc dt + \u03c3 dz; correlated variables use correlated dz's"
3. Text: "14.6–14.7 Itô's lemma & lognormality: G(S, t) shares the same dz as S; \u2202\u00b2G/\u2202S\u00b2 shifts drift; S_T is lognormal"
4. Text: "Next up: Using Itô's lemma to derive the Black–Scholes–Merton model (Chapter 15)"
SAY:
[SHOW 1] To recap Chapter 14: stock prices are modeled as Markov processes built on Wiener shocks dz with mean 0 and variance dt. [SHOW 2] Scaling drift and volatility by the stock price gives geometric Brownian motion, which extends to correlated variables. [SHOW 3] Itô's lemma gives the process for any derivative G sharing the same dz and proves terminal stock prices are lognormal. [SHOW 4] Next, in Chapter 15, we use Itô's lemma to eliminate dz and derive the Black–Scholes–Merton differential equation.
SOURCE: [Book §14, pp. 302–320]

---

🎬 Want me to continue with **Chapter 15 (The Black–Scholes–Merton model)** in the same format, or turn any of these scripts into a slide deck or audio briefing?

## 12.5 Other payoffs

### Scene 1: Link named combinations to arbitrary terminal payoff engineering
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Moving from named combinations (§12.4) to building any payoff shape (§12.5)"
2. Text: "Why it matters: Shows how standard European options act as universal building blocks for custom payoffs"
SAY:
[SHOW 1] In Section 12.4, we combined calls and puts into named strategies such as straddles, strips, straps, and strangles. Now, in Section 12.5, we step back and ask a broader question: can we construct any payoff shape we want at expiration? [SHOW 2] This matters because it reveals that standard European options are not limited to a few textbook patterns—they act as universal building blocks for custom financial payoffs.
SOURCE: [Book §12.5, p. 269]

### Scene 2: Show how narrow butterfly spreads create spike building blocks
TEMPLATE: concept_card
DEFINES: T, K_1, K_2, K_3, S_T, spike payoff
SHOW:
1. Text: "Situation: You want a custom payoff function at expiration time T, with terminal stock price S_T"
2. Text: "Intuition: Imagine European options at time T exist for every possible strike price"
3. Text: "Term: Spike payoff — created by a butterfly spread (long K_1, long K_3, short 2 options at K_2)"
4. Formula:
```latex
K_1 < K_2 < K_3, \quad K_3 - K_2 = K_2 - K_1
```
5. Text: "As K_1 and K_3 move closer together, the spike shrinks — combining many small spikes approximates any payoff"
SAY:
[SHOW 1] Suppose you want to design a custom payoff function at expiration time T, when the terminal stock price is S_T. [SHOW 2] Imagine that European options expiring at time T were available at every single possible strike price. [SHOW 3] Recall that a butterfly spread buys options at an outer lower strike K_1 and outer higher strike K_3, while selling 2 options at the middle strike K_2, producing a triangular spike payoff. [SHOW 4] Here the strikes are ordered with K_2 halfway between K_1 and K_3. [SHOW 5] As K_1 and K_3 move closer together, the spike becomes smaller, and combining many small spikes approximates any payoff function as accurately as desired.
SOURCE: [Book §12.5, pp. 269–270]

### Scene 3: Address the misconception that options only produce a few fixed payoff patterns
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Myth: Standard European options can only produce a few fixed payoff shapes like spreads, straddles, or strangles"
2. Text: "Reality 1: Those strategies are just a few illustrations of how options can shape profit and stock price"
3. Text: "Reality 2: In theory, with every strike available at time T, any payoff function can be obtained"
4. Text: "Practice: Combining a large number of very small butterfly spikes approximates any desired payoff"
SAY:
[SHOW 1] A common misconception after seeing spreads and combinations is that standard European options can only produce a handful of fixed payoff shapes. [SHOW 2] In reality, bull spreads, butterfly spreads, straddles, and strangles are just a few examples of what options can build. [SHOW 3] In theory, if European options expiring at time T existed at every possible strike price, you could obtain any payoff function at time T. [SHOW 4] By combining a large number of very small butterfly spikes in the right proportions, you can approximate any target payoff as accurately as desired.
SOURCE: [Book §12.5, pp. 269–270]

### Scene 4: Recap Section 12.5 and the universal payoff principle
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "Idealized condition: European options at maturity T across all strike prices"
2. Text: "Building block: Butterfly spread spike payoff (long K_1, long K_3, short 2 at K_2)"
3. Text: "Key takeaway: Narrowing K_1 and K_3 and combining many small spikes approximates any payoff function at time T"
SAY:
[SHOW 1] To wrap up Section 12.5: if European options expiring at time T were available at every strike price, any terminal payoff could be constructed in theory. [SHOW 2] The simplest building block is a butterfly spread's spike payoff, built from long options at K_1 and K_3 and 2 short options at K_2. [SHOW 3] By shrinking the gap between K_1 and K_3 and combining many small spikes, you can approximate any payoff function as closely as you like.
SOURCE: [Book §12.5, pp. 269–270]

---

🎬 Want me to turn this **12.5** script into a visual slide deck or an audio briefing, or generate a chart illustrating how narrow butterfly spikes sum to approximate a custom payoff?
## 13.1 A one-step binomial model and a no-arbitrage argument

### Scene 5: Link Chapter 12's option payoffs to pricing options on a tree
TEMPLATE: roadmap
DEFINES: binomial tree, random walk
SHOW:
1. Text: "Where we are: Moving from option payoffs at expiration (Chapter 12) to pricing options today (§13.1)"
2. Text: "Terms: Binomial tree — diagram of possible stock-price paths; random walk — up or down percentage moves each step"
3. Text: "Why it matters: No-arbitrage pricing on 1 step scales to American options and Black–Scholes–Merton"
SAY:
[SHOW 1] In Chapter 12, we saw how options combine to shape terminal payoffs. Now, in Chapter 13, we ask what an option is worth today. [SHOW 2] We model the stock as following a random walk on a binomial tree—a diagram showing percentage up or down moves over each time step. [SHOW 3] Mastering this 1-step no-arbitrage argument matters because it scales directly to American options and converges to the Black–Scholes–Merton model.
SOURCE: [Book §13, p. 274; §13.1, p. 274]

### Scene 6: Build a riskless portfolio to price a 1-step call option
TEMPLATE: worked_example
DEFINES: f, \Delta
SHOW:
1. Text: "Situation: Stock is \$20; in 3 months it will be \$22 or \$18. Value a 3-month call with strike \$21 (r = 12%)"
2. Text: "Portfolio: Buy \u0394 shares and short 1 call option (current price = f)"
3. Formula:
```latex
22\Delta - 1 = 18\Delta
```
4. Formula:
```latex
\Delta = 0.25
```
5. Formula:
```latex
\text{PV of portfolio} = 4.5 e^{-0.12 \times 3/12} = 4.367
```
6. Formula:
```latex
20 \times 0.25 - f = 4.367 \implies f = 0.633
```
SAY:
[SHOW 1] Suppose a \$20 stock will be either \$22 or \$18 in 3 months, and we want to price a 3-month European call with a \$21 strike when the risk-free rate is 12%. [SHOW 2] We buy delta shares and short 1 call, whose price today is f. [SHOW 3] Setting the up-move value equal to the down-move value removes all risk, [SHOW 4] requiring 0.25 shares per call and guaranteeing \$4.50 in 3 months. [SHOW 5] Discounting \$4.50 at 12% gives \$4.367 today. [SHOW 6] Subtracting from the \$5 share cost yields a call price of \$0.633.
SOURCE: [Book §13.1, pp. 274–276]

### Scene 7: Generalize the 1-step binomial pricing formulas
TEMPLATE: formula_derivation
DEFINES: S_0, u, d, f_u, f_d, p, r, T
SHOW:
1. Text: "General 1-step tree: Stock S_0 moves to S_0 u (option payoff f_u) or S_0 d (payoff f_d) over time T at rate r"
2. Formula:
```latex
\Delta = \frac{f_u - f_d}{S_0 u - S_0 d}
```
3. Formula:
```latex
f = e^{-rT}\left[p f_u + (1 - p) f_d\right]
```
4. Formula:
```latex
p = \frac{e^{rT} - d}{u - d}
```
5. Formula:
```latex
p = \frac{e^{0.12 \times 3/12} - 0.9}{1.1 - 0.9} = 0.6523, \quad f = e^{-0.12 \times 0.25}(0.6523 \times 1 + 0.3477 \times 0) = 0.633
```
SAY:
[SHOW 1] Now generalize: over time T at risk-free rate r, a stock S_0 moves up by factor u with option payoff f_u, or down by factor d with payoff f_d. [SHOW 2] Equation 13.1 sets the share holding to the change in option payoff divided by the change in stock price. [SHOW 3] Substituting this into our riskless portfolio gives Equation 13.2: the option price equals a weighted average of f_u and f_d discounted at r, [SHOW 4] where p in Equation 13.3 depends only on r, T, u, and d. [SHOW 5] Plugging in our example's numbers gives p equal to 0.6523 and f equal to 0.633.
SOURCE: [Book §13.1, pp. 276–277]

### Scene 8: Address the misconception that a higher up-move probability raises a call's price
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Myth: If the real-world probability of an up move rises from 0.5 to 0.9, a call option becomes worth more"
2. Text: "Reality: Equation (13.2) gives the exact same option price in both cases"
3. Text: "Why: We value the option in terms of the stock price, which already incorporates those probabilities"
SAY:
[SHOW 1] It feels intuitive that if the real-world probability of an up move rises from 0.5 to 0.9, a call option should be worth more and a put worth less. [SHOW 2] Yet Equation 13.2 gives the exact same price in both cases, because real-world probabilities never appear in the formula. [SHOW 3] The key is that we are valuing the option relative to the current stock price, and investors' expectations of future up or down moves are already incorporated into that stock price.
SOURCE: [Book §13.1, pp. 277–278]

---

## 13.2 Risk-neutral valuation

### Scene 9: Link the parameter p to the principle of risk-neutral valuation
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Giving economic meaning to p from Equation (13.3)"
2. Text: "Why it matters: Allows us to price derivatives without knowing investors' risk aversion"
SAY:
[SHOW 1] In Section 13.1, p emerged purely from no-arbitrage algebra. Now we give p a clear economic interpretation. [SHOW 2] This matters because it establishes risk-neutral valuation—a principle that lets us price derivatives as if investors require no extra return for risk, bypassing our ignorance of real-world risk aversion.
SOURCE: [Book §13.2, p. 278]

### Scene 10: Define risk-neutral valuation and revisit the 1-step example
TEMPLATE: definition_card
DEFINES: risk-neutral world, risk-neutral valuation
SHOW:
1. Text: "Term: Risk-neutral world — investors require no extra expected return for taking risk"
2. Text: "Term: Risk-neutral valuation — expected return on all assets is r, and expected payoffs are discounted at r"
3. Formula:
```latex
22p + 18(1 - p) = 20e^{0.12 \times 3/12} \implies p = 0.6523
```
4. Formula:
```latex
f = (0.6523 \times 1 + 0.3477 \times 0)e^{-0.12 \times 3/12} = \$0.633
```
SAY:
[SHOW 1] Imagine a risk-neutral world where investors do not demand higher expected returns for bearing risk. [SHOW 2] Risk-neutral valuation states that assuming this world—where every asset earns the risk-free rate and expected payoffs are discounted at the risk-free rate—produces the exact right option price for the real world too. [SHOW 3] Setting the 3-month expected stock price in our example equal to \$20 growing at 12% gives p equal to 0.6523. [SHOW 4] Discounting the expected payoff at 12% gives \$0.633, matching our no-arbitrage result.
SOURCE: [Book §13.2, pp. 278–280]

---

## 13.3 Two-step binomial trees

### Scene 11: Extend 1-step pricing to a 2-step tree
TEMPLATE: roadmap
DEFINES: \Delta t
SHOW:
1. Text: "Where we are: Extending from 1 time step to 2 steps of length \u0394t"
2. Text: "Why it matters: Rolling backward step by step handles multi-period trees of any size"
SAY:
[SHOW 1] One time step is too coarse for real markets. Next, we extend our tree to 2 steps, each of length delta t years. [SHOW 2] This matters because rolling backward one step at a time from the final nodes is the exact algorithm used for trees with hundreds of steps.
SOURCE: [Book §13.3, pp. 280–282]

### Scene 12: Work through the 2-step call option tree
TEMPLATE: worked_example
DEFINES: f_{uu}, f_{ud}, f_{dd}
SHOW:
1. Text: "Setup: S_0 = \$20, \u00b110% per 3-month step (\u0394t = 0.25), r = 12%, 6-month call with K = \$21 (p = 0.6523)"
2. Text: "Final nodes at 6 months: \$24.20 (payoff \$3.20), \$19.80 (\$0), \$16.20 (\$0)"
3. Formula:
```latex
f_u = e^{-0.12 \times 3/12}(0.6523 \times 3.2 + 0.3477 \times 0) = 2.0257, \quad f_d = 0
```
4. Formula:
```latex
f = e^{-0.12 \times 3/12}(0.6523 \times 2.0257 + 0.3477 \times 0) = 1.2823
```
5. Formula:
```latex
f = e^{-2r\Delta t}\left[p^2 f_{uu} + 2p(1 - p) f_{ud} + (1 - p)^2 f_{dd}\right]
```
SAY:
[SHOW 1] Consider a 6-month call with strike \$21 on a \$20 stock that moves up or down 10% every 3 months, with r equal to 12% and p equal to 0.6523. [SHOW 2] At 6 months, only the top node at \$24.20 finishes in the money, paying \$3.20. [SHOW 3] Rolling back 1 step gives f_u equal to 2.0257 at the upper 3-month node and f_d equal to 0 at the lower node. [SHOW 4] Rolling back to today gives \$1.2823. [SHOW 5] Equation 13.10 confirms this equals the discounted risk-neutral expected payoff across f_{uu}, f_{ud}, and f_{dd}.
SOURCE: [Book §13.3, pp. 280–282]

---

## 13.4–13.5 A put example and American options

### Scene 13: Apply the 2-step tree to European and American puts
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Pricing a 2-year European put (§13.4), then allowing early exercise (§13.5)"
2. Text: "Why it matters: Trees value American options where no closed-form formula exists"
SAY:
[SHOW 1] Having priced calls on a 2-step tree, we now price a 2-year European put and then convert it into an American put by testing for early exercise at each node. [SHOW 2] This matters because there is no exact analytic formula for an American put, making binomial trees indispensable in practice.
SOURCE: [Book §13.4–13.5, pp. 283–285]

### Scene 14: Price the 2-year European and American put options
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "Setup: 2-year put, K = \$52, S_0 = \$50, \u0394t = 1 year, u = 1.2, d = 0.8, r = 5% (p = 0.6282)"
2. Text: "Final nodes (year 2): \$72 (payoff \$0), \$48 (\$4), \$32 (\$20)"
3. Formula:
```latex
\text{European put: } f = e^{-2 \times 0.05 \times 1}\left(0.6282^2 \times 0 + 2 \times 0.6282 \times 0.3718 \times 4 + 0.3718^2 \times 20\right) = 4.1923
```
4. Text: "American put at year 1: Node B (\$60) hold \$1.4147 (vs. −\$8); Node C (\$40) exercise \$12.0 (vs. \$9.4636)"
5. Formula:
```latex
\text{American put: } f = e^{-0.05 \times 1}(0.6282 \times 1.4147 + 0.3718 \times 12.0) = 5.0894
```
SAY:
[SHOW 1] Take a 2-year put with strike \$52 on a \$50 stock that moves up or down 20% each year at a 5% rate, giving p equal to 0.6282. [SHOW 2] Year-2 payoffs are \$0, \$4, and \$20. [SHOW 3] Discounting the risk-neutral expected payoff gives a European put price of \$4.1923. [SHOW 4] For the American version, at year 1 we hold at \$60 since continuation is \$1.4147, but exercise early at \$40 because \$12 exceeds \$9.4636. [SHOW 5] Discounting back to today gives an American put value of \$5.0894.
SOURCE: [Book §13.4–13.5, pp. 283–285]

---

## 13.6–13.11 Delta, volatility calibration, and options on other assets

### Scene 15: Link tree hedging to delta, volatility matching, and multi-asset extensions
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Tracking delta (§13.6), calibrating u and d to volatility (§13.7–13.8), and extending to other assets (§13.9–13.11)"
2. Text: "Why it matters: Turns binomial trees into a calibrated, multi-asset pricing and hedging engine"
SAY:
[SHOW 1] In our final sweep through Chapter 13, we track how the hedge ratio delta changes over time, calibrate step sizes u and d to market volatility, and extend the tree to stock indices, currencies, and futures. [SHOW 2] This matters because it turns our simple tree into a practical pricing and hedging tool across major asset classes.
SOURCE: [Book §13.6–13.11, pp. 285–294]

### Scene 16: Define delta and calibrate u, d, and a across asset classes
TEMPLATE: comparison_table
DEFINES: delta hedging, \sigma, a, q, r_f, F_0
SHOW:
1. Text: "Delta (\u0394): Changes over time (e.g., 2-step call: 0.5064 → 0.7273 or 0), so delta hedging requires periodic rebalancing"
2. Formula:
```latex
u = e^{\sigma\sqrt{\Delta t}}, \quad d = e^{-\sigma\sqrt{\Delta t}}, \quad p = \frac{a - d}{u - d}
```
3. Table header: `| Underlying | Growth factor a | Example | Parameters | Tree value |`
4. Table row: `| Non-dividend stock | e^{r\Delta t} | Fig. 13.10 (2-step) | S_0=50, K=52, \sigma=30%, r=5%, 2y Am. put | 7.43 |`
5. Table row: `| Stock index (yield q) | e^{(r - q)\Delta t} | Ex. 13.1 (2-step) | S_0=810, K=800, \sigma=20%, q=2%, r=5%, 6m call | 53.39 |`
6. Table row: `| Currency (foreign rate r_f) | e^{(r - r_f)\Delta t} | Ex. 13.2 (3-step) | S_0=0.6100, K=0.6000, \sigma=12%, r_f=7%, r=5%, 3m Am. call | 0.019 |`
7. Table row: `| Futures (F_0) | 1 | Ex. 13.3 (3-step) | F_0=31, K=30, \sigma=30%, r=5%, 9m Am. put | 2.84 |`
SAY:
[SHOW 1] Delta shifts from step to step—from 0.5064 to 0.7273 or 0 in our 2-step call—so delta hedging requires periodic rebalancing. [SHOW 2] Equations 13.15 to 13.17 match volatility sigma by setting u and d to exponentials of sigma root delta t, and p in terms of growth factor a. [SHOW 3] Only a changes across asset classes, while 30 or more steps provide practical accuracy: [SHOW 4] stocks use r, giving 7.43; [SHOW 5] indices use r minus q, giving 53.39; [SHOW 6] currencies use r minus r_f, giving 0.019; [SHOW 7] futures set a to 1, giving 2.84.
SOURCE: [Book §13.6–13.11, pp. 285–294]

### Scene 17: Recap Chapter 13
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "13.1–13.2 No-arbitrage & risk-neutral valuation: Real-world probabilities drop out; expected payoffs grow and discount at r"
2. Text: "13.3–13.5 Multi-step & American trees: Roll backward; take max(continuation, early exercise)"
3. Text: "13.6–13.11 Delta, volatility & other assets: Rebalance delta; calibrate u, d to \u03c3 and adjust a for indices, currencies, and futures"
SAY:
[SHOW 1] To recap Chapter 13: no-arbitrage pricing on a 1-step tree leads to risk-neutral valuation, where real-world probabilities drop out. [SHOW 2] Rolling backward values multi-step European options, and comparing continuation against immediate exercise at each node values American options. [SHOW 3] Finally, tracking delta shows why hedges need rebalancing, and calibrating u, d, and a extends binomial trees to stocks, indices, currencies, and futures.
SOURCE: [Book §13.1–13.11, pp. 274–294]

---

🎬 Want me to continue with the **Chapter 13 Appendix** (deriving the Black–Scholes–Merton formula from a binomial tree) and **Chapter 14 (Wiener processes and Itô's lemma)** next?
## Appendix (Chapter 13) Derivation of the Black–Scholes–Merton option-pricing formula from a binomial tree

### Scene 18: Link multi-step binomial trees to the Black–Scholes–Merton limit
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Letting the number of binomial steps grow without bound"
2. Text: "Why it matters: Proves that the discrete binomial model converges to the Black–Scholes–Merton formula"
SAY:
[SHOW 1] In Section 13.9, we saw that adding more steps to a binomial tree brings a European option price closer to the Black–Scholes–Merton value. Now, in the Chapter 13 Appendix, we let the number of steps approach infinity. [SHOW 2] This matters because it bridges discrete-time trees and continuous-time pricing, proving why both approaches yield the exact same European call formula.
SOURCE: [Book §13 Appendix, p. 298]

### Scene 19: Express the n-step European call price as two binomial sums
TEMPLATE: formula_derivation
DEFINES: n, j, \alpha, U_1, U_2, c
SHOW:
1. Text: "Setup: n steps of length T/n; j up moves and n − j down moves give S_0 u^j d^{n − j}; call price = c"
2. Formula:
```latex
c = e^{-rT} \sum_{j=0}^{n} \frac{n!}{(n - j)!\, j!} p^j (1 - p)^{n - j} \max(S_0 u^j d^{n - j} - K,\, 0)
```
3. Formula:
```latex
j > \alpha, \quad \alpha = \frac{n}{2} - \frac{\ln(S_0 / K)}{2\sigma\sqrt{T / n}}
```
4. Formula:
```latex
U_1 = \sum_{j > \alpha} \frac{n!}{(n - j)!\, j!} p^j (1 - p)^{n - j} u^j d^{n - j}, \quad U_2 = \sum_{j > \alpha} \frac{n!}{(n - j)!\, j!} p^j (1 - p)^{n - j}
```
5. Formula:
```latex
c = e^{-rT}(S_0 U_1 - K U_2)
```
SAY:
[SHOW 1] Divide the option's life into n steps of length T over n; after j up moves and n minus j down moves, the final stock price is S_0 u^j d^{n - j}. [SHOW 2] Equation 13A.1 values the European call c as the discounted risk-neutral expected payoff across all outcomes. [SHOW 3] Only paths where j exceeds a threshold alpha finish in the money. [SHOW 4] Splitting those paths defines two sums, U_1 and U_2, in Equations 13A.2 and 13A.3, [SHOW 5] giving Equation 13A.4 for the call price.
SOURCE: [Book §13 Appendix, pp. 298–299]

### Scene 20: Take the limit as n approaches infinity to obtain Black–Scholes–Merton
TEMPLATE: formula_derivation
DEFINES: N(x), p*, d_1, d_2
SHOW:
1. Text: "As n → ∞, the binomial distribution approaches a normal distribution with cumulative function N(x)"
2. Formula:
```latex
U_2 \longrightarrow N\left(\frac{\ln(S_0 / K) + (r - \sigma^2 / 2)T}{\sigma\sqrt{T}}\right)
```
3. Formula:
```latex
p^* = \frac{pu}{pu + (1 - p)d} \implies U_1 \longrightarrow e^{rT} N\left(\frac{\ln(S_0 / K) + (r + \sigma^2 / 2)T}{\sigma\sqrt{T}}\right)
```
4. Formula:
```latex
c = S_0 N(d_1) - K e^{-rT} N(d_2), \quad d_1 = \frac{\ln(S_0 / K) + (r + \sigma^2 / 2)T}{\sigma\sqrt{T}}, \quad d_2 = d_1 - \sigma\sqrt{T}
```
SAY:
[SHOW 1] As n grows large, the binomial distribution approaches a normal distribution, whose cumulative probability function is N. [SHOW 2] Expanding the exponentials shows that U_2 converges to Equation 13A.7, which is N evaluated at d_2. [SHOW 3] Reweighting the up-move probability to p* turns U_1 into Equation 13A.10, which equals e^{rT} times N evaluated at d_1. [SHOW 4] Substituting both limits back into Equation 13A.4 produces the Black–Scholes–Merton formula for a European call option.
SOURCE: [Book §13 Appendix, pp. 299–301]

---

## 14.1 The Markov property

### Scene 21: Transition from discrete binomial trees to continuous-time stochastic processes
TEMPLATE: roadmap
DEFINES: stochastic process, discrete-time, continuous-time, continuous-variable, discrete-variable
SHOW:
1. Text: "Where we are: Moving from discrete-time trees (Chapter 13) to continuous-time stochastic processes (Chapter 14)"
2. Text: "Classifications: Discrete-time vs. continuous-time; continuous-variable vs. discrete-variable"
3. Text: "Why it matters: Develops the continuous-time stock-price model and Itô's lemma needed for Chapter 15"
SAY:
[SHOW 1] In Chapter 13, stock prices moved in discrete steps on a tree. Now, in Chapter 14, we model variables that change over time in an uncertain way—called stochastic processes. [SHOW 2] Stochastic processes can be discrete-time or continuous-time, and continuous-variable or discrete-variable. [SHOW 3] Building a continuous-time, continuous-variable model for stock prices matters because it gives us Itô's lemma and underpins the Black–Scholes–Merton model in Chapter 15.
SOURCE: [Book §14, p. 302]

### Scene 22: Define the Markov property for stock prices
TEMPLATE: definition_card
DEFINES: Markov process
SHOW:
1. Text: "Situation: A stock is trading at \$100 right now"
2. Text: "Intuition: Its price 1 week ago, 1 month ago, or 1 year ago does not change its future probability distribution"
3. Text: "Term: Markov process — only the current value of a variable is relevant for predicting the future"
SAY:
[SHOW 1] Suppose a stock is priced at \$100 right now. [SHOW 2] If we want to forecast its future probability distribution, does it matter whether the stock traded higher or lower 1 week ago, 1 month ago, or 1 year ago? Under the standard assumption for stock prices, the past path is irrelevant—only today's \$100 price matters. [SHOW 3] A stochastic process where only the current value is relevant for predicting the future is called a Markov process.
SOURCE: [Book §14.1, pp. 302–303]

### Scene 23: Address the misconception that the Markov property makes historical data useless
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Myth: If stock prices follow a Markov process, historical price data is completely useless"
2. Text: "Reality 1: The particular path followed in the past does not affect the future probability distribution"
3. Text: "Reality 2: Historical data is still used to estimate parameters of the process, such as volatility"
SAY:
[SHOW 1] A common misconception is that if stock prices follow a Markov process, historical price data has no value at all. [SHOW 2] What the Markov property actually states is that the specific path a stock followed to reach today's price does not change its future probability distribution. [SHOW 3] However, historical price observations remain essential in practice for estimating the parameters of the stock-price process, such as its volatility.
SOURCE: [Book §14.1, p. 303]

---

## 14.2 Continuous-time stochastic processes

### Scene 24: Link the Markov property to continuous-time Wiener processes
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Turning the Markov property into a continuous-time building block"
2. Text: "Why it matters: Creates the random shock term dz that drives financial models in later chapters"
SAY:
[SHOW 1] Knowing that a stock price is Markov means changes over nonoverlapping periods are independent. Now we turn that property into a precise continuous-time process. [SHOW 2] This matters because the resulting process—the Wiener process—supplies the exact random shock term dz used throughout derivatives pricing.
SOURCE: [Book §14.2, pp. 303–305]

### Scene 25: Define a Wiener process and work through Example 14.1
TEMPLATE: definition_card
DEFINES: Wiener process, Brownian motion, z, \epsilon, dz, \phi(m, v)
SHOW:
1. Text: "Term: Wiener process (Brownian motion) — Markov process with mean change 0 and variance rate 1.0 per year; \u03d5(m, v) = normal with mean m, variance v"
2. Formula:
```latex
\Delta z = \epsilon\sqrt{\Delta t}, \quad \epsilon \sim \phi(0, 1)
```
3. Formula:
```latex
z(T) - z(0) = \sum_{i=1}^{N} \epsilon_i \sqrt{\Delta t} \sim \phi(0, T)
```
4. Text: "Example 14.1: z(0) = 25 → after 1 year: mean 25, std dev 1.0; after 5 years: mean 25, std dev \u221a5 = 2.236"
SAY:
[SHOW 1] A variable z follows a Wiener process—also called Brownian motion—if it is a Markov process with a mean change of 0 and a variance rate of 1.0 per year, where phi of m, v denotes a normal distribution with mean m and variance v. [SHOW 2] Over a small interval delta t, Equation 14.1 sets the change in z to a standard normal variable epsilon times the square root of delta t, independent across intervals. [SHOW 3] Over period T, Equation 14.2 gives a normal change with mean 0 and variance T. [SHOW 4] In Example 14.1, starting at 25, uncertainty grows with the square root of time: 1.0 after 1 year and 2.236 after 5 years.
SOURCE: [Book §14.2, pp. 303–305]

### Scene 26: Define generalized Wiener processes and Itô processes, and work through Example 14.2
TEMPLATE: worked_example
DEFINES: drift rate, variance rate, generalized Wiener process, Itô process, b, x
SHOW:
1. Text: "Terms: Drift rate = mean change per unit time; variance rate = variance per unit time"
2. Formula:
```latex
dx = a\,dt + b\,dz \quad \text{(generalized Wiener process, constants } a, b\text{)}
```
3. Text: "Example 14.2: Cash starts at 50 (in \$000s), drift a = 20/yr, variance rate b^2 = 900/yr"
4. Text: "After 1 year: mean = 70, std dev = \u221a900 = 30; after 6 months: mean = 60, std dev = 30\u221a0.5 = 21.21"
5. Formula:
```latex
dx = a(x, t)\,dt + b(x, t)\,dz \quad \text{(It\^o process)}
```
SAY:
[SHOW 1] A basic Wiener process dz has a drift rate—mean change per unit time—of 0 and a variance rate of 1.0. [SHOW 2] Adding constant drift a and scaling noise by b gives Equation 14.3, a generalized Wiener process with drift rate a and variance rate b squared. [SHOW 3] In Example 14.2, a company's cash starts at 50 thousand dollars with drift 20 and variance rate 900 per year. [SHOW 4] After 1 year, mean is 70 and standard deviation is 30; after 6 months, mean is 60 and standard deviation is 21.21. [SHOW 5] Letting a and b depend on x and t gives Equation 14.4, an Itô process.
SOURCE: [Book §14.2, pp. 305–308]

---

## 14.3–14.5 The process for a stock price, parameters, and correlated processes

### Scene 27: Transition from general Itô processes to the stock-price model
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Choosing drift and noise terms for a non-dividend-paying stock"
2. Text: "Why it matters: Models percentage returns rather than fixed dollar changes, and handles correlated assets"
SAY:
[SHOW 1] In Section 14.2, we defined generalized Wiener and Itô processes. Now we choose the specific drift and noise terms that fit a non-dividend-paying stock. [SHOW 2] This matters because investors care about percentage returns—not constant dollar swings—and because portfolios often depend on multiple correlated variables.
SOURCE: [Book §14.3–14.5, pp. 308–313]

### Scene 28: Derive geometric Brownian motion for a stock price
TEMPLATE: formula_derivation
DEFINES: geometric Brownian motion, \mu, S
SHOW:
1. Text: "Situation: Investors require the same 14% expected return whether S is \$10 or \$50"
2. Text: "Intuition: Expected dollar drift (\u03bcS) and standard deviation (\u03c3S) are both proportional to S"
3. Formula:
```latex
\frac{dS}{S} = \mu\,dt + \sigma\,dz
```
4. Formula:
```latex
\frac{\Delta S}{S} = \mu\,\Delta t + \sigma\epsilon\sqrt{\Delta t} \sim \phi(\mu\,\Delta t,\, \sigma^2\,\Delta t)
```
SAY:
[SHOW 1] A constant dollar drift fails for stocks: if investors require a 14% expected return at \$10, they also require 14% at \$50. [SHOW 2] Return uncertainty is likewise proportional to the stock price. [SHOW 3] Setting expected drift to mu times S and volatility to sigma times S gives Equation 14.6, geometric Brownian motion, where mu is expected return and sigma is volatility. [SHOW 4] In discrete time, Equations 14.7 and 14.9 show the short-term return is normal with mean mu delta t and variance sigma squared delta t.
SOURCE: [Book §14.3, pp. 308–309]

### Scene 29: Simulate geometric Brownian motion in Example 14.3 and Table 14.1
TEMPLATE: worked_example
DEFINES: Monte Carlo simulation
SHOW:
1. Text: "Example 14.3: Non-dividend stock, \u03bc = 0.15, \u03c3 = 0.30, 1-week step (\u0394t = 0.0192)"
2. Formula:
```latex
\Delta S = 0.00288\,S + 0.0416\,S\epsilon
```
3. Text: "Monte Carlo simulation (Table 14.1): Start at \$100.00; week 1 \u03b5 = 0.52 → \u0394S = 2.45 → \$102.45"
4. Text: "Week 2 \u03b5 = 1.44 → \u0394S = 6.43 → \$108.88; after 10 weeks → \$111.54"
SAY:
[SHOW 1] In Example 14.3, a non-dividend stock has a 15% expected return, 30% volatility, and a 1-week step of 0.0192 years. [SHOW 2] Substituting into Equation 14.8 gives Equation 14.10: the weekly price change equals 0.00288 times S plus 0.0416 times S times epsilon. [SHOW 3] Monte Carlo simulation samples independent standard normal shocks. Starting at \$100.00 in Table 14.1, a first draw of 0.52 adds \$2.45 to reach \$102.45. [SHOW 4] A second draw of 1.44 adds \$6.43 to reach \$108.88, and 10 weeks end at \$111.54.
SOURCE: [Book §14.3, pp. 309–311]

### Scene 30: Explain the parameters \mu and \sigma and correlated stochastic processes
TEMPLATE: concept_card
DEFINES: \rho
SHOW:
1. Text: "Parameters: \u03bc depends on risk and interest rates; \u03c3 approximates 1-year return standard deviation"
2. Formula:
```latex
dx_1 = a_1\,dt + b_1\,dz_1, \quad dx_2 = a_2\,dt + b_2\,dz_2
```
3. Text: "Correlated processes: Sample \u03b5_1 and \u03b5_2 from a bivariate normal distribution with correlation \u03c1"
SAY:
[SHOW 1] In Section 14.4, mu depends on risk and interest rates, while volatility sigma approximates the 1-year proportional return standard deviation. [SHOW 2] In Section 14.5, when two variables x_1 and x_2 follow processes driven by dz_1 and dz_2, [SHOW 3] a nonzero correlation rho means we sample their discrete shocks epsilon_1 and epsilon_2 from a bivariate normal distribution with correlation rho, and similarly from multivariate normal distributions for three or more variables.
SOURCE: [Book §14.4–14.5, pp. 311–313]

---

## 14.6–14.7 Itô's lemma, the lognormal property, and Appendix

### Scene 31: Link stock-price dynamics to functions of the stock price
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Finding the stochastic process followed by any derivative G(S, t)"
2. Text: "Why it matters: Proves S and G share the same dz (enabling hedging) and shows terminal stock prices are lognormal"
SAY:
[SHOW 1] A stock option's price depends on the stock price and time. Now that we have geometric Brownian motion for S, we need the process followed by a function G of S and t. [SHOW 2] This matters because it proves S and G share the exact same random shock dz—essential for Black–Scholes–Merton—and reveals the lognormal property of future stock prices.
SOURCE: [Book §14.6, p. 313]

### Scene 32: State Itô's lemma and apply it to forward contracts
TEMPLATE: formula_derivation
DEFINES: Itô's lemma, G, F
SHOW:
1. Text: "Term: Itô's lemma (K. Itô, 1951) — stochastic process for G(x, t) when dx = a(x, t) dt + b(x, t) dz"
2. Formula:
```latex
dG = \left(\frac{\partial G}{\partial x} a + \frac{\partial G}{\partial t} + \frac{1}{2}\frac{\partial^2 G}{\partial x^2} b^2\right) dt + \frac{\partial G}{\partial x} b\,dz
```
3. Formula:
```latex
dG = \left(\frac{\partial G}{\partial S}\mu S + \frac{\partial G}{\partial t} + \frac{1}{2}\frac{\partial^2 G}{\partial S^2}\sigma^2 S^2\right) dt + \frac{\partial G}{\partial S}\sigma S\,dz
```
4. Formula:
```latex
F = S e^{r(T - t)} \implies dF = (\mu - r)F\,dt + F\sigma\,dz
```
SAY:
[SHOW 1] Discovered by K. Itô in 1951, Itô's lemma gives the stochastic process for a function G of x and t. [SHOW 2] Equation 14.12 includes a second-derivative drift term because, as shown in the Appendix, delta x squared becomes b squared dt rather than vanishing. [SHOW 3] Applying it to geometric Brownian motion gives Equation 14.14, where G and S share the same dz. [SHOW 4] For a forward price F = S e^{r(T - t)}, Itô's lemma gives Equation 14.16, showing F grows at excess return mu minus r.
SOURCE: [Book §14.6, pp. 313–314; §14 Appendix, pp. 319–320]

### Scene 33: Derive the lognormal property of stock prices
TEMPLATE: formula_derivation
DEFINES: lognormal distribution, S_T
SHOW:
1. Text: "Apply Itô's lemma (Eq. 14.14) to G = ln S"
2. Formula:
```latex
\frac{\partial G}{\partial S} = \frac{1}{S}, \quad \frac{\partial^2 G}{\partial S^2} = -\frac{1}{S^2}, \quad \frac{\partial G}{\partial t} = 0
```
3. Formula:
```latex
dG = \left(\mu - \frac{\sigma^2}{2}\right) dt + \sigma\,dz
```
4. Formula:
```latex
\ln S_T \sim \phi\left[\ln S_0 + \left(\mu - \frac{\sigma^2}{2}\right)T,\, \sigma^2 T\right]
```
5. Text: "Term: Lognormal distribution — natural logarithm of S_T is normally distributed"
SAY:
[SHOW 1] Next, apply Equation 14.14 to G equal to the natural log of S. [SHOW 2] The first derivative is 1 over S, the second derivative is minus 1 over S squared, and the time derivative is 0. [SHOW 3] Substituting into Itô's lemma gives Equation 14.17: the log of S follows a generalized Wiener process with constant drift mu minus half sigma squared and variance rate sigma squared. [SHOW 4] Hence, Equation 14.19 shows the log of the terminal stock price S_T is normal, [SHOW 5] meaning S_T has a lognormal distribution.
SOURCE: [Book §14.7, pp. 314–315]

### Scene 34: Recap Chapter 14's continuous-time toolkit
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "14.1–14.2 Markov & Wiener processes: Future depends only on present; dz has mean 0, variance dt"
2. Text: "14.3–14.5 Geometric Brownian motion: dS/S = \u03bc dt + \u03c3 dz; correlated variables use correlated dz's"
3. Text: "14.6–14.7 Itô's lemma & lognormality: G(S, t) shares the same dz as S; \u2202\u00b2G/\u2202S\u00b2 shifts drift; S_T is lognormal"
4. Text: "Next up: Using Itô's lemma to derive the Black–Scholes–Merton model (Chapter 15)"
SAY:
[SHOW 1] To recap Chapter 14: stock prices are modeled as Markov processes built on Wiener shocks dz with mean 0 and variance dt. [SHOW 2] Scaling drift and volatility by the stock price gives geometric Brownian motion, which extends to correlated variables. [SHOW 3] Itô's lemma gives the process for any derivative G sharing the same dz and proves terminal stock prices are lognormal. [SHOW 4] Next, in Chapter 15, we use Itô's lemma to eliminate dz and derive the Black–Scholes–Merton differential equation.
SOURCE: [Book §14, pp. 302–320]

---

🎬 Want me to continue with **Chapter 15 (The Black–Scholes–Merton model)** in the same format, or turn any of these scripts into a slide deck or audio briefing?
## 15.1–15.3 Lognormal property, rate of return, and expected return

### Scene 35: Link Chapter 14's stock-price process to the Black–Scholes–Merton model
TEMPLATE: roadmap
DEFINES: Black–Scholes–Merton model
SHOW:
1. Text: "Where we are: Moving from geometric Brownian motion & Itô's lemma (Chapter 14) to option pricing (Chapter 15)"
2. Text: "Breakthrough (1973): Fischer Black, Myron Scholes, and Robert Merton (1997 Nobel Prize)"
3. Text: "Why it matters: Delivers exact pricing formulas for European options and introduces implied volatility"
SAY:
[SHOW 1] In Chapter 14, we modeled stock prices with geometric Brownian motion and used Itô's lemma to show that terminal stock prices are lognormal. Now, in Chapter 15, we put those tools to work in the Black–Scholes–Merton model. [SHOW 2] Developed in 1973 by Fischer Black, Myron Scholes, and Robert Merton—earning Scholes and Merton the 1997 Nobel Prize—this framework transformed how derivatives are priced and hedged. [SHOW 3] Mastering it matters because it gives us exact European option formulas, implied volatility, and dividend adjustments.
SOURCE: [Book §15, p. 321]

### Scene 36: Apply the lognormal property to stock-price intervals and moments
TEMPLATE: worked_example
DEFINES: E(S_T), \text{var}(S_T)
SHOW:
1. Text: "Example 15.1: S_0 = \$40, \mu = 16\%, \sigma = 20\%, T = 0.5 years"
2. Formula:
```latex
\ln S_T \sim \phi\left[\ln S_0 + \left(\mu - \frac{\sigma^2}{2}\right)T,\, \sigma^2 T\right]
```
3. Formula:
```latex
\ln S_T \sim \phi\left[\ln 40 + \left(0.16 - \frac{0.2^2}{2}\right)0.5,\, 0.2^2 \times 0.5\right] = \phi(3.759,\, 0.02)
```
4. Text: "95% confidence interval (mean \u00b1 1.96 \u00d7 0.141): \$32.55 < S_T < \$56.56"
5. Formula:
```latex
E(S_T) = S_0 e^{\mu T}, \quad \text{var}(S_T) = S_0^2 e^{2\mu T}\left(e^{\sigma^2 T} - 1\right)
```
SAY:
[SHOW 1] Consider Example 15.1: a \$40 stock has a 16% expected return and 20% volatility over 6 months. [SHOW 2] Equation 15.3 gives the normal distribution for the log of the terminal stock price. [SHOW 3] Plugging in our numbers gives a mean of 3.759 and variance of 0.02, or standard deviation 0.141. [SHOW 4] Taking 1.96 standard deviations around the mean and exponentiating shows a 95% chance the stock finishes between \$32.55 and \$56.56. [SHOW 5] Equations 15.4 and 15.5 give the skewed lognormal mean and variance directly; in Example 15.2, a \$20 stock at 20% return and 40% volatility has 1-year mean \$24.43 and standard deviation \$10.18.
SOURCE: [Book §15.1, pp. 322–323]

### Scene 37: Derive the distribution of the continuously compounded rate of return
TEMPLATE: worked_example
DEFINES: x
SHOW:
1. Text: "Example 15.3: Stock has \mu = 17\% per annum, \sigma = 20\% per annum, horizon T = 3 years"
2. Formula:
```latex
x = \frac{1}{T}\ln\left(\frac{S_T}{S_0}\right) \sim \phi\left(\mu - \frac{\sigma^2}{2},\, \frac{\sigma^2}{T}\right)
```
3. Formula:
```latex
\text{Mean} = 0.17 - \frac{0.2^2}{2} = 0.15 \text{ (15\%)}, \quad \text{SD} = \sqrt{\frac{0.2^2}{3}} = 0.1155 \text{ (11.55\%)}
```
4. Text: "95% confidence interval for 3-year average return: −7.6% to +37.6% per annum"
SAY:
[SHOW 1] What about the average annual return over multiple years? Take Example 15.3: a stock with 17% expected return and 20% volatility over 3 years. [SHOW 2] Defining x in Equation 15.6 as the realized continuously compounded return per year, Equation 15.7 shows x is normal with mean mu minus half sigma squared and standard deviation sigma divided by the square root of T—meaning multi-year average returns grow more predictable as T increases. [SHOW 3] Here, the mean is 15% and the standard deviation is 11.55% per year, [SHOW 4] giving a 95% confidence range from minus 7.6% to plus 37.6%.
SOURCE: [Book §15.2, pp. 323–324]

### Scene 38: Address the misconception that arithmetic average return equals realized compound return
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Myth: If a fund earns 15%, 20%, 30%, −20%, and 25% over 5 years, investors earn the 14% arithmetic average"
2. Text: "Reality 1: \$100 grows to 100 \u00d7 1.15 \u00d7 1.20 \u00d7 1.30 \u00d7 0.80 \u00d7 1.25 = \$179.40 (vs. \$192.54 at 14%)"
3. Text: "Reality 2: Actual compound return is the geometric mean: 12.4% per year (100 \u00d7 1.124^5 = \$179.40)"
4. Text: "Link to model: Short-period mean return is \u03bc\u0394t, but realized compound return is \u03bc − \u03c3\u00b2/2"
SAY:
[SHOW 1] Business Snapshot 15.1 highlights a classic misconception: suppose a mutual fund reports annual returns of 15%, 20%, 30%, minus 20%, and 25%. The arithmetic average is 14%, so investors assume they earned 14% per year. [SHOW 2] In reality, \$100 invested for all 5 years grows to \$179.40—well below the \$192.54 that 14% compounding would produce. [SHOW 3] The true compound return is the geometric mean, 12.4% per year. [SHOW 4] That exact gap mirrors our stock model: while the short-interval expected return is mu, the expected continuously compounded return over T years is mu minus half sigma squared.
SOURCE: [Book §15.3, pp. 324–326]

---

## 15.4 Volatility

### Scene 39: Shift focus from expected return to estimating volatility
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Moving from expected return \u03bc (which drops out of option prices) to volatility \u03c3"
2. Text: "Why it matters: \u03c3 is the only unobservable parameter in the Black–Scholes–Merton formula"
SAY:
[SHOW 1] Although Section 15.3 clarified the subtlety around expected return mu, we will soon see that mu drops out of option pricing entirely. Volatility sigma, by contrast, is critical. [SHOW 2] This matters because sigma—typically 15% to 60% for stocks—is the one parameter in the Black–Scholes–Merton formula we cannot directly observe, so we must estimate it from data or market prices.
SOURCE: [Book §15.4, p. 325]

### Scene 40: Estimate historical volatility from daily closing prices
TEMPLATE: worked_example
DEFINES: u_i, s, \hat{\sigma}
SHOW:
1. Text: "Example 15.4 (Table 15.1): 21 consecutive trading days (n = 20 daily returns)"
2. Formula:
```latex
u_i = \ln\left(\frac{S_i}{S_{i-1}}\right), \quad s = \sqrt{\frac{1}{n-1}\sum_{i=1}^n u_i^2 - \frac{1}{n(n-1)}\left(\sum_{i=1}^n u_i\right)^2}
```
3. Formula:
```latex
\sum u_i = 0.09531, \quad \sum u_i^2 = 0.00326 \implies s = \sqrt{\frac{0.00326}{19} - \frac{0.09531^2}{20 \times 19}} = 0.01216 \text{ (1.216\%)}
```
4. Formula:
```latex
\hat{\sigma} = \frac{s}{\sqrt{\tau}} = 0.01216 \times \sqrt{252} = 0.193 \text{ (19.3\%)}, \quad \text{SE} \approx \frac{\hat{\sigma}}{\sqrt{2n}} = \frac{0.193}{\sqrt{40}} = 3.1\%
```
SAY:
[SHOW 1] To estimate volatility from history, Table 15.1 tracks 21 consecutive closing prices, giving 20 daily log returns. [SHOW 2] We compute the sample standard deviation s of those daily returns u_i. [SHOW 3] Plugging in the sums from Table 15.1 gives a daily standard deviation of 1.216%. [SHOW 4] Dividing by the square root of the time interval—or multiplying by the square root of 252 trading days per year—gives an annualized volatility estimate of 19.3%, with a standard error of 3.1%. Practitioners typically use 90 to 180 days of recent daily data.
SOURCE: [Book §15.4, pp. 326–328]

### Scene 41: Address the misconception that market news alone causes volatility
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Text: "Myth: Stock volatility is caused solely by new information arriving, so weekend variance should be 3\u00d7 weekday variance"
2. Text: "Reality 1: Friday-to-Monday variance is much less than 3\u00d7 weekday variance (and only 1.54\u00d7 for orange juice futures)"
3. Text: "Reality 2: Volatility is largely generated by trading itself when exchanges are open"
4. Text: "Practice: Ignore non-trading days — use 252 trading days/year for both \u03c3 and T"
SAY:
[SHOW 1] Business Snapshot 15.2 challenges a natural assumption: that volatility comes purely from new information arriving. If news arrives steadily all week, the 3-day Friday-to-Monday variance should be 3 times a 1-day weekday variance. [SHOW 2] Research shows it is far less than 3 times—even for orange juice futures, where weather news arrives nonstop, weekend variance is only 1.54 times weekday variance. [SHOW 3] Thus, volatility is largely caused by trading itself. [SHOW 4] Consequently, practitioners ignore closed days and measure both volatility and option life using 252 trading days per year.
SOURCE: [Book §15.4, pp. 328–329]

---

## 15.5–15.6 The Black–Scholes–Merton differential equation

### Scene 42: Link discrete delta hedging to the continuous-time BSM differential equation
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Scaling 1-step binomial hedging (Chapter 13) to continuous time using Itô's lemma"
2. Text: "Why it matters: Produces the partial differential equation satisfied by every derivative on the stock"
SAY:
[SHOW 1] In Chapter 13, we eliminated risk on a 1-step tree by pairing an option with shares. Now we apply that same no-arbitrage logic in continuous time using Itô's lemma. [SHOW 2] This matters because it yields the Black–Scholes–Merton differential equation—the master equation that every derivative on a non-dividend-paying stock must satisfy.
SOURCE: [Book §15.5–15.6, pp. 329–332]

### Scene 43: Explain instantaneous riskless hedging and the BSM assumptions
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Text: "Situation (Fig. 15.2): At current stock price S_0, a small stock move gives \u0394c = 0.4 \u0394S"
2. Text: "Intuition: Long 40 shares + short 100 calls is riskless — if stock rises \$0.10, shares gain \$4 and calls lose \$4"
3. Text: "Key difference from trees: Portfolio stays riskless only instantaneously, requiring continuous rebalancing"
4. Text: "7 BSM assumptions: Geometric Brownian motion (constant \u03bc, \u03c3), short selling allowed, no costs/taxes, no dividends, no arbitrage, continuous trading, constant r"
SAY:
[SHOW 1] Suppose at today's stock price, the slope of the call-versus-stock curve in Figure 15.2 is 0.4. [SHOW 2] A portfolio of 40 shares long and 100 calls short is momentarily riskless: a 10-cent stock rise gains \$4 on the shares and loses \$4 on the calls. [SHOW 3] Unlike a 1-step tree, however, this hedge holds only for an instant and must be rebalanced as the stock moves. [SHOW 4] Formalizing this requires 7 assumptions: geometric Brownian motion with constant parameters, unrestricted short selling, no transaction costs or taxes, no dividends, no arbitrage, continuous trading, and a constant risk-free rate.
SOURCE: [Book §15.5, pp. 329–331]

### Scene 44: Derive the Black–Scholes–Merton differential equation
TEMPLATE: formula_derivation
DEFINES: \Pi, boundary conditions
SHOW:
1. Text: "Portfolio: Short 1 derivative (f) + Long \u2202f/\u2202S shares, so \u03a0 = −f + (\u2202f/\u2202S)S"
2. Formula:
```latex
\Delta f = \left(\frac{\partial f}{\partial S}\mu S + \frac{\partial f}{\partial t} + \frac{1}{2}\frac{\partial^2 f}{\partial S^2}\sigma^2 S^2\right)\Delta t + \frac{\partial f}{\partial S}\sigma S\,\Delta z
```
3. Formula:
```latex
\Delta\Pi = -\Delta f + \frac{\partial f}{\partial S}\Delta S = \left(-\frac{\partial f}{\partial t} - \frac{1}{2}\frac{\partial^2 f}{\partial S^2}\sigma^2 S^2\right)\Delta t
```
4. Formula:
```latex
\Delta\Pi = r\Pi\,\Delta t \implies \frac{\partial f}{\partial t} + rS\frac{\partial f}{\partial S} + \frac{1}{2}\sigma^2 S^2\frac{\partial^2 f}{\partial S^2} = rf
```
5. Text: "Boundary conditions select the derivative: call f = max(S − K, 0) or put f = max(K − S, 0) at t = T"
SAY:
[SHOW 1] Define portfolio value pi as minus 1 derivative plus partial f over partial S shares. [SHOW 2] By Itô's lemma, the change in f shares the exact same random shock delta z as the stock. [SHOW 3] Substituting into the portfolio change cancels delta z—and mu—completely, leaving Equation 15.14 riskless. [SHOW 4] Because any riskless portfolio must earn the risk-free rate r, equating this to r times pi times delta t yields Equation 15.16, the Black–Scholes–Merton differential equation. [SHOW 5] Boundary conditions at maturity T—checked for forwards in Example 15.5—determine which specific derivative solves it.
SOURCE: [Book §15.6, pp. 331–333]

---

## 15.7–15.9 Risk-neutral valuation and Black–Scholes–Merton pricing formulas

### Scene 45: Show why risk-neutral valuation follows from the BSM equation
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Noticing that \u03bc (and risk preferences) disappeared from Eq. (15.16)"
2. Text: "Why it matters: Justifies assuming a risk-neutral world to solve for European call and put formulas"
SAY:
[SHOW 1] Look closely at Equation 15.16: the stock's expected return mu—the only parameter affected by investors' risk aversion—is completely absent. [SHOW 2] This matters because if risk preferences do not enter the equation, they cannot affect its solution. We can therefore assume all investors are risk neutral, set expected stock growth to r, and discount expected payoffs at r.
SOURCE: [Book §15.7, pp. 334–335]

### Scene 46: Present the Black–Scholes–Merton call and put pricing formulas
TEMPLATE: formula_derivation
DEFINES: none
SHOW:
1. Text: "European option prices (Eqs. 15.20 and 15.21), where N(x) = standard normal cumulative probability (Fig. 15.3)"
2. Formula:
```latex
c = S_0 N(d_1) - K e^{-rT} N(d_2), \quad p = K e^{-rT} N(-d_2) - S_0 N(-d_1)
```
3. Formula:
```latex
d_1 = \frac{\ln(S_0 / K) + (r + \sigma^2 / 2)T}{\sigma\sqrt{T}}, \quad d_2 = \frac{\ln(S_0 / K) + (r - \sigma^2 / 2)T}{\sigma\sqrt{T}} = d_1 - \sigma\sqrt{T}
```
4. Text: "Interpretation: N(d_2) = risk-neutral probability of call exercise; S_0 N(d_1)e^{rT} = expected S_T counting S_T < K as 0"
SAY:
[SHOW 1] Solving Equation 15.16—or computing discounted risk-neutral expectations as proved in the Chapter 15 Appendix—gives the famous Black–Scholes–Merton formulas, where N of x is the standard normal cumulative probability. [SHOW 2] Equation 15.20 prices a European call (and an American call with no dividends), while Equation 15.21 prices a European put. [SHOW 3] Both depend on d_1 and d_2, which differ by sigma times root T. [SHOW 4] Intuitively, N of d_2 is the risk-neutral probability the call is exercised, while S_0 times N of d_1 times e^{rT} is the truncated expected stock price.
SOURCE: [Book §15.8, pp. 335–337; §15 Appendix, pp. 352–353]

### Scene 47: Compute European call and put prices in Example 15.6
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Text: "Example 15.6: S_0 = \$42, K = \$40, r = 10\%, \sigma = 20\%, T = 0.5 years"
2. Formula:
```latex
d_1 = \frac{\ln(42 / 40) + (0.1 + 0.2^2 / 2)0.5}{0.2\sqrt{0.5}} = 0.7693, \quad d_2 = 0.6278
```
3. Formula:
```latex
K e^{-rT} = 40 e^{-0.05} = 38.049, \quad N(0.7693) = 0.7791, \quad N(0.6278) = 0.7349
```
4. Formula:
```latex
c = 42(0.7791) - 38.049(0.7349) = 4.76, \quad p = 38.049(0.2651) - 42(0.2209) = 0.81
```
SAY:
[SHOW 1] Let us compute a real price in Example 15.6: a 6-month option with stock price \$42, strike \$40, 10% risk-free rate, and 20% volatility. [SHOW 2] Plugging into the formulas gives d_1 equal to 0.7693 and d_2 equal to 0.6278. [SHOW 3] The discounted strike is 38.049, and Excel's NORMSDIST function—or the book's tables—gives N of d_1 equal to 0.7791 and N of d_2 equal to 0.7349. [SHOW 4] Multiplying through gives a European call price of \$4.76 and, using the negative values, a put price of \$0.81.
SOURCE: [Book §15.9, pp. 338–339]

---

## 15.10–15.12 Warrants, implied volatilities, and dividends

### Scene 48: Bridge from ideal non-dividend BSM to real-world adjustments
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Adapting Black–Scholes–Merton for dilution (§15.10), market quotes (§15.11), and dividends (§15.12)"
2. Text: "Why it matters: Connects textbook formulas to corporate grants, VIX trading, and dividend-paying stocks"
SAY:
[SHOW 1] So far, we assumed a non-dividend-paying stock with known volatility and no share dilution. In the final three sections, we relax those constraints to handle warrants and employee stock options, implied volatilities, and cash dividends. [SHOW 2] This matters because it bridges the idealized formula to everyday trading desks and corporate finance.
SOURCE: [Book §15.10–15.12, pp. 339–346]

### Scene 49: Address the misconception that warrant or employee option exercise causes extra dilution
TEMPLATE: misconception_split
DEFINES: N, M
SHOW:
1. Text: "Myth: When 100,000 employee options (K = \$50) are exercised at \$100, issuing new shares dilutes the payoff to \$25"
2. Text: "Reality 1: Potential dilution is already priced in when the grant is announced (e.g., \$50 → \$45 in Snapshot 15.3)"
3. Text: "Reality 2: At exercise, payoff is the full \$50; outstanding warrants need no extra dilution adjustment"
4. Formula:
```latex
\text{New issue cost per warrant} = \frac{N}{N + M} \times c \quad (\text{Ex. 15.7: } \frac{1,000,000}{1,200,000} \times \$7.04 = \$5.87)
```
SAY:
[SHOW 1] Business Snapshot 15.3 exposes a common misconception about warrants and employee stock options: if 100,000 options with a \$50 strike are exercised when the stock is \$100, does issuing new shares dilute the stock to \$75 and cut the option payoff to \$25? [SHOW 2] No—in efficient markets, dilution is anticipated and reflected in the stock price immediately upon announcement. [SHOW 3] Thus, already-outstanding warrants need no extra dilution adjustment. [SHOW 4] Only when pricing a brand-new issue of M warrants alongside N shares do we scale the regular call value by N over N plus M, as in Example 15.7.
SOURCE: [Book §15.10, pp. 339–340]

### Scene 50: Define implied volatility and the VIX index
TEMPLATE: concept_card
DEFINES: implied volatility, VIX
SHOW:
1. Text: "Term: Implied volatility — the \u03c3 that makes the Black–Scholes–Merton price match the market option price"
2. Text: "Iterative search: S_0 = 21, K = 20, r = 0.1, T = 0.25, market c = 1.875 → try 20% (1.76, low), 30% (2.10, high) → 23.5%"
3. Text: "Term: VIX index — CBOE index of 30-day S&P 500 implied volatility (\"fear factor,\" Fig. 15.4)"
4. Text: "Example 15.8: Buy VIX futures at 18.5, close at 19.3 (1 contract = 1,000 \u00d7 index) → profit = \$800"
SAY:
[SHOW 1] Rather than estimating volatility from history, traders usually work backward from market option prices to find implied volatility—the forward-looking sigma that makes the Black–Scholes–Merton price match the market quote. [SHOW 2] Because the formula cannot be inverted algebraically, we use an iterative search: if 20% gives 1.76 and 30% gives 2.10 against a 1.875 market price, narrowing the bracket converges to 23.5%. [SHOW 3] Aggregating 30-day S&P 500 implied volatilities produces the CBOE VIX index, often called the fear factor. [SHOW 4] Buying VIX futures at 18.5 and closing at 19.3 in Example 15.8 yields \$800 on pure volatility.
SOURCE: [Book §15.11, pp. 341–342]

### Scene 51: Adjust Black–Scholes–Merton for known dividends and Black's approximation
TEMPLATE: worked_example
DEFINES: D, Black's approximation
SHOW:
1. Text: "European options: Subtract PV of dividends (D) during option's life from S_0"
2. Text: "Example 15.9: S_0 = \$40, K = \$40, \sigma = 30\%, r = 9\%, T = 0.5; dividends \$0.50 at 2 and 5 months"
3. Formula:
```latex
D = 0.5e^{-0.09 \times 2/12} + 0.5e^{-0.09 \times 5/12} = 0.9742 \implies S_0^* = 40 - 0.9742 = 39.0258 \implies c = \$3.67
```
4. Text: "American calls: Exercise early only right before an ex-dividend date t_n if D_n > K(1 − e^{-r(T − t_n)})"
5. Text: "Black's approximation: American call \u2248 max(European call maturing at T, European call maturing at t_n)"
SAY:
[SHOW 1] To value European options on stocks paying known dividends, subtract the present value of all dividends whose ex-dividend dates fall within the option's life from S_0. [SHOW 2] In Example 15.9, a \$40 stock pays \$0.50 in 2 months and 5 months. [SHOW 3] Discounting both dividends gives 0.9742, reducing S_0 to 39.0258 and yielding a call price of \$3.67. [SHOW 4] For American calls, early exercise can only be optimal right before an ex-dividend date when the dividend is large enough relative to lost interest. [SHOW 5] Black's approximation estimates the American call as the larger of European calls maturing at T or the final ex-dividend date.
SOURCE: [Book §15.12, pp. 343–346]

### Scene 52: Recap Chapter 15
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "15.1–15.4 Lognormal S_T & volatility: \u03bc − \u03c3\u00b2/2 governs compound return; estimate \u03c3 from 252 trading days/yr"
2. Text: "15.5–15.7 BSM PDE & risk-neutral valuation: Eliminating dz removes \u03bc and risk preferences"
3. Text: "15.8–15.9 BSM formulas: c = S_0 N(d_1) − Ke^{−rT}N(d_2), p = Ke^{−rT}N(−d_2) − S_0 N(−d_1)"
4. Text: "15.10–15.12 Practice: New-issue dilution scaling, forward-looking implied volatility (VIX), and dividend adjustments"
SAY:
[SHOW 1] To recap Chapter 15: stock prices are lognormal, realized compound returns have mean mu minus half sigma squared, and historical volatility uses 252 trading days per year. [SHOW 2] Continuous delta hedging removes dz and mu, producing the Black–Scholes–Merton differential equation and justifying risk-neutral valuation. [SHOW 3] Solving it—or using the Appendix's risk-neutral proof—gives the European call and put formulas. [SHOW 4] Finally, we saw how to scale new warrant issues, extract forward-looking implied volatilities like the VIX, and adjust for known cash dividends.
SOURCE: [Book §15.1–15.12, pp. 321–353]

---

🎬 Want me to continue with **Chapter 16 (Employee stock options)** and **Chapter 17 (Options on stock indices and currencies)** in the same format, or turn Chapter 15 into a slide deck or audio briefing?

## Chapter 12 Wrap-Up: Recap, Retrieval Practice, and Bridge to Chapter 13

### Scene 1: Recap the 6 core takeaways of Chapter 12
TEMPLATE: recap
DEFINES: none
SHOW:
1. Text: "12.1 Principal-protected notes: Zero-coupon bond + European call/put preserves principal; viable when bond discount ≥ option cost (e.g., \$1,000 − \$1,000e^{−0.06×3} = \$164.73)"
2. Text: "12.2 Option + stock & put–call parity: Covered call mirrors short put; protective put mirrors long call: p + S_0 = c + Ke^{−rT} + D"
3. Text: "12.3 Directional spreads: Same-type options cap risk and cost — bull spread (long K_1, short K_2) and bear spread (long K_2, short K_1), max payoff K_2 − K_1"
4. Text: "12.3 Box, butterfly & time spreads: Box spread = (K_2 − K_1)e^{−rT} (European only); butterfly bets on calm near K_2; calendar & diagonal vary expirations"
5. Text: "12.4 Combinations (calls + puts): Straddle (1 call + 1 put at K), strip (1 call + 2 puts), strap (2 calls + 1 put), strangle (K_1 < K_2)"
6. Text: "12.5 Other payoffs: Narrowing K_1 and K_3 in butterfly spreads creates small spikes that approximate any payoff at time T"
SAY:
[SHOW 1] To recap Chapter 12 in order: principal-protected notes pair a zero-coupon bond with an option to protect principal. [SHOW 2] Pairing a single option with stock creates covered calls and protective puts, whose shapes match puts and calls via put–call parity. [SHOW 3] Bull and bear spreads use same-type options to cap both upside and downside. [SHOW 4] Box spreads lock in a European present value, butterfly spreads target calm markets, and calendar or diagonal spreads vary expiration dates. [SHOW 5] Combinations—straddles, strips, straps, and strangles—mix calls and puts to trade big moves. [SHOW 6] Finally, narrow butterfly spikes can approximate any terminal payoff.
SOURCE: [Book §12.1–12.5, pp. 254–270]

### Scene 2: Retrieval check 1 — Protective puts and put–call parity
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Text: "Question: Why does a protective put (long 1 share + long 1 European put) have the same profit shape as a long European call?"
2. Formula:
```latex
p + S_0 = c + K e^{-rT} + D
```
3. Text: "Answer: Long put + long stock = long call + cash (Ke^{−rT} + D)"
SAY:
[SHOW 1] Let us test your recall with a quick question: why does a protective put—holding 1 share of stock plus 1 European put—produce the same profit shape as buying a European call? [PAUSE 3s] [SHOW 2] The answer comes directly from put–call parity in Equation 12.1: the put plus the stock equals the call plus the present value of the strike price and any dividends. [SHOW 3] Since that cash component is fixed up front, the stock-plus-put portfolio tracks the exact payoff shape of a long call.
SOURCE: [Book §12.2, pp. 256–257]

### Scene 3: Retrieval check 2 — Box-spread arbitrage with American options
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Text: "Question: A 2-month European box spread (K_1 = \$55, K_2 = \$60) is worth \$4.93. Why can selling a CBOE box spread for \$5.10 still lose money?"
2. Text: "Answer: CBOE stock options are American, not European"
3. Text: "American bear put spread costs \$4.56 (vs. \$4.23 European) → American box = \$0.70 + \$4.56 = \$5.26 > \$5.10, and the short \$60 put is exercised immediately"
SAY:
[SHOW 1] Here is a second retrieval check: if a 2-month European box spread with strikes \$55 and \$60 has a theoretical value of \$4.93, why can selling that box spread on the CBOE for \$5.10 actually lose money? [PAUSE 3s] [SHOW 2] Because CBOE stock options are American, not European. [SHOW 3] In Business Snapshot 12.1, the American bear put spread costs \$4.56 instead of \$4.23, making the American box worth \$5.26—more than \$5.10—and your short \$60 put would be exercised against you almost immediately.
SOURCE: [Book §12.3, pp. 262–263]

### Scene 4: Bridge from Chapter 12 payoffs to Chapter 13 binomial trees
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Text: "Where we are: Chapter 12 showed how option portfolios shape payoffs at expiration T using given market prices"
2. Text: "Where we are going: Chapter 13 (Binomial trees) — determining what an option is worth today"
3. Text: "The link: Combining a stock and an option (§12.2) into a riskless portfolio on a 1-step tree unlocks no-arbitrage and risk-neutral pricing"
SAY:
[SHOW 1] Throughout Chapter 12, we took option prices as given and focused on what portfolios pay off at expiration T. [SHOW 2] Now we are ready for Chapter 13, Binomial trees, where we flip the question around and determine what an option should be worth today. [SHOW 3] The bridge is direct: just as Section 12.2 paired a stock with an option, Chapter 13 combines shares and an option on a 1-step tree to eliminate risk—unlocking no-arbitrage pricing, risk-neutral valuation, and American option trees.
SOURCE: [Book §12.2, p. 256; §13–13.1, pp. 274–275]

