## Chapter overview

- **The learner's big question:** How can you combine standard options with bonds, the underlying stock, or other options to shape your exact risk-and-return profile—and which combination fits a given view on where prices are headed and how much risk you are willing to take [Hull §12, p. 254]?

- **Prerequisites from earlier chapters:**
  - **Chapter 4 (Interest rates):** Continuous compounding and present-value discounting, used to price zero-coupon bonds, evaluate put–call parity, and value riskless option combinations [Hull §4, p. 77; §12.1–12.3, p. 254–262].
  - **Chapter 10 (Mechanics of options markets):** The four basic option positions (long call, short call, long put, short put), single-option profit diagrams (calculating profit as final payoff minus initial cost without discounting), and margin rules for strategies such as covered calls [Hull §10, p. 213; §10.7, p. 224; §12, p. 254].
  - **Chapter 11 (Properties of stock options):** Put–call parity (linking European call prices, European put prices, the stock price, and cash), how call and put prices change with the strike price, and when early exercise matters for American versus European options [Hull §11, p. 234; §12.1–12.3, p. 256–263].

- **Key ideas in teaching order:**
  1. **Principal-protected notes:** Pairing a zero-coupon bond with a European call (or put) lets conservative investors tie their upside to a risky asset while guaranteeing their initial principal at maturity, with the bank's viability depending on interest rates, volatility, maturity, and dividend yield [Hull §12.1, p. 254–256].
  2. **Trading an option with the underlying asset:** Combining a stock with a single option—such as a *covered call* (long stock plus short call) or a *protective put* (long stock plus long put)—replicates the profit shape of a single option plus cash, which follows directly from put–call parity [Hull §12.2, p. 256–258].
  3. **Directional spreads (bull and bear spreads):** Buying one option and selling another of the same type (both calls or both puts) with different strike prices and the same expiration caps both upside gains and downside losses for traders expecting a price rise (bull spread) or fall (bear spread) [Hull §12.3, p. 258–261].
  4. **Box spreads and arbitrage:** Combining a bull call spread and a bear put spread with the same two strike prices locks in a fixed payoff at maturity for European options, creating an arbitrage benchmark that breaks down if American options are used instead [Hull §12.3, p. 262–263].
  5. **Volatility-focused spreads (butterfly, calendar, and diagonal spreads):** Using three strike prices (butterfly spread) or different expiration dates (calendar spread) lets traders profit when the stock price stays near a target level—or, in reverse, when a large move occurs—while diagonal spreads vary both strike price and expiration [Hull §12.3, p. 262–266].
  6. **Combinations (straddles, strips, straps, and strangles):** Holding both calls and puts on the same stock targets large price moves regardless of direction (straddles and strangles), or tilts the bet toward a larger drop (strips) or a larger rise (straps) [Hull §12.4, p. 266–269].
  7. **Building any payoff:** Because a butterfly spread creates a localized "spike" payoff, combining many narrow butterfly spreads can in theory approximate any desired payoff function at maturity if European options trade at every strike price [Hull §12.5, p. 269–270].

- **What later chapters build on this chapter:**
  - **Chapter 17 (Options on stock indices and currencies):** Applies option strategies to manage stock-portfolio risk and uses *range forward contracts* (combining a call and a put) to hedge foreign-exchange exposure [Hull §12, p. 254; §26.1, p. 599].
  - **Chapter 19 (The Greek letters):** Uses Greek-letter risk measures to hedge and stress-test multi-option portfolios, including short butterfly spreads [Hull §12, p. 254].
  - **Chapter 20 (Volatility smiles):** Uses the butterfly spread "spike" payoff from Section 12.5 in its appendix to extract the market-implied probability distribution of future stock prices [Hull §20, p. 447–448].
  - **Chapter 26 (Exotic options):** Groups Chapter 12's spreads and combinations under *packages*, develops exotic payoffs referenced in Section 12.1 (such as average-price and barrier options), and introduces *static options replication* [Hull §12, p. 254; §12.1, p. 255; §26.1, p. 598–599].

READY.

## 12.1 Principal-protected notes
### 1. Likely beginner question or confusion
How can a bank promise you 100% of your money back even if the stock market crashes, while still letting you earn stock-market gains—and what is the hidden catch [Hull §12.1, p. 254–255]?

### 2. Plain-language explanation
A **principal-protected note** is a retail investment product that ties your return to a risky asset (such as a stock or stock index) while guaranteeing that you will get at least your initial investment (**principal**) back at maturity [Hull §12.1, p. 254].

The bank builds it by splitting your money into two pieces [Hull §12.1, p. 254]:
1. **A safe zero-coupon bond:** The bank puts enough of your money into a risk-free zero-coupon bond so that, with interest, that bond grows back to your exact original principal by the maturity date [Hull §12.1, p. 254].
2. **An option with the leftover cash:** Whatever money is left over after buying the bond is used to buy a European call option on the risky asset [Hull §12.1, p. 254].

If the risky asset goes up, the call option pays off and you get the upside [Hull §12.1, p. 254]. If the risky asset goes down, the call option expires worthless, but the zero-coupon bond still pays back your full original principal [Hull §12.1, p. 254]. The catch is that you give up the interest and dividends you could have earned on your money during the life of the note, the bank builds in a profit margin, and you face credit risk if the issuing bank defaults [Hull §12.1, p. 255].

### 3. Concrete intuitive example
In **Example 12.1**, suppose the 3-year continuously compounded risk-free interest rate is \\(6\%\\) per annum, and a stock portfolio worth \\(\$1,000\\) pays a dividend yield of \\(1.5\%\\) per annum [Hull §12.1, p. 254]. A bank offers a 3-year principal-protected note for \\(\$1,000\\) [Hull §12.1, p. 254]:
- The bank needs only \\(\$835.27\\) today to buy a 3-year zero-coupon bond that will grow to \\(\$1,000\\) in 3 years [Hull §12.1, p. 254].
- That leaves \\(\$1,000 - \$835.27 = \$164.73\\) to buy a 3-year at-the-money European call option on the \\(\$1,000\\) stock portfolio [Hull §12.1, p. 254].
- If the portfolio's volatility is less than about \\(15\%\\), that call option costs less than \\(\$164.73\\), so the bank can afford both pieces and still make a profit [Hull §12.1, p. 254–255].
- At maturity in 3 years, if the portfolio rises, the investor receives whatever \\(\$1,000\\) invested in the portfolio would have grown to (since the bond pays \\(\$1,000\\) and the call has a strike price of \\(\$1,000\\)); if the portfolio falls, the option expires worthless and the bond returns the original \\(\$1,000\\) [Hull §12.1, p. 254].

### 4. Step-by-step mechanics, formulas and calculations
There is no numbered equation in Section 12.1 itself; the bond discounting uses continuous compounding from Chapter 4 [Hull §4.2, p. 79–80; §12.1, p. 254] and the zero-dividend impossibility relies on Equation (11.4) [Hull §11.3, p. 239; §12.1, p. 256]:

```latex
PV = P e^{-rT}
```
Where:
- \\(PV\\): present value (cost today) of the zero-coupon bond (dollars, \\(\$\\))
- \\(P\\): principal (face value) paid by the zero-coupon bond at maturity (dollars, \\(\$\\))
- \\(r\\): continuously compounded risk-free interest rate (decimal per year)
- \\(T\\): time to maturity of the note (years)

```latex
\text{Funds available for option} = P - P e^{-rT}
```
Where:
- \\(P\\): initial investment / bond principal (dollars, \\(\$\\))
- \\(r\\): continuously compounded risk-free interest rate (decimal per year)
- \\(T\\): time to maturity (years)

```latex
c \ge \max(S_0 - K e^{-rT}, 0) \quad \text{(Equation 11.4)}
```
Where:
- \\(c\\): price of a European call option on a non-dividend-paying stock (dollars, \\(\$\\))
- \\(S_0\\): initial stock or portfolio price (dollars, \\(\$\\))
- \\(K\\): strike price of the call option (dollars, \\(\$\\))
- \\(r\\): continuously compounded risk-free interest rate (decimal per year)
- \\(T\\): time to maturity (years)

**Worked Example 12.1 (Base Case) [Hull §12.1, p. 254]:**
- **Inputs:** \\(P = \$1,000\\), \\(r = 6\%\\) (\\(0.06\\)), \\(T = 3\\) years, dividend yield \\(= 1.5\%\\) per annum, volatility \\(< 15\%\\).
- **Step 1 (Bond cost):** \\(1,000 e^{-0.06 \times 3} = \$835.27\\).
- **Step 2 (Funds available for call option):** \\(\$1,000 - \$835.27 = \$164.73\\).
- **Result:** Using DerivaGem, a 3-year at-the-money European call option costs less than \\(\$164.73\\) when volatility is less than about \\(15\%\\), making the product viable for the bank [Hull §12.1, p. 254].

**Sensitivity and Maturity Variations (from §12.1) [Hull §12.1, p. 255–256]:**
1. **Lower interest rate (\\(r = 3\%\\), \\(T = 3\\) years):**
   - Funds available \\(= 1,000 - 1,000 e^{-0.03 \times 3} = \$86.07\\) [Hull §12.1, p. 255].
   - With \\(15\%\\) volatility and \\(1.5\%\\) dividend yield, DerivaGem shows the 3-year at-the-money European option costs about \\(\$119\\), which exceeds \\(\$86.07\\), so the 3-year note is not profitable [Hull §12.1, p. 255].
2. **Higher volatility (\\(r = 6\%\\), volatility \\(= 25\%\\), \\(T = 3\\) years):**
   - The call option costs about \\(\$221\\), which exceeds the \\(\$164.73\\) available, so the bank cannot profitably create the structure [Hull §12.1, p. 255].
3. **Extending maturity (\\(r = 3\%\\), volatility \\(= 15\%\\), dividend yield \\(= 1.5\%\\)):**
   - **10 years (\\(T = 10\\)):** Funds available \\(= 1,000 - 1,000 e^{-0.03 \times 10} = \$259.18\\); option cost \\(\approx \$217\\) (profitable) [Hull §12.1, p. 255].
   - **20 years (\\(T = 20\\)):** Funds available \\(= 1,000 - 1,000 e^{-0.03 \times 20} = \$451.19\\); option cost \\(\approx \$281\\) (more profitable) [Hull §12.1, p. 255].
4. **Zero dividend yield:** If the dividend yield is \\(0\\) and the option is at the money (\\(K = S_0 = \$1,000\\)), Equation (11.4) guarantees \\(c \ge S_0 - K e^{-rT} = 1,000 - 1,000 e^{-rT}\\), so the option always costs at least as much as the funds available, making the note impossible to issue profitably at any maturity [Hull §12.1, p. 256].

