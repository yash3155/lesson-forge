### Scene 1: Chapter opening — what a derivative is and why it matters
TEMPLATE: concept_card
DEFINES: derivative
SHOW:
1. Question: What is a financial contract whose value depends on something else?
2. Examples of underlying variables: a stock price, hog prices, or snowfall at a ski resort
3. Term: **Derivative** — a financial instrument whose value depends on (or derives from) other, more basic underlying variables
4. Chapter roadmap: Where derivatives trade → Core contracts → Who uses them (and what can go wrong)
SAY:
Imagine a ski resort whose profits drop whenever winter brings too little snow, or an investor watching a stock price swing. [SHOW 1] Both face uncertainty tied to a basic real-world variable—like a stock price, hog prices, or even snowfall at a ski resort. [SHOW 2] A **derivative** is a financial instrument whose value depends on, or derives from, those underlying variables. [SHOW 3] In this chapter, we answer three big questions: where derivatives are traded, how the core contracts work, and how different market participants use them—along with what can go wrong. [SHOW 4]
SOURCE: [Hull §1, p. 1]

## 1.1 Exchange-traded markets

### Scene 1: Where we are and why exchanges exist
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Where we are: Chapter 1, Section 1.1 — Exchange-traded markets
2. Two big problems for two strangers making a future deal: agreeing on contract terms, and trusting the other side to pay
SAY:
[SHOW 1] Once you know what a derivative is, the next question is simple: where do people actually trade them? Suppose two strangers want to agree on a future price today. [SHOW 2] They face two immediate hurdles: they have to agree on the exact contract terms, and they have to trust that the other person will not walk away later. In Section 1.1, we look at how organized exchanges solve both problems.
SOURCE: [Hull §1.1, pp. 2–3]

### Scene 2: Standardized contracts and the major exchanges
TEMPLATE: definition_card
DEFINES: derivatives exchange, CBOT (Chicago Board of Trade), to-arrive contract, CME (Chicago Mercantile Exchange), CME Group, COMEX, KCBT (Kansas City Board of Trade), CBOE (Chicago Board Options Exchange)
SHOW:
1. Term: **Derivatives exchange** — a market where individuals trade standardized contracts defined by the exchange
2. **CBOT** (1848): standardized grain quantities/qualities; developed the **to-arrive contract**
3. **CME** (1919) + **CBOT** → **CME Group** (includes NYMEX, **COMEX**, and **KCBT**)
4. **CBOE** (1973): calls on 16 stocks; puts added in 1977; now options on over 2,500 stocks and many indices
SAY:
Instead of writing a brand-new agreement every time, traders can use a **derivatives exchange**, where contracts have standardized terms defined by the exchange itself. [SHOW 1] Modern exchanges grew out of agriculture: the **Chicago Board of Trade (CBOT)** opened in 1848 to standardize grain trading and soon created the **to-arrive contract**. [SHOW 2] A rival, the **Chicago Mercantile Exchange (CME)**, opened in 1919; later they merged into the **CME Group**, which also includes **COMEX** and **KCBT**. [SHOW 3] For options, the **Chicago Board Options Exchange (CBOE)** began trading calls on 16 stocks in 1973, added puts in 1977, and now lists options on over 2,500 stocks. [SHOW 4]
SOURCE: [Hull §1.1, p. 2]

### Scene 3: How the clearing house and margin protect traders
TEMPLATE: worked_example
DEFINES: exchange clearing house, margin
SHOW:
1. Trade agreed: Trader A buys 100 ounces of gold from Trader B at \$1,450 per ounce
2. **Exchange clearing house** steps between A and B:
   - Trader A buys 100 ounces from the clearing house at \$1,450 per ounce
   - Trader B sells 100 ounces to the clearing house at \$1,450 per ounce
3. Term: **Margin** — funds each trader must deposit with the clearing house to ensure they honor their obligations
SAY:
Standardized terms solve the first hurdle. What about trust? Suppose Trader A agrees to buy 100 ounces of gold from Trader B at \$1,450 per ounce in the future. [SHOW 1] Once they agree, the **exchange clearing house** steps directly between them, becoming the counterparty to both sides: A buys from the clearing house, and B sells to the clearing house. [SHOW 2] To manage credit risk, the clearing house requires both traders to deposit **margin**—cash held to ensure each side honors its contract. [SHOW 3]
SOURCE: [Hull §1.1, pp. 2–3]

### Scene 4: Misconception about counterparty default on an exchange
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Left (Misconception): "If the trader on the other side of my exchange trade goes bankrupt, I lose my money."
2. Right (Correction): The **exchange clearing house** stands between both traders and requires **margin** from each side, so you do not have to worry about the other trader's creditworthiness.
SAY:
A common worry for beginners is: what if the stranger on the other side of my exchange trade goes bankrupt? [SHOW 1] That is a misconception. Because the **exchange clearing house** steps between you and the other trader—and collects **margin** from both sides—you never have to evaluate or worry about the creditworthiness of the specific person you traded with. [SHOW 2]
SOURCE: [Hull §1.1, pp. 2–3]

### Scene 5: From shouting in pits to computer matching
TEMPLATE: comparison_table
DEFINES: open outcry system, electronic trading, high-frequency and algorithmic trading
SHOW:
1. Table header: Trading Method | How Orders Are Matched | Key Trend
2. Row 1: **Open outcry system** | Traders meet on the physical exchange floor, shouting and using hand signals | Historically dominant; largely replaced
3. Row 2: **Electronic trading** | Traders enter orders at a keyboard; computers match buyers and sellers | Dominant today; spurred **high-frequency and algorithmic trading**
SAY:
Even the way exchange trades happen has transformed. [SHOW 1] Under the traditional **open outcry system**, traders stood together on a physical exchange floor, shouting and using hand signals to indicate trades. [SHOW 2] Today, exchanges have largely replaced open outcry with **electronic trading**, where traders type orders at a keyboard and a computer matches buyers and sellers. That shift has also driven rapid growth in **high-frequency and algorithmic trading**, where computer programs initiate trades, often without human intervention. [SHOW 3]
SOURCE: [Hull §1.1, p. 3]

## 1.2 Over-the-counter markets

### Scene 1: Where we are — stepping outside the exchange
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Where we are: Chapter 1, Section 1.2 — Over-the-counter markets
2. Link from 1.1: Exchange-traded markets use standardized contracts → What if a bank or corporation needs custom terms?
SAY:
[SHOW 1] In Section 1.1, we saw how exchanges standardize contracts and stand behind every trade. [SHOW 2] But large banks, fund managers, and corporations often want tailored contracts that no exchange lists. In Section 1.2, we step outside exchanges into the over-the-counter market—where those custom deals happen, how they are cleared, and how big the market really is.
SOURCE: [Hull §1.2, p. 3]

### Scene 2: How OTC trades are quoted and arranged
TEMPLATE: definition_card
DEFINES: over-the-counter (OTC) market, interdealer broker, market maker, bid price, offer price
SHOW:
1. Term: **Over-the-counter (OTC) market** — market outside exchanges where banks, financial institutions, fund managers, and corporations trade derivatives
2. Counterparties connect directly (phone/email) or via an **interdealer broker**
3. **Market maker** — dealer ready to quote both:
   - **Bid price** (price to take one side)
   - **Offer price** (price to take the other side)
