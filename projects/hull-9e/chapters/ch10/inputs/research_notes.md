## Chapter overview

- **The learner's big question this chapter answers:** How are options markets organized, what terminology and contract rules govern how options are specified and traded, and how do margin requirements, clearing, regulation, taxation, and over-the-counter (OTC) markets work in practice [Hull §10 intro, p. 213]?

- **Prerequisites from earlier chapters:**
  - **Chapter 1 (Introduction):** Introduces call and put options, American versus European exercise styles, long and short positions (writing an option), and how options differ from forward and futures contracts [Hull §1.5, pp. 8–11; §10 intro, p. 213].
  - **Chapter 2 (Mechanics of futures markets):** Covers margin accounts, clearing houses, order types, over-the-counter (OTC) collateralization, and US capital gains tax rules that carry over or compare directly to options markets [Hull §2.4–2.5, §2.8, §2.10, pp. 29–35, 39–42; §10.6–10.8, §10.10, §10.12, pp. 223–227, 229].
  - **Chapter 7 (Swaps):** Introduces credit default swaps (CDSs), which are referenced when explaining credit event binary options (CEBOs) and deep-out-of-the-money (DOOM) put options [Hull §7.12; §10.4, pp. 218–223].

- **The 5–8 key ideas in teaching order:**
  - **Option types and basic mechanics:** A call option gives the holder the right to buy an asset by a certain date (expiration or maturity date) for a certain price (strike or exercise price), whereas a put option gives the right to sell; unlike forwards or futures, options grant a right rather than an obligation and require an up-front payment, with American options exercisable at any time up to expiration and European options exercisable only at expiration [Hull §10 intro, §10.1, p. 213].
  - **The four option positions and payoffs:** Every option contract has a buyer (long position) and a seller or writer (short position), creating four positions—long call, short call, long put, and short put—whose terminal payoffs depend on the strike price and final asset price [Hull §10.2, pp. 215–216].
  - **Underlying assets and standardized stock option terms:** Options trade on stocks, stock indices, foreign currencies, and futures contracts; for US exchange-traded stock options, one contract covers 100 shares, with exchange-specified expiration dates, strike price intervals, moneyness categories (in, at, and out of the money), adjustments for stock splits and stock dividends (but not regular cash dividends), and position and exercise limits [Hull §10.3–10.4, pp. 217–222].
  - **Trading mechanics, market makers, and commissions:** Most options trading is electronic, with market makers quoting bid and offer prices to provide liquidity and earning the bid–offer spread, while investors can close out positions with offsetting orders and pay commissions (plus the implicit bid–offer spread cost) that can favor selling an option rather than exercising it [Hull §10.5–10.6, pp. 223–224].
  - **Margin requirements and the Options Clearing Corporation (OCC):** Because option writers face potential future liabilities, they must maintain margin accounts (with distinct rules for naked versus covered options), and the OCC guarantees writer performance, tracks open interest, and randomly assigns exercise orders to clearing members [Hull §10.7–10.8, pp. 224–227].
  - **Regulation and taxation:** US options markets are regulated by the Securities and Exchange Commission (SEC) and the Commodity Futures Trading Commission (CFTC) alongside exchange and OCC rules, while US tax rules generally treat stock option gains and losses as capital gains or losses subject to wash sale and constructive sale rules [Hull §10.9–10.10, pp. 227–229].
  - **Corporate-issued options and OTC options markets:** Warrants, employee stock options, and convertible bonds are issued in predetermined quantities and create new shares when exercised, whereas the larger over-the-counter (OTC) options market lets financial institutions tailor standard and exotic options to client needs while managing counterparty credit risk through collateral [Hull §10.11–10.12, pp. 229–230].

- **What later chapters build on this chapter:**
  - **Chapter 11 (Properties of stock options):** Builds on option definitions and exercise mechanics to derive price bounds, put–call parity, and optimal early-exercise rules for American calls and puts [Hull §10 intro, p. 213; Ch. 11, pp. 234–247].
  - **Chapter 12 (Trading strategies involving options):** Extends single-option profit patterns to portfolios combining options with bonds, underlying assets (covered calls and protective puts), spreads, and combinations [Hull §10 intro, p. 213; Ch. 12, pp. 254–269].
  - **Chapter 15 (The Black–Scholes–Merton model) and Chapter 16 (Employee stock options):** Build on the dilution mechanics of warrants and employee stock options introduced in Section 10.11 to value them and analyze compensation, accounting, and backdating [Hull §10.11, p. 229; §15.10, pp. 339–340; Ch. 16, pp. 354–364].
  - **Chapter 17 (Options on stock indices and currencies) and Chapter 18 (Futures options):** Expand the introductory treatment of index, currency, and futures options from Section 10.3 to their detailed mechanics and valuation [Hull §10 intro, p. 213; §10.3, p. 217; Ch. 17–18, pp. 367–398].
  - **Chapter 19 (The Greek letters):** Explains how market makers and OTC dealers hedge the option positions they quote and write [Hull §10.5, p. 223; Ch. 19, pp. 399–421].
  - **Chapter 26 (Exotic options):** Develops the nonstandard and exotic options (such as binary options) introduced in Sections 10.4 and 10.12 [Hull §10.4, pp. 218–223; §10.12, p. 230; Ch. 26, pp. 598–619].

READY.

## 10.1 Types of options

### 1. Likely beginner question or confusion
If a stock is trading at \$102 and I hold a call option with a \$100 strike price that cost me \$5, shouldn't I just let it expire instead of exercising it, since I'm going to lose money overall either way? Also, do "American" and "European" options tell you which country or exchange they trade in?

### 2. Plain-language explanation
Imagine you see a house or a share of stock you might want to buy in a few months, but you aren't sure whether its price will go up or down. An **option** lets you lock in a price today without forcing you to go through with the trade later [Hull §10 intro, p. 213; §10.1, p. 213]. Unlike a forward or futures contract—where both sides are obligated to buy or sell—an option gives the buyer a **right, not an obligation**, and because that flexibility is valuable, the buyer must pay an up-front price to get it [Hull §10 intro, p. 213].

There are two basic types of options [Hull §10.1, p. 213]:
- A **call option** gives the holder the right to **buy** an asset by a certain date for a certain price [Hull §10.1, p. 213]. Call buyers hope the asset's price goes up [Hull §10.1, p. 214].
- A **put option** gives the holder the right to **sell** an asset by a certain date for a certain price [Hull §10.1, p. 213]. Put buyers hope the asset's price goes down [Hull §10.1, p. 214].

Every option contract specifies two key terms: the **strike price** (or **exercise price**), which is the locked-in price, and the **expiration date** (or **maturity date**), which is the deadline [Hull §10.1, p. 213]. Options are also classified by *when* you can use that right [Hull §10.1, p. 213]:
- **American options** can be exercised at any time up to the expiration date [Hull §10.1, p. 213].
- **European options** can be exercised only on the expiration date itself [Hull §10.1, p. 213].

These labels have nothing to do with geography—most exchange-traded stock options in the United States are American, while European options are often studied first because they are easier to analyze and help us deduce properties of American options [Hull §10.1, p. 213].

### 3. Concrete intuitive example
**Buying a European Call Option (Book Example):**
Suppose you buy a 4-month European call option to buy 100 shares of a stock at a strike price of \$100 per share when the current stock price is \$98 [Hull §10.1, p. 213]. The option costs \$5 per share, so your up-front investment is \$500 [Hull §10.1, p. 213]. Because it is European, you can only exercise on the expiration date [Hull §10.1, p. 213]:
- **If the stock finishes below \$100:** You will not exercise (there is no reason to pay \$100 for a share worth less than \$100 in the market), so you lose your entire \$500 initial investment [Hull §10.1, p. 213].
- **If the stock finishes at \$115:** You exercise the option to buy 100 shares at \$100 and immediately sell them in the market at \$115, making \$15 per share (\$1,500 total, ignoring transaction costs) [Hull §10.1, p. 213]. Subtracting your \$500 initial cost leaves a net profit of \$1,000 [Hull §10.1, p. 213].
- **If the stock finishes at \$102:** You still exercise! Buying at \$100 and selling at \$102 gives you \$2 per share, so after the \$5 option cost your overall loss is \$3 per share—which is better than letting the option expire and losing the full \$5 [Hull §10.1, p. 214].

**Buying a European Put Option (Book Example):**
Now suppose you buy a 3-month European put option to sell 100 shares at a strike price of \$70 when the current stock price is \$65 [Hull §10.1, p. 214]. The option costs \$7 per share, so you pay \$700 up front [Hull §10.1, p. 214].
- **If the stock finishes at \$55:** You buy 100 shares in the market for \$55 and use your put option to sell them for \$70, gaining \$15 per share (\$1,500 total, ignoring transaction costs) [Hull §10.1, p. 214]. After subtracting the \$700 initial cost, your net profit is \$800 [Hull §10.1, p. 214].
- **If the stock finishes above \$70:** You let the put expire worthless and lose your \$700 initial investment [Hull §10.1, p. 214].

### 4. Step-by-step mechanics, formulas and calculations
*(Note: Section 10.1 contains no numbered equations; profit charts in Chapter 10 follow the convention of ignoring the time value of money, so profit equals final payoff minus initial cost [Hull §10 intro, p. 213].)*

**Worked Example 1 — European Call Option (Figure 10.1) [Hull §10.1, pp. 213–214]:**
- **Inputs:** Strike price = \$100; current stock price = \$98; time to expiration = 4 months; option price = \$5 per share; contract size = 100 shares [Hull §10.1, p. 213].
- **Initial investment:** \\(100 \times \$5 = \$500\\) [Hull §10.1, p. 213].
- **Case A (Terminal stock price < \$100):** Option is not exercised; net profit = \\(-\$500\\) (or \\(-\$5\\) per share) [Hull §10.1, pp. 213–214].
- **Case B (Terminal stock price = \$115):**
  - Gain on exercise (ignoring transaction costs): \\(100 \times (\$115 - \$100) = \$1,500\\) (\$15 per share) [Hull §10.1, p. 213].
  - Net profit: \\(\$1,500 - \$500 = \$1,000\\) [Hull §10.1, p. 213].
- **Case C (Terminal stock price = \$120, per-share profit in Figure 10.1):**
  - Gain on exercise: \\(\$120 - \$100 = \$20\\) per share; net profit = \\(\$20 - \$5 = \$15\\) per share [Hull §10.1, p. 214].
- **Case D (Terminal stock price = \$102):**
  - Gain on exercise: \\(\$102 - \$100 = \$2\\) per share [Hull §10.1, p. 214].
  - Overall net loss: \\(\$2 - \$5 = -\$3\\) per share (versus \\(-\$5\\) per share if not exercised) [Hull §10.1, p. 214].
- **Exercise rule at expiration:** Always exercise a call option at expiration if the stock price is above the strike price [Hull §10.1, p. 214].

**Worked Example 2 — European Put Option (Figure 10.2) [Hull §10.1, p. 214]:**
- **Inputs:** Strike price = \$70; current stock price = \$65; time to expiration = 3 months; option price = \$7 per share; contract size = 100 shares [Hull §10.1, p. 214].
- **Initial investment:** \\(100 \times \$7 = \$700\\) [Hull §10.1, p. 214].
- **Case A (Terminal stock price = \$55):**
  - Gain on exercise (ignoring transaction costs): \\(100 \times (\$70 - \$55) = \$1,500\\) (\$15 per share) [Hull §10.1, p. 214].
  - Net profit: \\(\$1,500 - \$700 = \$800\\) [Hull §10.1, p. 214].
- **Case B (Terminal stock price > \$70):** Option expires worthless; net loss = \\(-\$700\\) (or \\(-\$7\\) per share) [Hull §10.1, p. 214].

### 5. Terms, acronyms, symbols and units defined
- **Call option** — A contract giving the holder the right to buy an asset by a certain date for a certain price [Hull §10.1, p. 213] — no unit.
- **Put option** — A contract giving the holder the right to sell an asset by a certain date for a certain price [Hull §10.1, p. 213] — no unit.
- **Expiration date (maturity date)** — The date specified in the option contract [Hull §10.1, p. 213] — calendar date / time (e.g., months).
- **Exercise price (strike price)** — The price specified in the option contract at which the asset can be bought or sold [Hull §10.1, p. 213] — currency per unit of asset (e.g., \$ per share).
- **American option** — An option that can be exercised at any time up to the expiration date [Hull §10.1, p. 213] — no unit.
- **European option** — An option that can be exercised only on the expiration date itself [Hull §10.1, p. 213] — no unit.

### 6. Common misconception and correction
- **Misconception:** An option holder should only exercise an option at expiration if doing so yields a positive overall profit after subtracting the option's purchase price.
- **Correction:** Once you have bought the option, its purchase price is already spent; at expiration, you should exercise whenever the option's exercise gain is positive (stock price above strike for a call, or below strike for a put), because recovering even \$2 on a \$5 option reduces your net loss from \$5 to \$3 [Hull §10.1, p. 214].

### 7. Connections
- **Backward:** Builds on the introductory overview of calls, puts, American/European exercise, and how options differ from forward and futures contracts in Chapter 1 [Hull §1.5, pp. 8–11; §10 intro, p. 213; §10.1, p. 213].
- **Forward:** Early exercise of American options is analyzed rigorously in Chapter 11 [Hull §10.1, p. 215; §11.5–11.6, pp. 245–249], and single-option profit profiles serve as the building blocks for Chapter 12's multi-asset trading strategies [Hull §12 intro, p. 254].

### 8. Retrieval check
1. **Question:** You buy a European call option with a strike price of \$100 for \$5 per share, and at expiration the stock price is \$102. Should you exercise the option, and what is your net profit or loss per share (ignoring transaction costs and the time value of money)?
   **Answer:** Yes, you should exercise the option; exercising yields a gain of \$2 per share (\$102 − \$100), resulting in an overall net loss of \$3 per share after accounting for the \$5 option cost, which is better than the \$5 loss if you did not exercise [Hull §10.1, p. 214].
