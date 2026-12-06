### Scene 1: Pose Chapter 11's big question using a concrete pricing puzzle
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Title: Chapter 11 — Properties of Stock Options
2. Concrete puzzle: Stock price = 50, Strike price = 50, Time to expiration = 1 year
3. Three core questions:
   - What factors move option prices?
   - What price bounds and call–put relationships prevent arbitrage?
   - When—if ever—should an American option be exercised early?
SAY:
[SHOW 1] Welcome to Chapter 11. [SHOW 2] Suppose you are looking at a stock trading at 50, and an option with a strike price of 50 that expires in 1 year. Even before you build any mathematical model for how stock prices move, how do you know what a fair price looks like? [SHOW 3] In this chapter, we answer three big questions: what six factors push option prices up or down, what strict price boundaries and call–put rules must hold to prevent riskless arbitrage profits, and when—if ever—it makes sense to exercise an American option early.
SOURCE: [Hull Ch. 11 intro, p. 234; §11.1, p. 234]

## 11.1 Factors affecting option prices

### Scene 2: Connect Chapter 10's option mechanics to Chapter 11's pricing drivers
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Chapter 10: How option contracts and payoffs work at expiration
2. Section 11.1: The six factors that move stock option prices today
SAY:
[SHOW 1] In Chapter 10, you learned how call and put options work, how European and American options differ, and what their payoffs look like at expiration. [SHOW 2] Now we shift from contract mechanics to pricing. In Section 11.1, we examine the six variables that drive a stock option's price—and how changing one factor at a time, while holding the other five fixed, pushes call and put values up or down.
SOURCE: [Hull §10.1–10.2, pp. 213–216; §11.1, p. 234]

### Scene 3: How the stock price and strike price move call and put values
TEMPLATE: definition_card
DEFINES: S_0 (current stock price), K (strike price)
SHOW:
1. Call option: right to buy 1 share at K
2. Put option: right to sell 1 share at K
3. `S_0`: current stock price (currency per share)
4. `K`: strike price (currency per share)
5. Higher `S_0` → Calls up, Puts down | Higher `K` → Calls down, Puts up
SAY:
[SHOW 1] Think about what a call option gives you: the right to buy 1 share at a fixed price. [SHOW 2] A put option gives you the opposite: the right to sell 1 share at that fixed price. [SHOW 3] Let `S_0` stand for today's stock price, [SHOW 4] and let `K` stand for the strike price. [SHOW 5] If `S_0` rises, buying at `K` becomes more attractive and selling at `K` becomes less attractive—so calls gain value and puts lose value. Raising `K` does the exact reverse.
SOURCE: [Hull §11.1, pp. 234–235; §11.2, p. 238]

### Scene 4: Why time to expiration behaves differently for American and European options
TEMPLATE: concept_card
DEFINES: T (time to expiration), ex-dividend date
SHOW:
1. `T`: time to expiration (years)
2. American options: longer `T` always helps (or leaves value unchanged)
3. Concrete case: 1-month vs. 2-month European call, with a very large dividend in 6 weeks
4. `ex-dividend date`: date when the stock price drops as a dividend is paid
5. Result: 1-month European call can be worth more than 2-month European call
SAY:
[SHOW 1] Next is `T`, the time to expiration in years. [SHOW 2] For American options, more time never hurts, because a longer option gives you every exercise opportunity a shorter one has, plus extra time. [SHOW 3] For European options, more time usually helps—but not always. Imagine a 1-month and a 2-month European call on a stock expecting a very large dividend in 6 weeks. [SHOW 4] On that ex-dividend date, the stock price drops. [SHOW 5] Because the 2-month call expires after the drop, it can actually be worth less than the 1-month call.
SOURCE: [Hull §11.1, p. 235; p. 238]

### Scene 5: Why higher volatility increases both call and put prices
TEMPLATE: concept_card
DEFINES: volatility (\sigma)
SHOW:
1. `volatility (\sigma)`: measure of uncertainty about future stock price movements (percent per annum)
2. Stockholder: big gains and big losses tend to offset
3. Option holder: limited downside risk, keeps the upside
4. Higher `\sigma` → Both calls and puts increase in value
SAY:
[SHOW 1] The fourth factor is volatility, written as `\sigma`, which measures how uncertain we are about future stock price movements. Higher volatility widens the range of possible future stock prices—both up and down. [SHOW 2] For someone who owns the stock, big gains and big losses tend to offset each other. [SHOW 3] For an option holder, though, downside risk is limited to the option's price, while you keep the upside—from surges for a call, or drops for a put. [SHOW 4] So higher volatility makes both calls and puts more valuable.
SOURCE: [Hull §11.1, p. 235]

### Scene 6: How the risk-free rate and dividends push option prices
TEMPLATE: definition_card
DEFINES: r (risk-free interest rate)
SHOW:
1. `r`: risk-free interest rate (percent per annum)
2. Higher `r` (holding `S_0` fixed) → Calls up, Puts down
3. Larger expected dividends during option life → Calls down, Puts up
SAY:
[SHOW 1] The fifth factor is `r`, the risk-free interest rate. [SHOW 2] Holding the stock price and all other variables fixed, a higher interest rate raises the expected return investors require from the stock and lowers the present value of any future cash received by the option holder. Together, those effects increase call values and decrease put values. [SHOW 3] Finally, larger expected cash dividends during the option's life cause a bigger stock-price drop on the ex-dividend date, which lowers call prices and raises put prices.
SOURCE: [Hull §11.1, pp. 237–238]

