## Chapter overview

- **The learner's big question this chapter answers:** What are derivatives, where are they traded, and how do different market participants—hedgers, speculators, and arbitrageurs—use them to manage or take on risk [Hull §1, pp. 1–2; §1.6, p. 11]? It also asks what can go wrong when these versatile instruments are misused or poorly monitored [Hull §1.10, pp. 17–18].

- **Prerequisites from earlier chapters:**
  - None — Chapter 1 is the opening chapter of the book [Hull §1, p. 1].

- **The 5–8 key ideas in teaching order:**
  - **What a derivative is:** A **derivative** is a financial instrument whose value depends on (derives from) other, more basic underlying variables—most often the price of a traded asset such as a stock, though the underlying variable can be almost anything from hog prices to snowfall [Hull §1, p. 1].
  - **Two trading venues (exchange-traded vs. OTC):** **Exchange-traded markets** (such as the CME Group and CBOE) list standardized contracts and use a clearing house and **margin** deposits to eliminate bilateral default concerns [Hull §1.1, pp. 2–3]. **Over-the-counter (OTC) markets** involve direct or brokered agreements among banks, fund managers, and corporations—cleared either bilaterally or through a **central counterparty (CCP)**—and are far larger than exchange-traded markets in total underlying principal [Hull §1.2, pp. 3–5].
  - **Forward and futures contracts (binding obligations):** Both obligate one party (the **long position**) to buy and the other party (the **short position**) to sell an asset at a specified future time for a specified price; **forward contracts** trade OTC with customizable terms, whereas **futures contracts** are standardized and traded on exchanges [Hull §1.3–1.4, pp. 6–8].
  - **Options (rights without obligations):** A **call option** gives the holder the right to buy an asset by a certain date for a certain price, while a **put option** gives the holder the right to sell [Hull §1.5, p. 8]. Unlike forwards and futures, buying an option requires an up-front payment, and selling an option is called **writing** it [Hull §1.5, p. 11; §1.7, p. 13].
  - **Hedgers (reducing risk):** **Hedgers** use derivatives to reduce risk from future price movements: forward contracts neutralize risk by locking in a price, whereas options act like insurance by protecting against adverse moves while preserving upside potential [Hull §1.6–1.7, pp. 11–13].
  - **Speculators (betting on direction with leverage):** **Speculators** bet on whether an asset's price will rise or fall and use futures or options to obtain **leverage** (taking a large exposure with a relatively small initial outlay) [Hull §1.8, pp. 14–16]. With futures, both potential gains and potential losses are very large; with buying options, the speculator's maximum loss is limited to the price paid for the options [Hull §1.8, p. 16].
  - **Arbitrageurs (locking in riskless profits):** **Arbitrageurs** simultaneously enter into offsetting transactions in two or more markets to lock in a riskless profit, and their activity ensures that major price disparities quickly disappear—justifying the book's foundational assumption of no arbitrage opportunities [Hull §1.9, pp. 16–17].
  - **Dangers of derivatives:** Because derivatives can be used for hedging, speculation, or arbitrage, a trader mandated to hedge or arbitrage can switch into speculating with disastrous results, and institutions can underestimate correlated risks—making strict risk limits and daily monitoring essential [Hull §1.10, pp. 17–18].

- **What later chapters build on this chapter:**
  - **Chapter 2 (Mechanics of futures markets):** Expands on futures contract specifications, margin accounts, daily settlement, clearing houses, and how OTC markets use CCPs and bilateral collateral [Hull §1.1–1.2, pp. 2–3; §1.4, p. 8; §2, pp. 24, 32–33].
  - **Chapter 3 (Hedging strategies using futures):** Develops practical hedge construction, basis risk, and hedging with futures [Hull §3, p. 49].
  - **Chapter 5 (Determination of forward and futures prices):** Formalizes the no-arbitrage relationship between spot prices and forward/futures prices previewed in Chapter 1 [Hull §1.3, p. 7; §5, p. 104].
  - **Chapter 8 (Securitization and the credit crisis of 2007):** Explains how mortgage securitization and OTC derivatives contributed to the 2007 credit crisis and the resulting regulatory reforms [Hull §1, pp. 1–2; §1.2, p. 3; §1.10, p. 17; §8, p. 185].
  - **Chapters 9 and 24 (OIS discounting, credit issues, funding costs, and credit risk):** Deepen the analysis of collateral, funding costs, and counterparty credit risk introduced in Chapter 1 [Hull §1, p. 2; §9, p. 200; §24, p. 544].
  - **Chapters 10–15 (Options mechanics, properties, strategies, and valuation):** Build on the introduction to calls and puts to cover option market mechanics (Chapter 10), price properties and put–call parity (Chapter 11), trading strategies (Chapter 12), and valuation models such as binomial trees and Black–Scholes–Merton (Chapters 13–15) [Hull §1.5, pp. 8–10; §10, p. 213; §11, p. 234; §12, p. 254; §13–15].
  - **Chapter 36 (Derivatives mishaps and what we can learn from them):** Revisits the danger of hedgers or arbitrageurs becoming speculators and draws risk-management lessons from major losses [Hull §1.10, p. 17; §36, pp. 806–807].

READY.

## 1.1 Exchange-traded markets

### 1. Likely beginner question or confusion
If two strangers agree to buy and sell an asset months from now, how does either side know the other won't walk away if prices move against them—and do traders still stand in a noisy pit shouting hand signals?

### 2. Plain-language explanation
A **derivatives exchange** is a marketplace where individuals trade **standardized contracts** whose terms have been defined by the exchange itself [Hull §1.1, p. 2]. Exchanges exist so that buyers and sellers do not have to negotiate every contract detail from scratch or worry about whether the person on the other side of the trade can pay [Hull §1.1, pp. 2–3].

Modern derivatives exchanges grew out of agricultural markets [Hull §1.1, p. 2]. The **Chicago Board of Trade (CBOT)** was established in 1848 to bring farmers and merchants together, first standardizing grain quantities and qualities and soon developing the first futures-type contract (called a **to-arrive contract**) [Hull §1.1, p. 2]. A rival exchange, the **Chicago Mercantile Exchange (CME)**, was established in 1919; later, the CME and CBOT merged to form the **CME Group**, which also includes the New York Mercantile Exchange, the commodity exchange (**COMEX**), and the Kansas City Board of Trade (**KCBT**) [Hull §1.1, p. 2]. For options, the **Chicago Board Options Exchange (CBOE)** began trading call option contracts on 16 stocks in 1973 and put option contracts in 1977, and it now trades options on over 2,500 stocks and many stock indices [Hull §1.1, p. 2].

To protect traders from counterparty default, an **exchange clearing house** steps between the two traders after they agree on a trade [Hull §1.1, pp. 2–3]. The clearing house becomes the legal counterparty to both sides and manages credit risk by requiring each trader to deposit funds—called **margin**—to ensure they live up to their obligations [Hull §1.1, pp. 2–3].

Finally, the way trades are matched has shifted dramatically [Hull §1.1, p. 3]. Historically, exchanges used the **open outcry system**, where traders met physically on the exchange floor, shouting and using hand signals [Hull §1.1, p. 3]. Exchanges have largely replaced open outcry with **electronic trading**, where traders enter desired trades at a keyboard and a computer matches buyers and sellers [Hull §1.1, p. 3]. Electronic trading has also spurred the growth of **high-frequency and algorithmic trading**, where computer programs initiate trades, often without human intervention [Hull §1.1, p. 3].

### 3. Concrete intuitive example
Suppose trader A agrees on an exchange to buy 100 ounces of gold from trader B at a future time for \$1,450 per ounce [Hull §1.1, p. 2]. Instead of A and B owing each other directly, the **exchange clearing house** steps in between them [Hull §1.1, p. 2]:
- Trader A now has a contract to buy 100 ounces of gold from the clearing house at \$1,450 per ounce [Hull §1.1, p. 2].
- Trader B now has a contract to sell 100 ounces of gold to the clearing house for \$1,450 per ounce [Hull §1.1, p. 2].

Because both A and B face the clearing house—and both must deposit **margin** with the clearing house—neither trader has to worry about the creditworthiness of the other [Hull §1.1, pp. 2–3].

### 4. Step-by-step mechanics, formulas and calculations
Numbered equations and formulas: `NOT IN SOURCE` (Section 1.1 is descriptive and contains no numbered equations) [Hull §1.1, pp. 2–3].

**Step-by-step exchange trade and clearing mechanism:**
1. **Standardization:** The exchange defines the standardized contract terms (such as asset quantity and quality) before trading begins [Hull §1.1, p. 2].
2. **Order matching:** Traders submit desired trades—today mostly via **electronic trading** (keyboard entry matched by computer) rather than **open outcry** (floor shouting and hand signals)—and a buyer and seller agree on a price [Hull §1.1, pp. 2–3].
3. **Novation through the clearing house:** Once the trade is agreed, the exchange clearing house stands between the two traders, replacing the direct A-to-B obligation with two contracts: A vs. the clearing house, and B vs. the clearing house [Hull §1.1, p. 2].
4. **Margin deposit:** To manage credit risk, the clearing house requires each of the two traders to deposit funds (**margin**) so that obligations will be honored [Hull §1.1, p. 3].

### 5. Terms, acronyms, symbols and units defined
- **Derivatives exchange** — A market where individuals trade standardized contracts defined by the exchange — no unit [Hull §1.1, p. 2].
- **CBOT (Chicago Board of Trade)** — Futures exchange established in 1848 to bring farmers and merchants together; later merged with CME into the CME Group — no unit [Hull §1.1, p. 2].
- **To-arrive contract** — The first futures-type contract, developed at the CBOT within a few years of 1848 — no unit [Hull §1.1, p. 2].
- **CME (Chicago Mercantile Exchange)** — Rival futures exchange established in 1919; merged with CBOT to form the CME Group — no unit [Hull §1.1, p. 2].
- **COMEX** — The commodity exchange, part of the CME Group — no unit [Hull §1.1, p. 2].
- **KCBT (Kansas City Board of Trade)** — Exchange included in the CME Group — no unit [Hull §1.1, p. 2].
- **CBOE (Chicago Board Options Exchange)** — Options exchange that began trading call options on 16 stocks in 1973 and put options in 1977 — no unit [Hull §1.1, p. 2].
- **Exchange clearing house** — Entity that stands between two traders after they agree on a trade and manages credit risk — no unit [Hull §1.1, pp. 2–3].
- **Margin** — Funds that each trader is required to deposit with the clearing house to ensure they will live up to their obligations — currency (e.g., \$) [Hull §1.1, p. 3].
- **Open outcry system** — Traditional trading system where traders physically meet on the exchange floor, shout, and use hand signals to indicate desired trades — no unit [Hull §1.1, p. 3].
- **Electronic trading** — Trading system where traders enter desired trades at a keyboard and a computer matches buyers and sellers — no unit [Hull §1.1, p. 3].
- **High-frequency and algorithmic trading** — Use of computer programs to initiate trades, often without human intervention — no unit [Hull §1.1, p. 3].

### 6. Common misconception and correction
- **Misconception:** On a derivatives exchange, if the person who took the other side of my trade goes bankrupt, I lose my money.
- **Correction:** Once two traders agree on a trade, the **exchange clearing house** stands between them and requires both sides to deposit **margin**, so traders do not have to worry about the creditworthiness of the specific people they are trading with [Hull §1.1, pp. 2–3].

### 7. Connections
- **Backward:** Relies on Chapter 1's opening definition of a derivative as a financial instrument whose value depends on other, more basic underlying variables [Hull §1, p. 1].
- **Forward:** Leads directly to Section 1.2 (contrasting exchange-traded markets with over-the-counter markets) [Hull §1.2, pp. 3–6], Section 1.4 (futures contracts) [Hull §1.4, p. 8], Section 1.5 (exchange-traded options on the CBOE) [Hull §1.5, pp. 8–10], and Chapter 2 (which covers margin requirements, clearing houses, and electronic vs. open outcry trading in detail) [Hull §1.1, p. 3; §2, pp. 24, 29–32].

### 8. Retrieval check
1. **Question:** How does an exchange clearing house eliminate a trader's need to worry about the other trader's creditworthiness?
   **Answer:** It stands between the two traders as counterparty to both and requires each trader to deposit **margin** to ensure they honor their obligations [Hull §1.1, pp. 2–3].
2. **Question:** What has largely replaced the traditional open outcry system on derivatives exchanges, and what new type of trading has it enabled?
   **Answer:** **Electronic trading** (computers matching keyboard-entered orders) has largely replaced open outcry, leading to growth in **high-frequency and algorithmic trading** [Hull §1.1, p. 3].

### 9. Sources and verification notes
- Pages used: Hull (9th ed.), Chapter 1, Section 1.1, printed pp. 2–3 (PDF pp. 25–26).
- Printed numbers copied verbatim:
  - `1848` (CBOT established) [Hull §1.1, p. 2]
  - `1919` (CME established) [Hull §1.1, p. 2]
  - `16` stocks, `1973` (CBOE started trading call option contracts) [Hull §1.1, p. 2]
  - `1977` (CBOE started trading put option contracts) [Hull §1.1, p. 2]
  - `2,500` (over 2,500 stocks traded on CBOE) [Hull §1.1, p. 2]
  - `100` ounces of gold, `$1,450` per ounce (clearing house example) [Hull §1.1, p. 2]

---

## 1.2 Over-the-counter markets

### 1. Likely beginner question or confusion
If exchanges standardize contracts and guarantee trades, why do banks and corporations still do most of their derivatives trading *outside* exchanges—and why do news reports say the OTC derivatives market is worth over \$600 trillion?

### 2. Plain-language explanation
Not all derivatives trade on exchanges; many trades take place in the **over-the-counter (OTC) market**, where **banks**, other large financial institutions, **fund managers**, and **corporations** are the main participants [Hull §1.2, p. 3]. Traditionally, participants contacted each other directly by phone and email or found counterparties through an **interdealer broker**, with banks often acting as **market makers** for commonly traded instruments by standing ready to quote both a **bid price** (the price at which they will take one side) and an **offer price** (the price at which they will take the other side) [Hull §1.2, p. 3].

Once an OTC trade is agreed, it can be cleared in one of two ways [Hull §1.2, p. 3]:
1. **Through a central counterparty (CCP):** A CCP functions like an exchange clearing house, standing between the two parties so neither has to bear the risk that the other will default [Hull §1.2, p. 3].
2. **Bilateral clearing:** The two parties clear the trade directly with each other, usually under a master agreement covering all their transactions—specifying when trades can be terminated, how settlement amounts are calculated upon termination, and how **collateral** (if any) must be posted by each side [Hull §1.2, p. 3].

Before the credit crisis that started in 2007, OTC markets were largely unregulated [Hull §1.2, p. 3]. Following the crisis and the 2008 bankruptcy of **Lehman Brothers** (which held over a million OTC transactions with about 8,000 counterparties and had used posted collateral for other purposes), regulators introduced major reforms to increase transparency, improve efficiency, and reduce **systemic risk**—the risk that one institution's default triggers a ripple effect of defaults across the financial system [Hull §1.2, pp. 3–5]. Three key regulatory changes are: (1) standardized OTC derivatives in the United States must, whenever possible, be traded on **swap execution facilities (SEFs)**; (2) most standardized derivatives must be cleared through a **CCP** in most parts of the world; and (3) all trades must be reported to a **central registry** [Hull §1.2, p. 4].

In terms of **market size**, OTC markets have fewer transactions per year than exchange-traded markets, but the average transaction size is much larger [Hull §1.2, p. 4]. Measured by underlying principal, the OTC market is far larger than the exchange-traded market [Hull §1.2, pp. 4–5]. However, the *principal* underlying an OTC contract is not the same as its *market value*—a \$100 million contract may have a market value of only a small fraction of that amount [Hull §1.2, pp. 5–6].

