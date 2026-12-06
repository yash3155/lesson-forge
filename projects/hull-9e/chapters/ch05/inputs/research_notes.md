## Chapter overview

- **The learner's big question this chapter answers:** If you know what an asset costs today for immediate delivery (its **spot price**), what should you pay to lock in buying or selling it at a future date through a forward or futures contract, and how do you value an existing contract as prices move before delivery `[Hull §5, p. 104]` ``?

- **Prerequisites from earlier chapters:**
  - **Chapter 1:** Forward contracts, spot contracts, futures contracts, long and short positions, payoffs at maturity, and the **no-arbitrage principle** (traders locking in riskless profits quickly eliminate mispricing) `[Hull §1.3–1.4, §1.9, pp. 1, 6, 8]` ``.
  - **Chapter 2:** Mechanics of futures versus forward contracts, including margin accounts, daily settlement, convergence of the futures price to the spot price at delivery, delivery procedures, and normal versus inverted markets `[Hull §2.3–2.4, §2.6–2.7, §2.11, pp. 24, 28–29, 37, 43]` ``.
  - **Chapter 3:** Stock index futures and the Capital Asset Pricing Model (CAPM) distinction between systematic and nonsystematic risk `[Hull §3.5, App. Ch. 3, pp. 49, 62–63]` ``.
  - **Chapter 4:** Measuring interest rates with **continuous compounding**, zero-coupon risk-free rates, and valuing forward rate agreements (FRAs) by discounting certain future cash flows `[Hull §4.2–4.3, §4.7, pp. 77, 79–82, 88–91]` ``.

- **The 7 key ideas in teaching order:**
  1. **Investment vs. consumption assets and short selling:** Only **investment assets** (held for investment by at least some traders, such as stocks, bonds, gold, and silver) can be priced exactly from spot prices via arbitrage, whereas **consumption assets** (held primarily for use, such as copper, crude oil, and corn) cannot `[Hull §5.1, p. 104]` ``. Short selling (borrowing and selling an asset you do not own while passing through any income and posting margin) and idealized dealer assumptions (no transaction costs, uniform taxes, equal borrowing/lending at the risk-free rate) underpin the arbitrage proofs `[Hull §5.2–5.3, pp. 105–106]` ``.
  2. **No-arbitrage forward pricing for investment assets:** Because buying a forward contract delays payment until delivery, the forward price equals the spot price compounded at the risk-free rate, adjusted downward for any known cash income or known percentage yield received during the contract's life `[Hull §5.4–5.6, pp. 107–112]` ``.
  3. **Valuing an existing forward contract:** A forward contract has zero value when first entered into (when the agreed delivery price equals the current forward price), but as the market forward price changes over time, the contract's mark-to-market value equals the present value of the difference between the current forward price and the contract's delivery price `[Hull §5.7, pp. 112–113]` ``.
  4. **Forward prices vs. futures prices:** Theoretical forward and futures prices are identical when interest rates are constant or predictable, and although random interest rates plus daily settlement can create small differences when asset prices are strongly correlated with interest rates, the two prices are treated as equal for most practical purposes `[Hull §5.8, pp. 114–115]` ``.
  5. **Stock index and currency futures:** A stock index behaves like an investment asset paying a known dividend yield, enforced by index arbitrage `[Hull §5.9, pp. 115–116]` ``. A foreign currency behaves like an investment asset paying a known yield equal to the foreign risk-free interest rate, which produces the **interest rate parity** relationship `[Hull §5.10, pp. 117–120]` ``.
  6. **Commodities, convenience yield, cost of carry, and delivery options:** Storage costs act as negative income, and for consumption commodities, users' reluctance to part with physical inventory gives only an upper bound on futures prices—with the gap measured by the **convenience yield** (the benefit of holding the physical commodity) `[Hull §5.11, pp. 120–122]` ``. All spot-futures relationships unify under the **cost of carry** (storage plus financing cost minus income), which also determines whether a short trader with delivery timing options prefers to deliver early or late `[Hull §5.12–5.13, pp. 123–124]` ``.
  7. **Futures prices vs. expected future spot prices:** Based on risk and expected return (CAPM), the futures price equals the expected future spot price only when the asset has zero systematic risk; it understates the expected future spot price (**normal backwardation**) when systematic risk is positive and overstates it (**contango**) when systematic risk is negative `[Hull §5.14, pp. 124–126]` ``.

- **What later chapters build on this chapter:**
  - **Chapter 6 (Interest rate futures):** Applies the known-income forward pricing formula to Treasury bond futures and uses the daily-settlement comparison to explain why Eurodollar futures rates differ from forward rates `[Hull §6.2–6.3, pp. 135–136, 142–144]` ``.
  - **Chapter 7 (Swaps):** Uses the currency forward pricing (interest rate parity) formula to value currency swaps as portfolios of forward contracts `[Hull §7.10, p. 152]` ``.
  - **Chapter 9 (OIS discounting, credit issues, and funding costs):** Applies the Chapter 5 forward contract valuation formula using overnight indexed swap (OIS) zero curves as the risk-free discount rate `[Hull §9.1, §9.3, p. 200]` ``.
  - **Chapters 14, 15, 17, 18, 19, and 21 (Option pricing, Black–Scholes–Merton, Greeks, and numerical procedures):** Derive forward-price dynamics, verify risk-neutral forward valuation, value options on stock indices, currencies, and futures (treating futures as assets with yield equal to the risk-free rate), and compute deltas of forward and futures contracts `[Hull §14.6, §15.6, §17.4–17.5, §18.7–18.8, §19.12, §21.2, pp. 314, 321, 374–377, 383–396, 420–421, 458–460]` ``.
  - **Chapter 24 (Credit risk):** Uses the Chapter 5 forward valuation formula to calculate credit exposure and credit value adjustment (CVA) on uncollateralized forward contracts `[Hull §24.5, pp. 555–561]` ``.
  - **Chapters 28, 30, and 34 (Martingales, Quantos, and Energy/Commodity derivatives):** Revisit investment versus consumption assets, value cross-currency quanto derivatives (such as the CME Nikkei 225 futures contract), and model commodity spot prices using convenience yields and futures curves `[Hull §28.1, §30.3, §34.4, pp. 655, 693, 779–784]` ``.

READY

## 5.1 Investment assets vs. consumption assets

### 1. Likely beginner question or confusion
Why can we use a neat mathematical formula to calculate the exact forward or futures price of gold or a stock from today's price, but we cannot do the same thing for crude oil, copper, or corn `[Hull §5.1, p. 104]`?

### 2. Plain-language explanation
Before pricing any forward or futures contract, you have to ask a simple question about the underlying asset: *Why do people hold it?* `[Hull §5.1, p. 104]`.

- An **investment asset** is an asset held for investment purposes by at least some traders `[Hull §5.1, p. 104]`. It does not have to be held *only* for investment—for example, silver has many industrial uses—as long as *some* traders hold it purely as an investment `[Hull §5.1, p. 104]`. Examples include stocks, bonds, gold, and silver `[Hull §5.1, p. 104]`.
- A **consumption asset** is an asset held primarily for consumption (to be used in manufacturing, burned for energy, or eaten) rather than for investment `[Hull §5.1, p. 104]`. Examples include commodities such as copper, crude oil, corn, and pork bellies `[Hull §5.1, p. 104]`.

This distinction matters because **arbitrage** (locking in a riskless profit from mispricing) works in both directions for investment assets, pinning down an exact forward and futures price from the current **spot price** (price for immediate delivery) and other observable market variables `[Hull §5.1, p. 104]`. For consumption assets, people who own the physical asset usually need it for their business or production and are unwilling to sell it just to buy a futures contract instead, so arbitrage cannot pin down an exact price `[Hull §5.1, p. 104; §5.11]`.

### 3. Concrete intuitive example
Consider silver versus copper `[Hull §5.1, p. 104; §34.2, p. 776]`:
- **Silver** is used in industry, but many investors also hold silver bars solely as an investment `[Hull §5.1, p. 104]`. If the futures price of silver looks too low compared to today's spot price, those investors are happy to sell their silver today, earn interest on the cash, and buy a futures contract to get the silver back later—because they only care about owning it as an investment `[Hull §5.1, p. 104; §5.11]`.
- **Copper** is used almost entirely to manufacture goods `[Hull §34.2, p. 776]`. A factory or manufacturer holding copper inventory needs the physical metal to keep production running and cannot feed a futures contract into its machines, so it will not sell off its copper just because futures look cheap `[Hull §5.1, p. 104; §5.11]`.

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations or numerical worked examples appear in Section 5.1 `[Hull §5.1, p. 104]`.

The conceptual pricing mechanism established in Section 5.1 works as follows:
1. Classify the underlying asset as either an **investment asset** (held for investment by at least some traders) or a **consumption asset** (held primarily for consumption) `[Hull §5.1, p. 104]`.
2. If it is an investment asset, arbitrage arguments can be used to determine its forward and futures prices directly from its spot price and other observable market variables `[Hull §5.1, p. 104]`.
3. If it is a consumption asset, those exact two-way arbitrage arguments cannot be used to determine the forward and futures prices `[Hull §5.1, p. 104]`.

### 5. Terms, acronyms, symbols and units defined
- **Investment asset** — an asset held for investment purposes by at least some traders (even if it also has industrial uses, like silver); examples include stocks, bonds, gold, and silver `[Hull §5.1, p. 104]`. No unit.
- **Consumption asset** — an asset held primarily for consumption and not normally held for investment; examples include copper, crude oil, corn, and pork bellies `[Hull §5.1, p. 104]`. No unit.
- **Spot price** — the price of an asset for immediate delivery `[Hull §5, p. 104]`. Unit: currency per unit of asset (e.g., dollars per ounce).
- **Arbitrage** — trading strategies that lock in a riskless profit when prices are out of line `[Hull §5.1, p. 104; §5.4, p. 107]`. No unit.

### 6. Common misconception and correction
- **Misconception:** Any asset that has an industrial or practical use (such as silver) must be a consumption asset, so its futures price cannot be determined from its spot price.
- **Correction:** An investment asset does *not* have to be held exclusively for investment `[Hull §5.1, p. 104]`. As long as *some* traders hold it solely for investment—as is true for silver—it qualifies as an investment asset whose forward and futures prices can be determined by arbitrage `[Hull §5.1, p. 104]`.

### 7. Connections
- **Backward:** Builds on Chapter 1's introduction to forward contracts, spot prices, and the no-arbitrage principle `[Hull §1.3, p. 6; §1.9]`, and Chapter 2's discussion of commodity futures contracts such as gold, crude oil, and corn `[Hull §2.6]`.
- **Forward:** Sets up the entire structure of Chapter 5: Sections 5.4–5.10 derive exact forward and futures pricing formulas for investment assets `[Hull §5.4–5.6, pp. 107–112; §5.7–5.10]`, while Sections 5.11–5.12 explain why consumption commodities only give an upper bound and require the concept of convenience yield `[Hull §5.11–5.12]`. Later, Chapter 28 notes that the market price of risk relationship applies to investment assets rather than consumption assets `[Hull §28.1]`, and Chapter 34 distinguishes investment metals (gold, silver) from consumption metals (copper) when modeling commodity prices `[Hull §34.2, p. 776]`.

### 8. Retrieval check
1. **Question:** What is the key requirement for an asset to be classified as an investment asset, and why does silver qualify even though it has industrial uses?
   **Answer:** An investment asset must be held solely for investment purposes by at least some traders `[Hull §5.1, p. 104]`. Even though silver has industrial uses, it qualifies because some traders hold it solely for investment `[Hull §5.1, p. 104]`.
2. **Question:** For which category—investment assets or consumption assets—can arbitrage arguments determine forward and futures prices from the spot price and other observable variables?
   **Answer:** Investment assets `[Hull §5.1, p. 104]`. Arbitrage arguments cannot determine exact forward and futures prices from spot prices for consumption assets `[Hull §5.1, p. 104]`.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5, §5.1, p. 104]`, `[Hull §34.2, p. 776]`.
- **Printed numbers copied:** No numerical worked examples or numbered equations appear in Section 5.1; section number `5.1` and page `104` verified directly from text and table of contents.

---

## 5.2 Short selling

### 1. Likely beginner question or confusion
How can you sell a stock that you do not own, who gets the dividends while you are short, and how does the cash flow work? `[Hull §5.2, p. 105]`.

### 2. Plain-language explanation
**Short selling** (usually called **shorting**) means selling an asset that you do not own `[Hull §5.2, p. 105]`. It is possible for some—though not all—investment assets `[Hull §5.2, p. 105]`.

Think of it like borrowing a friend's item, selling it at today's high price, and later buying an identical replacement at a lower price to give back to your friend. In the stock market, your **broker** borrows the shares from another client who owns them and sells them in the market for you `[Hull §5.2, p. 105]`. You profit if the stock price falls (because you buy the shares back cheaper) and lose if the stock price rises `[Hull §5.2, p. 105]`.

Three practical rules govern a short sale `[Hull §5.2, pp. 105–106]`:
1. **Income pass-through:** Because the original owner lent you the shares, you must pay the broker any income—such as **dividends** or interest—paid on the shorted securities, and the broker transfers that income to the lending client's account `[Hull §5.2, p. 105]`.
2. **Forced close-out and borrowing fees:** If the broker has to return the borrowed shares and no other shares can be borrowed, you are forced to close out your short position even if you are not ready `[Hull §5.2, p. 105]`. Sometimes a fee is also charged for lending the shares `[Hull §5.2, p. 105]`.
3. **Margin account:** You must maintain a **margin account** (cash or marketable securities such as Treasury bills deposited with the broker) to guarantee you will not walk away if the share price rises `[Hull §5.2, p. 106]`. The sale proceeds belong to you and normally form part of the **initial margin**, and if the price rises, additional margin may be required—or the broker closes out the position `[Hull §5.2, p. 106]`. Because interest is usually paid on margin balances (or interest-earning securities like Treasury bills can be posted), the margin account does not represent a cost `[Hull §5.2, p. 106]`.

Short selling is also subject to changing regulations `[Hull §5.2, p. 106]`: the 1938 **uptick rule** (allowing shorting only after an upward price move) was abolished by the SEC in July 2007 and replaced in February 2010 by an **alternative uptick rule** (when a stock falls more than 10% in one day, for that day and the next it can only be shorted above the best current bid price), and temporary bans have occasionally been imposed, such as in several countries in 2008 `[Hull §5.2, p. 106]`.

### 3. Concrete intuitive example
Suppose you believe company X's stock, currently trading at \$120 per share in April, is going to fall `[Hull §5.2, p. 105]`. You instruct your broker to short 500 shares `[Hull §5.2, p. 105]`. Your broker borrows 500 shares from another client and sells them for \$60,000 `[Hull §5.2, p. 105]`. In May, the company pays a \$1 per share dividend, so you must pay \$500 to cover the dividend owed to the lender `[Hull §5.2, p. 105]`. By July, the stock drops to \$100 per share `[Hull §5.2, p. 105]`. You buy 500 shares for \$50,000 to replace the borrowed shares and close the position, walking away with a net gain of \$9,500 (assuming no borrowing fee) `[Hull §5.2, p. 105]`. As Table 5.1 shows, your cash flows are the exact mirror image of someone who bought 500 shares in April and sold them in July `[Hull §5.2, p. 105]`.

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations appear in Section 5.2 `[Hull §5.2, pp. 105–106]`.

**Worked Example & Table 5.1: Short sale vs. purchase of 500 shares `[Hull §5.2, p. 105]`**

*Inputs (assuming no fee for borrowing the shares):*
- Number of shares: `500` `[Hull §5.2, p. 105]`
- April share price: `$120` `[Hull §5.2, p. 105]`
- May dividend per share: `$1` `[Hull §5.2, p. 105]`
- July share price: `$100` `[Hull §5.2, p. 105]`

*Step-by-step arithmetic for the short sale:*
1. **April (initiate short sale):** Borrow `500` shares and sell them at `$120` per share:
   - Cash inflow = `500 × $120 = +$60,000` `[Hull §5.2, p. 105]`
2. **May (dividend payment):** Pay dividend of `$1` per share to the broker for the lender:
   - Cash outflow = `500 × $1 = −$500` `[Hull §5.2, p. 105]`
3. **July (close out short position):** Buy `500` shares at `$100` per share and replace the borrowed shares:
   - Cash outflow = `500 × $100 = −$50,000` `[Hull §5.2, p. 105]`
4. **Net gain:**
   - `$60,000 − $500 − $50,000 = $9,500` `[Hull §5.2, p. 105]`

*Table 5.1 Cash flows from short sale and purchase of shares `[Hull §5.2, p. 105]`:*

| Strategy | Month | Action | Cash Flow |
| :--- | :--- | :--- | :--- |
| **Purchase of shares** | April | Purchase 500 shares for \$120 | −\$60,000 |
| **Purchase of shares** | May | Receive dividend | +\$500 |
| **Purchase of shares** | July | Sell 500 shares for \$100 per share | +\$50,000 |
| **Purchase of shares** | **Total** | **Net profit** | **−\$9,500** |
| **Short sale of shares** | April | Borrow 500 shares and sell them for \$120 | +\$60,000 |
| **Short sale of shares** | May | Pay dividend | −\$500 |
| **Short sale of shares** | July | Buy 500 shares for \$100 per share; replace borrowed shares to close short position | −\$50,000 |

*(Text confirms net gain from the short sale is `$9,500`, assuming no borrowing fee `[Hull §5.2, p. 105]`.)*

### 5. Terms, acronyms, symbols and units defined
- **Short selling (shorting)** — selling an asset that is not owned, by having a broker borrow the asset from an owner and sell it in the market, then later buying it back to replace the borrowed asset `[Hull §5.2, p. 105]`. No unit.
- **Margin account** — cash or marketable securities deposited by an investor with a broker to guarantee that the investor will not walk away from a short position if the asset price increases `[Hull §5.2, p. 106]`. Unit: currency (e.g., dollars).
- **Initial margin** — the initial amount required in the margin account when a short position is opened (the proceeds from selling the shorted asset normally form part of it) `[Hull §5.2, p. 106]`. Unit: currency (e.g., dollars).
- **Uptick rule** — a 1938 rule (abolished by the SEC in July 2007) allowing shares to be shorted only on an "uptick," i.e., when the most recent price movement was an increase `[Hull §5.2, p. 106]`. No unit.
- **Alternative uptick rule** — a rule introduced by the SEC in February 2010 under which, if a stock's price drops by more than 10% in one day, for that day and the next the stock can be shorted only at a price higher than the best current bid price `[Hull §5.2, p. 106]`. No unit.
- **SEC** — US Securities and Exchange Commission (regulator referenced for the uptick and alternative uptick rules) `[Hull §5.2, p. 106]`. No unit.

### 6. Common misconception and correction
- **Misconception:** When you short a stock, you get to keep the dividends paid while the position is open, and your margin deposit is a dead cost.
- **Correction:** A short seller must *pay* any dividends or interest on the shorted securities to the broker, who passes them to the lender `[Hull §5.2, p. 105]`. Meanwhile, the margin account does *not* represent a cost because brokers usually pay interest on margin balances, and investors can use marketable securities like Treasury bills to meet margin requirements `[Hull §5.2, p. 106]`.

### 7. Connections
- **Backward:** Chapter 1 introduced long and short positions in derivatives `[Hull §1.3, p. 6; §1.5, p. 8]`. Chapter 2 explained margin accounts and noted that while shorting a futures contract is as easy as going long, shorting in the spot market is more complex `[Hull §2.4]`.
- **Forward:** Sections 5.4, 5.5, and 5.9 use short selling in arbitrage proofs when forward or futures prices are too low relative to spot prices—while §5.4 also shows that if short sales are not possible, existing owners can sell the asset instead `[Hull §5.4, pp. 107–109; §5.5, pp. 110–111; §5.9]`. Later, Chapter 11 uses short selling in put–call parity and option lower-bound arbitrage `[Hull §11.2; §11.4]`, and Chapter 15 assumes short selling with full use of proceeds to derive the Black–Scholes–Merton differential equation `[Hull §15.6]`.

### 8. Retrieval check
1. **Question:** If you short 500 shares at \$120, pay a \$1 per share dividend, and close the position at \$100, what is your net gain (assuming no borrowing fee)?
   **Answer:** `$9,500`, calculated as `+$60,000 − $500 − $50,000` `[Hull §5.2, p. 105]`.
2. **Question:** What happens if the broker has to return the borrowed shares while your short position is open and no other shares can be borrowed?
   **Answer:** You are forced to close out the short position immediately, even if you are not ready to do so `[Hull §5.2, p. 105]`.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.2, pp. 105–106]`.
- **Printed numbers copied:**
  - `500` shares, `$120` (April price), `$1` (May dividend per share), `$100` (July price) `[Hull §5.2, p. 105]`.
  - Cash flows and totals: `−$60,000`, `+$500`, `+$50,000`, `−$9,500` (purchase of shares in Table 5.1); `+$60,000`, `−$500`, `−$50,000` (short sale in Table 5.1); `$9,500` (short sale net gain in text) `[Hull §5.2, p. 105]`.
  - Regulatory dates/thresholds: `1938`, `July 2007`, `February 2010`, `10%`, `2008` `[Hull §5.2, p. 106]`.

## 5.3 Assumptions and notation

### 1. Likely beginner question or confusion
Real-world investors pay brokerage fees, face different tax rates, and pay higher interest rates to borrow than they earn when lending—so how can a pricing formula that assumes zero transaction costs and a single risk-free rate possibly work in practice `[Hull §5.3, p. 106]`?

### 2. Plain-language explanation
To keep the mathematics clean and focus on the core economics, Chapter 5 makes four idealized assumptions `[Hull §5.3, p. 106]`:
1. No transaction costs when trading `[Hull §5.3, p. 106]`.
2. The same tax rate applies to all net trading profits `[Hull §5.3, p. 106]`.
3. Money can be borrowed and lent at the same **risk-free rate** of interest `[Hull §5.3, p. 106]`.
4. Traders take advantage of **arbitrage** opportunities as soon as they occur `[Hull §5.3, p. 106]`.

The key insight is that these four conditions do **not** have to hold for every investor `[Hull §5.3, p. 106]`. They only need to be true—or at least approximately true—for a few key market participants, such as large derivatives dealers `[Hull §5.3, p. 106]`. Because those dealers actively step in whenever prices drift out of line, their arbitrage trading locks in the relationship between forward and spot prices for the entire market `[Hull §5.3, p. 106]`.

Section 5.3 also establishes the four core symbols used throughout the chapter: \\(T\\) (time to delivery in years), \\(S_0\\) (today's spot price), \\(F_0\\) (today's forward or futures price), and \\(r\\) (the continuously compounded zero-coupon risk-free rate for maturity \\(T\\)) `[Hull §5.3, p. 106]`. The risk-free rate \\(r\\) is the rate when there is no credit risk, so repayment is certain; traditionally derivatives participants used **LIBOR** as a proxy for \\(r\\), though post-crisis market practice has shifted to other alternatives in some instances `[Hull §5.3, p. 106]`.