SAY:
When institutions trade derivatives outside an exchange, they use the **over-the-counter (OTC) market**. [SHOW 1] Traditionally, participants arranged deals directly by phone and email, or found counterparties through an **interdealer broker**. [SHOW 2] For commonly traded instruments, banks often act as **market makers**, standing ready to quote both a **bid price**—where they will take one side of a transaction—and an **offer price**—where they will take the other side. [SHOW 3]
SOURCE: [Hull §1.2, p. 3]

### Scene 3: Two ways OTC trades are cleared
TEMPLATE: comparison_table
DEFINES: central counterparty (CCP), bilateral clearing, collateral
SHOW:
1. Table header: OTC Clearing Method | How It Works | Credit Risk Protection
2. Row 1: **Central counterparty (CCP)** | Stands between both parties like an exchange clearing house | Neither side bears the other's default risk
3. Row 2: **Bilateral clearing** | Two parties clear directly under a signed master agreement | Specifies termination rules and **collateral** (if any) to be posted
SAY:
Once an OTC trade is agreed, how is it cleared? There are two paths. [SHOW 1] First, a trade can go through a **central counterparty (CCP)**, which acts like an exchange clearing house and stands between both parties so neither bears the risk that the other defaults. [SHOW 2] Second, under **bilateral clearing**, the two parties clear directly with each other under an agreement covering when trades can terminate, how settlement is calculated, and what **collateral** must be posted. [SHOW 3]
SOURCE: [Hull §1.2, p. 3]

### Scene 4: The 2007 credit crisis and post-crisis OTC reforms
TEMPLATE: concept_card
DEFINES: systemic risk, swap execution facility (SEF)
SHOW:
1. Pre-2007: OTC markets largely unregulated → Lehman Brothers bankruptcy (September 15, 2008): 31:1 leverage, 3–4% asset drop, over a million OTC trades with 8,000 counterparties
2. Term: **Systemic risk** — risk that one institution's default triggers a ripple effect of defaults across the financial system
3. Three post-crisis reforms:
   - Standardized US OTC derivatives trade on **swap execution facilities (SEFs)**
   - Mandatory **CCP** clearing for most standardized derivatives
   - All trades reported to a **central registry**
SAY:
Before 2007, OTC markets were largely unregulated. Then came the credit crisis and the September 15, 2008 bankruptcy of Lehman Brothers, which had 31:1 leverage—so a 3–4% asset drop could wipe out capital—and held over a million OTC trades with about 8,000 counterparties. [SHOW 1] To curb **systemic risk**—the danger of a ripple effect of defaults—regulators enacted three major rules. [SHOW 2] Standardized US OTC derivatives must trade on **swap execution facilities (SEFs)** where possible, most standardized derivatives must clear through a **CCP**, and all trades must be reported to a central registry. [SHOW 3]
SOURCE: [Hull §1.2, pp. 3–5]

### Scene 5: How big is the OTC market? Principal vs. market value
TEMPLATE: worked_example
DEFINES: Bank for International Settlements (BIS), gross market value
SHOW:
1. **Bank for International Settlements (BIS)** data (December 2012):
   - OTC underlying principal: \$632.6 trillion
   - Exchange-traded underlying asset value: \$52.6 trillion
2. Concrete example: 1-year contract to buy 100 million US dollars with British pounds
   - Total principal amount = \$100 million
   - Value of the transaction = \$1 million
3. BIS **gross market value** of all OTC transactions (December 2012): about \$24.7 trillion
SAY:
Measured by underlying principal, the OTC market dwarfs exchanges: **Bank for International Settlements (BIS)** data for December 2012 shows \$632.6 trillion in OTC underlying principal versus \$52.6 trillion on exchanges. [SHOW 1] But principal is not the same as cash value. Consider a 1-year contract to buy 100 million US dollars with British pounds: the underlying principal is \$100 million, yet the transaction's value might be only \$1 million. [SHOW 2] Across the entire OTC market in December 2012, the BIS estimated **gross market value** at about \$24.7 trillion. [SHOW 3]
SOURCE: [Hull §1.2, pp. 5–6]

### Scene 6: Misconception about the \$632.6 trillion OTC market size
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Left (Misconception): "The \$632.6 trillion OTC figure means traders owe or could lose \$632.6 trillion in cash."
2. Right (Correction): \$632.6 trillion is total underlying principal, not market value; the BIS estimated **gross market value** at about \$24.7 trillion in December 2012.
SAY:
Headlines often cite \$632.6 trillion and make it sound like that much cash is owed or about to be lost. [SHOW 1] That confuses underlying principal with **gross market value**. Just as a \$100 million currency contract may be worth only \$1 million, the actual gross market value of all OTC contracts in December 2012 was about \$24.7 trillion. [SHOW 2]
SOURCE: [Hull §1.2, pp. 5–6]

## 1.3 Forward contracts

### Scene 1: Where we are — from OTC markets to forward contracts
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Where we are: Chapter 1, Section 1.3 — Forward contracts
2. Link from 1.2: OTC deals between banks and clients → The simplest OTC contract locks in a future price today
SAY:
[SHOW 1] In Section 1.2, we saw how banks and corporations trade custom contracts in the over-the-counter market. [SHOW 2] Now, in Section 1.3, we look at the simplest of those contracts—one that lets two parties lock in a future buying or selling price today, with no cash changing hands up front.
SOURCE: [Hull §1.3, p. 6]

### Scene 2: Spot vs. forward contracts and long vs. short positions
TEMPLATE: definition_card
DEFINES: spot contract, forward contract, long position, short position
SHOW:
1. Buying/selling almost immediately: **spot contract**
2. Buying/selling at a future time for a set price (OTC): **forward contract**
3. **Long position** — agrees to buy the underlying asset on the specified future date for the specified price
4. **Short position** — agrees to sell the same asset on the same date for the same price
SAY:
Suppose a company wants foreign currency right away versus 6 months from now. An agreement to buy or sell an asset almost immediately is a **spot contract**. [SHOW 1] By contrast, a **forward contract** is an over-the-counter agreement to buy or sell an asset at a certain future time for a certain price. [SHOW 2] One party takes a **long position**, agreeing to buy the asset on that future date. [SHOW 3] The other takes a **short position**, agreeing to sell it on the same date for the same price. [SHOW 4]
SOURCE: [Hull §1.3, p. 6]

### Scene 3: Reading Table 1.1 and locking in a 6-month currency forward
TEMPLATE: comparison_table
DEFINES: GBP (British pound), USD (US dollar)
SHOW:
1. Table 1.1: Spot and forward quotes for the USD/GBP exchange rate, May 6, 2013 (USD per GBP)
2. | Contract | Bid | Offer |
3. | Spot | 1.5541 | 1.5545 |
4. | 1-month forward | 1.5538 | 1.5543 |
5. | 3-month forward | 1.5533 | 1.5538 |
6. | 6-month forward | 1.5526 | 1.5532 |
7. US corporation (May 6, 2013) needs £1 million on November 6, 2013 → long 6-month forward at 1.5532 = \$1.5532 million (\$1,553,200)
SAY:
On May 6, 2013, a US treasurer knows the company must pay £1 million in 6 months, on November 6, 2013. [SHOW 1] Table 1.1 shows a bank's quotes in **USD** (US dollars) per **GBP** (British pound). [SHOW 2] In the spot market, the bank buys pounds at 1.5541 and sells at 1.5545. [SHOW 3] For 1, 3, and 6 months forward, it quotes both bid and offer rates. [SHOW 4] [SHOW 5] Using the 6-month forward offer of 1.5532, [SHOW 6] the company takes a long forward contract to buy £1 million for \$1,553,200. [SHOW 7]
SOURCE: [Hull §1.3, pp. 6–7]