### 3. Concrete intuitive example
To see why a \$632.6 trillion OTC market size does not mean \$632.6 trillion of cash is at stake, consider Hull's example: an agreement to buy 100 million US dollars with British pounds at a predetermined exchange rate in 1 year [Hull §1.2, pp. 5–6].
- The **total principal amount** underlying this transaction is **\$100 million** [Hull §1.2, p. 6].
- Yet the **value of the transaction** might be only **\$1 million** [Hull §1.2, p. 6].

Similarly, across the entire global OTC market in December 2012, the **Bank for International Settlements (BIS)** reported \$632.6 trillion in underlying principal, while estimating the **gross market value** of all outstanding OTC transactions at about **\$24.7 trillion** [Hull §1.2, pp. 5–6].

### 4. Step-by-step mechanics, formulas and calculations
Numbered equations and formulas: `NOT IN SOURCE` (Section 1.2 is descriptive and contains no numbered equations) [Hull §1.2, pp. 3–6].

**Step-by-step OTC trade lifecycle and post-2007 regulatory workflow:**
1. **Quote and execution:** Participants contact each other by phone/email, via an interdealer broker, or (under post-crisis US rules for standardized OTC derivatives) on a **swap execution facility (SEF)** where market participants post bid and offer quotes [Hull §1.2, pp. 3–4].
2. **Reporting:** Under post-crisis regulations, all trades must be reported to a **central registry** [Hull §1.2, p. 4].
3. **Clearing choice:**
   - **Central clearing (CCP):** Mandatory in most parts of the world for most standardized derivatives; the CCP stands between both parties and absorbs bilateral default risk [Hull §1.2, pp. 3–4]. (In BIS statistics, when a CCP stands between two sides, two transactions are counted [Hull §1.2, p. 5, fn. 1].)
   - **Bilateral clearing:** Governed by a signed agreement covering termination rules, termination settlement calculation, and collateral posting requirements [Hull §1.2, p. 3].

**Market size figures from Figure 1.1 and text (Bank for International Settlements data, June 1998–December 2012):**
- **OTC market (total principal amounts underlying outstanding transactions, December 2012):** **\$632.6 trillion** [Hull §1.2, p. 5, Fig. 1.1].
- **Exchange-traded market (total value of assets underlying contracts, December 2012):** **\$52.6 trillion** [Hull §1.2, p. 5, Fig. 1.1].
- **OTC gross market value (December 2012):** about **\$24.7 trillion** (where a contract worth \$1 million to one side and −\$1 million to the other side is counted as having a gross market value of \$1 million) [Hull §1.2, p. 6 & fn. 2].

### 5. Terms, acronyms, symbols and units defined
- **OTC (Over-the-counter) market** — Market where banks, other large financial institutions, fund managers, and corporations trade derivatives outside exchanges (traditionally by phone/email or via interdealer brokers) — no unit [Hull §1.2, p. 3].
- **CCP (Central counterparty)** — Clearing house for OTC transactions that stands between the two parties so one party does not bear the risk that the other will default — no unit [Hull §1.2, p. 3].
- **Bilateral clearing** — Clearing an OTC trade directly between the two parties under an agreement covering termination, settlement, and collateral — no unit [Hull §1.2, p. 3].
- **Collateral** — Assets posted by one or both sides under a bilateral clearing agreement (or to a CCP) to protect against default — currency (e.g., \$) [Hull §1.2, pp. 3–4].
- **Interdealer broker** — Intermediary used by OTC market participants to find counterparties for their trades — no unit [Hull §1.2, p. 3].
- **Market maker** — Dealer (often a bank) prepared to quote both a bid price and an offer price for commonly traded instruments — no unit [Hull §1.2, p. 3].
- **Bid price** — The price at which a market maker is prepared to take one side of a derivatives transaction — currency / rate [Hull §1.2, p. 3].
- **Offer price** — The price at which a market maker is prepared to take the other side of a derivatives transaction — currency / rate [Hull §1.2, p. 3].
- **SEF (Swap execution facility)** — Electronic platform where market participants can post bid and offer quotes and trade standardized OTC derivatives by accepting others' quotes — no unit [Hull §1.2, p. 4].
- **Systemic risk** — The risk that a default by one financial institution will create a "ripple effect" leading to defaults by other institutions and threatening financial system stability — no unit [Hull §1.2, p. 5].
- **BIS (Bank for International Settlements)** — Organization that has collected statistics on OTC and exchange-traded derivatives markets since 1998 — no unit [Hull §1.2, p. 5].
- **Gross market value** — Measure of the market value of outstanding OTC contracts (e.g., a contract worth \$1 million to one side and −\$1 million to the other counts as \\(1 million) — currency (e.g.,\\) trillion) [Hull §1.2, p. 6 & fn. 2].

### 6. Common misconception and correction
- **Misconception:** The \$632.6 trillion figure for the OTC derivatives market means market participants currently owe or could lose \$632.6 trillion.
- **Correction:** **\$632.6 trillion** is the estimated **total principal amount** underlying outstanding OTC transactions, which is not the same as their value [Hull §1.2, pp. 5–6]. For example, a contract on \$100 million of principal might have a market value of only \$1 million, and the BIS estimated the **gross market value** of all OTC transactions in December 2012 at about **\$24.7 trillion** [Hull §1.2, p. 6].

### 7. Connections
- **Backward:** Contrasts with Section 1.1's exchange-traded markets, showing how OTC markets traditionally operated without an exchange clearing house and how post-2007 rules are pushing standardized OTC trades toward CCPs and SEFs (making OTC markets more like exchanges) [Hull §1.1, pp. 2–3; §1.2, pp. 3–4].
- **Forward:** Leads to Section 1.3 (forward contracts, which trade OTC) [Hull §1.3, p. 6], Section 2.5 (detailed mechanics of CCPs, bilateral clearing, ISDA Master Agreements, and CSAs) [Hull §1.2, p. 3; §2.5, pp. 32–35], Chapter 8 (the 2007 credit crisis and OTC regulatory aftermath) [Hull §1.2, p. 3; §8.4, p. 195], and Chapter 24 (credit risk and collateral) [Hull §1, p. 2; §24.7, pp. 555–558].

### 8. Retrieval check
1. **Question:** What are the three major post-crisis regulatory changes affecting OTC derivatives markets listed in Section 1.2?
   **Answer:** (1) Standardized OTC derivatives in the US must, whenever possible, be traded on **swap execution facilities (SEFs)**; (2) a **CCP** must be used for most standardized derivatives transactions in most parts of the world; and (3) all trades must be reported to a **central registry** [Hull §1.2, p. 4].
2. **Question:** How does the BIS measure of total underlying principal (\$632.6 trillion) differ from gross market value (\$24.7 trillion) for OTC derivatives in December 2012?
   **Answer:** Total underlying principal is the face/notional size of the contracts (e.g., \$100 million on a currency forward), whereas **gross market value** is the actual value of the contracts (e.g., \$1 million on that same contract) [Hull §1.2, pp. 5–6].

### 9. Sources and verification notes
- Pages used: Hull (9th ed.), Chapter 1, Section 1.2 (including Business Snapshots 1.1 and 1.2 and Figure 1.1), printed pp. 3–6 (PDF pp. 26–29).
- Printed numbers copied verbatim:
  - `2007` (start of credit crisis) [Hull §1.2, p. 3]
  - `September 15, 2008` (Lehman Brothers bankruptcy filing) [Hull §1.2, p. 4]
  - `31:1`, `3–4%` (Lehman leverage ratio by 2007; asset decline that would wipe out capital) [Hull §1.2, p. 4]
  - `8,000` (different counterparties of Lehman, with over a million transactions) [Hull §1.2, p. 4]
  - `1990` (Drexel default), `2008` (Lehman Brothers default), `2007 and 2008` (market turmoil) [Hull §1.2, p. 5]
  - `1998` (BIS started collecting statistics), `June 1998`, `December 2012` (Figure 1.1 period) [Hull §1.2, p. 5]
  - `$632.6 trillion` (OTC market underlying principal, Dec. 2012) [Hull §1.2, p. 5]
  - `$52.6 trillion` (exchange-traded market underlying asset value, Dec. 2012) [Hull §1.2, p. 5]
  - `100 million` US dollars, `1` year, `$100 million`, `$1 million` (principal vs. value example) [Hull §1.2, pp. 5–6]
  - `$24.7 trillion` (BIS gross market value of OTC transactions, Dec. 2012) [Hull §1.2, p. 6]
  - `$1 million`, `−$1 million` (footnote 2 gross market value illustration) [Hull §1.2, p. 6]

## 1.3 Forward contracts

### 1. Likely beginner question or confusion
How is a forward contract different from just buying or selling an asset today—and how can two parties lock in a future price right now without paying any money up front?

### 2. Plain-language explanation
A **forward contract** is a relatively simple derivative: it is an agreement to buy or sell an asset at a certain future time for a certain price [Hull §1.3, p. 6]. It contrasts with a **spot contract**, which is an agreement to buy or sell an asset almost immediately [Hull §1.3, p. 6]. Forward contracts trade in the **over-the-counter (OTC) market**, usually between two financial institutions or between a financial institution and one of its clients [Hull §1.3, p. 6].

In every forward contract, the two sides take opposite roles [Hull §1.3, p. 6]:
- One party assumes a **long position** and agrees to **buy** the underlying asset on a specified future date for a specified price [Hull §1.3, p. 6].
- The other party assumes a **short position** and agrees to **sell** the same asset on the same date for the same price [Hull §1.3, p. 6].

Because both sides make a binding commitment and it costs **nothing** to enter into a forward contract, the contract's payoff at maturity is also the trader's total gain or loss—which can be either positive or negative depending on where the market price ends up [Hull §1.3, p. 7]. Forward contracts on foreign exchange are especially popular, and there is a direct link between forward prices, spot prices, and interest rates [Hull §1.3, pp. 6–8].

### 3. Concrete intuitive example
Suppose on **May 6, 2013**, the treasurer of a US corporation knows the company must pay **£1 million** in **6 months** (on **November 6, 2013**) and wants to protect against exchange-rate moves [Hull §1.3, pp. 6–7]. Looking at a large international bank's quotes in Table 1.1, the bank is willing to sell British pounds (GBP) 6 months forward at **1.5532** US dollars (USD) per GBP [Hull §1.3, pp. 6–7].

The treasurer enters into a **long forward contract** on GBP, obligating the corporation to buy **£1 million** for **\$1.5532 million** (**\$1,553,200**) on November 6, 2013 [Hull §1.3, pp. 6–7]. The bank takes the **short forward contract**, obligating it to sell **£1 million** for **\$1.5532 million** [Hull §1.3, p. 7]. Both sides are locked in: whether the pound rises or falls over the next 6 months, the corporation will pay exactly **\$1,553,200** for its **£1 million** [Hull §1.3, p. 7].

### 4. Step-by-step mechanics, formulas and calculations
Numbered equations: `NOT IN SOURCE` (the payoff formulas in Section 1.3 are unnumbered) [Hull §1.3, p. 7].

**Payoff formulas (per unit of the underlying asset):**
- **Long forward position payoff** [Hull §1.3, p. 7]:
```latex
S_T - K
```
Where:
- \\(S_T\\): spot price of the asset at maturity of the contract (currency per unit of asset, e.g., USD per GBP or \$) [Hull §1.3, p. 7].
- \\(K\\): delivery price agreed in the forward contract (currency per unit of asset, e.g., USD per GBP or \$) [Hull §1.3, p. 7].

- **Short forward position payoff** [Hull §1.3, p. 7]:
```latex
K - S_T
```
Where:
- \\(K\\): delivery price agreed in the forward contract (currency per unit of asset) [Hull §1.3, p. 7].
- \\(S_T\\): spot price of the asset at maturity of the contract (currency per unit of asset) [Hull §1.3, p. 7].

**Table 1.1: Spot and forward quotes for the USD/GBP exchange rate, May 6, 2013** (GBP = British pound; USD = US dollar; quote is number of USD per GBP) [Hull §1.3, p. 6]:

| Contract | Bid | Offer |
| :--- | :---: | :---: |
| Spot | 1.5541 | 1.5545 |
| 1-month forward | 1.5538 | 1.5543 |
| 3-month forward | 1.5533 | 1.5538 |
| 6-month forward | 1.5526 | 1.5532 |

*Reading Table 1.1:* In the spot market (for virtually immediate delivery), the bank buys GBP at **\$1.5541** per GBP and sells GBP at **\$1.5545** per GBP [Hull §1.3, p. 6]. For 1, 3, and 6 months forward, it buys GBP at **\$1.5538**, **\$1.5533**, and **\$1.5526** per GBP, and sells GBP at **\$1.5543**, **\$1.5538**, and **\$1.5532** per GBP, respectively [Hull §1.3, p. 6].

**Worked Example 1: Payoffs on the £1 million 6-month long forward contract** [Hull §1.3, p. 7]:
- **Inputs:** Contract size = **£1 million**; delivery price \\(K = \mathbf{1.5532}\\) USD per GBP; total obligated payment = **\$1,553,200** [Hull §1.3, p. 7].
- **Case A — Spot exchange rate rises to \\(S_T = 1.6000\\) at the end of 6 months:**
  1. Per-pound payoff: \\(S_T - K = 1.6000 - 1.5532 = \mathbf{\$0.0468}\\) per £1 [Hull §1.3, p. 7].
  2. Total contract payoff: \\(\$1,600,000 - \$1,553,200 = \mathbf{\$46,800}\\) (the corporation buys £1 million at 1.5532 instead of 1.6000) [Hull §1.3, p. 7].
- **Case B — Spot exchange rate falls to \\(S_T = 1.5000\\) at the end of 6 months:**
  1. Per-pound payoff: \\(S_T - K = 1.5000 - 1.5532 = \mathbf{-\$0.0532}\\) per £1 [Hull §1.3, p. 7].
  2. Total contract value: negative value of **\$53,200** (the corporation pays **\$53,200** more than the market price for the sterling) [Hull §1.3, p. 7].

**Worked Example 2: Preview of Forward Prices and Spot Prices** [Hull §1.3, pp. 7–8]:
- **Inputs:** A stock pays no dividend and is worth **\$60**; you can borrow or lend money for **1 year** at **5%** [Hull §1.3, p. 7].
- **Fair 1-year forward price:** **\$60** grossed up at **5%** for **1 year** = **\$63** [Hull §1.3, p. 8].
- **If the forward price is \$67 (above \$63):** Borrow **\$60**, buy 1 share of the stock, and sell it forward for **\$67**; after paying off the loan, net a profit of **\$4** in 1 year [Hull §1.3, p. 8].
- **If the forward price is \$58 (below \$63):** An investor owning the stock sells it for **\$60**, enters a forward contract to buy it back for **\$58** in 1 year, and invests the proceeds at **5%** to earn **\$3**; the investor ends up **\$5** better off than if the stock were kept in the portfolio for the year [Hull §1.3, p. 8].