### 3. Concrete intuitive example
`HYPOTHETICAL`: Suppose a small individual investor pays a 1% trading commission and can borrow at 8% per year while earning only 3% on bank deposits, whereas a large derivatives dealer trades with negligible transaction costs and can borrow or lend near the risk-free rate `[Hull §5.3, p. 106]`. If a forward price drifts 0.2% away from its theoretical value, the small investor cannot profitably trade on it—but the dealer can `[Hull §5.3, p. 106]`. As the dealer buys the cheap side and sells the expensive side, the market forward price is immediately pushed back into line `[Hull §5.3, p. 106]`.

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations or numerical worked examples appear in Section 5.3 `[Hull §5.3, p. 106]`.

The section sets up the four market assumptions and standard notation used in all derivations that follow `[Hull §5.3, p. 106]`:
1. Confirm the four assumptions hold (at least approximately) for key participants such as large derivatives dealers `[Hull §5.3, p. 106]`.
2. Express contract maturity \\(T\\) in **years** `[Hull §5.3, p. 106]`.
3. Express the \\(T\\)-year zero-coupon risk-free rate \\(r\\) per annum with **continuous compounding** `[Hull §5.3, p. 106]`.
4. Record today's underlying asset price \\(S_0\\) and today's forward or futures price \\(F_0\\) in consistent currency units `[Hull §5.3, p. 106]`.

### 5. Terms, acronyms, symbols and units defined
- **\\(T\\)** — time until delivery date in a forward or futures contract — years `[Hull §5.3, p. 106]`.
- **\\(S_0\\)** — price of the asset underlying the forward or futures contract today (spot price) — currency per unit of asset (e.g., dollars) `[Hull §5.3, p. 106]`.
- **\\(F_0\\)** — forward or futures price today — currency per unit of asset (e.g., dollars) `[Hull §5.3, p. 106]`.
- **\\(r\\)** — zero-coupon risk-free rate of interest per annum, expressed with continuous compounding, for an investment maturing at the delivery date (i.e., in \\(T\\) years) — per annum (decimal or % per year) `[Hull §5.3, p. 106]`.
- **Risk-free rate** — the rate at which money is borrowed or lent when there is no credit risk, so that the money is certain to be repaid — per annum (decimal or % per year) `[Hull §5.3, p. 106]`.
- **LIBOR** — London Interbank Offered Rate, traditionally used by derivatives market participants as a proxy for the risk-free rate `[Hull §5.3, p. 106; §9.1, p. 200]`. Unit: per annum.

### 6. Common misconception and correction
- **Misconception:** Because ordinary investors face trading fees and different borrowing and lending rates, no-arbitrage pricing formulas cannot apply to real markets.
- **Correction:** The assumptions do not need to hold for all investors; they only need to hold approximately for a few key participants (such as large derivatives dealers), whose arbitrage activity determines the relationship between forward and spot prices `[Hull §5.3, p. 106]`.

### 7. Connections
- **Backward:** Builds on Chapter 4's definition of **zero-coupon rates** and **continuous compounding** `[Hull §4.2–4.3, pp. 79–82]` and Chapter 1's observation that large investment banks face very low transaction costs when executing arbitrage `[Hull §1.9, p. 16]`.
- **Forward:** The notation (\\(T\\), \\(S_0\\), \\(F_0\\), \\(r\\)) and four dealer assumptions underpin every pricing formula in Sections 5.4–5.14 `[Hull §5.4–5.14, pp. 107–126]`. Chapter 9 examines post-crisis alternatives to LIBOR as the risk-free discount rate `[Hull §5.3, p. 106; §9.1, p. 200]`, and Chapter 11 uses virtually identical assumptions and notation to bound option prices `[Hull §11.2, p. 235]`.

### 8. Retrieval check
1. **Question:** Who in the market needs to satisfy the four assumptions (no transaction costs, uniform taxes, equal borrowing/lending rate, arbitrage trading) for the pricing formulas to hold?
   **Answer:** Only a few key market participants, such as large derivatives dealers—not all market participants `[Hull §5.3, p. 106]`.
2. **Question:** How are \\(T\\) and \\(r\\) measured in Chapter 5's notation?
   **Answer:** \\(T\\) is the time until delivery in years, and \\(r\\) is the zero-coupon risk-free interest rate per annum for maturity \\(T\\), expressed with continuous compounding `[Hull §5.3, p. 106]`.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.3, p. 106]`, `[Hull §9.1, p. 200]`.
- **Printed numbers copied:** Assumption list items `1`, `2`, `3`, `4` `[Hull §5.3, p. 106]`. No numbered equations or numerical worked examples appear in Section 5.3.

---

## 5.4 Forward price for an investment asset

### 1. Likely beginner question or confusion
If a stock is worth \$40 today, why isn't its 3-month forward price also \$40—and what if you are not allowed to short sell the stock to force the price into line `[Hull §5.4, pp. 107–109]`?

### 2. Plain-language explanation
Consider the simplest investment asset: one that pays **no income** during the life of the forward contract, such as a non-dividend-paying stock or a **zero-coupon bond** `[Hull §5.4, p. 107]`.

Both buying the asset today (spot purchase) and entering a long forward contract put the asset in your hands at time \\(T\\) `[Hull §5.4, p. 108]`. The difference is **when you pay**: if you buy the asset today, you have to spend (or borrow) \\(S_0\\) right now and give up (or pay) interest for \\(T\\) years `[Hull §5.4, p. 108]`. With a forward contract, you delay paying until time \\(T\\) `[Hull §5.4, p. 108]`. Because of that **cost of financing** the spot purchase over the contract's life, the forward price \\(F_0\\) must equal today's spot price \\(S_0\\) grown at the risk-free rate \\(r\\) for \\(T\\) years: \\(F_0 = S_0 e^{rT}\\) `[Hull §5.4, pp. 107–108]`.

If the market forward price is higher than \\(S_0 e^{rT}\\), arbitrageurs borrow \\(S_0\\), buy the asset today, and lock in selling it forward for a guaranteed profit `[Hull §5.4, pp. 107–108]`. If the forward price is lower than \\(S_0 e^{rT}\\), arbitrageurs short the asset, invest the cash at \\(r\\), and lock in buying the asset back forward for a guaranteed profit `[Hull §5.4, pp. 107–108]`. Even if **short selling is not possible** (or a borrowing fee is charged), the formula still holds: because the asset is an *investment* asset, existing owners who hold it purely as an investment will happily sell their asset today, invest the cash at \\(r\\), and buy it back cheaper via a long forward contract `[Hull §5.4, pp. 108–109]`.

### 3. Concrete intuitive example
Suppose a non-dividend-paying stock sells for \$40 today and the 3-month risk-free interest rate is 5% per annum `[Hull §5.4, p. 107]`. Growing \$40 at 5% continuously for 3 months gives \$40.50 `[Hull §5.4, p. 107]`.
- If someone offers a 3-month forward price of **\$43**, you can borrow \$40 at 5%, buy 1 share, and sign a forward contract to sell it in 3 months for \$43 `[Hull §5.4, p. 107]`. In 3 months you repay \$40.50 on your loan and pocket a risk-free **\$2.50** `[Hull §5.4, p. 107]`.
- If the forward price is **\$39**, you can short 1 share for \$40, invest the \$40 at 5% so it grows to \$40.50 in 3 months, and sign a forward contract to buy 1 share for \$39 `[Hull §5.4, p. 107]`. You close the short sale for \$39 and keep a risk-free **\$1.50** `[Hull §5.4, p. 107]`.

The only forward price that leaves zero risk-free profit on the table is **\$40.50** `[Hull §5.4, p. 107]`.

### 4. Step-by-step mechanics, formulas and calculations

**Equation (5.1): Forward price for an investment asset providing no income `[Hull §5.4, p. 107]`**
```latex
F_0 = S_0 e^{rT}
```
Where:
- \\(F_0\\): forward price today (currency per unit of asset, e.g., dollars) `[Hull §5.3, p. 106; §5.4, p. 107]`.
- \\(S_0\\): spot price of the underlying investment asset today (currency per unit of asset, e.g., dollars) `[Hull §5.3, p. 106; §5.4, p. 107]`.
- \\(r\\): continuously compounded zero-coupon risk-free interest rate per annum for maturity \\(T\\) (per annum, in decimal form) `[Hull §5.3, p. 106; §5.4, p. 107]`.
- \\(T\\): time to maturity of the forward contract (years) `[Hull §5.3, p. 106; §5.4, p. 107]`.
- \\(e\\): base of the natural logarithm (dimensionless) `[Hull §5.4, p. 107]`.

*(Alternative present-value form noted in footnote 2: \\(S_0 = F_0 e^{-rT}\\), since buying 1 unit for \\(S_0\\) and shorting a forward for \\(F_0\\) yields a certain cash inflow of \\(F_0\\) at time \\(T\\) `[Hull §5.4, p. 108]`.)*

**Arbitrage inequalities and strategies `[Hull §5.4, pp. 108–109]`:**
- If \\(F_0 > S_0 e^{rT}\\): Borrow \\(S_0\\) at rate \\(r\\) for \\(T\\) years, buy 1 unit of the asset, and short a forward contract `[Hull §5.4, pp. 108–109]`. At time \\(T\\), sell for \\(F_0\\) and repay \\(S_0 e^{rT}\\), locking in profit \\(F_0 - S_0 e^{rT}\\) `[Hull §5.4, p. 109]`.
- If \\(F_0 < S_0 e^{rT}\\): Short the asset (or, if short sales are not possible, sell an existing investment holding for \\(S_0\\)), invest \\(S_0\\) at rate \\(r\\) for \\(T\\) years, and enter into a long forward contract `[Hull §5.4, pp. 108–109]`. At time \\(T\\), cash has grown to \\(S_0 e^{rT}\\) and the asset is bought for \\(F_0\\), yielding profit \\(S_0 e^{rT} - F_0\\) (relative to holding the asset) `[Hull §5.4, pp. 108–109]`.

---

**Worked Numerical Example & Table 5.2: Non-dividend-paying stock `[Hull §5.4, pp. 107–108]`**

*Inputs:*
- Asset price: `$40` (\\(S_0 = 40\\)) `[Hull §5.4, pp. 107–108]`
- Risk-free interest rate: `5%` per annum (\\(r = 0.05\\)) `[Hull §5.4, pp. 107–108]`
- Maturity of forward contract: `3` months (\\(T = 3/12 = 0.25\\) years) `[Hull §5.4, pp. 107–108]`

*No-arbitrage forward price via equation (5.1):*
- `F_0 = 40 e^{0.05 × 0.25} = $40.50` `[Hull §5.4, p. 108]` (also written `40 e^{0.05 × 3/12} = $40.50` `[Hull §5.4, p. 107]`)

*Table 5.2 Arbitrage opportunities when forward price is out of line with spot price for asset providing no income `[Hull §5.4, pp. 107–108]`:*

| Timing | Forward Price = \$43 | Forward Price = \$39 |
| :--- | :--- | :--- |
| **Action now:** | Borrow \$40 at 5% for 3 months; buy one unit of asset; enter into forward contract to sell asset in 3 months for \$43 | Short 1 unit of asset to realize \$40; invest \$40 at 5% for 3 months; enter into a forward contract to buy asset in 3 months for \$39 |
| **Action in 3 months:** | Sell asset for \$43; use \$40.50 to repay loan with interest | Buy asset for \$39; close short position; receive \$40.50 from investment |
| **Profit realized:** | **\$2.50** (`$43.00 − $40.50`) | **\$1.50** (`$40.50 − $39.00`) |

---

**Example 5.1: 4-month forward contract on a zero-coupon bond `[Hull §5.4, p. 108]`**

*Inputs:*
- Current price of zero-coupon bond (maturing 1 year from today, so 8 months remaining at forward maturity): `S_0 = 930` (`$930`) `[Hull §5.4, p. 108]`
- Time to maturity of forward contract: `T = 4/12` (`4` months) `[Hull §5.4, p. 108]`
- `4`-month risk-free interest rate (continuously compounded): `r = 0.06` (`6%` per annum) `[Hull §5.4, p. 108]`

*Calculation via equation (5.1):*
- `F_0 = 930 e^{0.06 × 4/12} = $948.79` `[Hull §5.4, p. 108]`

---

**Business Snapshot 5.1 (numerical illustration): Treasury strip `[Hull §5.4, p. 108]`**

*Inputs & calculation:*
- `3`-month interest rate: `4%` per annum; spot price of a strip (zero-coupon bond): `$70` `[Hull §5.4, p. 108]`
- `3`-month forward price of the strip: `70 e^{0.04 × 3/12} = $70.70` `[Hull §5.4, p. 108]`

### 5. Terms, acronyms, symbols and units defined
- **Zero-coupon bond** — a bond that provides no coupon income prior to maturity (example of an investment asset providing no income) `[Hull §5.4, p. 107; §4.3, p. 82]`. No unit.
- **Strip** — a zero-coupon bond created by an investment bank from a coupon-bearing Treasury bond by selling each underlying cash flow as a separate security `[Hull §5.4, p. 108]`. No unit.
- **Cost of financing** — the interest cost of borrowing (or opportunity cost of spending) \\(S_0\\) to buy the asset in the spot market during the life of the forward contract `[Hull §5.4, p. 108]`. Unit: currency (or % per annum).

### 6. Common misconception and correction
- **Misconception:** If short selling an investment asset is banned or incurs a borrowing fee, equation (5.1) breaks down into an inequality when the forward price is below \\(S_0 e^{rT}\\).
- **Correction:** Equation (5.1) does **not** require short selling `[Hull §5.4, p. 108]`. Because the asset is an investment asset, there are market participants who hold it purely for investment; if \\(F_0 < S_0 e^{rT}\\), they will sell their holdings for \\(S_0\\), invest the proceeds at \\(r\\), and enter a long forward contract to buy the asset back for \\(F_0\\), pushing \\(F_0\\) back to \\(S_0 e^{rT}\\) `[Hull §5.4, pp. 108–109]`.

### 7. Connections
- **Backward:** Formalizes the Chapter 1 preview of spot versus forward pricing (`$60` stock at `5%` for 1 year) using continuous compounding `[Hull §1.4, pp. 7–8]` and applies the Chapter 5.3 assumptions and notation `[Hull §5.3, p. 106]`.
- **Forward:** Equation (5.1) is the base case that Sections 5.5 and 5.6 generalize for known cash income and known yield `[Hull §5.5–5.6, pp. 110–112]`, and Section 5.7 combines with equation (5.4) to value an existing forward contract (`f = S_0 − K e^{−rT}`) `[Hull §5.7, p. 113]`. Later, Chapter 14 applies Itô's lemma to \\(F = S e^{r(T-t)}\\) `[Hull §14.6, p. 314]`, and Chapter 19 uses equation (5.1) to show the delta of a futures contract on a non-dividend-paying stock is \\(e^{rT}\\) `[Hull §19.12, p. 421]`.

### 8. Retrieval check
1. **Question:** Why is the forward price \\(F_0\\) of a non-dividend-paying stock higher than its current spot price \\(S_0\\) (assuming \\(r > 0\\))?
   **Answer:** Because both a long forward contract and a spot purchase lead to owning the asset at time \\(T\\), and the forward price reflects the cost of financing the spot purchase at the risk-free rate \\(r\\) over the life \\(T\\) of the forward contract (\\(F_0 = S_0 e^{rT}\\)) `[Hull §5.4, pp. 107–108]`.
2. **Question:** In Example 5.1, a zero-coupon bond priced at \$930 has a 4-month forward contract when the 4-month continuously compounded risk-free rate is 6% per annum. What is the forward price?
   **Answer:** `930 e^{0.06 × 4/12} = $948.79` `[Hull §5.4, p. 108]`.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.4, pp. 107–109]`, `[Hull §5.3, p. 106]`, `[Hull §1.4, pp. 7–8]`, `[Hull §14.6, p. 314]`, `[Hull §19.12, p. 421]`.
- **Printed numbers copied:**
  - Equation number `(5.1)` `[Hull §5.4, p. 107]`.
  - Opening example & Table 5.2: `3` months, `$40`, `5%`, `$43`, `40e^{0.05×3/12} = $40.50`, `$43.00 − $40.50 = $2.50`, `$39`, `$40.50 − $39.00 = $1.50`, `S_0 = 40`, `r = 0.05`, `T = 0.25`, `40e^{0.05×0.25} = $40.50` `[Hull §5.4, pp. 107–108]`.
  - Example 5.1: `4`-month, `1` year, `8` months, `$930`, `6%`, `T = 4/12`, `r = 0.06`, `S_0 = 930`, `930e^{0.06×4/12} = $948.79` `[Hull §5.4, p. 108]`.
  - Business Snapshot 5.1: `3`-month, `4%`, `$70`, `70e^{0.04×3/12} = $70.70` `[Hull §5.4, p. 108]`.

## 5.5 Known income

### 1. Likely beginner question or confusion
If a stock pays a dividend or a bond pays a coupon before the forward contract matures, does the buyer of the forward contract receive that cash—and if not, how does that reduce today's forward price `[Hull §5.5, pp. 110–111]`?

### 2. Plain-language explanation
When you buy a **forward contract** on an asset, you do not take ownership until the delivery date \\(T\\) `[Hull §1.3, p. 6; §5.5, p. 110]`. That means any **known cash income** paid by the asset *before* delivery—such as a scheduled stock **dividend** or a bond **coupon payment**—goes to the person holding the asset in the spot market, **not** to the forward buyer `[Hull §5.5, p. 110]`.

Because the spot owner collects that cash income while the forward buyer misses out on it, buying the forward contract is less valuable than owning the asset today unless the forward price is reduced `[Hull §5.5, pp. 110–111]`. Specifically, if you borrow \\(S_0\\) today to buy the asset in the spot market, you only need to finance \\(S_0 - I\\) all the way to maturity \\(T\\), where \\(I\\) is the **present value** of the known cash income received during the contract's life—because the incoming dividend or coupon pays off the remaining \\(I\\) portion of your loan when it arrives `[Hull §5.5, pp. 110–111]`. Therefore, the no-arbitrage forward price drops from \\(S_0 e^{rT}\\) to \\((S_0 - I)e^{rT}\\) `[Hull §5.5, p. 111]`.

### 3. Concrete intuitive example
Consider a 9-month forward contract to buy a coupon-bearing bond whose current price is \$900 `[Hull §5.5, p. 110]`. The bond will pay a \$40 coupon in 4 months `[Hull §5.5, p. 110]`. The 4-month and 9-month continuously compounded risk-free interest rates are 3% and 4% per annum, respectively `[Hull §5.5, p. 110]`.

The \$40 coupon arriving in 4 months has a present value today of \$39.60 `[Hull §5.5, p. 110]`. If an arbitrageur borrows \$900 today to buy the bond, \$39.60 of that loan is automatically paid off in 4 months by the \$40 coupon `[Hull §5.5, p. 110]`. Only the remaining \$860.40 has to be financed for the full 9 months at 4%, growing to **\$886.60** at maturity `[Hull §5.5, p. 110]`.
- If the forward price is **\$910**, the arbitrageur buys the bond, sells it forward for \$910, repays the \$886.60 loan, and pockets a risk-free **\$23.40** `[Hull §5.5, p. 110]`.
- If the forward price is **\$870**, an investor shorts the bond for \$900, invests \$39.60 for 4 months (to cover the \$40 coupon owed to the lender) and \$860.40 for 9 months (growing to \$886.60), buys the bond back forward for \$870, and pockets **\$16.60** `[Hull §5.5, p. 110]`.

Only a forward price of **\$886.60** leaves zero arbitrage profit `[Hull §5.5, p. 110]`.

### 4. Step-by-step mechanics, formulas and calculations

**Equation (5.2): Forward price for an investment asset providing known cash income `[Hull §5.5, p. 111]`**
```latex
F_0 = (S_0 - I)e^{rT}
```
Where:
- \\(F_0\\): forward price today (currency per unit of asset, e.g., dollars) `[Hull §5.3, p. 106; §5.5, p. 111]`.
- \\(S_0\\): spot price of the underlying investment asset today (currency per unit of asset, e.g., dollars) `[Hull §5.3, p. 106; §5.5, p. 111]`.
- \\(I\\): present value of all known cash income provided by the asset during the life of the forward contract, discounted at the risk-free rate(s) corresponding to each payment date (currency per unit of asset, e.g., dollars) `[Hull §5.5, pp. 110–111]`.
- \\(r\\): continuously compounded zero-coupon risk-free interest rate per annum for maturity \\(T\\) (per annum, in decimal form) `[Hull §5.3, p. 106; §5.5, p. 111]`.
- \\(T\\): time to maturity of the forward contract (years) `[Hull §5.3, p. 106; §5.5, p. 111]`.
- \\(e\\): base of the natural logarithm (dimensionless) `[Hull §5.5, p. 111]`.

*(Alternative present-value form in footnote 4: \\(S_0 = I + F_0 e^{-rT}\\), since buying 1 unit for \\(S_0\\) and shorting a forward for \\(F_0\\) yields income with present value \\(I\\) plus \\(F_0\\) at time \\(T\\) `[Hull §5.5, p. 111]`.)*

**Arbitrage rules `[Hull §5.5, p. 111]`:**
- If \\(F_0 > (S_0 - I)e^{rT}\\): Buy the asset and short a forward contract on the asset `[Hull §5.5, p. 111]`.
- If \\(F_0 < (S_0 - I)e^{rT}\\): Short the asset and take a long position in a forward contract (or, if short sales are not possible, sell an existing investment holding and enter into a long forward contract) `[Hull §5.5, pp. 110–111]`.

---

**Worked Example & Table 5.3: Coupon-bearing bond `[Hull §5.5, pp. 110–111]`**

*Inputs:*
- Current bond price: `$900` (\\(S_0 = 900.00\\)) `[Hull §5.5, pp. 110–111]`
- Maturity of forward contract: `9` months (\\(T = 0.75\\) years) `[Hull §5.5, pp. 110–111]`
- Expected coupon payment at `4` months: `$40` `[Hull §5.5, p. 110]`
- `4`-month risk-free interest rate (continuously compounded): `3%` per annum `[Hull §5.5, p. 110]`
- `9`-month risk-free interest rate (continuously compounded): `4%` per annum (\\(r = 0.04\\)) `[Hull §5.5, pp. 110–111]`

*Step-by-step calculation:*
1. Present value of coupon payment:
   - `I = 40 e^{-0.03 × 4/12} = $39.60` `[Hull §5.5, pp. 110–111]`