### Scene 7: Real-world interest rate moves vs. holding everything else fixed
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: "When interest rates rise in the real world, call option prices must go up."
2. Reality: "Holding `S_0` fixed, higher `r` raises call prices. In practice, rising rates often push `S_0` down—so the combined effect can make call prices fall and put prices rise."
SAY:
[SHOW 1] Here is a common trap. Looking at the positive sign for interest rates on calls, beginners often assume that whenever interest rates rise in the real world, call prices must go up. [SHOW 2] Remember that our table holds every other variable—including the stock price `S_0`—fixed. In practice, when interest rates rise, stock prices often fall. The combined effect of a higher rate and a falling stock price can actually make call values decrease and put values increase.
SOURCE: [Hull §11.1, p. 237]

### Scene 8: Summarize all six factors in Table 11.1 with the baseline numbers
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Baseline: `S_0 = 50`, `K = 50`, `r = 5%`, `\sigma = 30%`, `T = 1` year → European call = `7.116`, European put = `4.677`
2. Table 11.1 (effect of increasing 1 variable, holding others fixed):
   - Current stock price (`S_0`): Euro Call `+` | Euro Put `−` | Amer Call `+` | Amer Put `−`
   - Strike price (`K`): Euro Call `−` | Euro Put `+` | Amer Call `−` | Amer Put `+`
   - Time to expiration (`T`): Euro Call `?` | Euro Put `?` | Amer Call `+` | Amer Put `+`
   - Volatility (`\sigma`): Euro Call `+` | Euro Put `+` | Amer Call `+` | Amer Put `+`
   - Risk-free rate (`r`): Euro Call `+` | Euro Put `−` | Amer Call `+` | Amer Put `−`
   - Future dividends: Euro Call `−` | Euro Put `+` | Amer Call `−` | Amer Put `+`
SAY:
[SHOW 1] To anchor these patterns, Hull illustrates them around a baseline where `S_0` is 50, `K` is 50, `r` is 5%, volatility is 30%, and `T` is 1 year, giving a European call price of 7.116 and a European put price of 4.677. [SHOW 2] Table 11.1 summarizes all six drivers: `+` means an increase raises or keeps the option price the same, `−` means it lowers or keeps it the same, and `?` marks the uncertain effect of time on European options when large dividends occur.
SOURCE: [Hull §11.1, Table 11.1, p. 234]

## 11.2 Assumptions and notation

### Scene 9: Link Section 11.1's price drivers to Section 11.2's no-arbitrage toolkit
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section 11.1: Direction of all six option-price drivers
2. Section 11.2: Market assumptions and shared notation for proving exact bounds and parity
SAY:
[SHOW 1] Section 11.1 showed us which way option prices move when each factor changes. [SHOW 2] To turn those intuitions into exact mathematical boundaries and call–put relationships, we first need a clean set of market rules and shared symbols. That is what Section 11.2 sets up before we prove our first bounds in Section 11.3.
SOURCE: [Hull §11.2, p. 238]

### Scene 10: Why large investment banks make the no-arbitrage assumption realistic
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Assumptions for key market participants (such as large investment banks):
   - 1. No transaction costs
   - 2. Same tax rate on all net trading profits
   - 3. Borrowing and lending at the risk-free interest rate
2. Result: Arbitrage opportunities disappear quickly → Assume no arbitrage opportunities exist
SAY:
[SHOW 1] You might wonder how simple formulas can ignore brokerage fees and different borrowing rates. The trick is that we do not need every small investor to trade for free—we only need these three conditions to hold for some key participants, such as large investment banks: zero transaction costs, uniform taxes on net trading profits, and borrowing or lending at the risk-free rate. [SHOW 2] Because those banks pounce on mispricings immediately, any arbitrage opportunity vanishes quickly, letting us assume no arbitrage exists.
SOURCE: [Hull §11.2, p. 238]

### Scene 11: Shared notation and why the nominal risk-free rate is positive
TEMPLATE: definition_card
DEFINES: S_T, C, P, c, p, nominal risk-free rate
SHOW:
1. `S_T`: stock price on the expiration date (currency per share)
2. `C`, `P`: values of an American call and American put to buy or sell 1 share
3. `c`, `p`: values of a European call and European put to buy or sell 1 share
4. Condition on the nominal risk-free rate `r`:
```latex
r > 0
```
SAY:
[SHOW 1] Let us lock in our notation alongside `S_0`, `K`, and `T`: `S_T` is the stock price on the expiration date. [SHOW 2] Capital letters `C` and `P` denote American call and put values, [SHOW 3] while lowercase `c` and `p` denote European call and put values. [SHOW 4] Finally, `r` is the continuously compounded nominal risk-free rate—not the inflation-adjusted real rate—and we assume `r` is greater than 0, because otherwise holding cash would be just as good as, or better than, a risk-free investment.
SOURCE: [Hull §11.2, p. 238]

### Scene 12: Quick recap of Sections 11.1 and 11.2 before proving option bounds
TEMPLATE: recap
DEFINES: none
SHOW:
1. Six drivers: `S_0`, `K`, `T`, `\sigma`, `r`, and dividends (Table 11.1)
2. Setup: No arbitrage, `r > 0`, and symbols `c, p, C, P, S_T`
3. Next: Section 11.3 — Upper and lower bounds for option prices
SAY:
[SHOW 1] You now have the six variables that drive stock option prices and how each one pushes call and put values. [SHOW 2] You also have the no-arbitrage assumption, the positive nominal rate condition `r` greater than 0, and our shared notation for European and American options. [SHOW 3] Next, in Section 11.3, we put this toolkit to work to prove strict upper and lower bounds for option prices.
SOURCE: [Hull §11.1–11.2, pp. 234–238]

## 11.3 Upper and lower bounds for option prices