### 5. Terms, acronyms, symbols and units defined
- **Forward contract** — An OTC agreement to buy or sell an asset at a certain future time for a certain price — no unit [Hull §1.3, p. 6].
- **Spot contract** — An agreement to buy or sell an asset almost immediately — no unit [Hull §1.3, p. 6].
- **Long position** — The position of the party to a forward contract who agrees to buy the underlying asset on a specified future date for a specified price — no unit [Hull §1.3, p. 6].
- **Short position** — The position of the party to a forward contract who agrees to sell the underlying asset on a specified future date for a specified price — no unit [Hull §1.3, p. 6].
- **\\(K\\) (Delivery price)** — The specified price at which the asset will be bought or sold at maturity in a forward contract — currency per unit of asset (e.g., USD per GBP or \$) [Hull §1.3, p. 7].
- **\\(S_T\\)** — The spot price of the underlying asset at maturity of the contract — currency per unit of asset (e.g., USD per GBP or \$) [Hull §1.3, p. 7].
- **GBP / Sterling** — British pound sterling — currency (£) [Hull §1.3, p. 6].
- **USD** — US dollar — currency (\$) [Hull §1.3, p. 6].

### 6. Common misconception and correction
- **Misconception:** A forward contract gives the buyer the choice to walk away if the spot price at maturity is lower than the agreed delivery price, or requires an up-front fee to enter.
- **Correction:** Both sides of a forward contract make a **binding commitment**—so the payoff (\\(S_T - K\\) for long, \\(K - S_T\\) for short) can be positive or negative—and it costs **nothing** to enter into a forward contract [Hull §1.3, p. 7].

### 7. Connections
- **Backward:** Relies on Section 1.2's explanation of OTC markets, market makers, and bid/offer quotes [Hull §1.2, p. 3; §1.3, p. 6].
- **Forward:** Leads into Section 1.4 (futures contracts as the exchange-traded counterpart) [Hull §1.4, p. 8], Section 1.7 (hedging with forward contracts, ImportCo and ExportCo) [Hull §1.7, p. 11], Section 2.11 (detailed comparison of forward vs. futures contracts) [Hull §2.11, p. 43], Chapter 5 (formal no-arbitrage determination of forward and futures prices) [Hull §1.3, p. 7; §5, p. 104], and Chapter 7 (swaps as portfolios of forward contracts) [Hull §7, p. 152].

### 8. Retrieval check
1. **Question:** What is the payoff per unit of asset to a trader with a long forward position versus a short forward position, and why is the payoff equal to the trader's total gain or loss?
   **Answer:** The payoff per unit is \\(S_T - K\\) for a long position and \\(K - S_T\\) for a short position; because it costs nothing to enter into a forward contract, the payoff equals the trader's total gain or loss [Hull §1.3, p. 7].
2. **Question:** Using Table 1.1, if a US company agrees to buy £1 million 6 months forward at 1.5532 and the spot rate in 6 months turns out to be 1.5000, what is the value of the forward contract to the company?
   **Answer:** It has a negative value of **\$53,200** (or **−\$0.0532** per £1), because the company must pay \$1,553,200 instead of the \$1,500,000 market price [Hull §1.3, p. 7].

### 9. Sources and verification notes
- Pages used: Hull (9th ed.), Chapter 1, Section 1.3 (including Table 1.1 and Figure 1.2), printed pp. 6–8 (PDF pp. 29–31).
- Printed numbers copied verbatim:
  - `May 6, 2013`, `November 6, 2013`, `6` months, `£1 million` [Hull §1.3, pp. 6–7]
  - Table 1.1 quotes: Spot `1.5541` / `1.5545`; 1-month `1.5538` / `1.5543`; 3-month `1.5533` / `1.5538`; 6-month `1.5526` / `1.5532` [Hull §1.3, p. 6]
  - `$1.5532 million`, `$1,553,200`, `1.6000`, `$46,800`, `$1,600,000`, `1.5000`, `$53,200` [Hull §1.3, p. 7]
  - `K = 1.5532`, `S_T = 1.6000`, `$0.0468` per `£1`, `S_T = 1.5000`, `−$0.0532` per `£1` [Hull §1.3, p. 7]
  - `$60`, `1` year, `5%`, `$63`, `$67`, `$4`, `$58`, `$3`, `$5` (forward vs. spot price preview) [Hull §1.3, pp. 7–8]

---

## 1.4 Futures contracts

### 1. Likely beginner question or confusion
If a futures contract and a forward contract both obligate two parties to buy or sell an asset at a future date for a set price, why do both exist—and what makes a futures contract different?

### 2. Plain-language explanation
Like a forward contract, a **futures contract** is an agreement between two parties to buy or sell an asset at a certain time in the future for a certain price [Hull §1.4, p. 8]. Unlike forward contracts, however, futures contracts are normally traded on an **exchange** [Hull §1.4, p. 8].

Because the two parties to an exchange-traded contract do not necessarily know each other, the exchange does two essential things to make trading possible [Hull §1.4, p. 8]:
1. It specifies **standardized features** of the contract [Hull §1.4, p. 8].
2. It provides a mechanism that gives both parties a **guarantee that the contract will be honored** [Hull §1.4, p. 8].

The largest exchanges on which futures contracts are traded are the **Chicago Board of Trade (CBOT)** and the **Chicago Mercantile Exchange (CME)**, which have merged to form the **CME Group** [Hull §1.4, p. 8]. Across these and other exchanges worldwide, futures trade on a very wide range of **commodities** (such as pork bellies, live cattle, sugar, wool, lumber, copper, aluminum, gold, and tin) and **financial assets** (such as stock indices, currencies, and Treasury bonds) [Hull §1.4, p. 8]. Futures prices are determined in the same way as other market prices—by the **laws of supply and demand**: if more traders want to go **long** than go **short**, the price goes up; if more want to go **short** than go **long**, the price goes down [Hull §1.4, p. 8].

### 3. Concrete intuitive example
Suppose that on **September 1**, the **December** futures price of **gold** is quoted in the financial press as **\$1,380** [Hull §1.4, p. 8]. This **\$1,380** quote is the price (exclusive of commissions) at which traders can agree to buy or sell gold for December delivery [Hull §1.4, p. 8]. Just like any other market price, it moves with supply and demand—rising if more traders want to take long positions (buy) than short positions (sell), and falling if more traders want to take short positions than long positions [Hull §1.4, p. 8].

### 4. Step-by-step mechanics, formulas and calculations
Numbered equations and worked calculations: `NOT IN SOURCE` (Section 1.4 is a short conceptual introduction; detailed mechanics are covered in Chapter 2) [Hull §1.4, p. 8].

**Core exchange-traded futures mechanism:**
1. **Standardization:** The exchange defines standardized contract terms so strangers can trade a uniform contract [Hull §1.4, p. 8].
2. **Supply-and-demand pricing:** Traders submit orders to go long or short; the quoted futures price (exclusive of commissions) rises when long demand exceeds short supply and falls when short supply exceeds long demand [Hull §1.4, p. 8].
3. **Performance guarantee:** The exchange provides a guarantee mechanism so neither side has to know or trust the other party [Hull §1.4, p. 8] (implemented via margin requirements, daily settlement, and the exchange clearing house, as detailed in Chapter 2 [Hull §1.4, p. 8]).

### 5. Terms, acronyms, symbols and units defined
- **Futures contract** — An agreement between two parties, normally traded on an exchange with standardized features and a performance guarantee, to buy or sell an asset at a certain time in the future for a certain price — no unit [Hull §1.4, p. 8].
- **CBOT (Chicago Board of Trade)** — One of the largest futures exchanges; merged with CME to form the CME Group — no unit [Hull §1.4, p. 8].
- **CME (Chicago Mercantile Exchange)** — One of the largest futures exchanges; merged with CBOT to form the CME Group — no unit [Hull §1.4, p. 8].
- **CME Group** — The merged entity formed by CBOT and CME — no unit [Hull §1.4, p. 8].
- **Long (position)** — Position of a trader agreeing to buy the underlying asset under a futures contract — no unit [Hull §1.4, p. 8].
- **Short (position)** — Position of a trader agreeing to sell the underlying asset under a futures contract — no unit [Hull §1.4, p. 8].

### 6. Common misconception and correction
- **Misconception:** Futures prices are set by the exchange, or futures contracts serve a completely different economic obligation than forward contracts.
- **Correction:** Like a forward contract, a futures contract obligates two parties to buy or sell an asset at a future time for a certain price; what differs is that futures trade on an exchange with standardized terms and a performance guarantee, and futures prices are determined by supply and demand [Hull §1.4, p. 8].

### 7. Connections
- **Backward:** Builds on Section 1.1 (derivatives exchanges, CBOT, CME Group, clearing house) [Hull §1.1, pp. 2–3] and Section 1.3 (forward contracts as the OTC counterpart) [Hull §1.3, pp. 6–8].
- **Forward:** Section 1.4 explicitly points to Chapter 2 for margin requirements, daily settlement procedures, delivery procedures, bid–offer spreads, and the exchange clearing house [Hull §1.4, p. 8]; futures are also used in Section 1.8 (speculation using futures) [Hull §1.8, p. 14], Chapter 3 (hedging strategies using futures) [Hull §3, p. 49], Chapter 5 (determination of forward and futures prices) [Hull §5, p. 104], and Chapter 6 (interest rate futures) [Hull §6].

### 8. Retrieval check
1. **Question:** What two things does a futures exchange provide so that strangers can trade futures contracts with each other?
   **Answer:** The exchange specifies **standardized features** of the contract and provides a **guarantee that the contract will be honored** [Hull §1.4, p. 8].
2. **Question:** If more traders want to take long positions in a futures contract than short positions, what happens to the futures price?
   **Answer:** The futures price goes up, because futures prices are determined by the laws of supply and demand [Hull §1.4, p. 8].

### 9. Sources and verification notes
- Pages used: Hull (9th ed.), Chapter 1, Section 1.4, printed p. 8 (PDF p. 31).
- Printed numbers copied verbatim:
  - `September 1`, `December`, `$1,380` (gold futures price quote example) [Hull §1.4, p. 8].

## 1.5 Options

### 1. Likely beginner question or confusion
How is an option different from a forward or futures contract—if both involve a future date and a set price, why do you have to pay money up front to buy an option, and does "American" vs. "European" mean where the option is traded?

### 2. Plain-language explanation
An **option** is a derivative traded both on **exchanges** and in the **over-the-counter (OTC) market** [Hull §1.5, p. 8]. Unlike a forward or futures contract—which *obligates* the holder to buy or sell the underlying asset—an option gives the holder the **right**, but **not the obligation**, to buy or sell [Hull §1.5, pp. 8–9]. Because the holder gets this flexibility without being forced to act if prices move unfavorably, there is an up-front cost to acquire an option (whereas entering a forward or futures contract costs nothing) [Hull §1.5, p. 9].

There are two basic types of options [Hull §1.5, p. 8]:
- A **call option** gives the holder the right to **buy** the underlying asset by a certain date for a certain price [Hull §1.5, p. 8].
- A **put option** gives the holder the right to **sell** the underlying asset by a certain date for a certain price [Hull §1.5, p. 8].

The fixed price written into the contract is called the **exercise price** or **strike price**, and the date in the contract is called the **expiration date** or **maturity** [Hull §1.5, p. 8]. Options also come in two exercise styles that have **nothing to do with geographic location** [Hull §1.5, p. 8 & fn. 3]:
- **American options** can be exercised at *any time* up to the expiration date [Hull §1.5, p. 8]. Most exchange-traded options are American (even on North American exchanges, though some options on North American exchanges are European) [Hull §1.5, p. 8 & fn. 3].
- **European options** can be exercised *only on the expiration date itself* [Hull §1.5, p. 8]. They are generally easier to analyze, and properties of American options are often deduced from their European counterparts [Hull §1.5, p. 8].

In the exchange-traded equity option market (led worldwide by the **Chicago Board Options Exchange, CBOE**), one contract is usually an agreement to buy or sell **100 shares** [Hull §1.5, pp. 8–9]. Every option trade has a buyer and a seller, giving four types of participants: buyers of calls, sellers of calls, buyers of puts, and sellers of puts [Hull §1.5, pp. 10–11]. Buyers hold **long positions**, sellers hold **short positions**, and selling an option is also called **writing the option** [Hull §1.5, p. 11].

### 3. Concrete intuitive example
Suppose on **May 8, 2013**, Google (ticker symbol: **GOOG**) is trading on the stock market at a bid of **\$871.23** and an offer of **\$871.37** [Hull §1.5, p. 9]. An investor who thinks Google's stock price will rise instructs a broker to buy **one December call option contract** on Google with a strike price of **\$880** [Hull §1.5, p. 10].

From Table 1.2, the offer price for this option is **\$56.30** per share [Hull §1.5, pp. 9–10]. Because one US equity option contract covers **100 shares**, the investor pays **\$5,630** up front to obtain the right to buy 100 Google shares at **\$880** each by **December 21, 2013** [Hull §1.5, pp. 9–10]:
- If Google never rises above **\$880** by December 21, 2013, the investor simply does not exercise the right to buy, and loses the **\$5,630** paid up front [Hull §1.5, p. 10].
- If Google surges so that the stock's bid price is **\$1,000**, the investor exercises the call to buy 100 shares at **\$880** and immediately sells them at **\$1,000**, earning **\$12,000**—or **\$6,370** in net profit after subtracting the **\$5,630** initial cost (ignoring commissions and discounting) [Hull §1.5, p. 10 & fns. 4–5].

### 4. Step-by-step mechanics, formulas and calculations
Numbered equations: `NOT IN SOURCE` (Section 1.5 introduces option payoffs through worked numerical examples; formal algebraic payoff formulas appear in Chapter 10) [Hull §1.5, pp. 8–11; §10.2] [13–23, 93–94].

**Table 1.2: Prices of call options on Google, May 8, 2013, from quotes provided by CBOE; stock price: bid \$871.23, offer \$871.37** [Hull §1.5, p. 9]:

| Strike price (\$) | June 2013 Bid | June 2013 Offer | September 2013 Bid | September 2013 Offer | December 2013 Bid | December 2013 Offer |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 820 | 56.00 | 57.50 | 76.00 | 77.80 | 88.00 | 90.30 |
| 840 | 39.50 | 40.70 | 62.90 | 63.90 | 75.70 | 78.00 |
| 860 | 25.70 | 26.50 | 51.20 | 52.30 | 65.10 | 66.40 |
| 880 | 15.00 | 15.60 | 41.00 | 41.60 | 55.00 | 56.30 |
| 900 | 7.90 | 8.40 | 32.10 | 32.80 | 45.90 | 47.20 |
| 920 | n.a. | n.a. | 24.80 | 25.60 | 37.90 | 39.40 |

**Table 1.3: Prices of put options on Google, May 8, 2013, from quotes provided by CBOE; stock price: bid \$871.23, offer \$871.37** [Hull §1.5, p. 9]:

| Strike price (\$) | June 2013 Bid | June 2013 Offer | September 2013 Bid | September 2013 Offer | December 2013 Bid | December 2013 Offer |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 820 | 5.00 | 5.50 | 24.20 | 24.90 | 36.20 | 37.50 |
| 840 | 8.40 | 8.90 | 31.00 | 31.80 | 43.90 | 45.10 |
| 860 | 14.30 | 14.80 | 39.20 | 40.10 | 52.60 | 53.90 |
| 880 | 23.40 | 24.40 | 48.80 | 49.80 | 62.40 | 63.70 |
| 900 | 36.20 | 37.30 | 59.20 | 60.90 | 73.40 | 75.00 |
| 920 | n.a. | n.a. | 71.60 | 73.50 | 85.50 | 87.40 |

*Expiration dates for Tables 1.2 and 1.3:* June options expire **June 22, 2013**; September options expire **September 21, 2013**; December options expire **December 21, 2013** [Hull §1.5, p. 9].

*Key price properties visible in Tables 1.2 and 1.3:*
- Call option prices **decrease** as the strike price increases [Hull §1.5, p. 10].
- Put option prices **increase** as the strike price increases [Hull §1.5, p. 10].
- Both call and put options tend to become **more valuable** as time to maturity increases [Hull §1.5, p. 10].