2. **Question:** What is the difference between an American option and a European option, and does the distinction depend on where the option is traded?
   **Answer:** An American option can be exercised at any time up to the expiration date, whereas a European option can be exercised only on the expiration date itself; the distinction has nothing to do with geographical location [Hull §10.1, p. 213].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th ed., Chapter 10 introduction and §10.1, pp. 213–215 (including Figures 10.1 and 10.2).
- **Printed numbers copied:**
  - Call example (p. 213–214): strike price `$100`, `100` shares, current stock price `$98`, expiration `4` months, option price `$5` per share, initial investment `$500`; terminal stock price `$115`, gain `$15` per share / `$1,500`, net profit `$1,000`; terminal stock price `$120` (Figure 10.1), profit `$15` per share; terminal stock price `$102`, gain `$2`, overall loss `$3` vs. `$5` if not exercised.
  - Put example (p. 214, Figure 10.2): strike price `$70`, `100` shares, current stock price `$65`, expiration `3` months, option price `$7` per share, initial investment `$700`; terminal stock price `$55`, gain `$15` per share / `$1,500`, net profit `$800`; terminal stock price `>$70`, loss `$700`.

---

## 10.2 Option positions

### 1. Likely beginner question or confusion
If I sell an option instead of buying one, what am I actually agreeing to—and what is the difference between an option's "payoff" and its "profit"?

### 2. Plain-language explanation
Every option contract has two sides [Hull §10.2, p. 215]:
- The **long position** is the investor who **bought** the option [Hull §10.2, p. 215].
- The **short position** is the investor who **sold** (or **wrote**) the option [Hull §10.2, p. 215].

Because there are two types of options (calls and puts) and two sides (long and short), there are **four** possible option positions: (1) long call, (2) long put, (3) short call, and (4) short put [Hull §10.2, p. 215].

When you write an option, you receive cash up front, but you take on potential liabilities later because the buyer decides whether to exercise [Hull §10.2, p. 215]. Whatever the buyer gains or loses at expiration, the writer's profit or loss is the exact **reverse** [Hull §10.2, p. 215]. To analyze options cleanly, we often separate **payoff** (the cash value at expiration, *excluding* the initial cost of the option) from **profit** (which includes the initial cost) [Hull §10 intro, p. 213; §10.2, p. 215].

### 3. Concrete intuitive example
**Writing a European Call Option (Figure 10.3) [Hull §10.2, p. 215]:**
Consider the mirror image of the call buyer from Section 10.1: you write a European call on one share with a strike price of \$100 and receive \$5 up front [Hull §10.2, p. 215].
- If the stock finishes at or below \$100, the buyer walks away, and you keep the \$5 as your profit [Hull §10.2, p. 215].
- If the stock finishes above \$100 (for example, at \$120), the buyer exercises, forcing you to sell for \$100 a share worth \$120—a \$20 loss on exercise, or a \$15 net loss after keeping the \$5 up-front price (the exact reverse of Figure 10.1) [Hull §10.1, p. 214; §10.2, p. 215].

**Writing a European Put Option (Figure 10.4) [Hull §10.2, p. 216]:**
Consider the mirror image of the put buyer from Section 10.1: you write a European put on one share with a strike price of \$70 and receive \$7 up front [Hull §10.2, p. 216].
- If the stock finishes at or above \$70, the buyer does not exercise, and you keep the \$7 profit [Hull §10.2, p. 216].
- If the stock finishes below \$70 (for example, at \$55), the buyer exercises, forcing you to buy for \$70 a share worth only \$55—a \$15 loss on exercise, or an \$8 net loss after keeping the \$7 up-front price [Hull §10.1, p. 214; §10.2, pp. 215–216].

### 4. Step-by-step mechanics, formulas and calculations
*(Note: The four payoff formulas below are unnumbered in the book [Hull §10.2, pp. 215–216].)*

1. **Long position in a European call option** (exercised if \\(S_T > K\\), not exercised if \\(S_T \le K\\); Figure 10.5a) [Hull §10.2, pp. 215–216]:
```latex
\text{Payoff} = \max(S_T - K, 0)
```
Where: \\(S_T\\) is the final price of the underlying asset at maturity (currency per unit of asset, e.g., \\(per share);\\)K\\(is the strike price (currency per unit of asset, e.g.,\\) per share) [Hull §10.2, p. 215].

2. **Short position in a European call option** (Figure 10.5b) [Hull §10.2, p. 216]:
```latex
\text{Payoff} = -\max(S_T - K, 0) = \min(K - S_T, 0)
```
Where: \\(S_T\\) is the final price of the underlying asset at maturity (currency per unit of asset); \\(K\\) is the strike price (currency per unit of asset) [Hull §10.2, pp. 215–216].

3. **Long position in a European put option** (Figure 10.5c) [Hull §10.2, p. 216]:
```latex
\text{Payoff} = \max(K - S_T, 0)
```
Where: \\(S_T\\) is the final price of the underlying asset at maturity (currency per unit of asset); \\(K\\) is the strike price (currency per unit of asset) [Hull §10.2, pp. 215–216].

4. **Short position in a European put option** (Figure 10.5d) [Hull §10.2, p. 216]:
```latex
\text{Payoff} = -\max(K - S_T, 0) = \min(S_T - K, 0)
```
Where: \\(S_T\\) is the final price of the underlying asset at maturity (currency per unit of asset); \\(K\\) is the strike price (currency per unit of asset) [Hull §10.2, pp. 215–216].

### 5. Terms, acronyms, symbols and units defined
- **Long position** — The side of an option contract held by the investor who has bought the option [Hull §10.2, p. 215] — no unit.
- **Short position** — The side of an option contract held by the investor who has sold (or written) the option [Hull §10.2, p. 215] — no unit.
- **Writing an option** — Selling an option contract; the writer receives cash up front and faces potential liabilities later [Hull §10.2, p. 215] — no unit.
- **Payoff** — The value of a European option at maturity to its holder (or writer), excluding the initial cost of the option [Hull §10.2, p. 215] — currency per unit of asset (or total currency).
- **\\(K\\)** — Strike price of the option [Hull §10.2, p. 215] — currency per unit of asset.
- **\\(S_T\\)** — Final price of the underlying asset at option maturity [Hull §10.2, p. 215] — currency per unit of asset.

### 6. Common misconception and correction
- **Misconception:** Selling a call option and buying a put option are essentially the same position because both benefit when the stock price falls.
- **Correction:** A short call writer receives cash up front and has a capped maximum gain (the option price received) with potential unlimited losses if the stock rises, whereas a long put buyer pays cash up front, has a loss capped at the option price, and gains as the stock falls [Hull §10.1, p. 214; §10.2, pp. 215–216; Problem 10.15, p. 231].

### 7. Connections
- **Backward:** Extends the buyer's profit diagrams from §10.1 (Figures 10.1–10.2) and the four market-participant categories introduced in Chapter 1 [Hull §1.5, p. 10; §10.1, pp. 213–214; §10.2, p. 215].
- **Forward:** Why option writers must post margin is explained in §10.7 [Hull §10.7, pp. 224–226], and the four payoff functions \\(\max(S_T - K, 0)\\), \\(\min(K - S_T, 0)\\), \\(\max(K - S_T, 0)\\), and \\(\min(S_T - K, 0)\\) are used throughout Chapter 11 (bounds and put–call parity) and Chapter 12 (spreads and combinations) [Hull §11.3–11.4, pp. 238–244; §12.2–12.4, pp. 256–268].

### 8. Retrieval check
1. **Question:** What are the four types of option positions, and how does the payoff of a short European put relate to that of a long European put?
   **Answer:** The four positions are long call, long put, short call, and short put; the short European put payoff is \\(-\max(K - S_T, 0) = \min(S_T - K, 0)\\), which is the exact negative of the long European put payoff \\(\max(K - S_T, 0)\\) [Hull §10.2, pp. 215–216].
2. **Question:** How does an option's *payoff* differ from its *profit* as defined in Section 10.2?
   **Answer:** An option's payoff does not include the initial cost of the option, whereas profit (as plotted in Chapter 10) is the final payoff minus the initial cost [Hull §10 intro, p. 213; §10.2, p. 215].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th ed., §10.2, pp. 215–216 (including Figures 10.3, 10.4, and 10.5).
- **Printed numbers copied:**
  - Figure 10.3 (p. 215): option price `$5`; strike price `$100` (axis values `-30` to `5` profit, `70` to `130` terminal stock price).
  - Figure 10.4 (p. 216): option price `$7`; strike price `$70` (axis values `-30` to `7` profit, `40` to `100` terminal stock price).
  - Four payoff formulas (pp. 215–216): unnumbered; `max(S_T - K, 0)`, `-max(S_T - K, 0) = min(K - S_T, 0)`, `max(K - S_T, 0)`, `-max(K - S_T, 0) = min(S_T - K, 0)`.

## 10.3 Underlying assets

### 1. Likely beginner question or confusion
If I exercise a stock option, I buy or sell 100 shares of stock—but what happens if I exercise an option on a stock index like the S&P 500? Do I actually have to buy or deliver 500 different stocks?

### 2. Plain-language explanation
Options are not limited to individual company shares. Exchanges and dealers trade options on four main categories of underlying assets [Hull §10.3, p. 217]:

1. **Stock options:** Most stock options trade on organized exchanges such as the Chicago Board Options Exchange (CBOE), NYSE Euronext, the International Securities Exchange (ISE), and the Boston Options Exchange (BOX) [Hull §10.3, pp. 217–218]. One contract covers **100 shares**, which matches the standard 100-share trading lot used in stock markets [Hull §10.3, p. 217].
2. **Foreign currency options:** Most currency options trade in the **over-the-counter (OTC)** market (directly between institutions and clients), though exchanges like NASDAQ OMX (which acquired the Philadelphia Stock Exchange in 2008) also list European-style currency options [Hull §10.3, p. 218]. On NASDAQ OMX, one contract is for **10,000 units** of the foreign currency (or **1,000,000 units** for the Japanese yen) priced in US dollars [Hull §10.3, p. 218].
3. **Index options:** These are options on stock market indices—such as the S&P 500 (SPX), S&P 100 (OEX), Nasdaq-100 (NDX), and Dow Jones Industrial Index (DJX) on the CBOE [Hull §10.3, p. 218]. Most index options are European (with OEX being a notable American exception), and one contract is usually **100 times the index** [Hull §10.3, p. 218]. Crucially, you never deliver a basket of 100 or 500 stocks; **settlement is always in cash** [Hull §10.3, p. 218].
4. **Futures options:** Exchanges that trade a futures contract often also trade **American options** on that futures contract [Hull §10.3, p. 218]. A futures option normally expires a short time before trading ends in the underlying futures contract [Hull §10.3, p. 218].

### 3. Concrete intuitive example
**Cash Settlement on a Stock Index Call Option (Book Example):**
Suppose you hold one call option contract on a stock index with a strike price of 980, and you exercise it when the index stands at 992 [Hull §10.3, p. 218]. Instead of receiving a basket of stocks, the option writer simply pays you cash equal to 100 times the difference between the index level and the strike price: \\((992 - 980) \times 100 = \$1,200\\) [Hull §10.3, p. 218].

### 4. Step-by-step mechanics, formulas and calculations
*(Note: Section 10.3 contains no numbered equations [Hull §10.3, pp. 217–218].)*

**Index Option Cash Settlement Calculation [Hull §10.3, p. 218]:**
- **Inputs:** 1 call contract (multiplier = 100); strike price = 980; index value at exercise = 992 [Hull §10.3, p. 218].
- **Formula:**
```latex
\text{Cash Payoff} = (S - K) \times 100
```
Where: \\(S\\) is the index value at exercise (index points); \\(K\\) is the strike price (index points); \\(100\\) is the contract multiplier (\$ per index point) [Hull §10.3, p. 218].
- **Arithmetic step:** \\((992 - 980) \times 100 = 12 \times 100 = \$1,200\\) [Hull §10.3, p. 218].

**Futures Option Gain on Exercise [Hull §10.3, p. 218]:**
- **Call futures option:** Holder's gain = excess of the futures price over the strike price [Hull §10.3, p. 218].
- **Put futures option:** Holder's gain = excess of the strike price over the futures price [Hull §10.3, p. 218].

### 5. Terms, acronyms, symbols and units defined
- **CBOE** — Chicago Board Options Exchange, a major US options exchange [Hull §10.3, p. 217] — no unit.
- **NASDAQ OMX** — Exchange (which acquired the Philadelphia Stock Exchange in 2008) that trades European-style foreign currency options in the US [Hull §10.3, p. 218] — no unit.
- **SPX / OEX / NDX / DJX** — Ticker symbols for exchange-traded CBOE index options on the S&P 500, S&P 100, Nasdaq-100, and Dow Jones Industrial Index, respectively [Hull §10.3, p. 218] — index points.
- **Cash settlement** — Settling an exercised option by paying the cash difference rather than delivering the underlying portfolio of assets [Hull §10.3, p. 218] — currency (e.g., \$).
- **Futures option** — An American option on a futures contract whose life normally ends shortly before trading expires in the underlying futures contract [Hull §10.3, p. 218] — no unit.

### 6. Common misconception and correction
- **Misconception:** All exchange-traded options require physical delivery of the underlying asset upon exercise, and all US exchange-traded index options are American-style.
- **Correction:** Index options are always settled in cash rather than by delivering the underlying portfolio of stocks, and most US exchange-traded index options (such as SPX, NDX, and DJX) are European-style—the OEX on the S&P 100 is an exception that is American-style [Hull §10.3, p. 218].

### 7. Connections
- **Backward:** Builds on the overview of stock, index, currency, and futures contracts in Chapters 1, 2, 3, and 5 [Hull §1.5, pp. 8–10; §2.1, p. 24; §3.5, pp. 62–63; §5.9–5.10, pp. 115–119; §10.3, pp. 217–218].
- **Forward:** Options on stock indices and foreign currencies are covered in detail in Chapter 17, and futures options are covered in Chapter 18 [Hull §10.3, p. 218; Ch. 17, pp. 367–382; Ch. 18, pp. 383–398].