### Scene 13: Link Section 11.2's assumptions to Section 11.3's price boundaries
TEMPLATE: roadmap
DEFINES: upper bound, lower bound
SHOW:
1. Section 11.2: No-arbitrage assumption, `r > 0`, and symbols `S_0, K, T, r, c, p, C, P`
2. `upper bound`: maximum possible arbitrage-free price of an option
3. `lower bound`: minimum possible arbitrage-free price of an option
4. Section 11.3: Pinning down ceilings and floors without any stock-price model
SAY:
[SHOW 1] In Section 11.2, we set up our shared notation and the no-arbitrage rule with a positive nominal interest rate `r` greater than 0. [SHOW 2] Now we use that toolkit to find each option's upper bound—the highest price it can reach without creating riskless profit—[SHOW 3] and its lower bound—the lowest price it can reach. [SHOW 4] Remarkably, these boundaries hold without assuming anything about how stock prices move or how volatile they are.
SOURCE: [Hull §11.3, p. 238]

### Scene 14: Upper bounds for calls and puts
TEMPLATE: formula_derivation
DEFINES: present value of strike price (Ke^{-rT})
SHOW:
1. Right to buy 1 share can never be worth more than 1 share:
```latex
c \le S_0 \quad \text{and} \quad C \le S_0 \quad (11.1)
```
2. American put can never pay more than `K`:
```latex
P \le K \quad (11.2)
```
3. `Ke^{-rT}`: present value of the strike price `K` received at expiration `T`
4. European put cannot exceed today's value of `K`:
```latex
p \le Ke^{-rT} \quad (11.3)
```
SAY:
[SHOW 1] Start with the ceilings. A call option gives you the right to buy 1 share, so it can never be worth more than owning the share itself—meaning both European and American calls cannot exceed today's stock price. [SHOW 2] For an American put, the most you can ever receive is the strike price, even if the stock falls to 0. [SHOW 3] For a European put, you must wait until expiration to receive the strike price, so its present value today is the strike price discounted at the risk-free rate. [SHOW 4] Therefore, a European put cannot exceed that discounted strike price.
SOURCE: [Hull §11.3, pp. 238–239]

### Scene 15: Concrete arbitrage when a European call trades below its floor
TEMPLATE: worked_example
DEFINES: shorting a stock
SHOW:
1. Non-dividend-paying stock: `S_0 = $20`, `K = $18`, `r = 10%` per annum, `T = 1` year
2. Market call price = `$3.00`, while floor `S_0 - Ke^{-rT} = 20 - 18e^{-0.1} = 3.71` (`$3.71`)
3. `shorting a stock`: selling borrowed shares today to buy back later
4. Today: Short stock (`+$20.00`) + Buy call (`-$3.00`) = `+$17.00` invested at `10%` → `$18.79` in 1 year
5. In 1 year: If `S_T > $18.00`, exercise call for `$18.00` → profit `$18.79 - $18.00 = $0.79`. If `S_T = $17.00`, buy in market → profit `$18.79 - $17.00 = $1.79`
SAY:
[SHOW 1] Now look at the floor for a European call on a stock paying no dividends. Suppose the stock is \$20, the strike price is \$18, the risk-free rate is 10% per annum, and expiration is 1 year. [SHOW 2] The theoretical floor is \$3.71, but imagine the market prices the call at \$3.00. [SHOW 3] An arbitrageur steps in by shorting the stock—borrowing and selling it—for \$20.00, [SHOW 4] buying the call for \$3.00, and investing the \$17.00 net cash at 10% to grow to \$18.79 in 1 year. [SHOW 5] Whether the stock ends above \$18.00 or drops to \$17.00, the arbitrageur closes the short and locks in at least \$0.79 of riskless profit.
SOURCE: [Hull §11.3, p. 239]

### Scene 16: Derive the European call lower bound and compute Example 11.1
TEMPLATE: worked_example
DEFINES: zero-coupon bond
SHOW:
1. `zero-coupon bond`: bond paying no coupons and a single face value at maturity `T`
2. Portfolio A (call + bond paying `K` at `T`) ends at `\max(S_T, K) \ge` Portfolio B (1 share worth `S_T`)
3. Lower bound for European call (no dividends):
```latex
c \ge \max(S_0 - Ke^{-rT}, 0) \quad (11.4)
```
4. Example 11.1: `S_0 = $51`, `K = $50`, `T = 0.5` years (6 months), `r = 0.12` (12% per annum)
5. Substituted:
```latex
51 - 50e^{-0.12 \times 0.5}
```
6. Result:
```latex
= \$3.91
```
SAY:
[SHOW 1] To prove that floor generally, compare Portfolio A—1 European call plus a zero-coupon bond paying the strike price at expiration—with Portfolio B—1 share of stock. [SHOW 2] At expiration, Portfolio A is worth the larger of the stock price or the strike price, so it always beats or matches Portfolio B. [SHOW 3] Because a call can never be negative, no-arbitrage gives Equation 11.4. [SHOW 4] In Example 11.1, the stock is \$51, the strike is \$50, maturity is 6 months, and the rate is 12%. [SHOW 5] Subtracting the discounted strike from 51 [SHOW 6] gives a lower bound of \$3.91.
SOURCE: [Hull §11.3, pp. 239–240]

### Scene 17: Derive the European put lower bound and compute Example 11.2
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Portfolio C (put + 1 share) ends at `\max(S_T, K) \ge` Portfolio D (bond paying `K` at `T`)
2. Lower bound for European put (no dividends):
```latex
p \ge \max(Ke^{-rT} - S_0, 0) \quad (11.5)
```
3. Example 11.2: `S_0 = $38`, `K = $40`, `T = 0.25` years (3 months), `r = 0.10` (10% per annum)
4. Substituted:
```latex
40e^{-0.1 \times 0.25} - 38
```
5. Result:
```latex
= \$1.01
```
SAY:
[SHOW 1] For a European put on a non-dividend-paying stock, compare Portfolio C—1 European put plus 1 share—with Portfolio D—a zero-coupon bond paying the strike price at expiration. [SHOW 2] At expiration, Portfolio C is worth the larger of the stock price or the strike price, so it is always worth at least as much as Portfolio D, giving Equation 11.5. [SHOW 3] In Example 11.2, the stock is \$38, the strike is \$40, maturity is 3 months, and the interest rate is 10%. [SHOW 4] Subtracting 38 from the discounted strike price [SHOW 5] yields a lower bound of \$1.01.
SOURCE: [Hull §11.3, pp. 240–241]

