### Scene 1: Opening hook — locking in a price without an obligation
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Picture a stock trading at `$98` today that you might want to buy in `4` months.
2. Forward/futures contracts: obligation to buy or sell. Option contract: right, not an obligation, paid for up front.
3. Chapter `10` big question: How are options markets organized, and how do their contracts, trading, margin, clearing, taxes, and over-the-counter rules work?
SAY: [SHOW 1] Imagine a stock is trading at `$98` today, and you think it might rise over the next `4` months, but you are not sure. [SHOW 2] With a forward or futures contract, you are locked into buying no matter what happens. An option is different: for an up-front fee, it gives you the right—but not the obligation—to buy or sell at a fixed price later. [SHOW 3] In Chapter `10`, we explore how options markets are organized and how these contracts work in practice.
SOURCE: [Hull §10 intro, p. 213; §10.1, p. 213]

## 10.1 Types of options

### Scene 2: Where we are and why option types matter
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Chapters `1`–`9`: forwards, futures, swaps, and post-crisis discounting.
2. Chapter `10`, Section `10.1`: Types of options—rights to buy or sell, and when you can use them.
SAY: [SHOW 1] In Chapters `1` through `9`, we covered contracts where both sides are obligated to perform, like forwards, futures, and swaps. [SHOW 2] Now we begin Part `2` of the book with Section `10.1`, where we define the two basic types of options and the timing rules that govern when a holder can use them.
SOURCE: [Hull §10 intro, p. 213; §10.1, p. 213]

### Scene 3: Concrete call situation, intuition, and core option terms
TEMPLATE: definition_card
DEFINES: call option, strike price (exercise price), expiration date (maturity date)
SHOW:
1. Concrete situation: Pay `$5` per share (`$500` total for `100` shares) for the right to buy a `$98` stock at `$100` in `4` months.
2. Intuition: If the stock rises above `$100`, you use your right to buy low; if it stays below `$100`, you walk away.
3. **Call option**: the right to buy an asset by a certain date for a certain price.
4. **Strike price (exercise price)**: the price specified in the contract (`$100`). **Expiration date (maturity date)**: the deadline specified in the contract (`4` months).
SAY: [SHOW 1] Suppose a stock is at `$98`, and you pay `$5` per share—`$500` total for `100` shares—for the right to buy it at `$100` in `4` months. [SHOW 2] If the stock climbs above `$100`, buying at `$100` is a bargain; if it stays below `$100`, you simply walk away. [SHOW 3] This contract is a call option: the right to buy an asset by a certain date for a certain price. [SHOW 4] The `$100` price is the strike price, or exercise price, and the `4`-month deadline is the expiration date, or maturity date.
SOURCE: [Hull §10.1, p. 213]

### Scene 4: When can you exercise? American versus European options
TEMPLATE: definition_card
DEFINES: American option, European option
SHOW:
1. **American option**: can be exercised at any time up to the expiration date.
2. **European option**: can be exercised only on the expiration date itself.
3. Geography note: Most US exchange-traded stock options are American; European options are easier to analyze first.
SAY: [SHOW 1] Options are also classified by when you can use your right. An American option can be exercised at any time up to the expiration date. [SHOW 2] A European option can be exercised only on the expiration date itself. [SHOW 3] Despite the names, this has nothing to do with geography—most exchange-traded stock options in the United States are American, while European options are studied first because they are easier to analyze.
SOURCE: [Hull §10.1, p. 213]

### Scene 5: Worked example — profit and loss on a European call option
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Setup: `4`-month European call on `100` shares, strike `$100`, stock price `$98`, option cost `$5` per share (`$500` initial investment).
2. Case `1` — Stock finishes at `$115`:
```latex
\text{Gain on Exercise} = 100 \times (\$115 - \$100) = \$1,500
```
3. Net profit at `$115`:
```latex
\text{Net Profit} = \$1,500 - \$500 = \$1,000
```
4. Case `2` — Stock finishes below `$100`: Do not exercise; net loss = `-$500` (`-$5` per share).
SAY: [SHOW 1] Let us trace our `4`-month European call on `100` shares with a `$100` strike and `$500` initial cost. [SHOW 2] If the stock finishes at `$115`, you exercise to buy `100` shares at `$100` and sell them at `$115`, making `$15` per share, or `$1,500` total, ignoring transaction costs. [SHOW 3] Subtracting your `$500` up-front cost leaves a net profit of `$1,000`. [SHOW 4] If the stock finishes below `$100`, you do not exercise and lose your `$500` investment.
SOURCE: [Hull §10.1, pp. 213–214]

### Scene 6: Should you exercise if you still lose money overall?
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. **Misconception**: At `$102` (below the `$105` breakeven), do not exercise because you still lose money overall.
2. **Reality**: Exercising at `$102` yields `$2` per share (`$102 - $100`), cutting your overall loss from `-$5` to `-$3` per share.
SAY: [SHOW 1] Beginners often think you should let a `$100` call expire if the stock finishes at `$102`, because `$2` of gain does not cover the `$5` option cost. [SHOW 2] That is a mistake. Once you have paid the `$5`, it is already spent. Buying at `$100` and selling at `$102` recovers `$2` per share, so your overall loss is `$3` per share instead of `$5`. Always exercise a call at expiration if the stock price is above the strike price.
SOURCE: [Hull §10.1, p. 214]

### Scene 7: Put options — profiting when the price falls
TEMPLATE: worked_example
DEFINES: put option
SHOW:
1. **Put option**: the right to sell an asset by a certain date for a certain price.
2. Setup: `3`-month European put on `100` shares, strike `$70`, stock price `$65`, option cost `$7` per share (`$700` initial investment).
3. Case `1` — Stock finishes at `$55`:
```latex
\text{Gain on Exercise} = 100 \times (\$70 - \$55) = \$1,500
```
4. Net profit at `$55`:
```latex
\text{Net Profit} = \$1,500 - \$700 = \$800
```
5. Case `2` — Stock finishes above `$70`: Do not exercise; net loss = `-$700` (`-$7` per share).
SAY: [SHOW 1] While a call buyer hopes prices rise, a put option gives the holder the right to sell an asset by a certain date for a certain price, so put buyers hope prices fall. [SHOW 2] Suppose you buy a `3`-month European put on `100` shares with a `$70` strike when the stock is `$65`, paying `$7` per share, or `$700` total. [SHOW 3] If the stock drops to `$55`, you buy shares at `$55` and sell them at `$70`, gaining `$1,500`. [SHOW 4] Subtracting your `$700` cost gives an `$800` net profit. [SHOW 5] Above `$70`, the put expires worthless and you lose `$700`.
SOURCE: [Hull §10.1, p. 214]

## 10.2 Option positions

### Scene 8: From the buyer's side to both sides of the contract
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section `10.1`: the buyer's view of call options and put options.
2. Section `10.2`: Option positions—what happens to the seller on the other side, and how we write exact payoff formulas.
SAY: [SHOW 1] In Section `10.1`, we looked only at the investor who buys a call option or a put option. [SHOW 2] In Section `10.2`, we bring in the other side of every trade—the seller—and introduce the `4` option positions and their exact payoff formulas at maturity.
SOURCE: [Hull §10.2, p. 215]

### Scene 9: The two sides and four option positions
TEMPLATE: definition_card
DEFINES: long position, short position, writing an option
SHOW:
1. **Long position**: the investor who has bought the option.
2. **Short position**: the investor who has sold—or **written**—the option (receives cash up front, faces potential liabilities later).
3. The `4` option positions: `1`. Long call, `2`. Long put, `3`. Short call, `4`. Short put.
SAY: [SHOW 1] Every option contract has `2` sides. The investor who buys the option holds the long position. [SHOW 2] The investor who sells the option holds the short position, which is also called writing an option. The writer receives cash up front, but takes on potential liabilities later because the buyer decides whether to exercise. [SHOW 3] Combining `2` option types with `2` sides gives `4` option positions: a long call, a long put, a short call, and a short put.
SOURCE: [Hull §10.2, p. 215]

### Scene 10: Writing a call and writing a put — the mirror-image profits
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Writing a European call (`1` share, strike `$100`, `$5` received up front): at `$100` or below, profit = `+$5`; at `$120`, loss = `$100 - $120 + $5 = -$15`.
2. Writing a European put (`1` share, strike `$70`, `$7` received up front): at `$70` or above, profit = `+$7`; at `$55`, loss = `$55 - $70 + $7 = -$8`.
SAY: [SHOW 1] Because an option trade is zero-sum, the writer's profit is the exact reverse of the buyer's. If you write a `$100` European call on `1` share for `$5` and the stock finishes at `$100` or below, you keep the `$5`. If it finishes at `$120`, you lose `$20` on exercise and `$15` overall. [SHOW 2] Similarly, if you write a `$70` put for `$7`, you keep `$7` above `$70`, but at `$55` you lose `$15` on exercise and `$8` overall.
SOURCE: [Hull §10.2, pp. 215–216]