### Scene 4: Calculating forward contract payoffs
TEMPLATE: formula_derivation
DEFINES: K (delivery price), S_T (spot price at maturity)
SHOW:
1. Symbols: `K` = delivery price; `S_T` = spot price at maturity
2. Long forward payoff per unit:
```latex
S_T - K
```
3. Case A (`S_T = 1.6000`, `K = 1.5532`):
```latex
1.6000 - 1.5532
```
4. Case A result: `\$0.0468` per £1 (`\$46,800` total: `\$1,600,000 − \$1,553,200`)
5. Case B (`S_T = 1.5000`, `K = 1.5532`):
```latex
1.5000 - 1.5532 = -\$0.0532\text{ per £1}
```
6. Case B total: negative value of `\$53,200`; Short forward payoff per unit:
```latex
K - S_T
```
SAY:
Let `K` be the agreed delivery price and `S_T` be the spot price at maturity. [SHOW 1] For a long forward position, the payoff per unit is the maturity spot price minus the delivery price. [SHOW 2] If the pound rises to 1.6000, we subtract 1.5532 from 1.6000 [SHOW 3] to get \$0.0468 per £1, or \$46,800 total. [SHOW 4] If the pound falls to 1.5000, [SHOW 5] the payoff is −\$0.0532 per £1, a negative value of \$53,200. For the short side, the payoff is the delivery price minus the spot price. [SHOW 6]
SOURCE: [Hull §1.3, p. 7]

### Scene 5: Misconception about walking away or paying up front
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Left (Misconception): "A forward buyer can walk away if the spot price drops below `K`, or must pay a fee up front to enter."
2. Right (Correction): Both sides make a **binding commitment**, so the payoff can be positive or negative—and it costs nothing to enter into a forward contract.
SAY:
Beginners often assume a forward buyer can walk away if the market price drops, or that entering the contract requires an up-front fee. [SHOW 1] Both ideas are wrong. In a forward contract, both sides make a binding commitment, so the payoff can be positive or negative—and because it costs nothing to enter, the payoff is also the trader's total gain or loss. [SHOW 2]
SOURCE: [Hull §1.3, p. 7]

### Scene 6: Preview — how spot prices, forward prices, and interest rates connect
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Non-dividend-paying stock: worth \$60; 1-year borrowing/lending rate = 5% → fair 1-year forward price = \$63
2. If forward price is \$67: borrow \$60, buy 1 share, sell forward for \$67 → net profit = \$4 in 1 year
3. If forward price is \$58: own stock → sell for \$60, buy back forward for \$58, invest \$60 at 5% (earns \$3) → \$5 better off
SAY:
Spot and forward prices are tightly linked by interest rates. Suppose a non-dividend-paying stock is worth \$60 and you can borrow or lend for 1 year at 5%. Grossing up \$60 by 5% gives a fair 1-year forward price of \$63. [SHOW 1] If the forward price were \$67, you could borrow \$60, buy 1 share, and sell it forward for \$67—netting \$4 in 1 year. [SHOW 2] If it were \$58, a stockholder could sell for \$60, buy back forward for \$58, and invest at 5% to earn \$3, ending up \$5 better off. [SHOW 3]
SOURCE: [Hull §1.3, pp. 7–8]

## 1.4 Futures contracts

### Scene 1: Where we are — moving forward agreements onto an exchange
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Where we are: Chapter 1, Section 1.4 — Futures contracts
2. Link from 1.3: Forward contracts trade OTC → What if we trade the same future-delivery obligation on an exchange?
SAY:
[SHOW 1] In Section 1.3, we saw how forward contracts let two parties lock in a future price in the over-the-counter market. [SHOW 2] Now, in Section 1.4, we bring that same idea onto an organized exchange—and see what an exchange must provide so strangers can trade future-delivery contracts with each other.
SOURCE: [Hull §1.4, p. 8]

### Scene 2: What a futures contract is and what exchanges provide
TEMPLATE: definition_card
DEFINES: futures contract
SHOW:
1. Term: **Futures contract** — an exchange-traded agreement between 2 parties to buy or sell an asset at a certain future time for a certain price
2. Because counterparties do not necessarily know each other, the exchange provides:
   - Standardized contract features
   - A guarantee that the contract will be honored
3. Largest exchanges: CBOT and CME (merged into CME Group); underlying assets include commodities (pork bellies, live cattle, sugar, wool, lumber, copper, aluminum, gold, tin) and financial assets (stock indices, currencies, Treasury bonds)
SAY:
Like a forward contract, a **futures contract** is an agreement between 2 parties to buy or sell an asset at a certain time in the future for a certain price, but it normally trades on an exchange. [SHOW 1] Because the 2 parties do not necessarily know each other, the exchange specifies standardized contract features and provides a guarantee that the contract will be honored. [SHOW 2] The largest futures exchanges, CBOT and CME, merged into the CME Group, listing futures on commodities and financial assets worldwide. [SHOW 3]
SOURCE: [Hull §1.4, p. 8]

### Scene 3: How futures prices are quoted and move with supply and demand
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Example quote: On September 1, the December futures price of gold is quoted as \$1,380 (exclusive of commissions)
2. Determined by supply and demand:
   - More traders want to go long than short → futures price goes up
   - More traders want to go short than long → futures price goes down
SAY:
Suppose on September 1, the December futures price of gold is quoted in the financial press as \$1,380. That is the price, exclusive of commissions, at which traders can agree to buy or sell gold for December delivery. [SHOW 1] Futures prices are determined just like any other market price—by the laws of supply and demand: if more traders want to go long than short, the price rises; if more want to go short than long, the price falls. [SHOW 2]
SOURCE: [Hull §1.4, p. 8]

### Scene 4: Misconception about futures prices and obligations
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Left (Misconception): "The exchange sets the futures price, and futures contracts represent a completely different obligation from forwards."
2. Right (Correction): Like forwards, futures obligate 2 parties to buy or sell an asset at a future time for a set price, and prices are set by **supply and demand**—the difference is exchange standardization and a performance guarantee.
SAY:
A common misconception is that the exchange sets futures prices, or that futures create a different economic obligation from forwards. [SHOW 1] In reality, both contracts obligate 2 parties to buy or sell an asset at a future time for a set price, and futures prices move purely with supply and demand. What makes futures different is that they trade on an exchange with standardized features and a performance guarantee. [SHOW 2]
SOURCE: [Hull §1.4, p. 8]

## 1.5 Options