### Scene 18: European put lower bound vs. intrinsic value
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: "A European put option can never trade below `K - S_0`."
2. Reality: "Equation 11.5 sets the European put floor at `\max(Ke^{-rT} - S_0, 0)`, which is less than `K - S_0` when `r > 0` and `T > 0`—because a European put cannot be exercised early."
SAY:
[SHOW 1] Here is a subtle mistake beginners make. Since an American put can be exercised right now for the strike price minus the stock price, people assume a European put can never trade below that amount either. [SHOW 2] Not true! Equation 11.5 shows the European put floor uses the discounted strike price. Because you must wait until expiration to collect the strike cash, a deep-in-the-money European put can—and does—trade below the strike price minus the current stock price.
SOURCE: [Hull §11.3, p. 241; §11.6, p. 248]

## 11.4 Put–call parity

### Scene 19: Link Section 11.3's portfolios to Section 11.4's put–call parity
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section 11.3: Portfolio A (`c + Ke^{-rT}`) and Portfolio C (`p + S_0`) both pay `\max(S_T, K)` at time `T`
2. Section 11.4: Locking European calls and puts together with put–call parity (and bounding American options)
SAY:
[SHOW 1] Look closely at two portfolios we just built in Section 11.3: Portfolio A, a European call plus a bond paying the strike price, and Portfolio C, a European put plus 1 share. Both end up worth the exact same amount at expiration. [SHOW 2] In Section 11.4, that insight locks European call and put prices together in an exact equation—put–call parity—and gives us tight bounds for American options.
SOURCE: [Hull §11.4, p. 241]

### Scene 20: Compare Portfolio A and Portfolio C in Table 11.2 to derive put–call parity
TEMPLATE: comparison_table
DEFINES: put–call parity
SHOW:
1. Table 11.2 — Values of Portfolio A and Portfolio C at time `T`:
   - Portfolio A: Call `S_T - K` (`S_T > K`) | `0` (`S_T < K`); Bond `K` | `K`; Total `S_T` | `K`
   - Portfolio C: Put `0` (`S_T > K`) | `K - S_T` (`S_T < K`); Share `S_T` | `S_T`; Total `S_T` | `K`
2. `put–call parity`: exact no-arbitrage link between a European call and put with the same `K` and `T`
3. Put–call parity equation:
```latex
c + Ke^{-rT} = p + S_0 \quad (11.6)
```
SAY:
[SHOW 1] Table 11.2 lays out both portfolios at expiration when the stock pays no dividends and both options share the same strike and maturity. If the stock finishes above the strike, Portfolio A exercises its call to hold the share, and Portfolio C lets its put expire to keep its share. If the stock finishes below the strike, Portfolio A keeps its cash and Portfolio C exercises its put for the same cash. [SHOW 2] Since neither European option can be exercised early, identical payoffs at expiration require identical prices today—a rule called put–call parity. [SHOW 3] Equation 11.6 states that the call plus the discounted strike equals the put plus the stock.
SOURCE: [Hull §11.4, Table 11.2, pp. 241–242]

### Scene 21: Arbitrage when put–call parity is violated (Table 11.3)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Inputs: `S_0 = $31`, `K = $30`, `r = 10%`, `T = 3` months (`0.25` years), `c = $3`
2. Portfolio A value: `c + Ke^{-rT} = 3 + 30e^{-0.1 \times 3/12} = $32.26`
3. Case 1 (`p = $2.25`): `p + S_0 = $33.25` (Portfolio C overpriced) → Buy call (`-$3`), short put (`+$2.25`), short stock (`+$31`), invest `$30.25` → grows to `$31.02` → buy stock for `$30.00` → profit `$1.02`
4. Case 2 (`p = $1`): `p + S_0 = $32.00` (Portfolio A overpriced) → Borrow `$29` (`$31 + $1 - $3`), short call (`+$3`), buy put (`-$1`), buy stock (`-$31`) → repay `$29.73` → sell stock for `$30.00` → profit `$0.27`
SAY:
[SHOW 1] Table 11.3 shows what happens when put–call parity breaks. Suppose the stock is \$31, the strike is \$30, the interest rate is 10%, maturity is 3 months, and the European call costs \$3. [SHOW 2] Portfolio A is worth \$32.26. [SHOW 3] If the put trades at \$2.25, Portfolio C costs \$33.25 and is overpriced. You buy Portfolio A, short Portfolio C, invest \$30.25 to grow to \$31.02, buy the share for \$30.00 at expiration, and pocket \$1.02 risk-free. [SHOW 4] If the put trades at \$1, Portfolio C is \$32.00 and too cheap—so you buy Portfolio C, short Portfolio A, and lock in \$0.27.
SOURCE: [Hull §11.4, Table 11.3, pp. 242–243]