### Scene 11: Payoff versus profit, and the four payoff formulas
TEMPLATE: formula_derivation
DEFINES: payoff, K, S_T
SHOW:
1. **Payoff**: the option's cash value at maturity, excluding its initial cost. Symbols: `K` = strike price (`$` per share); `S_T` = final asset price at maturity (`$` per share).
2. Long European call (`S_T = $115`, `K = $100`):
```latex
\text{Payoff} = \max(S_T - K, 0) = \max(\$115 - \$100, 0) = \$15
```
3. Short European call (`S_T = $115`, `K = $100`):
```latex
\text{Payoff} = -\max(S_T - K, 0) = \min(K - S_T, 0) = \min(\$100 - \$115, 0) = -\$15
```
4. Long European put (`S_T = $55`, `K = $70`):
```latex
\text{Payoff} = \max(K - S_T, 0) = \max(\$70 - \$55, 0) = \$15
```
5. Short European put (`S_T = $55`, `K = $70`):
```latex
\text{Payoff} = -\max(K - S_T, 0) = \min(S_T - K, 0) = \min(\$55 - \$70, 0) = -\$15
```
SAY: [SHOW 1] To write general formulas, we define payoff as the cash value at maturity without the initial option cost, using `K` for the strike price and `S_T` for the final asset price. [SHOW 2] A long call pays the larger of final price minus strike or `0`: at `$115` with a `$100` strike, that is `$15`. [SHOW 3] A short call pays the exact opposite, `-$15`. [SHOW 4] A long put pays the larger of strike minus final price or `0`: at `$55` with a `$70` strike, that is `$15`. [SHOW 5] A short put pays the exact opposite, `-$15`.
SOURCE: [Hull §10.2, pp. 215–216]

### Scene 12: Writing a call versus buying a put
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. **Misconception**: Writing a call and buying a put are basically the same because both do well when the stock price falls.
2. **Reality**: Short call = cash received up front, capped maximum gain (`$5`), and potentially unlimited loss as the stock rises. Long put = cash paid up front (`$7`), capped maximum loss (`-$7`), and gains as the stock falls.
SAY: [SHOW 1] Because both a short call and a long put benefit when a stock price drops, learners sometimes treat them as interchangeable. [SHOW 2] They have very different risk profiles. When you write a call, your gain is capped at the `$5` you collected up front, while your loss can grow without limit if the stock rallies. When you buy a put, your loss is capped at the `$7` you paid, and you profit as the stock falls.
SOURCE: [Hull §10.1, p. 214; §10.2, pp. 215–216]

### Scene 13: Recap of option types and option positions
TEMPLATE: recap
DEFINES: none
SHOW:
1. Call = right to buy; Put = right to sell; American = any time up to expiration; European = only at expiration.
2. Long = buyer; Short = writer; `4` positions with zero-sum payoffs around strike `K` and final price `S_T`.
3. Next (`10.3`): What assets can options be written on besides individual stocks?
SAY: [SHOW 1] To recap: a call gives the right to buy, a put gives the right to sell, American options allow exercise any time up to expiration, and European options allow exercise only at expiration. [SHOW 2] Every contract pairs a long buyer with a short writer, creating `4` positions whose terminal payoffs depend on `K` and `S_T`. [SHOW 3] Next, in Section `10.3`, we look at the `4` major types of underlying assets traded in options markets.
SOURCE: [Hull §10.1–10.2, pp. 213–216; §10.3, p. 217]

## 10.3 Underlying assets

### Scene 14: Where we are and why underlying assets matter
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section `10.2`: the `4` option positions (`long` and `short` calls and puts) and their payoffs at maturity.
2. Section `10.3`: Underlying assets—stocks, foreign currencies, stock indices, and futures contracts.
SAY: [SHOW 1] In Section `10.2`, we saw how buyers and writers face mirror-image payoffs on an option. [SHOW 2] So far, all our examples used individual company shares, but options trade on several other major assets too. In Section `10.3`, we look at the `4` main underlying asset classes—stocks, foreign currencies, stock indices, and futures—and how each contract is sized and settled.
SOURCE: [Hull §10.2–10.3, pp. 215–218]

### Scene 15: The four major underlying asset classes
TEMPLATE: comparison_table
DEFINES: CBOE, NASDAQ OMX, cash settlement, futures option
SHOW:
1. | Asset class | Main US venues | Standard contract size | Exercise style & settlement |
2. | Stock options | `CBOE`, NYSE Euronext, ISE, BOX | `100` shares | American; physical share delivery |
3. | Foreign currency options | Mostly OTC; `NASDAQ OMX` | `10,000` units (`1,000,000` yen) | European on `NASDAQ OMX`; currency delivery |
4. | Index options | `CBOE` (plus OTC) | `100` times the index | Mostly European; **cash settlement** |
5. | **Futures options** | Futures exchanges | `1` futures contract | American; enters futures position |
SAY: [SHOW 1] Options markets cover `4` major asset classes. [SHOW 2] Most stock options trade on exchanges like the `CBOE`, where `1` contract covers `100` shares. [SHOW 3] Most currency options trade over the counter, though `NASDAQ OMX` lists European contracts for `10,000` currency units, or `1,000,000` Japanese yen. [SHOW 4] Index options are usually `100` times the index and always use cash settlement—paying cash rather than delivering stocks. [SHOW 5] Finally, a futures option is an American option on a futures contract that expires shortly before the futures contract ends.
SOURCE: [Hull §10.3, pp. 217–218]

### Scene 16: Cash settlement on a stock index call option
TEMPLATE: worked_example
DEFINES: S
SHOW:
1. Concrete situation: `1` call contract on a stock index, strike price `K = 980`, exercised when index level `S = 992` (multiplier = `100`).
2. Formula for cash payoff:
```latex
\text{Cash Payoff} = (S - K) \times 100
```
3. Substituted values:
```latex
\text{Cash Payoff} = (992 - 980) \times 100
```
4. Result:
```latex
\text{Cash Payoff} = \$1,200
```
SAY: [SHOW 1] Suppose you hold `1` call contract on a stock index with a strike price of `980`, and you exercise it when the index level, `S`, reaches `992`. [SHOW 2] Because index options settle in cash, the payoff equals the index level minus the strike price, multiplied by `100`. [SHOW 3] Subtracting `980` from `992` gives `12` index points, multiplied by `100` dollars per point. [SHOW 4] The option writer simply pays you `$1,200` in cash, without anyone having to buy or deliver a basket of stocks.
SOURCE: [Hull §10.3, p. 218]

### Scene 17: Do index options deliver stocks, and are they all American?
TEMPLATE: misconception_split
DEFINES: SPX, OEX, NDX, DJX
SHOW:
1. **Misconception**: Exercising an index option delivers the underlying portfolio of stocks, and all US exchange-traded index options are American.
2. **Reality**: Index options are always settled in cash; `SPX` (S&P `500`), `NDX` (Nasdaq-`100`), and `DJX` (Dow Jones) on the `CBOE` are European, while `OEX` (S&P `100`) is an American exception.
SAY: [SHOW 1] Learners often assume that exercising an S&P `500` option requires delivering `500` different stocks, and that every US exchange-traded option is American. [SHOW 2] Neither is true. Index options are always cash-settled. Moreover, most popular `CBOE` index options—such as `SPX`, `NDX`, and `DJX`—are European-style, whereas `OEX` on the S&P `100` is a notable American-style exception.
SOURCE: [Hull §10.3, p. 218]

## 10.4 Specification of stock options

### Scene 18: Where we are and why contract specifications matter
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section `10.3`: options trade on stocks, currencies, indices, and futures.
2. Section `10.4`: Specification of stock options—standardized dates, strikes, moneyness, nonstandard products, splits, dividends, and limits.
SAY: [SHOW 1] In Section `10.3`, we surveyed the `4` main underlying assets. [SHOW 2] For the rest of Chapter `10`, we focus on stock options. In Section `10.4`, we examine how US exchanges standardize expiration dates and strike prices, how traders describe option value, and how contracts adapt to splits, dividends, and position limits.
SOURCE: [Hull §10.4, p. 218]

### Scene 19: Expiration dates, cycles, and LEAPS
TEMPLATE: definition_card
DEFINES: LEAPS
SHOW:
1. Concrete situation: An IBM January call option. Last trading day = third Friday of January; precise expiration = Saturday after the third Friday (`4:30 p.m.` Central Time Friday to instruct broker; `10:59 p.m.` Saturday for broker paperwork).
2. `3` quarterly cycles: January (`Jan, Apr, Jul, Oct`), February (`Feb, May, Aug, Nov`), March (`Mar, Jun, Sep, Dec`).
3. Example (IBM, January cycle): Early Jan trades `Jan, Feb, Apr, Jul`; late Jan trades `Feb, Mar, Apr, Jul`; early May trades `May, Jun, Jul, Oct`.
4. **`LEAPS`** (long-term equity anticipation securities): longer-term stock options expiring up to `39` months into the future (always in January).
SAY: [SHOW 1] Take an IBM January call option. Its last trading day is the third Friday of January, with investors notifying brokers by `4:30 p.m.` Central Time Friday, and final expiration at `10:59 p.m.` Saturday. [SHOW 2] Every US stock follows `1` of `3` quarterly cycles: January, February, or March. [SHOW 3] At any moment, `4` expiration months trade—for example, IBM trades January, February, April, and July at the start of January. [SHOW 4] For longer horizons, `LEAPS`—long-term equity anticipation securities—offer expirations up to `39` months out, always in January.
SOURCE: [Hull §10.4, pp. 218–219]