### Scene 1: Where we are — from binding obligations to choices
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Where we are: Chapter 1, Section 1.5 — Options
2. Link from 1.4: Futures and forwards obligate both sides → What if you want the right to walk away?
SAY:
[SHOW 1] In Sections 1.3 and 1.4, we saw that forward and futures contracts lock both parties into a binding commitment. [SHOW 2] But what if you want protection or opportunity without being forced to buy or sell if the market moves against you? In Section 1.5, we introduce options—contracts that give you a choice rather than an obligation.
SOURCE: [Hull §1.5, pp. 8–9]

### Scene 2: Call options, put options, and exercise styles
TEMPLATE: definition_card
DEFINES: call option, put option, exercise price (strike price), expiration date (maturity), American option, European option
SHOW:
1. **Call option** — right to buy an asset by a certain date for a certain price
2. **Put option** — right to sell an asset by a certain date for a certain price
3. **Exercise price (strike price)** — fixed price in the contract; **Expiration date (maturity)** — date in the contract
4. **American option** — exercised any time up to expiration; **European option** — exercised only on the expiration date
5. Unlike forwards/futures, acquiring an option has an up-front cost; 1 US equity contract = 100 shares
SAY:
Imagine paying a small fee today for the right—without any obligation—to buy or sell a stock at a locked-in price. A **call option** gives you the right to buy, [SHOW 1] while a **put option** gives you the right to sell. [SHOW 2] That locked-in price is the **exercise price** or **strike price**, and the deadline is the **expiration date** or **maturity**. [SHOW 3] **American options** can be exercised any time up to expiration, whereas **European options** can be exercised only on the expiration date itself. [SHOW 4] Because you get this choice without obligation, options cost money up front, and 1 US stock option contract normally covers 100 shares. [SHOW 5]
SOURCE: [Hull §1.5, pp. 8–9]

### Scene 3: Misconception about American and European options
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Left (Misconception): "American options trade only in America, and European options trade only in Europe."
2. Right (Correction): *American* and *European* refer only to **when** the option can be exercised (any time up to expiration vs. only at expiration)—some options on North American exchanges are European.
SAY:
Beginners often hear "American option" and "European option" and assume those names tell you where the contract is traded. [SHOW 1] That is a misconception. The terms have nothing to do with geography—they only describe when you can exercise. In fact, some options traded on North American exchanges are European, though most exchange-traded stock options are American. [SHOW 2]
SOURCE: [Hull §1.5, p. 8 & fn. 3]

### Scene 4: Reading Google option quotes on the CBOE
TEMPLATE: comparison_table
DEFINES: GOOG (Google)
SHOW:
1. Table 1.2: CBOE call option quotes on **GOOG** (Google), May 8, 2013 (stock bid \$871.23, offer \$871.37)
2. | Strike price (\$) | June 2013 Bid / Offer | Sept. 2013 Bid / Offer | Dec. 2013 Bid / Offer |
3. | 820 | 56.00 / 57.50 | 76.00 / 77.80 | 88.00 / 90.30 |
4. | 880 | 15.00 / 15.60 | 41.00 / 41.60 | 55.00 / 56.30 |
5. | 920 | n.a. / n.a. | 24.80 / 25.60 | 37.90 / 39.40 |
6. Properties (Tables 1.2 & 1.3): Call prices decrease as strike increases; put prices increase as strike increases; longer maturity increases value
SAY:
Let us look at real quotes from the CBOE on May 8, 2013, for Google—ticker **GOOG**—when the stock traded at \$871.23 bid and \$871.37 offer. [SHOW 1] Table 1.2 lists call prices across 3 expiration dates: June 22, September 21, and December 21, 2013. [SHOW 2] Notice how at a \$820 strike, the December call offer is \$90.30, [SHOW 3] at \$880 it drops to \$56.30, [SHOW 4] and at \$920 it drops to \$39.40. [SHOW 5] Across Tables 1.2 and 1.3, call prices fall as strike rises, put prices rise as strike rises, and longer maturities add value. [SHOW 6]
SOURCE: [Hull §1.5, pp. 9–10]

### Scene 5: Worked example — buying a December \$880 Google call
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Trade: Buy 1 December 2013 **GOOG** call contract (100 shares), strike = \$880, offer price = \$56.30 per share
2. Initial cost:
```latex
100 \times \$56.30 = \$5,630
```
3. If stock stays at or below \$880 by December 21, 2013: option is not exercised → loss = \$5,630
4. If exercised when stock bid is \$1,000:
```latex
100 \times (\$1,000 - \$880) = \$12,000
```
5. Net profit (ignoring commissions and discounting):
```latex
\$12,000 - \$5,630 = \$6,370
```
SAY:
Suppose an investor buys 1 December call contract on Google with a \$880 strike at the \$56.30 offer price. [SHOW 1] Because 1 contract covers 100 shares, we multiply 100 by \$56.30 to get an up-front cost of \$5,630. [SHOW 2] If Google never rises above \$880 by December 21, 2013, the investor walks away and loses \$5,630. [SHOW 3] But if Google rallies to a \$1,000 bid, exercising lets the investor buy 100 shares at \$880 and sell at \$1,000—a \$12,000 gain, [SHOW 4] or \$6,370 net profit after subtracting the \$5,630 cost. [SHOW 5]
SOURCE: [Hull §1.5, p. 10 & fns. 4–5]

### Scene 6: Worked example — writing a September \$840 Google put
TEMPLATE: worked_example
DEFINES: writing the option
SHOW:
1. Term: **Writing the option** — selling an option (taking a short position); 4 participant types: buyers/sellers of calls and puts
2. Trade: Sell 1 September **GOOG** put contract (100 shares), strike = \$840, bid price = \$31.00
3. Immediate cash inflow:
```latex
100 \times \$31.00 = \$3,100
```
4. If stock stays above \$840: not exercised → profit = \$3,100
5. If exercised when stock is \$800:
```latex
100 \times (\$840 - \$800) = \$4,000\text{ gross loss}
```
6. Net loss after initial cash received:
```latex
\$4,000 - \$3,100 = \$900
```
SAY:
Every option trade also has a seller, and selling an option is called **writing the option**, giving 4 participant roles: buyers and sellers of calls and puts. [SHOW 1] Suppose an investor sells 1 September Google put with an \$840 strike at the \$31.00 bid. [SHOW 2] Multiplying 100 shares by \$31.00 brings an immediate \$3,100 cash inflow. [SHOW 3] If Google stays above \$840, the investor keeps all \$3,100. [SHOW 4] But if Google drops to \$800 and the buyer exercises, the seller must buy 100 shares at \$840—a \$4,000 gross loss, [SHOW 5] or \$900 net loss after the \$3,100 received. [SHOW 6]
SOURCE: [Hull §1.5, pp. 10–11]

## 1.6 Types of traders

### Scene 1: Where we are — who actually trades these contracts?
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Where we are: Chapter 1, Section 1.6 — Types of traders
2. Link from 1.5: We have seen forwards, futures, and options → Now: why do different traders use them?
SAY:
[SHOW 1] Over the past 3 sections, we have met the core derivative instruments: forwards, futures, and options. [SHOW 2] Now, in Section 1.6, we turn from the contracts to the people and institutions behind them—looking at why these markets attract so many participants and the 3 distinct goals that drive every derivatives trade.
SOURCE: [Hull §1.6, p. 11]