2. Remaining principal financed for `9` months:
   - `900.00 − 39.60 = $860.40` `[Hull §5.5, p. 110]`
3. No-arbitrage forward price via equation (5.2):
   - `F_0 = (900.00 − 39.60) e^{0.04 × 0.75} = 860.40 e^{0.04 × 0.75} = $886.60` `[Hull §5.5, pp. 110–111]`
4. Arbitrage profits when market forward price is `$910` or `$870`:
   - At `$910`: `910.00 − 886.60 = $23.40` `[Hull §5.5, p. 110]`
   - At `$870`: `886.60 − 870 = $16.60` `[Hull §5.5, p. 110]`

*Table 5.3 Arbitrage opportunities when 9-month forward price is out of line with spot price for asset providing known cash income `[Hull §5.5, p. 111]`:*

| Timing | Forward price = \$910 | Forward price = \$870 |
| :--- | :--- | :--- |
| **Action now:** | Borrow \$900: \$39.60 for 4 months and \$860.40 for 9 months; buy 1 unit of asset; enter into forward contract to sell asset in 9 months for \$910 | Short 1 unit of asset to realize \$900; invest \$39.60 for 4 months and \$860.40 for 9 months; enter into a forward contract to buy asset in 9 months for \$870 |
| **Action in 4 months:** | Receive \$40 of income on asset; use \$40 to repay first loan with interest | Receive \$40 from 4-month investment; pay income of \$40 on asset |
| **Action in 9 months:** | Sell asset for \$910; use \$886.60 to repay second loan with interest | Receive \$886.60 from 9-month investment; buy asset for \$870; close out short position |
| **Profit realized:** | **\$23.40** | **\$16.60** |

---

**Example 5.2: 10-month forward contract on a dividend-paying stock `[Hull §5.5, p. 111]`**

*Inputs:*
- Current stock price: `$50` (\\(S_0 = 50\\)) `[Hull §5.5, p. 111]`
- Maturity of forward contract: `10` months (\\(T = 10/12\\)) `[Hull §5.5, p. 111]`
- Continuously compounded risk-free rate for all maturities: `8%` per annum (\\(r = 0.08\\)) `[Hull §5.5, p. 111]`
- Expected dividends: `$0.75` per share after `3` months, `6` months, and `9` months `[Hull §5.5, p. 111]`

*Step-by-step calculation:*
1. Present value of the three dividends:
   - `I = 0.75 e^{-0.08 × 3/12} + 0.75 e^{-0.08 × 6/12} + 0.75 e^{-0.08 × 9/12} = 2.162` `[Hull §5.5, p. 111]`
2. Forward price from equation (5.2):
   - `F_0 = (50 − 2.162) e^{0.08 × 10/12} = $51.14` `[Hull §5.5, p. 111]`

### 5. Terms, acronyms, symbols and units defined
- **Known cash income** — perfectly predictable dollar/currency cash flows paid by an investment asset during the life of a forward contract (such as known stock dividends or bond coupons) `[Hull §5.5, p. 110]`. Unit: currency per unit of asset (e.g., dollars).
- **\\(I\\)** — present value of all known cash income provided by the underlying investment asset during the life of the forward contract `[Hull §5.5, p. 111]`. Unit: currency per unit of asset (e.g., dollars).

### 6. Common misconception and correction
- **Misconception:** You can subtract the *undiscounted* sum of future dividends or coupons directly from the spot price (or subtract them at the end from \\(S_0 e^{rT}\\)).
- **Correction:** Each cash payment must be discounted back to *today* at the risk-free rate for its specific payment date to compute \\(I\\), and then \\(I\\) is subtracted from \\(S_0\\) before compounding forward to \\(T\\): \\(F_0 = (S_0 - I)e^{rT}\\) `[Hull §5.5, pp. 110–111]`.

### 7. Connections
- **Backward:** Extends equation (5.1) from Section 5.4 by subtracting \\(I\\) from \\(S_0\\) `[Hull §5.4, p. 107; §5.5, p. 111]`, and uses Section 4.2–4.3 continuous discounting at maturity-specific zero rates `[Hull §4.2–4.3, pp. 79–82; §5.5, p. 110]`.
- **Forward:** Section 5.7 combines equation (5.2) with (5.4) to value an existing forward contract on a known-income asset as \\(f = S_0 - I - Ke^{-rT}\\) `[Hull §5.7, p. 113]`. Section 5.11 treats storage costs \\(U\\) as negative income to get \\(F_0 = (S_0 + U)e^{rT}\\) `[Hull §5.11, p. 120]`. Chapter 6 applies equation (5.2) directly to Treasury bond futures `[Hull §6.2]`, and Chapter 29 uses it to compute forward bond prices for bond option pricing `[Hull §29.1]`.

### 8. Retrieval check
1. **Question:** Why does a known cash income \\(I\\) reduce the forward price from \\(S_0 e^{rT}\\) to \\((S_0 - I)e^{rT}\\)?
   **Answer:** Because the forward buyer does not receive the income paid during the life of the contract; equivalently, someone borrowing \\(S_0\\) to buy the spot asset can use the incoming cash to pay off \\(I\\) of the loan, leaving only \\(S_0 - I\\) to be financed until time \\(T\\) `[Hull §5.5, pp. 110–111]`.
2. **Question:** In Example 5.2, a \$50 stock pays \$0.75 dividends at 3, 6, and 9 months (present value \\(I = 2.162\\)) when the risk-free rate is 8%. What is the 10-month forward price?
   **Answer:** `(50 − 2.162) e^{0.08 × 10/12} = $51.14` `[Hull §5.5, p. 111]`.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.5, pp. 110–111]`, `[Hull §5.7, p. 113]`, `[Hull §5.11, p. 120]`.
- **Printed numbers copied:**
  - Equation number `(5.2)` `[Hull §5.5, p. 111]`.
  - Coupon-bearing bond example & Table 5.3: `$900`, `9` months, `$40`, `4` months, `3%`, `4%`, `$910`, `40e^{-0.03×4/12} = $39.60`, `$860.40`, `860.40e^{0.04×0.75} = $886.60`, `910.00 − 886.60 = $23.40`, `$870`, `886.60 − 870 = $16.60`, `S_0 = 900.00`, `I = 39.60`, `r = 0.04`, `T = 0.75`, `(900.00 − 39.60)e^{0.04×0.75} = $886.60` `[Hull §5.5, pp. 110–111]`.
  - Example 5.2: `10`-month, `$50`, `8%`, `$0.75`, `3` months, `6` months, `9` months, `I = 0.75e^{-0.08×3/12} + 0.75e^{-0.08×6/12} + 0.75e^{-0.08×9/12} = 2.162`, `(50 − 2.162)e^{0.08×10/12} = $51.14` `[Hull §5.5, p. 111]`.

---

## 5.6 Known yield

### 1. Likely beginner question or confusion
What is the difference between a **known cash income** and a **known yield**, and why do we have to convert a semiannual or annual yield into a **continuously compounded** rate \\(q\\) before using the formula `[Hull §5.6, p. 112]`?

### 2. Plain-language explanation
In Section 5.5, the asset paid a fixed dollar amount (like \$0.75 per share or a \$40 coupon) `[Hull §5.5, pp. 110–111]`. Here, the asset provides a **known yield**—meaning the income is known as a *percentage of the asset's price at the time the income is paid* `[Hull §5.6, p. 112]`.

Just like interest rates, a yield can be quoted with different compounding frequencies: a 5% annual yield paid once a year (5% of the asset price) is 5% with annual compounding, whereas paying 2.5% of the asset price twice a year is 5% per annum with semiannual compounding `[Hull §5.6, p. 112]`. Because Chapter 5 measures interest rates with **continuous compounding**, it also measures the average yield \\(q\\) during the contract's life with continuous compounding—using the exact same conversion formulas from Section 4.2 `[Hull §5.6, p. 112]`.

Intuitively, if the asset earns a continuous yield \\(q\\) while costing \\(r\\) per year to finance, the net financing cost is simply \\(r - q\\) per year, so the forward price is \\(F_0 = S_0 e^{(r - q)T}\\) `[Hull §5.6, p. 112]`.

### 3. Concrete intuitive example
Suppose an asset currently priced at \$25 is expected to pay income equal to 2% of its price once during a 6-month period `[Hull §5.6, p. 112]`. That is a yield of 4% per annum with semiannual compounding `[Hull §5.6, p. 112]`. When the 6-month risk-free rate is 10% per annum (continuously compounded), we first convert the 4% semiannual yield into its continuously compounded equivalent: 3.96% per annum (`q = 0.0396`) `[Hull §5.6, p. 112]`. The net cost of holding the asset rather than a forward contract is \\(10\% - 3.96\% = 6.04\%\\) per annum, so the 6-month forward price is \\(25 e^{(0.10 - 0.0396) \times 0.5} = \$25.77\\) `[Hull §5.6, p. 112]`.

### 4. Step-by-step mechanics, formulas and calculations

**Equation (5.3): Forward price for an investment asset providing a known yield `[Hull §5.6, p. 112]`**
```latex
F_0 = S_0 e^{(r - q)T}
```
Where:
- \\(F_0\\): forward price today (currency per unit of asset, e.g., dollars) `[Hull §5.3, p. 106; §5.6, p. 112]`.
- \\(S_0\\): spot price of the underlying investment asset today (currency per unit of asset, e.g., dollars) `[Hull §5.3, p. 106; §5.6, p. 112]`.
- \\(r\\): continuously compounded zero-coupon risk-free interest rate per annum for maturity \\(T\\) (per annum, in decimal form) `[Hull §5.3, p. 106; §5.6, p. 112]`.
- \\(q\\): average yield per annum on the asset during the life of the forward contract, expressed with continuous compounding (per annum, in decimal form) `[Hull §5.6, p. 112]`.
- \\(T\\): time to maturity of the forward contract (years) `[Hull §5.3, p. 106; §5.6, p. 112]`.
- \\(e\\): base of the natural logarithm (dimensionless) `[Hull §5.6, p. 112]`.

*(Note: The book notes that the proof of equation (5.3) is covered in Problem 5.20, which reinvests all income back into the asset `[Hull §5.6, p. 112; §5 Problems, p. 129]`.)*

---

**Example 5.3: 6-month forward contract on an asset with a known yield `[Hull §5.6, p. 112]`**

*Inputs:*
- Current asset price: `$25` (\\(S_0 = 25\\)) `[Hull §5.6, p. 112]`
- Time to maturity: `6` months (\\(T = 0.5\\) years) `[Hull §5.6, p. 112]`
- Risk-free interest rate (continuously compounded): `10%` per annum (\\(r = 0.10\\)) `[Hull §5.6, p. 112]`
- Income: `2%` of the asset price paid once during a `6`-month period, i.e., `4%` per annum with semiannual compounding `[Hull §5.6, p. 112]`

*Step-by-step calculation:*
1. Convert the `4%` per annum semiannually compounded yield to continuous compounding using equation (4.3):
   - `3.96%` per annum with continuous compounding (`q = 0.0396`) `[Hull §5.6, p. 112]`
2. Substitute `S_0 = 25`, `r = 0.10`, `q = 0.0396`, and `T = 0.5` into equation (5.3):
   - `F_0 = 25 e^{(0.10 − 0.0396) × 0.5} = $25.77` `[Hull §5.6, p. 112]`

### 5. Terms, acronyms, symbols and units defined
- **Known yield** — income from an asset that is known when expressed as a percentage of the asset's price at the time the income is paid `[Hull §5.6, p. 112]`. Unit: % per annum (or decimal per year).
- **\\(q\\)** — average yield per annum on the underlying asset during the life of a forward contract, expressed with continuous compounding `[Hull §5.6, p. 112]`. Unit: per annum (decimal or % per year).

### 6. Common misconception and correction
- **Misconception:** You can plug a quoted annual or semiannual yield directly into \\(q\\) in equation (5.3).
- **Correction:** Equation (5.3) requires \\(q\\) to be expressed with **continuous compounding** `[Hull §5.6, p. 112]`. If the yield is quoted with annual or semiannual compounding (like 4% semiannually in Example 5.3), you must first convert it to continuous compounding (3.96%) using equation (4.3) from Section 4.2 `[Hull §5.6, p. 112]`.

### 7. Connections
- **Backward:** Uses the compounding-frequency conversion formula, equation (4.3), from Section 4.2 `[Hull §4.2, p. 81; §5.6, p. 112]`, and modifies equation (5.1) from Section 5.4 by replacing \\(r\\) with \\(r - q\\) `[Hull §5.4, p. 107; §5.6, p. 112]`.
- **Forward:** Equation (5.3) is the workhorse formula for the rest of the book: Section 5.7 uses it to value a forward contract (`f = S_0 e^{-qT} − K e^{-rT}`) `[Hull §5.7, p. 113]`; Section 5.9 applies it directly to **stock index futures** (`q` = dividend yield) `[Hull §5.9, p. 115]`; Section 5.10 shows that **currency forwards/futures** are the exact same formula with `q = r_f` `[Hull §5.10, p. 120]`; and Section 5.11 treats proportional storage costs `u` as a negative yield (`q = -u`) `[Hull §5.11, p. 121]`. Later, Chapters 17, 19, and 21 use `F_0 = S_0 e^{(r-q)T}` for European options on indices and currencies, forward/futures deltas (`e^{(r-q)T}`), and binomial trees `[Hull §17.4–17.5; §19.12; §21.1]`.

### 8. Retrieval check
1. **Question:** How does a "known yield" differ from a "known cash income"?
   **Answer:** Known cash income is a predictable dollar/currency amount (like a \$40 coupon), whereas a known yield is income known as a percentage of the asset's price at the time the income is paid `[Hull §5.5, p. 110; §5.6, p. 112]`.
2. **Question:** In Example 5.3, an asset priced at \$25 pays 2% of its price once every 6 months (4% per annum semiannually, or 3.96% continuously) when the continuous risk-free rate is 10%. What is the 6-month forward price?
   **Answer:** `25 e^{(0.10 − 0.0396) × 0.5} = $25.77` `[Hull §5.6, p. 112]`.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.6, p. 112]`, `[Hull §5.7, p. 113]`, `[Hull §5.9, p. 115]`, `[Hull §5.10, p. 120]`, `[Hull §5.11, p. 121]`.
- **Printed numbers copied:**
  - Equation number `(5.3)` `[Hull §5.6, p. 112]`.
  - Yield illustration: `5%` per annum, `2.5%`, `5%` per annum with semiannual compounding `[Hull §5.6, p. 112]`.
  - Example 5.3: `6`-month, `2%`, `6`-month period, `10%` per annum, `$25`, `S_0 = 25`, `r = 0.10`, `T = 0.5`, `4%` per annum with semiannual compounding, `3.96%` per annum with continuous compounding, `q = 0.0396`, `25e^{(0.10−0.0396)×0.5} = $25.77` `[Hull §5.6, p. 112]`.

## 5.7 Valuing forward contracts

### 1. Likely beginner question or confusion
What is the difference between the **forward price** (\\(F_0\\)) and the **value of a forward contract** (\\(f\\))—and if a forward contract is worth zero when you sign it, how do you calculate its dollar value later when market prices move `[Hull §5.7, pp. 112–113]`?

### 2. Plain-language explanation
When you first enter into a forward contract, its value is close to zero because the agreed **delivery price** (\\(K\\)) is set equal to the **forward price** (\\(F_0\\)) prevailing in the market at that moment `[Hull §5.7, pp. 112–113]`.

As time passes, \\(K\\) stays locked in—it is part of the original contract—while \\(F_0\\), the forward price that would apply to a *new* contract negotiated today for the same delivery date, moves up and down with the market `[Hull §5.7, pp. 112–113]`. Banks and other financial institutions need to calculate the contract's value each day, a process called **marking to market** `[Hull §5.7, p. 112]`.

To see what your existing long forward contract (to buy at \\(K\\) at time \\(T\\)) is worth today, imagine pairing it with a *new* short forward contract entered today (to sell at \\(F_0\\) at time \\(T\\)) `[Hull §5.7, p. 113]`. That new contract costs zero today `[Hull §5.7, p. 113]`. At maturity \\(T\\), you buy the asset for \\(K\\) and immediately sell it for \\(F_0\\), locking in a guaranteed payoff of \\(F_0 - K\\) `[Hull §5.7, p. 113]`. Because that payoff is known for certain today, its value today—and therefore the value \\(f\\) of your original forward contract—is simply \\(F_0 - K\\) discounted back to today at the risk-free rate: \\(f = (F_0 - K)e^{-rT}\\) `[Hull §5.7, pp. 112–113]`.

This reveals a handy shortcut: you can value any forward contract by **assuming the asset price at maturity will equal today's forward price \\(F_0\\)** and discounting the resulting payoff at the risk-free rate `[Hull §5.7, p. 113]`.

### 3. Concrete intuitive example
Suppose some time ago you entered into a long forward contract to buy a non-dividend-paying stock for a delivery price of \\(K = \$24\\) `[Hull §5.7, p. 113]`. Today, the contract has 6 months left to maturity (\\(T = 0.5\\) years), the stock is trading at \\(S_0 = \$25\\), and the continuously compounded risk-free rate is \\(r = 10\%\\) per annum `[Hull §5.7, p. 113]`.

A brand-new 6-month forward contract negotiated today would require a delivery price of \\(F_0 = 25e^{0.1 \times 0.5} = \$26.28\\) `[Hull §5.7, p. 113]`. Because your existing contract lets you buy the stock for \$24 instead of \$26.28 in 6 months, it puts you **\$2.28** ahead at maturity `[Hull §5.7, p. 113]`. Discounting that \$2.28 back 6 months at 10% gives today's mark-to-market value of **\$2.17** `[Hull §5.7, p. 113]`.

### 4. Step-by-step mechanics, formulas and calculations

**Equation (5.4): Value of a long forward contract (general, all investment and consumption assets) `[Hull §5.7, pp. 112–113]`**
```latex
f = (F_0 - K)e^{-rT}
```
Where:
- \\(f\\): value of the long forward contract today (currency per unit of asset, e.g., dollars) `[Hull §5.7, pp. 112–113]`.
- \\(F_0\\): forward price that would be applicable if the contract were negotiated today for delivery at time \\(T\\) (currency per unit of asset, e.g., dollars) `[Hull §5.7, pp. 112–113]`.
- \\(K\\): delivery price agreed upon when the contract was originally negotiated (currency per unit of asset, e.g., dollars) `[Hull §5.7, pp. 112–113]`.
- \\(r\\): continuously compounded zero-coupon risk-free interest rate per annum for maturity \\(T\\) (per annum, in decimal form) `[Hull §5.3, p. 106; §5.7, p. 112]`.
- \\(T\\): remaining time until the delivery date (years) `[Hull §5.3, p. 106; §5.7, p. 112]`.
- \\(e\\): base of the natural logarithm (dimensionless) `[Hull §5.7, p. 112]`.

*(Unnumbered formula for a short forward contract to sell an asset for \\(K\\) at time \\(T\\): `[Hull §5.7, p. 113]`)*
```latex
f_{\text{short}} = (K - F_0)e^{-rT}
```
Where:
- \\(f_{\text{short}}\\): value of the short forward contract today (currency per unit of asset, e.g., dollars) `[Hull §5.7, p. 113]`.
- \\(K, F_0, r, T, e\\): as defined for equation (5.4) above `[Hull §5.7, pp. 112–113]`.

**Special cases for investment assets (combining equation (5.4) with (5.1), (5.2), and (5.3)):**

**Equation (5.5): Long forward contract on an investment asset providing no income `[Hull §5.7, p. 113]`**
```latex
f = S_0 - Ke^{-rT}
```
Where:
- \\(S_0\\): spot price of the underlying investment asset today (currency per unit of asset, e.g., dollars) `[Hull §5.3, p. 106; §5.7, p. 113]`.
- \\(f, K, r, T, e\\): as defined for equation (5.4) above `[Hull §5.7, pp. 112–113]`.

**Equation (5.6): Long forward contract on an investment asset providing known income with present value \\(I\\) `[Hull §5.7, pp. 113–114]`**
```latex
f = S_0 - I - Ke^{-rT}
```
Where:
- \\(I\\): present value of all known cash income provided by the asset during the remaining life of the forward contract (currency per unit of asset, e.g., dollars) `[Hull §5.5, p. 111; §5.7, pp. 113–114]`.
- \\(f, S_0, K, r, T, e\\): as defined above `[Hull §5.7, pp. 112–114]`.

**Equation (5.7): Long forward contract on an investment asset providing a known yield at rate \\(q\\) `[Hull §5.7, p. 114]`**
```latex
f = S_0 e^{-qT} - Ke^{-rT}
```
Where:
- \\(q\\): average yield per annum on the asset during the remaining life of the forward contract, expressed with continuous compounding (per annum, in decimal form) `[Hull §5.6, p. 112; §5.7, p. 114]`.
- \\(f, S_0, K, r, T, e\\): as defined above `[Hull §5.7, pp. 112–114]`.

---

**Example 5.4: Valuing a long forward contract on a non-dividend-paying stock `[Hull §5.7, p. 113]`**

*Inputs:*
- Time to maturity: `6` months (\\(T = 0.5\\) years) `[Hull §5.7, p. 113]`
- Risk-free interest rate (continuously compounded): `10%` per annum (\\(r = 0.10\\)) `[Hull §5.7, p. 113]`
- Current stock price: `$25` (\\(S_0 = 25\\)) `[Hull §5.7, p. 113]`
- Delivery price: `$24` (\\(K = 24\\)) `[Hull §5.7, p. 113]`

*Step-by-step calculation:*
1. Compute the 6-month forward price \\(F_0\\) from equation (5.1):
   - `F_0 = 25 e^{0.1 × 0.5} = $26.28` `[Hull §5.7, p. 113]`
2. Compute the value \\(f\\) of the forward contract from equation (5.4):
   - `f = (26.28 − 24) e^{−0.1 × 0.5} = $2.17` `[Hull §5.7, p. 113]`

---

**Business Snapshot 5.2: A Systems Error? (Forward vs. futures mark-to-market profit) `[Hull §5.7, pp. 113–114]`**

*Inputs:*
- Forward trader: long forward contract to buy `1 million` pounds sterling at `1.5000` in `3` months `[Hull §5.7, p. 113]`
- Futures trader: long `16` contracts for `3`-month futures on sterling (`62,500` pounds per contract; `16 × 62,500 = 1 million` pounds) at `1.5000` `[Hull §5.7, p. 113]`
- Price move within minutes: both forward and futures prices rise to `1.5040` `[Hull §5.7, p. 113]`
- Reported profits: futures trader = `$4,000`; forward trader = `$3,900` `[Hull §5.7, p. 113]`