**Worked Example 1: Buying one December \$880 Google call option contract** [Hull §1.5, p. 10]:
- **Inputs:** Strike price = **\$880**; December call offer price = **\$56.30** per share; contract size = **100** shares; expiration = **December 21, 2013** [Hull §1.5, pp. 9–10].
- **Step 1 (Initial cost):** \\(100 \times \$56.30 = \mathbf{\$5,630}\\) remitted to the exchange through the broker and passed to the seller [Hull §1.5, p. 10].
- **Step 2 (Outcome if stock price does not rise above \$880 by Dec. 21, 2013):** Option is not exercised; investor loses **\$5,630** (ignoring commissions) [Hull §1.5, p. 10 & fn. 4].
- **Step 3 (Outcome if option is exercised when stock bid price is \$1,000):**
  - Gross exercise gain: \\(100 \times (\$1,000 - \$880) = \mathbf{\$12,000}\\) [Hull §1.5, p. 10].
  - Net profit (ignoring commissions and discounting): \\(\$12,000 - \$5,630 = \mathbf{\$6,370}\\) [Hull §1.5, p. 10 & fns. 4–5].

**Worked Example 2: Selling (writing) one September \$840 Google put option contract** [Hull §1.5, p. 10]:
- **Inputs:** Strike price = **\$840**; September put bid price = **\$31.00** per share; contract size = **100** shares [Hull §1.5, pp. 9–10].
- **Step 1 (Immediate cash inflow):** \\(100 \times \$31.00 = \mathbf{\$3,100}\\) [Hull §1.5, p. 10].
- **Step 2 (Outcome if stock price stays above \$840):** Option is not exercised; investor makes a profit of **\$3,100** [Hull §1.5, p. 10].
- **Step 3 (Outcome if stock price falls and option is exercised at \$800):**
  - Gross exercise loss (forced to buy 100 shares at \$840 when worth \$800): \\(100 \times (\$840 - \$800) = \mathbf{\$4,000}\\) [Hull §1.5, p. 10].
  - Net loss after initial cash received: \\(\$4,000 - \$3,100 = \mathbf{\$900}\\) [Hull §1.5, p. 10].

*(Note: Figure 1.3 plots the net profit from both trades assuming for simplicity that the options are European, exercised only at maturity [Hull §1.5, pp. 10–11].)*

### 5. Terms, acronyms, symbols and units defined
- **Call option** — Contract giving the holder the right to buy the underlying asset by a certain date for a certain price — no unit [Hull §1.5, p. 8].
- **Put option** — Contract giving the holder the right to sell the underlying asset by a certain date for a certain price — no unit [Hull §1.5, p. 8].
- **Exercise price / Strike price** — The specified price in an option contract at which the underlying asset may be bought or sold — currency (e.g., \$ per share) [Hull §1.5, p. 8].
- **Expiration date / Maturity** — The date specified in an option contract — date [Hull §1.5, p. 8].
- **American option** — An option that can be exercised at any time up to the expiration date — no unit [Hull §1.5, p. 8].
- **European option** — An option that can be exercised only on the expiration date itself — no unit [Hull §1.5, p. 8].
- **CBOE (Chicago Board Options Exchange)** — The largest exchange in the world for trading stock options — no unit [Hull §1.5, p. 9].
- **GOOG** — Ticker symbol for Google — no unit [Hull §1.5, p. 9].
- **Long position (options)** — Position of an option buyer — no unit [Hull §1.5, p. 11].
- **Short position (options)** — Position of an option seller — no unit [Hull §1.5, p. 11].
- **Writing the option** — Selling an option — no unit [Hull §1.5, p. 11].

### 6. Common misconception and correction
- **Misconception:** "American options" trade only in America, and "European options" trade only in Europe.
- **Correction:** The terms *American* and *European* describe **when** the option can be exercised (any time up to expiration vs. only on the expiration date), not geographic location; some options trading on North American exchanges are European [Hull §1.5, p. 8 & fn. 3].

### 7. Connections
- **Backward:** Contrasts with Sections 1.3 and 1.4 (forwards and futures, which obligate the holder and cost nothing to enter) [Hull §1.3–1.4, pp. 6–8; §1.5, p. 9], and builds on Section 1.1's introduction of the CBOE [Hull §1.1, p. 2].
- **Forward:** Used in Section 1.7 (hedging with options) [Hull §1.7, p. 13], Section 1.8 (speculation with options) [Hull §1.8, pp. 15–16], Chapter 10 (mechanics of options markets, contract specifications, and payoff formulas) [Hull §10, p. 213], Chapter 11 (option price properties and put–call parity) [Hull §1.5, p. 10; §11, p. 234], Chapter 12 (option trading strategies) [Hull §12], and Chapters 13–15 (option valuation via binomial trees and Black–Scholes–Merton) [Hull §13–15].

### 8. Retrieval check
1. **Question:** What is the fundamental difference between holding an option and holding a forward or futures contract?
   **Answer:** An option gives the holder the **right** to buy or sell without any obligation to exercise, and requires an up-front cost to acquire, whereas a forward or futures contract **obligates** the holder to buy or sell and costs nothing to enter [Hull §1.5, pp. 8–9].
2. **Question:** In Table 1.2 and Table 1.3, how do call prices and put prices change as the strike price increases?
   **Answer:** Call option prices **decrease** as the strike price increases, while put option prices **increase** as the strike price increases [Hull §1.5, p. 10].

### 9. Sources and verification notes
- Pages used: Hull (9th ed.), Chapter 1, Section 1.5 (including Tables 1.2 and 1.3 and Figure 1.3), printed pp. 8–11 [13–23] (PDF pp. 31–34).
- Printed numbers copied verbatim:
  - `100` shares per US equity option contract [Hull §1.5, pp. 8, 10]
  - `May 8, 2013`, bid `$871.23`, offer `$871.37` [Hull §1.5, p. 9]
  - Strike prices `$820`, `$840`, `$860`, `$880`, `$900`, `$920` [Hull §1.5, p. 9]
  - Expiration dates `June 22, 2013`, `September 21, 2013`, `December 21, 2013` [Hull §1.5, p. 9]
  - Table 1.2 & Table 1.3 quotes (all bid/offer numbers copied verbatim) [Hull §1.5, p. 9]
  - Call example: `$56.30`, `$5,630`, `$880`, `$1,000`, `$12,000`, `$6,370` [Hull §1.5, p. 10]
  - Put example: `$840`, `$31.00`, `$3,100`, `$800`, `$4,000`, `$900` [Hull §1.5, p. 10]

---

## 1.6 Types of traders

### 1. Likely beginner question or confusion
When I want to buy a futures contract or an option, who is actually on the other side of my trade—and why are there always enough buyers and sellers for these markets to work?

### 2. Plain-language explanation
Derivatives markets have been outstandingly successful primarily because they attract many different types of traders and therefore have **a great deal of liquidity** [Hull §1.6, p. 11]. In practice, when an investor wants to take one side of a contract, there is usually no problem finding someone prepared to take the other side [Hull §1.6, p. 11].

Hull classifies derivatives traders into **three broad categories** based on *why* they trade [Hull §1.6, p. 11]:
1. **Hedgers:** Use derivatives to **reduce the risk** they face from potential future movements in a market variable [Hull §1.6, p. 11].
2. **Speculators:** Use derivatives to **bet on the future direction** of a market variable [Hull §1.6, p. 11].
3. **Arbitrageurs:** Take **offsetting positions in two or more instruments** to **lock in a profit** [Hull §1.6, p. 11].

Large investment vehicles called **hedge funds** have become major users of derivatives for **all three purposes**—hedging, speculation, and arbitrage [Hull §1.6, p. 11]. Unlike mutual funds (which must allow share redemptions at any time, disclose investment policies, and limit leverage), hedge funds accept capital only from financially sophisticated individuals, do not publicly offer their securities, and face far fewer regulatory restrictions—giving them freedom to run sophisticated, unconventional, and proprietary strategies [Hull §1.6, pp. 11–12].

### 3. Concrete intuitive example
Consider **hedge funds** as described in Business Snapshot 1.3 [Hull §1.6, pp. 11–12] [26–28]. A hedge fund manager often uses derivatives to set up a speculative or arbitrage position, and then follows a three-step risk routine: (1) evaluate the risks to which the fund is exposed, (2) decide which risks are acceptable and which will be hedged, and (3) devise strategies (usually involving derivatives) to hedge the unacceptable risks [Hull §1.6, p. 12].

For instance, a **Convertible Arbitrage** hedge fund takes a long position in a convertible bond it believes is undervalued while simultaneously managing a short position in the underlying equity, whereas a **Long/Short Equities** fund buys undervalued securities and shorts overvalued ones so that its exposure to the overall market direction is small [Hull §1.6, p. 12]. Globally, about **\$2 trillion** is invested in hedge funds, with managers typically charging performance-linked fees of **1 to 2%** of the amount invested plus **20%** of the profits [Hull §1.6, p. 11].

### 4. Step-by-step mechanics, formulas and calculations
Numbered equations and worked calculations: `NOT IN SOURCE` (Section 1.6 is a short conceptual overview introducing the three trader categories and Business Snapshot 1.3) [Hull §1.6, pp. 11–12] [23–28].

**Summary of the three trader categories:**
- **Hedgers:** Reduce risk from future market-variable movements [Hull §1.6, p. 11].
- **Speculators:** Bet on future direction of a market variable [Hull §1.6, p. 11].
- **Arbitrageurs:** Enter offsetting positions in two or more instruments to lock in a profit [Hull §1.6, p. 11].

### 5. Terms, acronyms, symbols and units defined
- **Liquidity** — Market depth/ease of finding a counterparty when an investor wants to take one side of a contract — no unit [Hull §1.6, p. 11].
- **Hedgers** — Traders who use derivatives to reduce the risk they face from potential future movements in a market variable — no unit [Hull §1.6, p. 11].
- **Speculators** — Traders who use derivatives to bet on the future direction of a market variable — no unit [Hull §1.6, p. 11].
- **Arbitrageurs** — Traders who take offsetting positions in two or more instruments to lock in a profit — no unit [Hull §1.6, p. 11].
- **Hedge funds** — Investment funds accepting capital only from financially sophisticated individuals, relatively free of mutual-fund regulations, that use derivatives for hedging, speculation, and arbitrage — no unit [Hull §1.6, p. 11].
- **Funds of funds** — Funds set up to invest in a portfolio of hedge funds — no unit [Hull §1.6, p. 11].

### 6. Common misconception and correction
- **Misconception:** Because they are called *hedge* funds, hedge funds only use derivatives to hedge (reduce risk).
- **Correction:** Hedge funds are major users of derivatives for **all three** purposes—**hedging, speculation, and arbitrage**—and often use derivatives first to set up a speculative or arbitrage position before hedging away only the risks they consider unacceptable [Hull §1.6, pp. 11–12].

### 7. Connections
- **Backward:** Builds on Sections 1.1–1.5, which introduced the markets (exchange-traded and OTC) and instruments (forwards, futures, and options) that these traders use [Hull §1.1–1.5, pp. 2–11].
- **Forward:** Directly introduces Section 1.7 (Hedgers) [Hull §1.7, p. 11], Section 1.8 (Speculators) [Hull §1.8, p. 14], Section 1.9 (Arbitrageurs) [Hull §1.9, p. 16], Section 1.10 (Dangers when traders switch roles) [Hull §1.10, p. 17], and Section 2.8 (which further classifies speculators as scalpers, day traders, and position traders) [Hull §2.8, p. 39].

### 8. Retrieval check
1. **Question:** What are the three broad categories of derivatives traders, and what is the primary goal of each?
   **Answer:** **Hedgers** (reduce risk from future market-variable movements), **speculators** (bet on the future direction of a market variable), and **arbitrageurs** (take offsetting positions in two or more instruments to lock in a profit) [Hull §1.6, p. 11].
2. **Question:** How do hedge funds differ from mutual funds in regulation and fee structure?
   **Answer:** Hedge funds accept funds only from financially sophisticated individuals and are relatively free of mutual-fund rules (on daily redemptions, policy disclosure, and leverage limits), and their fees are typically **1 to 2%** of assets invested plus **20%** of profits [Hull §1.6, p. 11].

### 9. Sources and verification notes
- Pages used: Hull (9th ed.), Chapter 1, Section 1.6 (including Business Snapshot 1.3), printed pp. 11–12 [23–28] (PDF p. 34).
- Printed numbers copied verbatim:
  - `1 to 2%` of the amount invested plus `20%` of the profits (typical hedge fund fees) [Hull §1.6, p. 11]
  - `$2 trillion` (about \$2 trillion invested in hedge funds worldwide) [Hull §1.6, p. 11]

## 1.7 Hedgers

### 1. Likely beginner question or confusion
If a company hedges a future foreign-currency payment and the exchange rate moves in a direction that makes the unhedged outcome cheaper, did the hedge fail—and how is hedging with a forward contract different from hedging with an option?

### 2. Plain-language explanation
**Hedgers** use derivatives to reduce the risk they face from potential future movements in a market variable [Hull §1.6, p. 11]. In Section 1.7, Hull illustrates two ways to hedge: using **forward contracts** and using **options** [Hull §1.7, p. 11].

When a company uses a **forward contract** to hedge, it locks in a fixed exchange rate (or asset price) today for a future transaction [Hull §1.7, pp. 11–12]. Doing so eliminates uncertainty, **but there is no guarantee that the outcome with hedging will be better than the outcome without hedging** [Hull §1.7, pp. 12–13]. Depending on which way the market moves, an unhedged company might end up paying less (or receiving more) than a hedged company [Hull §1.7, p. 12]. The purpose of hedging is simply to **reduce risk**, not to beat the market [Hull §1.7, p. 13].

**Options** work differently [Hull §1.7, pp. 13–14]. Instead of locking in a single fixed price, buying a **put option** on an asset you own guarantees a *minimum* selling price (protecting you if the price falls) while still letting you benefit if the price rises [Hull §1.7, pp. 13–14] [20–22]. That asymmetry makes an option hedge work like **insurance**—and unlike a forward contract (which costs nothing to enter), an option requires an **up-front fee** [Hull §1.7, p. 14].

### 3. Concrete intuitive example
- **Hedging with a forward contract (ImportCo and ExportCo):** On **May 6, 2013**, US-based **ImportCo** knows it must pay **£10 million** on **August 6, 2013**, for goods bought from a British supplier [Hull §1.7, p. 11]. Using Table 1.1's 3-month forward offer rate of **1.5538**, ImportCo buys £10 million forward and locks in a payment of **\$15,538,000** [Hull §1.7, pp. 11–12]. On the same day, US-based **ExportCo** knows it will receive **£30 million** in **3 months** and sells £30 million in the 3-month forward market at the bid rate of **1.5533**, locking in **\$46,599,000** [Hull §1.7, p. 12].
- **Hedging with options (stockholder buying puts):** In May, an investor owns **1,000 shares** of a company currently trading at **\$28** per share and wants protection against a price drop over the next **2 months** [Hull §1.7, p. 13]. By buying **ten July put option contracts** with a **\$27.50** strike price at **\$1** per share (**\$1,000** total cost), the investor guarantees the shares can be sold for at least **\$27.50** each (**\$27,500** total, or **\$26,500** net of the option cost), while keeping full upside if the stock stays above **\$27.50** [Hull §1.7, pp. 13–14].

### 4. Step-by-step mechanics, formulas and calculations
Numbered equations: `NOT IN SOURCE` (Section 1.7 presents worked numerical examples and Figure 1.4 without numbered equations) [Hull §1.7, pp. 11–14] [16–22].