### 8. Retrieval check
1. **Question:** How many units of foreign currency does one NASDAQ OMX currency option contract cover for most currencies versus for the Japanese yen?
   **Answer:** One contract covers 10,000 units of the foreign currency for most currencies, and 1,000,000 units in the case of the Japanese yen [Hull §10.3, p. 218].
2. **Question:** If an investor exercises one call option contract on a stock index with a strike price of 980 when the index is at 992, what does the writer deliver to the holder?
   **Answer:** The writer pays \\((992 - 980) \times 100 = \$1,200\\) in cash, because index options are always cash-settled [Hull §10.3, p. 218].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th ed., §10.3, pp. 217–218.
- **Printed numbers copied:**
  - Stock options (p. 217): `100` shares per contract; `2008` (NYSE Euronext acquired AMEX).
  - Foreign currency options (p. 218): `2008` (NASDAQ OMX acquired Philadelphia Stock Exchange); `10,000` units of foreign currency (`1,000,000` units for Japanese yen).
  - Index options (p. 218): `100` times the index; strike `980`, index `992`, `(992 - 980) * 100 = $1,200`.

---

## 10.4 Specification of stock options

### 1. Likely beginner question or confusion
If a company splits its stock 2-for-1 or pays a regular quarterly cash dividend, does my option contract change? And what does it mean when traders say an option is "in the money" or has "time value"?

### 2. Plain-language explanation
A standard US exchange-traded stock option is an **American-style** contract to buy or sell **100 shares**, and the exchange standardizes every detail so contracts can trade easily [Hull §10.4, p. 218]:

- **Expiration dates and cycles:** A stock option's precise expiration date is the **Saturday immediately following the third Friday** of the expiration month, while the last trading day is that **third Friday** (investors typically have until 4:30 p.m. Central Time on Friday to instruct their broker, and brokers have until 10:59 p.m. Saturday to file paperwork) [Hull §10.4, p. 218]. Each stock follows one of three quarterly cycles—**January** (Jan, Apr, Jul, Oct), **February** (Feb, May, Aug, Nov), or **March** (Mar, Jun, Sep, Dec)—and at any time, options trade for the current/near months plus the next two cycle months [Hull §10.4, p. 219]. Longer-term **LEAPS** (long-term equity anticipation securities) extend up to **39 months** and always expire in January [Hull §10.4, p. 219].
- **Strike prices:** Exchanges space strike prices **\$2.50**, **\$5**, or **\$10** apart depending on the stock's price level, starting with two or three strikes nearest the current stock price and adding new strikes if the stock moves outside that range [Hull §10.4, p. 219].
- **Classes, series, moneyness, and value:** All calls (or all puts) on a stock form an **option class**, while a single specific contract (same class, strike, and expiration) is an **option series** [Hull §10.4, pp. 219–220]. An option is **in the money** if exercising it today would yield a positive cash flow, **at the money** if the stock price equals the strike price, and **out of the money** if exercising today would lose money [Hull §10.4, p. 220]. An option's total price equals its **intrinsic value** (what you would get from exercising immediately) plus its **time value** (the extra value from waiting) [Hull §10.4, p. 220].
- **Nonstandard exchange products:** To compete with OTC markets, the CBOE offers **FLEX options** (custom strike, expiration, or European exercise, subject to a minimum size such as 100 contracts), **ETF options**, **Weeklys** (created Thursday, expire Friday of the next week), **binary options** (fixed \$100 payoff if the strike is reached), **credit event binary options (CEBOs)**, and **DOOM options** (deep-out-of-the-money puts that protect against a price plunge) [Hull §10.4, pp. 220–221].
- **Dividends, splits, and limits:** Exchange-traded options are **not** adjusted for regular cash dividends (though the OCC occasionally adjusts for very large cash dividends exceeding 10% of the stock price) [Hull §10.4, pp. 221–222]. However, they **are** adjusted for **stock splits**, **stock dividends**, and **rights issues** so that neither the buyer nor the writer is made better or worse off [Hull §10.4, pp. 221–222]. Exchanges also set **position limits** (maximum contracts held on one side of the market) and **exercise limits** (maximum contracts exercised in any five consecutive business days) to prevent undue market influence [Hull §10.4, p. 222].

### 3. Concrete intuitive example
**Strike Price Spacing and New Strikes (Book Example):**
Suppose a stock is trading at \$84 when trading begins in October options [Hull §10.4, p. 219]. Because \$84 falls between \$25 and \$200, the exchange uses \$5 spacing and initially lists calls and puts with strikes of \$80, \$85, and \$90 [Hull §10.4, p. 219]. If the stock later rises above \$90, the exchange likely introduces a \$95 strike; if it falls below \$80, it likely introduces a \$75 strike [Hull §10.4, p. 219].

**Stock Split Adjustment (Example 10.1):**
Suppose you hold a call option to buy 100 shares at \$30 per share, and the company announces a 2-for-1 stock split (cutting the share price in half while doubling the number of shares) [Hull §10.4, p. 221]. To keep your economic position unchanged, the exchange adjusts your contract so you now have the right to buy **200 shares** at **\$15 per share** [Hull §10.4, p. 221].

### 4. Step-by-step mechanics, formulas and calculations
*(Note: The intrinsic value and moneyness formulas below are unnumbered in the book [Hull §10.4, p. 220].)*

**1. Expiration Cycle Rules [Hull §10.4, p. 219]:**
- **If the current month's expiration date has NOT passed:** options trade for the current month, the following month, and the next two months in the cycle [Hull §10.4, p. 219].
- **If the current month's expiration date HAS passed:** options trade for the next month, the next-but-one month, and the next two months in the cycle [Hull §10.4, p. 219].
- **IBM Example (January cycle: Jan, Apr, Jul, Oct) [Hull §10.4, p. 219]:**
  - Beginning of January: Jan, Feb, Apr, Jul [Hull §10.4, p. 219].
  - End of January: Feb, Mar, Apr, Jul [Hull §10.4, p. 219].
  - Beginning of May: May, Jun, Jul, Oct [Hull §10.4, p. 219].

**2. Strike Price Spacing Rules [Hull §10.4, p. 219]:**
- Stock price between \$5 and \$25: **\$2.50** apart [Hull §10.4, p. 219].
- Stock price between \$25 and \$200: **\$5** apart [Hull §10.4, p. 219].
- Stock price above \$200: **\$10** apart [Hull §10.4, p. 219].

**3. Moneyness and Intrinsic Value [Hull §10.4, p. 220]:**
- **Call option:** in the money when \\(S > K\\); at the money when \\(S = K\\); out of the money when \\(S < K\\) [Hull §10.4, p. 220].
```latex
\text{Intrinsic Value (Call)} = \max(S - K, 0)
```
- **Put option:** in the money when \\(S < K\\); at the money when \\(S = K\\); out of the money when \\(S > K\\) [Hull §10.4, p. 220].
```latex
\text{Intrinsic Value (Put)} = \max(K - S, 0)
```
Where: \\(S\\) is the current stock price (currency per share, e.g., \$); \\(K\\) is the strike price (currency per share, e.g., \$) [Hull §10.4, p. 220].
- **Total option value:**
```latex
\text{Option Value} = \text{Intrinsic Value} + \text{Time Value}
```
Where: \\(\text{Intrinsic Value}\\) is the immediate-exercise value (currency per share); \\(\text{Time Value}\\) is the additional value from waiting rather than exercising immediately (currency per share) [Hull §10.4, p. 220].

**4. Stock Split & Stock Dividend Adjustment Rules [Hull §10.4, pp. 221–222]:**
For an \\(n\\)-for-\\(m\\) stock split, the stock price is expected to drop to \\(\frac{m}{n}\\) of its previous value, so:
- New strike price \\(= \frac{m}{n} \times \text{Old strike price}\\) [Hull §10.4, p. 221].
- New shares per contract \\(= \frac{n}{m} \times \text{Old shares per contract}\\) [Hull §10.4, p. 221].
- **Example 10.1 (2-for-1 stock split) [Hull §10.4, p. 221]:**
  - Inputs: Call on 100 shares, strike = \$30, 2-for-1 split (\\(n = 2, m = 1\\)) [Hull §10.4, p. 221].
  - New shares: \\(100 \times \frac{2}{1} = 200\\) shares; new strike: \\(\$30 \times \frac{1}{2} = \$15\\) per share [Hull §10.4, p. 221].
- **Example 10.2 (25% stock dividend) [Hull §10.4, p. 222]:**
  - Inputs: Put on 100 shares, strike = \$15, 25% stock dividend (equivalent to a 5-for-4 stock split, \\(n = 5, m = 4\\)) [Hull §10.4, p. 222].
  - New shares: \\(100 \times \frac{5}{4} = 125\\) shares; new strike: \\(\$15 \times \frac{4}{5} = \$12\\) per share [Hull §10.4, p. 222].