### Scene 22: Why put–call parity becomes an inequality for American options (Example 11.3)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. American put–call relationship (no dividends):
```latex
S_0 - K \le C - P \le S_0 - Ke^{-rT} \quad (11.7)
```
2. Example 11.3: `K = $20.00`, `T = 5` months (`5/12`), `C = $1.50`, `S_0 = $19.00`, `r = 10%`
3. Substituted:
```latex
19 - 20 \le C - P \le 19 - 20e^{-0.1 \times 5/12}
```
4. Difference bounds: `1 \ge P - C \ge 0.18` (`$1.00` and `$0.18`)
5. With `C = $1.50`: `$1.68 \le P \le $2.50`
SAY:
[SHOW 1] For American options, early exercise breaks exact parity, leaving the two-sided inequality in Equation 11.7: the American call minus the American put lies between the stock minus the strike and the stock minus the discounted strike. [SHOW 2] In Example 11.3, the strike is \$20.00, maturity is 5 months, the American call is \$1.50, the stock is \$19.00, and the rate is 10%. [SHOW 3] Plugging those numbers into Equation 11.7 [SHOW 4] shows that the put minus the call must lie between \$0.18 and \$1.00. [SHOW 5] Adding the \$1.50 call price tells us the American put must trade between \$1.68 and \$2.50.
SOURCE: [Hull §11.4, pp. 244–245]

### Scene 23: Recap of Sections 11.3 and 11.4 before early-exercise rules
TEMPLATE: recap
DEFINES: none
SHOW:
1. Upper & lower bounds: Equations (11.1)–(11.5)
2. Put–call parity (European): `c + Ke^{-rT} = p + S_0` (11.6)
3. American bounds: `S_0 - K \le C - P \le S_0 - Ke^{-rT}` (11.7)
4. Next: Sections 11.5 and 11.6 — Early exercise of American calls and puts
SAY:
[SHOW 1] We now have strict ceilings and floors for option prices using only no-arbitrage and a positive interest rate. [SHOW 2] We also proved put–call parity, which locks European calls and puts together, [SHOW 3] and its inequality version for American options. [SHOW 4] Next, in Sections 11.5 and 11.6, we use these bounds to answer a key question: when, if ever, should you exercise an American call or put early on a non-dividend-paying stock?
SOURCE: [Hull §11.3–11.4, pp. 238–245]

## 11.5 Calls on a non-dividend-paying stock

### Scene 24: Link Section 11.4's bounds to early exercise of American calls
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section 11.4: European put–call parity and American bounds (`S_0 - K \le C - P \le S_0 - Ke^{-rT}`)
2. Section 11.5: Should you ever exercise an American call early when there are no dividends?
SAY:
[SHOW 1] In Section 11.4, we locked European calls and puts together with put–call parity and saw that early exercise turns that equality into a two-sided inequality for American options. [SHOW 2] Now we ask a natural question about early exercise: if you own an American call option on a stock that pays no dividends, is there ever a good reason to exercise it before expiration?
SOURCE: [Hull §11.5, p. 245]

### Scene 25: Concrete deep-in-the-money call and the two reasons to wait
TEMPLATE: concept_card
DEFINES: early exercise, deep in the money
SHOW:
1. `early exercise`: exercising an American option before its expiration date `T`
2. Concrete case: `1` month to expiration, stock price = `$70`, strike price = `$40`, no dividends
3. `deep in the money`: call option where `S_0` is far above `K`
4. Reason 1 (time value of money): Delaying payment of `$40` earns interest while sacrificing no dividends
5. Reason 2 (downside insurance): Holding the call protects you if the stock drops below `$40`
SAY:
[SHOW 1] Consider early exercise—using an American option before its expiration date. [SHOW 2] Suppose you hold an American call with 1 month left, the stock is at \$70, and your strike price is \$40, with no dividends. [SHOW 3] Even though the call is deep in the money, you should not exercise it early if you plan to hold the stock. [SHOW 4] First, waiting lets you keep \$40 earning interest for 1 more month while giving up no dividends. [SHOW 5] Second, holding the option gives you downside insurance: if the stock somehow drops below \$40, you simply walk away.
SOURCE: [Hull §11.5, pp. 245–246]

### Scene 26: Prove that an American call equals a European call when no dividends are paid
TEMPLATE: formula_derivation
DEFINES: intrinsic value (of a call)
SHOW:
1. From Equation (11.4) and `C \ge c`:
```latex
C \ge S_0 - Ke^{-rT}
```
2. `intrinsic value (of a call)`: `\max(S_0 - K, 0)`
3. Since `r > 0` and `T > 0`, `e^{-rT} < 1`, so:
```latex
C > S_0 - K
```
4. Never exercised early → American call equals European call:
```latex
\max(S_0 - Ke^{-rT}, 0) \le c = C \le S_0
```
SAY:
[SHOW 1] We can prove this with our earlier bounds. Since an American call is worth at least as much as a European call, Equation 11.4 tells us the American call is at least the stock price minus the discounted strike price. [SHOW 2] Compare that with the call's intrinsic value—the stock price minus the strike price. [SHOW 3] Because interest rates and time are positive, the American call is always strictly worth more than its intrinsic value, so exercising early throws away value. [SHOW 4] Never exercised early means an American call has the exact same price and bounds as a European call.
SOURCE: [Hull §11.5, p. 246]

### Scene 27: Cashing out a deep-in-the-money American call before expiration
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: "If I want to cash out my profit on a deep-in-the-money American call today, I should exercise it and sell the stock."
2. Reality: "Exercising yields only `S_0 - K`. Because `C > S_0 - K`, selling the option in the market gives you more cash."
SAY:
[SHOW 1] Beginners often ask: what if I do not want to hold the stock—should I exercise my American call now and immediately sell the shares to lock in my profit? [SHOW 2] Still no! Exercising only pays you the stock price minus the strike price. Because the American call always trades strictly above that intrinsic value before expiration, you will pocket more money by selling the call option itself in the market rather than exercising it.
SOURCE: [Hull §11.5, p. 246]

## 11.6 Puts on a non-dividend-paying stock

### Scene 28: Link Section 11.5's call rule to Section 11.6's put rule
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section 11.5: American calls on non-dividend-paying stocks are never exercised early (`C = c`)
2. Section 11.6: Why American puts on the same stock can be exercised early (`P > p`)
SAY:
[SHOW 1] In Section 11.5, we proved a clean rule: you should never exercise an American call early when the stock pays no dividends. [SHOW 2] Now we turn to puts on that very same non-dividend-paying stock—and discover the exact opposite result. Under the right conditions, an American put should be exercised early, making it worth more than a European put.
SOURCE: [Hull §11.6, p. 246]