**Worked Example 1: ImportCo and ExportCo (Hedging Using Forward Contracts)** [Hull §1.7, pp. 11–13]:
- **ImportCo inputs:** Date = **May 6, 2013**; obligation = pay **£10 million** on **August 6, 2013**; 3-month forward offer quote (from Table 1.1) = **1.5538** USD per GBP [Hull §1.7, pp. 11–12].
  - **Hedged payment:** \\(£10,000,000 \times 1.5538 = \mathbf{\$15,538,000}\\) [Hull §1.7, p. 12].
  - **Unhedged outcome if exchange rate on August 24 is 1.4000** (`CHECK:` printed text says `August 24` here, whereas p. 11 states ImportCo must pay on `August 6, 2013` [Hull §1.7, pp. 11–12]): \\(£10,000,000 \times 1.4000 = \mathbf{\$14,000,000}\\), which is less than **\$15,538,000** (company would have done better unhedged) [Hull §1.7, p. 12].
  - **Unhedged outcome if exchange rate is 1.6000:** \\(£10,000,000 \times 1.6000 = \mathbf{\$16,000,000}\\), so the company will wish it had hedged [Hull §1.7, p. 12].
- **ExportCo inputs:** Date = **May 6, 2013**; receipt = **£30 million** in **3 months**; 3-month forward bid quote (from Table 1.1) = **1.5533** USD per GBP [Hull §1.7, p. 12].
  - **Hedged receipt:** \\(£30,000,000 \times 1.5533 = \mathbf{\$46,599,000}\\) [Hull §1.7, p. 12].
  - **Unhedged comparison:** If the August exchange rate is **less than 1.5533**, ExportCo will wish it had hedged; if it is **greater than 1.5533**, ExportCo will be pleased it did not hedge [Hull §1.7, p. 12].

**Worked Example 2: Protective Put Strategy (Hedging Using Options)** [Hull §1.7, pp. 13–14]:
- **Inputs:** Stock holding = **1,000** shares; current share price = **\$28** per share; horizon = **2 months** (May to July); hedge = **ten** July put option contracts (100 shares each) with strike price **\$27.50**; quoted put price = **\$1** [Hull §1.7, p. 13].
- **Step 1 (Cost per contract):** \\(100 \times \$1 = \mathbf{\$100}\\) [Hull §1.7, p. 13].
- **Step 2 (Total hedging cost):** \\(10 \times \$100 = \mathbf{\$1,000}\\) [Hull §1.7, p. 13].
- **Step 3 (If stock price falls below \$27.50):** Options are exercised; gross amount realized = \\(1,000 \times \$27.50 = \mathbf{\$27,500}\\); net amount realized after subtracting the **\$1,000** option cost = **\$26,500** [Hull §1.7, p. 13].
- **Step 4 (If stock price stays above \$27.50):** Options are not exercised and expire worthless; gross value of holding is always above **\$27,500** (or above **\$26,500** after taking the **\$1,000** option cost into account), as plotted in Figure 1.4 [Hull §1.7, pp. 13–14].

### 5. Terms, acronyms, symbols and units defined
- **Hedging** — Using derivatives to reduce the risk faced from potential future movements in a market variable — no unit [Hull §1.6–1.7, pp. 11, 13].
- **Forward hedge** — Hedging strategy using forward contracts to neutralize risk by fixing the price that the hedger will pay or receive for the underlying asset — no unit [Hull §1.7, pp. 11, 14].
- **Option hedge** — Hedging strategy using option contracts as insurance against adverse future price movements while preserving the ability to benefit from favorable movements, at the cost of an up-front fee — no unit [Hull §1.7, pp. 13–14].

### 6. Common misconception and correction
- **Misconception:** A hedge is only successful if the hedged outcome ends up making more money (or costing less) than leaving the position unhedged.
- **Correction:** The purpose of hedging is to **reduce risk**, and there is no guarantee that the outcome with hedging will be better than the outcome without hedging [Hull §1.7, p. 13].

### 7. Connections
- **Backward:** Builds on Section 1.3 (forward contracts and Table 1.1 exchange-rate quotes) [Hull §1.3, pp. 6–7; §1.7, p. 11], Section 1.5 (put options and 100-share contract size) [Hull §1.5, pp. 8–10; §1.7, p. 13], and Section 1.6 (hedgers as one of the three trader types) [Hull §1.6, p. 11].
- **Forward:** Expanded in Chapter 3 (hedging strategies using futures, short and long hedges, and basis risk) [Hull §3, p. 49] [64–66], Chapter 12 (the protective put strategy) [Hull §12.2, p. 256], and Chapter 17 (hedging foreign-exchange exposure with currency options, including Problem 1.40) [Hull §1, p. 21; §17.2, p. 367].

### 8. Retrieval check
1. **Question:** What is the fundamental difference between hedging with a forward contract and hedging with an option?
   **Answer:** A forward contract **neutralizes risk** by fixing the price the hedger will pay or receive (with no up-front cost), whereas an option provides **insurance**—protecting against adverse price movements while allowing the hedger to benefit from favorable movements—in exchange for an up-front fee [Hull §1.7, p. 14].
2. **Question:** In the ImportCo example, if the August exchange rate turns out to be 1.4000 instead of the 1.5538 forward rate, how much does ImportCo pay under the hedge versus unhedged?
   **Answer:** Under the forward hedge, ImportCo pays **\$15,538,000**; unhedged at 1.4000, the £10 million would cost **\$14,000,000** [Hull §1.7, p. 12].

### 9. Sources and verification notes
- Pages used: Hull (9th ed.), Chapter 1, Section 1.7 (including Figure 1.4), printed pp. 11–14 [16–22] (PDF pp. 34–37).
- Printed numbers copied verbatim:
  - ImportCo: `May 6, 2013`, `£10 million`, `August 6, 2013`, `3-month` forward market, `1.5538`, `$15,538,000` [Hull §1.7, pp. 11–12].
  - ExportCo: `May 6, 2013`, `£30 million`, `3` months, `1.5533`, `$46,599,000` [Hull §1.7, p. 12].
  - Unhedged comparison: `1.4000`, `August 24` (`CHECK:` inconsistent with `August 6, 2013` on p. 11), `$14,000,000`, `1.6000`, `$16,000,000` [Hull §1.7, p. 12].
  - Options hedge: `1,000` shares, `$28` per share, `2` months, `ten` July put option contracts, `$27.50`, `$1`, `100 × $1 = $100`, `10 × $100 = $1,000`, `$27,500`, `$26,500` [Hull §1.7, pp. 13–14].

---

## 1.8 Speculators

### 1. Likely beginner question or confusion
Why would a speculator use futures or options instead of just buying the currency or stock directly—and how do the risks compare between speculating with futures versus buying options?

### 2. Plain-language explanation
Whereas hedgers want to avoid exposure to adverse price movements, **speculators** wish to take a position in the market—betting either that an asset's price will go up or that it will go down [Hull §1.8, p. 14].

The key reason speculators use both **futures** and **options** is **leverage**: with a relatively small initial outlay, a speculator can take a much larger market position and magnify the financial consequences [Hull §1.8, pp. 15–16].
- With **futures**, the speculator does not pay the full value of the underlying asset up front; instead, the speculator deposits a much smaller sum into a **margin account** [Hull §1.8, p. 15].
- With **buying call options**, the speculator can control many more shares for the same dollar investment than by buying the stock outright—so good outcomes become *very* good, while bad outcomes result in losing the whole initial investment [Hull §1.8, pp. 15–16] [400–403].

There is, however, a crucial risk difference between the two instruments for speculators: **when a speculator uses futures, both the potential loss and the potential gain are very large; when options are bought, no matter how bad things get, the speculator's loss is limited to the amount paid for the options** [Hull §1.8, p. 16].

### 3. Concrete intuitive example
- **Speculating with futures (Table 1.4):** In February, a US speculator expects the British pound to strengthen over the next **2 months** and wants to back that hunch for **£250,000** [Hull §1.8, p. 14]. Buying **£250,000** in the spot market at **1.5470** requires **\$386,750** up front [Hull §1.8, pp. 14–15]. Taking a long position in **four CME April futures contracts** (each on **£62,500**) at a futures price of **1.5410** gives the same **£250,000** exposure for only **\$20,000** in initial margin (**\$5,000** per contract) [Hull §1.8, pp. 14–15].
- **Speculating with options (Table 1.5):** In October, a speculator has **\$2,000** to invest and expects a **\$20** stock to rise over the next **2 months** [Hull §1.8, p. 15]. The speculator can either buy **100 shares** or buy **2,000 call options** (**20** contracts) with a **\$22.50** strike price at **\$1** each [Hull §1.8, p. 15]. If the stock rises to **\$27** by December, the stock trade earns **\$700**, while the options trade earns **\$7,000**—**10 times** more profit; if the stock falls to **\$15**, the stock trade loses **\$500**, while the options expire worthless for a **\$2,000** loss [Hull §1.8, pp. 15–16] [401–403].

### 4. Step-by-step mechanics, formulas and calculations
Numbered equations: `NOT IN SOURCE` (Section 1.8 uses arithmetic profit/loss calculations and Tables 1.4 and 1.5) [Hull §1.8, pp. 14–16] [23, 24, 400–403].

**Worked Example 1: Speculation Using Futures vs. Spot (Table 1.4)** [Hull §1.8, pp. 14–15]:
- **Inputs:** Exposure = **£250,000** (4 CME April futures contracts × **£62,500** per contract); February spot rate = **1.5470** USD/GBP; April futures price = **1.5410** USD/GBP; initial margin = **\$5,000** per contract (**\$20,000** total) [Hull §1.8, pp. 14–15]. *(Note: Calculations exclude interest earned or paid [Hull §1.8, p. 15].)*
- **Initial investment:**
  - Spot alternative: \\(250,000 \times \$1.5470 = \mathbf{\$386,750}\\) [Hull §1.8, p. 15].
  - Futures alternative: \\(4 \times \$5,000 = \mathbf{\$20,000}\\) initial margin [Hull §1.8, p. 15].
- **If April spot exchange rate = 1.6000 USD/GBP:**
  - Spot profit: \\((1.6000 - 1.5470) \times 250,000 = \mathbf{\$13,250}\\) [Hull §1.8, p. 14].
  - Futures profit: \\((1.6000 - 1.5410) \times 250,000 = \mathbf{\$14,750}\\) [Hull §1.8, p. 14].
- **If April spot exchange rate = 1.5000 USD/GBP:**
  - Spot loss: \\((1.5470 - 1.5000) \times 250,000 = \mathbf{\$11,750}\\) (i.e., **−\$11,750**) [Hull §1.8, pp. 14–15].
  - Futures loss: \\((1.5410 - 1.5000) \times 250,000 = \mathbf{\$10,250}\\) (i.e., **−\$10,250**) [Hull §1.8, pp. 14–15].

**Table 1.4: Speculation using spot and futures contracts (One futures contract is on £62,500; initial margin on four futures contracts = \$20,000)** [Hull §1.8, p. 15]:

| Possible trades | Buy £250,000 (Spot price = 1.5470) | Buy 4 futures contracts (Futures price = 1.5410) |
| :--- | :---: | :---: |
| Investment | \$386,750 | \$20,000 |
| Profit if April spot = 1.6000 | \$13,250 | \$14,750 |
| Profit if April spot = 1.5000 | −\$11,750 | −\$10,250 |

**Worked Example 2: Speculation Using Options vs. Shares (Table 1.5)** [Hull §1.8, pp. 15–16] [400–403]:
- **Inputs:** Investment = **\$2,000**; October stock price = **\$20**; 2-month call option strike price = **\$22.50**; call option price = **\$1**; alternatives = buy **100** shares vs. buy **2,000** call options (**20** contracts) [Hull §1.8, p. 15].
- **If December stock price rises to \$27:**
  - Buy 100 shares profit: \\(100 \times (\$27 - \$20) = \mathbf{\$700}\\) [Hull §1.8, p. 15].
  - Buy 2,000 call options: payoff per option = \\(\$27 - \$22.50 = \mathbf{\$4.50}\\); total payoff = \\(2,000 \times \$4.50 = \mathbf{\$9,000}\\); net profit = \\(\$9,000 - \$2,000 = \mathbf{\$7,000}\\) (**10** times more profitable than buying the stock) [Hull §1.8, p. 15].
- **If December stock price falls to \$15:**
  - Buy 100 shares loss: \\(100 \times (\$20 - \$15) = \mathbf{\$500}\\) (i.e., **−\$500**) [Hull §1.8, p. 16].
  - Buy 2,000 call options loss: options expire unexercised, so loss = **\$2,000** (i.e., **−\$2,000**, the original amount paid), as shown in Figure 1.5 [Hull §1.8, p. 16].

**Table 1.5: Comparison of profits from two alternative strategies for using \$2,000 to speculate on a stock worth \$20 in October** [Hull §1.8, p. 16]:

| Investor's strategy | December stock price \$15 | December stock price \$27 |
| :--- | :---: | :---: |
| Buy 100 shares | −\$500 | \$700 |
| Buy 2,000 call options | −\$2,000 | \$7,000 |

### 5. Terms, acronyms, symbols and units defined
- **Speculator** — Trader who takes a position in the market, betting either that an asset's price will go up or that it will go down — no unit [Hull §1.8, p. 14].
- **Margin account** — Account in which a futures trader deposits a relatively small amount of cash (initial margin) to back a futures position — currency (e.g., \$) [Hull §1.8, p. 15].
- **Leverage** — Ability to take a large market position (and magnify financial outcomes) with a relatively small initial cash outlay — no unit [Hull §1.8, pp. 15–16].

### 6. Common misconception and correction
- **Misconception:** Because both futures and options give speculators leverage, both carry the same kind of downside risk.
- **Correction:** When a speculator uses **futures**, both the potential loss and the potential gain are very large; when **buying options**, no matter how badly the market moves, the speculator's loss is limited to the amount paid for the options [Hull §1.8, p. 16].

### 7. Connections
- **Backward:** Builds on Section 1.4 (futures contracts), Section 1.5 (call options and 100-share contracts), and Section 1.6 (speculators as one of the three trader categories) [Hull §1.4–1.6, pp. 8–11; §1.8, pp. 14–16].
- **Forward:** Leads to Chapter 2 (how margin accounts operate in Section 2.4, and further classification of speculators into scalpers, day traders, and position traders in Section 2.8) [Hull §1.8, p. 15; §2.8, p. 39] and Section 1.10 (dangers when traders switch from hedging or arbitrage to speculation) [Hull §36, p. 816].

### 8. Retrieval check
1. **Question:** In Table 1.4, how much initial cash is required to gain a £250,000 exposure by buying spot sterling at 1.5470 versus buying four CME sterling futures contracts?
   **Answer:** **\$386,750** up front in the spot market versus **\$20,000** in initial margin (**\$5,000** per contract) for the four futures contracts [Hull §1.8, p. 15].
2. **Question:** In Table 1.5, why does the 2,000-call-option strategy produce 10 times the profit of buying 100 shares when the stock rises to \$27, yet lose all \$2,000 when the stock falls to \$15?
   **Answer:** Options provide **leverage**: \$2,000 buys 2,000 call options instead of 100 shares, magnifying gains when the stock rises above the \$22.50 strike price, while the options expire worthless—losing the entire \$2,000 initial investment—if the stock ends below \$22.50 [Hull §1.8, pp. 15–16] [400–403].