### Scene 2: Liquidity and the three categories of traders
TEMPLATE: definition_card
DEFINES: liquidity, hedgers, speculators, arbitrageurs
SHOW:
1. **Liquidity** — ease of finding someone to take the other side of a contract
2. **Hedgers** — use derivatives to reduce the risk from potential future movements in a market variable
3. **Speculators** — use derivatives to bet on the future direction of a market variable
4. **Arbitrageurs** — take offsetting positions in 2 or more instruments to lock in a profit
SAY:
When you want to buy a futures contract or option, someone else has to take the other side. Derivatives markets succeed because they attract diverse participants and therefore have great **liquidity**. [SHOW 1] Hull divides traders into 3 broad groups. **Hedgers** use derivatives to reduce risk from future price swings. [SHOW 2] **Speculators** use them to bet on which way a market variable will move. [SHOW 3] And **arbitrageurs** take offsetting positions in 2 or more instruments to lock in a profit. [SHOW 4]
SOURCE: [Hull §1.6, p. 11]

### Scene 3: Hedge funds — using derivatives for all three purposes
TEMPLATE: concept_card
DEFINES: hedge funds, funds of funds
SHOW:
1. **Hedge funds** — accept capital only from financially sophisticated individuals; relatively free of mutual-fund rules (redemptions, disclosure, leverage limits)
2. Scale & fees: about \$2 trillion invested worldwide; typical fees of 1 to 2% of assets invested plus 20% of profits (**funds of funds** invest in portfolios of hedge funds)
3. Three-step routine: set up speculative or arbitrage strategy → evaluate risks → hedge unacceptable risks with derivatives
SAY:
One major player uses derivatives for all 3 purposes: **hedge funds**. Unlike mutual funds, hedge funds accept capital only from financially sophisticated individuals and face far fewer rules on redemptions, disclosure, or leverage. [SHOW 1] Roughly \$2 trillion is invested in hedge funds worldwide, with managers typically charging 1 to 2% of assets plus 20% of profits, and **funds of funds** investing across multiple hedge funds. [SHOW 2] Often, a hedge fund uses derivatives to build a speculative or arbitrage position, evaluates its exposures, and then uses derivatives again to hedge away unacceptable risks. [SHOW 3]
SOURCE: [Hull §1.6, pp. 11–12]

### Scene 4: Misconception about what "hedge funds" do
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Left (Misconception): "Because they are called *hedge* funds, hedge funds only use derivatives to hedge and reduce risk."
2. Right (Correction): Hedge funds are big users of derivatives for **all 3** purposes—hedging, speculation, and arbitrage—and often take speculative or arbitrage positions first before hedging unwanted risks.
SAY:
Because of the name, many beginners assume "hedge funds" only use derivatives to hedge and eliminate risk. [SHOW 1] In reality, hedge funds are major users of derivatives for all 3 activities—hedging, speculation, and arbitrage. In fact, strategies like Long/Short Equities or Convertible Arbitrage start with a speculative or arbitrage idea, and then use hedging to strip out only the risks the manager does not want. [SHOW 2]
SOURCE: [Hull §1.6, pp. 11–12]

## 1.7 Hedgers

### Scene 1: Where we are — from trader types to how hedgers reduce risk
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Where we are: Chapter 1, Section 1.7 — Hedgers
2. Link from 1.6: 3 trader types (hedgers, speculators, arbitrageurs) → How hedgers use forwards and options
SAY:
[SHOW 1] In Section 1.6, we saw that derivatives markets bring together 3 broad groups of traders: hedgers, speculators, and arbitrageurs. [SHOW 2] Now, in Section 1.7, we focus on hedgers—companies and investors who already face price or exchange-rate risk and want to reduce it. We will compare 2 classic tools they use: forward contracts and options.
SOURCE: [Hull §1.7, p. 11]

### Scene 2: Hedging currency risk with forward contracts (ImportCo & ExportCo)
TEMPLATE: worked_example
DEFINES: forward hedge
SHOW:
1. ImportCo (May 6, 2013): must pay £10 million on August 6, 2013 → 3-month forward offer = 1.5538
2. ImportCo **forward hedge** payment:
```latex
£10,000,000 \times 1.5538 = \$15,538,000
```
3. ExportCo (May 6, 2013): will receive £30 million in 3 months → 3-month forward bid = 1.5533
4. ExportCo **forward hedge** receipt:
```latex
£30,000,000 \times 1.5533 = \$46,599,000
```
SAY:
Suppose on May 6, 2013, US-based ImportCo knows it must pay £10 million to a British supplier on August 6, 2013. Using the 3-month forward offer rate of 1.5538, [SHOW 1] ImportCo locks in its payment by multiplying £10,000,000 by 1.5538 to fix the cost at \$15,538,000. [SHOW 2] On the same day, ExportCo knows it will receive £30 million in 3 months and sells pounds at the 1.5533 bid rate, [SHOW 3] multiplying £30,000,000 by 1.5533 to lock in \$46,599,000. Both companies have used a **forward hedge** to eliminate exchange-rate uncertainty.
SOURCE: [Hull §1.7, pp. 11–12]

### Scene 3: Misconception about whether a hedge "must beat" the unhedged outcome
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Left (Misconception): "If ImportCo could have paid \$14,000,000 unhedged at 1.4000 instead of \$15,538,000 hedged, the hedge failed."
2. Right (Correction): The purpose of hedging is to **reduce risk**—there is no guarantee that the hedged outcome will be better than the unhedged outcome.
SAY:
What if the August exchange rate drops to 1.4000? Unhedged, ImportCo would pay only \$14,000,000 instead of \$15,538,000, leading beginners to think the hedge failed. [SHOW 1] That is a misconception. If the rate had jumped to 1.6000, ImportCo would have paid \$16,000,000 unhedged. [SHOW 2] The purpose of hedging is to reduce risk, not to beat the market—so there is never a guarantee that hedging will produce a better outcome than leaving the position unhedged.
SOURCE: [Hull §1.7, pp. 12–13]

### Scene 4: Hedging a stock holding with put options
TEMPLATE: worked_example
DEFINES: option hedge
SHOW:
1. Situation (May): investor owns 1,000 shares at \$28 per share; wants 2-month downside protection
2. **Option hedge**: buy 10 July put contracts (100 shares each), strike = \$27.50, price = \$1 per share
3. Cost per contract and total hedging cost:
```latex
100 \times \$1 = \$100 \quad\longrightarrow\quad 10 \times \$100 = \$1,000
```
4. Minimum guaranteed value: \$27,500 gross (\$26,500 net of the \$1,000 cost), while keeping upside above \$27.50
SAY:
Now suppose an investor owns 1,000 shares worth \$28 each in May and wants protection against a drop over the next 2 months. [SHOW 1] Instead of locking in a single price, the investor buys 10 July put contracts with a \$27.50 strike price at \$1 per share. [SHOW 2] Multiplying 100 shares by \$1 gives \$100 per contract, or \$1,000 total. [SHOW 3] This **option hedge** works like insurance: it guarantees at least \$27,500 gross—or \$26,500 after the \$1,000 fee—while letting the investor keep any gains if the stock rises. [SHOW 4]
SOURCE: [Hull §1.7, pp. 13–14]