### 5. Terms, acronyms, symbols and units defined
- **Principal-protected note** — a retail investment product whose return depends on a risky asset's performance, while guaranteeing that the initial principal is returned at maturity — currency (\\(\$\\)) [Hull §12.1, p. 254].
- **Zero-coupon bond** — a bond that pays no periodic interest and returns its face value (principal) at maturity — currency (\\(\$\\)) [Hull §12.1, p. 254].
- **At-the-money option** — an option whose strike price equals the current price of the underlying asset — dimensionless [Hull §10.4, p. 221; §12.1, p. 254].
- **Dividend yield** — the annual dividend paid by a stock or portfolio expressed as a percentage of its price — \\(\%\\) per annum [Hull §12.1, p. 254].
- **Volatility** — a measure of how much the underlying asset's price fluctuates — \\(\%\\) per annum [Hull §12.1, p. 254–255].
- **\\(r\\)** — continuously compounded risk-free interest rate — decimal or \\(\%\\) per annum [Hull §12.1, p. 254].
- **\\(T\\)** — time to maturity — years [Hull §12.1, p. 254–255].

### 6. Common misconception and correction
- **Misconception:** A principal-protected note is completely risk-free and strictly better than buying the underlying portfolio or buying an option plus a bond yourself.
- **Correction:** You still give up the interest and dividends you could have earned during the note's life, you bear the **credit risk** that the issuing bank might fail (as happened to retail investors with Lehman Brothers in 2008), and the bank builds a profit margin into the price—though the bank's tighter bid–offer spreads and higher earned interest rates can sometimes offset this [Hull §12.1, p. 255].

### 7. Connections
- **Backward:** Uses continuous discounting (\\(e^{-rT}\\)) from Chapter 4 [Hull §4.2, p. 79–80] and the European call lower bound in Equation (11.4) to prove why a positive dividend yield is required for viability [Hull §11.3, p. 239; §12.1, p. 256].
- **Forward:** Alternative ways to make notes viable—capping returns, using average-price payoffs, or adding knockout barriers—connect directly to **bull spreads** in Section 12.3 [Hull §12.1, p. 255; §12.3, p. 258] and **exotic options** (barrier and Asian options) in Chapter 26 [Hull §12.1, p. 255; §26.9, p. 607; §26.13, p. 613].

### 8. Retrieval check
1. **Question:** Why does a bank need the underlying stock portfolio to pay a positive dividend yield to profitably issue a standard at-the-money principal-protected note?
   **Answer:** Without dividends, Equation (11.4) shows that the call option costs at least \\(S_0 - K e^{-rT}\\), which equals or exceeds the entire cash left over after buying the zero-coupon bond (\\(1,000 - 1,000 e^{-rT}\\)), leaving no room for bank profit [Hull §12.1, p. 256].
2. **Question:** Name two ways a bank can make a principal-protected note viable when interest rates are low or volatility is high.
   **Answer:** The bank can increase the note's maturity, raise the option's strike price, cap the investor's return (a bull spread), base the return on the average asset price, or add a knockout barrier [Hull §12.1, p. 255].

### 9. Sources and verification notes
- **Pages used:** Hull 9e, §12.1, pp. 254–256 (and §11.3, p. 239 for Equation 11.4).
- **Printed numbers copied:**
  - Example 12.1: \\(3\\)-year rate \\(= 6\%\\), \\(1,000 e^{-0.06 \times 3} = \$835.27\\), difference \\(= \$164.73\\), portfolio value \\(= \$1,000\\), dividend yield \\(= 1.5\%\\), volatility \\(< 15\%\\) [p. 254].
  - Credit crisis reference: Lehman Brothers failure in \\(2008\\) [p. 255].
  - Sensitivity cases: \\(r = 3\%\\) gives \\(1,000 - 1,000 e^{-0.03 \times 3} = \$86.07\\); \\(r = 6\%\\) with \\(25\%\\) volatility gives option price \\(\approx \$221\\); \\(15\%\\) strike-price rise example; \\(r = 3\%\\) with \\(15\%\\) volatility and \\(1.5\%\\) dividend yield gives \\(3\\)-year option \\(\approx \$119\\) (vs. \\(\$86.07\\)), \\(10\\)-year option \\(\approx \$217\\) (vs. \\(\$259.18\\)), and \\(20\\)-year option \\(\approx \$281\\) (vs. \\(\$451.19\\)) [p. 255].

---

## 12.2 Trading an option and the underlying asset
### 1. Likely beginner question or confusion
If I already own a stock, why would I sell a call option on it (a covered call) or buy a put option on it (a protective put)—and why do the resulting profit charts look just like single options by themselves [Hull §12.2, p. 256–257]?

### 2. Plain-language explanation
Throughout Chapter 12, profit is calculated simply as **final payoff minus initial cost**, ignoring the time value of money (discounting) [Hull §12.2, p. 256]. When you combine one share of a stock with one European option on that stock, you get four classic positions [Hull §12.2, p. 256–257]:
1. **Writing a covered call** (long stock \\(+\\) short call): Your stock "covers" the short call if the stock price surges, capping your upside in exchange for the call premium up front [Hull §12.2, p. 256]. Its profit shape matches a **short put** [Hull §12.2, p. 257].
2. **Reverse of a covered call** (short stock \\(+\\) long call): Its profit shape matches a **long put** [Hull §12.2, p. 256–257].
3. **Protective put** (long stock \\(+\\) long put): The put acts like insurance, setting a floor under your losses while keeping upside gains [Hull §12.2, p. 256]. Its profit shape matches a **long call** [Hull §12.2, p. 257].
4. **Reverse of a protective put** (short stock \\(+\\) short put): Its profit shape matches a **short call** [Hull §12.2, p. 256–257].

Why do these combinations mirror single options? **Put–call parity** guarantees that holding a stock plus a put has the exact same payoff as holding a call plus cash, and holding a stock minus a call has the exact same payoff as cash minus a put [Hull §12.2, p. 257–258].

### 3. Concrete intuitive example
The book illustrates these four combinations graphically in **Figure 12.1** without a numbered numerical example [Hull §12.2, p. 256–257].

`HYPOTHETICAL` numerical illustration: Suppose you buy 1 share of a non-dividend-paying stock for \\(S_0 = \$50\\) and buy a 3-month European put with strike \\(K = \$50\\) for \\(p = \$3\\) (a **protective put**) [Hull §12.2, p. 256]. Your total initial cost is \\(\$53\\).
- If the stock falls to \\(\$35\\) at expiration, you exercise the put to sell the share for \\(\$50\\), so your payoff is \\(\$50\\) and your profit is \\(\$50 - \$53 = -\$3\\) (your loss is capped at \\(-\$3\\)).
- If the stock rises to \\(\$65\\) at expiration, the put expires worthless, your share is worth \\(\$65\\), and your profit is \\(\$65 - \$53 = +\$12\\).
- Notice that this profit pattern (flat \\(-\$3\\) below \\(\$50\\), rising dollar-for-dollar above \\(\$50\\)) has the exact same shape as buying a single call option [Hull §12.2, p. 257].

### 4. Step-by-step mechanics, formulas and calculations
Section 12.2 presents **Equation (12.1)** (put–call parity with dividends) and its algebraic rearrangement [Hull §12.2, p. 257–258]:

```latex
p + S_0 = c + K e^{-rT} + D \quad \text{(Equation 12.1)}
```
Where:
- \\(p\\): price of a European put option (dollars, \\(\$\\))
- \\(S_0\\): current stock price (dollars, \\(\$\\))
- \\(c\\): price of a European call option (dollars, \\(\$\\))
- \\(K\\): common strike price of both the call and put (dollars, \\(\$\\))
- \\(r\\): continuously compounded risk-free interest rate (decimal per year)
- \\(T\\): common time to maturity of both options (years)
- \\(D\\): present value of dividends anticipated during the life of the options (dollars, \\(\$\\))

Rearranging Equation (12.1) for a covered call (\\(S_0 - c\\)) gives [Hull §12.2, p. 258]:

```latex
S_0 - c = K e^{-rT} + D - p
```
Where:
- \\(S_0 - c\\): value of a covered call (long stock plus short European call) (dollars, \\(\$\\))
- \\(K e^{-rT} + D\\): cash amount equal to the present value of the strike price plus anticipated dividends (dollars, \\(\$\\))
- \\(-p\\): short position in a European put option (dollars, \\(\$\\))

**Step-by-step equivalences from Equation (12.1) [Hull §12.2, p. 257–258]:**
1. **Protective put (\\(p + S_0\\)):** Equals \\(c + (K e^{-rT} + D)\\), which is a **long European call** plus cash, explaining why Figure 12.1c looks like a long call [Hull §12.2, p. 257].
2. **Reverse protective put (\\(-p - S_0\\)):** Equals \\(-c - (K e^{-rT} + D)\\), which looks like a **short call** (Figure 12.1d) [Hull §12.2, p. 257].
3. **Covered call (\\(S_0 - c\\)):** Equals \\((K e^{-rT} + D) - p\\), which is cash plus a **short European put**, explaining why Figure 12.1a looks like a short put [Hull §12.2, p. 257–258].
4. **Reverse covered call (\\(c - S_0\\)):** Equals \\(p - (K e^{-rT} + D)\\), which looks like a **long put** (Figure 12.1b) [Hull §12.2, p. 258].

No numerical worked example or table is printed in Section 12.2 [Hull §12.2, p. 256–258].

### 5. Terms, acronyms, symbols and units defined
- **Writing a covered call** — holding a long position in the underlying stock while selling (writing) a call option on that stock — strategy [Hull §12.2, p. 256].
- **Protective put** — holding a long position in the underlying stock while buying a put option on that stock — strategy [Hull §12.2, p. 256].
- **Put–call parity** — the no-arbitrage relationship linking European call and put prices with the same strike price and maturity to the stock price, cash, and dividends — equation [Hull §11.4, p. 242; §12.2, p. 257].
- **\\(S_T\\)** — terminal stock price at option expiration — dollars (\\(\$\\)) [Hull §12.2, p. 257].
- **\\(D\\)** — present value of dividends anticipated during the life of the options — dollars (\\(\$\\)) [Hull §12.2, p. 257].
- **\\(p, c, S_0, K, r, T\\)** — European put price (\\(\$\\)), European call price (\\(\$\\)), current stock price (\\(\$\\)), strike price (\\(\$\\)), continuously compounded risk-free rate (decimal/year), and time to maturity (years) [Hull §12.2, p. 257].