*Explanation & symmetry:*
- The futures trader receives `$4,000` almost immediately because of daily settlement `[Hull §5.7, pp. 113–114]`.
- Closing out the forward contract at `1.5040` locks in a `$4,000` profit *in 3 months*, not today; its value today is the present value of `$4,000` (`$3,900`), consistent with equation (5.4) `[Hull §5.7, pp. 113–114]`.
- Symmetrically, if prices dropped to `1.4960`, the futures trader would lose `$4,000` while the forward trader would lose only `$3,900` `[Hull §5.7, p. 114]`.

### 5. Terms, acronyms, symbols and units defined
- **Marking to market** — valuing a contract each day at current market prices `[Hull §5.7, p. 112]`. No unit.
- **\\(K\\)** — delivery price in a forward contract negotiated some time ago `[Hull §5.7, p. 112]`. Unit: currency per unit of asset (e.g., dollars).
- **\\(f\\)** — value of a forward contract today `[Hull §5.7, p. 112]`. Unit: currency per unit of asset (e.g., dollars).
- **\\(S_T\\)** — spot price of the underlying asset at maturity \\(T\\) `[Hull §5.7, p. 113]`. Unit: currency per unit of asset (e.g., dollars).
- **\\(F_0\\), \\(S_0\\), \\(I\\), \\(q\\), \\(r\\), \\(T\\)** — forward price today, spot price today, present value of known income, continuous yield, continuous risk-free rate, and remaining time to delivery in years, as defined in Sections 5.3–5.6 `[Hull §5.3–5.7, pp. 106–114]`.

### 6. Common misconception and correction
- **Misconception:** When the forward price rises by \\(\Delta F\\), a long forward contract gains the same dollar amount today as a long futures contract of the same size (i.e., \\(\Delta F \times \text{position size}\\)).
- **Correction:** A futures contract realizes \\(\Delta F \times \text{position size}\\) almost immediately because it is settled daily, whereas a forward contract's gain or loss is the **present value** of the change in the forward price multiplied by the position size—because the cash flow will not occur until maturity \\(T\\) `[Hull §5.7, pp. 113–114]`.

### 7. Connections
- **Backward:** Uses the exact same replication argument as **Section 4.7** (valuing FRAs by assuming forward rates are realized and discounting at the risk-free rate) `[Hull §4.7, pp. 88–90; §5.7, pp. 112–113]`, and plugs in equations `(5.1)`, `(5.2)`, and `(5.3)` from **Sections 5.4–5.6** `[Hull §5.4–5.6, pp. 107–112; §5.7, pp. 113–114]`.
- **Forward:** **Section 9.3** uses equation `(5.4)` with OIS zero rates as the risk-free discount rate `[Hull §9.3, p. 203]`. **Chapter 15** verifies equation `(5.5)` satisfies the Black–Scholes–Merton differential equation and derives it via risk-neutral valuation `[Hull §15.6–15.7, pp. 336–339]`. **Section 19.12** uses equations `(5.5)` and `(5.7)` to show that a forward contract's delta is `1.0` (no income) or `e^{-qT}` (known yield `q`) `[Hull §19.12, pp. 420–421]`, and **Section 24.5** uses `(5.4)` to model credit exposure and CVA on uncollateralized forward contracts `[Hull §24.5, pp. 559–560]`.

### 8. Retrieval check
1. **Question:** What is the difference between \\(F_0\\) and \\(f\\) for an existing forward contract?
   **Answer:** \\(F_0\\) is the delivery price that would apply to a *new* forward contract negotiated today (making it worth zero), whereas \\(f = (F_0 - K)e^{-rT}\\) is the current mark-to-market value of an *existing* contract whose delivery price was locked in earlier at \\(K\\) `[Hull §5.7, pp. 112–113]`.
2. **Question:** In Example 5.4, a long forward contract on a non-dividend-paying stock has 6 months to maturity, \\(S_0 = \$25\\), \\(K = \$24\\), and \\(r = 10\%\\). What are \\(F_0\\) and \\(f\\)?
   **Answer:** `F_0 = 25 e^{0.1 × 0.5} = $26.28` and `f = (26.28 − 24) e^{−0.1 × 0.5} = $2.17` `[Hull §5.7, p. 113]`.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.7, pp. 112–114]`, `[Hull §4.7, pp. 88–90]`, `[Hull §9.3, p. 203]`, `[Hull §15.6–15.7, pp. 336–339]`, `[Hull §19.12, pp. 420–421]`, `[Hull §24.5, pp. 559–560]`.
- **Printed numbers copied:**
  - Equation numbers `(5.4)`, `(5.5)`, `(5.6)`, `(5.7)` `[Hull §5.7, pp. 112–114]`.
  - Example 5.4: `6` months, `10%`, `$25`, `$24`, `S_0 = 25`, `r = 0.10`, `T = 0.5`, `K = 24`, `F_0 = 25e^{0.1×0.5} = $26.28`, `f = (26.28 − 24)e^{−0.1×0.5} = $2.17` `[Hull §5.7, p. 113]`.
  - Business Snapshot 5.2: `1 million` pounds sterling, `1.5000`, `3` months, `16` contracts, `62,500` pounds, `1.5040`, `$4,000`, `$3,900`, `1.4960` `[Hull §5.7, pp. 113–114]`.

---

## 5.8 Are forward prices and futures prices equal?

### 1. Likely beginner question or confusion
Forward contracts settle only once at maturity, whereas futures contracts settle every single day—so shouldn't futures prices and forward prices always be different `[Hull §5.8, p. 114]`?

### 2. Plain-language explanation
Surprisingly, **when the short-term risk-free interest rate is constant**—or even when it is a **known (predictable) function of time**—an arbitrage argument proves that the theoretical forward price and futures price for the same delivery date are **exactly the same** `[Hull §5.8, p. 114]`.

In the real world, interest rates vary unpredictably, so forward and futures prices are no longer theoretically identical `[Hull §5.8, p. 114]`. The direction of the difference depends on whether the underlying asset price \\(S\\) moves together with interest rates `[Hull §5.8, p. 114]`:
- **Strong positive correlation between \\(S\\) and interest rates:** When \\(S\\) rises, a long futures holder receives an immediate daily-settlement gain right when interest rates are likely higher than average, so the gain is invested at a higher rate `[Hull §5.8, p. 114]`. When \\(S\\) falls, the immediate daily-settlement loss is likely financed at a lower-than-average rate `[Hull §5.8, p. 114]`. A forward contract does not have daily settlement, so a long futures contract is slightly more attractive—making **futures prices tend to be slightly higher than forward prices** `[Hull §5.8, p. 114]`.
- **Strong negative correlation between \\(S\\) and interest rates:** The exact opposite happens (gains occur when rates are low; losses occur when rates are high), so **forward prices tend to be slightly higher than futures prices** `[Hull §5.8, p. 114]`.

For contracts lasting only a few months, these theoretical differences are small enough to ignore `[Hull §5.8, p. 114]`. Practical differences—such as taxes, transaction costs, margin requirements, lower counterparty default risk on exchanges (via the clearing house), and liquidity—can also exist `[Hull §5.8, p. 114]`. Even so, for most purposes it is reasonable to treat forward and futures prices as equal and use \\(F_0\\) for both—with **Eurodollar futures** (covered in Section 6.3) being one important exception `[Hull §5.8, pp. 114–115]`.

### 3. Concrete intuitive example
`HYPOTHETICAL` (illustrating Hull's correlation mechanism `[Hull §5.8, p. 114]`): Imagine an asset whose price tends to rise whenever interest rates rise (strong positive correlation). If you hold a long futures contract, every rally puts cash into your margin account on days when you can reinvest it at *higher* interest rates, while every sell-off requires you to fund losses on days when borrowing costs are *lower* `[Hull §5.8, p. 114]`. Because a long forward contract waits until maturity to settle, it misses that favorable cash-timing edge—so traders will bid the futures price slightly above the forward price `[Hull §5.8, p. 114]`.

### 4. Step-by-step mechanics, formulas and calculations
No numbered equations or numerical worked examples appear in Section 5.8 `[Hull §5.8, pp. 114–115]`.

The theoretical and practical comparison rules from Section 5.8 are:
1. **Interest rate is constant or a known function of time:** Theoretical `Futures price = Forward price` `[Hull §5.8, p. 114]`.
2. **Interest rates vary unpredictably and \\(S\\) is strongly positively correlated with interest rates:** `Futures price > Forward price` (slightly) `[Hull §5.8, p. 114]`.
3. **Interest rates vary unpredictably and \\(S\\) is strongly negatively correlated with interest rates:** `Forward price > Futures price` (slightly) `[Hull §5.8, p. 114]`.
4. **Practical modeling assumption:** For contracts lasting only a few months (and most general purposes, excluding exceptions like Eurodollar futures), assume `Futures price = Forward price = F_0` `[Hull §5.8, pp. 114–115]`.

### 5. Terms, acronyms, symbols and units defined
- **\\(S\\)** — price of the underlying asset `[Hull §5.8, p. 114]`. Unit: currency per unit of asset.
- **\\(F_0\\)** — symbol used throughout Chapter 5 to represent *both* the futures price and the forward price of an asset today `[Hull §5.8, p. 114]`. Unit: currency per unit of asset.
- **Daily settlement** — the daily realization of gains and losses on a futures contract (which creates the timing interaction with random interest rates) `[Hull §5.8, p. 114; §2.4]`. No unit.

### 6. Common misconception and correction
- **Misconception:** Because futures contracts are settled daily and forward contracts are not, futures prices and forward prices are always different, even if interest rates are constant.
- **Correction:** When the short-term risk-free interest rate is constant (or a known function of time), theoretical futures and forward prices for the same delivery date are **identical** `[Hull §5.8, p. 114]`. A theoretical price gap appears only when interest rates are unpredictable *and* correlated with the underlying asset price `[Hull §5.8, p. 114]`.

### 7. Connections
- **Backward:** Builds on **Section 2.4** (daily settlement of futures vs. end-of-life settlement of forwards) `[Hull §2.4; §5.8, p. 114]` and **Section 5.7** (Business Snapshot 5.2 showing that forward and futures *mark-to-market profits* differ by discounting even when prices are equal) `[Hull §5.7, pp. 113–114]`.
- **Forward:** Justifies applying the forward pricing formulas of **Sections 5.4–5.6** directly to futures contracts on stock indices (**§5.9**), currencies (**§5.10**), and commodities (**§5.11–5.13**) using a single symbol \\(F_0\\) `[Hull §5.8–5.13, pp. 114–124]`. Later, **Section 6.3** applies this exact correlation-and-daily-settlement reasoning to explain why long-dated **Eurodollar futures** rates exceed forward LIBOR rates (requiring a **convexity adjustment**) `[Hull §5.8, p. 115; §6.3, pp. 142–144]`, and **Chapter 28** (Problem 28.17) formalizes the drift difference between futures and forward prices in the traditional risk-neutral world `[Hull §28, p. 676]`.

### 8. Retrieval check
1. **Question:** Under what interest-rate conditions are theoretical forward and futures prices for the same delivery date equal?
   **Answer:** When the short-term risk-free interest rate is constant or a known function of time `[Hull §5.8, p. 114]`.
2. **Question:** If interest rates vary unpredictably and the underlying asset price \\(S\\) is strongly *negatively* correlated with interest rates, which tends to be higher: the forward price or the futures price?
   **Answer:** The **forward price** tends to be slightly higher than the futures price (because daily-settlement gains on a long futures position tend to occur when interest rates are low, and losses when interest rates are high) `[Hull §5.8, p. 114]`.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.8, pp. 114–115]`, `[Hull §6.3, pp. 142–144]`, `[Hull §28, p. 676]`.
- **Printed numbers copied:** Section references `5.8`, `6.3`, `F_0`, and `Technical Note 24` `[Hull §5.8, pp. 114–115]`. No numbered equations or numerical worked examples appear in Section 5.8.

## 5.9 Futures prices of stock indices

### 1. Likely beginner question or confusion
A stock index like the S&P 500 is just a number tracking hundreds of different companies that pay dividends at different times—so how can we price a stock index futures contract as if it were a single asset with one dividend yield \\(q\\), and what happens if the futures price gets out of line `[Hull §5.9, pp. 115–116]`?

### 2. Plain-language explanation
A **stock index** can usually be treated as the price of an **investment asset** that pays dividends—specifically, the underlying asset is the **portfolio of stocks** that makes up the index, and the dividends are the cash dividends an investor would collect by holding that portfolio `[Hull §5.9, p. 115]`.