### Scene 5: Comparing forward hedges and option hedges
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Table header: Feature | Forward Hedge | Option Hedge
2. Row 1: Goal | Neutralizes risk by fixing the price | Provides insurance against adverse moves
3. Row 2: Favorable price moves | Given up (price is locked) | Kept (investor still benefits)
4. Row 3: Up-front cost | \$0 to enter | Requires an up-front fee
SAY:
[SHOW 1] Forward contracts and options hedge risk in fundamentally different ways. [SHOW 2] A forward contract neutralizes risk by fixing the exact price the hedger will pay or receive. By contrast, an option acts like insurance, protecting against unfavorable moves [SHOW 3] while still letting the hedger benefit if prices move favorably. [SHOW 4] That extra flexibility is why options require an up-front fee, whereas entering a forward contract costs nothing.
SOURCE: [Hull §1.7, p. 14]

## 1.8 Speculators

### Scene 1: Where we are — from avoiding risk to taking a market position
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Where we are: Chapter 1, Section 1.8 — Speculators
2. Link from 1.7: Hedgers reduce risk → Speculators bet on whether an asset's price will rise or fall
SAY:
[SHOW 1] In Section 1.7, we saw how hedgers use forwards and options to avoid exposure to adverse price moves. [SHOW 2] Now, in Section 1.8, we meet speculators—traders who do the opposite. Instead of avoiding risk, speculators take a position in the market, betting that an asset's price will go up or go down using futures and options.
SOURCE: [Hull §1.8, p. 14]

### Scene 2: Speculating with futures — why margin creates leverage
TEMPLATE: worked_example
DEFINES: margin account, leverage
SHOW:
1. Situation (February): US speculator expects GBP to rise over 2 months; wants £250,000 exposure
2. Spot alternative (spot price = 1.5470):
```latex
250,000 \times \$1.5470 = \$386,750
```
3. Futures alternative: 4 CME April contracts (£62,500 each, futures price = 1.5410) → deposit \$5,000 per contract into a **margin account**:
```latex
4 \times \$5,000 = \$20,000
```
4. Term: **Leverage** — taking a large speculative position with a relatively small initial cash outlay
SAY:
Suppose in February a US speculator expects the British pound to strengthen over the next 2 months and wants a £250,000 position. [SHOW 1] Buying £250,000 in the spot market at 1.5470 requires multiplying 250,000 by \$1.5470, which costs \$386,750 up front. [SHOW 2] Instead, the speculator can buy 4 CME April futures contracts of £62,500 each at 1.5410, depositing just \$5,000 per contract—or \$20,000 total—into a **margin account**. [SHOW 3] That small outlay gives **leverage**: a large market position from very little initial cash. [SHOW 4]
SOURCE: [Hull §1.8, pp. 14–15]

### Scene 3: Comparing spot vs. futures outcomes (Table 1.4)
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Table 1.4: Speculation using spot and futures contracts (excluding interest)
2. | Possible trades | Buy £250,000 (Spot = 1.5470) | Buy 4 futures contracts (Futures = 1.5410) |
3. | Investment | \$386,750 | \$20,000 |
4. | Profit if April spot = 1.6000 | \$13,250 | \$14,750 |
5. | Profit if April spot = 1.5000 | −\$11,750 | −\$10,250 |
SAY:
[SHOW 1] [SHOW 2] Table 1.4 compares both trades over the next 2 months, excluding interest earned or paid. [SHOW 3] While spot requires \$386,750 and futures require \$20,000 in margin, both control £250,000. [SHOW 4] If the April spot rate rises to 1.6000, spot earns \$13,250 and futures earn \$14,750. [SHOW 5] If it falls to 1.5000, spot loses \$11,750 and futures lose \$10,250. Both gains and losses are large relative to the \$20,000 margin.
SOURCE: [Hull §1.8, pp. 14–15]

### Scene 4: Speculating with call options vs. buying shares (Table 1.5)
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Situation (October): \$2,000 to invest; stock = \$20; 2-month call (strike = \$22.50) = \$1 → 100 shares vs. 2,000 call options (20 contracts)
2. Table 1.5: Profits for \$2,000 speculation on a \$20 stock
3. | Investor's strategy | December stock price \$15 | December stock price \$27 |
4. | Buy 100 shares | −\$500 | \$700 |
5. | Buy 2,000 call options | −\$2,000 | \$7,000 |
SAY:
Options also give speculators leverage. Suppose in October a trader has \$2,000 to bet that a \$20 stock will rise over 2 months, and a \$22.50-strike call costs \$1. [SHOW 1] The trader can buy 100 shares or 2,000 call options—20 contracts. [SHOW 2] [SHOW 3] In Table 1.5, if the stock rises to \$27 by December, buying 100 shares earns \$700, [SHOW 4] while the 2,000 calls earn \$7,000. [SHOW 5] If the stock falls to \$15, shares lose \$500, while the calls expire worthless, losing the entire \$2,000.
SOURCE: [Hull §1.8, pp. 15–16]

### Scene 5: Misconception about downside risk in futures vs. options
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Left (Misconception): "Because both futures and options give speculators leverage, both carry the same kind of downside risk."
2. Right (Correction): With **futures**, both potential loss and potential gain are very large; when **buying options**, loss is limited to the amount paid for the options.
SAY:
Because both futures and options give speculators leverage, it is easy to assume they carry the same downside risk. [SHOW 1] That is a critical misconception. When a speculator uses futures, both potential gains and potential losses are very large. [SHOW 2] By contrast, when buying options, no matter how badly the market moves, the speculator's loss is strictly limited to the amount paid for the options.
SOURCE: [Hull §1.8, p. 16]

---

💡 We've covered Sections 1.7 and 1.8—would you like me to continue with **1.9 Arbitrageurs** and **1.10 Dangers** to finish Chapter 1's narration script?

## 1.9 Arbitrageurs

### Scene 1: Where we are — from taking bets to locking in riskless profits
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Where we are: Chapter 1, Section 1.9 — Arbitrageurs
2. Link from 1.8: Speculators bet on market direction → Arbitrageurs lock in riskless profits across 2 or more markets
SAY:
[SHOW 1] In Section 1.8, we saw how speculators use futures and options to bet on whether prices will rise or fall. [SHOW 2] Now, in Section 1.9, we meet the 3rd major group of market participants—arbitrageurs—who do not bet on direction at all, because they lock in riskless profits by trading across 2 or more markets at the exact same time.
SOURCE: [Hull §1.9, p. 16]

### Scene 2: What arbitrage is and how it works
TEMPLATE: definition_card
DEFINES: arbitrage
SHOW:
1. Concrete situation: The exact same stock trades on the New York Stock Exchange (NYSE) and the London Stock Exchange (LSE) at different prices
2. Intuition: Buy simultaneously in the cheaper market and sell in the more expensive market
3. Term: **Arbitrage** — locking in a riskless profit by simultaneously entering into transactions in 2 or more markets
SAY:
Imagine walking into 2 stores on the same street and seeing the exact same item priced lower in 1 store than the other. Financial markets occasionally show similar gaps—for instance, when the same company's stock trades on both the New York Stock Exchange and the London Stock Exchange. [SHOW 1] If you simultaneously buy in the cheaper market and sell in the costlier market, you lock in a gain with no directional risk. [SHOW 2] In finance, this is **arbitrage**: locking in a riskless profit by simultaneously entering into transactions in 2 or more markets. [SHOW 3]
SOURCE: [Hull §1.9, p. 16]