### 6. Common misconception and correction
- **Misconception:** Writing a covered call is a "safe" strategy with limited risk because you already own the shares, whereas selling a naked put is risky.
- **Correction:** By put–call parity (\\(S_0 - c = K e^{-rT} + D - p\\)), a covered call has the **exact same profit pattern and downside exposure** as selling a naked put—if the stock plunges, you suffer the full drop in the stock's value minus only the call premium received [Hull §12.2, p. 257–258; §19.3, p. 402 fn. 3].

### 7. Connections
- **Backward:** Relies on Chapter 10's single-option profit diagrams (and the convention of ignoring discounting in profit calculations) [Hull §10, p. 213; §12.2, p. 256–257], Chapter 10's covered-call margin rules [Hull §10.7, p. 225], and Chapter 11's put–call parity with dividends [Hull §11.4, p. 242; §11.7, p. 249; §12.2, p. 257].
- **Forward:** Used in Chapter 17 for portfolio insurance with index puts [Hull §17, p. 377], and in Chapter 19 to contrast covered positions with dynamic delta hedging and synthetic portfolio insurance [Hull §19.2–19.3, p. 401–402; §19.13, p. 420].

### 8. Retrieval check
1. **Question:** How is "profit" defined in Chapter 12's option strategy diagrams?
   **Answer:** Profit is calculated as the final payoff minus the initial cost, without any discounting for the time value of money [Hull §12.2, p. 256].
2. **Question:** Which single-option position has the same profit pattern as (a) a covered call and (b) a protective put?
   **Answer:** (a) A covered call has the same profit pattern as a short put, and (b) a protective put has the same profit pattern as a long call [Hull §12.2, p. 257].

### 9. Sources and verification notes
- **Pages used:** Hull 9e, §12.2, pp. 256–258 (plus §19.3, p. 402 fn. 3 for the covered-call/naked-put equivalence note).
- **Printed numbers copied:** Equation number `(12.1)` and Figure number `12.1` (a, b, c, d) [pp. 256–258]. No numerical worked examples or tables are printed in §12.2 (the \\(\$50\\), \\(\$3\\), \\(\$35\\), \\(\$65\\), \\(-\$3\\), \\(+\$12\\) numbers in Section 3 are `HYPOTHETICAL`).

## 12.3 Spreads
### 1. Likely beginner question or confusion
Why would a trader buy one option and simultaneously sell another option of the same type—giving up part of the upside—instead of just buying a single call or put [Hull §12.3, p. 258–260]?

### 2. Plain-language explanation
A **spread** trading strategy combines two or more options of the **same type** (all calls or all puts) on the same stock [Hull §12.3, p. 258]. By selling one option while buying another, you collect a premium that reduces your upfront cost (or even brings cash in), in exchange for capping your maximum profit [Hull §12.3, p. 258–261].

Section 12.3 covers six spread families tailored to different market views [Hull §12.3, p. 258–266]:
1. **Bull spread:** For a trader who expects the stock price to rise moderately. You buy a call (or put) at a lower strike price \\(K_1\\) and sell a call (or put) at a higher strike price \\(K_2\\) with the same expiration. Both upside gains and downside losses are limited [Hull §12.3, p. 258–259].
2. **Bear spread:** For a trader who expects the stock price to fall moderately. You buy a put (or call) at a higher strike price \\(K_2\\) and sell a put (or call) at a lower strike price \\(K_1\\) with the same expiration [Hull §12.3, p. 259–261].
3. **Box spread:** Combines a bull call spread and a bear put spread with the same two strike prices (\\(K_1\\) and \\(K_2\\)). With European options, the payoff at maturity is guaranteed to be \\(K_2 - K_1\\), so it behaves like a riskless bond and serves as an arbitrage check [Hull §12.3, p. 262].
4. **Butterfly spread:** Uses three strike prices (\\(K_1 < K_2 < K_3\\), with \\(K_2\\) halfway between \\(K_1\\) and \\(K_3\\)). Buying the outer strikes (\\(K_1\\) and \\(K_3\\)) and selling two of the middle strike (\\(K_2\\)) profits if the stock price stays close to \\(K_2\\), with a small limited loss if it moves sharply. Doing the reverse (**shorting** a butterfly spread) yields a modest profit on a big move [Hull §12.3, p. 262–265].
5. **Calendar spread:** Uses two options with the **same strike price** but **different expiration dates**—selling the shorter-maturity option and buying the longer-maturity option. Evaluated when the short-maturity option expires, it profits if the stock price is near the strike price and loses if the stock price is far above or below it (**reverse calendar spread** does the opposite) [Hull §12.3, p. 265–266].
6. **Diagonal spread:** Uses two options where **both** the strike price and the expiration date differ, expanding the range of possible profit patterns [Hull §12.3, p. 266].

### 3. Concrete intuitive example
In **Example 12.2 (Bull Spread with Calls)**, suppose you expect a stock to rise moderately over the next 3 months [Hull §12.3, p. 259]:
- You buy a 3-month European call with a strike price of \\(\$30\\) for \\(\$3\\) [Hull §12.3, p. 259].
- To lower your cost, you sell a 3-month European call with a strike price of \\(\$35\\) for \\(\$1\\) [Hull §12.3, p. 259].
- Your net upfront cost is only \\(\$3 - \$1 = \$2\\) instead of \\(\$3\\) [Hull §12.3, p. 259].
- If the stock finishes at or below \\(\$30\\), both options expire worthless and you lose your \\(\$2\\) cost [Hull §12.3, p. 259]. If it finishes between \\(\$30\\) and \\(\$35\\), your profit is \\(S_T - 32\\) [Hull §12.3, p. 259]. If it finishes at or above \\(\$35\\), the two options cap your payoff at \\(\$5\\), giving a maximum net profit of \\(\$5 - \$2 = \$3\\) [Hull §12.3, p. 259].

### 4. Step-by-step mechanics, formulas and calculations
There are no numbered equations in Section 12.3; the box spread valuation uses continuous discounting [Hull §12.3, p. 262]:

```latex
\text{Box Spread Value} = (K_2 - K_1) e^{-rT}
```
Where:
- \\(K_1\\): lower strike price (dollars, \\(\$\\))
- \\(K_2\\): higher strike price (dollars, \\(\$\\))
- \\(r\\): continuously compounded risk-free interest rate (decimal per year)
- \\(T\\): time to expiration (years)

#### Table 12.1: Payoff from a Bull Spread Created Using Calls (\\(K_1 < K_2\\)) [Hull §12.3, p. 258]
| Stock price range | Payoff from long call option | Payoff from short call option | Total payoff |
|---|---|---|---|
| \\(S_T \le K_1\\) | \\(0\\) | \\(0\\) | \\(0\\) |
| \\(K_1 < S_T < K_2\\) | \\(S_T - K_1\\) | \\(0\\) | \\(S_T - K_1\\) |
| \\(S_T \ge K_2\\) | \\(S_T - K_1\\) | \\(-(S_T - K_2)\\) | \\(K_2 - K_1\\) |

**Worked Example 12.2 (Bull Call Spread) [Hull §12.3, p. 259]:**
- **Inputs:** Buy 3-month European call (\\(K_1 = \$30\\)) at \\(\$3\\); sell 3-month European call (\\(K_2 = \$35\\)) at \\(\$1\\).
- **Initial cost:** \\(\$3 - \$1 = \$2\\).
- **Profit table (payoff minus \\(\$2\\)):**
  - \\(S_T \le 30\\): \\(-2\\)
  - \\(30 < S_T < 35\\): \\(S_T - 32\\)
  - \\(S_T \ge 35\\): \\(3\\)

#### Table 12.2: Payoff from a Bear Spread Created with Put Options (\\(K_1 < K_2\\)) [Hull §12.3, p. 260–261]
| Stock price range | Payoff from long put option | Payoff from short put option | Total payoff |
|---|---|---|---|
| \\(S_T \le K_1\\) | \\(K_2 - S_T\\) | \\(-(K_1 - S_T)\\) | \\(K_2 - K_1\\) |
| \\(K_1 < S_T < K_2\\) | \\(K_2 - S_T\\) | \\(0\\) | \\(K_2 - S_T\\) |
| \\(S_T \ge K_2\\) | \\(0\\) | \\(0\\) | \\(0\\) |

**Worked Example 12.3 (Bear Put Spread) [Hull §12.3, p. 261]:**
- **Inputs:** Buy 3-month European put (\\(K_2 = \$35\\)) at \\(\$3\\); sell 3-month European put (\\(K_1 = \$30\\)) at \\(\$1\\).
- **Initial cost:** \\(\$3 - \$1 = \$2\\).
- **Profit table (payoff minus \\(\$2\\)):**
  - \\(S_T \le 30\\): \\(+3\\)
  - \\(30 < S_T < 35\\): \\(33 - S_T\\)
  - \\(S_T \ge 35\\): \\(-2\\)

#### Table 12.3: Payoff from a Box Spread (\\(K_1 < K_2\\)) [Hull §12.3, p. 262]
| Stock price range | Payoff from bull call spread | Payoff from bear put spread | Total payoff |
|---|---|---|---|
| \\(S_T \le K_1\\) | \\(0\\) | \\(K_2 - K_1\\) | \\(K_2 - K_1\\) |
| \\(K_1 < S_T < K_2\\) | \\(S_T - K_1\\) | \\(K_2 - S_T\\) | \\(K_2 - K_1\\) |
| \\(S_T \ge K_2\\) | \\(K_2 - K_1\\) | \\(0\\) | \\(K_2 - K_1\\) |

**Business Snapshot 12.1 (Losing Money with Box Spreads) [Hull §12.3, p. 263]:**
- **Inputs:** Stock price \\(= \$50\\), volatility \\(= 30\%\\), no dividends, \\(r = 8\%\\), \\(T = 2/12\\) years, \\(K_1 = 55\\), \\(K_2 = 60\\), offer to sell CBOE 2-month box spread for \\(\$5.10\\).
- **European theoretical box value:** \\(5 e^{-0.08 \times 2/12} = \$4.93\\).
- **DerivaGem option prices:**
  - Call (\\(K = 60\\)): European \\(0.26\\), American \\(0.26\\)
  - Call (\\(K = 55\\)): European \\(0.96\\), American \\(0.96\\)
  - Put (\\(K = 60\\)): European \\(9.46\\), American \\(10.00\\)
  - Put (\\(K = 55\\)): European \\(5.23\\), American \\(5.44\\)