Because a broad index contains many stocks paying dividends throughout the year, it is standard to assume those dividends provide a **known yield** rather than trying to track every individual dollar dividend `[Hull §5.9, p. 115]`. That means we can apply the exact known-yield formula from Section 5.6: \\(F_0 = S_0 e^{(r - q)T}\\), where \\(q\\) is the **average annualized dividend yield** during the life of the futures contract (counting only dividends whose **ex-dividend date** falls during the contract's life) `[Hull §5.9, pp. 115–116]`.

If the futures price drifts away from \\(S_0 e^{(r - q)T}\\), traders execute **index arbitrage**—usually via computer-driven **program trading** `[Hull §5.9, pp. 116–117]`:
- If \\(F_0 > S_0 e^{(r - q)T}\\), arbitrageurs buy the index stocks in the spot market and short the index futures `[Hull §5.9, p. 116]`.
- If \\(F_0 < S_0 e^{(r - q)T}\\), arbitrageurs short (or sell) the index stocks and go long the index futures `[Hull §5.9, p. 116]`.

One subtle exception: for equation (5.8) to work, the index must actually be the value of a tradable portfolio in the settlement currency `[Hull §5.9, p. 115]`. The CME Nikkei 225 futures contract is a **quanto** (measured in Japanese yen, but settled at \\(\$5\\) per index point in US dollars), so no tradable portfolio is always worth \\(5S\\) dollars and equation (5.8) does not apply `[Hull §5.9, pp. 115–116]`.

### 3. Concrete intuitive example
Suppose a 3-month futures contract is written on a stock index currently standing at `1,300` `[Hull §5.9, p. 116]`. The stocks in the index pay an average dividend yield of `1%` per annum, and the continuously compounded risk-free interest rate is `5%` per annum `[Hull §5.9, p. 116]`.

Holding the index stocks costs `5%` per year to finance, but earns `1%` per year in dividends, leaving a net carry cost of `4%` per year (`0.05 − 0.01 = 0.04`) `[Hull §5.9, p. 116]`. Over 3 months (`0.25` years), that `4%` net cost pushes the fair futures price to `1,300 e^{(0.05 − 0.01) × 0.25} = $1,313.07` `[Hull §5.9, p. 116]`.

### 4. Step-by-step mechanics, formulas and calculations

**Equation (5.8): Futures price of a stock index `[Hull §5.9, p. 115]`**
```latex
F_0 = S_0 e^{(r - q)T}
```
Where:
- \\(F_0\\): futures (or forward) price of the stock index today (index points or currency per unit) `[Hull §5.3, p. 106; §5.9, p. 115]`.
- \\(S_0\\): current spot value of the stock index (index points or currency per unit) `[Hull §5.3, p. 106; §5.9, p. 115]`.
- \\(r\\): continuously compounded zero-coupon risk-free interest rate per annum for maturity \\(T\\) (per annum, in decimal form) `[Hull §5.3, p. 106; §5.9, p. 115]`.
- \\(q\\): average annualized dividend yield rate on the portfolio of stocks underlying the index during the life of the contract, counting dividends whose ex-dividend date falls during the contract's life, expressed with continuous compounding (per annum, in decimal form) `[Hull §5.6, p. 112; §5.9, pp. 115–116]`.
- \\(T\\): time to maturity of the futures contract (years) `[Hull §5.3, p. 106; §5.9, p. 115]`.
- \\(e\\): base of the natural logarithm (dimensionless) `[Hull §5.9, p. 115]`.

*(Notice that as maturity \\(T\\) increases, \\(F_0\\) increases at rate \\(r - q\\) per year; if \\(r < q\\), \\(F_0\\) decreases with maturity `[Hull §5.9, p. 116]`.)*

---

**Table 3.3 Observation: Implied \\(r - q\\) on May 14, 2013 `[Hull §5.9, p. 116]`**
- On May 14, 2013, the December S&P 500 futures settlement price was about `0.75%` less than the June settlement price (a 6-month difference), indicating that the short-term risk-free rate \\(r\\) was less than the dividend yield \\(q\\) by about `1.5%` per year `[Hull §5.9, p. 116]`.

---

**Example 5.5: 3-month stock index futures price `[Hull §5.9, p. 116]`**

*Inputs:*
- Time to maturity: `3` months (`T = 0.25` years) `[Hull §5.9, p. 116]`
- Dividend yield on underlying stocks: `1%` per annum (`q = 0.01`) `[Hull §5.9, p. 116]`
- Current index level: `1,300` (`S_0 = 1,300`) `[Hull §5.9, p. 116]`
- Continuously compounded risk-free interest rate: `5%` per annum (`r = 0.05`) `[Hull §5.9, p. 116]`

*Calculation via equation (5.8):*
- `F_0 = 1,300 e^{(0.05 − 0.01) × 0.25} = $1,313.07` `[Hull §5.9, p. 116]`

---

**Business Snapshot 5.3: The CME Nikkei 225 Futures Contract `[Hull §5.9, pp. 115–116]`**
- Nikkei 225 Index level \\(S\\) is measured in yen, while the CME futures contract settles in US dollars for `5S` dollars `[Hull §5.9, p. 115]`.
- An investor can hold a portfolio worth `5S` yen or `5QS` dollars (where \\(Q\\) is the dollar value of `1` yen), but cannot hold a portfolio always worth `5S` dollars; thus `5S` dollars is not the price of an investment asset and equation `(5.8)` does not apply `[Hull §5.9, pp. 115–116]`.

---

**Business Snapshot 5.4: Index Arbitrage in October 1987 `[Hull §5.9, p. 117]`**
- On "Black Monday," October 19, 1987, the market fell by more than `20%` and NYSE volume reached `604 million` shares, delaying stock order execution by up to `2` hours `[Hull §5.9, p. 117]`.
- At the close on October 19, 1987, the S&P 500 Index was `225.06` (down `57.88`), while the December S&P 500 futures price was `201.50` (down `80.75`) `[Hull §5.9, p. 117]`.
- On Tuesday, October 20, 1987, temporary NYSE restrictions on program trading kept arbitrage from working, and at one point December futures were `18%` below the S&P 500 Index before returning to normal `[Hull §5.9, p. 117]`.

### 5. Terms, acronyms, symbols and units defined
- **Index arbitrage** — an arbitrage strategy trading the portfolio of stocks underlying a stock index against index futures contracts when \\(F_0 \neq S_0 e^{(r-q)T}\\) `[Hull §5.9, p. 116]`. No unit.
- **Program trading** — using a computer system to generate simultaneous trades in a basket of stocks and index futures to execute index arbitrage `[Hull §5.9, p. 117]`. No unit.
- **Ex-dividend date** — the date determining which dividends are counted when estimating \\(q\\) (e.g., on the NYSE, many dividends are paid in the first week of February, May, August, and November) `[Hull §5.9, p. 116]`. No unit.
- **Quanto** — a derivative in which the underlying asset is measured in one currency and the payoff is settled in another currency (e.g., CME Nikkei 225 futures) `[Hull §5.9, p. 116]`. No unit.
- **\\(q\\)** — average annualized dividend yield on the portfolio of stocks underlying the index during the contract's life (with continuous compounding) `[Hull §5.9, pp. 115–116]`. Unit: per annum (decimal or % per year).
- **\\(Q\\)** — (in Business Snapshot 5.3) the US dollar value of 1 Japanese yen `[Hull §5.9, p. 116]`. Unit: USD per JPY.

### 6. Common misconception and correction
- **Misconception:** You can always use the full-year average dividend yield of an index for \\(q\\), and equation (5.8) applies to every stock index futures contract.
- **Correction:** Because dividends cluster seasonally (for instance, in the first week of February, May, August, and November on the NYSE), \\(q\\) should be the average annualized dividend yield *during the contract's life*, including only dividends whose ex-dividend dates fall within that window `[Hull §5.9, p. 116]`. Also, equation (5.8) does not apply to **quanto** index futures like the CME Nikkei 225 contract `[Hull §5.9, pp. 115–116]`.

### 7. Connections
- **Backward:** Applies equation `(5.3)` from **Section 5.6** (`q` = dividend yield) `[Hull §5.6, p. 112; §5.9, p. 115]`, uses the equality of forward and futures prices from **Section 5.8** `[Hull §5.8, p. 114]`, and explains the futures prices (`1,010` vs. `1,000` index) previewed in **Section 3.5** (Table 3.3 and Table 3.4) `[Hull §3.5, pp. 63, 66; §5.9, pp. 115–116]`.
- **Forward:** **Section 17.4** uses the same known-yield assumption (`q`) to value European stock index options and imply forward prices and dividend yields `[Hull §17.4, pp. 374–376]`, **Section 19.12–19.14** uses equation `(5.8)` for index futures deltas and synthetic portfolio insurance `[Hull §19.12–19.14, pp. 421–424]`, and **Section 30.3** derives the quanto adjustment needed for the CME Nikkei 225 futures contract introduced in Business Snapshot 5.3 `[Hull §30.3, pp. 699–700]`.

### 8. Retrieval check
1. **Question:** In Example 5.5, a stock index is at `1,300`, the dividend yield is `1%` per annum, and the risk-free rate is `5%` per annum (continuously compounded). What is the 3-month futures price?
   **Answer:** `1,300 e^{(0.05 − 0.01) × 0.25} = $1,313.07` `[Hull §5.9, p. 116]`.
2. **Question:** Why does equation `(5.8)` not apply to the CME Nikkei 225 futures contract?
   **Answer:** Because it is a **quanto**—the Nikkei 225 is measured in yen, but the contract settles in US dollars (`5S` dollars), and we cannot invest in a portfolio whose value is always `5S` dollars `[Hull §5.9, pp. 115–116]`.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.9, pp. 115–117]`, `[Hull §3.5, pp. 63, 66]`, `[Hull §17.4, pp. 374–376]`, `[Hull §19.12–19.14, pp. 421–424]`, `[Hull §30.3, pp. 699–700]`.
- **Printed numbers copied:**
  - Equation number `(5.8)` `[Hull §5.9, p. 115]`.
  - Table 3.3 comparison: `0.75%`, `May 14, 2013`, `1.5%` `[Hull §5.9, p. 116]`.
  - Example 5.5: `3`-month, `1%`, `1,300`, `5%`, `r = 0.05`, `S_0 = 1,300`, `T = 0.25`, `q = 0.01`, `1,300 e^{(0.05−0.01)×0.25} = $1,313.07` `[Hull §5.9, p. 116]`.
  - Business Snapshot 5.3: `225`, `5S`, `5QS`, `1` yen `[Hull §5.9, pp. 115–116]`.
  - Business Snapshot 5.4: `October 19 and 20 of 1987`, `20%`, `604 million`, `two hours`, `225.06`, `57.88`, `201.50`, `80.75`, `18%` `[Hull §5.9, p. 117]`.

---

## 5.10 Forward and futures contracts on currencies

### 1. Likely beginner question or confusion
How can a foreign currency be priced like an asset that pays a "dividend yield," and why do some currency futures prices go *up* with maturity while others go *down* `[Hull §5.10, pp. 117–120]`?

### 2. Plain-language explanation
Consider forward and futures contracts from the perspective of a US investor, where the underlying asset is **one unit of foreign currency**, \\(S_0\\) is today's spot exchange rate in **US dollars per unit of foreign currency**, and \\(F_0\\) is today's forward or futures exchange rate in **US dollars per unit of foreign currency** `[Hull §5.10, p. 117]`. (Note that in the spot and forward FX markets, major currencies other than the British pound, euro, Australian dollar, and New Zealand dollar are normally quoted the other way around—foreign currency per US dollar—whereas currency futures are quoted in USD per unit of foreign currency `[Hull §5.10, pp. 117, 119]`.)

Why does a foreign currency behave like an investment asset paying a **known yield**? Because if you hold a foreign currency, you can invest it in a foreign-denominated bond and earn the **foreign risk-free interest rate** \\(r_f\\) `[Hull §5.10, pp. 117, 120]`. For example, if British pounds earn `5%` per year, then to a US investor the pound provides an income equal to `5%` of the pound's value per year—exactly like a stock with a known yield `q = r_f` `[Hull §5.10, p. 120]`.

Replacing \\(q\\) with \\(r_f\\) in equation (5.3) gives the famous **interest rate parity** relationship: \\(F_0 = S_0 e^{(r - r_f)T}\\) `[Hull §5.10, pp. 118, 120]`:
- When the US interest rate is higher than the foreign rate (`r > r_f`), the forward/futures price (in USD per foreign currency) **increases** with maturity (e.g., Japanese yen, Swiss franc, and euro in May 2013) `[Hull §5.10, p. 119]`.
- When the foreign interest rate is higher than the US rate (`r_f > r`), the forward/futures price **decreases** with maturity (e.g., Australian dollar, British pound, and Canadian dollar in May 2013) `[Hull §5.10, p. 119]`.

### 3. Concrete intuitive example
Suppose the 2-year interest rate is `3%` in Australia and `1%` in the United States, and the spot exchange rate is `0.9800` USD per Australian dollar (AUD) `[Hull §5.10, p. 118]`.

Because Australia pays `2%` more interest per year than the US, the US dollar forward price of 1 AUD must *fall* at `2%` per year—otherwise everyone would borrow US dollars at `1%`, convert to AUD, earn `3%` in Australia, and lock in a risk-free profit by selling the AUD forward `[Hull §5.10, pp. 118–119]`. Equation (5.9) gives a fair 2-year forward rate of `0.9800 e^{(0.01 − 0.03) × 2} = 0.9416` USD per AUD `[Hull §5.10, p. 118]`. If the forward rate is `0.9300` (too low), borrowing AUD to invest in USD and buying AUD forward yields a risk-free profit of `12.29` USD per `1,000` AUD; if it is `0.9600` (too high), borrowing USD to invest in AUD and selling AUD forward yields `19.97` USD per `1,000` USD `[Hull §5.10, pp. 118–119]`.

### 4. Step-by-step mechanics, formulas and calculations

**Equation (5.9): Interest rate parity (forward/futures exchange rate) `[Hull §5.10, p. 118]`**
```latex
F_0 = S_0 e^{(r - r_f)T}
```
Where:
- \\(F_0\\): forward or futures price today of 1 unit of foreign currency, in domestic currency (USD per unit of foreign currency) `[Hull §5.10, pp. 117–118]`.
- \\(S_0\\): spot price today of 1 unit of foreign currency, in domestic currency (USD per unit of foreign currency) `[Hull §5.10, pp. 117–118]`.
- \\(r\\): domestic (US dollar) continuously compounded risk-free interest rate per annum for maturity \\(T\\) (per annum, in decimal form) `[Hull §5.10, pp. 117–118]`.
- \\(r_f\\): foreign continuously compounded risk-free interest rate per annum for maturity \\(T\\) (per annum, in decimal form) `[Hull §5.10, pp. 117–118]`.
- \\(T\\): time to maturity of the forward or futures contract (years) `[Hull §5.3, p. 106; §5.10, p. 118]`.
- \\(e\\): base of the natural logarithm (dimensionless) `[Hull §5.10, p. 118]`.

*Derivation via Figure 5.1 (converting `1,000` units of foreign currency to USD at time \\(T\\)) `[Hull §5.10, pp. 117–118]`:*
1. **Path 1 (invest abroad, sell forward):** Invest `1,000` foreign units at \\(r_f\\) for \\(T\\) years to get `1,000 e^{r_f T}` foreign units, and sell them forward at \\(F_0\\) to receive `1,000 e^{r_f T} F_0` dollars at time \\(T\\) `[Hull §5.10, p. 118]`.
2. **Path 2 (convert spot, invest at home):** Convert `1,000` foreign units spot to `1,000 S_0` dollars and invest at \\(r\\) for \\(T\\) years to receive `1,000 S_0 e^{rT}` dollars at time \\(T\\) `[Hull §5.10, p. 118]`.
3. **No-arbitrage equality:** `1,000 e^{r_f T} F_0 = 1,000 S_0 e^{rT}`, which simplifies to `F_0 = S_0 e^{(r − r_f)T}` `[Hull §5.10, p. 118]`.

---

**Example 5.6: Interest rate parity arbitrage (USD / AUD) `[Hull §5.10, pp. 118–119]`**

*Inputs:*
- `2`-year Australian interest rate (continuously compounded): `3%` per annum (`r_f = 0.03`) `[Hull §5.10, p. 118]`
- `2`-year US interest rate (continuously compounded): `1%` per annum (`r = 0.01`) `[Hull §5.10, p. 118]`
- Spot exchange rate: `0.9800` USD per AUD (`S_0 = 0.9800`) `[Hull §5.10, p. 118]`
- Time to maturity: `2` years (`T = 2`) `[Hull §5.10, p. 118]`

*Theoretical 2-year forward exchange rate via equation (5.9):*
- `0.9800 e^{(0.01 − 0.03) × 2} = 0.9416` `[Hull §5.10, p. 118]`

*Case 1: Market 2-year forward rate = `0.9300` (< `0.9416`) `[Hull §5.10, pp. 118–119]`:*
1. Borrow `1,000` AUD at `3%` per annum for `2` years, convert to `980` USD, and invest at `1%` `[Hull §5.10, p. 118]`.
2. Enter forward contract to buy `1,061.84` AUD for `1,061.84 × 0.93 = 987.51` USD `[Hull §5.10, p. 118]`.
3. At year `2`: `980` USD grows to `980 e^{0.01 × 2} = 999.80` USD; pay `987.51` USD to buy `1,061.84` AUD and repay loan (`1,000 e^{0.03 × 2} = 1,061.84` AUD) `[Hull §5.10, pp. 118–119]`.
4. Riskless profit: `999.80 − 987.51 = 12.29` USD `[Hull §5.10, p. 119]`.

*Case 2: Market 2-year forward rate = `0.9600` (> `0.9416`) `[Hull §5.10, p. 119]`:*
1. Borrow `1,000` USD at `1%` per annum for `2` years, convert to `1,000 / 0.9800 = 1,020.41` AUD, and invest at `3%` `[Hull §5.10, p. 119]`.
2. Enter forward contract to sell `1,083.51` AUD for `1,083.51 × 0.96 = 1,040.17` USD `[Hull §5.10, p. 119]`.
3. At year `2`: `1,020.41` AUD grows to `1,020.41 e^{0.03 × 2} = 1,083.51` AUD, converted to `1,040.17` USD; repay USD loan (`1,000 e^{0.01 × 2} = 1,020.20` USD) `[Hull §5.10, p. 119]`.
4. Riskless profit: `1,040.17 − 1,020.20 = 19.97` USD `[Hull §5.10, p. 119]`.

---

**Table 5.4: Futures quotes for a selection of CME Group contracts on foreign currencies on May 14, 2013 `[Hull §5.10, p. 119]`**

| Contract & Maturity | Open | High | Low | Prior Settlement | Last Trade | Change | Volume |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Australian Dollar, USD per AUD, 100,000 AUD** | | | | | | | |
| June 2013 | 0.9930 | 0.9980 | 0.9862 | 0.9930 | 0.9870 | −0.0060 | 118,000 |
| Sept. 2013 | 0.9873 | 0.9918 | 0.9801 | 0.9869 | 0.9808 | −0.0061 | 535 |
| **British Pound, USD per GBP, 62,500 GBP** | | | | | | | |
| June 2013 | 1.5300 | 1.5327 | 1.5222 | 1.5287 | 1.5234 | −0.0053 | 112,406 |
| Sept. 2013 | 1.5285 | 1.5318 | 1.5217 | 1.5279 | 1.5224 | −0.0055 | 214 |
| **Canadian Dollar, USD per CAD, 100,000 CAD** | | | | | | | |
| June 2013 | 0.9888 | 0.9903 | 0.9826 | 0.9886 | 0.9839 | −0.0047 | 63,452 |
| Sept. 2013 | 0.9867 | 0.9881 | 0.9805 | 0.9865 | 0.9819 | −0.0046 | 564 |
| Dec. 2013 | 0.9844 | 0.9859 | 0.9785 | 0.9844 | 0.9797 | −0.0047 | 101 |
| **Euro, USD per EUR, 125,000 EUR** | | | | | | | |
| June 2013 | 1.2983 | 1.3032 | 1.2932 | 1.2973 | 1.2943 | −0.0030 | 257,103 |
| Sept. 2013 | 1.2990 | 1.3039 | 1.2941 | 1.2981 | 1.2950 | −0.0031 | 621 |
| Dec. 2013 | 1.3032 | 1.3045 | 1.2953 | 1.2989 | 1.2957 | −0.0032 | 81 |
| **Japanese Yen, USD per 100 yen, 12.5 million yen** | | | | | | | |
| June 2013 | 0.9826 | 0.9877 | 0.9770 | 0.9811 | 0.9771 | −0.0040 | 160,395 |
| Sept. 2013 | 0.9832 | 0.9882 | 0.9777 | 0.9816 | 0.9777 | −0.0039 | 341 |
| **Swiss Franc, USD per CHF, 125,000 CHF** | | | | | | | |
| June 2013 | 1.0449 | 1.0507 | 1.0358 | 1.0437 | 1.0368 | −0.0069 | 41,463 |
| Sept. 2013 | 1.0467 | 1.0512 | 1.0370 | 1.0446 | 1.0376 | −0.0070 | 16 |

---

**Example 5.7: Inferring the interest rate differential from Table 5.4 `[Hull §5.10, p. 119]`**
- In Table 5.4, the September Australian dollar settlement price (`0.9869`) is about `0.6%` lower than the June settlement price (`0.9930`) `[Hull §5.10, p. 119]`.
- Because September is 3 months (`0.25` years) after June, futures prices are decreasing at about `2.4%` per year (`4 × 0.6%`), estimating that short-term Australian interest rates exceeded US rates by about `2.4%` on May 14, 2013 `[Hull §5.10, p. 119]`.

### 5. Terms, acronyms, symbols and units defined
- **Interest rate parity** — the no-arbitrage relationship \\(F_0 = S_0 e^{(r - r_f)T}\\) linking forward/futures exchange rates, spot exchange rates, and the two currencies' risk-free interest rates `[Hull §5.10, p. 118]`. No unit.
- **\\(S_0\\)** — (for currencies) today's spot price in US dollars of one unit of the foreign currency `[Hull §5.10, p. 117]`. Unit: USD per unit of foreign currency.
- **\\(F_0\\)** — (for currencies) today's forward or futures price in US dollars of one unit of the foreign currency `[Hull §5.10, p. 117]`. Unit: USD per unit of foreign currency.
- **\\(r\\)** — domestic (US dollar) continuously compounded risk-free interest rate for maturity \\(T\\) `[Hull §5.10, pp. 117–118]`. Unit: per annum (decimal or % per year).
- **\\(r_f\\)** — foreign continuously compounded risk-free interest rate when money is invested in the foreign currency for time \\(T\\) `[Hull §5.10, pp. 117–118]`. Unit: per annum (decimal or % per year).

### 6. Common misconception and correction
- **Misconception:** You can plug *any* quoted FX rate (such as CAD per USD or JPY per USD) directly into equation `(5.9)` with `r = US rate` and `r_f = foreign rate`.
- **Correction:** Equation `(5.9)` assumes \\(S_0\\) and \\(F_0\\) are quoted as **domestic currency (USD) per unit of foreign currency** `[Hull §5.10, pp. 117–118]`. For currencies normally quoted in the spot/forward market as foreign currency per USD (all major currencies except GBP, EUR, AUD, and NZD), you must invert the quote to USD per foreign unit—or swap \\(r\\) and \\(r_f\\) `[Hull §5.10, p. 117; §2.11, pp. 43–44]`.

### 7. Connections
- **Backward:** Applies equation `(5.3)` from **Section 5.6** with `q = r_f` `[Hull §5.6, p. 112; §5.10, p. 120]`, and resolves the FX quotation differences and May 2013 forward/futures quotes introduced in **Section 1.3** (Table 1.1) and **Section 2.11** `[Hull §1.3, p. 6; §2.11, pp. 43–44; §5.10, p. 117]`.
- **Forward:** **Section 7.10** uses equation `(5.9)` directly to value fixed-for-fixed currency swaps as a portfolio of forward FX contracts `[Hull §7.10, pp. 169–171]`. **Section 17.5** replaces `q` with `r_f` to value European currency options `[Hull §17.5, pp. 376–378]`, **Section 19.12** uses equation `(5.9)` for currency forward and futures deltas `[Hull §19.12, p. 421]`, and **Section 21.2** sets `q = r_f` in binomial trees for currency options `[Hull §21.2, p. 458]`.

### 8. Retrieval check
1. **Question:** Why is a foreign currency analogous to an investment asset providing a known yield, and what equals \\(q\\)?
   **Answer:** Because the holder of the foreign currency can invest it in a foreign-denominated bond to earn the foreign risk-free rate \\(r_f\\), which provides an income proportional to the currency's value—so `q = r_f` `[Hull §5.10, pp. 117, 120]`.
2. **Question:** In Example 5.6, the spot rate is `0.9800` USD per AUD, the 2-year Australian rate is `3%`, and the 2-year US rate is `1%`. What is the no-arbitrage 2-year forward rate?
   **Answer:** `0.9800 e^{(0.01 − 0.03) × 2} = 0.9416` USD per AUD `[Hull §5.10, p. 118]`.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.10, pp. 117–120]`, `[Hull §1.3, p. 6]`, `[Hull §2.11, pp. 43–44]`, `[Hull §7.10, pp. 169–171]`, `[Hull §17.5, pp. 376–378]`, `[Hull §19.12, p. 421]`, `[Hull §21.2, p. 458]`.
- **Printed numbers copied:**
  - Equation number `(5.9)` `[Hull §5.10, p. 118]`.
  - Figure 5.1: `1,000` units of foreign currency `[Hull §5.10, pp. 117–118]`.
  - Example 5.6: `2`-year, `3%`, `1%`, `0.9800`, `0.9416`, `0.9300`, `1,000` AUD, `980` USD, `1,061.84` AUD, `987.51` USD, `999.80` USD, `12.29` USD, `100 million` AUD, `0.9600`, `1,000` USD, `1,020.41` AUD, `1,083.51` AUD, `1,040.17` USD, `1,020.20` USD, `19.97` USD `[Hull §5.10, pp. 118–119]`.
  - Table 5.4: all contract sizes, dates (`May 14, 2013`), and price/volume figures copied verbatim `[Hull §5.10, p. 119]`.
  - Example 5.7: `0.6%`, `2.4%`, `May 14, 2013` `[Hull §5.10, p. 119]`.
  - Known-yield illustration: `5%` per annum (British pounds) `[Hull §5.10, p. 120]`.

## 5.11 Futures on commodities

### 1. Likely beginner question or confusion
Why do commodities have **storage costs** when stocks and currencies do not—and why does the arbitrage math give an exact futures price for **gold** and **silver**, but only an *upper bound* for **crude oil**, **copper**, or **soybeans** `[Hull §5.11, pp. 120–122] [109–118]`?

### 2. Plain-language explanation
Physical commodities—unlike stocks or currencies—cost money to store in vaults, warehouses, or tanks `[Hull §5.11, p. 120]`. On the flip side, some commodities like gold and silver can also earn income when owners (such as central banks) lend them out and charge a **gold lease rate** `[Hull §5.11, p. 120]`. In the pricing formulas, **storage costs act like negative income** `[Hull §5.11, p. 120]`:
- For **investment commodities** (such as gold and silver, which some traders hold purely as investments `[Hull §5.11, p. 120]`): if you buy the commodity today and hold it until maturity \\(T\\), you pay both the interest cost to finance \\(S_0\\) *and* the storage costs (present value \\(U\\), net of any lease income) `[Hull §5.11, p. 120]`. So the futures price must be \\(F_0 = (S_0 + U)e^{rT}\\) `[Hull §5.11, p. 120]`.
- For **consumption commodities** (such as crude oil, copper, or soybeans `[Hull §5.1, p. 104; §5.11, pp. 121–122] [68, 116–118]`): if the futures price ever rises *above* \\((S_0 + U)e^{rT}\\), any arbitrageur can borrow \\(S_0 + U\\), buy the physical commodity, pay storage, and short the futures contract for a guaranteed profit `[Hull §5.11, p. 121]`. That forces \\(F_0 \le (S_0 + U)e^{rT}\\) `[Hull §5.11, p. 122]`. **However**, if the futures price drops *below* \\((S_0 + U)e^{rT}\\), the reverse trade breaks down: companies holding crude oil or copper need the physical commodity to keep their refineries or factories running and cannot feed a futures contract into their machines `[Hull §5.11, pp. 121–122]`.

Because physical inventory gives commercial users practical benefits (like keeping production running or profiting from temporary local shortages) that a futures contract cannot provide, the futures price can sit *below* the upper bound `[Hull §5.11, p. 122]`. That gap is measured by the **convenience yield** \\(y\\): high inventories mean low shortage risk and a low convenience yield, whereas low inventories mean higher shortage risk and a higher convenience yield `[Hull §5.11, pp. 122–123] [117–119]`.

### 3. Concrete intuitive example
Suppose a 1-year futures contract is written on an investment commodity (providing no income) whose spot price today is `\$450` per unit, when the risk-free interest rate is `7%` per annum for all maturities and it costs `\$2` per unit to store the commodity, payable at the end of the year `[Hull §5.11, p. 120]`.

First, discount the `\$2` year-end storage cost back to today: \\(U = 2e^{-0.07 \times 1} = 1.865\\) `[Hull §5.11, pp. 120–121]`. Adding that `\$1.865` to the `\$450` spot price gives `\$451.865`, and growing it for 1 year at `7%` gives a theoretical futures price of **\$484.63** `[Hull §5.11, p. 121]`. If the market futures price is above `\$484.63`, an arbitrageur buys the asset and shorts 1-year futures; if it is below `\$484.63`, an existing investor sells the asset (saving storage) and buys futures `[Hull §5.11, p. 121]`.

By contrast, an oil refiner holding physical crude oil will *not* sell its inventory just because futures trade below the storage-adjusted cost—because crude oil in a tank can run the refinery, while a futures contract cannot `[Hull §5.11, p. 122]`.

### 4. Step-by-step mechanics, formulas and calculations

**Equation (5.10): Forward/futures price of an investment commodity with no storage costs or income `[Hull §5.11, p. 120] [110–111]`**
```latex
F_0 = S_0 e^{rT}
```
Where:
- \\(F_0\\): forward or futures price today (currency per unit of commodity, e.g., dollars) `[Hull §5.3, p. 106; §5.11, p. 120]`.
- \\(S_0\\): spot price of the commodity today (currency per unit of commodity, e.g., dollars) `[Hull §5.3, p. 106; §5.11, p. 120]`.
- \\(r\\): continuously compounded zero-coupon risk-free interest rate per annum for maturity \\(T\\) (per annum, in decimal form) `[Hull §5.3, p. 106; §5.11, p. 120]`.
- \\(T\\): time to maturity of the forward or futures contract (years) `[Hull §5.3, p. 106; §5.11, p. 120]`.
- \\(e\\): base of the natural logarithm (dimensionless) `[Hull §5.11, p. 120]`.

**Equation (5.11): Investment commodity with storage costs (present value \\(U\\), net of income) `[Hull §5.11, p. 120]`**
```latex
F_0 = (S_0 + U)e^{rT}
```
Where:
- \\(U\\): present value of all storage costs, net of any income, during the life of the forward/futures contract (currency per unit of commodity, e.g., dollars) `[Hull §5.11, p. 120]`.
- \\(F_0, S_0, r, T, e\\): as defined in equation (5.10) `[Hull §5.11, p. 120]`.

**Equation (5.12): Investment commodity with proportional storage costs \\(u\\) (net of any yield) `[Hull §5.11, p. 121] [112–113]`**
```latex
F_0 = S_0 e^{(r + u)T}
```
Where:
- \\(u\\): storage costs per annum as a proportion of the spot price, net of any yield earned on the asset, expressed with continuous compounding (per annum, in decimal form) `[Hull §5.11, p. 121]`.
- \\(F_0, S_0, r, T, e\\): as defined in equation (5.10) `[Hull §5.11, p. 121]`.

**Equations (5.13)–(5.16): Arbitrage inequalities and upper bounds for consumption commodities `[Hull §5.11, pp. 121–122] [114–117]`**
```latex
F_0 > (S_0 + U)e^{rT} \quad (5.13)
```
```latex
F_0 < (S_0 + U)e^{rT} \quad (5.14)
```
```latex
F_0 \le (S_0 + U)e^{rT} \quad (5.15)
```
```latex
F_0 \le S_0 e^{(r + u)T} \quad (5.16)
```
Where:
- \\(F_0, S_0, U, u, r, T, e\\): as defined above `[Hull §5.11, pp. 120–122] [111–117]`.
- Condition `(5.13)` creates a riskless arbitrage profit of \\(F_0 - (S_0 + U)e^{rT}\\) for *any* commodity (borrow \\(S_0 + U\\), buy 1 unit + pay storage, short futures) `[Hull §5.11, p. 121]`.
- Condition `(5.14)` creates a profit of \\((S_0 + U)e^{rT} - F_0\\) relative to holding *only* for investment assets (sell commodity, save storage, invest at \\(r\\), go long futures), and does not prevent `(5.14)` from holding for consumption assets `[Hull §5.11, pp. 121–122] [115–116]`.
- Thus `(5.15)` and `(5.16)` give upper bounds for consumption commodities `[Hull §5.11, p. 122]`.