### Scene 3: Worked example — dual-listed stock arbitrage between New York and London
TEMPLATE: formula_derivation
DEFINES: none
SHOW:
1. Inputs: NYSE price = \$150 per share; LSE price = £100 per share; exchange rate = \$1.5300 per pound; trade size = 100 shares
2. Profit formula (symbolic):
```latex
\text{Profit} = \text{Shares} \times [(\text{Exchange rate} \times \text{London price}) - \text{New York price}]
```
3. Substituted values (as printed):
```latex
100[(\$1.53 \times 100) - \$150]
```
4. Result:
```latex
\$300\text{ (in the absence of transactions costs)}
```
5. Transactions costs: wipe out profit for a small investor, but a large investment bank with very low costs in both stock and FX markets finds it attractive
SAY:
Suppose a stock costs \$150 in New York and £100 in London when the exchange rate is \$1.5300 per pound, and an arbitrageur trades 100 shares. [SHOW 1] To find the risk-free profit, we multiply the number of shares by the London price converted into dollars minus the New York price. [SHOW 2] Substituting 100 shares, the \$1.53 exchange rate times £100, and the \$150 New York price [SHOW 3] gives a \$300 profit before transactions costs. [SHOW 4] Those costs would likely erase the gain for a small investor, but a large investment bank with very low costs will jump on it. [SHOW 5]
SOURCE: [Hull §1.9, pp. 16–17]

### Scene 4: Misconception about lasting "free money" and the no-arbitrage assumption
TEMPLATE: misconception_split
DEFINES: no-arbitrage assumption
SHOW:
1. Left (Misconception): "Arbitrageurs earn large, lasting riskless profits because price gaps between markets stay open."
2. Right (Correction): Buying in New York pushes the dollar price up and selling in London pushes the sterling price down until prices match; only very small gaps appear in practice.
3. Term: **No-arbitrage assumption** — the assumption that no arbitrage opportunities exist, which underpins most pricing arguments for futures, forwards, and options
SAY:
It is easy to think arbitrageurs sit on permanent pools of free money. [SHOW 1] In reality, arbitrage destroys itself almost immediately. As arbitrageurs buy shares in New York, supply and demand push the dollar price up; as they sell in London, the sterling price is driven down until both prices match at the exchange rate. [SHOW 2] Because profit-hungry arbitrageurs act so fast, major disparities rarely appear, and most pricing arguments in this book rely on the **no-arbitrage assumption**—the rule that no arbitrage opportunities exist. [SHOW 3]
SOURCE: [Hull §1.9, p. 17]

## 1.10 Dangers

### Scene 1: Where we are — when versatility turns dangerous
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Where we are: Chapter 1, Section 1.10 — Dangers
2. Link from 1.7–1.9: Derivatives serve hedgers, speculators, and arbitrageurs → That same versatility can lead to disasters
SAY:
[SHOW 1] Across Sections 1.7 through 1.9, we saw 3 very different uses of derivatives: hedging risk, speculating on direction, and locking in arbitrage profits. [SHOW 2] Now, in Section 1.10, we close Chapter 1 by looking at the flip side of that versatility—how traders authorized only to hedge or arbitrage can slip into speculating, and how institutions can miss hidden risks even when rules are followed.
SOURCE: [Hull §1.10, p. 17]

### Scene 2: Mandate drift and internal risk controls
TEMPLATE: concept_card
DEFINES: mandate, risk limits
SHOW:
1. Concrete problem: A trader authorized only to hedge or arbitrage switches—consciously or unconsciously—into speculating
2. **Mandate** — the authorized trading purpose assigned to a trader (hedging or arbitrage, rather than speculation)
3. Controls needed: define unambiguous **risk limits** (clear boundaries on permitted risk) and monitor traders' activities daily to ensure those limits are obeyed
SAY:
Because the exact same derivatives can be used for hedging, speculation, or arbitrage, a trader hired to reduce risk or find low-risk arbitrage can cross the line—consciously or unconsciously—into taking huge directional bets. [SHOW 1] When a trader drifts away from that authorized **mandate**, the losses can be disastrous. [SHOW 2] To prevent this, both financial and nonfinancial corporations must define clear, unambiguous **risk limits** for every trader and monitor their trading activities daily to make sure those limits are strictly obeyed. [SHOW 3]
SOURCE: [Hull §1.10, pp. 17–18]

### Scene 3: Famous rogue-trader losses (Business Snapshot 1.4)
TEMPLATE: comparison_table
DEFINES: DAX, CAC 40, Euro Stoxx 50, Nikkei 225
SHOW:
1. Business Snapshot 1.4: Traders with arbitrage mandates who switched to speculation
2. | Trader & Bank | Authorized Mandate & Markets | Outcome & Loss |
3. | Jérôme Kerviel, Société Générale (SocGen) | Joined compliance 2000; promoted 2005; arbitrage on **DAX**, **CAC 40**, **Euro Stoxx 50** | Uncovered January 2008; 3-day unwind → 4.9 billion euros loss |
4. | Nick Leeson, Barings Bank | 1990s arbitrage between **Nikkei 225** futures in Singapore and Osaka | Directional bets on Nikkei 225 → \$1 billion loss; destroyed 200-year-old bank |
5. | John Rusnak, Allied Irish Bank | Foreign exchange trading | Uncovered 2002; unauthorized FX trading → \$700 million loss |
SAY:
History shows how costly mandate drift can be. [SHOW 1] [SHOW 2] At Société Générale, Jérôme Kerviel joined compliance in 2000 and became a junior trader in 2005, tasked with arbitraging equity indices—the **DAX**, **CAC 40**, and **Euro Stoxx 50**. Instead, he hid massive directional bets with fictitious trades; unwinding them over 3 days in January 2008 cost 4.9 billion euros. [SHOW 3] In the 1990s, Nick Leeson had a similar arbitrage mandate on **Nikkei 225** futures, yet lost \$1 billion and destroyed 200-year-old Barings Bank. [SHOW 4] And in 2002, John Rusnak lost \$700 million in unauthorized currency trading at Allied Irish Bank. [SHOW 5]
SOURCE: [Hull §1.10, p. 18]

### Scene 4: Misconception about risk limits being enough on their own
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. Left (Misconception): "If a company sets risk limits and its traders follow them, it is safe from major derivatives losses."
2. Right (Correction): Even when traders obey risk limits, big mistakes happen if institutions misjudge underlying risks or ignore risk managers during good times (such as 2006–2007 before the July 2007 credit crisis).
3. Two essential questions: "What can go wrong?" and "If it does go wrong, how much will we lose?"
SAY:
It is tempting to think that once risk limits are set and followed, a bank is safe. [SHOW 1] That is a dangerous misconception. Leading up to the July 2007 credit crisis, many traders stayed within their limits, yet institutions underestimated both a steep drop in US house prices and the high correlation between mortgage defaults—while ignoring risk managers' warnings during the good times of 2006–2007. [SHOW 2] The key lesson is to always ask 2 questions dispassionately: "What can go wrong?" and "If it does go wrong, how much will we lose?" [SHOW 3]
SOURCE: [Hull §1.10, pp. 17–18]