- **Spread values:**
  - Bull call spread: \\(0.96 - 0.26 = \$0.70\\) (same for European and American).
  - Bear put spread: \\(9.46 - 5.23 = \$4.23\\) (European); \\(10.00 - 5.44 = \$4.56\\) (American).
  - Combined box spread: \\(0.70 + 4.23 = \$4.93\\) (European) vs. \\(0.70 + 4.56 = \$5.26\\) (American).
- **Result:** Selling the CBOE (American) box spread for \\(\$5.10\\) is a bad trade because the short \\(\$60\\) put would be exercised almost immediately [Hull §12.3, p. 263].

#### Table 12.4: Payoff from a Butterfly Spread (with \\(K_2 = 0.5(K_1 + K_3)\\)) [Hull §12.3, p. 264]
| Stock price range | Payoff from first long call | Payoff from second long call | Payoff from short calls | Total payoff |
|---|---|---|---|---|
| \\(S_T \le K_1\\) | \\(0\\) | \\(0\\) | \\(0\\) | \\(0\\) |
| \\(K_1 < S_T \le K_2\\) | \\(S_T - K_1\\) | \\(0\\) | \\(0\\) | \\(S_T - K_1\\) |
| \\(K_2 < S_T < K_3\\) | \\(S_T - K_1\\) | \\(0\\) | \\(-2(S_T - K_2)\\) | \\(K_3 - S_T\\) |
| \\(S_T \ge K_3\\) | \\(S_T - K_1\\) | \\(S_T - K_3\\) | \\(-2(S_T - K_2)\\) | \\(0\\) |

**Butterfly Spread Example (Calls) [Hull §12.3, p. 264]:**
- **Inputs:** Stock price \\(= \$61\\); 6-month European calls with strikes \\(\$55\\) (\\(\$10\\)), \\(\$60\\) (\\(\$7\\)), and \\(\$65\\) (\\(\$5\\)).
- **Strategy:** Buy 1 call (\\(K_1 = \$55\\)), buy 1 call (\\(K_3 = \$65\\)), sell 2 calls (\\(K_2 = \$60\\)).
- **Cost:** \\(\$10 + \$5 - (2 \times \$7) = \$1\\).
- **Outcomes:** Net loss of \\(\$1\\) if \\(S_T > \$65\\) or \\(S_T < \$55\\); profit if \\(S_T\\) is between \\(\$56\\) and \\(\$64\\); maximum profit of \\(\$4\\) at \\(S_T = \$60\\) [Hull §12.3, p. 264].

### 5. Terms, acronyms, symbols and units defined
- **Spread** — an option trading strategy involving two or more options of the same type (all calls or all puts) — strategy [Hull §12.3, p. 258].
- **Bull spread** — buying a call (or put) with strike \\(K_1\\) and selling a call (or put) with higher strike \\(K_2\\) and the same expiration — strategy [Hull §12.3, p. 258–259].
- **Bear spread** — buying a put (or call) with strike \\(K_2\\) and selling a put (or call) with lower strike \\(K_1\\) and the same expiration — strategy [Hull §12.3, p. 259–261].
- **Box spread** — a bull call spread combined with a bear put spread using the same two strike prices \\(K_1\\) and \\(K_2\\) — strategy [Hull §12.3, p. 262].
- **Butterfly spread** — buying options at outer strikes \\(K_1\\) and \\(K_3\\) and selling two options at middle strike \\(K_2 = 0.5(K_1 + K_3)\\) — strategy [Hull §12.3, p. 262–264].
- **Calendar spread** — selling a short-maturity option and buying a longer-maturity option with the same strike price (neutral if \\(K \approx S_0\\), bullish if higher \\(K\\), bearish if lower \\(K\\); reversed by buying short-maturity and selling long-maturity) — strategy [Hull §12.3, p. 265–266].
- **Diagonal spread** — a long option and a short option of the same type where both the strike price and the expiration date differ — strategy [Hull §12.3, p. 266].
- **\\(K_1, K_2, K_3\\)** — option strike prices — dollars (\\(\$\\)) [Hull §12.3, p. 258–264].
- **\\(S_T\\)** — terminal stock price at option expiration — dollars (\\(\$\\)) [Hull §12.3, p. 258].

### 6. Common misconception and correction
- **Misconception:** A box spread is always worth \\((K_2 - K_1)e^{-rT}\\), so selling an exchange-traded stock-option box spread above that price is guaranteed free money.
- **Correction:** That riskless payoff applies **only to European options**; exchange-traded stock options (such as on the CBOE) are **American**, meaning the short high-strike put can be exercised early against you and cause a loss [Hull §12.3, p. 262–263].

### 7. Connections
- **Backward:** Relies on Chapter 11's rule that call prices decrease and put prices increase as strike price increases (which determines whether a spread requires an initial cash outflow or inflow) [Hull §11.1, p. 235–236; §12.3, p. 258–261], put–call parity for butterfly spread cost equivalence [Hull §11.4, p. 242; §12.3, p. 264], and American vs. European early-exercise differences [Hull §11.5–11.6, p. 245–247; §12.3, p. 263].
- **Forward:** Section 12.5 uses the butterfly spread's "spike" payoff to build arbitrary payoffs [Hull §12.5, p. 269–270]; Chapter 19 uses a short butterfly spread as a stress-testing counterexample [Hull §19.11, p. 416]; Chapter 20's Appendix uses butterfly spreads to extract implied probability distributions [Hull §20, p. 447–448]; Chapter 26 groups spreads under *packages* [Hull §26.1, p. 598]; and Chapter 35 shows weather derivative caps create bull spreads [Hull §35.2, p. 785].

### 8. Retrieval check
1. **Question:** How do the initial cash flows differ between a bull spread created from calls and a bull spread created from puts?
   **Answer:** A bull spread created from calls requires an initial investment (cash outflow), whereas a bull spread created from puts produces a positive up-front cash flow (ignoring margin requirements) [Hull §12.3, p. 258–259].
2. **Question:** Why does a butterfly spread created from calls cost the same upfront as one created from puts with the same strikes and maturity?
   **Answer:** Put–call parity shows that the initial investment is identical in both cases [Hull §12.3, p. 264].

### 9. Sources and verification notes
- **Pages used:** Hull 9e, §12.3, pp. 258–266.
- **Printed numbers copied:**
  - Table 12.1 [p. 258]; Example 12.2: `3`-month calls, `K1 = $30` (`$3`), `K2 = $35` (`$1`), payoff `$5`, cost `$2`, profits `-2`, `ST - 32`, `3` [p. 259].
  - Table 12.2 [p. 260–261]; Example 12.3: `3`-month puts, `K2 = $35` (`$3`), `K1 = $30` (`$1`), payoff `$5`, cost `$2`, profits `+3`, `33 - ST`, `-2` [p. 261].
  - Table 12.3 [p. 262]; Business Snapshot 12.1: stock `$50`, volatility `30%`, `r = 8%`, `2`-month box, strikes `$55` and `$60`, offer `$5.10`, `5e^{-0.08*2/12} = $4.93`, table prices (`0.26`, `0.26`, `0.96`, `0.96`, `9.46`, `10.00`, `5.23`, `5.44`), bull call `0.96 - 0.26 = $0.70`, bear put `9.46 - 5.23 = $4.23` and `10.00 - 5.44 = $4.56`, combined `$4.93` and `$5.26` [p. 263].
  - Table 12.4 (`K2 = 0.5(K1 + K3)`) and Butterfly example: stock `$61`, `6`-month calls at `$55` (`$10`), `$60` (`$7`), `$65` (`$5`), cost `$1`, profit between `$56` and `$64`, max profit `$4` at `$60` [p. 264].

---

## 12.4 Combinations
### 1. Likely beginner question or confusion
If a trader thinks a stock price is about to swing wildly—say, before an earnings announcement or lawsuit verdict—but has no idea whether it will shoot up or crash down, how can they profit without guessing the direction [Hull §12.4, p. 266–268]?

### 2. Plain-language explanation
A **combination** is an option strategy that mixes **both calls and puts** on the same stock [Hull §12.4, p. 266]. Section 12.4 covers four combinations designed to bet on the **size** of a price move rather than just its direction [Hull §12.4, p. 266–269]:
1. **Straddle:** Buy one European call and one European put with the **same strike price and expiration date** (**bottom straddle** / **straddle purchase**). You profit if the stock makes a large move in either direction, and lose if it finishes near the strike price. Selling both (**top straddle** / **straddle write**) is the reverse and is highly risky because losses are unlimited [Hull §12.4, p. 267].
2. **Strip:** Buy **one European call and two European puts** with the same strike price and expiration date. Used when you expect a big move and think a **price drop** is more likely than a rise [Hull §12.4, p. 268].
3. **Strap:** Buy **two European calls and one European put** with the same strike price and expiration date. Used when you expect a big move and think a **price increase** is more likely than a drop [Hull §12.4, p. 268].
4. **Strangle (bottom vertical combination):** Buy a European put and a European call with the **same expiration date** but **different strike prices**, where the call strike \\(K_2\\) is higher than the put strike \\(K_1\\). Compared with a straddle, a strangle costs less (so the worst-case loss in the middle is smaller), but the stock must move farther before you make a profit. Selling a strangle (**top vertical combination**) bets against big moves, but also carries unlimited potential loss [Hull §12.4, p. 269].

### 3. Concrete intuitive example
In the **straddle example**, suppose a stock currently trades at \\(\$69\\) and an investor expects a major move over the next 3 months [Hull §12.4, p. 267]:
- The investor buys a 3-month European call with strike \\(\$70\\) for \\(\$4\\) and a 3-month European put with strike \\(\$70\\) for \\(\$3\\), paying \\(\$7\\) upfront [Hull §12.4, p. 267].
- If the stock stays at \\(\$69\\), the call expires worthless and the put is worth \\(\$1\\), leaving a net loss of \\(\$6\\) [Hull §12.4, p. 267].
- If the stock finishes right at \\(\$70\\), both options expire worthless and the investor suffers the maximum loss of \\(\$7\\) [Hull §12.4, p. 267].
- If the stock jumps to \\(\$90\\), the call pays \\(\$20\\), yielding a \\(\$13\\) profit; if it drops to \\(\$55\\), the put pays \\(\$15\\), yielding an \\(\$8\\) profit [Hull §12.4, p. 267].

### 4. Step-by-step mechanics, formulas and calculations
There are no numbered equations in Section 12.4 [Hull §12.4, p. 266–269]. Payoffs are summarized in Tables 12.5 and 12.6:

#### Table 12.5: Payoff from a Straddle [Hull §12.4, p. 267]
| Range of stock price | Payoff from call | Payoff from put | Total payoff |
|---|---|---|---|
| \\(S_T \le K\\) | \\(0\\) | \\(K - S_T\\) | \\(K - S_T\\) |
| \\(S_T > K\\) | \\(S_T - K\\) | \\(0\\) | \\(S_T - K\\) |

**Straddle Worked Example [Hull §12.4, p. 267]:**
- **Inputs:** \\(S_0 = \$69\\), \\(K = \$70\\), \\(T = 3\\) months, call price \\(= \$4\\), put price \\(= \$3\\).
- **Up-front cost:** \\(\$4 + \$3 = \$7\\).
- **Outcomes at expiration:**
  - \\(S_T = \$69\\): call \\(= \$0\\), put \\(= \$1\\), net cost (loss) \\(= \$6\\).
  - \\(S_T = \$70\\): call \\(= \$0\\), put \\(= \$0\\), maximum loss \\(= \$7\\).
  - \\(S_T = \$90\\): call \\(= \$90 - \$70 = \$20\\), profit \\(= \$20 - \$7 = \$13\\).
  - \\(S_T = \$55\\): put \\(= \$70 - \$55 = \$15\\), profit \\(= \$15 - \$7 = \$8\\).

#### Table 12.6: Payoff from a Strangle (\\(K_1 < K_2\\)) [Hull §12.4, p. 269]
| Range of stock price | Payoff from call | Payoff from put | Total payoff |
|---|---|---|---|
| \\(S_T \le K_1\\) | \\(0\\) | \\(K_1 - S_T\\) | \\(K_1 - S_T\\) |
| \\(K_1 < S_T < K_2\\) | \\(0\\) | \\(0\\) | \\(0\\) |
| \\(S_T \ge K_2\\) | \\(S_T - K_2\\) | \\(0\\) | \\(S_T - K_2\\) |

### 5. Terms, acronyms, symbols and units defined
- **Combination** — an option strategy involving both calls and puts on the same stock — strategy [Hull §12.4, p. 266].
- **Straddle (bottom straddle / straddle purchase)** — buying a European call and a European put with the same strike price and expiration date — strategy [Hull §12.4, p. 267].
- **Top straddle (straddle write)** — selling a call and a put with the same strike price and expiration date — strategy [Hull §12.4, p. 267].
- **Strip** — buying one European call and two European puts with the same strike price and expiration date — strategy [Hull §12.4, p. 268].
- **Strap** — buying two European calls and one European put with the same strike price and expiration date — strategy [Hull §12.4, p. 268].
- **Strangle (bottom vertical combination)** — buying a European put (strike \\(K_1\\)) and a European call (strike \\(K_2 > K_1\\)) with the same expiration date — strategy [Hull §12.4, p. 269].
- **Top vertical combination** — selling a strangle (short put at \\(K_1\\) and short call at \\(K_2\\)) — strategy [Hull §12.4, p. 269].
- **\\(K, K_1, K_2\\)** — option strike prices — dollars (\\(\$\\)) [Hull §12.4, p. 267, 269].
- **\\(S_T\\)** — terminal stock price at expiration — dollars (\\(\$\\)) [Hull §12.4, p. 267, 269].

### 6. Common misconception and correction
- **Misconception:** If you know a takeover bid or major lawsuit ruling is about to happen, buying a straddle is an easy way to profit.
- **Correction:** As **Business Snapshot 12.2** explains, if other market participants also expect a big jump, option prices will already be much higher than normal—shifting the straddle's V-shaped profit curve downward so that an even larger stock price move is required just to break even [Hull §12.4, p. 268].

### 7. Connections
- **Backward:** Builds on single-option payoffs from Chapter 10 [Hull §10.2, p. 215–217] and contrasts with the more conservative **reverse butterfly spread** from Section 12.3 for trading big moves [Hull §12, p. 254; §12.3, p. 265].
- **Forward:** Chapter 26 classifies straddles and strangles as **packages** [Hull §26.1, p. 598].

### 8. Retrieval check
1. **Question:** When would a trader choose a strip instead of a strap?
   **Answer:** A trader chooses a strip (1 call, 2 puts) when expecting a large stock price move and believing a decrease is more likely than an increase; a strap (2 calls, 1 put) is chosen when an increase is considered more likely [Hull §12.4, p. 268].
2. **Question:** What is the main trade-off between a strangle and a straddle?
   **Answer:** In a strangle, the downside loss if the stock price ends up near the center is smaller, but the stock price must move farther to make a profit [Hull §12.4, p. 269].

### 9. Sources and verification notes
- **Pages used:** Hull 9e, §12.4, pp. 266–269 (plus §12, p. 254 for the reverse butterfly contrast and §26.1, p. 598 for packages).
- **Printed numbers copied:**
  - Straddle example: stock `$69`, `3`-month expiration, strike `$70`, call `$4`, put `$3`, upfront investment `$7`, loss `$6` at `$69`, loss `$7` at `$70`, profit `$13` at `$90`, profit `$8` at `$55` [p. 267].
  - Table 12.5 [p. 267], Business Snapshot 12.2 [p. 268], Table 12.6 [p. 269].

## 12.5 Other payoffs
### 1. Likely beginner question or confusion
Why did we only learn a handful of named strategies (bull spreads, butterflies, straddles)—what if a trader wants a completely custom payoff shape at expiration, and how could standard options possibly build any curve [Hull §12.5, p. 269–270]?

### 2. Plain-language explanation
The strategies covered earlier in Chapter 12 are only a few examples of the profit patterns options can produce [Hull §12.5, p. 269]. In theory, if European options expiring at time \\(T\\) were available at **every single possible strike price**, you could obtain **any** payoff function at time \\(T\\) [Hull §12.5, p. 269–270].

The easiest way to see why uses **butterfly spreads** [Hull §12.5, p. 270]:
1. Recall that a butterfly spread buys one option at a lower strike \\(K_1\\), buys one option at a higher strike \\(K_3\\), and sells two options at the midpoint strike \\(K_2\\) [Hull §12.5, p. 270].
2. Its payoff—shown in **Figure 12.13**—is zero everywhere outside \\(K_1\\) and \\(K_3\\) and rises to a peak at \\(K_2\\), forming a **spike** [Hull §12.5, p. 269–270].
3. As \\(K_1\\) and \\(K_3\\) move closer together, the spike becomes smaller and narrower [Hull §12.5, p. 270]. By combining a large number of these very small spikes side by side (weighted as needed), you can approximate any payoff function as accurately as desired [Hull §12.5, p. 270].

### 3. Concrete intuitive example
Section 12.5 illustrates this conceptually with **Figure 12.13** and does not print a numerical worked example [Hull §12.5, p. 269–270].

`HYPOTHETICAL` illustration: Suppose a trader wants a custom payoff that pays \\(\$10\\) if the stock finishes at \\(\$50\\) and \\(\$4\\) if the stock finishes at \\(\$60\\), with \\(\$0\\) elsewhere. Using the building-block idea in Figure 12.13, the trader can place one narrow butterfly spread centered at \\(K_2 = \$50\\) (say, \\(K_1 = \$49, K_3 = \$51\\), scaled up) and a second narrow butterfly spread centered at \\(K_2 = \$60\\) (\\(K_1 = \$59, K_3 = \$61\\), scaled up). Placing many narrow spikes side by side traces out any smooth target payoff curve [Hull §12.5, p. 270].

### 4. Step-by-step mechanics, formulas and calculations
There are **no numbered equations, worked numerical examples, or tables** in Section 12.5 (`NOT IN SOURCE` for numbered equations or tables in §12.5) [Hull §12.5, p. 269–270]. The strike-spacing condition stated in the text is:

```latex
K_1 < K_2 < K_3 \quad \text{and} \quad K_3 - K_2 = K_2 - K_1
```
Where:
- \\(K_1\\): lower strike price of the first long European option (dollars, \\(\$\\))
- \\(K_2\\): intermediate strike price of the two short European options (dollars, \\(\$\\))
- \\(K_3\\): higher strike price of the second long European option (dollars, \\(\$\\))
- \\(T\\): common expiration date of the European options (years)
- \\(S_T\\): terminal stock price at time \\(T\\) (dollars, \\(\$\\))

**Step-by-step logic [Hull §12.5, p. 269–270]:**
1. Buy European options with strikes \\(K_1\\) and \\(K_3\\), and sell \\(2\\) European options with strike \\(K_2\\) [Hull §12.5, p. 270].
2. This creates the localized **spike** payoff shown in Figure 12.13 [Hull §12.5, p. 269–270].
3. Move \\(K_1\\) and \\(K_3\\) closer together to shrink the spike, and combine a large number of these small spikes to approximate any desired payoff function at time \\(T\\) [Hull §12.5, p. 270].

### 5. Terms, acronyms, symbols and units defined
- **Butterfly spread** — a position created by buying options with strike prices \\(K_1\\) and \\(K_3\\) and selling two options with middle strike price \\(K_2\\) — strategy [Hull §12.5, p. 270].
- **Spike payoff** — the localized, triangle-shaped payoff produced by a butterfly spread (zero outside \\(K_1\\) and \\(K_3\\), peaking at \\(K_2\\)) — dollars (\\(\$\\)) [Hull §12.5, p. 269–270].
- **\\(K_1, K_2, K_3\\)** — option strike prices satisfying \\(K_1 < K_2 < K_3\\) and \\(K_3 - K_2 = K_2 - K_1\\) — dollars (\\(\$\\)) [Hull §12.5, p. 270].
- **\\(T\\)** — common expiration date of the European options — years [Hull §12.5, p. 270].
- **\\(S_T\\)** — stock price at expiration time \\(T\\) — dollars (\\(\$\\)) [Hull §12.5, p. 269].

### 6. Common misconception and correction
- **Misconception:** A trader can always construct any exact payoff in the real market using butterfly spreads.
- **Correction:** Section 12.5 states this holds **in theory** if European options expiring at time \\(T\\) are available at **every single possible strike price** [Hull §12.5, p. 269–270]. In real markets, options trade only at discrete strike intervals, limiting how closely a payoff can be approximated.

### 7. Connections
- **Backward:** Relies directly on the **butterfly spread** construction and payoff analysis (Table 12.4) in Section 12.3 [Hull §12.3, p. 262–264; §12.5, p. 270].
- **Forward:** Used in the **Chapter 20 Appendix** (*Determining Implied Risk-Neutral Distributions from Volatility Smiles*), where a narrow butterfly spread across \\(K - \delta\\), \\(K\\), and \\(K + \delta\\) creates the same spike payoff (Figure 20A.1) to estimate the risk-neutral probability density \\(g(K)\\) in Equation (20A.2) [Hull §20, p. 447–448].