### Scene 29: Concrete extreme put and why early exercise can be optimal
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Extreme case: Strike price = `$10`, stock price = virtually `0`
2. Exercise now → immediate `$10` gain; wait → gain can never exceed `$10` (stock cannot be negative) and `$10` today beats `$10` later
3. Early exercise of an American put is more attractive when:
   - Stock price `S_0` decreases
   - Risk-free rate `r` increases
   - Volatility decreases
SAY:
[SHOW 1] Picture an extreme American put with a strike price of \$10 when the stock price has fallen to virtually 0. [SHOW 2] Exercising right now hands you \$10 immediately. Waiting cannot possibly pay more than \$10, because a stock price cannot go below 0, and receiving \$10 today beats receiving \$10 later when interest rates are positive. [SHOW 3] In general, exercising an American put early becomes more attractive when the stock price falls, when the risk-free interest rate rises, or when stock volatility drops.
SOURCE: [Hull §11.6, pp. 246–247]

### Scene 30: Compare European and American put bounds
TEMPLATE: formula_derivation
DEFINES: intrinsic value (of a put)
SHOW:
1. European put bounds (Equations 11.3 and 11.5):
```latex
\max(Ke^{-rT} - S_0, 0) \le p \le Ke^{-rT}
```
2. `intrinsic value (of a put)`: `\max(K - S_0, 0)`
3. American put bounds (intrinsic value and Equation 11.2):
```latex
\max(K - S_0, 0) \le P \le K
```
SAY:
[SHOW 1] Putting our earlier bounds together, a European put on a non-dividend-paying stock sits between the discounted strike minus the stock price (or 0) and the discounted strike price itself. [SHOW 2] Now look at the put's intrinsic value—the strike price minus the stock price, or 0 if negative. [SHOW 3] Because an American put can be exercised immediately, its value can never fall below its intrinsic value and never exceed the strike price, giving it a higher floor and ceiling than a European put.
SOURCE: [Hull §11.6, pp. 247–248]

### Scene 31: Visualize American vs. European put prices in Figures 11.6 and 11.7
TEMPLATE: line_chart
DEFINES: none
SHOW:
1. Figure 11.6 (American put `P`): At or below point `A`, early exercise is optimal and `P = K - S_0`
2. Figure 11.7 (European put `p`): Curve lies strictly below `P` (`P > p`)
3. Point `E` (`S_0 = 0`): European put equals `Ke^{-rT}`
4. Point `B` (higher stock price than `A`): European put crosses `K - S_0`, and trades below `K - S_0` to the left of `B`
SAY:
[SHOW 1] Figures 11.6 and 11.7 show how the two put curves behave. For an American put, as the stock price drops to or below a critical threshold called point A, early exercise becomes optimal and the option price merges smoothly into its intrinsic value line. [SHOW 2] The European put curve sits strictly below the American put curve. [SHOW 3] When the stock price hits 0 at point E, the European put is worth only the discounted strike price. [SHOW 4] Moving right, it crosses the intrinsic value line at point B—meaning everywhere to the left of B, the European put trades below intrinsic value.
SOURCE: [Hull §11.6, pp. 248–249]

### Scene 32: Can a European put trade below its intrinsic value?
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: "No option can ever trade below its intrinsic value `K - S_0`."
2. Reality: "Only an American put is bounded below by `K - S_0`. A European put cannot be exercised early, so when `S_0` is low (left of point `B`), it trades below `K - S_0`."
SAY:
[SHOW 1] This leads to one of the most common surprises in option pricing: people assume that no option can ever be worth less than its intrinsic value. [SHOW 2] That rule holds for American puts because you can exercise them right away. A European put, however, forces you to wait until expiration to collect the strike cash—so when the stock price is very low, to the left of point B, a European put genuinely trades below its intrinsic value.
SOURCE: [Hull §11.6, pp. 247–249]

### Scene 33: Recap of Sections 11.5 and 11.6 before adding dividends
TEMPLATE: recap
DEFINES: none
SHOW:
1. Non-dividend-paying calls: Never exercised early (`C = c`)
2. Non-dividend-paying puts: Exercised early when sufficiently deep in the money (`P > p`)
3. Next: Section 11.7 — How expected dividends change bounds, parity, and early exercise
SAY:
[SHOW 1] Let us recap what happens when a stock pays no dividends. An American call is never exercised early, so it has the exact same price as a European call. [SHOW 2] An American put, by contrast, should be exercised early when it is sufficiently deep in the money, making it worth more than a European put. [SHOW 3] Next, in Section 11.7, we drop the no-dividend assumption and see how known cash dividends change our bounds, parity, and early-exercise rules.
SOURCE: [Hull §11.5–11.6, pp. 245–249]

## 11.7 Effect of dividends

### Scene 34: Link Sections 11.5 and 11.6 to dividend-paying stocks
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Sections 11.3–11.6: Bounds, put–call parity, and early-exercise rules assuming no dividends
2. Section 11.7: How known cash dividends change bounds, parity, and American call exercise
SAY:
[SHOW 1] Up to now, every bound, parity equation, and early-exercise rule in Sections 11.3 through 11.6 assumed the stock pays no dividends. In reality, many stocks pay regular cash dividends. [SHOW 2] In Section 11.7, we drop that no-dividend assumption and see how expected dividends shift our European lower bounds, update put–call parity, and create one specific moment when exercising an American call early can actually make sense.
SOURCE: [Hull §11.7, p. 249]