**Convenience yield definitions and Equation (5.17) `[Hull §5.11, p. 122] [117–118]`:**
```latex
F_0 e^{yT} = (S_0 + U)e^{rT}
```
```latex
F_0 e^{yT} = S_0 e^{(r + u)T}
```
```latex
F_0 = S_0 e^{(r + u - y)T} \quad (5.17)
```
Where:
- \\(y\\): **convenience yield** per annum provided by holding the physical commodity (per annum, in decimal form; \\(y = 0\\) for investment assets) `[Hull §5.11, p. 122] [117–118]`.
- \\(F_0, S_0, U, u, r, T, e\\): as defined above `[Hull §5.11, pp. 120–122] [111–118]`.

---

**Example 5.8: 1-year futures contract on an investment asset with storage costs `[Hull §5.11, pp. 120–121] [111–112]`**

*Inputs:*
- Time to maturity: `1` year (`T = 1`) `[Hull §5.11, p. 120]`
- Income: none `[Hull §5.11, p. 120]`
- Storage cost: `$2` per unit, payable at the end of the year `[Hull §5.11, p. 120]`
- Spot price: `$450` per unit (`S_0 = 450`) `[Hull §5.11, p. 120]`
- Risk-free interest rate: `7%` per annum for all maturities (`r = 0.07`) `[Hull §5.11, p. 120]`

*Step-by-step calculation:*
1. Present value of storage costs:
   - `U = 2 e^{−0.07 × 1} = 1.865` `[Hull §5.11, pp. 120–121] [111–112]`
2. Theoretical futures price via equation `(5.11)`:
   - `F_0 = (450 + 1.865) e^{0.07 × 1} = $484.63` `[Hull §5.11, p. 121]`
3. Arbitrage response if market price differs from `484.63`:
   - If actual futures price `> 484.63`: buy the asset and short 1-year futures contracts `[Hull §5.11, p. 121]`.
   - If actual futures price `< 484.63`: an investor who already owns the asset sells the asset and buys futures contracts `[Hull §5.11, p. 121]`.

*(Table 2.2 observation: On May 14, 2013, soybean futures prices decreased as maturity increased from July 2013 to November 2013, indicating `y > r + u` during that period `[Hull §5.11, p. 122]`.)*

### 5. Terms, acronyms, symbols and units defined
- **Gold lease rate** — the interest rate charged by gold owners (such as central banks) when they lend gold to investment banks `[Hull §5.11, p. 120]`. Unit: % per annum.
- **\\(U\\)** — present value of all storage costs, net of income, incurred during the life of a forward/futures contract `[Hull §5.11, p. 120]`. Unit: currency per unit of commodity (e.g., dollars).
- **\\(u\\)** — storage costs per annum as a proportion of the spot price, net of any yield earned on the asset `[Hull §5.11, p. 121]`. Unit: per annum (decimal or % per year).
- **Convenience yield (\\(y\\))** — a measure of the benefits from holding the physical commodity (such as keeping a production process running or profiting from temporary local shortages) that are not obtained by holders of futures contracts `[Hull §5.11, p. 122] [117–118]`. Unit: per annum (decimal or % per year).

### 6. Common misconception and correction
- **Misconception:** You can calculate the exact futures price of a consumption commodity like crude oil or copper from its spot price, interest rate, and storage costs using `F_0 = (S_0 + U)e^{rT}`.
- **Correction:** Arbitrage only enforces an **upper bound**, `F_0 \le (S_0 + U)e^{rT}` (or `F_0 \le S_0 e^{(r+u)T}`), for consumption commodities `[Hull §5.11, p. 122]`. Commercial users are unwilling to sell physical inventory to exploit `F_0 < (S_0 + U)e^{rT}`, and the actual futures price depends on the commodity's **convenience yield** \\(y\\) `[Hull §5.11, pp. 121–122] [116–118]`.

### 7. Connections
- **Backward:** Builds on **Section 5.1** (investment vs. consumption assets) `[Hull §5.1, p. 104; §5.11, p. 120]`, generalizes equations `(5.1)`–`(5.3)` from **Sections 5.4–5.6** by treating storage costs as negative income/yield `[Hull §5.4–5.6, pp. 107–112; §5.11, pp. 120–121] [74, 83, 88, 111–113]`, and explains the **gold lease rate** from **Business Snapshot 3.1** and the inverted **soybean** futures curve in **Table 2.2** `[Hull §2.6, p. 36; §3.3, p. 54; §5.11, pp. 120, 122]`.
- **Forward:** **Section 5.12** unifies storage costs, financing, and income into the **cost of carry** `c` `[Hull §5.12, p. 123]`, and **Section 5.13** uses `c` vs. `y` to analyze futures delivery options `[Hull §5.13, p. 124]`. **Chapter 34** revisits investment vs. consumption metals and models oil spot prices with convenience yield `y` (`dS/S = (r - y)dt + \sigma_1 dz_1`) `[Hull §34.2, §34.4, pp. 776, 784]`, and **Chapter 35** (Practice Question 35.3) connects `r - y + u` to real-options commodity growth rates `[Hull §35, p. 813]`.

### 8. Retrieval check
1. **Question:** In Example 5.8, an investment asset with a spot price of `\$450` has a `\$2` storage cost payable at the end of 1 year and a `7%` risk-free rate. What are `U` and `F_0`?
   **Answer:** `U = 2 e^{−0.07 × 1} = 1.865` and `F_0 = (450 + 1.865) e^{0.07 × 1} = $484.63` `[Hull §5.11, pp. 120–121] [111–112]`.
2. **Question:** Why must the convenience yield `y` be zero for an investment asset, whereas it can be positive for a consumption asset?
   **Answer:** For an investment asset, if `y > 0` (`F_0 < (S_0 + U)e^{rT}`), investors who hold the asset purely for investment would sell it, save storage costs, invest the proceeds at `r`, and go long futures for a riskless profit—eliminating the gap `[Hull §5.11, pp. 121–122]`. For a consumption asset, users need the physical commodity for production or shortages and will not sell it `[Hull §5.11, pp. 121–122] [116–117]`.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.11, pp. 120–123] [109–119]`.
- **Printed numbers copied:**
  - Equation numbers `(5.10)`, `(5.11)`, `(5.12)`, `(5.13)`, `(5.14)`, `(5.15)`, `(5.16)`, `(5.17)` `[Hull §5.11, pp. 120–122] [111–118]`.
  - Example 5.8: `1`-year, `$2`, `$450`, `7%`, `r = 0.07`, `S_0 = 450`, `T = 1`, `U = 2e^{−0.07×1} = 1.865`, `F_0 = (450 + 1.865)e^{0.07×1} = $484.63`, `484.63` `[Hull §5.11, pp. 120–121] [111–112]`.
  - Table 2.2 reference: `May 14, 2013`, `July 2013` to `November 2013` `[Hull §5.11, p. 122]`.

---

## 5.12 The cost of carry

### 1. Likely beginner question or confusion
We now have separate forward/futures formulas for stocks, stock indices, currencies, and commodities—is there a single unifying formula that ties all of them together `[Hull §5.12, p. 123] [119–120]`?

### 2. Plain-language explanation
Yes—all the spot-to-futures relationships in Chapter 5 can be summarized using one concept called the **cost of carry**, denoted \\(c\\) `[Hull §5.12, p. 123] [119–120]`.

The **cost of carry** simply measures the net annual cost of holding ("carrying") the underlying asset until delivery:
\\[\text{Cost of carry} = \text{Storage cost} + \text{Interest paid to finance the asset} - \text{Income earned on the asset}\\]
`[Hull §5.12, p. 123]`.

Once you compute \\(c\\) for any asset, you only need two equations `[Hull §5.12, p. 123]`:
- For any **investment asset**: \\(F_0 = S_0 e^{cT}\\) `[Hull §5.12, p. 123]`.
- For any **consumption asset**: \\(F_0 = S_0 e^{(c - y)T}\\), where \\(y\\) is the **convenience yield** `[Hull §5.12, p. 123]`.

### 3. Concrete intuitive example
`HYPOTHETICAL` (using the book's exact asset-by-asset rules `[Hull §5.12, p. 123]`): Imagine comparing four assets side by side. A non-dividend-paying stock has no storage costs and pays no income, so its cost of carry is just the financing rate `r` `[Hull §5.12, p. 123]`. A stock index earns a dividend yield `q`, which offsets part of the financing cost, leaving `c = r − q` `[Hull §5.12, p. 123]`. A foreign currency earns the foreign risk-free rate `r_f`, leaving `c = r − r_f` `[Hull §5.12, p. 123]`. And a commodity that earns yield `q` while costing `u` per year to store has `c = r − q + u` `[Hull §5.12, p. 123]`. Every single formula in Sections 5.4, 5.6, 5.9, 5.10, and 5.11 is just a special case of `c` `[Hull §5.12, p. 123] [119–120]`.

### 4. Step-by-step mechanics, formulas and calculations

**Cost of carry \\(c\\) by asset type `[Hull §5.12, p. 123]`:**
- Non-dividend-paying stock: \\(c = r\\) (no storage costs, no income) `[Hull §5.12, p. 123]`.
- Stock index: \\(c = r - q\\) (income earned at rate \\(q\\)) `[Hull §5.12, p. 123]`.
- Currency: \\(c = r - r_f\\) `[Hull §5.12, p. 123]`.
- Commodity with income at rate \\(q\\) and storage costs at rate \\(u\\): \\(c = r - q + u\\) `[Hull §5.12, p. 123]`.

**Equation (5.18): Futures price for an investment asset in terms of cost of carry `[Hull §5.12, p. 123]`**
```latex
F_0 = S_0 e^{cT}
```
Where:
- \\(F_0\\): futures (or forward) price today (currency per unit of asset) `[Hull §5.3, p. 106; §5.12, p. 123]`.
- \\(S_0\\): spot price of the asset today (currency per unit of asset) `[Hull §5.3, p. 106; §5.12, p. 123]`.
- \\(c\\): cost of carry per annum (storage cost plus financing interest minus income earned, continuously compounded) (per annum, in decimal form) `[Hull §5.12, p. 123] [119–120]`.
- \\(T\\): time to maturity of the contract (years) `[Hull §5.3, p. 106; §5.12, p. 123]`.
- \\(e\\): base of the natural logarithm (dimensionless) `[Hull §5.12, p. 123]`.

**Equation (5.19): Futures price for a consumption asset in terms of cost of carry and convenience yield `[Hull §5.12, p. 123]`**
```latex
F_0 = S_0 e^{(c - y)T}
```
Where:
- \\(y\\): convenience yield per annum (per annum, in decimal form) `[Hull §5.11, p. 122; §5.12, p. 123]`.
- \\(F_0, S_0, c, T, e\\): as defined in equation (5.18) `[Hull §5.12, p. 123]`.

*(No numerical worked examples appear in Section 5.12 `[Hull §5.12, p. 123] [119–120]`.)*

### 5. Terms, acronyms, symbols and units defined
- **Cost of carry (\\(c\\))** — the storage cost of an asset plus the interest paid to finance the asset minus the income earned on the asset `[Hull §5.12, p. 123] [119–120]`. Unit: per annum (decimal or % per year).
- **\\(y\\)** — convenience yield `[Hull §5.12, p. 123]`. Unit: per annum (decimal or % per year).

### 6. Common misconception and correction
- **Misconception:** The cost of carry \\(c\\) includes the convenience yield \\(y\\), so `F_0 = S_0 e^{cT}` applies to consumption assets too.
- **Correction:** The cost of carry \\(c\\) includes only storage cost, financing interest, and income earned `[Hull §5.12, p. 123]`. Convenience yield \\(y\\) is separate and is subtracted only for consumption assets in equation `(5.19)`: \\(F_0 = S_0 e^{(c - y)T}\\) `[Hull §5.12, p. 123]`.

### 7. Connections
- **Backward:** Unifies the results of **Sections 5.4, 5.6, 5.9, 5.10, and 5.11** (equations `(5.1)`, `(5.3)`, `(5.8)`, `(5.9)`, `(5.12)`, and `(5.17)`) into equations `(5.18)` and `(5.19)` `[Hull §5.12, p. 123] [119–120]`.
- **Forward:** **Section 5.13** immediately uses equation `(5.19)` (`c > y` vs. `c < y`) to determine whether a short trader with delivery-timing options should deliver at the beginning or end of the delivery period `[Hull §5.13, p. 124]`. **Section 18.7** notes that when the cost of carry and convenience yield are functions only of time, futures price volatility equals the underlying asset's volatility `[Hull §18.7, pp. 394–395] [192–193]`.

### 8. Retrieval check
1. **Question:** How is the cost of carry defined in words, and what is `c` for (a) a stock index with dividend yield `q` and (b) a currency with foreign risk-free rate `r_f`?
   **Answer:** Cost of carry is storage cost plus financing interest minus income earned; `c = r − q` for a stock index and `c = r − r_f` for a currency `[Hull §5.12, p. 123]`.
2. **Question:** How does the cost-of-carry futures pricing formula differ between an investment asset and a consumption asset?
   **Answer:** For an investment asset, `F_0 = S_0 e^{cT}` (equation `5.18`); for a consumption asset, the convenience yield `y` is subtracted: `F_0 = S_0 e^{(c − y)T}` (equation `5.19`) `[Hull §5.12, p. 123]`.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.12, p. 123] [119–120]`.
- **Printed numbers copied:** Equation numbers `(5.18)` and `(5.19)` `[Hull §5.12, p. 123]`. No numerical worked examples appear in Section 5.12.

## 5.13 Delivery options

### 1. Likely beginner question or confusion
If most futures contracts are closed out before delivery anyway, why does it matter *when* during a delivery month the seller chooses to deliver—and how do you decide whether to price the contract assuming delivery at the **beginning** or the **end** of the delivery period `[Hull §5.13, p. 124]` ``?

### 2. Plain-language explanation
A forward contract normally specifies that delivery will take place on a single, exact day `[Hull §5.13, p. 124]` ``. By contrast, a futures contract often lets the party with the **short position** choose to deliver at any time during a specified delivery period, typically after giving a few days' notice of intention to deliver `[Hull §5.13, p. 124]` ``. Even though most futures contracts are closed out early, knowing when delivery *would* have taken place is necessary to calculate the theoretical futures price `[Hull §5.13, p. 124]` ``.

To decide whether the short trader would deliver early or late, compare the **cost of carry** (\\(c\\)) with the **convenience yield** (\\(y\\)) using equation (5.19), \\(F_0 = S_0 e^{(c - y)T}\\) `[Hull §5.12–5.13, pp. 123–124]` ``:
- **When futures prices increase with time to maturity (\\(c > y\\)):** The benefits from holding the physical asset (including convenience yield and net of storage costs) are less than the risk-free interest rate `[Hull §5.13, p. 124]` ``. It is usually optimal for the short party to deliver **as early as possible**, because earning interest on the cash received outweighs the benefits of holding the asset `[Hull §5.13, p. 124]` ``. Futures prices should therefore be calculated assuming delivery at the **beginning** of the delivery period `[Hull §5.13, p. 124]` ``.
- **When futures prices decrease with time to maturity (\\(c < y\\)):** The reverse is true—holding the asset is worth more than the risk-free interest on the cash `[Hull §5.13, p. 124]` ``. It is usually optimal for the short party to deliver **as late as possible**, so futures prices should be calculated assuming delivery at the **end** of the delivery period `[Hull §5.13, p. 124]` ``.