### 8. Retrieval check
1. **Question:** What condition must hold for European options in order to obtain *any* payoff function at time \\(T\\) in theory?
   **Answer:** European options expiring at time \\(T\\) must be available with **every single possible strike price** [Hull §12.5, p. 269–270].
2. **Question:** How can butterfly spreads approximate an arbitrary payoff function?
   **Answer:** A butterfly spread produces a spike-shaped payoff; by moving \\(K_1\\) and \\(K_3\\) closer together to make the spikes smaller and combining a large number of very small spikes, any payoff function can be approximated as accurately as desired [Hull §12.5, p. 270].

### 9. Sources and verification notes
- **Pages used:** Hull 9e, §12.5, pp. 269–270 (plus §12.3, pp. 262–264 for butterfly spreads, and §20 Appendix, pp. 447–448 for Figure 20A.1 and Equation 20A.2).
- **Printed numbers copied:** Figure `12.13`, strike labels `K1`, `K2`, `K3`, short-option quantity `2`, and `K3 - K2 = K2 - K1` [pp. 269–270]. No numerical worked examples, tables, or numbered equations appear in §12.5 (the \\(\$10\\), \\(\$50\\), \\(\$4\\), \\(\$60\\), \\(\$49\\), \\(\$51\\), \\(\$59\\), and \\(\$61\\) numbers in Section 3 are `HYPOTHETICAL`).
## Fact register

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (12.1) | `p + S_0 = c + K e^{-rT} + D` | `p`: price of a European put (\$); `S_0`: stock price (\$); `c`: price of a European call (\$); `K`: strike price of both call and put (\$); `r`: risk-free interest rate (per annum, continuously compounded); `T`: time to maturity of both call and put (years); `D`: present value of the dividends anticipated during the life of the options (\$) | pp. 256–258 (CHECK: exact page within Section 12.2) |

---

### Worked examples

#### Example 12.1 (p. 254; CHECK: continues on p. 255)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| 3-year interest rate (continuous compounding) | — | 6% | % (continuously compounded) |
| Principal / initial investment / zero-coupon bond principal / option strike price | — | \$1,000 | \$ |
| Time to maturity / life of note | — | 3 | years |
| Stock portfolio value | — | \$1,000 | \$ |
| Dividend yield | — | 1.5% | % per annum |
| Portfolio volatility (threshold for call price < \$164.73) | — | less than about 15% | % |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Present value of \\(1,000 (cost of 3-year zero-coupon bond) | — | \$835.27 | \\) | 2 decimal places |
| Difference (\$1,000 − \$835.27; funds available for call) | — | \$164.73 | \$ | 2 decimal places |
| 3-year at-the-money European call option cost | — | less than \\(164.73 |\\) | 2 decimal places |
| Investor payoff if portfolio goes down | — | \$1,000 | \$ | Exact integer |
| Investor payoff if portfolio increases | — | whatever \$1,000 invested in the portfolio would have grown to | \$ | — |

#### Example 12.2 (pp. 258–259; CHECK: exact page within Bull Spreads)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Long 3-month European call strike price | — | \$30 | \$ |
| Long 3-month European call price | — | \$3 | \$ |
| Short 3-month European call strike price | — | \$35 | \$ |
| Short 3-month European call price | — | \$1 | \$ |
| Time to expiration | — | 3 | months |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Cost of the strategy (\$3 − \$1) | — | \$2 | \$ | Exact integer |
| Payoff if stock price is above \$35 | — | \$5 | \$ | Exact integer |
| Payoff if stock price is below \\(30 | — | zero |\\) | Exact |
| Payoff if stock price is between \$30 and \$35 | — | amount by which the stock price exceeds \\(30 |\\) | Symbolic |
| Profit when \$S_T \le 30\\(| — | −2 |\\) | Exact integer |
| Profit when \$30 < S_T < 35\\(| — |\\)S_T - 32\\(|\\) | Symbolic |
| Profit when \$S_T > 35\\(| — | 3 |\\) | Exact integer |

#### Example 12.3 (pp. 260–261; CHECK: exact page within Bear Spreads)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Long 3-month European put strike price | — | \$35 | \$ |
| Long 3-month European put price | — | \$3 | \$ |
| Short 3-month European put strike price | — | \$30 | \$ |
| Short 3-month European put price | — | \$1 | \$ |
| Time to expiration | — | 3 | months |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Up-front cost (\$3 − \$1) | — | \$2 | \$ | Exact integer |
| Payoff if stock price is above \\(35 | — | zero |\\) | Exact |
| Payoff if stock price is below \$30 | — | \$5 | \$ | Exact integer |
| Payoff if stock price is between \$30 and \$35 | — | \$35 - S_T\$ | \$ | Symbolic |
| Profit when \$S_T \le 30\\(| — | +3 |\\) | Exact integer |
| Profit when \\(30 < S_T < 35\\) | — | \$33 - S_T\$ | \$ | Symbolic |
| Profit when \$S_T > 35\\(| — | −2 |\\) | Exact integer |

---

### Tables

#### Table 12.1 (pp. 258–259; CHECK: exact page within Bull Spreads) — Payoff from a bull spread created using calls

| Stock price range | Payoff from long call option | Payoff from short call option | Total payoff |
|---|---|---|---|
| \\(S_T \le K_1\\) *(CHECK: printed as `≤`, extracted as `6` in PDF text)* | 0 | 0 | 0 |
| \\(K_1 < S_T < K_2\\) | \\(S_T - K_1\\) | 0 | \\(S_T - K_1\\) |
| \\(S_T > K_2\\) | \\(S_T - K_1\\) | \\(-(S_T - K_2)\\) | \\(K_2 - K_1\\) |

#### Unnumbered Table in Example 12.2 (pp. 258–259; CHECK: unnumbered table, exact page) —## Fact register

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (12.1) | `p + S_0 = c + K e^{-rT} + D` | `p`: price of a European put (\$); `S_0`: stock price (\$); `c`: price of a European call (\$); `K`: strike price of both call and put (\$); `r`: risk-free interest rate (per annum, continuously compounded); `T`: time to maturity of both call and put (years); `D`: present value of the dividends anticipated during the life of the options (\$) | pp. 256–258 (CHECK: exact page) |

---

### Worked examples

#### Example 12.1 (p. 254; CHECK: continues on p. 255)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| 3-year interest rate (continuous compounding) | — | 6% | % |
| Principal / bond face value / option strike price | — | \$1,000 | \$ |
| Life of note / maturity | — | 3 | years |
| Stock portfolio value | — | \$1,000 | \$ |
| Dividend yield | — | 1.5% | % per annum |
| Portfolio volatility threshold | — | less than about 15% | % |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Present value of \\(1,000 (`1,000 e^{-0.06 × 3}`) | — | \$835.27 | \\) | 2 decimal places |
| Difference (`$1,000 - $835.27`) | — | \$164.73 | \$ | 2 decimal places |
| 3-year at-the-money European call cost | — | less than \\(164.73 |\\) | 2 decimal places |
| Payoff if portfolio goes down | — | \$1,000 | \$ | Exact integer |
| Payoff if portfolio increases | — | whatever \$1,000 invested in the portfolio would have grown to | \$ | — |

#### Example 12.2 (pp. 258–259; CHECK: exact page)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Long 3-month European call strike price | — | \$30 | \$ |
| Long 3-month European call price | — | \$3 | \$ |
| Short 3-month European call strike price | — | \$35 | \$ |
| Short 3-month European call price | — | \$1 | \$ |
| Expiration | — | 3 | months |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Cost of strategy (`$3 - $1`) | — | \$2 | \$ | Exact integer |
| Payoff if stock price > \$35 | — | \$5 | \$ | Exact integer |
| Payoff if stock price < \\(30 | — | zero |\\) | Exact |
| Payoff if \$30 < stock price < \$35 | — | amount by which the stock price exceeds \\(30 |\\) | Symbolic |
| Profit (`S_T <= 30`) | — | −2 | \$ | Exact integer |
| Profit (`30 < S_T < 35`) | — | S_T − 32 | \$ | Symbolic |
| Profit (`S_T > 35`) | — | 3 | \$ | Exact integer |

#### Example 12.3 (pp. 260–261; CHECK: exact page)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Long 3-month European put strike price | — | \$35 | \$ |
| Long 3-month European put price | — | \$3 | \$ |
| Short 3-month European put strike price | — | \$30 | \$ |
| Short 3-month European put price | — | \$1 | \$ |
| Expiration | — | 3 | months |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Up-front cost (`$3 - $1`) | — | \$2 | \$ | Exact integer |
| Payoff if stock price > \\(35 | — | zero |\\) | Exact |
| Payoff if stock price < \$30 | — | \$5 | \$ | Exact integer |
| Payoff if \$30 < stock price < \\(35 | — | 35 − S_T |\\) | Symbolic |
| Profit (`S_T <= 30`) | — | +3 | \$ | Exact integer |
| Profit (`30 < S_T < 35`) | — | 33 − S_T | \$ | Symbolic |
| Profit (`S_T > 35`) | — | −2 | \$ | Exact integer |

---

### Tables

#### Table 12.1 (pp. 258–259; CHECK: exact page)

*Payoff from a bull spread created using calls*

| Stock price range | Payoff from long call option | Payoff from short call option | Total payoff |
|---|---|---|---|
| \\(S_T \le K_1\\) *(CHECK: `≤` extracted as `6` in PDF)* | 0 | 0 | 0 |
| \\(K_1 < S_T < K_2\\) | \\(S_T - K_1\\) | 0 | \\(S_T - K_1\\) |
| \\(S_T > K_2\\) | \\(S_T - K_1\\) | \\(-(S_T - K_2)\\) | \\(K_2 - K_1\\) |

#### Unnumbered Table in Example 12.2 (pp. 258–259; CHECK: unnumbered, exact page)