### Scene 5: Chapter 1 recap — putting markets, contracts, and traders together
TEMPLATE: recap
DEFINES: none
SHOW:
1. Markets: Exchange-traded (standardized, clearing house + margin) vs. OTC (tailored, CCP or bilateral clearing)
2. Core contracts: Forwards & futures (binding obligation, \$0 to enter) vs. Options (right without obligation, up-front cost)
3. Traders: Hedgers (reduce risk), Speculators (bet with leverage), Arbitrageurs (lock in riskless profits) — plus strict risk controls
SAY:
We now have the complete map of Chapter 1. Derivatives trade either on standardized exchanges backed by clearing houses and margin, or in over-the-counter markets cleared through central counterparties or bilaterally. [SHOW 1] The core building blocks are forwards and futures—which obligate both sides at no up-front cost—and options, which grant a right without an obligation for a fee. [SHOW 2] Finally, these markets are driven by hedgers, speculators, and arbitrageurs, whose combined activity creates liquidity—provided institutions enforce clear risk limits and never stop asking what can go wrong. [SHOW 3]
SOURCE: [Hull §1, pp. 1–18]

---

That completes the continuous narration script for Chapter 1! Would you like to move on to Chapter 2's sections next, or refine any of the scenes we've drafted?

## Chapter 1 Wrap-Up

### Scene 1: Chapter 1 recap — key takeaways in teaching order
TEMPLATE: recap
DEFINES: none
SHOW:
1. **Derivatives & Exchanges (§1, §1.1):** Value depends on underlying variables; exchanges standardize contracts, and the clearing house uses margin to manage credit risk.
2. **OTC Markets (§1.2):** Custom trades clear via a CCP or bilaterally; post-2007 reforms add SEFs, mandatory CCP clearing, and central reporting.
3. **Forwards & Futures (§1.3–1.4):** Binding commitments at \$0 entry cost:
```latex
\text{Long payoff} = S_T - K \qquad \text{Short payoff} = K - S_T
```
4. **Options (§1.5):** Calls (buy) and puts (sell) grant a right without obligation for an up-front fee; American (any time) vs. European (at expiration).
5. **Hedgers (§1.7):** Forwards neutralize risk by fixing prices; options act like insurance.
6. **Speculators (§1.8):** Futures and options provide leverage; futures losses can be very large, while option buyers lose at most the option price.
7. **Arbitrageurs & Dangers (§1.9–1.10):** Riskless cross-market trades (e.g., `\$300` in New York vs. London) support the no-arbitrage assumption; clear risk limits must be monitored daily.
SAY:
Let us pull together the 7 big takeaways from Chapter 1. First, derivatives derive their value from underlying variables, and exchanges standardize contracts behind a clearing house and margin [SHOW 1]. Second, over-the-counter trades clear through a CCP or bilaterally under stricter post-2007 rules [SHOW 2]. Third, forwards and futures are binding commitments: a long forward pays the maturity spot price minus the delivery price, while a short forward pays the reverse [SHOW 3]. Fourth, options grant a right without obligation for a fee [SHOW 4]. Fifth, hedgers use forwards to lock in prices or options as insurance [SHOW 5]. Sixth, speculators gain leverage, though option buyers cap losses [SHOW 6]. Seventh, arbitrageurs keep prices aligned, and daily risk limits prevent mandate drift [SHOW 7].
SOURCE: [Hull §1, pp. 1–18] [33–42, 45–56, 58–72]

### Scene 2: Retrieval check 1 — forwards and futures vs. options
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Question: What is the key difference between entering a forward or futures contract versus buying a call option—in obligation, initial cost, and maximum loss?
2. Answer:
   - **Forward/futures:** \$0 to enter; **obligates** both parties; potential gain and potential loss are both very large.
   - **Buying a call option:** Up-front fee required; **right without obligation**; maximum loss is limited to the amount paid for the option.
SAY:
Before moving on, let us test your recall with 2 quick questions. Here is the first: what is the key difference between entering a forward or futures contract versus buying a call option—in obligation, initial cost, and maximum loss? [SHOW 1] Take a moment to answer in your own words. [PAUSE 3s] Let us check. A forward or futures contract costs nothing to enter, but it obligates both sides—so if the market moves against a trader, losses can be very large. By contrast, buying a call option requires an up-front fee, gives the holder a choice without an obligation, and caps the buyer's loss at the price paid for the option [SHOW 2].
SOURCE: [Hull §1.3, §1.5, §1.8, pp. 7–9, 16]

### Scene 3: Retrieval check 2 — trader types and why arbitrage disappears
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Question: How do hedgers, speculators, and arbitrageurs differ—and why do arbitrage opportunities not last?
2. Answer:
   - **Hedgers** reduce existing price risk; **speculators** bet on direction using leverage; **arbitrageurs** enter offsetting trades in 2 or more markets to lock in a riskless profit.
   - **Why it disappears:** Buying in the cheaper market pushes its price up and selling in the costlier market pushes its price down until prices match.
SAY:
Here is your second retrieval check: how do hedgers, speculators, and arbitrageurs differ—and why do arbitrage opportunities not last? [SHOW 1] Pause and formulate your answer. [PAUSE 3s] Here is the breakdown. Hedgers use derivatives to reduce risk they already face, speculators bet on future price direction with leverage, and arbitrageurs simultaneously enter offsetting transactions across 2 or more markets to lock in a riskless profit. Those opportunities vanish quickly because buying in the cheaper market drives its price up while selling in the costlier market drives its price down until the two prices become equivalent [SHOW 2].
SOURCE: [Hull §1.6, §1.9, pp. 11, 16–17] [57, 67–68]

### Scene 4: Closing bridge — preparing for Chapter 2 (Mechanics of futures markets)
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Completed: Chapter 1 — Introduction (markets, core contracts, trader types, and risk controls)
2. Up next: Chapter 2 — **Mechanics of futures markets**
   - How contracts are specified (asset, contract size, delivery rules)
   - Convergence of futures prices to spot prices
   - How initial margin, maintenance margin, and daily settlement work
   - OTC clearing (CCPs and collateral), quotes, delivery, order types, regulation, and forwards vs. futures
SAY:
You now have the complete big picture from Chapter 1 [SHOW 1]. In Chapter 2, Mechanics of Futures Markets, we open the hood on how futures actually run day to day [SHOW 2]. We will see how exchanges specify contract terms, why futures prices converge to spot prices at delivery, and how initial margin, maintenance margin, and daily settlement protect traders from default. We will also revisit OTC central counterparties and bilateral collateral, read real market quotes, trace delivery procedures, classify order types and regulation, and wrap up with a side-by-side comparison of forward versus futures contracts.
SOURCE: [Hull §2, pp. 24–44] [2, 81–146]