### Scene 35: Define the present value of known dividends D
TEMPLATE: definition_card
DEFINES: D (present value of dividends)
SHOW:
1. Most exchange-traded stock options last less than `1` year → dividends during the option's life are assumed known
2. `D`: present value of the dividends anticipated during the option's life, discounted from their ex-dividend dates (currency per share)
3. Intuition: Stock price drops on each ex-dividend date, so owning 1 share = ex-dividend stock value + cash `D`
SAY:
[SHOW 1] Because most exchange-traded stock options have a life of less than 1 year, it is usually reasonable to treat the dividends paid during the option's life as known in advance. [SHOW 2] We define `D` as the present value of all dividends expected during the option's life, where each dividend is discounted from its ex-dividend date—not its payment date. [SHOW 3] Since the stock price drops on the ex-dividend date, holding 1 share during the option's life effectively gives you the share's value without those dividends plus cash equal to `D`.
SOURCE: [Hull §11.7, p. 249]

### Scene 36: Derive European call and put lower bounds with dividends
TEMPLATE: formula_derivation
DEFINES: none
SHOW:
1. Updated cash bond in Portfolios A and D: `D + Ke^{-rT}`
2. Lower bound for a European call (dividend-paying stock):
```latex
c \ge \max(S_0 - D - Ke^{-rT}, 0) \quad (11.8)
```
3. Lower bound for a European put (dividend-paying stock):
```latex
p \ge \max(D + Ke^{-rT} - S_0, 0) \quad (11.9)
```
SAY:
[SHOW 1] To update our Section 11.3 proofs, we simply add the present value of the dividends to the zero-coupon bond in Portfolios A and D, so the cash side becomes the dividend present value plus the discounted strike price. [SHOW 2] Comparing Portfolio A to 1 share of stock gives Equation 11.8: a European call must be worth at least the stock price minus the dividend present value minus the discounted strike price, or 0. [SHOW 3] Comparing Portfolio C to Portfolio D gives Equation 11.9: a European put must be worth at least the dividend present value plus the discounted strike price minus the stock price, or 0.
SOURCE: [Hull §11.7, pp. 249–250]

### Scene 37: Update European put–call parity and American bounds for dividends
TEMPLATE: formula_derivation
DEFINES: none
SHOW:
1. European put–call parity (dividend-paying stock):
```latex
c + D + Ke^{-rT} = p + S_0 \quad (11.10)
```
2. American put–call relationship (dividend-paying stock):
```latex
S_0 - D - K \le C - P \le S_0 - Ke^{-rT} \quad (11.11)
```
SAY:
[SHOW 1] Because Portfolio A and Portfolio C still end up worth the exact same amount at expiration, European put–call parity becomes Equation 11.10: the European call plus the dividend present value plus the discounted strike price equals the European put plus the stock price. [SHOW 2] For American options, early exercise again turns that equality into a two-sided inequality in Equation 11.11: the American call minus the American put lies between the stock price minus the dividend present value minus the strike price on the low end, and the stock price minus the discounted strike price on the high end.
SOURCE: [Hull §11.7, p. 250]

### Scene 38: Why an American call may be exercised just before an ex-dividend date
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Concrete case: `S_0 = $65`, `K = $50`, `2` months to expiration, `$4` dividend with ex-dividend date tomorrow
2. Wait → miss `$4` dividend and stock drops to around `$61`
3. Exercise immediately prior to ex-dividend date → pay `$50`, collect `$4` dividend, hold share worth ~`$61`
4. Rule: Never optimal to exercise an American call early *except* immediately prior to an ex-dividend date
SAY:
[SHOW 1] Imagine holding an American call with a \$50 strike price on a \$65 stock, 2 months from expiration, when a large \$4 dividend goes ex-dividend tomorrow. [SHOW 2] If you wait, the stock price drops to around \$61 tomorrow and you miss the \$4 cash. [SHOW 3] If you exercise immediately before the ex-dividend date, you pay \$50, collect the \$4 dividend, and hold a \$61 share. [SHOW 4] With dividends, an American call can be optimal to exercise early—but only immediately prior to an ex-dividend date, and never at any other time.
SOURCE: HYPOTHETICAL; rule from [Hull §11.7, p. 250]

### Scene 39: Dividend timing and the asymmetry in American option bounds
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Misconception: "`D` uses dividend payment dates, and `D` is subtracted from both sides of Equation 11.11."
2. Reality: "`D` is discounted from ex-dividend dates, and in Equation 11.11 `D` is subtracted only on the left-hand lower bound (`S_0 - D - K`)."
SAY:
[SHOW 1] Watch out for two easy slips when working with dividends. First, beginners often discount dividends from the day cash hits shareholders' bank accounts, and they also subtract `D` from both sides of the American put–call inequality. [SHOW 2] In fact, option pricing assumes each dividend occurs on its ex-dividend date, because that is when the stock price drops. And in Equation 11.11, `D` is subtracted only on the left-hand lower bound—the right-hand upper bound stays the stock price minus the discounted strike price.
SOURCE: [Hull §11.7, pp. 249–250]

### Scene 40: Chapter 11 recap and bridge to Chapter 12 trading strategies
TEMPLATE: recap
DEFINES: none
SHOW:
1. Chapter 11 summary:
   - Six price drivers (Table 11.1) and no-arbitrage bounds (Equations 11.1–11.5, 11.8–11.9)
   - Put–call parity (Equations 11.6, 11.10) and American inequalities (Equations 11.7, 11.11)
   - Early exercise: never for non-dividend calls; deep-in-the-money puts; just before ex-dividend dates for dividend calls
2. Next: Chapter 12 — Trading strategies involving options
SAY:
[SHOW 1] That completes Chapter 11. Without assuming any stock-price model, you learned the six factors that move option prices, the no-arbitrage upper and lower bounds, European put–call parity, American inequalities, and the exact early-exercise rules—never for non-dividend calls, when deep in the money for puts, and only right before an ex-dividend date for dividend-paying calls. [SHOW 2] In Chapter 12, we put these option properties and put–call parity directly to work to build and analyze real trading strategies.
SOURCE: [Hull Ch. 11 Summary, p. 251; §12.1–12.3, pp. 255–265]