| Stock price range | Profit |
|---|---|
| $S_T \le 30$ *(## Fact register

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (12.1) | `p + S_0 = c + K e^{-rT} + D` | `p`: European put price (\$); `S_0`: stock price (\$); `c`: European call price (\$); `K`: strike price of both call and put (\$); `r`: risk-free interest rate (per annum); `T`: time to maturity of both call and put (years); `D`: present value of anticipated dividends during option life (\$) | pp. 256–258 (CHECK: exact page) |

---

### Worked examples

#### Example 12.1 (p. 254; CHECK: continues on p. 255)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| 3-year interest rate (continuous compounding) | — | 6% | % |
| Principal / bond face value / option strike price | — | \$1,000 | \$ |
| Life of note / maturity | — | 3 | years |
| Stock portfolio value | — | \$1,000 | \$ |
| Dividend yield | — | 1.5% | % per annum |
| Portfolio volatility threshold | — | less than about 15% | % |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Present value of \\(1,000 (`1,000 e^{-0.06 × 3}`) | — | \$835.27 | \\) | 2 decimal places |
| Difference (`$1,000 - $835.27`) | — | \$164.73 | \$ | 2 decimal places |
| 3-year at-the-money European call cost | — | less than \\(164.73 |\\) | 2 decimal places |
| Payoff if portfolio goes down | — | \$1,000 | \$ | Exact integer |
| Payoff if portfolio increases | — | whatever \$1,000 invested in the portfolio would have grown to | \$ | — |

#### Example 12.2 (pp. 258–259; CHECK: exact page)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Long 3-month European call strike price | — | \$30 | \$ |
| Long 3-month European call price | — | \$3 | \$ |
| Short 3-month European call strike price | — | \$35 | \$ |
| Short 3-month European call price | — | \$1 | \$ |
| Expiration | — | 3 | months |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Cost of strategy (`$3 - $1`) | — | \$2 | \$ | Exact integer |
| Payoff if stock price > \$35 | — | \$5 | \$ | Exact integer |
| Payoff if stock price < \\(30 | — | zero |\\) | Exact |
| Payoff if \$30 < stock price < \$35 | — | amount by which the stock price exceeds \\(30 |\\) | Symbolic |
| Profit (`S_T <= 30`) | — | −2 | \$ | Exact integer |
| Profit (`30 < S_T < 35`) | — | S_T − 32 | \$ | Symbolic |
| Profit (`S_T > 35`) | — | 3 | \$ | Exact integer |

#### Example 12.3 (pp. 260–261; CHECK: exact page)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Long 3-month European put strike price | — | \$35 | \$ |
| Long 3-month European put price | — | \$3 | \$ |
| Short 3-month European put strike price | — | \$30 | \$ |
| Short 3-month European put price | — | \$1 | \$ |
| Expiration | — | 3 | months |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Up-front cost (`$3 - $1`) | — | \$2 | \$ | Exact integer |
| Payoff if stock price > \\(35 | — | zero |\\) | Exact |
| Payoff if stock price < \$30 | — | \$5 | \$ | Exact integer |
| Payoff if \$30 < stock price < \\(35 | — | 35 − S_T |\\) | Symbolic |
| Profit (`S_T <= 30`) | — | +3 | \$ | Exact integer |
| Profit (`30 < S_T < 35`) | — | 33 − S_T | \$ | Symbolic |
| Profit (`S_T > 35`) | — | −2 | \$ | Exact integer |

---

### Tables

*(Note: In the PDF text extraction, `≤` appears as `6` in inequalities; `CHECK:` is noted where exact page numbers within a section are not individually printed.)*

#### Table 12.1 (pp. 258–259; CHECK: exact page) — Payoff from a bull spread created using calls

| Stock price range | Payoff from long call option | Payoff from short call option | Total payoff |
|---|---|---|---|
| \\(S_T \le K_1\\) | 0 | 0 | 0 |
| \\(K_1 < S_T < K_2\\) | \\(S_T - K_1\\) | 0 | \\(S_T - K_1\\) |
| \\(S_T > K_2\\) | \\(S_T - K_1\\) | \\(-(S_T - K_2)\\) | \\(K_2 - K_1\\) |

#### Unnumbered Table in Example 12.2 (pp. 258–259; CHECK: unnumbered, exact page)

| Stock price range | Profit |
|---|---|
| \\(S_T \le 30\\) | −2 |
| \\(30 < S_T < 35\\) | \\(S_T - 32\\) |
| \\(S_T > 35\\) | 3 |

#### Table 12.2 (pp. 260–261; CHECK: exact page) —## Fact register

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (12.1) | `p + S_0 = c + K e^{-rT} + D` | `p`: price of a European put (\$); `S_0`: stock price (\$); `c`: price of a European call (\$); `K`: strike price of both call and put (\$); `r`: risk-free interest rate (per annum); `T`: time to maturity of both call and put (years); `D`: present value of the dividends anticipated during the life of the options (\$) | 256–258 (CHECK) |

### Worked examples

#### Example 12.1 (p. 254; CHECK: continues on p. 255)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| 3-year interest rate (continuous compounding) | — | 6% | % |
| Principal / bond face value / option strike price | — | \$1,000 | \$ |
| Life of note / maturity | — | 3 | years |
| Stock portfolio value | — | \$1,000 | \$ |
| Dividend yield | — | 1.5% | % per annum |
| Portfolio volatility threshold | — | less than about 15% | % |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Present value of $1,000 (`1,000e^{-0.06×3}`) | — | $835.27 | $ | 2 decimal places |
| Difference (`$1,000 - $835.27`) | — | \$164.73 | \$ | 2 decimal places |
| 3-year at-the-money European call cost | — | less than \\(164.73 |\\) | 2 decimal places |
| Payoff if portfolio goes down | — | \$1,000 | \$ | Exact integer |
| Payoff if portfolio increases | — | whatever \$1,000 invested in the portfolio would have grown to | \$ | — |

#### Example 12.2 (p. 258–259, CHECK)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Long 3-month European call strike price | — | $30 | $ |
| Long 3-month European call price | — | $3 | $ |
| Short 3-month European call strike price | — | $35 | $ |
| Short 3-month European call price | — | $1 | $ |
| Expiration | — | 3 | months |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Cost of strategy (`$3 - $1`) | — | $2 | $ | Exact integer |
| Payoff if stock price > $35 | — | $5 | $ | Exact integer |
| Payoff if stock price < $30 | — | zero | $ | Exact |
| Payoff if $30 < stock price < $35 | — | amount by which the stock price exceeds $30 | $ | Symbolic |
| Profit (`ST ≤ 30`) | — | −2 | $ | Exact integer |
| Profit (`30 < ST < 35`) | — | ST − 32 | $ | Symbolic |
| Profit (`ST > 35`) | — | 3 | $ | Exact integer |

#### Example 12.3 (p. 260–261, CHECK)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Long 3-month European put strike price | — | $35 | $ |
| Long 3-month European put price | — | $3 | $ |
| Short 3-month European put strike price | — | $30 | $ |
| Short 3-month European put price | — | $1 | $ |
| Expiration | — | 3 | months |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Up-front cost (`$3 - $1`) | — | $2 | $ | Exact integer |
| Payoff if stock price > $35 | — | zero | $ | Exact |
| Payoff if stock price < $30 | — | $5 | $ | Exact integer |
| Payoff if $30 < stock price < $35 | — | 35 − ST | $ | Symbolic |
| Profit (`ST ≤ 30`) | — | +3 | $ | Exact integer |
| Profit (`30 < ST < 35`) | — | 33 − ST | $ | Symbolic |
| Profit (`ST > 35`) | — | −2 | $ | Exact integer |

### Tables

*(CHECK: In the PDF text, `≤` is extracted as `6` in all payoff/profit range rows.)*

#### Table 12.1 (p. 258–259, CHECK) — Payoff from a bull spread created using calls

| Stock price range | Payoff from long call option | Payoff from short call option | Total payoff |
|---|---|---|---|
| ST ≤ K1 | 0 | 0 | 0 |
| K1 < ST < K2 | ST − K1 | 0 | ST − K1 |
| ST > K2 | ST − K1 | −(ST − K2) | K2 − K1 |

#### Unnumbered Table in Example 12.2 (p. 258–259, CHECK)

| Stock price range | Profit |
|---|---|
| ST ≤ 30 | −2 |
| 30 < ST < 3## Fact register

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (12.1) | `p + S_0 = c + K e^{-rT} + D` | `p`: European put price ($); `S_0`: stock price ($); `c`: European call price ($); `K`: strike price of both call and put ($); `r`: risk-free interest rate (per annum); `T`: time to maturity of both call and put (years); `D`: present value of anticipated dividends during option life ($) | 256–258 (CHECK) |

### Worked examples

#### Example 12.1 (p. 254; CHECK: continues on p. 255)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| 3-year interest rate (continuous compounding) | — | 6% | % |
| Principal / bond face value / option strike price | — | $1,000 | $ |
| Life of note / maturity | — | 3 | years |
| Stock portfolio value | — | $1,000 | $ |
| Dividend yield | — | 1.5% | % per annum |
| Portfolio volatility threshold | — | less than about 15% | % |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Present value of $1,000 (`1,000e^{-0.06×3}`) | — | $835.27 | $ | 2 decimal places |
| Difference (`$1,000 − $835.27`) | — | $164.73 | $ | 2 decimal places |
| 3-year at-the-money European call cost | — | less than $164.73 | $ | 2 decimal places |
| Payoff if portfolio goes down | — | $1,000 | $ | Exact integer |
| Payoff if portfolio increases | — | whatever $1,000 invested in the portfolio would have grown to | $ | — |

#### Example 12.2 (p. 258–259, CHECK)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Long 3-month European call strike price | — | $30 | $ |
| Long 3-month European call price | — | $3 | $ |
| Short 3-month European call strike price | — | $35 | $ |
| Short 3-month European call price | — | $1 | $ |
| Expiration | — | 3 | months |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Cost of strategy (`$3 − $1`) | — | $2 | $ | Exact integer |
| Payoff (`ST > $35` / `ST < $30` / `$30 < ST < $35`) | — | $5 / zero / `ST − 30` | $ | Exact integer / symbolic |
| Profit schedule (see inline table in Tables) | — | −2 (`ST ≤ 30`); `ST − 32` (`30 < ST < 35`); 3 (`ST > 35`) | $ | Exact integer / symbolic |

#### Example 12.3 (p. 260–261, CHECK)

| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Long 3-month European put strike price | — | $35 | $ |
| Long 3-month European put price | — | $3 | $ |
| Short 3-month European put strike price | — | $30 | $ |
| Short 3-month European put price | — | $1 | $ |
| Expiration | — | 3 | months |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Up-front cost (`$3 − $1`) | — | $2 | $ | Exact integer |
| Payoff (`ST > $35` / `ST < $30` / `$30 < ST < $35`) | — | zero / $5 / `35 − ST` | $ | Exact integer / symbolic |
| Profit schedule (see inline table in Tables) | — | +3 (`ST ≤ 30`); `33 − ST` (`30 < ST < 35`); −2 (`ST > 35`) | $ | Exact integer / symbolic |

### Tables

*(CHECK: In the PDF text, `≤` is extracted as `6` in payoff/profit range inequalities.)*

#### Table 12.1 (p. 258–259, CHECK) — Payoff from a bull spread created using calls

| Stock price range | Payoff from long call option | Payoff from short call option | Total payoff |
|---|---|---|---|
| ST ≤ K1 | 0 | 0 | 0 |
| K1 < ST < K2 | ST − K1 | 0 | ST − K1 |
| ST > K2 | ST − K1 | −(ST − K2) | K2 − K1 |

#### Unnumbered Table (Example 12.2) (p. 258–259, CHECK)

| Stock price range | Profit |
|---|---|
| ST ≤ 30 | −2 |
| 30 < ST < 35 | ST − 32 |
| ST > 35 | 3 |

#### Table 12.2 (p. 260–261, CHECK) — Payoff from a bear spread created with put options

| Stock price range | Payoff from long put option | Payoff from short put option | Total payoff |
|---|---|---|---|
| ST ≤ K1 | K2 − ST | −(K1 − ST) | K2 − K1 |
| K1 < ST < K2 | K2 − ST | 0 | K2 − K1 *(CHECK: printed `K2 − ST` in passage)* |
| ST > K2 | 0 | 0 | 0 |

*(Correction check: in Table 12.2, Total payoff for `K1 < ST < K2` is `K2 − ST` as printed in.)*

#### Unnumbered Table (Example 12.3) (p. 260–261, CHECK)

| Stock price range | Profit |
|---|---|
|
| ST ≤ 30 | +3 |
| 30 < ST < 35 | 33 − ST |
| ST > 35 | −2 |

#### Table 12.3 (p. 262, CHECK) — Payoff from a box spread

| Stock price range | Payoff from bull call spread | Payoff from bear put spread | Total payoff |
|---|---|---|---|
| ST ≤ K1 *(CHECK: `≤` extracted as `6` in PDF)* | 0 | K2 − K1 | K2 − K1 |
| K1 < ST < K2 | ST − K1 | K2 − ST | K2 − K1 |
| ST > K2 | K2 − K1 | 0 | K2 − K1 |

#### Unnumbered Table (Business Snapshot 12.1) (p. 263, CHECK)

| Option type | Strike price | European option price | American option price |
|---|---|---|---|
| Call | 60 | 0.26 | 0.26 |
| Call | 55 | 0.96 | 0.96 |
| Put | 60 | 9.46 | 10.00 |
| Put | 55 | 5.23 | 5.44 |

#### Table 12.4 (pp. 263–264, CHECK) — Payoff from a butterfly spread

| Stock price range | Payoff from first long call | Payoff from second long call | Payoff from short calls | Total payoff* |
|---|---|---|---|---|
| ST ≤ K1 *(CHECK: `≤` extracted as `6` in PDF)* | 0 | 0 | 0 | 0 |
| K1 < ST ≤ K2 *(CHECK: `≤` extracted as `6` in PDF)* | ST − K1 | 0 | 0 | ST − K1 |
| K2 < ST < K3 | ST − K1 | 0 | −2(ST − K2) | K3 − ST |
| ST > K3 | ST − K1 | ST − K3 | −2(ST − K2) | 0 |

*\* These payoffs are calculated using the relationship K2 = 0.5(K1 + K3).*

#### Unnumbered Table (Butterfly spread call prices) (p. 264, CHECK)

| Strike price (\$) | Call price (\$) |
|---|---|
| 55 | 10 |
| 60 | 7 |
| 65 | 5 |

#### Table 12.5 (p. 267, CHECK) — Payoff from a straddle

| Range of stock price | Payoff from call | Payoff from put | Total payoff |
|---|---|---|---|
| ST ≤ K *(CHECK: `≤` extracted as `6` in PDF)* | 0 | K − ST | K − ST |
| ST > K | ST − K | 0 | ST − K |

#### Table 12.6 (p. 269, CHECK) — Payoff from a strangle

| Range of stock price | Payoff from call | Payoff from put | Total payoff |
|---|---|---|---|
| ST ≤ K1 *(CHECK: `≤` extracted as `6` in PDF)* | 0 | K1 − ST | K1 − ST |
| K1 < ST <| ST ≤ K1 *(CHECK: `≤` extracted as `6` in PDF)* | 0 | K1 − ST | K1 − ST |
| K1 < ST < K2 | 0 | 0 | 0 |
| ST > K2 | ST − K2 | 0 | ST − K2 |

### Other numeric facts

*(Note: Chapter 12 has no appendix.)*

| Fact | Value as printed | Book page |
|---|---|---|
| Year Lehman Brothers failed (principal-protected notes example) | 2008 | 254–255 (CHECK) |
| Bank funds available for call in Example 12.1 if interest rate is 3% instead of 6% (`1,000 − 1,000e^{-0.03×3}`) | \$86.07 | 255 (CHECK) |
| Approximate option price in Example 12.1 if interest rate is 6% and volatility is 25% instead of 15% | \$221 | 255 (CHECK) |
| Number of types of bull spreads distinguished | Three | 259 (CHECK) |
| Business Snapshot 12.1: Stock price | \$50 | 263 (CHECK) |
| Business Snapshot 12.1: Volatility | 30% | 263 (CHECK) |
| Business Snapshot 12.1: Risk-free rate | 8% | 263 (CHECK) |
| Business Snapshot 12.1: Box spread maturity | 2 months | 263 (CHECK) |
| Business Snapshot 12.1: Box spread strike prices (`K1`, `K2`) | \$55, \$60 | 263 (CHECK) |
| Business Snapshot 12.1: Offered CBOE sale price for box spread | \$5.10 | 263 (CHECK) |
| Business Snapshot 12.1: Certain payoff in 2 months (European assumption) | \$5 | 263 (CHECK) |
| Business Snapshot 12.1: Theoretical European box spread value (`5e^{-0.08×2/12}`) | \$4.93 | 263 (CHECK) |
| Business Snapshot 12.1: Bull call spread cost (`0.96 − 0.26`) | \$0.70 | 263 (CHECK) |
| Business Snapshot 12.1: European bear put spread cost (`9.46 − 5.23`) | \$4.23 | 263 (CHECK) |
| Business Snapshot 12.1: American bear put spread cost (`10.00 − 5.44`) | \$4.56 | 263 (CHECK) |
| Business Snapshot 12.1: Combined European box spread value (`0.70 + 4.23`) | \$4.93 | 263 (CHECK) |
| Business Snapshot 12.1: Combined American box spread value (`0.70 + 4.56`) | \$5.26 | 263 (CHECK) |
| Butterfly spread numerical example: Current stock price | \$61 | 264 (CHECK) |
| Butterfly spread numerical example: Horizon / option maturity | 6 months | 264 (CHECK) |
| Butterfly spread numerical example: Cost (`$10 + $5 − (2 × $7)`) | \$1 | 264 (CHECK) |
| Butterfly spread numerical example: Net loss if `ST > $65` or `ST < $55` | \$1 | 264 (CHECK) |
| Butterfly spread numerical example: Stock price range for profit | between \$56 and \$64 | 264 (CHECK) |
| Butterfly spread numerical example: Maximum profit (at `ST = $60`) | \$4 | 264 (CHECK) |
| Straddle numerical example: Current stock price | \$69 | 267 (CHECK) |
| Straddle numerical example: Time to expiration | 3 months | 267 (CHECK) |
| Straddle numerical example: Strike price | \$70 | 267 (CHECK) |
| Straddle numerical example: Call cost / Put cost / Up-front investment | \$4 / \$3 / \$7 | 267 (CHECK) |
| Straddle numerical example: Net cost/loss if stock stays at \$69 (put expires worth \$1) | \$6 | 267 (CHECK) |
| Straddle numerical example: Worst-case loss (if stock moves to \$70) | \$7 | 267 (CHECK) |
| Straddle numerical example: Profit if stock jumps to \$90 | \$13 | 267 (CHECK) |
| Straddle numerical example: Profit if stock moves down to \$55 | \$8 | 267 (CHECK) |
| Practice Q12.4: Strike prices / expiration / call prices | \$15, \$17½, \$20 / 3 months / \$4, \\(2,\\)½ *(CHECK: `1/2` split across lines in PDF)* | 271 (CHECK) |
| Practice Q12.7: Call strike & cost / Put strike & cost | \$50 & \$2 / \$45 & \$3 | 271 (CHECK) |
| Practice Q12.10: Put strike prices / costs | \$30, \$35 / \$4, \$7 | 271 (CHECK) |
| Practice Q12.12: Call strike & cost / Put cost | \$60 & \$6 / \$4 | 271–272 (CHECK) |
| Practice Q12.14: Number of strategies requested | six | 272 (CHECK) |
| Practice Q12.18: Foreign currency spot / maturity / call strikes / US rate / foreign rate / volatility | \$0.64 / 1-year / \$0.60, \$0.65, \$0.70 / 5% / 4% / 15% | 272 (CHECK) |
| Practice Q12.19: Index dividend yield / volatility / risk-free rate | 1% / 20% / 4% | 272 (CHECK) |
| Further Q12.20: 6-month put sold (strike & price) / bought (strike & price) / terminal stock prices | \$25 & \$2.15 / \$29 & \$4.75 / \$23, \$28, \$33 | 272 (CHECK) |
| Further Q12.21: 6-month European call sold (strike & price) / put sold (strike & price) | \$50 & \$3 / \$40 & \$4 | 272 (CHECK) |
| Further Q12.22: Three put options (strikes / market prices) | \$55, \$60, \$65 / \$3, \$5, \$8 | 272 (CHECK) |
| Further Q12.25: Stock price / volatility / risk-free rate | \$32 / 30% / 5% per annum | 272 (CHECK) |
| Further Q12.25(a)–(b): Bull call spread & bear put spread strikes / maturity | \$25, \$30 / 6 months | 272 (CHECK) |
| Further Q12.25(c)–(d): Butterfly call & put spread strikes / maturity | \$25, \$30, \$35 / 1 year | 272 (CHECK) |
| Further Q12.25(e): Straddle strike / maturity | \$30 / 6-month | 272 (CHECK) |
| Further Q12.25(f): Strangle strikes / maturity | \$25, \$35 / 6-month | 273 (CHECK) |
| Further Q12.28: Principal-protected note maturity / risk-free rate / volatility | five-year / 4% / 25% | 273 (CHECK) |