### 3. Concrete intuitive example
`HYPOTHETICAL` (illustrating the book's exact delivery-timing rule `[Hull §5.13, p. 124]` ``): Suppose a commodity futures contract allows the short trader to deliver on any business day in December.
- If the futures curve is upward-sloping (`c > y`), holding the commodity earns less than the risk-free interest rate, so the short trader delivers at the **beginning** of December to collect the cash immediately and earn interest `[Hull §5.13, p. 124]` ``.
- If the futures curve is downward-sloping (`c < y`), the convenience yield of holding the physical commodity outweighs the risk-free rate, so the short trader holds onto the commodity as long as possible and delivers at the **end** of December `[Hull §5.13, p. 124]` ``.

### 4. Step-by-step mechanics, formulas and calculations
No new numbered equations or numerical worked examples appear in Section 5.13; the delivery-timing rule applies equation (5.19) from Section 5.12 `[Hull §5.12–5.13, pp. 123–124]` ``:

**Equation (5.19): Cost-of-carry futures price for a consumption asset `[Hull §5.12–5.13, pp. 123–124]` ``**
```latex
F_0 = S_0 e^{(c - y)T}
```
Where:
- \\(F_0\\): futures price today (currency per unit of asset) `[Hull §5.3, p. 106; §5.12, p. 123]` ``.
- \\(S_0\\): spot price of the asset today (currency per unit of asset) `[Hull §5.3, p. 106; §5.12, p. 123]` ``.
- \\(c\\): cost of carry per annum (storage cost plus financing interest minus income earned) (per annum, in decimal form) `[Hull §5.12–5.13, pp. 123–124]` ``.
- \\(y\\): convenience yield per annum (per annum, in decimal form) `[Hull §5.11–5.13, pp. 122–124]` ``.
- \\(T\\): time to delivery (years) `[Hull §5.3, p. 106; §5.13, p. 124]` ``.
- \\(e\\): base of the natural logarithm (dimensionless) `[Hull §5.12, p. 123]` ``.

**Decision steps for choosing \\(T\\) `[Hull §5.13, p. 124]` ``:**
1. Observe whether the futures price increases or decreases with time to maturity `[Hull §5.13, p. 124]` ``.
2. If increasing (\\(c > y\\)): set \\(T\\) to the **beginning** of the delivery period `[Hull §5.13, p. 124]` ``.
3. If decreasing (\\(c < y\\)): set \\(T\\) to the **end** of the delivery period `[Hull §5.13, p. 124]` ``.

### 5. Terms, acronyms, symbols and units defined
- **Delivery option (timing of delivery)** — the right of the party with the short position in a futures contract to choose to deliver at any time during a specified delivery period (typically after giving a few days' notice of intention to deliver) `[Hull §5.13, p. 124]` ``. No unit.
- **\\(c\\)** — cost of carry per annum `[Hull §5.12–5.13, pp. 123–124]` ``. Unit: per annum (decimal or % per year).
- **\\(y\\)** — convenience yield per annum `[Hull §5.11–5.13, pp. 122–124]` ``. Unit: per annum (decimal or % per year).

### 6. Common misconception and correction
- **Misconception:** Since most futures contracts are closed out before maturity, you can always assume delivery occurs at the midpoint of the delivery period when computing the theoretical futures price.
- **Correction:** Even though most contracts are closed out early, knowing when delivery would take place is essential to compute the theoretical futures price `[Hull §5.13, p. 124]` ``. Because the short party chooses the timing, you assume delivery at the **beginning** of the delivery period when `c > y` and at the **end** when `c < y` `[Hull §5.13, p. 124]` ``.

### 7. Connections
- **Backward:** Builds on **Section 2.2** and **Section 2.7** (the short party's right to choose delivery timing and file a notice of intention to deliver) `[Hull §2.2, §2.7, pp. 25–27, 37]` ``, and **Section 5.12** (equation `(5.19)` relating `c` and `y`) `[Hull §5.12, p. 123]` ``.
- **Forward:** **Section 6.2** expands on delivery options in Treasury bond futures—where the short party chooses not only *when* to deliver, but also *which bond* to deliver (**cheapest-to-deliver bond**) and the **wild card play** (all of which tend to reduce the futures price) `[Hull §6.2, pp. 137–139, 149]` ``.

### 8. Retrieval check
1. **Question:** When futures prices are an increasing function of time to maturity (`c > y`), should you calculate the theoretical futures price assuming delivery at the beginning or the end of the delivery period, and why?
   **Answer:** At the **beginning** of the delivery period, because the benefits of holding the asset are less than the risk-free rate, so it is usually optimal for the short position to deliver as early as possible and earn interest on the cash received `[Hull §5.13, p. 124]` ``.
2. **Question:** When `c < y` (futures prices decrease with maturity), when is it usually optimal for the short position to deliver?
   **Answer:** As **late** as possible (at the end of the delivery period), because the benefits of holding the asset outweigh the risk-free interest earned on the cash `[Hull §5.13, p. 124]` ``.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.13, p. 124]`, `[Hull §5.12, p. 123]`, `[Hull §6.2, pp. 137–139, 149]`.
- **Printed numbers copied:** Equation `(5.19)` `[Hull §5.12–5.13, pp. 123–124]` ``. No new numbered equations or numerical worked examples appear in Section 5.13.

---

## 5.14 Futures prices and expected future spot prices

### 1. Likely beginner question or confusion
If today's September corn futures price is 350 cents, does that mean the market expects corn to cost 350 cents in September—and what do **normal backwardation** and **contango** actually mean `[Hull §5.14, pp. 124–126]` ``?

### 2. Plain-language explanation
We call the market's average opinion about what an asset's spot price will be at a future date the **expected spot price**, \\(E(S_T)\\) `[Hull §5.14, pp. 124–125]` ``. Because a futures price converges to the spot price at maturity, if \\(F_0 < E(S_T)\\) the market expects the futures price to rise (longs gain, shorts lose on average); if \\(F_0 > E(S_T)\\) the market expects it to fall (shorts gain, longs lose on average) `[Hull §5.14, p. 124]` ``.

Why would \\(F_0\\) differ from \\(E(S_T)\\)? Hull presents two explanations `[Hull §5.14, pp. 124–125]` ``:
1. **Keynes and Hicks (1930, 1939):** If hedgers tend to hold **short** positions and speculators hold **long** positions, \\(F_0\\) will be *below* \\(E(S_T)\\) because speculators demand positive expected profits for bearing risk while hedgers accept an expected loss in exchange for reducing risk `[Hull §5.14, p. 124]` ``. If hedgers are **long** and speculators are **short**, \\(F_0\\) will be *above* \\(E(S_T)\\) `[Hull §5.14, p. 124]` ``.
2. **Modern Risk-and-Return (CAPM) approach:** Using the **Capital Asset Pricing Model (CAPM)**, **nonsystematic risk** can be diversified away so investors require no extra return for it, whereas **systematic risk** (correlation with the stock market) cannot be diversified away `[Hull §5.14, p. 124]` ``. Investors require a return \\(k > r\\) for positive systematic risk, \\(k = r\\) for zero systematic risk, and \\(k < r\\) for negative systematic risk `[Hull §5.14, pp. 124–125]` ``.

Pricing a long futures contract paired with a risk-free bond of \\(F_0 e^{-rT}\\) at zero net present value gives \\(F_0 = E(S_T)e^{(r - k)T}\\) `[Hull §5.14, p. 125]` ``:
- **Zero systematic risk (\\(k = r\\)):** \\(F_0 = E(S_T)\\) (unbiased estimate) `[Hull §5.14, p. 125]` ``.
- **Positive systematic risk (\\(k > r\\)):** \\(F_0 < E(S_T)\\) (**normal backwardation**) `[Hull §5.14, pp. 125–126]` ``.
- **Negative systematic risk (\\(k < r\\)):** \\(F_0 > E(S_T)\\) (**contango**) `[Hull §5.14, p. 126]` ``.

Note that while **normal backwardation** and **contango** strictly compare \\(F_0\\) to \\(E(S_T)\\), people sometimes use them to refer to whether \\(F_0\\) is below or above the *current* spot price \\(S_0\\) `[Hull §5.14, p. 126]` ``.

### 3. Concrete intuitive example
Suppose it is June and the September futures price of corn is `350` cents `[Hull §5.14, p. 124]` ``. If the expected September spot price is less than `350` cents, the market expects the September futures price to decline (shorts gain, longs lose); if it is greater than `350` cents, the market expects it to rise (longs gain, shorts lose) `[Hull §5.14, p. 124]` ``.

For a concrete CAPM example from the text, consider a **stock index** `[Hull §5.14, p. 125]` ``. Because a stock index has positive systematic risk, investors' expected total return is greater than `r` `[Hull §5.14, p. 125]` ``. Since dividends provide a yield `q`, the expected percentage increase in the index itself must exceed `r - q` `[Hull §5.14, p. 125]` ``. Meanwhile, equation (5.8) gives `F_0 = S_0 e^{(r - q)T}`, confirming that the futures price understates the expected future index level `[Hull §5.14, p. 125]` ``.

### 4. Step-by-step mechanics, formulas and calculations

**Speculator cash flows and NPV derivation `[Hull §5.14, p. 125]` ``:**
1. Invest `F_0 e^{-rT}` in a risk-free asset and take a long futures position:
   - Today's cash flow: `-F_0 e^{-rT}` `[Hull §5.14, p. 125]` ``
   - Cash flow at maturity `T`: `+S_T` (risk-free investment pays `F_0`, used to buy the asset and immediately sell it for `S_T`) `[Hull §5.14, p. 125]` ``
2. Discount expected payoff `E(S_T)` at the investor's required return `k` and set NPV to zero:
   - `-F_0 e^{-rT} + E(S_T)e^{-kT} = 0` `[Hull §5.14, p. 125]` ``

**Equation (5.20): Relationship between futures price and expected future spot price `[Hull §5.14, p. 125]` ``**
```latex
F_0 = E(S_T)e^{(r - k)T}
```
Where:
- \\(F_0\\): futures price today (currency per unit of asset) `[Hull §5.14, p. 125]` ``.
- \\(E(S_T)\\): expected spot price of the asset at time \\(T\\) (currency per unit of asset) `[Hull §5.14, p. 125]` ``.
- \\(S_T\\): spot price of the asset at time \\(T\\) at the end of the futures contract (currency per unit of asset) `[Hull §5.14, p. 125]` ``.
- \\(r\\): continuously compounded risk-free return on funds invested for time \\(T\\) (per annum, in decimal form) `[Hull §5.3, p. 106; §5.14, p. 125]` ``.
- \\(k\\): investor's required return for this investment, depending on its systematic risk (per annum, in decimal form) `[Hull §5.14, p. 125]` ``.
- \\(T\\): time to maturity of the futures contract (years) `[Hull §5.3, p. 106; §5.14, p. 125]` ``.
- \\(e\\): base of the natural logarithm (dimensionless) `[Hull §5.14, p. 125]` ``.

**Table 5.5 Relationship between futures price and expected future spot price `[Hull §5.14, p. 125]` ``:**

| Underlying asset | Relationship of expected return \\(k\\) from asset to risk-free rate \\(r\\) | Relationship of futures price \\(F\\) to expected future spot price \\(E(S_T)\\) |
| :--- | :--- | :--- |
| No systematic risk | \\(k = r\\) | \\(F_0 = E(S_T)\\) |
| Positive systematic risk | \\(k > r\\) | \\(F_0 < E(S_T)\\) |
| Negative systematic risk | \\(k < r\\) | \\(F_0 > E(S_T)\\) |

### 5. Terms, acronyms, symbols and units defined
- **Expected spot price (\\(E(S_T)\\))** — the market's average opinion about what the spot price of an asset will be at a certain future time \\(T\\) `[Hull §5.14, pp. 124–125]` ``. Unit: currency per unit of asset.
- **Systematic risk** — risk that cannot be diversified away, arising from a correlation between returns from the investment and returns from the whole stock market `[Hull §5.14, p. 124]` ``. No unit.
- **Nonsystematic risk** — risk that is unique to an asset and can be almost completely eliminated by holding a well-diversified portfolio `[Hull §5.14, p. 124]` ``. No unit.
- **CAPM** — Capital Asset Pricing Model (explained in the Appendix to Chapter 3) `[Hull §5.14, p. 124]` ``. No unit.
- **\\(k\\)** — an investor's required return for an investment `[Hull §5.14, p. 125]` ``. Unit: per annum (decimal or % per year).
- **Normal backwardation** — the situation where the futures price is below the expected future spot price (sometimes also used to refer to whether the futures price is below the current spot price) `[Hull §5.14, p. 126]` ``. No unit.
- **Contango** — the situation where the futures price is above the expected future spot price (sometimes also used to refer to whether the futures price is above the current spot price) `[Hull §5.14, p. 126]` ``. No unit.

### 6. Common misconception and correction
- **Misconception:** The futures price \\(F_0\\) is always the market's unbiased forecast of the expected future spot price \\(E(S_T)\\), and "contango" / "normal backwardation" always compare \\(F_0\\) to today's spot price \\(S_0\\).
- **Correction:** Under CAPM, \\(F_0 = E(S_T)\\) *only* when the underlying asset has zero systematic risk (`k = r`) `[Hull §5.14, p. 125]` ``. Assets with positive systematic risk (like a stock index) have `F_0 < E(S_T)` (**normal backwardation**), while assets with negative systematic risk have `F_0 > E(S_T)` (**contango**) `[Hull §5.14, pp. 125–126]` ``. Strictly speaking, both terms compare \\(F_0\\) to \\(E(S_T)\\), even though they are sometimes used to compare \\(F_0\\) to \\(S_0\\) `[Hull §5.14, p. 126]` ``.

### 7. Connections
- **Backward:** Builds on **Section 2.3** (Figure 2.1, convergence of futures price to spot price at maturity) `[Hull §2.3, pp. 28–29; §5.14, p. 124]` ``, **Section 2.6** (Footnote 7 on contango and backwardation) `[Hull §2.6, p. 37]` ``, **Chapter 3 Appendix** (CAPM, systematic vs. nonsystematic risk) `[Hull App. Ch. 3, pp. 75–76; §5.14, p. 124]` ``, and **Section 5.9** (equation `(5.8)` for stock index futures) `[Hull §5.9, p. 115; §5.14, p. 125]` ``.
- **Forward:** **Section 18.7** and **Section 28.4** contrast the real-world \\(E(S_T)\\) with the **traditional risk-neutral world** (where all market prices of risk are zero, so `k = r` and `F_0 = \hat{E}(S_T)`) `[Hull §18.7, pp. 392–393; §28.4, p. 665]` ``. **Section 34.5** applies the zero-systematic-risk result (`F_0 = E(S_T)`) to value weather and insurance derivatives (such as CAT bonds) from historical data `[Hull §34.5, pp. 787–789]` ``.

### 8. Retrieval check
1. **Question:** According to equation `(5.20)` and Table 5.5, when does the futures price equal, understate, or overstate the expected future spot price \\(E(S_T)\\)?
   **Answer:** It equals \\(E(S_T)\\) when the underlying asset has no systematic risk (`k = r`), understates \\(E(S_T)\\) when it has positive systematic risk (`k > r`), and overstates \\(E(S_T)\\) when it has negative systematic risk (`k < r`) `[Hull §5.14, pp. 125–126]` ``.
2. **Question:** Why does a stock index futures price \\(F_0\\) understate the expected future value of the index \\(E(S_T)\\)?
   **Answer:** Because a stock index has positive systematic risk, so investors require an expected return `k > r`; after dividends of `q`, the expected increase in the index exceeds `r − q`, whereas equation `(5.8)` gives `F_0 = S_0 e^{(r−q)T}` `[Hull §5.14, p. 125]` ``.

### 9. Sources and verification notes
- **Pages used:** `[Hull §5.14, pp. 124–126]`, `[Hull §2.3, pp. 28–29]`, `[Hull §2.6, p. 37]`, `[Hull App. Ch. 3, pp. 75–76]`, `[Hull §18.7, pp. 392–393]`, `[Hull §28.4, p. 665]`, `[Hull §34.5, pp. 787–789]`.
- **Printed numbers copied:**
  - Equation number `(5.20)` `[Hull §5.14, p. 125]` ``.
  - Corn futures example: `350` cents `[Hull §5.14, p. 124]` ``.
  - Keynes and Hicks citation years: `1930`, `1939` `[Hull §5.14, p. 124]` ``.
  - Table 5.5 entries (`k = r`, `k > r`, `k < r`; `F_0 = E(S_T)`, `F_0 < E(S_T)`, `F_0 > E(S_T)`) `[Hull §5.14, p. 125]` ``.

https://github.com/udaysharmadev/Gravitas.git

## Fact register

Chapter 5 (*Determination of Forward and Futures Prices*) runs from book p. 104 to p. 131 and has no appendices. Where an exact single-page number is not printed in the retrieved text, the section page range is marked with `CHECK:`.

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (5.1) | \\(F_0 = S_0 e^{rT}\\) | \\(F_0\\): forward or futures price today (\$); \\(S_0\\): price of underlying asset today (\$); \\(r\\): zero-coupon risk-free rate per annum, continuously compounded (per year); \\(T\\): time until delivery date (years) | CHECK: 107–109 |
| (5.2) | \\(F_0 = (S_0 - I)e^{rT}\\) | \\(F_0\\): forward price today (\$); \\(S_0\\): spot price today (\$); \\(I\\): present value of known cash income during life of forward contract (\$); \\(r\\): risk-free rate per annum, continuously compounded (per year); \\(T\\): time to maturity (years) | CHECK: 110–111 |
| (5.3) | \\(F_0 = S_0 e^{(r - q)T}\\) | \\(F_0\\): forward price today (\$); \\(S_0\\): spot price today (\$); \\(r\\): risk-free rate per annum, continuously compounded (per year); \\(q\\): average yield per annum during life of forward contract, continuously compounded (per year); \\(T\\): time to maturity (years) | 112 |
| (5.4) | \\(f = (F_0 - K)e^{-rT}\\) | \\(f\\): value of long forward contract today (\$); \\(F_0\\): forward price applicable if contract negotiated today (\$); \\(K\\): delivery price (\$); \\(r\\): \\(T\\)-year risk-free interest rate per annum, continuously compounded (per year); \\(T\\): time to delivery date (years) | CHECK: 112–114 |
| (5.5) | \\(f = S_0 - Ke^{-rT}\\) | \\(f\\): value of long forward contract on investment asset with no income (\$); \\(S_0\\): spot price today (\$); \\(K\\): delivery price (\$); \\(r\\): risk-free rate per annum, continuously compounded (per year); \\(T\\): time to maturity (years) | CHECK: 112–114 |
| (5.6) | \\(f = S_0 - I - Ke^{-rT}\\) | \\(f\\): value of long forward contract on investment asset with known income (\$); \\(S_0\\): spot price today (\$); \\(I\\): present value of known income (\$); \\(K\\): delivery price (\$); \\(r\\): risk-free rate per annum, continuously compounded (per year); \\(T\\): time to maturity (years) | CHECK: 112–114 |
| (5.7) | \\(f = S_0 e^{-qT} - Ke^{-rT}\\) | \\(f\\): value of long forward contract on investment asset with known yield (\$); \\(S_0\\): spot price today (\$); \\(q\\): known yield rate per annum, continuously compounded (per year); \\(K\\): delivery price (\$); \\(r\\): risk-free rate per annum, continuously compounded (per year); \\(T\\): time to maturity (years) | CHECK: 112–114 |
| (5.8) | \\(F_0 = S_0 e^{(r - q)T}\\) | \\(F_0\\): index futures price today (index points or \\();\\)S_0\\(: current value of stock index (index points or\\)); \\(r\\): risk-free rate per annum, continuously compounded (per year); \\(q\\): dividend yield rate on index per annum, continuously compounded (per year); \\(T\\): time to maturity (years) | CHECK: 115–117 |
| (5.9) | \\(F_0 = S_0 e^{(r - r_f)T}\\) | \\(F_0\\): forward or futures price in US dollars of one unit of foreign currency (\\(per unit of foreign currency);\\)S_0\\(: current spot price in US dollars of one unit of foreign currency (\\) per unit of foreign currency); \\(r\\): US dollar risk-free rate for maturity \\(T\\) (per year); \\(r_f\\): foreign risk-free interest rate for maturity \\(T\\) (per year); \\(T\\): time to maturity (years) | CHECK: 117–120 |
| (5.10) | \\(F_0 = S_0 e^{rT}\\) | \\(F_0\\): forward/futures price of investment commodity with no storage costs or income (\$); \\(S_0\\): spot price (\$); \\(r\\): risk-free rate per annum, continuously compounded (per year); \\(T\\): time to maturity (years) | CHECK: 120–122 |
| (5.11) | \\(F_0 = (S_0 + U)e^{rT}\\) | \\(F_0\\): forward/futures price (\$); \\(S_0\\): spot price (\$); \\(U\\): present value of all storage costs, net of income, during life of forward contract (\$); \\(r\\): risk-free rate per annum, continuously compounded (per year); \\(T\\): time to maturity (years) | CHECK: 120–122 |
| (5.12) | $F_0 = S_0 e^{(r + u)T}$ | $F_0$: futures price ($); $S_0$: spot price ($); $r$: risk-free rate per annum, continuously compounded (per year); $u$: storage costs per annum as a proportion of spot price net of any yield earned on asset (per year); $T$: time to maturity (years)## Fact register

Chapter 5 (*Determination of Forward and Futures Prices*) spans book pp. 104–131 and contains no appendices. Where an exact single-page number is not printed in the retrieved text, the section page range is marked with `CHECK:`.

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (5.1) | \\(F_0 = S_0 e^{rT}\\) | \\(F_0\\): forward/futures price today (\$); \\(S_0\\): spot price today (\$); \\(r\\): continuously compounded risk-free rate (per annum); \\(T\\): time to delivery (years) | CHECK: 107–109 |
| (5.2) | \\(F_0 = (S_0 - I)e^{rT}\\) | \\(F_0\\): forward price (\$); \\(S_0\\): spot price (\$); \\(I\\): PV of known cash income (\$); \\(r\\): risk-free rate (per annum); \\(T\\): maturity (years) | CHECK: 110–111 |
| (5.3) | \\(F_0 = S_0 e^{(r - q)T}\\) | \\(F_0\\): forward price (\$); \\(S_0\\): spot price (\$); \\(r\\): risk-free rate (per annum); \\(q\\): average continuously compounded yield (per annum); \\(T\\): maturity (years) | 112 |
| (5.4) | \\(f = (F_0 - K)e^{-rT}\\) | \\(f\\): value of long forward contract today (\$); \\(F_0\\): current forward price (\$); \\(K\\): delivery price (\$); \\(r\\): \\(T\\)-year risk-free rate (per annum); \\(T\\): time to delivery (years) | CHECK: 112–114 |
| (5.5) | \\(f = S_0 - Ke^{-rT}\\) | \\(f\\): long forward value, no income (\$); \\(S_0\\): spot price (\$); \\(K\\): delivery price (\$); \\(r\\): risk-free rate (per annum); \\(T\\): maturity (years) | CHECK: 112–114 |
| (5.6) | \\(f = S_0 - I - Ke^{-rT}\\) | \\(f\\): long forward value, known income (\$); \\(S_0\\): spot price (\$); \\(I\\): PV of income (\$); \\(K\\): delivery price (\$); \\(r\\): risk-free rate (per annum); \\(T\\): maturity (years) | CHECK: 112–114 |
| (5.7) | \\(f = S_0 e^{-qT} - Ke^{-rT}\\) | \\(f\\): long forward value, known yield (\$); \\(S_0\\): spot price (\$); \\(q\\): yield rate (per annum); \\(K\\): delivery price (\$); \\(r\\): risk-free rate (per annum); \\(T\\): maturity (years) | CHECK: 112–114 |
| (5.8) | \\(F_0 = S_0 e^{(r - q)T}\\) | \\(F_0\\): index futures price (index points or \\();\\)S_0\\(: current index level (index points or\\)); \\(r\\): risk-free rate (per annum); \\(q\\): index dividend yield (per annum); \\(T\\): maturity (years) | CHECK: 115–117 |
| (5.9) | \\(F_0 = S_0 e^{(r - r_f)T}\\) | \\(F_0\\): forward/futures exchange rate (\\(per unit foreign currency);\\)S_0\\(: spot exchange rate (\\) per unit foreign currency); \\(r\\): US risk-free rate (per annum); \\(r_f\\): foreign risk-free rate (per annum); \\(T\\): maturity (years) | CHECK: 117–120 |
| (5.10) | \\(F_0 = S_0 e^{rT}\\) | \\(F_0\\): commodity forward price, no storage/income (\$); \\(S_0\\): spot price (\$); \\(r\\): risk-free rate (per annum); \\(T\\): maturity (years) | CHECK: 120–122 |
| (5.11) | \\(F_0 = (S_0 + U)e^{rT}\\) | \\(F_0\\): forward/futures price (\$); \\(S_0\\): spot price (\$); \\(U\\): PV of storage costs net of income (\$); \\(r\\): risk-free rate (per annum); \\(T\\): maturity (years) | CHECK: 120–122 |
| (5.12) | \\(F_0 = S_0 e^{(r + u)T}\\) | \\(F_0\\): futures price (\$); \\(S_0\\): spot price (\$); \\(r\\): risk-free rate (per annum); \\(u\\): proportional annual storage cost net of yield (per annum); \\(T\\): maturity (years) | CHECK: 120–122 |
| (5.13) | \\(F_0 > (S_0 + U)e^{rT}\\) | \\(F_0\\): futures price (\$); \\(S_0\\): spot price (\$); \\(U\\): PV of storage costs (\$); \\(r\\): risk-free rate (per annum); \\(T\\): maturity (years) | CHECK: 120–122 |
| (5.14) | \\(F_0 < (S_0 + U)e^{rT}\\) | \\(F_0\\): futures price (\$); \\(S_0\\): spot price (\$); \\(U\\): PV of storage costs (\$); \\(r\\): risk-free rate (per annum); \\(T\\): maturity (years) | CHECK: 120–122 |
| (5.15) | \\(F_0 \le (S_0 + U)e^{rT}\\) | \\(F_0\\): consumption commodity futures price (\$); \\(S_0\\): spot price (\$); \\(U\\): PV of storage costs (\$); \\(r\\): risk-free rate (per annum); \\(T\\): maturity (years) | CHECK: 120–123 |
| (5.16) | \\(F_0 \le S_0 e^{(r + u)T}\\) | \\(F_0\\): consumption commodity futures price (\$); \\(S_0\\): spot price (\$); \\(r\\): risk-free rate (per annum); \\(u\\): proportional storage cost (per annum); \\(T\\): maturity (years) | CHECK: 120–123 |
| (5.17) | $F_0 = S_0 e^{(r + u - y)T}$ | $F_0$: futures price ($); $S_0$: spot price ($);## Fact register

Chapter 5 (*Determination of Forward and Futures Prices*) spans book pp. 104–131 and has no appendices. Where an exact single-page number is not printed in the retrieved text, the section page range is marked with `CHECK:`.

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (5.1) | \\(F_0 = S_0 e^{rT}\\) | \\(F_0\\): forward/futures price today (\$); \\(S_0\\): spot asset price today (\$); \\(r\\): continuously compounded zero-coupon risk-free rate (per annum); \\(T\\): time until delivery (years) | CHECK: 107–109 |
| (5.2) | \\(F_0 = (S_0 - I)e^{rT}\\) | \\(I\\): present value of known cash income during contract life (\$); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 110–111 |
| (5.3) | \\(F_0 = S_0 e^{(r - q)T}\\) | \\(q\\): average continuously compounded yield on asset (per annum); \\(F_0, S_0, r, T\\) as in (5.1) | 112 |
| (5.4) | \\(f = (F_0 - K)e^{-rT}\\) | \\(f\\): value of long forward contract today (\$); \\(K\\): delivery price (\$); \\(F_0\\): current forward price (\$); \\(r\\): \\(T\\)-year risk-free rate (per annum); \\(T\\): years to delivery | CHECK: 112–114 |
| (5.5) | \\(f = S_0 - Ke^{-rT}\\) | Long forward value for no-income investment asset; \\(f, K\\) as in (5.4); \\(S_0, r, T\\) as in (5.1) | CHECK: 112–114 |
| (5.6) | \\(f = S_0 - I - Ke^{-rT}\\) | Long forward value for known-income investment asset; \\(f, K\\) as in (5.4); \\(I\\) as in (5.2); \\(S_0, r, T\\) as in (5.1) | CHECK: 112–114 |
| (5.7) | \\(f = S_0 e^{-qT} - Ke^{-rT}\\) | Long forward value for known-yield investment asset; \\(f, K\\) as in (5.4); \\(q\\) as in (5.3); \\(S_0, r, T\\) as in (5.1) | CHECK: 112–114 |
| (5.8) | \\(F_0 = S_0 e^{(r - q)T}\\) | \\(F_0\\): index futures price (index points or \\();\\)S_0\\(: current index level (index points or\\)); \\(q\\): index dividend yield (per annum); \\(r, T\\) as in (5.1) | CHECK: 115–117 |
| (5.9) | \\(F_0 = S_0 e^{(r - r_f)T}\\) | \\(F_0\\): forward/futures exchange rate (\\(per unit foreign currency);\\)S_0\\(: spot exchange rate (\\) per unit foreign currency); \\(r\\): US risk-free rate (per annum); \\(r_f\\): foreign risk-free rate (per annum); \\(T\\): years to maturity | CHECK: 117–120 |
| (5.10) | \\(F_0 = S_0 e^{rT}\\) | Commodity forward price with zero storage/income; \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–122 |
| (5.11) | \\(F_0 = (S_0 + U)e^{rT}\\) | \\(U\\): present value of all storage costs net of income (\$); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–122 |
| (5.12) | \\(F_0 = S_0 e^{(r + u)T}\\) | \\(u\\): annual storage costs as a proportion of spot price net of yield (per annum); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–122 |
| (5.13) | \\(F_0 > (S_0 + U)e^{rT}\\) | Arbitrage inequality (borrow \\(S_0+U\\), buy commodity, short futures); \\(U\\) as in (5.11); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–122 |
| (5.14) | \\(F_0 < (S_0 + U)e^{rT}\\) | Reverse inequality (sell commodity, invest, long futures); \\(U\\) as in (5.11); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–122 |
| (5.15) | \\(F_0 \le (S_0 + U)e^{rT}\\) | Upper bound for consumption commodity; \\(U\\) as in (5.11); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–123 |
| (5.16) | \\(F_0 \le S_0 e^{(r + u)T}\\) | Proportional-storage upper bound for consumption commodity; \\(u\\) as in (5.12); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–123 |
| (5.17) | \\(F_0 = S_0 e^{(r + u - y)T}\\) | \\(y\\): convenience yield (per annum); \\(u\\) as in (5.12); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–123 |
| (5.18) | \\(F_0 = S_0 e^{cT}\\) | \\(c\\): cost of carry for investment asset (per annum); \\(F_0, S_0, T\\) as in (5.1) | 123 |
| (5.19) | \\(F_0 = S_0 e^{(c - y)T}\\) | \\(c\\): cost of carry (per annum); \\(y\\): convenience yield (per annum); \\(F_0, S_0, T\\) as in (5.1) | 123 |
| (5.20) | \\(F_0 = E(S_T)e^{(r - k)T}\\) | \\(E(S_T)\\): expected future spot price at \\(T\\) (\$); \\(k\\): investor's required return on investment (per annum); \\(F_0, r, T\\) as in (5.1) | CHECK: 124–126 |

### Worked examples

#### Example 5.1 (p. CHECK: 108–109)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Current bond price | \$S_0\\(| 930 |\\) |
| Time to forward maturity | \\(T\\) | 4/12 | years (4-month contract) |
| Bond maturity from today | — | 1 | year (8 months left at forward maturity) |
| 4-month risk-free rate (cont. comp.) | \\(r\\) | 0.06 (6%) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Forward price | \$F_0\\( | \$948.79 | \\) | 2 decimal places |

#### Example 5.2 (p. CHECK: 111)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Stock price | \$S_0\\(| 50 |\\) |
| Risk-free rate (cont. comp.) | \\(r\\) | 8% | per annum |
| Expected dividends | — | \$0.75 | \$ per share (after 3, 6, and 9 months) |
| Time to maturity | \\(T\\) | 10 | months (10/12 years) |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Present value of dividends | \$I\\(| 2.162 |\\) | 3 decimal places |
| Forward price | \$F_0\\( | \$51.14 | \\) | 2 decimal places |

#### Example 5.3 (p. 112)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Asset price | \$S_0\\(| 25 |\\) |
| Risk-free rate (cont. comp.) | \\(r\\) | 0.10 (10%) | per annum |
| Time to maturity | \\(T\\) | 0.5 | years (6 months) |
| Expected income | — | 2% of asset price once in 6 months (4% p.a. semiannual) | % |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Continuous yield | \\(q\\) | 0.0396 (3.96%) | per annum | 4 decimal places / 2 decimal % |
| Forward price | \$F_0\\( | \$25.77 | \\) | 2 decimal places |

#### Example 5.4 (p. CHECK: 113)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Stock price | \$S_0\\(| 25 |\\) |
| Delivery price | \$K\\(| 24 |\\) |
| Risk-free rate (cont. comp.) | \\(r\\) | 0.10 (10%) | per annum |
| Time to maturity | \\(T\\) | 0.5 | years (6 months) |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| 6-month forward price | \$F_0\\( | \$26.28 | \\) | 2 decimal places |
| Value of forward contract | \$f\\( | \$2.17 | \\) | 2 decimal places |

#### Example 5.5 (p. CHECK: 116)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Current value of index | \\(S_0\\) | 1,300 | index points |
| Dividend yield | \\(q\\) | 0.01 (1%) | per annum |
| Risk-free rate (cont. comp.) | \\(r\\) | 0.05 (5%) | per annum |
| Time to maturity | \\(T\\) | 0.25 | years (3 months) |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Futures price | \\(F_0\\) | CHECK: calculation line not present in retrieved text | index points | CHECK: not shown |

#### Example 5.6 (p. CHECK: 118–119)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| 2-year Australian interest rate (cont. comp.) | \\(r_f\\) | 3% | per annum |
| 2-year US interest rate (cont. comp.) | \\(r\\) | 1% | per annum |
| Spot exchange rate | \\(S_0\\) | 0.9800 | USD per AUD |
| Maturity | \\(T\\) | 2 | years |
| Case 1: Observed 2-yr forward rate | — | 0.9300 | USD per AUD |
| Case 1: Initial AUD borrowed | — | 1,000 | AUD |
| Case 2: Observed 2-yr forward rate | — | 0.9600 | USD per AUD |
| Case 2: Initial USD borrowed | — | 1,000 | USD |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Theoretical 2-year forward rate | \\(F_0\\) | 0.9416 | USD per AUD | 4 decimal places |
| Case 1: Converted USD invested | — | 980 | USD | integer |
| Case 1: USD proceeds at 2 years | — | 999.80 | USD | 2 decimal places |
| Case 1: AUD loan repayment (and forward purchase) | — | 1,061.84 | AUD | 2 decimal places |
| Case 1: USD paid under forward | — | 987.51 | USD | 2 decimal places |
| Case 1: Riskless profit | — | 12## Fact register

Chapter 5 (*Determination of Forward and Futures Prices*) spans book pp. 104–131 and has no appendices. Where an exact single-page number is not printed in the retrieved text, the section page range is marked with `CHECK:`.

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (5.1) | \\(F_0 = S_0 e^{rT}\\) | \\(F_0\\): forward/futures price today (\$); \\(S_0\\): spot asset price today (\$); \\(r\\): continuously compounded zero-coupon risk-free rate (per annum); \\(T\\): time until delivery (years) | CHECK: 107–109 |
| (5.2) | \\(F_0 = (S_0 - I)e^{rT}\\) | \\(I\\): present value of known cash income during contract life (\$); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 110–111 |
| (5.3) | \\(F_0 = S_0 e^{(r - q)T}\\) | \\(q\\): average continuously compounded yield on asset (per annum); \\(F_0, S_0, r, T\\) as in (5.1) | 112 |
| (5.4) | \\(f = (F_0 - K)e^{-rT}\\) | \\(f\\): value of long forward contract today (\$); \\(K\\): delivery price (\$); \\(F_0\\): current forward price (\$); \\(r\\): \\(T\\)-year risk-free rate (per annum); \\(T\\): years to delivery | CHECK: 112–114 |
| (5.5) | \\(f = S_0 - Ke^{-rT}\\) | Long forward value for no-income investment asset; \\(f, K\\) as in (5.4); \\(S_0, r, T\\) as in (5.1) | CHECK: 112–114 |
| (5.6) | \\(f = S_0 - I - Ke^{-rT}\\) | Long forward value for known-income investment asset; \\(f, K\\) as in (5.4); \\(I\\) as in (5.2); \\(S_0, r, T\\) as in (5.1) | CHECK: 112–114 |
| (5.7) | \\(f = S_0 e^{-qT} - Ke^{-rT}\\) | Long forward value for known-yield investment asset; \\(f, K\\) as in (5.4); \\(q\\) as in (5.3); \\(S_0, r, T\\) as in (5.1) | CHECK: 112–114 |
| (5.8) | \\(F_0 = S_0 e^{(r - q)T}\\) | \\(F_0\\): index futures price (index points or \\();\\)S_0\\(: current index level (index points or\\)); \\(q\\): index dividend yield (per annum); \\(r, T\\) as in (5.1) | CHECK: 115–117 |
| (5.9) | \\(F_0 = S_0 e^{(r - r_f)T}\\) | \\(F_0\\): forward/futures exchange rate (\\(per unit foreign currency);\\)S_0\\(: spot exchange rate (\\) per unit foreign currency); \\(r\\): US risk-free rate (per annum); \\(r_f\\): foreign risk-free rate (per annum); \\(T\\): years to maturity | CHECK: 117–120 |
| (5.10) | \\(F_0 = S_0 e^{rT}\\) | Commodity forward price with zero storage/income; \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–122 |
| (5.11) | \\(F_0 = (S_0 + U)e^{rT}\\) | \\(U\\): present value of all storage costs net of income (\$); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–122 |
| (5.12) | \\(F_0 = S_0 e^{(r + u)T}\\) | \\(u\\): annual storage costs as a proportion of spot price net of yield (per annum); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–122 |
| (5.13) | \\(F_0 > (S_0 + U)e^{rT}\\) | Arbitrage inequality (borrow \\(S_0+U\\), buy commodity, short futures); \\(U\\) as in (5.11); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–122 |
| (5.14) | \\(F_0 < (S_0 + U)e^{rT}\\) | Reverse inequality (sell commodity, invest, long futures); \\(U\\) as in (5.11); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–122 |
| (5.15) | \\(F_0 \le (S_0 + U)e^{rT}\\) | Upper bound for consumption commodity; \\(U\\) as in (5.11); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–123 |
| (5.16) | \\(F_0 \le S_0 e^{(r + u)T}\\) | Proportional-storage upper bound for consumption commodity; \\(u\\) as in (5.12); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–123 |
| (5.17) | \\(F_0 = S_0 e^{(r + u - y)T}\\) | \\(y\\): convenience yield (per annum); \\(u\\) as in (5.12); \\(F_0, S_0, r, T\\) as in (5.1) | CHECK: 120–123 |
| (5.18) | \\(F_0 = S_0 e^{cT}\\) | \\(c\\): cost of carry for investment asset (per annum); \\(F_0, S_0, T\\) as in (5.1) | 123 |
| (5.19) | \\(F_0 = S_0 e^{(c - y)T}\\) | \\(c\\): cost of carry (per annum); \\(y\\): convenience yield (per annum); \\(F_0, S_0, T\\) as in (5.1) | 123 |
| (5.20) | \\(F_0 = E(S_T)e^{(r - k)T}\\) | \\(E(S_T)\\): expected future spot price at \\(T\\) (\$); \\(k\\): investor's required return on investment (per annum); \\(F_0, r, T\\) as in (5.1) | CHECK: 124–126 |

### Worked examples

#### Example 5.1 (p. CHECK: 108–109)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Current bond price | \$S_0\\(| 930 |\\) |
| Time to forward maturity | \\(T\\) | 4/12 | years (4-month contract) |
| Bond maturity from today | — | 1 | year (8 months remaining at forward maturity) |
| 4-month risk-free rate (cont. comp.) | \\(r\\) | 0.06 (6%) | per annum |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Forward price | \$F_0\\( | \$948.79 | \\) | nearest cent |

#### Example 5.2 (p. CHECK: 111)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Stock price | \$S_0\\(| 50 |\\) |
| Risk-free rate (cont. comp.) | \\(r\\) | 8% | per annum |
| Expected dividends | — | \$0.75 | \$ per share (after 3, 6, and 9 months) |
| Time to maturity | \\(T\\) | 10 | months (10/12 years) |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Present value of dividends | \$I\\(| 2.162 |\\) | thousandths |
| Forward price | \$F_0\\( | \$51.14 | \\) | cents |

#### Example 5.3 (p. 112)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Asset price | $S_0$ | 25 | $ |
| Risk-free rate (cont. comp.) | $r$ | 0.10 (10%) | per annum |
| Time to maturity | $T$ | 0.5 | years (6 months) |
| Expected income | — | 2% of asset price once in 6 months (4% p.a. semiannual) | % |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Continuous yield | $q$ | 0.0396 (3.96%) | per annum | 4 decimals (3.96%) |
| Forward price | $F_0$ | $25.77 | $ | cents |

#### Example 5.4 (p. CHECK: 113)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Stock price | $S_0$ | 25 | $ |
| Delivery price | $K$ | 24 | $ |
| Risk-free rate (cont. comp.) | $r$ | 0.10 (10%) | per annum |
| Time to maturity | $T$ | 0.5 | years (6 months) |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| 6-month forward price | $F_0$ | $26.28 | $ | cents |
| Value of forward contract | $f$ | $2.17 | $ | cents |

#### Example 5.5 (p. CHECK: 116)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Current value of index | $S_0$ | 1,300 | index points |
| Dividend yield | $q$ | 0.01 (1%) | per annum |
| Risk-free rate (cont. comp.) | $r$ | 0.05 (5%) | per annum |
| Time to maturity | $T$ | 0.25 | years (3 months) |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Futures price | $F_0$ | CHECK: calculation line not present in retrieved text | index points | CHECK: not shown |

#### Example 5.6 (p. CHECK: 118–119)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| 2-year Australian interest rate (cont. comp.) | $r_f$ | 3% | per annum |
| 2-year US interest rate (cont. comp.) | $r$ | 1% | per annum |
| Spot exchange rate | $S_0$ | 0.9800 | USD per AUD |
| Maturity | $T$ | 2 | years |
| Case 1: Observed 2-yr forward rate | — | 0.9300 | USD per AUD |
| Case 1: Initial AUD borrowed | — | 1,000 | AUD |
| Case 2: Observed 2-yr forward rate | — | 0.9600 | USD per AUD |
| Case 2: Initial USD borrowed | — | 1,000 | USD |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Theoretical 2-year forward rate | $F_0$ | 0.9416 | USD per AUD | 4 decimals |
| Case 1: Converted USD; USD at 2 yrs | — | 980; 999.80 | USD | integer; cents |
| Case 1: AUD loan repaid; USD forward cost; profit | — | 1,061.84 AUD; 987.51 USD; 12.29 USD | AUD / USD | cents |
| Case 2: Converted AUD; AUD at 2 yrs | — | 1,020.41; 1,083.51 | AUD | hundredths |
| Case 2: USD forward proceeds; USD loan repaid; profit | — | 1,040.17; 1,020.20; 19.97 | USD | cents |

#### Example 5.7 (p. CHECK: 119–120)
| Input | Symbol | Value as printed | Unit |
## Fact register

Chapter 5 (*Determination of Forward and Futures Prices*) spans book pp. 104–131 and has no appendices. Where an exact single-page number is not printed in the retrieved text, the section page range is marked with `CHECK:`.

### Equations

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
|---|---|---|---|
| (5.1) | $F_0 = S_0 e^{rT}$ | $F_0$: forward/futures price ($); $S_0$: spot price ($); $r$: cont. comp. risk-free rate (p.a.); $T$: delivery time (yr) | CHECK: 107–109 |
| (5.2) | $F_0 = (S_0 - I)e^{rT}$ | $I$: PV of known cash income ($); $F_0, S_0, r, T$ as in (5.1) | CHECK: 110–111 |
| (5.3) | $F_0 = S_0 e^{(r - q)T}$ | $q$: average cont. comp. yield (p.a.); $F_0, S_0, r, T$ as in (5.1) | 112 |
| (5.4) | $f = (F_0 - K)e^{-rT}$ | $f$: long forward value ($); $K$: delivery price ($); $F_0$: current forward price ($); $r, T$ as in (5.1) | CHECK: 112–114 |
| (5.5) | $f = S_0 - Ke^{-rT}$ | Long forward value, no income; $f, K$ as in (5.4); $S_0, r, T$ as in (5.1) | CHECK: 112–114 |
| (5.6) | $f = S_0 - I - Ke^{-rT}$ | Long forward value, known income $I$; $f, K$ as in (5.4); $S_0, r, T$ as in (5.1) | CHECK: 112–114 |
| (5.7) | $f = S_0 e^{-qT} - Ke^{-rT}$ | Long forward value, known yield $q$; $f, K$ as in (5.4); $S_0, r, T$ as in (5.1) | CHECK: 112–114 |
| (5.8) | $F_0 = S_0 e^{(r - q)T}$ | $F_0$: index futures price (pts/$); $S_0$: index level (pts/$); $q$: index dividend yield (p.a.); $r, T$ as in (5.1) | CHECK: 115–117 |
| (5.9) | $F_0 = S_0 e^{(r - r_f)T}$ | $F_0, S_0$: forward/spot FX rate ($/foreign unit); $r$: US rate (p.a.); $r_f$: foreign rate (p.a.); $T$: maturity (yr) | CHECK: 117–120 |
| (5.10) | $F_0 = S_0 e^{rT}$ | Investment commodity, zero storage/income; $F_0, S_0, r, T$ as in (5.1) | CHECK: 120–122 |
| (5.11) | $F_0 = (S_0 + U)e^{rT}$ | $U$: PV of storage costs net of income ($); $F_0, S_0, r, T$ as in (5.1) | CHECK: 120–122 |
| (5.12) | $F_0 = S_0 e^{(r + u)T}$ | $u$: annual proportional storage cost net of yield (p.a.); $F_0, S_0, r, T$ as in (5.1) | CHECK: 120–122 |
| (5.13) | $F_0 > (S_0 + U)e^{rT}$ | Arbitrage bound (borrow, buy, short futures); $U$ as in (5.11); $F_0, S_0, r, T$ as in (5.1) | CHECK: 120–122 |
| (5.14) | $F_0 < (S_0 + U)e^{rT}$ | Reverse bound (sell, invest, long futures); $U$ as in (5.11); $F_0, S_0, r, T$ as in (5.1) | CHECK: 120–122 |
| (5.15) | $F_0 \le (S_0 + U)e^{rT}$ | Consumption commodity upper bound; $U$ as in (5.11); $F_0, S_0, r, T$ as in (5.1) | CHECK: 120–123 |
| (5.16) | $F_0 \le S_0 e^{(r + u)T}$ | Proportional-storage upper bound; $u$ as in (5.12); $F_0, S_0, r, T$ as in (5.1) | CHECK: 120–123 |
| (5.17) | $F_0 = S_0 e^{(r + u - y)T}$ | $y$: convenience yield (p.a.); $u$ as in (5.12); $F_0, S_0, r, T$ as in (5.1) | CHECK: 120–123 |
| (5.18) | $F_0 = S_0 e^{cT}$ | $c$: cost of carry, investment asset (p.a.); $F_0, S_0, T$ as in (5.1) | 123 |
| (5.19) | $F_0 = S_0 e^{(c - y)T}$ | $c$: cost of carry (p.a.); $y$: convenience yield (p.a.); $F_0, S_0, T$ as in (5.1) | 123 |
| (5.20) | $F_0 = E(S_T)e^{(r - k)T}$ | $E(S_T)$: expected future spot price at $T$ ($); $k$: required return (p.a.); $F_0, r, T$ as in (5.1) | CHECK: 124–126 |

### Worked examples

#### Example 5.1 (p. CHECK: 108–109)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Bond price | $S_0$ | 930 | $ |
| Forward maturity | $T$ | 4/12 | years (4 months) |
| Bond maturity | — | 1 | year (8 months left at forward maturity) |
| 4-month risk-free rate | $r$ | 0.06 (6%) | p.a. (cont. comp.) |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Forward price | $F_0$ | $948.79 | $ | nearest cent |

#### Example 5.2 (p. CHECK: 111)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Stock price | $S_0$ | 50 | $ |
| Risk-free rate | $r$ | 8% | p.a. (cont. comp.) |
| Dividends (at 3, 6, 9 mos) | — | $0.75 | $ per share |
| Maturity | $T$ | 10 | months (10/12 yr) |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| PV of dividends | $I$ | 2.162 | $ | 3 decimals |
| Forward price | $F_0$ | $51.14 | $ | 2 decimals |

#### Example 5.3 (p. 112)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Asset price | $S_0$ | 25 | $ |
| Risk-free rate | $r$ | 0.10 (10%) | p.a. (cont. comp.) |
| Maturity | $T$ | 0.5 | years (6 months) |
| Income | — | 2% once in 6 months (4% p.a. semiannual) | % |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Continuous yield | $q$ | 0.0396 (3.96%) | p.a. | 4 decimals / 2 decimal % |
| Forward price | $F_0$ | $25.77 | $ | nearest cent |

#### Example 5.4 (p. CHECK: 113)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Stock price | $S_0$ | 25 | $ |
| Delivery price | $K$ | 24 | $ |
| Risk-free rate | $r$ | 0.10 (10%) | p.a. (cont. comp.) |
| Maturity | $T$ | 0.5 | years (6 months) |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| 6-month forward price | $F_0$ | $26.28 | $ | cents |
| Forward contract value | $f$ | $2.17 | $ | cents |

#### Example 5.5 (p. CHECK: 116)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Index level | $S_0$ | 1,300 | index points |
| Dividend yield | $q$ | 0.01 (1%) | p.a. |
| Risk-free rate | $r$ | 0.05 (5%) | p.a. (cont. comp.) |
| Maturity | $T$ | 0.25 | years (3 months) |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Futures price | $F_0$ | CHECK: calculation line omitted in retrieved text | index points | CHECK: not shown |

#### Example 5.6 (p. CHECK: 118–119)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Australian 2-yr rate | $r_f$ | 3% | p.a. (cont. comp.) |
| US 2-yr rate | $r$ | 1% | p.a. (cont. comp.) |
| Spot exchange rate | $S_0$ | 0.9800 | USD per AUD |
| Maturity | $T$ | 2 | years |
| Case 1 forward rate / borrow | — | 0.9300 / 1,000 | USD per AUD / AUD |
| Case 2 forward rate / borrow | — | 0.9600 / 1,000 | USD per AUD / USD |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Theoretical 2-yr forward rate | $F_0$ | 0.9416 | USD per AUD | 4 decimals |
| Case 1: USD invested; proceeds | — | 980; 999.80 | USD | int.; cents |
| Case 1: AUD repaid; forward USD; profit | — | 1,061.84 AUD; 987.51 USD; 12.29 USD | AUD / USD | cents |
| Case 2: AUD invested; proceeds | — | 1,020.41; 1,083.51 | AUD | hundredths |
| Case 2: Forward USD; USD repaid; profit | — | 1,040.17; 1,020.20; 19.97 | USD | cents |

#### Example 5.7 (p. CHECK: 119–120)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Sept. vs. June AUD settlement (Table 5.4) | — | about 0.6% lower | % |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
| Annualized futures price decrease (est. $r_f - r$) | — | about 2.4% | % per year | 1 decimal |

#### Example 5.8 (p. CHECK: 121)
| Input | Symbol | Value as printed | Unit |
|---|---|---|---|
| Spot price | $S_0$ | 450 | $ per unit |
| Risk-free rate | $r$ | 0.07 (7%) | p.a. |
| Maturity | $T$ | 1 | year |
| Storage cost (paid at year-end) | — | $2 | $ per unit |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
|---|---|---|---|---|
|