### Scene 41: Summarize the seven core takeaways of Chapter 11 in teaching order
TEMPLATE: recap
DEFINES: none
SHOW:
1. Six price drivers (`S_0, K, T, \sigma, r`, dividends) and Table 11.1 signs
2. No-arbitrage setup (`r > 0`) and notation (`c, p, C, P, S_T`)
3. Upper bounds (`c, C \le S_0`; `P \le K`; `p \le Ke^{-rT}`) and non-dividend lower bounds:
```latex
c \ge \max(S_0 - Ke^{-rT}, 0) \quad (11.4) \qquad p \ge \max(Ke^{-rT} - S_0, 0) \quad (11.5)
```
4. Put–call parity (11.6) and American inequality (11.7):
```latex
c + Ke^{-rT} = p + S_0 \quad (11.6) \qquad S_0 - K \le C - P \le S_0 - Ke^{-rT} \quad (11.7)
```
5. Non-dividend American calls: never exercised early (`C = c`)
6. Non-dividend American puts: exercised early when deep in the money (`P > p`)
7. Known dividends (`D`):
```latex
c + D + Ke^{-rT} = p + S_0 \quad (11.10) \qquad S_0 - D - K \le C - P \le S_0 - Ke^{-rT} \quad (11.11)
```
SAY:
[SHOW 1] Here are the seven big takeaways from Chapter 11. First, six variables drive stock option prices, as summarized in Table 11.1. [SHOW 2] Second, assuming no arbitrage and a positive nominal risk-free rate lets us price-check options without any stock-price model. [SHOW 3] Third, we proved strict ceilings and floors for calls and puts. [SHOW 4] Fourth, put–call parity locks European calls and puts together, while American options obey a two-sided inequality. [SHOW 5] Fifth, non-dividend American calls are never exercised early. [SHOW 6] Sixth, non-dividend American puts can be exercised early when deep in the money. [SHOW 7] Seventh, adding known dividends updates parity and makes early call exercise optimal only right before an ex-dividend date.
SOURCE: [Hull Ch. 11, pp. 234–251]

### Scene 42: Retrieval check on put–call parity arbitrage
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Question: A 3-month European call (`K = $30`) costs `$3`, the stock is `$31`, `r = 10%`, so `c + Ke^{-rT} = $32.26`. If the 3-month European put costs `$2.25`, how do you lock in a riskless profit?
2. Answer: `p + S_0 = $33.25 > $32.26` → Portfolio C is overpriced. Buy Portfolio A (buy call), short Portfolio C (short put + short stock), invest `$30.25` at `10%` → grows to `$31.02` → buy stock for `$30.00` at expiration → profit `$1.02`.
SAY:
[SHOW 1] Time for a quick check. Suppose a 3-month European call with a \$30 strike costs \$3, the stock is \$31, and the interest rate is 10%, making Portfolio A worth \$32.26. If the matching European put costs \$2.25, how do you lock in a riskless profit? Take 3 seconds to think. [PAUSE 3s] [SHOW 2] Here is the answer: the put plus the stock costs \$33.25, so Portfolio C is overpriced. You buy Portfolio A, short Portfolio C, invest the \$30.25 proceeds to grow to \$31.02, buy the stock for \$30.00 at expiration, and keep \$1.02 risk-free.
SOURCE: [Hull §11.4, Table 11.3, pp. 242–243]

### Scene 43: Retrieval check on early exercise of American calls vs. puts
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Question: On a stock paying no dividends, why is an American call never exercised early (`C = c`), while an American put can be exercised early (`P > p`)?
2. Answer:
   - Call: Waiting delays paying `K` (earning interest) and preserves downside insurance against `S_T < K`.
   - Put: Exercising collects `K` immediately to earn interest, and upside from waiting is capped at `K` (stock cannot drop below `0`).
SAY:
[SHOW 1] Second check. On a stock paying no dividends, why is it never optimal to exercise an American call early, whereas an American put should be exercised early when it is sufficiently deep in the money? Take 3 seconds. [PAUSE 3s] [SHOW 2] For a call, waiting delays paying the strike price so you earn interest, and holding the option preserves free downside insurance if the stock falls below the strike. For a put, exercising lets you collect the strike cash right away to earn interest, while waiting offers limited extra upside because the stock price cannot fall below 0.
SOURCE: [Hull §11.5–11.6, pp. 245–248]

### Scene 44: Bridge from Chapter 11's option properties to Chapter 12's trading strategies
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Chapter 11 tools → Chapter 12: Trading Strategies Involving Options
2. Section 12.1 (Principal-protected notes): Uses Equation (11.4) to show why zero-dividend notes cannot be profitable for banks
3. Section 12.2 (Option + underlying): Uses put–call parity (11.10) to link protective puts to calls, and covered calls to puts
4. Section 12.3 (Spreads): Uses `C = c` and American put early exercise (`P > p`) in box spreads, and put–call parity in butterfly spreads
SAY:
[SHOW 1] Everything you built in Chapter 11 powers Chapter 12, where we combine options with bonds, stocks, and other options to design real trading strategies. [SHOW 2] In Section 12.1, Equation 11.4 proves why a bank cannot profitably issue a principal-protected note on a non-dividend-paying asset. [SHOW 3] In Section 12.2, put–call parity explains why a protective put matches a long call plus cash, and a covered call matches a short put plus cash. [SHOW 4] And in Section 12.3, our American early-exercise rules explain why traders lose money when they treat American box spreads like European ones.
SOURCE: [Hull §12.1–12.3, pp. 255–265]