### Scene 20: How exchanges choose and add strike prices
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Standard strike spacing: `$2.50` for stocks `$5` to `$25`; `$5` for stocks `$25` to `$200`; `$10` for stocks above `$200`.
2. Concrete situation: Stock trades at `$84` when October options open (`$5` spacing applies).
3. Initial strikes listed: `$80`, `$85`, and `$90`.
4. If stock rises above `$90` → `$95` strike added; if stock falls below `$80` → `$75` strike added.
SAY: [SHOW 1] Exchanges space strike prices at `$2.50` for stocks between `$5` and `$25`, `$5` between `$25` and `$200`, and `$10` above `$200`. [SHOW 2] Suppose a stock is trading at `$84` when October options begin trading, putting it in the `$5` spacing tier. [SHOW 3] The exchange starts with the strikes closest to `$84`, listing `$80`, `$85`, and `$90`. [SHOW 4] If the stock later climbs above `$90`, a `$95` strike is added; if it drops below `$80`, a `$75` strike is introduced.
SOURCE: [Hull §10.4, p. 219]

### Scene 21: Option classes, series, moneyness, and value components
TEMPLATE: definition_card
DEFINES: option class, option series, in the money, at the money, out of the money, intrinsic value, time value
SHOW:
1. **Option class**: all calls (or all puts) on a stock. **Option series**: all options of a class with the same expiration and strike (e.g., `IBM 200 October 2014` calls; `4` expirations × `5` strikes = `40` contracts).
2. **In the money**: immediate exercise gives positive cash flow (`S > K` for a call; `S < K` for a put).
3. **At the money**: `S = K`. **Out of the money**: immediate exercise loses money (`S < K` for a call; `S > K` for a put).
4. **Intrinsic value**: immediate-exercise value. **Time value**: option price above intrinsic value.
SAY: [SHOW 1] With `4` expiration dates and `5` strikes, a stock has `40` call and put contracts; all calls form an option class, while `1` specific contract like `IBM 200 October 2014` calls is an option series. [SHOW 2] An option is in the money if exercising today makes money—stock above strike for a call, or below strike for a put. [SHOW 3] It is at the money when both are equal, and out of the money otherwise. [SHOW 4] Its immediate-exercise value is its intrinsic value, and any extra market price is its time value.
SOURCE: [Hull §10.4, pp. 219–220]

### Scene 22: Calculating intrinsic value for a call and a put
TEMPLATE: formula_derivation
DEFINES: none
SHOW:
1. Call intrinsic value (`S = $84`, `K = $80`):
```latex
\text{Intrinsic Value (Call)} = \max(S - K, 0)
```
```latex
\text{Intrinsic Value (Call)} = \max(\$84 - \$80, 0) = \$4
```
2. Put intrinsic value (`S = $84`, `K = $80`):
```latex
\text{Intrinsic Value (Put)} = \max(K - S, 0)
```
```latex
\text{Intrinsic Value (Put)} = \max(\$80 - \$84, 0) = \$0
```
3. Total option value:
```latex
\text{Option Value} = \text{Intrinsic Value} + \text{Time Value}
```
SAY: [SHOW 1] For a call option, intrinsic value is the larger of the stock price minus the strike price or `0`. With our `$84` stock and an `$80` strike, subtracting `$80` from `$84` gives an intrinsic value of `$4`. [SHOW 2] For a put option, we take the larger of the strike price minus the stock price or `0`. At `$84`, an `$80` put is out of the money, so its intrinsic value is `$0`. [SHOW 3] Any price an investor pays above intrinsic value is the option's time value.
SOURCE: [Hull §10.4, p. 220]

### Scene 23: Nonstandard exchange-traded option products
TEMPLATE: definition_card
DEFINES: FLEX option, ETF, Weeklys, binary option, CEBO, DOOM option
SHOW:
1. **`FLEX` option**: custom strike, expiration, or European exercise on equities/indices (minimum size, e.g., `100` contracts).
2. **`ETF` options**: options on exchange-traded funds. **`Weeklys`**: created Thursday, expire Friday next week.
3. **Binary option**: fixed `$100` payoff if strike is reached (e.g., `$50` strike).
4. **`CEBO`** (credit event binary option): fixed payoff if a reference company suffers a credit event by December maturity. **`DOOM` option**: deep-out-of-the-money put protecting against a price plunge.
SAY: [SHOW 1] To compete with off-exchange dealers, the `CBOE` lists `FLEX` options with custom strikes, dates, or European exercise, subject to minimums like `100` contracts. [SHOW 2] It also trades options on `ETFs`—exchange-traded funds—and `Weeklys`, which launch on Thursday and expire the following Friday. [SHOW 3] Binary options pay a fixed `$100` if the stock finishes beyond a strike such as `$50`. [SHOW 4] Finally, `CEBOs` pay off if a company defaults by December, while `DOOM` options are cheap, deep-out-of-the-money puts protecting against a crash.
SOURCE: [Hull §10.4, pp. 220–221]