### 9. Sources and verification notes
- Pages used: Hull (9th ed.), Chapter 1, Section 1.8 (including Tables 1.4 and 1.5 and Figure 1.5), printed pp. 14–16 [23–25, 28, 400–403] (PDF pp. 37–39).
- Printed numbers copied verbatim:
  - Futures speculation (Table 1.4): `February`, `2` months, `£250,000`, `four` CME `April` contracts, `£62,500`, `1.5470`, `1.5410`, `1.6000`, `$14,750`, `$13,250`, `1.5000`, `$10,250`, `$11,750`, `$386,750`, `$5,000`, `$20,000`, `−$11,750`, `−$10,250` [Hull §1.8, pp. 14–15].
  - Options speculation (Table 1.5): `October`, `2` months, `$20`, `$22.50`, `$1`, `$2,000`, `100` shares, `2,000` call options (`20` contracts), `December`, `$27`, `$700`, `$4.50`, `$9,000`, `$7,000`, `10` times, `$15`, `$500`, `−$500`, `−$2,000` [Hull §1.8, pp. 15–16] [400–403].

## 1.9 Arbitrageurs

### 1. Likely beginner question or confusion
How can someone earn a "riskless profit" in financial markets—and if free money like that exists, why doesn't everyone just do it forever?

### 2. Plain-language explanation
**Arbitrageurs** are the third major group of participants in futures, forward, and options markets [Hull §1.9, p. 16]. **Arbitrage** means locking in a **riskless profit** by **simultaneously entering into transactions in two or more markets** [Hull §1.9, p. 16].

At first glance, "riskless profit" sounds like a permanent loophole, but arbitrageurs actually keep markets aligned [Hull §1.9, p. 17]. When the same asset (or two equivalent combinations of assets) is priced differently in two markets, arbitrageurs buy in the cheaper market and sell in the more expensive market at the exact same moment [Hull §1.9, p. 16].

Two practical forces stop arbitrage from lasting [Hull §1.9, pp. 16–17]:
1. **Transactions costs:** Small price gaps may not cover trading fees for a small investor, though a large investment bank with very low transactions costs in both the stock and foreign exchange markets can still profit [Hull §1.9, pp. 16–17].
2. **Supply and demand:** As arbitrageurs buy in the cheaper market, its price is pushed up; as they sell in the costlier market, its price is pushed down [Hull §1.9, p. 17]. Very quickly, the two prices become equivalent [Hull §1.9, p. 17].

Because profit-hungry arbitrageurs act so fast, major price disparities rarely appear in the first place, and in practice only very small arbitrage opportunities are observed [Hull §1.9, p. 17]. For that reason, **most of the pricing arguments in Hull—for futures, forwards, and options—are built on the assumption that no arbitrage opportunities exist** [Hull §1.9, p. 17].

### 3. Concrete intuitive example
Suppose a stock is traded on both the **New York Stock Exchange (NYSE)** and the **London Stock Exchange (LSE)** [Hull §1.9, p. 16]:
- In New York, the stock costs **\$150** per share [Hull §1.9, p. 16].
- In London, the same stock costs **£100** per share [Hull §1.9, p. 16].
- The exchange rate is **\$1.5300** per pound [Hull §1.9, p. 16].

Converted into dollars, **£100** is worth **\$153**—so the exact same share is selling for **\$3** more in London than in New York [Hull §1.9, p. 16]. An arbitrageur simultaneously buys **100 shares** in New York and sells **100 shares** in London, locking in a risk-free profit of **\$300** (before transactions costs) [Hull §1.9, p. 16].

### 4. Step-by-step mechanics, formulas and calculations
Numbered equations: `NOT IN SOURCE` (Section 1.9 contains one unnumbered arithmetic profit expression) [Hull §1.9, p. 16].

**Worked Example: Dual-Listed Stock Arbitrage (New York vs. London)** [Hull §1.9, p. 16]:
- **Inputs:**
  - Stock price on New York Stock Exchange = **\$150** per share [Hull §1.9, p. 16].
  - Stock price on London Stock Exchange = **£100** per share [Hull §1.9, p. 16].
  - Exchange rate = **\$1.5300** per pound [Hull §1.9, p. 16].
  - Trade size = **100** shares [Hull §1.9, p. 16].
- **Step 1 (Dollar value of 1 share sold in London):** \\(\$1.53 \times 100 = \$153\\) [Hull §1.9, p. 16].
- **Step 2 (Risk-free profit calculation, printed expression):**
```latex
100[(\$1.53 \times 100) - \$150]
```
Where:
- \\(100\\) (outside the brackets): number of shares bought in New York and sold in London (shares) [Hull §1.9, p. 16].
- \\(\$1.53\\): exchange rate used in the printed expression (USD per GBP, i.e., \$1.5300 per pound) [Hull §1.9, p. 16].
- \\(100\\) (inside the parentheses): stock price in London (£100 per share) [Hull §1.9, p. 16].
- \\(\$150\\): stock price in New York (\$150 per share) [Hull §1.9, p. 16].
- **Printed result:** **\$300** in the absence of transactions costs [Hull §1.9, p. 16].
- **Step 3 (Market adjustment):** Buying in New York pushes the dollar price up, and selling in London pushes the sterling price down, until the two prices are equivalent at the current exchange rate [Hull §1.9, p. 17].

### 5. Terms, acronyms, symbols and units defined
- **Arbitrage** — Locking in a riskless profit by simultaneously entering into transactions in two or more markets — no unit [Hull §1.9, p. 16].
- **Arbitrageurs** — Market participants who take offsetting positions in two or more instruments/markets to lock in a riskless profit — no unit [Hull §1.6, p. 11; §1.9, p. 16].
- **No-arbitrage assumption** — The assumption that no arbitrage opportunities exist, which underpins most pricing arguments for futures, forwards, and options in the book — no unit [Hull §1.9, p. 17].

### 6. Common misconception and correction
- **Misconception:** Arbitrageurs earn large, lasting riskless profits because price gaps between markets stay open.
- **Correction:** The very act of arbitrage—buying in the cheaper market and selling in the more expensive market—drives prices together through supply and demand, so arbitrage opportunities cannot last for long and only very small ones are observed in practice [Hull §1.9, p. 17].

### 7. Connections
- **Backward:** Builds on Section 1.6 (arbitrageurs as the third trader category) [Hull §1.6, p. 11] and Section 1.3 (which previewed forward-vs.-spot pricing using a no-arbitrage argument) [Hull §1.3, pp. 7–8].
- **Forward:** Underpins the book's valuation framework, including Chapter 5 (determining forward and futures prices, and index arbitrage in Section 5.9) [Hull §1.9, p. 17; §5, p. 104], Chapter 11 (option price bounds and put–call parity) [Hull §11.3, p. 237], and Chapters 13 and 15 (binomial trees and Black–Scholes–Merton) [Hull §15.6].

### 8. Retrieval check
1. **Question:** How does an arbitrageur lock in a riskless profit, and what happens to prices as arbitrageurs trade on a discrepancy?
   **Answer:** An arbitrageur simultaneously enters into transactions in two or more markets (buying in the cheaper market and selling in the costlier one) [Hull §1.9, p. 16]; supply and demand push the cheaper price up and the higher price down until the two prices become equivalent [Hull §1.9, p. 17].
2. **Question:** Why might a small investor pass on an arbitrage opportunity like the \$300 New York–London stock gap while a large investment bank pursues it?
   **Answer:** Transactions costs would probably eliminate the profit for a small investor, whereas a large investment bank faces very low transactions costs in both the stock market and the foreign exchange market [Hull §1.9, pp. 16–17].

### 9. Sources and verification notes
- Pages used: Hull (9th ed.), Chapter 1, Section 1.9, printed pp. 16–17 [59–61] (PDF pp. 39–40).
- Printed numbers copied verbatim:
  - `$150` (stock price in New York) [Hull §1.9, p. 16]
  - `£100` (stock price in London) [Hull §1.9, p. 16]
  - `$1.5300` per pound (exchange rate in text) [Hull §1.9, p. 16]
  - `100` shares, `$1.53`, `$300` (profit expression `100 [($1.53 × 100) − $150]` and result) [Hull §1.9, p. 16]

---

## 1.10 Dangers

### 1. Likely beginner question or confusion
If derivatives can be used to *reduce* risk through hedging or lock in *riskless* profits through arbitrage, how do banks and companies still end up losing billions of dollars on them?

### 2. Plain-language explanation
The core problem with derivatives is their **versatility** [Hull §1.10, p. 17]. Because the same contracts can be used for **hedging**, **speculation**, or **arbitrage**, a trader who is hired and authorized only to hedge risks or look for low-risk arbitrage opportunities can—consciously or unconsciously—switch into **speculating** [Hull §1.10, p. 17]. When that happens, the results can be disastrous [Hull §1.10, p. 17].

To prevent unauthorized speculation, both financial and nonfinancial corporations must set up strict internal controls: they need to define **unambiguous risk limits** for traders and **monitor traders' activities daily** to ensure those limits are obeyed [Hull §1.10, pp. 17–18].

Even when traders *do* follow their specified risk limits, major losses can still occur if institutions misunderstand or ignore broader risks [Hull §1.10, p. 18]. In the run-up to the **July 2007 credit crisis**, many institutions underestimated both the possibility of a steep fall in US house prices and the **high correlation between mortgage default rates** across different parts of the country [Hull §1.10, p. 18]. When times appear good, institutions tend to ignore warnings from risk managers—which is why Hull emphasizes that institutions must always dispassionately ask two questions: **"What can go wrong?"** and **"If it does go wrong, how much will we lose?"** [Hull §1.10, pp. 17–18].

### 3. Concrete intuitive example
Business Snapshot 1.4 highlights three famous "rogue trader" cases where traders with low-risk mandates turned into speculators [Hull §1.10, p. 18]:
- **Jérôme Kerviel at Société Générale (SocGen):** Kerviel joined SocGen's compliance area in **2000** and was promoted in **2005** to junior trader on the Delta One products team, trading equity indices (the German **DAX**, French **CAC 40**, and **Euro Stoxx 50**) [Hull §1.10, p. 18]. His mandate was to look for **arbitrage** opportunities—such as price differences on an index futures contract across two exchanges or inconsistencies between index futures and the underlying shares—yet he switched to taking massive speculative bets, leading to SocGen's big loss in **2008** [Hull §1.10, pp. 17–18].
- **Nick Leeson at Barings Bank (1990s):** Hired with a similar arbitrage mandate between **Nikkei 225** futures quotes in **Singapore** and **Osaka**, Leeson instead used futures and options to make huge directional bets on the Nikkei 225, losing **\$1 billion** and destroying the **200-year-old** bank [Hull §1.10, p. 18].
- **John Rusnak at Allied Irish Bank (2002):** Lost **\$700 million** from unauthorized foreign exchange trading [Hull §1.10, p. 18].

### 4. Step-by-step mechanics, formulas and calculations
Numbered equations and worked calculations: `NOT IN SOURCE` (Section 1.10 is a qualitative risk-management section with historical case figures) [Hull §1.10, pp. 17–18] [62–66].

**Two-part risk-control framework from Section 1.10:**
1. **Preventing mandate drift (hedger/arbitrageur → speculator):**
   - Set **clear, unambiguous risk limits** for traders [Hull §1.10, pp. 17–18].
   - **Monitor trading activities daily** to verify those limits are adhered to [Hull §1.10, pp. 17–18].
2. **Preventing blind spots when limits are followed:**
   - Do not ignore risk managers during boom periods (such as **2006–2007**) [Hull §1.10, pp. 17–18].
   - Continuously ask **"What can go wrong?"** and **"If it does go wrong, how much will we lose?"** [Hull §1.10, p. 18].

### 5. Terms, acronyms, symbols and units defined
- **Mandate** — The authorized trading purpose assigned to a trader (e.g., hedging risks or executing arbitrage, rather than speculating) — no unit [Hull §1.10, pp. 17–18].
- **Risk limits** — Unambiguous boundaries set by an institution on the risks a trader is permitted to take, monitored daily — no unit [Hull §1.10, pp. 17–18].
- **DAX / CAC 40 / Euro Stoxx 50 / Nikkei 225** — Equity market indices referenced in Business Snapshot 1.4 (German, French, Eurozone, and Japanese stock indices, respectively) — index points [Hull §1.10, p. 18].

### 6. Common misconception and correction
- **Misconception:** If a company sets risk limits and its traders stay within them, the company is safe from major derivatives losses.
- **Correction:** Even when traders follow specified risk limits, big mistakes can happen if the institution misjudges underlying risks (such as correlated mortgage defaults or steep asset-price declines) or ignores risk managers during good times [Hull §1.10, pp. 17–18].

### 7. Connections
- **Backward:** Connects Sections 1.6–1.9 (hedgers, speculators, and arbitrageurs), showing how the versatility of derivatives lets a trader blur the line between hedging/arbitrage and speculation [Hull §1.6–1.9, pp. 11–17; §1.10, p. 17].
- **Forward:** Leads to Chapter 8 (detailed analysis of the 2007 credit crisis and US housing/mortgage securitization) [Hull §1.10, p. 18; §8, p. 185] and Chapter 36 ("Derivatives mishaps and what we can learn from them," which revisits SocGen, Barings, Allied Irish Bank, and the need to separate front, middle, and back offices and enforce risk limits) [Hull §36, pp. 806–807, 816] [312, 315–317, 325–326].

### 8. Retrieval check
1. **Question:** Why does Hull say the "versatility" of derivatives can be dangerous for a corporation?
   **Answer:** Because derivatives can be used for hedging, speculation, or arbitrage, a trader with a mandate to hedge or arbitrage can switch—consciously or unconsciously—into speculating, with disastrous results [Hull §1.10, p. 17].
2. **Question:** What two questions does Hull say financial institutions should always dispassionately ask, based on the lesson of the 2007 credit crisis?
   **Answer:** **"What can go wrong?"** and **"If it does go wrong, how much will we lose?"** [Hull §1.10, p. 18].