- **Business Snapshot 10.1 (Gucci Group's Large Dividend) [Hull §10.4, p. 222]:**
  - Inputs: May 28, 2003 cash dividend of 13.50 euros (approximately \$15.88 per share, ~16% of share price), approved July 16, 2003 [Hull §10.4, p. 222].
  - Adjustment: Call holder pays \\(100 \times K\\) on exercise and receives \$1,588 cash + 100 shares; put holder receives \\(100 \times K\\) and delivers \$1,588 cash + 100 shares (effectively reducing strike by \$15.88) [Hull §10.4, p. 222].

### 5. Terms, acronyms, symbols and units defined
- **LEAPS** — Long-term equity anticipation securities; stock options with expiration dates up to 39 months into the future (always expiring in January) [Hull §10.4, p. 219] — time (months).
- **Option class** — All options of the same type (calls or puts) on a particular stock [Hull §10.4, p. 219] — no unit.
- **Option series** — All options of a given class with the same expiration date and strike price [Hull §10.4, p. 220] — no unit.
- **In the money / At the money / Out of the money** — Moneyness states: for a call, \\(S > K\\), \\(S = K\\), \\(S < K\\); for a put, \\(S < K\\), \\(S = K\\), \\(S > K\\) [Hull §10.4, p. 220] — no unit.
- **Intrinsic value** — Value of an option if it had to be exercised immediately: \\(\max(S - K, 0)\\) for a call and \\(\max(K - S, 0)\\) for a put [Hull §10.4, p. 220] — currency per share (e.g., \$).
- **Time value** — The portion of an option's total value above its intrinsic value, reflecting the benefit of waiting rather than exercising immediately [Hull §10.4, p. 220] — currency per share (e.g., \$).
- **FLEX option** — Flexible exchange-traded option on equities or equity indices where traders agree to nonstandard strike prices, expiration dates, or European exercise (minimum trade size applies, e.g., 100 contracts) [Hull §10.4, p. 220] — no unit.
- **ETF** — Exchange-traded fund; traded like stocks to track the value of underlying fund assets [Hull §10.4, p. 220] — no unit.
- **Weeklys** — Options created on a Thursday that expire on Friday of the following week [Hull §10.4, p. 220] — no unit.
- **Binary option** — Option providing a fixed payoff (\$100) if the strike price is reached at expiry [Hull §10.4, p. 221] — currency (\$).
- **CEBO** — Credit event binary option; provides a fixed payoff if a reference entity suffers a credit event (bankruptcy, failure to pay interest/principal, or debt restructuring) by its December maturity date [Hull §10.4, p. 221] — no unit.
- **DOOM option** — Deep-out-of-the-money put option that costs very little and pays off only if the underlying asset price plunges [Hull §10.4, p. 221] — no unit.
- **Stock split / Stock dividend** — Corporate actions increasing share count without changing company assets or earning power; an \\(n\\)-for-\\(m\\) split reduces the strike price to \\(m/n\\) and increases shares per contract to \\(n/m\\) [Hull §10.4, pp. 221–222] — ratio / percentage.
- **Position limit / Exercise limit** — Maximum contracts an investor (or group) can hold on one side of the market (long calls + short puts, or short calls + long puts) / exercise in any 5 consecutive business days [Hull §10.4, p. 222] — number of contracts.

### 6. Common misconception and correction
- **Misconception:** Whenever a company pays a dividend, the exchange reduces the strike price of stock options on that company by the dividend amount.
- **Correction:** Exchange-traded stock options are **not** usually adjusted for regular cash dividends; adjustments are made for stock splits, stock dividends, rights issues, and only occasionally for unusually large cash dividends (typically more than 10% of the stock price) [Hull §10.4, pp. 221–222].

### 7. Connections
- **Backward:** Builds on credit default swaps (Section 7.12) to explain CEBOs and DOOM options, and on the expiration/strike conventions introduced in Section 10.1 [Hull §7.12, p. 176; §10.1, p. 213; §10.4, p. 221].
- **Forward:** Intrinsic value and time value lead directly into Chapter 11's price bounds and early-exercise rules [Hull §11.3, §11.5–11.6, pp. 238–249], trader moneyness conventions in Section 20.4 [Hull §10.4, p. 220 n.1], credit derivatives in Chapter 25, and binary options in Chapter 26 [Hull §10.4, p. 221; Ch. 25, pp. 571–597; §26.10, pp. 606–607].

### 8. Retrieval check
1. **Question:** A trader holds a put option contract to sell 100 shares of a stock at a strike price of \$15, and the company declares a 25% stock dividend. What are the adjusted contract terms?
   **Answer:** A 25% stock dividend is equivalent to a 5-for-4 stock split, so the contract is adjusted to give the holder the right to sell **125 shares** at a strike price of **\$12** per share [Hull §10.4, p. 222].
2. **Question:** For position-limit purposes, which two option positions are considered to be on the *same* side of the market as a long call?
   **Answer:** Long calls and **short puts** are considered to be on the same side of the market (while short calls and long puts are on the other side) [Hull §10.4, p. 222].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th ed., §10.4, pp. 218–222 (including Business Snapshot 10.1 and Examples 10.1–10.2).
- **Printed numbers copied:**
  - Expiration/trading times (p. 218): `100` shares; `4:30 p.m.` Central Time Friday; `10:59 p.m.` Saturday.
  - LEAPS (p. 219): up to `39` months.
  - Strike spacing (p. 219): `$2.50` (`$5` to `$25`), `$5` (`$25` to `$200`), `$10` (`>$200`); example stock `$84`, strikes `$80`, `$85`, `$90`, `$95`, `$75`.
  - Terminology example (p. 219–220): `4` expiration dates, `5` strike prices, `40` contracts; `IBM 200 October 2014` calls.
  - FLEX & Binary (p. 220–221): minimum size `100` contracts; binary payoff `$100`, strike `$50`.
  - Splits & dividends (pp. 221–222): `3-for-1` split; Example 10.1 (`100` shares, `$30` strike, `2-for-1` split -> `200` shares, `$15` strike); `20%` stock dividend (`1` per `5`, `6-for-5` split); Example 10.2 (`100` shares, `$15` strike, `25%` stock dividend, `5-for-4` split -> `125` shares, `$12` strike); Business Snapshot 10.1 (`>10%` threshold; Gucci `13.50` euros / `~$15.88`, `~16%`, May 28, 2003 / July 16, 2003, `$1,588` cash; Daimler-Benz March 10, 1998, `~12%`).
  - Position/exercise limits (p. 222): `5` consecutive business days; `250,000`, `200,000`, `75,000`, `50,000`, `25,000` contracts.

## 10.5 Trading

### 1. Likely beginner question or confusion
When I buy or sell an option on an exchange, do I have to wait for another everyday investor who happens to want the exact opposite trade at that exact moment—and if I later sell my option to close out my trade, does the total number of options in the market always go down?

### 2. Plain-language explanation
In the past, options exchanges used large trading floors where people met in person to shout and use hand signals, but today most derivatives exchanges are **fully electronic** [Hull §1.1, p. 3; §10.5, p. 223]. The International Securities Exchange (ISE) launched the first all-electronic US equity options market in May 2000, and at the Chicago Board Options Exchange (CBOE), more than **95%** of orders are handled electronically (with the rest being mostly large or complex institutional trades) [Hull §10.5, p. 223].

To make sure you never have to wait around for another regular investor to take the other side of your trade, most options exchanges use **market makers** [Hull §10.5, p. 223]. A market maker is a trader who, when asked, quotes two prices for an option without knowing whether you want to buy or sell [Hull §10.5, p. 223]:
- The **bid** price: the price at which the market maker is willing to **buy** the option [Hull §10.5, p. 223].
- The **offer** (or **asked**) price: the price at which the market maker is willing to **sell** the option [Hull §10.5, p. 223].

The offer price is always higher than the bid price, and the gap between them is the **bid–offer spread** [Hull §10.5, p. 223]. Market makers add **liquidity** so orders execute without delay, and they earn their profit from this spread while hedging their own risk [Hull §10.5, p. 223]. To keep spreads reasonable, the exchange sets upper limits on how wide the bid–offer spread can be [Hull §10.5, p. 223].

Just like in futures markets, you do not have to hold an option until expiration [Hull §10.5, p. 223]. If you bought an option, you can close out your position by placing an **offsetting order** to sell the same number of options; if you wrote an option, you can close out by buying the same number of options [Hull §10.5, p. 223]. Depending on whether the buyer and seller are opening new positions or closing existing ones, a trade can cause **open interest** (the total number of contracts outstanding) to rise by 1, stay the same, or fall by 1 [Hull §2.6, p. 37; §10.5, p. 223].

### 3. Concrete intuitive example
**HYPOTHETICAL — Market Maker Quotes and Open Interest:**
Suppose you ask for a quote on an option currently trading around \$6.00, and a market maker quotes a bid of \$5.80 and an offer of \$6.10 (a \$0.30 bid–offer spread, which is within an exchange's \$0.50 maximum spread for options priced between \$0.50 and \$10) [Hull §10.5, p. 223].
- If you want to **buy**, you pay the market maker's offer of \$6.10 [Hull §10.5, p. 223].
- If you want to **sell**, you receive the market maker's bid of \$5.80 [Hull §10.5, p. 223].
Now suppose you bought 1 call contract (opening a new long position) from another trader who was also opening a new short position: **open interest increases by 1** [Hull §10.5, p. 223]. If you later close your position by selling 1 contract to a new buyer who is opening a long position, **open interest stays the same**; if you sell it to someone who is closing an existing short position, **open interest decreases by 1** [Hull §10.5, p. 223].

### 4. Step-by-step mechanics, formulas and calculations
*(Note: Section 10.5 contains no numbered equations or worked numerical examples [Hull §10.5, p. 223].)*

**1. Bid–Offer Spread (unnumbered definition) [Hull §10.5, p. 223]:**
```latex
\text{Bid--Offer Spread} = \text{Offer Price} - \text{Bid Price}
```
Where: \\(\text{Offer Price}\\) (also called asked price) is the price at which the market maker is prepared to sell the option (\$ per share); \\(\text{Bid Price}\\) is the price at which the market maker is prepared to buy the option (\$ per share) [Hull §10.5, p. 223].

**2. Exchange Upper Limits on the Bid–Offer Spread (Illustrative Exchange Schedule) [Hull §10.5, p. 223]:**
- Option price \\(< \$0.50\\): maximum spread \\(= \$0.25\\) [Hull §10.5, p. 223].
- Option price between \\(\$0.50\\) and \\(\$10\\): maximum spread \\(= \$0.50\\) [Hull §10.5, p. 223].
- Option price between \\(\$10\\) and \\(\$20\\): maximum spread \\(= \$0.75\\) [Hull §10.5, p. 223].
- Option price \\(> \$20\\): maximum spread \\(= \$1\\) [Hull §10.5, p. 223].

**3. Impact of an Option Trade on Open Interest [Hull §10.5, p. 223]:**
- Neither investor is closing an existing position \\(\rightarrow\\) open interest **increases by 1 contract** [Hull §10.5, p. 223].
- One investor is closing an existing position and the other is not \\(\rightarrow\\) open interest **stays the same** [Hull §10.5, p. 223].
- Both investors are closing existing positions \\(\rightarrow\\) open interest **goes down by 1 contract** [Hull §10.5, p. 223].

### 5. Terms, acronyms, symbols and units defined
- **Electronic trading** — A trading system where traders enter desired trades at a keyboard and a computer matches buyers and sellers rather than traders physically meeting on a trading floor [Hull §1.1, p. 3; §10.5, p. 223] — no unit.
- **Market maker** — An individual on an exchange who, when asked, quotes both a bid price and an offer price on an option without knowing whether the requester wants to buy or sell, thereby adding liquidity [Hull §10.5, p. 223] — no unit.
- **Bid price** — The price at which a market maker is prepared to buy an option [Hull §10.5, p. 223] — currency per share (e.g., \$).
- **Offer price (asked price)** — The price at which a market maker is prepared to sell an option [Hull §10.5, p. 223] — currency per share (e.g., \$).
- **Bid–offer spread** — The amount by which the market maker's offer price exceeds the bid price [Hull §10.5, p. 223] — currency per share (e.g., \$).
- **Offsetting order** — An opposite trade (selling the same number of previously purchased options, or buying the same number of previously written options) used to close out an existing position [Hull §10.5, p. 223] — number of contracts.
- **Open interest** — The total number of option contracts currently outstanding [Hull §2.6, p. 37; §10.5, p. 223] — number of contracts.

### 6. Common misconception and correction
- **Misconception:** A market maker quotes different prices depending on whether they think you are a buyer or a seller, and every time an option changes hands on the exchange, open interest increases by 1.
- **Correction:** When quoting bid and offer prices, the market maker does not know whether the trader who asked for the quote wants to buy or sell [Hull §10.5, p. 223]. Furthermore, a trade increases open interest by 1 only if *neither* party is closing an existing position; if one party is closing, open interest is unchanged, and if both are closing, open interest falls by 1 [Hull §10.5, p. 223].

### 7. Connections
- **Backward:** Builds on electronic trading from Chapter 1 [Hull §1.1, p. 3] and the mechanics of offsetting orders and open interest in futures markets from Chapter 2 [Hull §2.6, p. 37; §10.5, p. 223].
- **Forward:** How market makers hedge the risks of the options they buy and sell is covered in Chapter 19 (The Greek Letters) [Hull §10.5, p. 223; Ch. 19, pp. 399–421].

### 8. Retrieval check
1. **Question:** Suppose a trader closes out an existing long call position by selling one contract, and the buyer on the other side of the trade is opening a brand-new long call position. What happens to open interest?
   **Answer:** Open interest **stays the same**, because one investor is closing an existing position and the other is not [Hull §10.5, p. 223].
2. **Question:** According to the illustrative exchange rules in Section 10.5, what is the maximum bid–offer spread for an option priced at \$15?
   **Answer:** **\$0.75**, which applies to options priced between \$10 and \$20 [Hull §10.5, p. 223].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th ed., §10.5, p. 223 (with cross-references to §1.1, p. 3 and §2.6, p. 37).
- **Printed numbers copied:**
  - Electronic trading (p. 223): `May 2000` (ISE launch), `>95%` (orders at CBOE handled electronically).
  - Illustrative bid–offer spread limits (p. 223): `$0.25` (`<$0.50`), `$0.50` (`$0.50` to `$10`), `$0.75` (`$10` to `$20`), `$1` (`>$20`).
  - Open interest changes (p. 223): `+1`, unchanged, `-1`.

---

## 10.6 Commissions

### 1. Likely beginner question or confusion
If I buy an option and the stock moves in my favor, should I exercise the option to get the stock, or just sell the option back into the market? Does the broker's commission schedule make a difference?

### 2. Plain-language explanation
When you trade options through a broker, you can use the same **order types** as in futures markets—such as a **market order** (execute immediately at the best available price) or a **limit order** (execute only at your specified price or better) [Hull §2.8, p. 39; §10.6, p. 223].

Commissions for retail investors vary widely across brokers, with **discount brokers** generally charging less than **full-service brokers** [Hull §10.6, p. 223]. Many brokers charge a fixed dollar fee plus a percentage of the trade's dollar value, subject to per-contract minimums and maximums [Hull §10.6, p. 223]. You pay a commission when you open a position, and if you close it with an offsetting trade, you pay the commission again [Hull §10.6, p. 223].

If instead you **exercise** the option, you pay the same commission as if you had placed an order to buy or sell the underlying stock—which can be much larger than the commission to simply sell the option [Hull §10.6, pp. 223–224]. Because of this, the commission structure often nudges retail investors toward **selling** in-the-money options rather than exercising them [Hull §10.6, p. 224]. Finally, beyond explicit broker commissions, every trade carries a **hidden cost**: the market maker's **bid–offer spread**, because buyers pay the offer and sellers receive the bid rather than the midpoint "fair" price [Hull §10.6, p. 224].

### 3. Concrete intuitive example
**Exercising vs. Selling an Option (Book Example):**
Suppose you buy 1 call option contract (100 shares) with a strike price of \$50 when the stock is at \$49 [Hull §10.6, p. 223]. The option costs \$4.50 per share (\$450 total), and your discount broker's commission to buy or sell 1 contract is \$30 [Hull §10.6, p. 223]. Later, the stock rises to \$60, so your option is worth \$10 per share (\$1,000) [Hull §10.6, pp. 223–224]:
- **If you exercise the option and immediately sell the 100 shares:** Assuming a 0.75% stock commission on the exercise and another 0.75% commission on the stock sale, you pay \$90 in stock commissions on top of the initial \$30, for \$120 in total commissions and a net profit of **\$430** [Hull §10.6, pp. 223–224].
- **If you simply sell the option for \$10:** You pay only the \$30 option commission (instead of \$90 for exercising and selling the stock), **saving \$60** in commissions [Hull §10.6, p. 224].

### 4. Step-by-step mechanics, formulas and calculations
*(Note: Section 10.6 contains Table 10.1 and two worked calculations, with no numbered equations [Hull §10.6, pp. 223–224].)*

**Table 10.1 — Sample Commission Schedule for a Discount Broker [Hull §10.6, p. 223]:**

| Dollar amount of trade | Commission* |
| :--- | :--- |
| \\(< \$2,500\\) | \\(\$20 + 2\%\\) of dollar amount |
| \\(\$2,500\\) to \\(\$10,000\\) | \\(\$45 + 1\%\\) of dollar amount |
| \\(> \$10,000\\) | \\(\$120 + 0.25\%\\) of dollar amount |

*\*Maximum commission is \$30 per contract for the first five contracts plus \$20 per contract for each additional contract. Minimum commission is \$30 per contract for the first contract plus \$2 per contract for each additional contract [Hull §10.6, p. 223].*

**Worked Example 1 — Buying 8 Contracts Under Table 10.1 [Hull §10.6, p. 223]:**
- **Inputs:** Number of contracts \\(= 8\\) (100 shares each); option price \\(= \$3\\) per share [Hull §10.6, p. 223].
- **Dollar amount of trade:** \\(8 \times 100 \times \$3 = \$2,400\\) (which is \\(< \$2,500\\)) [Hull §10.6, p. 223].
- **Schedule calculation:**
```latex
\text{Commission} = \$20 + (0.02 \times \$2,400) = \$68
```
Where: \\(\$20\\) is the fixed fee for trades under \\(\$2,500\\) (\$); \\(0.02\\) is the \\(2\%\\) variable commission rate (dimensionless); \\(\$2,400\\) is the dollar amount of the trade (\$) [Hull §10.6, p. 223].
*(Check against Table 10.1 bounds: minimum is \\(\$30 + 7 \times \$2 = \$44\\) and maximum is \\(5 \times \$30 + 3 \times \$20 = \$210\\), so \\(\$68\\) applies [Hull §10.6, p. 223].)*

**Worked Example 2 — Exercising vs. Selling 1 Call Contract [Hull §10.6, pp. 223–224]:**
- **Inputs:** 1 call contract (100 shares); strike price \\(= \$50\\); initial stock price \\(= \$49\\); option price \\(= \$4.50\\); contract cost \\(= \$450\\); Table 10.1 commission for 1 contract \\(= \$30\\) (since both max and min for the first contract are \\(\$30\\)); final stock price \\(= \$60\\); stock commission rate \\(= 0.75\%\\) on exercise and \\(0.75\%\\) on sale [Hull §10.6, p. 223].
- **Additional commission on exercise and stock sale:**
```latex
\text{Additional Commission} = 2 \times 0.0075 \times \$60 \times 100 = \$90
```
Where: \\(2\\) is the number of stock transactions (exercise purchase and subsequent sale); \\(0.0075\\) is the \\(0.75\%\\) stock commission rate (dimensionless); \\(\$60\\) is the stock price at exercise (\$ per share); \\(100\\) is the number of shares per contract (shares) [Hull §10.6, pp. 223–224].
- **Total commission paid:** \\(\$30 + \$90 = \$120\\) [Hull §10.6, p. 224].
- **Net profit if exercised and sold:** \\(\$1,000 - \$450 - \$120 = \$430\\) [Hull §10.6, p. 224].
- **Commission saved by selling the option for \$10 instead of exercising:** \\(\$90 - \$30 = \$60\\) [Hull §10.6, p. 224].

**Worked Example 3 — Hidden Cost of the Bid–Offer Spread [Hull §10.6, p. 224]:**
- **Inputs:** Bid price \\(= \$4.00\\); offer price \\(= \$4.50\\); contract size \\(= 100\\) shares [Hull §10.6, p. 224].
- **Midpoint ("fair") price:** \\((\$4.00 + \$4.50) / 2 = \$4.25\\) [Hull §10.6, p. 224].
- **Implicit cost per option (to buyer and to seller):**
```latex
\text{Spread Cost per Option} = \$4.50 - \$4.25 = \$0.25
```
Where: \\(\$4.50\\) is the offer price paid by the buyer (\$ per share); \\(\$4.25\\) is the midpoint fair price (\$ per share) [Hull §10.6, p. 224].
- **Implicit cost per contract:** \\(\$0.25 \times 100 = \$25\\) per contract [Hull §10.6, p. 224].

### 5. Terms, acronyms, symbols and units defined
- **Market order** — An order to be executed immediately at the best price available in the market [Hull §2.8, p. 39; §10.6, p. 223] — no unit.
- **Limit order** — An order specifying the least favorable price at which the trade can be executed [Hull §10.6, p. 223] — currency per share (e.g., \$).
- **Discount broker / Full-service broker** — Broker categories for retail investors; discount brokers generally charge lower commissions than full-service brokers [Hull §10.6, p. 223] — no unit.
- **Hidden cost (bid–offer spread cost)** — The difference between the fair (midpoint) price of an option and the price paid (offer) or received (bid) under the market maker system [Hull §10.6, p. 224] — currency per share or per contract (\$).

### 6. Common misconception and correction
- **Misconception:** Broker commissions are the only transaction cost in options trading, and exercising an in-the-money option costs the same in commissions as selling it.
- **Correction:** The market maker's bid–offer spread is an additional hidden transaction cost (half the spread relative to the midpoint fair price) [Hull §10.6, p. 224]. Moreover, exercising an option incurs stock-trading commissions that can be substantially higher than the commission to sell the option, pushing retail investors toward selling rather than exercising [Hull §10.6, pp. 223–224].

### 7. Connections
- **Backward:** Relies on order types (market, limit, stop, etc.) from Section 2.8 [Hull §2.8, pp. 39–40; §10.6, p. 223] and the market maker bid–offer spread from Section 10.5 [Hull §10.5, p. 223; §10.6, p. 224].
- **Forward:** Transaction costs—defined as commissions plus the difference between the trade price and the bid–offer midpoint—reappear when evaluating option-hedging frequency and dealer rebalancing costs in Chapter 19 [Hull §19.4, p. 406; Glossary, p. 839].

### 8. Retrieval check
1. **Question:** Using Table 10.1, what is the commission on buying 8 option contracts when the option price is \$3?
   **Answer:** **\$68** (the dollar amount is \\(8 \times 100 \times \$3 = \$2,400\\), which falls in the \\(< \$2,500\\) tier: \\(\$20 + 0.02 \times \$2,400 = \$68\\), within the \\(\$44\\) minimum and \\(\$210\\) maximum) [Hull §10.6, p. 223].
2. **Question:** If an option's bid price is \$4.00 and its offer price is \$4.50, what is the hidden cost of the market maker's bid–offer spread per contract (100 shares) to a buyer?
   **Answer:** **\$25 per contract** (the midpoint fair price is \$4.25, so the buyer pays \\(\$4.50 - \$4.25 = \$0.25\\) per option, or \\(\$25\\) for 100 shares) [Hull §10.6, p. 224].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th ed., §10.6, pp. 223–224 (including Table 10.1).
- **Printed numbers copied:**
  - Table 10.1 (p. 223): `< $2,500` (`$20 + 2%`), `$2,500 to $10,000` (`$45 + 1%`), `> $10,000` (`$120 + 0.25%`); max `$30` per contract for first `5` contracts plus `$20` per additional contract; min `$30` per contract for first contract plus `$2` per additional contract.
  - 8-contract example (p. 223): `8` contracts, option price `$3`, `$20 + (0.02 * $2,400) = $68`.
  - Exercise vs. sell example (pp. 223–224): `1` call contract, strike `$50`, stock `$49`, option `$4.50`, cost `$450`, commission `$30`, final stock `$60`, `0.75%` exercise + `0.75%` sale (`2 * 0.0075 * $60 * 100 = $90`), total commission `$120`, net profit `$1,000 - $450 - $120 = $430`; selling option for `$10` saves `$60` (`$30` commission).
  - Hidden cost example (p. 224): bid `$4.00`, offer `$4.50`, fair price `$4.25`, cost `$0.25` per option or `$25` per contract.

## 10.7 Margin requirements

### 1. Likely beginner question or confusion
When I buy a stock, my broker lets me borrow part of the price—so why can't I borrow to buy a short-term call or put option? And if I *sell* (write) an option and collect cash up front, why do I have to deposit extra money into a margin account?

### 2. Plain-language explanation
In the United States, when you buy shares of stock, you can borrow up to **50%** of the purchase price from your broker—a practice called **buying on margin** [Hull §10.7, p. 224]. If the stock price drops so far that your loan is substantially more than 50% of the stock's current value, the broker issues a **margin call** asking for cash; if you do not deposit it, the broker sells the stock [Hull §10.7, p. 224].

Options work differently depending on whether you **buy** or **write** them:
- **Buying options:** If you buy a call or put with a maturity of **less than 9 months**, you must pay the full option price in cash [Hull §10.7, p. 224]. Options already pack substantial leverage, so borrowing to buy them would push leverage to an unacceptable level [Hull §10.7, p. 224]. For options with maturities **greater than 9 months**, you may borrow up to **25%** of the option value [Hull §10.7, p. 224].
- **Writing (selling) options:** When you write an option, you receive cash up front, but you take on potential obligations if the buyer exercises [Hull §10.2, p. 215; §10.7, pp. 224–225]. To make sure you will not default, both your broker and the exchange require you to hold funds in a **margin account** [Hull §10.7, pp. 224–225].

How much margin you must post depends on whether the written option is **naked** (not paired with an offsetting position in the underlying stock) or **covered** (for example, writing a call on shares you already own) [Hull §10.7, pp. 225–226]. Writing a **naked option** exposes you to large potential losses, so the CBOE sets strict margin formulas based on the option proceeds, a percentage of the underlying price (or strike price), and how far the option is out of the money [Hull §10.7, p. 225]. Writing a **covered call** is much safer—the worst outcome is having to sell shares you already own below market value—so **no margin is required on the written option itself**, though your borrowing limit on the underlying stock drops from \\(0.5S\\) to \\(0.5 \min(S, K)\\) [Hull §10.7, p. 226].

### 3. Concrete intuitive example
**Writing Naked Calls vs. Naked Puts (Example 10.3):**
Suppose you write **4 naked call option contracts** (covering 400 shares) when the stock is trading at **\$38**, the strike price is **\$40**, and the option sells for **\$5** per share [Hull §10.7, p. 225]. You collect \\(400 \times \$5 = \$2,000\\) in sale proceeds, which can count toward your margin account [Hull §10.7, pp. 225–226]. Because the stock (\$38) is \$2 below the strike (\$40), the call is **\$2 out of the money**, reducing the required margin to **\$4,240** [Hull §10.7, p. 225].

By contrast, if you had written **4 naked put contracts** with the same \$40 strike and \$5 price when the stock is at \$38, the put would already be **\$2 in the money** (so there is no out-of-the-money deduction), raising your initial margin requirement to **\$5,040** [Hull §10.7, p. 225]. Every day thereafter, your broker recalculates the margin requirement using the option's current market price; if your balance exceeds the requirement you can withdraw cash, and if it falls short you receive a margin call [Hull §10.7, p. 226].

### 4. Step-by-step mechanics, formulas and calculations
*(Note: The CBOE naked-option margin rules and covered-call borrowing formula below are unnumbered in the book [Hull §10.7, pp. 225–226].)*

**1. CBOE Initial and Maintenance Margin for a Written Naked Call Option [Hull §10.7, p. 225]:**
The required margin (per share, multiplied by shares per contract) is the **greater** of:
```latex
\text{Margin}_{\text{call},1} = P_{\text{proceeds}} + 0.20 S - \max(K - S, 0)
```
```latex
\text{Margin}_{\text{call},2} = P_{\text{proceeds}} + 0.10 S
```
Where: \\(P_{\text{proceeds}}\\) is 100% of the proceeds of the option sale (\$ per share, replaced by current option market price in daily recalculations); \\(S\\) is the underlying share price (\$ per share); \\(K\\) is the strike (exercise) price (\$ per share); \\(\max(K - S, 0)\\) is the amount by which the call is out of the money (\$ per share) [Hull §10.7, pp. 225–226].
*(Note: For options on a broadly based stock index, `20%` (`0.20`) is replaced by `15%` (`0.15`) because a stock index is usually less volatile than an individual stock [Hull §10.7, p. 225].)*

**2. CBOE Initial and Maintenance Margin for a Written Naked Put Option [Hull §10.7, p. 225]:**
The required margin (per share, multiplied by shares per contract) is the **greater** of:
```latex
\text{Margin}_{\text{put},1} = P_{\text{proceeds}} + 0.20 S - \max(S - K, 0)
```
```latex
\text{Margin}_{\text{put},2} = P_{\text{proceeds}} + 0.10 K
```
Where: \\(P_{\text{proceeds}}\\) is 100% of the proceeds of the option sale (\$ per share); \\(S\\) is the underlying share price (\$ per share); \\(K\\) is the exercise price (\$ per share); \\(\max(S - K, 0)\\) is the amount by which the put is out of the money (\$ per share) [Hull §10.7, p. 225].
*(Again, `20%` (`0.20`) is replaced by `15%` (`0.15`) for options on a broadly based stock index [Hull §10.7, p. 225].)*

**3. Worked Example — Example 10.3 [Hull §10.7, pp. 225–226]:**
- **Inputs:** `4` naked call contracts (`400` shares); option price = `\$5`; strike price = `\$40`; stock price = `\$38`; out-of-the-money amount = `\$2` [Hull §10.7, p. 225].
- **First calculation (naked call):**
  `400 * (5 + 0.2 * 38 - 2) = $4,240` [Hull §10.7, p. 225].
- **Second calculation (naked call):**
  `400 * (5 + 0.1 * 38) = $3,520` [Hull §10.7, p. 225].
- **Result (naked call):** Initial margin requirement = **\$4,240** (proceeds of the sale can form part of the margin account) [Hull §10.7, pp. 225–226].
- **Put comparison:** If the option had been a put, it would be `\$2` in the money, so the margin requirement would be:
  `400 * (5 + 0.2 * 38) = $5,040` [Hull §10.7, p. 225].

**4. Covered Call Stock Borrowing Limit [Hull §10.7, p. 226]:**
No margin is required on the written call option, and the maximum amount the investor can borrow on the owned stock position is:
```latex
\text{Max Loan} = 0.5 \min(S, K)
```
Where: \\(S\\) is the stock price (\$ per share); \\(K\\) is the strike price (\$ per share) [Hull §10.7, p. 226].

### 5. Terms, acronyms, symbols and units defined
- **Buying on margin** — Purchasing shares (or eligible long-maturity options) by borrowing part of the purchase price from a broker (up to 50% for US shares; up to 25% for options with maturities greater than 9 months) [Hull §10.7, p. 224] — percentage (`%`).
- **Margin call** — A broker's request that an investor deposit additional cash when the loan or liability exceeds allowed margin thresholds; if unmet, the broker closes out or sells the position [Hull §10.7, pp. 224, 226] — currency (\$).
- **Naked option** — A written option that is not combined with an offsetting position in the underlying stock [Hull §10.7, p. 225] — no unit.
- **Covered call** — A written call option where the writer already owns the shares that might have to be delivered upon exercise [Hull §10.7, p. 226] — no unit.
- **CBOE Margin Manual** — Publication on the CBOE website (`www.cboe.com`) detailing special margin rules for strategies such as covered calls, protective puts, spreads, combinations, straddles, and strangles [Hull §10.7, p. 226] — no unit.

### 6. Common misconception and correction
- **Misconception:** Option buyers and option writers face the same margin rules, and writing a naked put uses `10%` of the stock price in its second margin calculation just like a naked call.
- **Correction:** Option buyers with maturities under 9 months cannot buy on margin at all (they must pay 100% in cash), whereas option writers must always maintain margin accounts [Hull §10.7, pp. 224–225]. Furthermore, for a written naked put, the second calculation uses **10% of the exercise price**, whereas a written naked call uses **10% of the underlying share price** [Hull §10.7, p. 225].

### 7. Connections
- **Backward:** Builds on the writer's potential liabilities from §10.2 [Hull §10.2, p. 215] and parallels the margin account and margin-call mechanics for futures in §2.4 [Hull §2.4, pp. 29–32].
- **Forward:** Connects directly to the OCC margin-account hierarchy in §10.8 [Hull §10.8, pp. 226–227] and the option trading strategies (covered calls, protective puts, spreads, combinations, straddles, and strangles) analyzed in Chapter 12 [Hull §10.7, p. 226; Ch. 12, pp. 256–269].

### 8. Retrieval check
1. **Question:** Why are investors prohibited from buying call or put options with maturities less than 9 months on margin in the United States?
   **Answer:** Because options already contain substantial leverage, and buying them on margin would raise that leverage to an unacceptable level [Hull §10.7, p. 224].
2. **Question:** How does the margin requirement on a written naked option change if the underlying is a broadly based stock index rather than an individual stock?
   **Answer:** The `20%` of the underlying price in the first margin calculation is replaced by `15%`, because a stock index is usually less volatile than the price of an individual stock [Hull §10.7, p. 225].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th ed., §10.7, pp. 224–226 (including Example 10.3).
- **Printed numbers copied:**
  - Buying on margin (p. 224): `50%` (US shares), `< 9` months (paid in full), `> 9` months (borrow up to `25%`).
  - Naked call/put rules (p. 225): `100%`, `20%`, `10%`, `15%` (broadly based stock index).
  - Example 10.3 (p. 225): `4` contracts, `$5` option price, `$40` strike price, `$38` stock price, `$2` out of the money; `400 * (5 + 0.2 * 38 - 2) = $4,240`; `400 * (5 + 0.1 * 38) = $3,520`; put requirement `400 * (5 + 0.2 * 38) = $5,040`.
  - Covered call borrowing limit (p. 226): `0.5 min(S, K)` vs. `0.5S`.

---

## 10.8 The options clearing corporation

### 1. Likely beginner question or confusion
If I buy a call option and later decide to exercise it, does the exchange track down the exact person who originally sold me that contract—and what if that person went broke in the meantime?

### 2. Plain-language explanation
The **Options Clearing Corporation (OCC)** plays the same central role in options markets that the clearing house plays in futures markets: it keeps a record of all long and short positions and **guarantees that option writers will fulfill their obligations** [Hull §10.8, p. 226]. Every exchange-traded option trade must be cleared through an **OCC member** (if your broker is not a member, it routes trades through one) [Hull §10.8, p. 226]. Members must meet minimum capital requirements and contribute to a **special fund** that covers losses if any member defaults [Hull §10.8, p. 226].

To keep the system safe, cash and margin flow through a clear chain:
- When you **buy** an option, the purchase funds must be deposited with the OCC by the **morning of the business day following the trade** [Hull §10.8, p. 226].
- When you **write** an option, you maintain a margin account with your broker (at or above the OCC's minimum requirements—brokers can demand more, or bar retail clients from writing uncovered options altogether, but can never allow less) [Hull §10.8, pp. 226–227 n.3]; your broker maintains a margin account with its clearing OCC member; and the OCC member maintains a margin account with the OCC [Hull §10.8, p. 226].

Because the OCC stands in the middle, your contract is not tied to the original seller. When you instruct your broker to **exercise** an option, your broker notifies its OCC member, who submits an exercise order to the OCC [Hull §10.8, p. 226]. The OCC **randomly selects** a member with an outstanding short position in that same option, and that member uses a pre-established procedure to pick a specific option writer, who is said to be **assigned** [Hull §10.8, pp. 226–227]. The assigned writer must sell (for a call) or buy (for a put) the stock at the strike price, with the stock transaction settling on the **third business day** following the exercise order, and **open interest goes down by one** [Hull §10.8, pp. 226–227]. At expiration, any in-the-money option should be exercised unless transaction costs wipe out the payoff, and many brokers and exchanges apply **automatic exercise** rules for in-the-money options [Hull §10.8, p. 227].

### 3. Concrete intuitive example
**HYPOTHETICAL — Chain of Assignment When Exercising a Call:**
Suppose you hold 1 long call contract (100 shares) on a stock with a strike price of \$50 and instruct your broker on Tuesday to exercise it [Hull §10.8, p. 226]. Your broker notifies its OCC clearing member, which sends an exercise order to the OCC [Hull §10.8, p. 226]. The OCC randomly picks another clearing member that is short that \$50 call series, and that member assigns one of its clients who had written the call—even though that writer probably sold the option to someone else weeks ago [Hull §10.8, pp. 226–227]. You buy 100 shares at \$50 from the assigned writer, the stock transaction takes place on Friday (the **third business day** after Tuesday's exercise order), and **open interest drops by 1** [Hull §10.8, p. 227].

### 4. Step-by-step mechanics, formulas and calculations
*(Note: Section 10.8 contains no numbered equations or worked numerical examples [Hull §10.8, pp. 226–227].)*

**Step-by-step Exercise and Assignment Flow [Hull §10.8, pp. 226–227]:**
1. **Option purchase settlement:** Funds used to purchase an option must be deposited with the OCC by the morning of the **next business day** following the trade [Hull §10.8, p. 226].
2. **Exercise order:** Long holder instructs broker \\(\rightarrow\\) broker notifies its clearing OCC member \\(\rightarrow\\) OCC member places an exercise order with the OCC [Hull §10.8, p. 226].
3. **Random selection & assignment:** OCC randomly selects an OCC member with an outstanding short position in the same option \\(\rightarrow\\) that member uses a pre-established procedure to select a specific writer, who is **assigned** [Hull §10.8, pp. 226–227].
4. **Stock settlement & open interest:** Assigned writer sells stock at strike (if call) or buys stock at strike (if put) on the **third business day** following the exercise order; **open interest decreases by 1** [Hull §10.8, pp. 226–227].

### 5. Terms, acronyms, symbols and units defined
- **OCC (Options Clearing Corporation)** — The clearing house for exchange-traded options that records all long and short positions, guarantees writer performance, and processes exercise orders [Hull §10.8, p. 226] — no unit.
- **OCC member** — A firm belonging to the OCC that meets minimum capital requirements, contributes to a default guaranty fund, and clears option trades for itself and nonmember brokers [Hull §10.8, p. 226] — no unit.
- **Assigned** — The status of an option writer selected to fulfill an exercise notice (selling stock at the strike price for a call, or buying stock at the strike price for a put) [Hull §10.8, pp. 226–227] — no unit.

### 6. Common misconception and correction
- **Misconception:** If a broker requires more margin than the OCC formula in Section 10.7, the broker is violating exchange rules; also, when an option is exercised, the original counterparty to the trade must fulfill it.
- **Correction:** The OCC margin rules are **minimum** requirements—a broker may require higher margin (or prohibit retail clients from writing uncovered options altogether), though it cannot require less [Hull §10.8, p. 227 n.3]. Furthermore, the OCC **randomly** selects a clearing member with a short position in the same option, who then assigns a writer using a pre-established procedure [Hull §10.8, p. 226].

### 7. Connections
- **Backward:** Parallels the futures clearing house and clearing margin system in §2.4 [Hull §2.4, pp. 32–33; §10.8, p. 226], builds on the margin requirements in §10.7 [Hull §10.7, pp. 224–226], and continues the open-interest mechanics from §10.5 [Hull §10.5, p. 223; §10.8, p. 227].
- **Forward:** Contrasts with over-the-counter (OTC) options in §10.12, where there is no OCC guarantee and buyers face counterparty credit risk unless collateral is posted [Hull §10.12, p. 229].

### 8. Retrieval check
1. **Question:** How does the OCC select who must fulfill an exercise order on a call option, and how many business days after the exercise order does the stock transaction take place?
   **Answer:** The OCC **randomly selects** an OCC member with an outstanding short position in the same option, and that member uses a pre-established procedure to assign a specific writer; the buy/sell transaction takes place on the **third business day** following the exercise order [Hull §10.8, pp. 226–227].
2. **Question:** What happens to open interest when an option is exercised?
   **Answer:** Open interest **goes down by one** [Hull §10.8, p. 227].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th ed., §10.8, pp. 226–227 (including Footnote 3).
- **Printed numbers copied:**
  - Settlement & assignment timings (pp. 226–227): `morning of the business day following the trade` (purchase funds deposited with OCC); `third business day` (stock buy/sell transaction after exercise order); `goes down by one` (open interest).

## 10.9 Regulation

### 1. Likely beginner question or confusion
Who actually polices options markets in the United States—is it the exchanges themselves, the stock market regulator, or the futures regulator?

### 2. Plain-language explanation
When you trade an option, you want to be sure the market is fair, nobody is manipulating prices, and the clearing house will honor every contract. In the United States, options markets are protected by **multiple layers of oversight** working together [Hull §10.9, p. 227]:

- **Self-regulation by exchanges and the OCC:** Both the options exchanges and the Options Clearing Corporation (OCC) enforce their own rules governing how traders behave [Hull §10.9, p. 227]. Historically, options markets have shown a strong willingness to regulate themselves, with **no major scandals or defaults by OCC members**, giving investors high confidence in how the market operates [Hull §10.9, p. 227].
- **Federal regulators (split by underlying asset):** Two different US federal agencies oversee options depending on what the option is written on [Hull §10.9, p. 227]:
  - The **Securities and Exchange Commission (SEC)** regulates options markets in **stocks, stock indices, currencies, and bonds** [Hull §10.9, p. 227].
  - The **Commodity Futures Trading Commission (CFTC)** regulates markets for **options on futures** [Hull §10.9, p. 227].
- **State regulators:** Because the major US options exchanges are located in **Illinois** and **New York**, those states actively enforce their own state laws against unacceptable trading practices [Hull §10.9, p. 227].

### 3. Concrete intuitive example
**HYPOTHETICAL — Matching an Option to Its Federal Regulator:**
Suppose two traders are placing orders on US exchanges at the same time:
- Trader A buys a call option on Apple stock (or on the S&P 500 index) on the Chicago Board Options Exchange (CBOE) in Illinois. That market is overseen federally by the **SEC**, alongside CBOE/OCC rules and **Illinois** state law [Hull §10.3, p. 218; §10.9, p. 227].
- Trader B buys a call option on a Treasury bond futures contract on the CME Group. Because it is an **option on a futures contract**, federal oversight falls to the **CFTC**, not the SEC [Hull §10.9, p. 227; §18.1, p. 385].

### 4. Step-by-step mechanics, formulas and calculations
*(Note: Section 10.9 contains no equations, tables, or worked numerical examples [Hull §10.9, p. 227].)*

**US Options Regulatory Structure [Hull §10.9, p. 227]:**
1. **Industry self-regulation:** Exchange rules + OCC rules governing trader behavior [Hull §10.9, p. 227].
2. **Federal regulation:**
   - **SEC:** Options on stocks, stock indices, currencies, and bonds [Hull §10.9, p. 227].
   - **CFTC:** Options on futures [Hull §10.9, p. 227].
3. **State regulation:** Active enforcement of state laws against unacceptable trading practices in **Illinois** and **New York** (where the major options markets are located) [Hull §10.9, p. 227].

### 5. Terms, acronyms, symbols and units defined
- **SEC (Securities and Exchange Commission)** — The US federal agency responsible for regulating options markets in stocks, stock indices, currencies, and bonds [Hull §10.9, p. 227] — no unit.
- **CFTC (Commodity Futures Trading Commission)** — The US federal agency responsible for regulating markets for futures and options on futures [Hull §2.9, p. 40; §10.9, p. 227] — no unit.

### 6. Common misconception and correction
- **Misconception:** Because options are derivatives, a single federal agency (either the SEC or the CFTC) regulates all US exchange-traded options.
- **Correction:** Federal oversight is split: the **SEC** regulates options on stocks, stock indices, currencies, and bonds, whereas the **CFTC** regulates options on futures—in addition to exchange/OCC rules and state laws in Illinois and New York [Hull §10.9, p. 227].

### 7. Connections
- **Backward:** Builds on CFTC regulation of futures markets in §2.9 [Hull §2.9, pp. 40–41] and the OCC's role in §10.8 [Hull §10.8, pp. 226–227].
- **Forward:** Connects to futures options (regulated by the CFTC) covered in Chapter 18 [Hull §18 intro, p. 383].

### 8. Retrieval check
1. **Question:** Which US federal agency regulates exchange-traded options on stock indices, and which regulates options on futures?
   **Answer:** The **SEC** regulates options on stock indices (as well as stocks, currencies, and bonds), while the **CFTC** regulates options on futures [Hull §10.9, p. 227].
2. **Question:** Which two US states actively enforce their own laws on unacceptable trading practices in options markets, and why?
   **Answer:** **Illinois** and **New York**, because the major US options markets are located in those two states [Hull §10.9, p. 227].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th ed., §10.9, p. 227.
- **Printed numbers copied:** No printed numbers appear in §10.9 (p. 227).

---

## 10.10 Taxation

### 1. Likely beginner question or confusion
If I exercise a call option and buy the stock, do I owe taxes right away on the option's profit—and if I sell a stock at a loss for tax purposes, can I immediately buy a call option on that same stock to keep my upside?

### 2. Plain-language explanation
Tax rules for options can be tricky, so investors in doubt should consult a tax specialist, but the core US rules follow a clear logic [Hull §10.10, p. 227]:

- **Capital gains and losses (general rule):** Unless you are a professional trader, gains and losses from trading stock options in the United States are taxed as **capital gains or losses** [Hull §10.10, p. 227]. You recognize the gain or loss when **(a)** the option expires unexercised or **(b)** you close out the option position [Hull §10.10, p. 227].
- **What happens if you exercise:** If an option is exercised, you do **not** recognize a separate option gain or loss right away; instead, the option's price is **rolled into the cost or sale price of the stock**, and the gain or loss is recognized when you later close out the stock position [Hull §10.10, p. 227].
- **The Wash Sale Rule (preventing fake tax losses):** Suppose you own a stock that has dropped in value and you want to sell it just to claim the tax loss, while immediately buying it back to stay invested [Hull §10.10, pp. 227–228]. US tax law blocks this: if you repurchase the stock—or enter into a **call option** or similar contract to acquire the stock—within **30 days before or 30 days after** the sale (a **61-day window**), the tax loss is **disallowed** [Hull §10.10, pp. 227–228].
- **Constructive Sales (preventing indefinite tax deferral):** Before **1997**, an investor sitting on a big gain in a stock could "short against the box" (short-sell the same stock) to lock in the profit while deferring taxes until the short was closed [Hull §10.10, p. 228]. The **Tax Relief Act of 1997** ended that: locking in an appreciated position by eliminating substantially all loss *and* upside triggers a **constructive sale**, taxing the gain immediately [Hull §10.10, p. 228]. However, transactions that reduce *only* downside risk (or *only* upside) do not trigger a constructive sale—so an investor holding an appreciated stock **can buy in-the-money put options** without triggering a constructive sale [Hull §10.10, pp. 228–229].

### 3. Concrete intuitive example
**The Wash Sale Rule with a Call Option (Book Example):**
Suppose you buy a stock for **\$60** planning to hold it for the long term, and the price falls to **\$40** [Hull §10.10, pp. 227–228]. You might be tempted to sell the stock to realize the **\$20** tax loss and immediately buy it back—or buy a **call option** on the stock—so you still benefit if it rebounds [Hull §10.10, p. 228]. Under the US wash sale rule, if you buy the stock or enter into a call option (or similar contract to acquire the stock) within **30 days** before or after the sale (the **61-day** period), your \$20 loss is **not deductible** [Hull §10.10, p. 228].

**Cross-Border Tax Planning with Options (Business Snapshot 10.2):**
Suppose Country A has low taxes on interest and dividends and high taxes on capital gains, while Country B has the reverse (high taxes on interest/dividends, low taxes on capital gains) [Hull §10.10, p. 228]. A company can have its Country A subsidiary hold legal ownership of a security and have its Country B subsidiary buy a call option on that security from the Country A subsidiary with a strike price equal to the security's current value [Hull §10.10, p. 228]. During the option's life, income is taxed in low-income-tax Country A; if the security rises sharply, the Country B subsidiary exercises the call so the capital gain lands in low-capital-gains-tax Country B; if it falls sharply, the option expires unexercised and the capital loss stays in Country A to offset other capital gains [Hull §10.10, p. 228]. (However, tax authorities have proposed legislation to combat tax-motivated derivatives, so firms must evaluate unwinding costs if laws change [Hull §10.10, pp. 228–229].)

### 4. Step-by-step mechanics, formulas and calculations
*(Note: Section 10.10 contains no numbered equations or tables; the deemed stock purchase/sale price rules upon exercise are stated verbally [Hull §10.10, p. 227].)*

**Deemed Stock Basis / Sale Proceeds Upon Option Exercise [Hull §10.10, p. 227]:**

1. **Call option exercised:**
```latex
\text{Deemed Stock Purchase Price (Long Call)} = K + c_0
```
```latex
\text{Deemed Stock Sale Price (Short Call)} = K + c_0
```
Where: \\(K\\) is the strike price (\$ per share); \\(c_0\\) is the original call option price (\$ per share) [Hull §10.10, p. 227].

2. **Put option exercised:**
```latex
\text{Deemed Stock Purchase Price (Short Put)} = K - p_0
```
```latex
\text{Deemed Stock Sale Price (Long Put)} = K - p_0
```
Where: \\(K\\) is the strike price (\$ per share); \\(p_0\\) is the original put option price (\$ per share) [Hull §10.10, p. 227].

**Wash Sale Window [Hull §10.10, p. 228]:**
- Disallowed if repurchase (or option/contract to acquire the stock) occurs from **30 days before** the loss sale to **30 days after** the loss sale (a **61-day period** total) [Hull §10.10, p. 228].

**Constructive Sale Triggers (Tax Relief Act of 1997) [Hull §10.10, p. 228]:**
An appreciated property is treated as constructively sold when the owner:
1. Enters into a short sale of the same or substantially identical property;
2. Enters into a futures or forward contract to deliver the same or substantially identical property; or
3. Enters into one or more positions that eliminate substantially all of the loss and opportunity for gain [Hull §10.10, p. 228].

### 5. Terms, acronyms, symbols and units defined
- **Capital gains / losses** — Tax classification for gains and losses from stock option trading for non-professional US taxpayers [Hull §2.10, pp. 40–41; §10.10, p. 227] — currency (\$).
- **Wash sale rule** — US tax rule disallowing a tax loss on a stock sale if the taxpayer repurchases the stock—or enters into an option or similar contract to acquire it—within 30 days before or after the sale (a 61-day period) [Hull §10.10, pp. 227–228] — time (days).
- **Constructive sale** — US tax rule (under the Tax Relief Act of 1997) treating an appreciated position as sold when the owner eliminates substantially all risk of loss and opportunity for gain (e.g., via short sale, forward/futures delivery, or offsetting positions) [Hull §10.10, p. 228] — no unit.

### 6. Common misconception and correction
- **Misconception:** Selling a stock at a loss and immediately buying a call option on it lets you deduct the stock loss on your taxes, and buying an in-the-money put on an appreciated stock triggers a constructive sale.
- **Correction:** Buying a call option within **30 days** before or after selling the stock at a loss triggers the **wash sale rule**, disallowing the loss [Hull §10.10, p. 228]. Conversely, buying an in-the-money put reduces *only* the risk of loss (not the opportunity for gain), so it does **not** trigger a constructive sale [Hull §10.10, pp. 228–229].

### 7. Connections
- **Backward:** Builds directly on US capital gains and losses tax rules in §2.10 [Hull §2.10, pp. 40–41; §10.10, p. 227].
- **Forward:** Connects to protective put strategies (buying a put while holding the underlying stock) in §12.2 [Hull §12.2, pp. 256–258].

### 8. Retrieval check
1. **Question:** When a call option is exercised, how is the option's price treated for US tax purposes by the long call holder and the short call writer?
   **Answer:** The gain or loss is rolled into the stock position and recognized when the stock is closed out: the long call holder is deemed to have purchased the stock at **strike price + call price**, and the short call writer is deemed to have sold the stock at **strike price + call price** [Hull §10.10, p. 227].
2. **Question:** Why does buying an in-the-money put option on an appreciated stock you own NOT trigger a constructive sale under the Tax Relief Act of 1997?
   **Answer:** Because a constructive sale requires eliminating substantially all of *both* the risk of loss and the opportunity for gain; buying a put reduces only the risk of loss [Hull §10.10, pp. 228–229].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th ed., §10.10, pp. 227–229 (including Business Snapshot 10.2 on p. 228).
- **Printed numbers copied:**
  - Wash sale example & rule (pp. 227–228): `$60` purchase price, `$40` sale price, `$20` loss, `30 days` before / `30 days` after, `61-day` period.
  - Constructive sales (p. 228): `1997`, `Tax Relief Act of 1997`.

## 10.11 Warrants, employee stock options, and convertibles

### 1. Likely beginner question or confusion
If a company grants stock options to its employees or attaches call warrants to a bond, isn't that the same thing as someone buying a regular call option on that company's stock on an exchange? Does the company itself get involved when a regular call option is exercised?

### 2. Plain-language explanation
When you buy a regular call option on an exchange (like the CBOE), the company whose stock underlies the option has nothing to do with the trade—it is purely a contract between two outside investors [Hull §10.11, p. 229]. By contrast, companies and financial institutions also issue three special types of options directly [Hull §10.11, p. 229]:

- **Warrants:** Options issued by a financial institution or a nonfinancial corporation [Hull §10.11, p. 229]. For example, a nonfinancial corporation often attaches call warrants on its own stock to a bond issue to make the bonds more attractive to investors, while a financial institution might issue put warrants on a commodity like gold and make a market in them [Hull §10.11, p. 229].
- **Employee stock options:** Call options issued by a company to its employees to motivate them to act in the best interests of shareholders [Hull §10.11, p. 229]. They are usually **at the money** (strike price equal to the current stock price) when issued, and in most countries they are recorded as a cost on the company's income statement [Hull §10.11, p. 229].
- **Convertible bonds (convertibles):** Bonds issued by a company that the holder can convert into the company's shares at certain times using a predetermined exchange ratio—meaning they are regular bonds with an embedded call option on the company's stock [Hull §10.11, p. 229].

All three instruments differ from exchange-traded options in two critical ways [Hull §10.11, p. 229]:
1. **Fixed supply:** A **predetermined number** of options are issued, whereas the number of exchange-traded options outstanding fluctuates as investors open and close positions [Hull §10.11, p. 229].
2. **New shares created on exercise:** When a corporate warrant on the company's own stock, an employee stock option, or a convertible bond is exercised, **the company issues brand-new shares** and sells them to the holder for the strike price, increasing the total number of shares outstanding [Hull §10.11, p. 229]. When a regular exchange-traded call option is exercised, the writer simply buys existing shares in the market and delivers them—the company itself is not involved at all [Hull §10.11, p. 229].

### 3. Concrete intuitive example
**Gold Put Warrants and Bond-Attached Call Warrants (Book Examples):**
- **Financial institution warrant:** A financial institution might issue **put warrants on one million ounces of gold** and then create a market for those warrants; if a holder decides to exercise, the holder contacts the financial institution directly [Hull §10.11, p. 229].
- **Corporate warrant:** A nonfinancial company raising money by issuing bonds might attach **call warrants on its own stock** to the bonds to make the offering more attractive to investors [Hull §10.11, p. 229].

### 4. Step-by-step mechanics, formulas and calculations
*(Note: Section 10.11 contains no equations, tables, or worked numerical examples [Hull §10.11, p. 229].)*

**Comparison of Corporate-Issued Options vs. Exchange-Traded Options [Hull §10.11, p. 229]:**
1. **Issuance & quantity:** Warrants, employee stock options, and convertibles have a **predetermined number** of options issued; exchange-traded options have no predetermined limit (open interest rises when new positions are opened and falls when positions are closed out) [Hull §10.11, p. 229].
2. **Exercise mechanics:** Exercising a company's warrants on its own stock, employee stock options, or convertibles causes the company to **issue more shares of its own stock** and sell them to the option holder for the strike price, increasing shares outstanding [Hull §10.11, p. 229]. Exercising an exchange-traded call option requires the short party to buy already-issued shares in the market and sell them to the long party at the strike price, with no involvement by the underlying company [Hull §10.11, p. 229].

### 5. Terms, acronyms, symbols and units defined
- **Warrant** — An option issued by a financial institution or a nonfinancial corporation (such as call warrants attached to a corporate bond issue or put warrants on gold) [Hull §10.11, p. 229] — no unit.
- **Employee stock option** — A call option issued to employees by their company (usually at the money at issue) to motivate them to act in shareholders' best interests; treated as an income-statement expense in most countries [Hull §10.11, p. 229] — no unit.
- **Convertible bond (convertible)** — A bond issued by a company that can be converted into equity at certain times using a predetermined exchange ratio (a bond with an embedded call option on the company's stock) [Hull §10.11, p. 229] — exchange ratio (shares per bond).

### 6. Common misconception and correction
- **Misconception:** Exercising a warrant or employee stock option works just like exercising a CBOE call option—someone simply buys existing shares on the stock market and hands them over.
- **Correction:** When a warrant issued by a company on its own stock, an employee stock option, or a convertible bond is exercised, the **company itself issues new shares** and sells them at the strike price, increasing the number of shares outstanding; by contrast, the company is completely uninvolved when an exchange-traded call is exercised [Hull §10.11, p. 229].

### 7. Connections
- **Backward:** Contrasts with the exchange-traded open interest and exercise mechanics in §10.5 and §10.8 [Hull §10.5, p. 223; §10.8, pp. 226–227; §10.11, p. 229].
- **Forward:** Dilution and valuation of warrants and employee stock options are developed in §15.10 [Hull §15.10, pp. 339–340], employee stock options are covered in depth in Chapter 16 [Hull §10.11, p. 229; Ch. 16, pp. 354–364], nonstandard exercise features of corporate warrants are discussed in §26.3 [Hull §26.3, p. 600], and convertible bond valuation is covered in §27.4 [Hull §27.4, pp. 634–636].

### 8. Retrieval check
1. **Question:** Give two key differences between employee stock options (or corporate warrants on a company's own stock) and exchange-traded call options on that stock.
   **Answer:** First, a **predetermined number** of employee stock options/warrants are issued, whereas the number of exchange-traded options fluctuates as traders open and close positions. Second, exercising employee stock options or corporate warrants causes the **company to issue new shares**, increasing shares outstanding, whereas exercising an exchange-traded call involves already-issued shares and does not involve the company [Hull §10.11, p. 229].
2. **Question:** Why is a convertible bond described as a bond with an embedded option?
   **Answer:** Because the holder has the right to convert the bond into the issuing company's equity at certain times using a predetermined exchange ratio, which amounts to an embedded call option on the company's stock [Hull §10.11, p. 229].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th ed., §10.11, p. 229.
- **Printed numbers copied:**
  - Gold put warrants example (p. 229): `one million ounces of gold`.

---

## 10.12 Over-the-counter options markets

### 1. Likely beginner question or confusion
If exchanges like the CBOE already trade thousands of standardized stock and index options with an OCC guarantee against default, why is the over-the-counter (OTC) options market actually *larger* than the exchange-traded market?

### 2. Plain-language explanation
While exchanges offer standardized, liquid contracts backed by a clearing house, corporate treasurers, fund managers, and financial institutions often need options with **custom terms** that exchanges do not list [Hull §10.12, pp. 229–230]. Since the **early 1980s**, the **over-the-counter (OTC) options market**—where financial institutions structure deals directly for clients—has grown so much that it is now **larger than the exchange-traded market** [Hull §10.12, p. 229].

OTC options cover a wide range of underlying assets, with options on **foreign exchange** and **interest rates** being especially popular [Hull §10.12, p. 229]. Financial institutions tailor OTC options in two main ways [Hull §10.12, p. 230]:
1. **Custom contract terms:** Choosing exercise dates, strike prices, and contract sizes that differ from standard exchange offerings [Hull §10.12, p. 230].
2. **Custom payoff structures (exotic options):** Designing payoffs that differ from standard calls and puts—these nonstandard contracts are called **exotic options** [Hull §10.12, p. 230].

The main trade-off is **credit risk**: because there is no Options Clearing Corporation guaranteeing the contract, the buyer of an OTC option faces the risk that the option writer might **default** [Hull §10.12, p. 229]. To reduce this risk, market participants and regulators often require counterparties to post **collateral** [Hull §10.12, p. 229].

### 3. Concrete intuitive example
**HYPOTHETICAL — Tailoring an OTC Currency Option vs. Using an Exchange:**
Suppose a corporate treasurer needs a European put option to sell **750,000 euros** on **March 12** (a Tuesday) at an exact strike rate of **1.3450** US dollars per euro. On an exchange like NASDAQ OMX, contracts come in fixed 10,000-euro sizes with standardized expiration dates and strike intervals [Hull §10.3, p. 218; §10.4, pp. 218–219]. In the **OTC market**, a financial institution can structure a single contract matching the exact **750,000-euro** size, **March 12** date, and **1.3450** strike—or even an **exotic option**—while requiring **collateral** to manage the risk that the writer could default [Hull §10.12, pp. 229–230].

### 4. Step-by-step mechanics, formulas and calculations
*(Note: Section 10.12 contains no equations, tables, or worked numerical examples [Hull §10.12, pp. 229–230].)*

**OTC Options Market Structure & Trade-Offs [Hull §10.12, pp. 229–230]:**
1. **Main participants:** Financial institutions, corporate treasurers, and fund managers [Hull §10.12, p. 229].
2. **Popular underlyings:** Wide range of assets, especially **foreign exchange** and **interest rates** [Hull §10.12, p. 229].
3. **Key advantage (customization):** Financial institutions structure nonstandard exercise dates, strike prices, contract sizes, or nonstandard payoffs (**exotic options**) to meet exact client needs [Hull §10.12, p. 230].
4. **Chief disadvantage & mitigation:** Option writer may **default** (credit risk for the purchaser); mitigated by requiring counterparties to **post collateral** [Hull §10.12, p. 229].

### 5. Terms, acronyms, symbols and units defined
- **OTC (over-the-counter) options market** — Market where financial institutions, corporate treasurers, and fund managers trade options directly without an exchange; larger than the exchange-traded options market since its growth from the early 1980s [Hull §10.12, p. 229] — no unit.
- **Credit risk** — The risk that the writer of an OTC option may default on its obligation to the purchaser [Hull §10.12, p. 229] — no unit.
- **Collateral** — Assets required to be posted by counterparties in OTC transactions to reduce credit risk [Hull §2.5, p. 34; §10.12, p. 229] — currency (\$).
- **Exotic option** — An option structured in the OTC market whose payoff or structure differs from standard calls and puts [Hull §10.12, p. 230] — no unit.

### 6. Common misconception and correction
- **Misconception:** Because exchange-traded options are heavily publicized, the exchange-traded options market is larger than the over-the-counter options market, and OTC options are just standard calls and puts traded off-exchange.
- **Correction:** The OTC options market has grown since the early 1980s to become **larger than the exchange-traded market**, and financial institutions frequently structure OTC options with custom dates, strikes, sizes, or entirely nonstandard payoffs known as **exotic options** [Hull §10.12, pp. 229–230].

### 7. Connections
- **Backward:** Builds on OTC market organization from §1.2 [Hull §1.2, pp. 3–6], OTC collateral and central counterparty clearing from §2.5 [Hull §2.5, pp. 32–35], and contrasts with exchange-traded FLEX options (§10.4) and OCC guarantees (§10.8) [Hull §10.4, p. 220; §10.8, p. 226; §10.12, p. 229].
- **Forward:** How financial institutions hedge tailored OTC options is covered in Chapter 19 [Hull §19 intro, p. 399], exotic options are examined in detail in Chapter 26 [Hull §10.12, p. 230; Ch. 26, pp. 598–619], and OTC interest rate options (bond options, caps/floors, swaptions) are covered in Chapter 29 [Hull Ch. 29, p. 673].

### 8. Retrieval check
1. **Question:** What is the chief potential disadvantage of buying an option in the over-the-counter market rather than on an exchange, and how do market participants and regulators address it?
   **Answer:** The chief potential disadvantage is **credit risk**—the possibility that the option writer may default—which market participants and regulators address by requiring counterparties to **post collateral** [Hull §10.12, p. 229].
2. **Question:** Which two underlying asset classes are particularly popular in the over-the-counter options market, and what are nonstandard-structure OTC options called?
   **Answer:** **Foreign exchange** and **interest rates** are particularly popular underlying assets, and options whose structure differs from standard calls and puts are called **exotic options** [Hull §10.12, pp. 229–230].

### 9. Sources and verification notes
- **Pages used:** Hull, *Options, Futures, and Other Derivatives*, 9th ed., §10.12, pp. 229–230.
- **Printed numbers copied:**
  - Historical growth (p. 229): `early 1980s`.

## Fact register

### Equations
| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| None | — | Chapter 10 (including its Summary, with no appendices) contains no numbered equations; unnumbered European option payoff expressions (`max(S_T - K, 0)`, `-max(S_T - K, 0) = min(K - S_T, 0)`, `max(K - S_T, 0)`, `-max(K - S_T, 0) = min(S_T - K, 0)`) and intrinsic-value expressions (`max(S - K, 0)`, `max(K - S, 0)`) appear in text | 215–216, 220 |

### Worked examples

#### Example 10.1 (p. 221)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Option type | — | Call option | — |
| Original shares per contract | — | `100` | shares |
| Original strike price | — | `$30` | dollars per share |
| Stock split ratio | — | `2-for-1` | — |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Adjusted shares per contract | — | `200` | shares | Exact |
| Adjusted strike price | — | `$15` | dollars per share | Exact |

#### Example 10.2 (p. 222)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Option type | — | Put option | — |
| Original shares per contract | — | `100` | shares |
| Original strike price | — | `$15` | dollars per share |
| Stock dividend | — | `25%` (equivalent to a `5-for-4` stock split) | percent |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Adjusted shares per contract | — | `125` | shares | Exact |
| Adjusted strike price | — | `$12` | dollars per share | Exact |

#### Example 10.3 (p. 225)
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Number of naked call contracts | — | `4` (`400` shares) | contracts (shares) |
| Option price | — | `$5` | dollars per share |
| Strike price | — | `$40` | dollars per share |
| Stock price | — | `$38` | dollars per share |
| Amount out of the money (call) | — | `$2` | dollars per share |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| First margin calculation (naked call): `400 * (5 + 0.2 * 38 - 2)` | — | `$4,240` | dollars | Exact |
| Second margin calculation (naked call): `400 * (5 + 0.1 * 38)` | — | `$3,520` | dollars | Exact |
| Initial margin requirement (naked call) | — | `$4,240` | dollars | Exact |
| Initial margin requirement if put (`$2` in the money): `400 * (5 + 0.2 * 38)` | — | `$5,040` | dollars | Exact |

### Tables

#### Table 10.1 (p. 223)
*Sample commission schedule for a discount broker*.

| Dollar amount of trade | Commission* |
| :--- | :--- |
| `< $2,500` | `$20 + 2%` of dollar amount |
| `$2,500 to $10,000` | `$45 + 1%` of dollar amount |
| `> $10,000` | `$120 + 0.25%` of dollar amount |

*\*Maximum commission is `$30` per contract for the first five contracts plus `$20` per contract for each additional contract. Minimum commission is `$30` per contract for the first contract plus `$2` per contract for each additional contract.*

### Other numeric facts
| Fact | Value as printed | Book page |
| :--- | :--- | :--- |
| Figure 10.1 European call option on one share: option price; strike price; profit axis; terminal stock price axis | `$5`; `$100`; `-5, 0, 10, 20, 30` (`$`); `70, 80, 90, 100, 110, 120, 130` (`$`) | 213 |
| Inline European call example: strike price; shares; current stock price; expiration; option price; initial investment | `$100`; `100` shares; `$98`; `4` months; `$5` per share; `$500` | 213 |
| Inline European call example at `$115` terminal stock price: gain per share; total gain; net profit | `$15` per share; `$1,500`; `$1,000` | 213 |
| Inline European call example at `$120` terminal stock price: profit on option to purchase one share | `$15` | 214 |
| Inline European call example at `$102` terminal stock price: exercise gain; overall loss if exercised; loss if not exercised | `$2` (`$102 - $100`); `$3`; `$5` | 214 |
| Figure 10.2 European put option on one share: option price; strike price; profit axis; terminal stock price axis | `$7`; `$70`; `-7, 0, 10, 20, 30` (`$`); `40, 50, 60, 70, 80, 90, 100` (`$`) | 214 |
| Inline European put example: strike price; shares; current stock price; expiration; option price; initial investment | `$70`; `100` shares; `$65`; `3` months; `$7` per share; `$700` | 214 |
| Inline European put example at `$55` terminal stock price: gain per share; total gain; net profit; loss if final stock price `> $70` | `$15` per share; `$1,500`; `$800`; `$700` | 214 |
| Figure 10.3 writing a European call on one share: option price; strike price; profit axis; terminal stock price axis | `$5`; `$100`; `-30, -20, -10, 0, 5` (`$`); `70, 80, 90, 100, 110, 120, 130` (`$`) | 215 |
| Figure 10.4 writing a European put on one share: option price; strike price; profit axis; terminal stock price axis | `$7`; `$70`; `-30, -20, -10, 0, 7` (`$`); `40, 50, 60, 70, 80, 90, 100` (`$`) | 216 |
| US exchange-traded stock option contract size and standard stock trading lot | `100` shares; lots of `100` | 217 |
| Year NYSE Euronext acquired American Stock Exchange | `2008` | 217 |
| Year NASDAQ OMX acquired Philadelphia Stock Exchange | `2008` | 218 |
| NASDAQ OMX foreign currency option contract size | `10,000` units (`1,000,000` units for Japanese yen) | 218 |
| Index option contract multiplier | `100` times the index | 218 |
| Inline index call option example: strike price; index level at exercise; cash payoff | `980`; `992`; `(992 - 980) * 100 = $1,200` | 218 |
| US stock option expiration timing and notification deadlines | Saturday after third Friday; `4:30 p.m.` Central Time Friday (investor); `10:59 p.m.` Saturday (broker) | 218 |
| LEAPS maximum maturity | Up to `39` months into the future (always January) | 219 |
| Exchange strike price spacing by stock price level | `$2.50` (`$5` to `$25`); `$5` (`$25` to `$200`); `$10` (`> $200`) | 219 |
| Inline strike price spacing example: stock price; initial strikes; subsequent strikes | `$84`; `$80`, `$85`, `$90`; `$95` (if `> $90`) or `$75` (if `< $80`) | 219 |
| Option class/series count example (`IBM 200 October 2014` calls) | `4` expiration dates, `5` strike prices, `40` contracts | 219–220 |
| Minimum size example for FLEX option trades | `100` contracts | 220 |
| Binary options fixed payoff and example strike | `$100`; `$50` strike | 221 |
| General stock split adjustment rules (`3-for-1` example and `n-for-m` rule) | `3-for-1` (`1/3` price); `n-for-m` split reduces strike to `m/n` and increases shares to `n/m` | 221 |
| `20%` stock dividend example | `1` new share per `5` owned (`6-for-5` split; price declines to `5/6`) | 221–222 |
| Business Snapshot 10.1 (Gucci Group large cash dividend): threshold, dates, amounts, and adjustment | `> 10%` threshold; May 28, 2003 (`13.50` euros, approx. `$15.88`, `~16%` of share price); approved July 16, 2003; `100` shares + `$1,588` cash (effective strike reduction `$15.88`) | 222 |
| Daimler-Benz large dividend (no Deutsche Terminbörse adjustment) | March 10, 1998; `~12%` of stock price | 222 |
| CBOE exercise limit window and stock option position limits | `5` consecutive business days; `250,000` (largest stocks) or `200,000`, `75,000`, `50,000`, `25,000` contracts | 222 |
| Year ISE launched first all-electronic US equity options market; CBOE electronic order share | `May 2000`; `> 95%` | 223 |
| Illustrative exchange upper limits for bid–offer spread | `$0.25` (`< $0.50`); `$0.50` (`$0.50` to `$10`); `$0.75` (`$10` to `$20`); `$1` (`> $20`) | 223 |
| Open interest change per contract trade | Increases by `1`, stays the same, or goes down by `1` | 223 |
| Inline commission example under Table 10.1 (8 contracts) | `8` contracts at `$3` (`$2,400` trade): `$20 + (0.02 * $2,400) = $68` | 223 |
| Inline exercise vs. sell example: inputs and commissions | `1` call, strike `$50`, stock `$49`, option `$4.50`, contract cost `$450`, Table 10.1 commission `$30`; stock reaches `$60`, `0.75%` exercise + `0.75%` sale (`2 * 0.0075 * $60 * 100 = $90`); total commission `$120`; net profit `$1,000 - $450 - $120 = $430`; selling option for `$10` saves `$60` (`$30` commission) | 223–224 |
| Inline hidden cost (bid–offer spread) example | Bid `$4.00`, offer `$4.50`, midpoint fair price `$4.25`; cost `$0.25` per option or `$25` per contract | 224 |
| US margin borrowing rules for shares and long options | Up to `50%` on shares; `0%` (paid in full) for options `< 9` months; up to `25%` for options `> 9` months | 224 |
| CBOE naked option margin percentages | `100%` of proceeds + `20%` of share price (`15%` for broadly based stock index) less OTM amount, or `100%` of proceeds + `10%` of share price (calls) / `10%` of exercise price (puts) | 225 |
| Covered call maximum loan on owned stock | `0.5 min(S, K)` vs. usual `0.5S` | 226 |
| OCC option purchase deposit and exercise settlement timings | Morning of next business day (purchase funds to OCC); `third` business day following exercise order (stock buy/sell); open interest drops by `1` | 226–227 |
| Wash sale rule example and disallowance window | Stock bought at `$60`, sold at `$40` (`$20` loss); `30` days before or after sale (`61-day` period) | 227–228 |
| Tax Relief Act of 1997 (constructive sales) | Prior to `1997`; `Tax Relief Act of 1997` | 228 |
| Financial institution gold put warrants example | `one million` ounces of gold | 229 |
| Over-the-counter options market growth period | Since the `early 1980s` | 229 |
| Summary section repetition of contract terms | `100` shares; `10:59 p.m.` Central Time Saturday after third Friday; `$2 1/2`, `$5`, or `$10` intervals | 230 |