### Scene 24: Do regular cash dividends adjust option contracts?
TEMPLATE: misconception_split
DEFINES: stock split, stock dividend
SHOW:
1. **Misconception**: Whenever a company pays a cash dividend, the exchange lowers the option's strike price by that dividend amount.
2. **Reality**: Exchange-traded options are **not** adjusted for regular cash dividends (only rare large dividends `> 10%`, like Gucci Group's `13.50` euros / `~$15.88` / `~16%` dividend in `2003`). They **are** adjusted for **stock splits** and **stock dividends**.
SAY: [SHOW 1] Beginners often think every cash dividend reduces an option's strike price. [SHOW 2] In fact, exchanges do not adjust options for regular cash dividends—exceptions happen only for unusually large dividends over `10%`, such as Gucci Group's `13.50`-euro, or roughly `16%`, dividend in `2003`. By contrast, exchanges always adjust contracts for a stock split, which splits existing shares into more shares, and for a stock dividend, which pays shareholders in extra shares.
SOURCE: [Hull §10.4, pp. 221–222]

### Scene 25: Adjusting options for stock splits and stock dividends
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. General `n`-for-`m` adjustment rules:
```latex
\text{New Strike} = \frac{m}{n} \times \text{Old Strike}, \qquad \text{New Shares} = \frac{n}{m} \times \text{Old Shares}
```
2. Example `10.1` (`2`-for-`1` split on `100`-share call, `$30` strike):
```latex
\text{New Shares} = \frac{2}{1} \times 100 = 200, \qquad \text{New Strike} = \frac{1}{2} \times \$30 = \$15
```
3. Example `10.2` (`25%` stock dividend = `5`-for-`4` split on `100`-share put, `$15` strike):
```latex
\text{New Shares} = \frac{5}{4} \times 100 = 125, \qquad \text{New Strike} = \frac{4}{5} \times \$15 = \$12
```
SAY: [SHOW 1] For an `n`-for-`m` stock split, the share count per contract scales up by `n` divided by `m`, while the strike price scales down by `m` divided by `n`. [SHOW 2] In Example `10.1`, a `2`-for-`1` split turns a `100`-share call at a `$30` strike into `200` shares at `$15`. [SHOW 3] In Example `10.2`, a `25%` stock dividend—equivalent to a `5`-for-`4` split—turns a `100`-share put at `$15` into `125` shares at `$12`.
SOURCE: [Hull §10.4, pp. 221–222]

### Scene 26: Position limits and exercise limits
TEMPLATE: definition_card
DEFINES: position limit, exercise limit
SHOW:
1. **Position limit**: maximum contracts held on `1` side of the market (`long calls + short puts`, or `short calls + long puts`).
2. **Exercise limit**: maximum contracts exercised by an investor or group in any `5` consecutive business days (usually equals the position limit).
3. `CBOE` tiers: `250,000` contracts for the largest stocks; `200,000`, `75,000`, `50,000`, or `25,000` for smaller stocks.
SAY: [SHOW 1] To prevent any trader or group from unduly influencing a market, the `CBOE` sets a position limit—the maximum number of contracts held on `1` side, where long calls and short puts count together. [SHOW 2] It also sets an exercise limit, usually the same number, capping how many contracts can be exercised within any `5` consecutive business days. [SHOW 3] Limits range from `250,000` contracts on the largest stocks down to `25,000` on smaller stocks.
SOURCE: [Hull §10.4, pp. 222–223]

### Scene 27: Recap of underlying assets and stock option specifications
TEMPLATE: recap
DEFINES: none
SHOW:
1. `4` asset classes: stocks (`100` shares), currencies (`10,000` units / `1,000,000` yen on `NASDAQ OMX`), indices (`100` × index, cash-settled), and futures.
2. Standardized stock options: `3` expiration cycles, `$2.50` / `$5` / `$10` strike spacing, split adjustments, and position/exercise limits.
3. Next (`10.5`–`10.6`): How are these options actually traded, and what do market makers and commissions cost?
SAY: [SHOW 1] To recap: options trade on stocks, currencies, cash-settled indices, and futures. [SHOW 2] US stock options standardize `100`-share contracts with `3` expiration cycles, `$2.50`, `$5`, or `$10` strike spacing, automatic adjustments for splits and stock dividends, and position limits. [SHOW 3] Next, in Sections `10.5` and `10.6`, we see how electronic exchanges, market makers, and broker commissions work when you place a trade.
SOURCE: [Hull §10.3–10.5, pp. 217–223]

## 10.5 Trading

### Scene 28: Where we are and why trading mechanics matter
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section `10.4`: standardized US stock option contracts (`100` shares, expiration cycles, strike spacing, adjustments, and limits).
2. Section `10.5`: Trading—how orders are matched electronically, how liquidity is provided, and how positions are closed out before expiration.
SAY: [SHOW 1] In Section `10.4`, we saw how US exchanges standardize stock option contracts down to the share count, expiration day, and strike spacing. [SHOW 2] Now, in Section `10.5`, we step onto the trading venue itself to see how those contracts actually change hands, how liquidity is supplied so trades happen without delay, and how you can exit a position early.
SOURCE: [Hull §10.4–10.5, pp. 218–223]

### Scene 29: Electronic trading and how market makers quote prices
TEMPLATE: definition_card
DEFINES: electronic trading, market maker, bid price, offer price (asked price), bid–offer spread
SHOW:
1. Concrete situation: You want to buy or sell an option right now on the `CBOE` (`> 95%` of orders handled electronically; `ISE` launched the first all-electronic US equity options market in `May 2000`). **Electronic trading**: computers match buyers and sellers entered at a keyboard.
2. **Market maker**: an individual who quotes both buy and sell prices on request, adding liquidity without knowing your trade direction.
3. **Bid price**: price the market maker will buy at. **Offer price (asked price)**: price the market maker will sell at. **Bid–offer spread**: offer minus bid.
4. Illustrative exchange spread limits: `$0.25` (`< $0.50`), `$0.50` (`$0.50` to `$10`), `$0.75` (`$10` to `$20`), `$1` (`> $20`).
SAY: [SHOW 1] Years ago, traders shouted on exchange floors, but today over `95%` of `CBOE` orders use electronic trading, where computers match orders—following `ISE`'s all-electronic launch in `May 2000`. [SHOW 2] To ensure orders execute without delay, exchanges use a market maker who quotes `2` prices on request, adding liquidity. [SHOW 3] The lower bid price is where they buy, the higher offer or asked price is where they sell, and the difference is the bid–offer spread. [SHOW 4] Exchanges cap this spread, for instance from `$0.25` to `$1` depending on option price.
SOURCE: [Hull §10.5, p. 223]

### Scene 30: Offsetting orders and how trades change open interest
TEMPLATE: definition_card
DEFINES: offsetting order, open interest
SHOW:
1. Concrete situation: You hold `1` long call contract and want to exit before expiration.
2. **Offsetting order**: an opposite trade (`1` sell order for a purchased option, or `1` buy order for a written option) that closes out a position.
3. **Open interest**: the total number of option contracts currently outstanding.
4. Effect of a `1`-contract trade on open interest: neither side closing → `+1`; `1` side closing → unchanged; both sides closing → `-1`.
SAY: [SHOW 1] You never have to hold an exchange-traded option until expiration. [SHOW 2] If you bought `1` call contract, you can close it out by placing an offsetting order to sell `1` identical contract; a writer closes out by buying `1` back. [SHOW 3] Each trade can change open interest, which is the total number of contracts outstanding. [SHOW 4] If neither trader is closing an existing position, open interest rises by `1`; if `1` side is closing, it stays the same; if both are closing, it falls by `1`.
SOURCE: [Hull §10.5, p. 223]

### Scene 31: Market maker quotes and open interest misconceptions
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. **Misconception**: A market maker quotes different prices depending on whether you are a buyer or seller, and every trade increases open interest by `1`.
2. **Reality**: The market maker quotes both bid and offer before knowing whether you want to buy or sell; open interest increases by `1` only when neither party is closing an existing position.
SAY: [SHOW 1] Two common mistakes come up here: thinking a market maker tailors a quote after learning your trade direction, and assuming every trade adds `1` to open interest. [SHOW 2] In reality, the market maker quotes both the bid and the offer before knowing whether you want to buy or sell. Meanwhile, open interest rises by `1` only when both traders are opening new positions; if `1` or both are closing out, open interest is unchanged or drops by `1`.
SOURCE: [Hull §10.5, p. 223]

## 10.6 Commissions

### Scene 32: Where we are and why commissions and hidden costs matter
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section `10.5`: electronic trading, market makers, bid–offer spreads, and offsetting orders.
2. Section `10.6`: Commissions—how orders are placed, how broker fees are calculated, why fees favor selling over exercising, and the hidden cost of trading.
SAY: [SHOW 1] In Section `10.5`, we saw how market makers quote prices and how offsetting orders let you exit early. [SHOW 2] In Section `10.6`, we look at what it costs to place those trades—from broker commission schedules that can steer you toward selling rather than exercising, to a hidden cost built right into the market maker's quotes.
SOURCE: [Hull §10.5–10.6, pp. 223–224]

### Scene 33: Order types and a discount broker's commission schedule
TEMPLATE: comparison_table
DEFINES: market order, limit order, discount broker, full-service broker
SHOW:
1. **Market order**: execute immediately at best available price. **Limit order**: execute only at your specified price or better. **Discount brokers** charge less than **full-service brokers**.
2. Table `10.1` — Sample commission schedule for a discount broker:
3. | Dollar amount of trade | Commission* |
4. | `< $2,500` | `$20 + 2%` of dollar amount |
5. | `$2,500 to $10,000` | `$45 + 1%` of dollar amount |
6. | `> $10,000` | `$120 + 0.25%` of dollar amount |
7. *Max: `$30` per contract (first `5`) `+ $20` per extra contract. Min: `$30` (first `1`) `+ $2` per extra contract.
SAY: [SHOW 1] When you trade options, you can use a market order to trade immediately or a limit order to set your worst acceptable price, usually paying less through a discount broker than a full-service broker. [SHOW 2] Table `10.1` shows a sample discount broker schedule. [SHOW 3] Each tier combines a flat dollar fee with a percentage of the trade's dollar value: [SHOW 4] `$20` plus `2%` under `$2,500`, [SHOW 5] `$45` plus `1%` up to `$10,000`, [SHOW 6] and `$120` plus `0.25%` above `$10,000`, [SHOW 7] subject to per-contract minimums and maximums.
SOURCE: [Hull §10.6, p. 223]

### Scene 34: Calculating commission on 8 option contracts
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Concrete situation: Buy `8` option contracts (`100` shares each) when the option price is `$3`.
2. Dollar amount of trade:
```latex
\text{Trade Amount} = 8 \times 100 \times \$3 = \$2,400
```
3. Commission formula for `< $2,500` tier:
```latex
\text{Commission} = \$20 + (0.02 \times \text{Trade Amount})
```
4. Substituted values:
```latex
\text{Commission} = \$20 + (0.02 \times \$2,400)
```
5. Result:
```latex
\text{Commission} = \$68
```
SAY: [SHOW 1] Let us apply Table `10.1` to buying `8` option contracts priced at `$3` per share. [SHOW 2] Since each contract covers `100` shares, the dollar amount of the trade is `8` times `100` times `$3`, which equals `$2,400`. [SHOW 3] Because `$2,400` is under `$2,500`, the commission equals a `$20` base fee plus `2%` of the trade amount. [SHOW 4] Substituting `$2,400` gives `$20` plus `0.02` times `$2,400`. [SHOW 5] That works out to `$68`, which sits comfortably between the `$44` minimum and `$210` maximum.
SOURCE: [Hull §10.6, p. 223]

### Scene 35: Exercising versus selling an option when commissions apply
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Concrete situation: Buy `1` call contract (`$50` strike, `$49` stock, `$4.50` option = `$450` cost, `$30` commission). Stock rises to `$60` (`$1,000` payoff).
2. Additional stock commissions if exercised (`0.75%` on exercise + `0.75%` on stock sale):
```latex
\text{Additional Cost} = 2 \times 0.0075 \times \$60 \times 100 = \$90
```
3. Total commission and net profit if exercised:
```latex
\text{Total Commission} = \$30 + \$90 = \$120
```
```latex
\text{Net Profit} = \$1,000 - \$450 - \$120 = \$430
```
4. Selling the option for `$10` instead: commission = `$30`, saving `$90 - $30 = $60`.
SAY: [SHOW 1] Suppose you buy `1` call contract with a `$50` strike for `$450` plus a `$30` commission, and the stock rises from `$49` to `$60`. [SHOW 2] If you exercise and immediately sell the `100` shares, paying `0.75%` stock commission on both transactions adds `2` times `0.0075` times `$60` times `100`, or `$90`. [SHOW 3] Total commissions reach `$120`, leaving a net profit of `$1,000` minus `$450` minus `$120`, or `$430`. [SHOW 4] Selling the option for `$10` instead costs only `$30`, saving `$60`—which pushes retail investors toward selling rather than exercising.
SOURCE: [Hull §10.6, pp. 223–224]

### Scene 36: The hidden cost of the market maker's bid–offer spread
TEMPLATE: misconception_split
DEFINES: hidden cost (bid–offer spread cost)
SHOW:
1. **Misconception**: Broker commissions are the only transaction cost in options trading.
2. **Reality**: The market maker's bid–offer spread creates a **hidden cost** (`$4.00` bid, `$4.50` offer).
3. Midpoint fair price:
```latex
\text{Fair Price} = \frac{\$4.00 + \$4.50}{2} = \$4.25
```
4. Hidden cost to buyer (and seller):
```latex
\text{Hidden Cost} = \$4.50 - \$4.25 = \$0.25 \text{ per option } (\$25 \text{ per contract})
```
SAY: [SHOW 1] Many beginners think broker commissions are the only cost of trading an option. [SHOW 2] In fact, the market maker's bid–offer spread is a hidden cost. Suppose the bid is `$4.00` and the offer is `$4.50`. [SHOW 3] Halfway between them, `$4.25` is a reasonable estimate of the option's fair price. [SHOW 4] A buyer who pays `$4.50` pays `$0.25` above fair value per option—or `$25` per `100`-share contract—and a seller at `$4.00` gives up the same `$25`.
SOURCE: [Hull §10.6, p. 224]

### Scene 37: Recap of trading and commissions
TEMPLATE: recap
DEFINES: none
SHOW:
1. Electronic exchanges use market makers (bid–offer spread) for liquidity; offsetting orders close positions and shift open interest (`+1`, `0`, `-1`).
2. Commissions follow schedules like Table `10.1` (favoring selling over exercising), while the bid–offer spread adds a hidden cost.
3. Next (`10.7`–`10.8`): How do margin requirements and the Options Clearing Corporation protect writers and buyers?
SAY: [SHOW 1] To recap: options trade mostly electronically with market makers quoting bid and offer prices, and investors can exit early with offsetting orders that raise, leave unchanged, or lower open interest. [SHOW 2] Broker commissions often make selling an in-the-money option cheaper than exercising it, and the bid–offer spread adds a hidden cost on every trade. [SHOW 3] Next, in Sections `10.7` and `10.8`, we see how margin rules and the Options Clearing Corporation backstop every contract.
SOURCE: [Hull §10.5–10.8, pp. 223–227]

## 10.7 Margin requirements

### Scene 38: Where we are and why margin requirements matter
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section `10.6`: broker commissions, exercise vs. sale costs, and the hidden bid–offer spread cost.
2. Section `10.7`: Margin requirements—when option buyers can borrow, and how much cash option writers must post to prevent default.
SAY: [SHOW 1] In Section `10.6`, we looked at the explicit commissions and hidden spread costs you pay when trading options. [SHOW 2] Now, in Section `10.7`, we turn to financing and safety deposits: when investors are allowed to borrow to buy options, and why option writers must maintain margin accounts to guarantee they can honor their contracts.
SOURCE: [Hull §10.6–10.7, pp. 223–226]

### Scene 39: Buying on margin versus writing options
TEMPLATE: definition_card
DEFINES: buying on margin, margin call
SHOW:
1. Concrete situation: Buying US shares (borrow up to `50%`), buying a `6`-month call (`0%` borrowing), or buying a `12`-month call (borrow up to `25%`).
2. **Buying on margin**: borrowing part of a security's purchase price from a broker. **Margin call**: broker demand for extra cash if the loan exceeds allowed limits (otherwise the broker sells the position).
3. Why options differ: options `< 9` months must be paid in full because they already carry high leverage; options `> 9` months allow borrowing up to `25%`.
4. Writing options: writers receive cash up front but face future obligations, so both the broker and exchange require a margin account.
SAY: [SHOW 1] In the United States, stock buyers can borrow up to `50%` of the share price from their broker, [SHOW 2] a practice called buying on margin—where a big price drop triggers a margin call demanding more cash. [SHOW 3] For options maturing in less than `9` months, borrowing is banned because options already pack heavy leverage; for maturities over `9` months, you can borrow up to `25%`. [SHOW 4] Option writers, meanwhile, collect cash up front but take on potential liabilities, so they must always maintain a margin account.
SOURCE: [Hull §10.7, pp. 224–225]

### Scene 40: Naked option margin formulas
TEMPLATE: formula_derivation
DEFINES: naked option
SHOW:
1. **Naked option**: a written option not combined with an offsetting position in the underlying stock.
2. Written naked call margin (greater of):
```latex
\text{Margin}_{\text{call},1} = P_{\text{proceeds}} + 0.20 S - \max(K - S, 0)
```
```latex
\text{Margin}_{\text{call},2} = P_{\text{proceeds}} + 0.10 S
```
3. Written naked put margin (greater of):
```latex
\text{Margin}_{\text{put},1} = P_{\text{proceeds}} + 0.20 S - \max(S - K, 0)
```
```latex
\text{Margin}_{\text{put},2} = P_{\text{proceeds}} + 0.10 K
```
4. Broadly based stock index adjustment: `20%` is replaced by `15%`.
SAY: [SHOW 1] A written option with no offsetting stock position is called a naked option. [SHOW 2] For a naked call, the CBOE requires the larger of two amounts: `100%` of the sale proceeds plus `20%` of the stock price minus any out-of-the-money amount, or proceeds plus `10%` of the stock price. [SHOW 3] For a naked put, the first rule is the same, while the second uses proceeds plus `10%` of the strike price. [SHOW 4] For a broadly based stock index, `20%` drops to `15%` because indices are less volatile.
SOURCE: [Hull §10.7, p. 225]

### Scene 41: Calculating initial margin on naked calls and puts
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Example `10.3` setup: Write `4` naked call contracts (`400` shares), option price = `$5`, strike `K = $40`, stock price `S = $38` (`$2` out of the money).
2. First naked call calculation:
```latex
400 \times (5 + 0.2 \times 38 - 2) = \$4,240
```
3. Second naked call calculation:
```latex
400 \times (5 + 0.1 \times 38) = \$3,520
```
4. Initial margin requirement (naked call) = `$4,240` (sale proceeds can form part of the margin account).
5. Put comparison (`$2` in the money): `400 * (5 + 0.2 * 38) = $5,040`. Recalculated daily using current option price.
SAY: [SHOW 1] In Example `10.3`, an investor writes `4` naked call contracts—`400` shares—at `$5` per option, with a `$40` strike and a `$38` stock price, making the call `$2` out of the money. [SHOW 2] The first calculation takes `400` times `5` plus `20%` of `38` minus `2`, giving `$4,240`. [SHOW 3] The second takes `400` times `5` plus `10%` of `38`, giving `$3,520`. [SHOW 4] The larger figure, `$4,240`, is the initial margin. [SHOW 5] Had these been puts—`$2` in the money—the requirement would be `$5,040`, recalculated every day.
SOURCE: [Hull §10.7, pp. 225–226]

### Scene 42: Covered calls and the CBOE Margin Manual
TEMPLATE: definition_card
DEFINES: covered call, CBOE Margin Manual
SHOW:
1. Concrete situation: You already own `100` shares of stock and write `1` call option on those shares.
2. **Covered call**: a written call option where the shares that might have to be delivered are already owned.
3. Margin rule: `0` margin required on the written call itself; maximum stock loan drops from `0.5S` to:
```latex
\text{Max Loan} = 0.5 \min(S, K)
```
4. **`CBOE Margin Manual`** (`www.cboe.com`): details special margin rules for covered calls, protective puts, spreads, combinations, straddles, and strangles.
SAY: [SHOW 1] Suppose you already own `100` shares and write `1` call option against them. [SHOW 2] That is a covered call, and it is far safer than a naked call because the worst outcome is selling shares you already hold below market value. [SHOW 3] Because of that, no margin is required on the option itself—instead, your maximum stock loan drops from `50%` of the stock price to `50%` of the smaller of the stock price or strike price. [SHOW 4] The `CBOE Margin Manual` details similar rules for other multi-part strategies.
SOURCE: [Hull §10.7, p. 226]

### Scene 43: Margin rules for buyers versus naked put writers
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. **Misconception**: Option buyers and writers follow the same margin rules, and naked puts use `10%` of the stock price in the second calculation just like naked calls.
2. **Reality**: Buyers of options `< 9` months cannot use margin at all, and naked puts use `10%` of the **exercise price** in the second calculation (whereas naked calls use `10%` of the share price).
SAY: [SHOW 1] Two easy traps in Section `10.7` are assuming option buyers can always borrow like stock buyers, and using `10%` of the stock price for both naked calls and naked puts. [SHOW 2] In reality, buyers of options under `9` months must pay `100%` in cash. And when writing a naked put, the second CBOE calculation uses `10%` of the exercise price—not `10%` of the underlying share price, which applies to naked calls.
SOURCE: [Hull §10.7, pp. 224–225]

## 10.8 The options clearing corporation

### Scene 44: Where we are and why the OCC matters
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section `10.7`: option writers must maintain margin accounts with their brokers.
2. Section `10.8`: The Options Clearing Corporation—how margin flows up the clearing chain and how exercise orders are matched and settled.
SAY: [SHOW 1] In Section `10.7`, we saw how margin accounts protect brokers when clients write options. [SHOW 2] Now, in Section `10.8`, we zoom out to see who stands behind the entire market: the Options Clearing Corporation, which guarantees every contract, holds the clearing chain together, and manages exercise and assignment.
SOURCE: [Hull §10.7–10.8, pp. 224–227]

### Scene 45: The OCC clearing chain and guarantee
TEMPLATE: definition_card
DEFINES: OCC (Options Clearing Corporation), OCC member
SHOW:
1. **`OCC` (Options Clearing Corporation)**: the clearing house for exchange-traded options that records all long and short positions and guarantees writers fulfill their obligations.
2. **`OCC` member**: a clearing firm meeting minimum capital rules and contributing to a special default fund (nonmember brokers must clear through a member).
3. Cash & margin chain:
   - Option buyer's purchase funds deposited with `OCC` by the morning of the next business day.
   - Option writer → margin account with broker → margin account with `OCC` member → margin account with `OCC`.
SAY: [SHOW 1] The `OCC`, or Options Clearing Corporation, plays the same role for options that a clearing house plays for futures: it tracks every position and guarantees writers perform. [SHOW 2] Every trade clears through an `OCC` member—a firm that meets minimum capital rules and pays into a default fund. [SHOW 3] When you buy an option, your payment reaches the `OCC` by the morning of the next business day; when you write an option, margin flows from you to your broker, to the `OCC` member, and to the `OCC`.
SOURCE: [Hull §10.8, p. 226]

### Scene 46: Step-by-step exercise, assignment, and settlement
TEMPLATE: cashflow_timeline
DEFINES: assigned
SHOW:
1. Investor instructs broker to exercise → broker notifies `OCC` member → `OCC` member submits exercise order to `OCC`.
2. `OCC` randomly selects an `OCC` member with a short position in the same option → member uses a pre-established procedure to pick a writer.
3. **Assigned**: the selected writer, who must sell stock at strike (if call) or buy stock at strike (if put).
4. Stock buy/sell settles on the `third` business day after the exercise order; open interest goes down by `1`. (At expiration, in-the-money options are often exercised automatically unless costs exceed payoff.)
SAY: [SHOW 1] When you tell your broker to exercise an option, your broker notifies its `OCC` member, which sends an exercise order to the `OCC`. [SHOW 2] The `OCC` then randomly picks a clearing member with a short position in that exact contract, and that member selects a specific writer. [SHOW 3] That writer is said to be assigned and must sell or buy the shares at the strike price. [SHOW 4] The stock trade settles on the `third` business day after the exercise order, and open interest drops by `1`.
SOURCE: [Hull §10.8, pp. 226–227]

### Scene 47: Minimum margin rules and random assignment
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. **Misconception**: Brokers cannot demand more margin than the `OCC` formulas, and exercising an option goes back to the original person who sold it to you.
2. **Reality**: `OCC` margin rules are **minimum** requirements—brokers may demand more (or bar uncovered retail writing), and the `OCC` **randomly** assigns a member with a short position.
SAY: [SHOW 1] Learners sometimes think the `OCC` margin formulas are exact caps that brokers cannot raise, or that exercising an option tracks down the original seller. [SHOW 2] Both are false. The `OCC` rules are strict minimums—brokers can demand higher margin or ban retail clients from writing uncovered options altogether. Meanwhile, because the `OCC` stands in the middle, exercise orders are matched by randomly selecting a short clearing member, not your original counterparty.
SOURCE: [Hull §10.8, pp. 226–227]

### Scene 48: Recap of margin requirements and the OCC
TEMPLATE: recap
DEFINES: none
SHOW:
1. Margin rules (`10.7`): `< 9`-month option buyers pay `100%` cash; naked writers post margin via CBOE formulas; covered call writers post `0` option margin.
2. Clearing (`10.8`): `OCC` guarantees contracts through member margin accounts, randomly assigns exercises, settles stock in `3` business days, and reduces open interest by `1`.
3. Next (`10.9`–`10.10`): Who regulates options markets, and how are option gains, losses, and exercises taxed?
SAY: [SHOW 1] To recap: short-term option buyers must pay in full, naked option writers post margin under CBOE formulas, and covered call writers post no option margin. [SHOW 2] The `OCC` guarantees performance through its clearing members, randomly assigns exercise notices, settles the resulting stock trade in `3` business days, and reduces open interest by `1`. [SHOW 3] Next, in Sections `10.9` and `10.10`, we cover market regulation and US tax rules for options.
SOURCE: [Hull §10.7–10.10, pp. 224–229]

## 10.9 Regulation

### Scene 49: Where we are and why regulation matters
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section `10.8`: the `OCC` guarantees exchange-traded options, manages margin accounts, and assigns exercises.
2. Section `10.9`: Regulation—how self-regulation, federal agencies, and state laws keep US options markets fair and reliable.
SAY: [SHOW 1] In Section `10.8`, we saw how the `OCC` guarantees every exchange-traded option and handles exercise and assignment. [SHOW 2] Now, in Section `10.9`, we look at who polices the market itself—from rules enforced by the exchanges and the `OCC`, to federal regulators, to state authorities overseeing trader behavior.
SOURCE: [Hull §10.8–10.9, pp. 226–227]

### Scene 50: The three layers of US options regulation
TEMPLATE: comparison_table
DEFINES: SEC, CFTC
SHOW:
1. Concrete situation: Trader A buys an Apple or S&P `500` option on the `CBOE` in Illinois; Trader B buys an option on Treasury bond futures.
2. | Regulatory layer | Who enforces it | What it covers |
3. | Industry self-regulation | Exchanges and `OCC` | Trader behavior; no major scandals or `OCC` member defaults |
4. | Federal: **`SEC`** (Securities and Exchange Commission) | Federal agency | Options on stocks, stock indices, currencies, and bonds |
5. | Federal: **`CFTC`** (Commodity Futures Trading Commission) | Federal agency | Markets for options on futures |
6. | State authorities | Illinois and New York | State laws against unacceptable trading practices |
SAY: [SHOW 1] Suppose one trader buys an S&P `500` option on the `CBOE` in Illinois while another buys an option on Treasury bond futures. [SHOW 2] US options markets are overseen at `3` levels. [SHOW 3] First, exchanges and the `OCC` enforce their own rules, with no major scandals or `OCC` member defaults. [SHOW 4] Second, at the federal level, the `SEC` regulates options on stocks, stock indices, currencies, and bonds, [SHOW 5] while the `CFTC` regulates options on futures. [SHOW 6] Third, Illinois and New York actively enforce state laws where the major markets sit.
SOURCE: [Hull §10.9, p. 227]

### Scene 51: Does one federal agency oversee all US options?
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. **Misconception**: A single US federal regulator—either the `SEC` or the `CFTC`—oversees all exchange-traded options.
2. **Reality**: Federal oversight is split by underlying asset: the `SEC` regulates options on stocks, stock indices, currencies, and bonds, while the `CFTC` regulates options on futures.
SAY: [SHOW 1] Because options are all derivatives, beginners often assume a single federal agency oversees every US options market. [SHOW 2] In reality, federal authority is split by the underlying asset. The `SEC` oversees options on stocks, stock indices, currencies, and bonds, whereas the `CFTC` oversees options on futures—all alongside exchange and `OCC` rules and state laws in Illinois and New York.
SOURCE: [Hull §10.9, p. 227]

## 10.10 Taxation

### Scene 52: Where we are and why option taxation matters
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section `10.9`: layered regulatory oversight keeps US options markets orderly.
2. Section `10.10`: Taxation—when option gains and losses are taxed, the wash sale rule, and constructive sales.
SAY: [SHOW 1] In Section `10.9`, we saw how exchanges, the `OCC`, federal agencies, and states regulate options trading. [SHOW 2] In Section `10.10`, we turn to US tax rules—specifically when option gains and losses are recognized, how exercising rolls into stock taxes, and what rules prevent artificial tax timing.
SOURCE: [Hull §10.9–10.10, pp. 227–229]

### Scene 53: Capital gains and rolling exercised options into stock basis
TEMPLATE: formula_derivation
DEFINES: capital gains or losses, c_0, p_0
SHOW:
1. Concrete situation: A non-professional US investor trades a stock option. **Capital gains or losses**: tax category for stock option profits and losses, recognized when an option expires unexercised or is closed out.
2. When exercised: option gain or loss is rolled into the stock position (`c_0` = original call price; `p_0` = original put price).
3. Exercised call (`K = $50`, `c_0 = $4`):
```latex
\text{Deemed Stock Price (Call)} = K + c_0
```
```latex
\text{Deemed Stock Price (Call)} = \$50 + \$4 = \$54
```
4. Exercised put (`K = $50`, `p_0 = $3`):
```latex
\text{Deemed Stock Price (Put)} = K - p_0
```
```latex
\text{Deemed Stock Price (Put)} = \$50 - \$3 = \$47
```
SAY: [SHOW 1] For non-professional US investors, stock option profits are taxed as capital gains or losses when the option expires or is closed out. [SHOW 2] If exercised, the option price—`c_0` for a call or `p_0` for a put—rolls into the stock's tax price until the stock is sold. [SHOW 3] For an exercised call, both buyer and seller add the call price to the strike: a `$50` strike plus a `$4` call becomes `$54`. [SHOW 4] For a put, both subtract the put price: `$50` minus `$3` becomes `$47`.
SOURCE: [Hull §10.10, p. 227; numerical illustration HYPOTHETICAL]

### Scene 54: The wash sale rule — blocking artificial tax losses
TEMPLATE: worked_example
DEFINES: wash sale rule
SHOW:
1. Concrete situation: Investor buys a stock at `$60` for the long term; price drops to `$40`.
2. Potential loss on sale:
```latex
\text{Loss} = \$40 - \$60 = -\$20
```
3. Temptation: sell at `$40` to realize the `$20` tax loss, then immediately repurchase the stock or buy a call option.
4. **Wash sale rule**: loss is disallowed if the stock is repurchased—or an option or similar contract to acquire it is entered into—within `30` days before or after the sale (`61`-day period).
SAY: [SHOW 1] Suppose you buy a stock at `$60` for the long term, and it falls to `$40`. [SHOW 2] Selling at `$40` creates a `$20` loss. [SHOW 3] You might be tempted to sell for the tax deduction and immediately buy the stock back—or buy a call option—to keep your upside. [SHOW 4] Under the wash sale rule, if you repurchase the stock or enter a call option within `30` days before or after the sale—a `61`-day window—that `$20` tax loss is disallowed.
SOURCE: [Hull §10.10, pp. 227–228]

### Scene 55: Constructive sales and cross-border tax planning
TEMPLATE: definition_card
DEFINES: constructive sale
SHOW:
1. Concrete situation: Prior to `1997`, a US investor with a big stock gain could short the same stock to lock in profit and defer taxes.
2. **Constructive sale** (`Tax Relief Act of 1997`): appreciated property is taxed immediately if the owner `(1)` shorts the same or substantially identical property, `(2)` enters a forward or futures delivery contract, or `(3)` eliminates substantially all loss and gain opportunity.
3. Tax planning (Business Snapshot `10.2`): Country A subsidiary holds a security (low income tax), Country B subsidiary buys a call (low capital gains tax)—but legislative changes can create high unwinding costs.
SAY: [SHOW 1] Before `1997`, a US investor sitting on a large stock gain could short-sell the same stock to lock in profits without triggering taxes. [SHOW 2] The `Tax Relief Act of 1997` ended that by defining a constructive sale: if you short identical property, use a forward or futures contract to deliver it, or wipe out virtually all risk and upside, the gain is taxed immediately. [SHOW 3] While companies sometimes use cross-border options for tax planning, new anti-avoidance laws can make unwinding costly.
SOURCE: [Hull §10.10, pp. 228–229]

### Scene 56: Wash sales with calls versus constructive sales with puts
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. **Misconception**: Buying a call after selling a stock at a loss preserves the tax deduction, while buying an in-the-money put on an appreciated stock triggers a constructive sale.
2. **Reality**: Buying a call within `30` days before or after a loss sale triggers the **wash sale rule** (disallowing the loss); buying an in-the-money put reduces only downside risk, so it does **not** trigger a constructive sale.
SAY: [SHOW 1] Investors often get two tax rules backward: thinking a call option avoids the wash sale rule, or fearing that a protective put triggers a constructive sale. [SHOW 2] In fact, buying a call within the `61`-day window around a loss sale disallows the tax loss under the wash sale rule. By contrast, buying an in-the-money put on an appreciated stock reduces only downside risk—leaving upside intact—so it does not trigger a constructive sale.
SOURCE: [Hull §10.10, pp. 227–229]

### Scene 57: Recap of regulation and taxation
TEMPLATE: recap
DEFINES: none
SHOW:
1. Regulation (`10.9`): exchanges/`OCC` self-regulate; `SEC` oversees stock, index, currency, and bond options; `CFTC` oversees futures options; Illinois and New York enforce state laws.
2. Taxation (`10.10`): option gains/losses are capital gains/losses (rolled into stock basis on exercise); wash sale (`61`-day rule) and constructive sale (`1997` Act) limit tax timing.
3. Next (`10.11`–`10.12`): Corporate-issued options (warrants, employee stock options, convertibles) and the huge over-the-counter options market.
SAY: [SHOW 1] To recap: US options are overseen by exchanges and the `OCC`, by the `SEC` or `CFTC` depending on the asset, and by Illinois and New York state laws. [SHOW 2] Option profits are generally capital gains or losses, rolled into the stock basis if exercised, while the wash sale and constructive sale rules curb tax-timing maneuvers. [SHOW 3] Next, in Sections `10.11` and `10.12`, we finish Chapter `10` with corporate-issued options and the over-the-counter market.
SOURCE: [Hull §10.9–10.12, pp. 227–230]

## 10.11 Warrants, employee stock options, and convertibles

### Scene 58: Where we are and why company-issued options matter
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section `10.10`: US tax rules for exchange-traded stock options (`capital gains or losses`, `wash sale rule`, `constructive sale`).
2. Section `10.11`: Warrants, employee stock options, and convertibles—options issued directly by companies and financial institutions.
SAY: [SHOW 1] In Section `10.10`, we wrapped up exchange-traded stock options by looking at US tax rules. [SHOW 2] So far, every option we studied was a contract between outside investors, with the underlying company uninvolved. In Section `10.11`, we look at `3` instruments where a company or financial institution creates the options itself: warrants, employee stock options, and convertible bonds.
SOURCE: [Hull §10.10–10.11, pp. 227–229]

### Scene 59: Warrants, employee stock options, and convertibles defined
TEMPLATE: definition_card
DEFINES: warrant, employee stock option, convertible bond (convertible)
SHOW:
1. Concrete situations: A financial institution issues put warrants on `1,000,000` ounces of gold; a corporation attaches call warrants to a bond issue; a firm grants options to motivate staff; a firm issues bonds exchangeable for stock.
2. **Warrant**: an option issued by a financial institution or nonfinancial corporation (for example, call warrants attached to bonds).
3. **Employee stock option**: a call option issued to employees by their company—usually at the money at issue—to align them with shareholders (expensed on the income statement in most countries).
4. **Convertible bond (convertible)**: a company-issued bond that can be converted into equity at certain times using a predetermined exchange ratio (a bond with an embedded call option).
SAY: [SHOW 1] Imagine a financial institution creating a market in put warrants on `1,000,000` ounces of gold, or a corporation attaching stock-purchase rights to a new bond issue to attract buyers. [SHOW 2] An option issued by a financial institution or nonfinancial corporation like this is called a warrant. [SHOW 3] When a company grants call options—usually at the money—to motivate its staff to act in shareholders' interests, those are employee stock options, recorded as an income-statement expense in most countries. [SHOW 4] Finally, a convertible bond, or convertible, is a bond with an embedded call option letting the holder swap it for shares at a preset exchange ratio.
SOURCE: [Hull §10.11, p. 229]

### Scene 60: Fixed supply and share dilution on exercise
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. **Misconception**: Exercising a corporate warrant, employee stock option, or convertible works just like an exchange-traded call—buying existing shares in the market, with an open-ended contract count.
2. **Reality**: `2` key differences:
   - A **predetermined number** of options are issued (whereas exchange open interest fluctuates).
   - On exercise, the **company issues new shares** at the strike price, increasing shares outstanding (whereas exchange-traded options use already-issued shares with no company involvement).
SAY: [SHOW 1] Learners often assume that exercising an employee stock option or corporate warrant works just like exercising an exchange-traded call—someone buys existing shares in the market and delivers them. [SHOW 2] In reality, there are `2` major differences. First, these instruments have a predetermined number of options issued, unlike exchange-traded series whose open interest rises and falls. Second, when corporate warrants on the company's own stock, employee stock options, or convertibles are exercised, the company itself issues brand-new shares at the strike price, increasing total shares outstanding.
SOURCE: [Hull §10.11, p. 229]

## 10.12 Over-the-counter options markets

### Scene 61: Where we are and why over-the-counter options matter
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Sections `10.1`–`10.11`: exchange-traded options markets and corporate-issued options.
2. Section `10.12`: Over-the-counter options markets—custom-tailored options traded directly with financial institutions, and how credit risk is managed.
SAY: [SHOW 1] Across Sections `10.1` through `10.11`, we focused mainly on standardized exchange-traded options and company-issued contracts. [SHOW 2] In Section `10.12`, we close Chapter `10` by looking at the over-the-counter options market—where corporate treasurers and fund managers bypass exchanges to get custom-built contracts, and where credit risk takes center stage.
SOURCE: [Hull §10.12, pp. 229–230]

### Scene 62: Custom terms, credit risk, collateral, and exotic options
TEMPLATE: definition_card
DEFINES: OTC (over-the-counter) options market, credit risk, collateral, exotic option
SHOW:
1. Concrete situation: A corporate treasurer or fund manager needs an option on foreign exchange or interest rates with a custom strike price, exercise date, or contract size not offered on an exchange.
2. **`OTC` (over-the-counter) options market**: direct market where financial institutions structure options for clients—especially popular for foreign exchange and interest rates.
3. **Credit risk** & **collateral**: chief disadvantage is that the writer may default (`credit risk`), so market participants and regulators often require counterparties to post `collateral`.
4. **Exotic option**: an `OTC` option whose payoff or structure differs from standard calls and puts.
SAY: [SHOW 1] Suppose a corporate treasurer or fund manager needs a foreign exchange or interest rate option with a specific date, strike, or size that no exchange lists. [SHOW 2] Financial institutions structure these custom deals in the `OTC`, or over-the-counter, options market. [SHOW 3] The main drawback is credit risk—the chance the option writer might default—so market participants and regulators often require counterparties to post collateral. [SHOW 4] When an institution designs a contract whose payoff structure itself differs from standard calls and puts, that contract is called an exotic option.
SOURCE: [Hull §10.12, pp. 229–230]

### Scene 63: How big is the OTC options market, and what trades there?
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. **Misconception**: Exchange-traded options make up the larger market, and `OTC` options are simply standard calls and puts traded off-exchange.
2. **Reality**: Since the early `1980s`, the `OTC` options market has grown **larger than the exchange-traded market**, and dealers regularly tailor dates, strikes, sizes, and **exotic options**.
SAY: [SHOW 1] Because exchange quotes are so visible, beginners often think exchange-traded options are bigger than off-exchange deals, or that `OTC` options are just plain calls and puts traded by phone. [SHOW 2] In fact, the `OTC` options market has grown steadily since the early `1980s` and is now larger than the exchange-traded market. Its appeal comes from customization—from nonstandard dates, strikes, and contract sizes all the way to exotic options built for specific client needs.
SOURCE: [Hull §10.12, pp. 229–230]

### Scene 64: Recap of Sections 10.11–10.12 and Chapter 10 wrap-up
TEMPLATE: recap
DEFINES: none
SHOW:
1. Section `10.11`: warrants, employee stock options, and convertibles have fixed supplies and issue new shares on exercise.
2. Section `10.12`: the `OTC` options market is larger than the exchange-traded market, offers custom terms and exotic options, and manages credit risk with collateral.
3. Chapter `10` complete → Next (`Chapter 11`): Properties of stock options—what drives option prices, upper and lower bounds, and put–call parity.
SAY: [SHOW 1] To recap: warrants, employee stock options, and convertibles are issued in predetermined quantities and create new shares when exercised. [SHOW 2] Meanwhile, the `OTC` options market—now larger than the exchange-traded market—lets institutions tailor contract terms and exotic options while using collateral to control credit risk. [SHOW 3] With Chapter `10` complete, we move on to Chapter `11` to examine what drives stock option prices, their arbitrage bounds, and put–call parity.
SOURCE: [Hull §10.11–10.12, pp. 229–230; Ch. 11, p. 234]

### Scene 65: Chapter 10 recap — the 7 core takeaways
TEMPLATE: recap
DEFINES: none
SHOW:
1. **Types & positions (`10.1`–`10.2`)**: Call = right to buy; Put = right to sell; American (any time) vs. European (expiration only). Terminal payoffs:
```latex
\text{Long Call: } \max(S_T - K, 0), \qquad \text{Short Call: } -\max(S_T - K, 0)
```
```latex
\text{Long Put: } \max(K - S_T, 0), \qquad \text{Short Put: } -\max(K - S_T, 0)
```
2. **Assets & stock option specs (`10.3`–`10.4`)**: Standardized `100`-share contracts, `3` expiration cycles, `$2.50`/`$5`/`$10` strike spacing, intrinsic value plus time value, and `n`-for-`m` split adjustments:
```latex
\text{New Strike} = \frac{m}{n} \times \text{Old Strike}, \qquad \text{New Shares} = \frac{n}{m} \times \text{Old Shares}
```
3. **Trading & costs (`10.5`–`10.6`)**: Electronic market makers quote bid and offer prices (bid–offer spread = hidden cost), offsetting orders close positions, and commissions often favor selling over exercising.
4. **Margin & clearing (`10.7`–`10.8`)**: `< 9`-month option buyers pay `100%` cash; naked writers post margin via CBOE formulas; the `OCC` guarantees contracts and randomly assigns exercises.
5. **Regulation & taxes (`10.9`–`10.10`)**: `SEC` and `CFTC` split federal oversight; profits are capital gains/losses (rolled into stock basis on exercise), with wash sale (`61`-day) and constructive sale limits.
6. **Corporate & `OTC` options (`10.11`–`10.12`)**: Warrants, employee stock options, and convertibles issue new shares on exercise; the larger `OTC` market tailors custom terms and exotic options using collateral.
SAY: [SHOW 1] Let us recap Chapter `10`. Options give the right to buy or sell, creating `4` positions with zero-sum terminal payoffs around strike `K` and final price `S_T`. [SHOW 2] US stock options standardize `100`-share contracts, `3` expiration cycles, strike spacing, and split adjustments. [SHOW 3] Electronic market makers supply liquidity through bid and offer quotes, while commissions and spreads shape trading costs. [SHOW 4] Margin rules protect writers and the `OCC` guarantees and assigns exercises. [SHOW 5] The `SEC`, `CFTC`, and tax rules govern trading, [SHOW 6] while corporate-issued options and the larger `OTC` market extend options beyond exchanges.
SOURCE: [Hull §10.1–10.12, pp. 213–230]

### Scene 66: Retrieval check 1 — stock splits versus cash dividends
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. **Question**: Suppose you hold `1` call option contract (`100` shares) with a `$30` strike price. First the company declares a `2`-for-`1` stock split; later it declares a regular `$0.50` cash dividend. How do your contract terms change?
2. **Answer**:
   - `2`-for-`1` stock split: shares scale to `200`, and the strike price drops to `$15`.
   - Regular `$0.50` cash dividend: **no adjustment** to the contract terms.
SAY: [SHOW 1] Let us test your recall with a quick question. Suppose you hold `1` call option contract covering `100` shares at a `$30` strike price. First the company announces a `2`-for-`1` stock split, and later it declares a regular `$0.50` cash dividend. How do your contract terms change? [PAUSE 3s] [SHOW 2] For the `2`-for-`1` split, the contract adjusts to `200` shares at a `$15` strike price, keeping the total position unchanged. For the regular `$0.50` cash dividend, however, exchange-traded options are not adjusted at all.
SOURCE: [Hull §10.4, pp. 221–222]

### Scene 67: Retrieval check 2 — the wash sale rule and option exercises
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. **Question**: You sell a stock at a `$20` loss for tax purposes, and `10` days later you buy a call option on that same stock so you can still profit if it rebounds. Can you deduct the `$20` loss on your US taxes?
2. **Answer**: **No.** Under the **wash sale rule**, buying the stock—or entering into a call option or similar contract to acquire it—within `30` days before or after the sale (`61`-day window) disallows the tax loss.
SAY: [SHOW 1] Here is a second check. Suppose you sell a stock at a `$20` loss to claim a tax deduction, and `10` days later you buy a call option on that same stock to keep your upside if it rebounds. Can you deduct that `$20` loss on your US taxes? [PAUSE 3s] [SHOW 2] The answer is no. Under the US wash sale rule, buying a call option within `30` days before or after the loss sale—inside that `61`-day window—disallows the tax loss.
SOURCE: [Hull §10.10, pp. 227–228]

### Scene 68: Closing bridge — from market mechanics to option pricing in Chapter 11
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Chapter `10` foundation: contract terms (`S_0`, `K`, `T`), American vs. European exercise, dividends, and arbitrage-free exchange mechanics.
2. Chapter `11` (*Properties of stock options*):
   - `6` factors driving option prices (stock price, strike price, time to expiration, volatility, risk-free rate, and expected dividends).
   - Upper and lower no-arbitrage price bounds and **put–call parity**.
   - When early exercise of American calls and puts is—or is not—optimal.
SAY: [SHOW 1] Chapter `10` gave us the practical foundation of options markets: how contracts are written, sized, adjusted for dividends and splits, margined, cleared, and traded. [SHOW 2] In Chapter `11`, Properties of Stock Options, we use those mechanics to study what actually determines an option's market price. We will examine the `6` factors that move option values, derive strict no-arbitrage upper and lower price bounds, prove put–call parity linking European calls and puts, and discover when early exercise on American options makes sense.
SOURCE: [Hull Ch. 11 intro, §11.1–11.7, pp. 234–250]