### 9. Sources and verification notes
- Pages used: Hull (9th ed.), Chapter 1, Section 1.10 (including Business Snapshot 1.4), printed pp. 17–18 [62–66] (PDF pp. 40–41).
- Printed numbers copied verbatim:
  - `July 2007` (start of the credit crisis) [Hull §1.10, p. 18]
  - `2006–2007` (period when risk managers were ignored at many financial institutions) [Hull §1.10, p. 18]
  - `2008` (SocGen's big loss), `2000` (Kerviel joined SocGen), `2005` (Kerviel promoted to junior trader) [Hull §1.10, p. 18]
  - `CAC 40`, `Euro Stoxx 50` (equity indices traded by Kerviel) [Hull §1.10, p. 18]
  - `1990s` (Barings Bank loss), `Nikkei 225`, `$1 billion`, `200-year` old bank [Hull §1.10, p. 18]
  - `2002` (Allied Irish Bank loss discovered), `$700 million` [Hull §1.10, p. 18]

## Fact register

### Equations
No numbered equations appear in Chapter 1 [Hull §1, pp. 1–18]. Three unnumbered equations/expressions appear in the text:

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| Unnumbered | `S_T - K` | `S_T`: spot price of the asset at maturity of the contract (currency per unit of asset); `K`: delivery price agreed in the forward contract (currency per unit of asset) | p. 7 [Hull §1.3] |
| Unnumbered | `K - S_T` | `K`: delivery price agreed in the forward contract (currency per unit of asset); `S_T`: spot price of the asset at maturity of the contract (currency per unit of asset) | p. 7 [Hull §1.3] |
| Unnumbered | `100[(\$1.53 \times 100) - \$150]` | `100` (outside brackets): number of shares traded (shares); `$1.53`: exchange rate (USD per GBP); `100` (inside parentheses): stock price in London (£ per share); `$150`: stock price in New York (\$ per share) | p. 16 [Hull §1.9] |

### Worked examples
Chapter 1 contains no numbered examples (`Example 1.x`); all inline worked examples are listed below in book order.

#### Example (unnumbered, p. 2): Clearing House Gold Trade [Hull §1.1, p. 2]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Asset | — | gold | — |
| Contract quantity | — | 100 | ounces |
| Agreed futures price | — | \$1,450 | \$ per ounce |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Trader A contract (buy from clearing house) | — | 100 ounces at \$1,450 per ounce | ounces; \$ per ounce | Exact |
| Trader B contract (sell to clearing house) | — | 100 ounces at \$1,450 per ounce | ounces; \$ per ounce | Exact |

#### Example (unnumbered, pp. 5–6): OTC Principal vs. Market Value [Hull §1.2, pp. 5–6]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Agreement | — | buy 100 million US dollars with British pounds | US dollars |
| Maturity | — | 1 | year |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Total principal amount underlying transaction | — | \$100 million | \$ | Exact |
| Value of transaction | — | \$1 million | \$ | Exact |

#### Example (unnumbered, pp. 6–7): 6-Month Long Forward Contract on GBP [Hull §1.3, pp. 6–7]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Trade date | — | May 6, 2013 | date |
| Maturity date | — | November 6, 2013 | date |
| Horizon | — | 6 | months |
| Contract size | — | £1 million | £ |
| Delivery price (6-month forward offer) | `K` | 1.5532 | USD per GBP |
| Case A spot exchange rate at maturity | `S_T` | 1.6000 | USD per GBP |
| Case B spot exchange rate at maturity | `S_T` | 1.5000 | USD per GBP |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Obligated USD payment for £1 million | — | \$1.5532 million (\$1,553,200) | \$ | Exact |
| Case A per-unit payoff | — | \$0.0468 | \$ per £1 | 4 decimal places |
| Case A total payoff (`$1,600,000 − $1,553,200`) | — | \$46,800 | \$ | Exact |
| Case B per-unit payoff | — | −\$0.0532 | \$ per £1 | 4 decimal places |
| Case B contract value | — | negative value of \$53,200 | \$ | Exact |

#### Example (unnumbered, pp. 7–8): Forward Prices and Spot Prices Preview [Hull §1.3, pp. 7–8]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Non-dividend-paying stock price | — | \$60 | \$ |
| Borrowing/lending horizon | — | 1 | year |
| Interest rate | — | 5% | % |
| Alternative forward price 1 | — | \$67 | \$ |
| Alternative forward price 2 | — | \$58 | \$ |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Fair 1-year forward price | — | \$63 | \$ | Exact |
| Net profit in 1 year if forward price is \$67 | — | \$4 | \$ | Exact |
| Interest earned on \$60 at 5% | — | \$3 | \$ | Exact |
| Net advantage if forward price is \$58 | — | \$5 | \$ | Exact |

#### Example (unnumbered, p. 10): Buying One December Google Call Option Contract [Hull §1.5, p. 10]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Trade date | — | May 8, 2013 | date |
| Expiration date | — | December 21, 2013 | date |
| Strike price | — | \$880 | \$ per share |
| December call offer price | — | \$56.30 | \$ per share |
| Contract size | — | 100 | shares |
| Exercise scenario stock bid price | — | \$1,000 | \$ per share |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Initial cost of contract | — | \$5,630 | \$ | Exact |
| Loss if stock does not rise above \$880 | — | \$5,630 | \$ | Exact |
| Gross exercise gain at \$1,000 | — | \$12,000 | \$ | Exact |
| Net## Fact register

### Equations
No numbered equations appear in Chapter 1 [Hull §1, pp. 1–18]. Three unnumbered equations/expressions appear in the text:

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| Unnumbered | `S_T - K` | `S_T`: spot price of the asset at contract maturity (currency per unit of asset); `K`: delivery price agreed in the forward contract (currency per unit of asset) | p. 7 [Hull §1.3] |
| Unnumbered | `K - S_T` | `K`: delivery price agreed in the forward contract (currency per unit of asset); `S_T`: spot price of the asset at contract maturity (currency per unit of asset) | p. 7 [Hull §1.3] |
| Unnumbered | `100[(\$1.53 \times 100) - \$150]` | `100` (outer): number of shares traded (shares); `$1.53`: exchange rate (USD per GBP); `100` (inner): stock price in London (£ per share); `$150`: stock price in New York (\$ per share) | p. 16 [Hull §1.9] |

### Worked examples
Chapter 1 contains no numbered examples (`Example 1.x`); all inline worked examples are listed below in book order.

#### Example (unnumbered, p. 2): Clearing House Gold Trade [Hull §1.1, p. 2]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Asset | — | gold | — |
| Contract quantity | — | 100 | ounces |
| Agreed price | — | \$1,450 | \$ per ounce |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Contract A (buy from clearing house) | — | 100 ounces at \$1,450 per ounce | ounces; \$ per ounce | Exact |
| Contract B (sell to clearing house) | — | 100 ounces at \$1,450 per ounce | ounces; \$ per ounce | Exact |

#### Example (unnumbered, pp. 5–6): OTC Principal vs. Market Value [Hull §1.2, pp. 5–6]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Agreement | — | buy 100 million US dollars with British pounds | US dollars |
| Maturity | — | 1 | year |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Total principal amount | — | \$100 million | \$ | Exact |
| Value of transaction | — | \$1 million | \$ | Exact |

#### Example (unnumbered, pp. 6–7): 6-Month Long Forward Contract on GBP [Hull §1.3, pp. 6–7]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Trade date / Maturity date | — | May 6, 2013 / November 6, 2013 | date |
| Horizon / Contract size | — | 6 months / £1 million | months / £ |
| Delivery price (6-month forward offer) | `K` | 1.5532 | USD per GBP |
| Case A / Case B maturity spot rate | `S_T` | 1.6000 / 1.5000 | USD per GBP |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Obligated payment for £1 million | — | \$1.5532 million (\$1,553,200) | \$ | Exact |
| Case A payoff per pound / total | — | \$0.0468 per £1 / \$46,800 | \$ per £1 / \$ | 4 decimal places / Exact |
| Case B payoff per pound / contract value | — | −\$0.0532 per £1 / negative value of \$53,200 | \$ per £1 / \$ | 4 decimal places / Exact |

#### Example (unnumbered, pp. 7–8): Forward Prices and Spot Prices Preview [Hull §1.3, pp. 7–8]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Stock price (no dividend) | — | \$60 | \$ |
| Horizon / Interest rate | — | 1 year / 5% | year / % |
| Alternative forward prices | — | \$67 / \$58 | \$ |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Fair 1-year forward price | — | \$63 | \$ | Exact |
| Net profit if forward price is \$67 | — | \$4 | \$ | Exact |
| Interest earned on \$60 at 5% | — | \$3 | \$ | Exact |
| Net advantage if forward price is \$58 | — | \$5 | \$ | Exact |

#### Example (unnumbered, p. 10): Buying One December Google Call Option Contract [Hull §1.5, p. 10]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Trade date / Expiration date | — | May 8, 2013 / December 21, 2013 | date |
| Strike price / Offer price | — | \$880 / \$56.30 | \$ per share |
| Contract size | — | 100 | shares |
| Exercise scenario stock bid price | — | \$1,000 | \$ per share |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Initial cost / Loss if unexercised | — | \$5,630 / \$5,630 | \$ | Exact |
| Gross exercise gain at \$1,000 | — | \$12,000 | \$ | Exact |
| Net profit (ignoring commissions/discounting) | — | \$6,370 | \$ | Exact |

#### Example (unnumbered, p. 10): Selling One September Google Put Option Contract [Hull §1.5, p. 10]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Strike price / Bid price | — | \$840 / \$31.00 | \$ per share |
| Contract size | — | 100 | shares |
| Exercise scenario stock price | — | \$8## Fact register

### Equations
No numbered equations appear in Chapter 1 [Hull §1, pp. 1–18]. Three unnumbered expressions appear in the text:

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| Unnumbered | `S_T - K` | `S_T`: spot price of the asset at contract maturity (currency per unit); `K`: delivery price agreed in the forward contract (currency per unit) | p. 7 [Hull §1.3] |
| Unnumbered | `K - S_T` | `K`: delivery price agreed in the forward contract (currency per unit); `S_T`: spot price of the asset at contract maturity (currency per unit) | p. 7 [Hull §1.3] |
| Unnumbered | `100[(\$1.53 \times 100) - \$150]` | `100` (outer): shares traded (shares); `$1.53`: exchange rate (USD per GBP); `100` (inner): London stock price (£ per share); `$150`: New York stock price (\$ per share) | p. 16 [Hull §1.9] |

### Worked examples
Chapter 1 has no numbered examples (`Example 1.x`); the inline worked examples are listed below in book order.

#### Example (unnumbered, pp. 6–7): 6-Month Long Forward Contract on GBP [Hull §1.3, pp. 6–7]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Trade date; Maturity date | — | May 6, 2013; November 6, 2013 | date |
| Horizon; Contract size | — | 6 months; £1 million | months; £ |
| Delivery price (6-month forward offer) | `K` | 1.5532 | USD per GBP |
| Case A / Case B maturity spot rate | `S_T` | 1.6000 / 1.5000 | USD per GBP |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Obligated payment for £1 million | — | \$1.5532 million (\$1,553,200) | \$ | Exact |
| Case A payoff per pound; total | — | \$0.0468 per £1; \$46,800 | \$ per £1; \$ | 4 decimal places; Exact |
| Case B payoff per pound; contract value | — | −\$0.0532 per £1; negative value of \$53,200 | \$ per £1; \$ | 4 decimal places; Exact |

#### Example (unnumbered, pp. 7–8): Forward Prices and Spot Prices Preview [Hull §1.3, pp. 7–8]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Non-dividend-paying stock price | — | \$60 | \$ |
| Borrowing/lending period; Interest rate | — | 1 year; 5% | year; % |
| Mispriced forward prices tested | — | \$67; \$58 | \$ |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Fair 1-year forward price | — | \$63 | \$ | Exact |
| Net profit in 1 year at \$67 forward price | — | \$4 | \$ | Exact |
| Interest earned on \$60 at 5% | — | \$3 | \$ | Exact |
| Net advantage at \$58 forward price | — | \$5 | \$ | Exact |

#### Example (unnumbered, p. 10): Buying One December Google Call Option Contract [Hull §1.5, p. 10]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Trade date; Expiration date | — | May 8, 2013; December 21, 2013 | date |
| Strike price; December call offer price | — | \$880; \$56.30 | \$ per share |
| Contract size; Exercise stock bid price | — | 100 shares; \$1,000 | shares; \$ per share |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Initial cost; Loss if unexercised | — | \$5,630; \$5,630 | \$ | Exact |
| Gross exercise gain at \$1,000 | — | \$12,000 | \$ | Exact |
| Net profit (ignoring commissions and discounting) | — | \$6,370 | \$ | Exact |

#### Example (unnumbered, p. 10): Selling One September Google Put Option Contract [Hull §1.5, p. 10]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Strike price; September put bid price | — | \$840; \$31.00 | \$ per share |
| Contract size; Exercise stock price | — | 100 shares; \$800 | shares; \$ per share |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Immediate cash inflow; Profit if unexercised | — | \$3,100; \$3,100 | \$ | Exact |
| Gross loss on exercise at \$800; Net loss | — | \$4,000; \$900 | \$ | Exact |

#### Example (unnumbered, pp. 11–12): ImportCo and ExportCo Forward Hedges [Hull §1.7, pp. 11–12]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Trade date; ImportCo payment date | — | May 6, 2013; August 6, 2013 | date |
| ImportCo payable; 3-month forward offer | — | £10 million; 1.5538 | £; USD per GBP |
| Unhedged August rates tested | — | 1.4000 (`CHECK:` text says `August 24` on p. 12 vs. `August 6, 2013` on p. 11); 1.6000 | USD per GBP |
| ExportCo receivable (in 3 months); 3-month forward bid | — | £30 million; 1.5533 | £; USD per GBP |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| ImportCo hedged payment | — | \$15,538,000 | \$ | Exact |
| ImportCo unhedged payment at 1.4000 / 1.6000 | — | \$14,000,000 / \$16,000,000 | \$ | Exact |
| ExportCo hedged receipt | — | \$46,599,000 | \$ | Exact |

#### Example (unnumbered, pp. 13–14): Protective Put Option Hedge [Hull §1.7, pp. 13–14]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :---## Fact register

### Equations
No numbered equations appear in Chapter 1 [Hull §1, pp. 1–18]. Three unnumbered equations/expressions appear in the text:

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| Unnumbered | `S_T - K` | `S_T`: spot price of the asset at contract maturity (currency per unit); `K`: delivery price agreed in the forward contract (currency per unit) | p. 7 [Hull §1.3] |
| Unnumbered | `K - S_T` | `K`: delivery price agreed in the forward contract (currency per unit); `S_T`: spot price of the asset at contract maturity (currency per unit) | p. 7 [Hull §1.3] |
| Unnumbered | `100[(\$1.53 \times 100) - \$150]` | `100` (outer): shares traded (shares); `$1.53`: exchange rate (USD per GBP); `100` (inner): London stock price (£ per share); `$150`: New York stock price (\$ per share) | p. 16 [Hull §1.9] |

### Worked examples
Chapter 1 contains no numbered examples (`Example 1.x`); all inline worked examples are grouped in book order below.

#### Example (unnumbered, pp. 6–8): GBP Long Forward Payoff & Forward–Spot Pricing Preview [Hull §1.3, pp. 6–8]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| GBP forward: trade date / maturity date | — | May 6, 2013 / November 6, 2013 | date |
| GBP forward: horizon / contract size | — | 6 months / £1 million | months / £ |
| GBP forward: delivery price (6-month offer) | `K` | 1.5532 | USD per GBP |
| GBP forward: Case A / Case B maturity spot rate | `S_T` | 1.6000 / 1.5000 | USD per GBP |
| Forward–spot preview: non-dividend stock price | — | \$60 | \$ |
| Forward–spot preview: horizon / interest rate | — | 1 year / 5% | year / % |
| Forward–spot preview: mispriced forward prices | — | \$67 / \$58 | \$ |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| GBP forward: obligated USD payment | — | \$1.5532 million (\$1,553,200) | \$ | Exact |
| GBP forward Case A: per-unit / total payoff | — | \$0.0468 per £1 / \$46,800 | \$ per £1 / \$ | 4 decimal places / Exact |
| GBP forward Case B: per-unit payoff / value | — | −\$0.0532 per £1 / negative value of \$53,200 | \$ per £1 / \$ | 4 decimal places / Exact |
| Forward–spot preview: fair 1-year forward price | — | \$63 | \$ | Exact |
| Forward–spot preview: profit at \$67 forward | — | \$4 | \$ | Exact |
| Forward–spot preview: interest at 5% / advantage at \$58 | — | \$3 / \$5 | \$ | Exact |

#### Example (unnumbered, p. 10): Buying Google December Call & Selling Google September Put [Hull §1.5, p. 10]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Trade date / contract size | — | May 8, 2013 / 100 shares | date / shares |
| Call: expiration / strike / offer price | — | December 21, 2013 / \$880 / \$56.30 | date / \$ per share / \$ per share |
| Call: exercise scenario stock bid price | — | \$1,000 | \$ per share |
| Put: strike / bid price / exercise stock price | — | \$840 / \$31.00 / \$800 | \$ per share |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Call: initial cost / loss if unexercised | — | \$5,630 / \$5,630 | \$ | Exact |
| Call: gross gain at \$1,000 / net profit | — | \$12,000 / \$6,370 | \$ | Exact |
| Put: cash received / profit if unexercised | — | \$3,100 / \$3,100 | \$ | Exact |
| Put: gross loss at \$800 / net loss | — | \$4,000 / \$900 | \$ | Exact |

#### Example (unnumbered, pp. 11–14): Hedging with Forwards (ImportCo/ExportCo) & Options (Protective Put) [Hull §1.7, pp. 11–14]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| ImportCo: date / payment date / payable | — | May 6, 2013 / August 6, 2013 / £10 million | date / date / £ |
| ImportCo: 3-month forward offer / test spot rates | — | 1.5538 / 1.4000 (`CHECK:` p. 12 says `August 24` vs. `August 6, 2013` on p. 11) and 1.6000 | USD per GBP |
| ExportCo: receivable (in 3 months) / 3-month bid | — | £30 million / 1.5533 | £ / USD per GBP |
| Protective put: shares / May price / horizon | — | 1,000 shares / \$28 per share / 2 months | shares / \$ / months |
| Protective put: contracts / strike / put price | — | ten July contracts (100 shares each) / \$27.50 / \$1 | contracts / \$ per share / \$ per share |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| ImportCo: hedged payment | — | \$15,538,000 | \$ | Exact |
| ImportCo: unhedged at 1.4000 / at 1.6000 | — | \$14,000,000 / \$16,000,000 | \$ | Exact |
| ExportCo: hedged receipt | — | \$46,599,000 | \$ | Exact |
| Protective put: cost per contract / total cost | — | \$100 / \$1,000 | \$ | Exact |
| Protective put: min. gross / min. net proceeds | — | \$27,500 / \$26,500 | \$ | Exact |

#### Example (unnumbered, pp. 14–16): Speculation with Futures & Call Options [Hull §1.8, pp. 14–16]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Futures speculation: month / horizon / exposure | — | February## Fact register

### Equations
No numbered equations appear in Chapter 1 [Hull §1, pp. 1–18]. Three unnumbered expressions appear in the text:

| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
| :--- | :--- | :--- | :--- |
| Unnumbered | `S_T - K` | `S_T`: spot price of the asset at contract maturity (currency per unit); `K`: delivery price agreed in the forward contract (currency per unit) | p. 7 [Hull §1.3] |
| Unnumbered | `K - S_T` | `K`: delivery price agreed in the forward contract (currency per unit); `S_T`: spot price of the asset at contract maturity (currency per unit) | p. 7 [Hull §1.3] |
| Unnumbered | `100[(\$1.53 \times 100) - \$150]` | `100` (outer): shares traded (shares); `$1.53`: exchange rate (USD per GBP); `100` (inner): London stock price (£ per share); `$150`: New York stock price (\$ per share) | p. 16 [Hull §1.9] |

### Worked examples
Chapter 1 contains no numbered examples (`Example 1.x`); all inline worked calculations are listed in book order below.

#### Example (unnumbered, pp. 6–8): GBP Long Forward Payoff & Forward–Spot Pricing Preview [Hull §1.3, pp. 6–8]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| GBP forward: trade date / maturity date | — | May 6, 2013 / November 6, 2013 | date |
| GBP forward: horizon / contract size | — | 6 months / £1 million | months / £ |
| GBP forward: delivery price (6-month offer) | `K` | 1.5532 | USD per GBP |
| GBP forward: Case A / Case B maturity spot rate | `S_T` | 1.6000 / 1.5000 | USD per GBP |
| Forward–spot preview: non-dividend stock price | — | \$60 | \$ |
| Forward–spot preview: horizon / interest rate | — | 1 year / 5% | year / % |
| Forward–spot preview: mispriced forward prices | — | \$67 / \$58 | \$ |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| GBP forward: obligated USD payment | — | \$1.5532 million (\$1,553,200) | \$ | Exact |
| GBP forward Case A: per-unit / total payoff | — | \$0.0468 per £1 / \$46,800 | \$ per £1 / \$ | 4 decimal places / Exact |
| GBP forward Case B: per-unit payoff / value | — | −\$0.0532 per £1 / negative value of \$53,200 | \$ per £1 / \$ | 4 decimal places / Exact |
| Forward–spot preview: fair 1-year forward price | — | \$63 | \$ | Exact |
| Forward–spot preview: profit at \$67 forward | — | \$4 | \$ | Exact |
| Forward–spot preview: interest at 5% / advantage at \$58 | — | \$3 / \$5 | \$ | Exact |

#### Example (unnumbered, pp. 10–14): Google Options (§1.5) & Hedging with Forwards/Options (§1.7) [Hull §1.5, p. 10; §1.7, pp. 11–14]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Google options (§1.5): date / contract size | — | May 8, 2013 / 100 shares | date / shares |
| Google Dec. call: expiration / strike / offer | — | December 21, 2013 / \$880 / \$56.30 | date / \$ per share |
| Google Dec. call: exercise stock bid price | — | \$1,000 | \$ per share |
| Google Sept. put: strike / bid / exercise stock price | — | \$840 / \$31.00 / \$800 | \$ per share |
| ImportCo (§1.7): date / payment date / payable | — | May 6, 2013 / August 6, 2013 / £10 million | date / date / £ |
| ImportCo (§1.7): 3-month offer / test spot rates | — | 1.5538 / 1.4000 (`CHECK:` p. 12 says `August 24` vs. `August 6, 2013` on p. 11) and 1.6000 | USD per GBP |
| ExportCo (§1.7): 3-month receivable / 3-month bid | — | £30 million / 1.5533 | £ / USD per GBP |
| Protective put (§1.7): holding / May price / horizon | — | 1,000 shares / \$28 per share / 2 months | shares / \$ / months |
| Protective put (§1.7): contracts / strike / put price | — | ten July contracts (100 shares each) / \$27.50 / \$1 | contracts / \$ per share |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Google call: initial cost / loss if unexercised | — | \$5,630 / \$5,630 | \$ | Exact |
| Google call: gross gain at \$1,000 / net profit | — | \$12,000 / \$6,370 | \$ | Exact |
| Google put: cash inflow / profit if unexercised | — | \$3,100 / \$3,100 | \$ | Exact |
| Google put: gross loss at \$800 / net loss | — | \$4,000 / \$900 | \$ | Exact |
| ImportCo: hedged payment | — | \$15,538,000 | \$ | Exact |
| ImportCo: unhedged at 1.4000 / at 1.6000 | — | \$14,000,000 / \$16,000,000 | \$ | Exact |
| ExportCo: hedged receipt | — | \$46,599,000 | \$ | Exact |
| Protective put: cost per contract / total cost | — | \$100 / \$1,000 | \$ | Exact |
| Protective put: min. gross / min. net proceeds | — | \$27,500 / \$26,500 | \$ | Exact |

#### Example (unnumbered, pp. 14–16): Speculation with Futures/Options (§1.8) & Dual-Listed Arbitrage (§1.9) [Hull §1.8–1.9, pp. 14–16]
| Input | Symbol | Value as printed | Unit |
| :--- | :--- | :--- | :--- |
| Futures speculation (§1.8): month / horizon / exposure | — | February / 2 months / £250,000 (4 CME April contracts × £62,500) | date / months / £ |
| Futures speculation (§1.8): spot / April futures / margin | — | 1.5470 / 1.5410 / \$5,000 per contract (\$20,000 total) | USD per GBP / \$ |
| Futures speculation (§1.8): April spot test rates | — | 1.6000 / 1.5000 | USD per GBP |
| Option speculation (§1.8): month / horizon / investment | — | October / 2 months (to December) / \$2,000 | date / months / \$ |
| Option speculation (§1.8): stock price / strike / call price | — | \$20 / \$22.50 / \$1 | \$ per share |
| Option speculation (§1.8): alternatives / Dec. stock prices | — | 100 shares vs. 2,000 calls (20 contracts) / \$27 and \$15 | shares or options / \$ |
| Stock arbitrage (§1.9): NYSE price / LSE price / FX rate / size | — | \$150 / £100 / \$1.5300 per pound (`$1.53` in formula) / 100 shares | \$ / £ / USD per GBP / shares |

| Output | Symbol | Value as printed | Unit | Rounding as printed |
| :--- | :--- | :--- | :--- | :--- |
| Futures speculation: spot investment / futures margin | — | \$386,750 / \$20,000 | \$ | Exact |
| Futures speculation at 1.6000: spot / futures profit | — | \$13,250 / \$14,750 | \$ | Exact |
| Futures speculation at 1.5000: spot / futures loss | — | \$11,750 (−\$11,750) / \$10,250 (−\$10,250) | \$ | Exact |
| Option speculation at \$27: share / call profit | — | \$700 / \$7,000 (`10` times; payoff \$4.50/option, \$9,000 gross) | \$ | Exact |
| Option speculation at \$15: share / call loss | — | \$500 (−\$500) / \$2,000 (−\$2,000) | \$ | Exact |
| Stock arbitrage (§1.9): risk-free profit (before costs) | — | \$300 | \$ | Exact |

### Tables

#### Table 1.1 (p. 6): Spot and forward quotes for the USD/GBP exchange rate, May 6, 2013 (GBP = British pound; USD = US dollar; quote is number of USD per GBP) [Hull §1.3, p. 6]
| Contract | Bid | Offer |
| :--- | :---: | :---: |
| Spot | 1.5541 | 1.5545 |
| 1-month forward | 1.5538 | 1.5543 |
| 3-month forward | 1.5533 | 1.5538 |
| 6-month forward | 1.5526 | 1.5532 |

#### Table 1.2 (p. 9): Prices of call options on Google, May 8, 2013, from quotes provided by CBOE; stock price: bid \$871.23, offer \$871.37 [Hull §1.5, p. 9]
| Strike price (\$) | June 2013 Bid | June 2013 Offer | September 2013 Bid | September 2013 Offer | December 2013 Bid | December 2013 Offer |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 820 | 56.00 | 57.50 | 76.00 | 77.80 | 88.00 | 90.30 |
| 840 | 39.50 | 40.70 | 62.90 | 63.90 | 75.70 | 78.00 |
| 860 | 25.70 | 26.50 | 51.20 | 52.30 | 65.10 | 66.40 |
| 880 | 15.00 | 15.60 | 41.00 | 41.60 | 55.00 | 56.30 |
| 900 | 7.90 | 8.40 | 32.10 | 32.80 | 45.90 | 47.20 |
| 920 | n.a. | n.a. | 24.80 | 25.60 | 37.90 | 39.40 |

#### Table 1.3 (p. 9): Prices of put options on Google, May 8, 2013, from quotes provided by CBOE; stock price: bid \$871.23, offer \$871.37 [Hull §1.5, p. 9]
| Strike price (\$) | June 2013 Bid | June 2013 Offer | September 2013 Bid | September 2013 Offer | December 2013 Bid | December 2013 Offer |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 820 | 5.00 | 5.50 | 24.20 | 24.90 | 36.20 | 37.50 |
| 840 | 8.40 | 8.90 | 31.00 | 31.80 | 43.90 | 45.10 |
| 860 | 14.30 | 14.80 | 39.20 | 40.10 | 52.60 | 53.90 |
| 880 | 23.40 | 24.40 | 48.80 | 49.80 | 62.40 | 63.70 |
| 900 | 36.20 | 37.30 | 59.20 | 60.90 | 73.40 | 75.00 |
| 920 | n.a. | n.a. | 71.60 | 73.50 | 85.50 | 87.40 |

#### Table 1.4 (p. 15): Speculation using spot and futures contracts (One futures contract is on £62,500; initial margin on four futures contracts = \$20,000) [Hull §1.8, p. 15]
| Possible trades | Buy £250,000 (Spot price = 1.5470) | Buy 4 futures contracts (Futures price = 1.5410) |
| :--- | :---: | :---: |
| Investment | \$386,750 | \$20,000 |
| Profit if April spot = 1.6000 | \$13,250 | \$14,750 |
| Profit if April spot = 1.5000 | −\$11,750 | −\$10,250 |

#### Table 1.5 (p. 16): Comparison of profits from two alternative strategies for using \$2,000 to speculate on a stock worth \$20 in October [Hull §1.8, p. 16]
| Investor's strategy | December stock price \$15 | December stock price \$27 |
| :--- | :---: | :---: |
| Buy 100 shares | −\$500 | \$700 |
| Buy 2,000 call options | −\$2,000 | \$7,000 |

### Other numeric facts
| Fact | Value as printed | Book page |
| :--- | :--- | :--- |
| Period over which derivatives have become increasingly important in finance | 40 years | p. 1 [Hull §1] |
| Year of first edition of Hull's book | 1988 | p. 1 [Hull §1] |
| Start of credit crisis; worst recession in how many years | 2007; 75 years | pp. 1–2 [Hull §1] |
| CBOT established; CME established | 1848; 1919 | p. 2 [Hull §1.1] |
| CBOE call options start (number of stocks, year); put options start (year); current stocks | 16 stocks, 1973; 1977; over 2,500 stocks | p. 2 [Hull §1.1] |
| Clearing house gold illustration: quantity and price | 100 ounces; \$1,450 per ounce | p. 2 [Hull §1.1] |
| Lehman Brothers bankruptcy filing date (Business Snapshot 1.1) | September 15, 2008 | p. 4 [Hull §1.2] |
| Lehman leverage ratio by 2007; asset decline to wipe out capital (Business Snapshot 1.1) | 31:1; 3–4% | p. 4 [Hull §1.2] |
| Lehman OTC positions and counterparties (Business Snapshot 1.1) | over a million transactions; about 8,000 counterparties | p. 4 [Hull §1.2] |
| Drexel default year; Lehman default year; market turmoil years (Business Snapshot 1.2) | 1990; 2008; 2007 and 2008 | p. 5 [Hull §1.2] |
| Year BIS started collecting derivatives statistics; Figure 1.1 period | 1998; June 1998 to December 2012 | p. 5 [Hull §1.2] |
| OTC market underlying principal vs. exchange-traded underlying value (Dec. 2012) | \$632.6 trillion vs. \$52.6 trillion | p. 5 [Hull §1.2] |
| OTC principal vs. value example (1-year GBP/USD forward) | 100 million US dollars (\$100 million principal); \$1 million value | pp. 5–6 [Hull §1.2] |
| BIS estimated gross market value of all OTC transactions (Dec. 2012) | about \$24.7 trillion (illustrated by \$1 million / −\$1 million in fn. 2) | p. 6 [Hull §1.2] |
| Gold December futures price quote example (September 1) | \$1,380 | p. 8 [Hull §1.4] |
| US equity option contract size | 100 shares | pp. 8, 10 [Hull §1.5] |
| Expiration dates for Google options in Tables 1.2 and 1.3 | June 22, 2013; September 21, 2013; December 21, 2013 | p. 9 [Hull §1.5] |
| Typical hedge fund fees; global assets invested in hedge funds (Business Snapshot 1.3) | 1 to 2% of amount invested plus 20% of profits; about \$2 trillion | p. 11 [Hull §1.6] |
| Start of credit crisis (§1.10); period risk managers were ignored | July 2007; 2006–2007 | p. 18 [Hull §1.10] |
| Jérôme Kerviel at SocGen: joined compliance; promoted; uncovered & loss (Business Snapshot 1.4) | 2000; 2005; January 2008 (3-day unwind), loss of 4.9 billion euros | p. 18 [Hull §1.10] |
| Nick Leeson at Barings Bank: period, loss, bank age (Business Snapshot 1.4) | 1990s; \$1 billion; 200-year old bank | p. 18 [Hull §1.10] |
| John Rusnak at Allied Irish Bank: year discovered, loss (Business Snapshot 1.4) | 2002; \$700 million | p. 18 [Hull §1.10] |
| Chapter 1 appendices | `NOT IN SOURCE` (Chapter 1 has no appendices; ends with Summary, Further reading, Practice questions, and Further questions) | pp. 18–23 [Hull §1] |

