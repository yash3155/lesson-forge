### Scene 1: Pose Chapter 5's big question with a concrete situation
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. "Own an asset later: Buy in the spot market today, or lock in a price via a forward or futures contract"
2. "Big Question: How are forward and futures prices related to today's spot price?"
3. "Forward contracts: 1 payment at maturity (no daily settlement), yet forward and futures prices for the same maturity are usually very close"
SAY: [SHOW 1] Imagine you want to own an asset at a future date. You could buy it today in the spot market, or lock in a price today using a forward contract or futures contract. [SHOW 2] That raises the central question of this chapter: how are forward and futures prices related to today's spot price? [SHOW 3] Because forward contracts have only 1 payment at maturity rather than daily settlement, we start by analyzing forward prices—knowing that forward and futures prices for the same maturity are usually very close.
SOURCE: [Book Ch. 5 intro, p. 104]

## 5.1 Investment assets vs. consumption assets

### Scene 2: Explain why asset classification comes before pricing formulas
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "Where we are: Linking spot prices to forward and futures prices"
2. "Step 1: Divide underlying assets into 2 categories based on why traders hold them"
3. "Why it matters: Determines whether arbitrage can pin down forward and futures prices"
SAY: [SHOW 1] To answer that pricing question, we cannot treat every asset the same way. [SHOW 2] Before writing any pricing formulas, we need to divide underlying assets into 2 categories based on why traders hold them. [SHOW 3] This distinction determines whether arbitrage arguments can pin down the forward or futures price directly from today's spot price.
SOURCE: [Book §5.1, p. 104]

### Scene 3: Define investment assets and consumption assets from concrete examples
TEMPLATE: definition_card
DEFINES: investment asset, consumption asset
SHOW:
1. "Examples: Stocks, bonds, gold, silver vs. copper, crude oil, corn, pork bellies"
2. "Key intuition: Assets held by some traders solely for investment can be traded whenever prices diverge"
3. "Investment asset: An asset held for investment purposes by at least some traders"
4. "Consumption asset: An asset held primarily for consumption, not normally held for investment"
SAY: [SHOW 1] Think about stocks, bonds, gold, and silver—traders hold them to build wealth. Now compare them with copper, crude oil, corn, and pork bellies, which businesses buy to use or process. [SHOW 2] When some traders hold an asset purely as a financial store of value, they will trade it whenever prices get out of line. [SHOW 3] We call the first group an investment asset—an asset held for investment purposes by at least some traders. [SHOW 4] We call the second group a consumption asset—an asset held primarily for consumption, not normally for investment.
SOURCE: [Book §5.1, p. 104]

### Scene 4: Correct the misconception that investment assets cannot have industrial uses
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. "Misconception: An investment asset must be held exclusively for investment (no industrial use)"
2. "Reality: It only needs some traders holding it solely for investment—silver has industrial uses yet is still an investment asset"
SAY: [SHOW 1] It is easy to assume that an investment asset must be held exclusively for investment, with no industrial uses. Under that view, silver would look like a consumption asset. [SHOW 2] In reality, an investment asset does not have to be held solely for investment by everyone. Silver has many industrial uses, yet it still counts as an investment asset because at least some traders hold it purely for investment.
SOURCE: [Book §5.1, p. 104]

### Scene 5: Compare pricing implications for investment vs. consumption assets
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Table header: "| Category | Examples | Can arbitrage determine forward/futures price from spot? |"
2. Row 1: "| Investment asset | Stocks, bonds, gold, silver | Yes (from spot price and observable variables) |"
3. Row 2: "| Consumption asset | Copper, crude oil, corn, pork bellies | No |"
SAY: [SHOW 1] Why does this split matter so much? [SHOW 2] For an investment asset like stocks, bonds, gold, or silver, arbitrage arguments let us determine the forward and futures price from the spot price and other observable market variables. [SHOW 3] For a consumption asset like copper, crude oil, corn, or pork bellies, we cannot pin down the forward or futures price that way.
SOURCE: [Book §5.1, p. 104]

## 5.2 Short selling

### Scene 6: Connect investment-asset arbitrage to selling an asset you do not own
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.1: Investment assets can be priced using arbitrage"
2. "Next tool needed: Selling an asset you do not own today and buying it back later"
3. "Why it matters: Powers key arbitrage strategies in forward pricing"
SAY: [SHOW 1] Now that we know investment assets can be priced using arbitrage, we need to look at one of the main trades those arbitrage strategies rely on. [SHOW 2] Sometimes an arbitrageur needs to sell an asset they do not own today and buy it back later. [SHOW 3] Understanding how that trade works—and what cash flows it creates—sets us up to derive forward prices in the next section.
SOURCE: [Book §5.2, p. 105]

### Scene 7: Define short selling and its operational rules
TEMPLATE: definition_card
DEFINES: short selling, shorting
SHOW:
1. "Concrete trade: Instruct a broker to sell 500 shares of company X you do not own"
2. "Mechanics: Broker borrows shares from an owner and sells them; later you buy 500 shares to replace them"
3. "Short selling (shorting): Selling an asset that is not owned (possible for some investment assets; subject to recall risk and possible borrowing fee)"
SAY: [SHOW 1] Suppose an investor instructs a broker to sell 500 shares of company X that the investor does not own. [SHOW 2] The broker borrows those 500 shares from an existing owner and sells them in the market. Later, the investor buys 500 shares back to replace the borrowed ones, profiting if the price fell or losing if it rose. [SHOW 3] This trade is called short selling, or simply shorting. Note that if the broker must return the shares and cannot borrow others, the investor is forced to close out early, and a borrowing fee may apply.
SOURCE: [Book §5.2, p. 105]

### Scene 8: Walk through the April–May–July short-sale cash flows and net gain
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "Short 500 shares in April at \$120; \$1/share dividend in May; close out in July at \$100 (no borrowing fee)"
2. ```latex
\text{April inflow} = 500 \times \$120 = \$60,000
```
3. ```latex
\text{May dividend outflow} = 500 \times \$1 = \$500
```
4. ```latex
\text{July buyback outflow} = 500 \times \$100 = \$50,000
```
5. ```latex
\text{Net gain} = \$60,000 - \$500 - \$50,000 = \$9,500
```
SAY: [SHOW 1] Let's trace the numbers for an investor who shorts 500 shares in April at \$120, pays a \$1 per share dividend in May, and buys the shares back in July at \$100, assuming no borrowing fee. [SHOW 2] In April, selling 500 shares at \$120 brings in \$60,000. [SHOW 3] Because a short seller must pay any dividends to the broker for the original owner, May creates a \$500 outflow for 500 shares at \$1 each. [SHOW 4] In July, buying 500 shares at \$100 costs \$50,000. [SHOW 5] Subtracting the \$500 dividend and \$50,000 buyback from \$60,000 leaves a net gain of \$9,500.
SOURCE: [Book §5.2, pp. 105–106]

### Scene 9: Show that short-sale cash flows mirror purchasing the shares (Table 5.1)
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Table header: "| Month | Purchase of 500 shares | Short sale of 500 shares |"
2. Row 1: "| April | Purchase 500 shares for \$120: -\$60,000 | Borrow 500 shares and sell for \$120: +\$60,000 |"
3. Row 2: "| May | Receive dividend: +\$500 | Pay dividend: -\$500 |"
4. Row 3: "| July | Sell 500 shares for \$100: +\$50,000 | Buy 500 shares for \$100 & replace: -\$50,000 |"
5. Row 4: "| Net profit | -\$9,500 | +\$9,500 |"
SAY: [SHOW 1] Comparing the cash flows side by side reveals a clean symmetry. [SHOW 2] Buying 500 shares in April costs \$60,000, [SHOW 3] earns a \$500 dividend in May, [SHOW 4] and brings in \$50,000 when sold in July—a net loss of \$9,500. [SHOW 5] Shorting 500 shares flips every single sign: +\$60,000 in April, -\$500 in May, and -\$50,000 in July, for a net profit of +\$9,500, assuming no borrowing fee.
SOURCE: [Book §5.2, p. 106]

### Scene 10: Recap the asset split and short-selling mechanics
TEMPLATE: recap
DEFINES: none
SHOW:
1. "Chapter 5 foundations ready"
2. "5.1: Investment assets (arbitrage pricing applies) vs. consumption assets (arbitrage equality does not)"
3. "5.2: Short selling borrows & sells an asset, pays interim income, and buys back later—mirroring a purchase"
SAY: [SHOW 1] Together, these 2 sections give us the building blocks for arbitrage pricing. [SHOW 2] First, we distinguish investment assets from consumption assets, because only investment assets let us lock in forward prices via arbitrage. [SHOW 3] Second, short selling lets a trader sell a borrowed investment asset today, pay any interim income, and buy it back later—creating cash flows that mirror a standard purchase.
SOURCE: [Book §5.1–5.2, pp. 104–106]

🎬 Want me to continue the script for Sections 5.3 and 5.4 (assumptions, notation, and deriving the forward price for an investment asset)?

## 5.3 Assumptions and notation

### Scene 11: Connect short selling to the assumptions and notation needed for pricing
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.2: Short selling lets traders sell a borrowed investment asset today and buy it back later"
2. "Next step: Set clear market assumptions and standard symbols"
3. "Why it matters: Arbitrage pricing formulas require exact rules and shared notation"
SAY: [SHOW 1] In the last section, we saw how short selling lets traders sell a borrowed investment asset today and replace it later. [SHOW 2] Before we use that tool to derive forward prices, we need to state our simplifying market assumptions and establish standard notation. [SHOW 3] Setting these rules and symbols up front ensures our arbitrage arguments are precise and consistent across the rest of the chapter.
SOURCE: [Book §5.3, p. 106]

### Scene 12: State the 4 market assumptions for key participants
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. "Assumption 1: No transaction costs when trading"
2. "Assumption 2: Same tax rate on all net trading profits"
3. "Assumption 3: Can borrow and lend money at the same risk-free rate of interest"
4. "Assumption 4: Take advantage of arbitrage opportunities as they occur"
SAY: [SHOW 1] We make 4 simplifying assumptions about market participants. First, there are no transaction costs when trading. [SHOW 2] Second, all net trading profits are subject to the same tax rate. [SHOW 3] Third, participants can borrow and lend money at the exact same risk-free interest rate. [SHOW 4] Fourth, these participants actively take advantage of arbitrage opportunities whenever they appear, which quickly pushes prices back into line.
SOURCE: [Book §5.3, p. 106]

### Scene 13: Correct the misconception that assumptions must hold for every trader
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. "Misconception: All 4 assumptions must hold for every investor in the market"
2. "Reality: They only need to be approximately true for a few key participants, such as large derivatives dealers"
SAY: [SHOW 1] Looking at those 4 assumptions, it is easy to think they are unrealistic because most everyday investors pay trading fees and face higher borrowing rates. [SHOW 2] In reality, we do not need these assumptions to hold for everyone. They only need to be true, or approximately true, for a few key market participants like large derivatives dealers, whose arbitrage trades determine the link between forward and spot prices.
SOURCE: [Book §5.3, p. 106]

### Scene 14: Define the 4 core pricing symbols and the risk-free rate
TEMPLATE: definition_card
DEFINES: T, S_0, F_0, r, risk-free rate
SHOW:
1. "T: Time until delivery date in a forward or futures contract (in years)"
2. "S_0: Price of the underlying asset today"
3. "F_0: Forward or futures price today"
4. "r: Zero-coupon risk-free rate per annum (continuously compounded) for an investment maturing in T years"
SAY: [SHOW 1] Throughout this chapter, we use 4 core symbols. T is the time until the delivery date in a forward or futures contract, measured in years. [SHOW 2] S_0 is the price of the underlying asset today. [SHOW 3] F_0 is the forward or futures price today. [SHOW 4] Finally, r is the continuously compounded zero-coupon risk-free rate per year for a T-year maturity—meaning there is no credit risk, traditionally proxied by LIBOR with other alternatives used after the crisis.
SOURCE: [Book §5.3, p. 106]

## 5.4 Forward price for an investment asset

### Scene 15: Link notation to pricing an investment asset with no income
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.3: We have our 4 dealer assumptions and symbols (T, S_0, F_0, r)"
2. "Starting case: An investment asset that provides no income (non-dividend-paying stock or zero-coupon bond)"
3. "Goal: Pin down F_0 directly from S_0, r, and T"
SAY: [SHOW 1] With our 4 assumptions and symbols in place, we are ready to price our first contract. [SHOW 2] The easiest forward contract to analyze is one written on an investment asset that pays no income, such as a non-dividend-paying stock or a zero-coupon bond. [SHOW 3] Let's see how arbitrage pins down the forward price today directly from the spot price, the risk-free rate, and the time to maturity.
SOURCE: [Book §5.4, p. 107]

### Scene 16: Walk through the \$40 stock arbitrage example at \$43 and \$39
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "Non-dividend-paying stock: S_0 = \$40, T = 3 months (3/12 years), r = 5% per annum"
2. ```latex
\text{Loan repayment} = 40e^{0.05 \times 3/12} = \$40.50
```
3. ```latex
\text{If } F_0 = \$43: \quad \text{Profit} = \$43.00 - \$40.50 = \$2.50
```
4. ```latex
\text{If } F_0 = \$39: \quad \text{Profit} = \$40.50 - \$39.00 = \$1.50
```
SAY: [SHOW 1] Consider a 3-month forward contract on a non-dividend-paying stock currently worth \$40, when the 3-month risk-free rate is 5% per year. [SHOW 2] Borrowing or investing \$40 at 5% for 3 months grows to \$40.50. [SHOW 3] If the forward price is \$43, an arbitrageur borrows \$40, buys 1 share, and shorts the forward contract—delivering the share for \$43, repaying \$40.50, and locking in \$2.50. [SHOW 4] If the forward price is \$39, the arbitrageur shorts 1 share for \$40, invests it to \$40.50, and buys it back via a long forward for \$39, netting \$1.50.
SOURCE: [Book §5.4, pp. 107–108]

### Scene 17: Compare the 2 arbitrage strategies in Table 5.2
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Table header: "| Timing | Forward Price = \$43 | Forward Price = \$39 |"
2. Row 1: "| Action now | Borrow \$40 at 5% for 3 months; buy 1 unit; short forward at \$43 | Short 1 unit for \$40; invest \$40 at 5% for 3 months; long forward at \$39 |"
3. Row 2: "| Action in 3 months | Sell asset for \$43; repay \$40.50 loan | Buy asset for \$39; close short; receive \$40.50 |"
4. Row 3: "| Profit realized | \$2.50 | \$1.50 |"
SAY: [SHOW 1] Table 5.2 puts both arbitrage trades side by side. [SHOW 2] When the forward price is \$43, you buy the asset with borrowed cash and lock in a sale at \$43. When it is \$39, you short the asset, invest the cash, and lock in a purchase at \$39. [SHOW 3] In 3 months, both strategies unwind with zero price risk. [SHOW 4] The first strategy profits whenever the forward price exceeds \$40.50, and the second profits whenever it is below \$40.50—so no-arbitrage forces the forward price to be exactly \$40.50.
SOURCE: [Book §5.4, p. 108]

### Scene 18: Derive Equation (5.1) and verify it with the stock example
TEMPLATE: formula_derivation
DEFINES: equation (5.1)
SHOW:
1. ```latex
F_0 = S_0 e^{rT} \quad (5.1)
```
2. ```latex
F_0 = 40 e^{0.05 \times 0.25}
```
3. ```latex
F_0 = \$40.50
```
4. "If F_0 > S_0 e^{rT}: buy asset, short forward. If F_0 < S_0 e^{rT}: short asset, long forward."
SAY: [SHOW 1] Generalizing to any investment asset with no income gives equation (5.1): the forward price today equals the spot price compounded forward at the risk-free rate over the contract's maturity. [SHOW 2] Plugging in our stock's \$40 spot price, 5% rate, and 0.25-year maturity [SHOW 3] confirms the \$40.50 forward price we just found. [SHOW 4] Whenever the market forward price is above this level, arbitrageurs buy the asset and short forwards; whenever it is below, they short the asset and go long forwards.
SOURCE: [Book §5.4, p. 108]

### Scene 19: Apply Equation (5.1) to a zero-coupon bond in Example 5.1
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "4-month forward on a 1-year zero-coupon bond: S_0 = \$930, T = 4/12, r = 0.06 (6%)"
2. ```latex
F_0 = S_0 e^{rT}
```
3. ```latex
F_0 = 930 e^{0.06 \times 4/12}
```
4. ```latex
F_0 = \$948.79
```
SAY: [SHOW 1] Now let's look at Example 5.1: a 4-month forward contract to buy a 1-year zero-coupon bond currently priced at \$930, when the 4-month continuously compounded risk-free rate is 6% per year. [SHOW 2] Because a zero-coupon bond pays no income, we apply equation (5.1), compounding today's bond price forward at the risk-free rate. [SHOW 3] Substituting the \$930 spot price, 0.06 rate, and 4/12 years to delivery [SHOW 4] gives a forward price of \$948.79, which would be the delivery price in a contract negotiated today.
SOURCE: [Book §5.4, pp. 108–109]

### Scene 20: Correct the misconception behind Kidder Peabody's 1994 mistake
TEMPLATE: misconception_split
DEFINES: strip
SHOW:
1. "Misconception (Kidder Peabody, 1994): Buying a Treasury strip at \$70 and selling it 3 months forward at \$70.70 creates a free profit"
2. "Reality: Forward price = 70 e^{0.04 \times 3/12} = \$70.70—the \$0.70 difference only covers financing costs at 4%"
SAY: [SHOW 1] In 1994, a trader at Kidder Peabody created zero-coupon bonds—called strips—by separating a Treasury bond's cash flows, then bought strips at \$70 and sold them in the 3-month forward market at \$70.70, mistaking that gap for arbitrage profit. [SHOW 2] In reality, at a 4% risk-free rate, compounding \$70 forward for 3 months equals \$70.70. For a no-income asset, the forward price is higher than the spot price solely because of the cost of financing the spot purchase.
SOURCE: [Book §5.4, p. 109]

### Scene 21: Show why Equation (5.1) still holds when short sales are not possible
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. "What if short selling is impossible or incurs a borrowing fee?"
2. "Key fact: By definition, some traders already hold an investment asset purely for investment"
3. "If F_0 < S_0 e^{rT}: Existing owners sell the asset for S_0, invest proceeds at r for T years, and go long a forward contract—gaining S_0 e^{rT} - F_0"
SAY: [SHOW 1] What if an investment asset cannot be shorted, or borrowing it carries a fee? [SHOW 2] It turns out equation (5.1) still holds. By definition, an investment asset is already held by some traders purely for investment. [SHOW 3] If the forward price ever drops below the spot price compounded at the risk-free rate, those existing owners can sell the asset, invest the cash at the risk-free rate, and take a long forward position—improving their outcome without needing to short anything.
SOURCE: [Book §5.4, p. 109]

### Scene 22: Recap the assumptions, notation, and no-income forward pricing formula
TEMPLATE: recap
DEFINES: none
SHOW:
1. "§5.3: 4 dealer assumptions + 4 symbols (T, S_0, F_0, r)"
2. "§5.4: For an investment asset with no income, F_0 = S_0 e^{rT}"
3. "Next: What happens when the asset pays known cash income or a known yield?"
SAY: [SHOW 1] To recap, we set 4 dealer-level market assumptions and defined our 4 core symbols: maturity T, spot price S_0, forward price F_0, and risk-free rate r. [SHOW 2] Using no-arbitrage, we proved that an investment asset paying no income has a forward price equal to its spot price compounded at the risk-free rate, even if short sales are restricted. [SHOW 3] Next, we will extend this formula to assets that pay known cash income or a known yield.
SOURCE: [Book §5.3–5.4, pp. 106–109]

🎬 Ready to continue with Sections 5.5 and 5.6 (known cash income and known yield)?
## 5.5 Known income

### Scene 23: Link no-income pricing to assets that pay predictable cash income
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.4: For an investment asset with no income, F_0 = S_0 e^{rT}"
2. "Next case: Investment assets that pay predictable cash income (coupon-bearing bonds, dividend-paying stocks)"
3. "Why it matters: Expected cash payouts reduce the net cost of carrying the asset to delivery"
SAY: [SHOW 1] In the last section, we proved that for an investment asset with no income, the forward price is simply today's spot price compounded at the risk-free rate. [SHOW 2] Many real-world investment assets, however, pay predictable cash income during the contract's life, such as coupon-bearing bonds or stocks with known dividends. [SHOW 3] Because the holder collects that cash before delivery, we need to adjust our arbitrage argument to account for it.
SOURCE: [Book §5.5, p. 110]

### Scene 24: Walk through the \$900 coupon-bond arbitrage example
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "9-month forward on a coupon bond: S_0 = \$900, \$40 coupon in 4 months, 4-month rate = 3%, 9-month rate = 4%"
2. ```latex
\text{PV of coupon} = 40e^{-0.03 \times 4/12} = \$39.60
```
3. ```latex
\text{Remaining financed amount} = \$900 - \$39.60 = \$860.40 \rightarrow 860.40e^{0.04 \times 0.75} = \$886.60
```
4. ```latex
\text{If } F_0 = \$910: \text{Profit} = 910.00 - 886.60 = \$23.40 \quad | \quad \text{If } F_0 = \$870: \text{Profit} = 886.60 - 870 = \$16.60
```
SAY: [SHOW 1] Consider a 9-month forward contract on a coupon bond currently priced at \$900, with a \$40 coupon expected in 4 months, when the 4-month and 9-month risk-free rates are 3% and 4% per annum. [SHOW 2] Discounting the \$40 coupon for 4 months at 3% gives a present value of \$39.60. [SHOW 3] Subtracting \$39.60 leaves \$860.40 to finance for 9 months at 4%, which grows to \$886.60. [SHOW 4] If the forward price is \$910, borrowing to buy the bond and shorting the forward locks in \$23.40; if it is \$870, shorting the bond, investing the proceeds, and going long the forward nets \$16.60.
SOURCE: [Book §5.5, p. 110]

### Scene 25: Compare both coupon-bond arbitrage trades in Table 5.3
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Table header: "| Timing | Forward price = \$910 | Forward price = \$870 |"
2. Row 1: "| Action now | Borrow \$900 (\$39.60 for 4 mos, \$860.40 for 9 mos); buy 1 unit; short forward at \$910 | Short 1 unit for \$900; invest \$39.60 for 4 mos and \$860.40 for 9 mos; long forward at \$870 |"
3. Row 2: "| Action in 4 months | Receive \$40 income; repay first loan with interest | Receive \$40 from 4-month investment; pay \$40 income on asset |"
4. Row 3: "| Action in 9 months | Sell asset for \$910; repay \$886.60 second loan | Receive \$886.60 from 9-month investment; buy asset for \$870; close short |"
5. Row 4: "| Profit realized | \$23.40 | \$16.60 |"
SAY: [SHOW 1] Table 5.3 summarizes both trades step by step. [SHOW 2] Today, both strategies split the \$900 into \$39.60 for 4 months and \$860.40 for 9 months. [SHOW 3] At month 4, the \$40 coupon exactly settles the 4-month loan or funds the short-sale coupon obligation. [SHOW 4] At month 9, the 9-month loan or investment settles at \$886.60 against the forward delivery. [SHOW 5] Since any forward price above \$886.60 yields a profit of \$23.40 at \$910, and any price below yields \$16.60 at \$870, no-arbitrage pins the forward price to \$886.60.
SOURCE: [Book §5.5, p. 111]

### Scene 26: Generalize known-income pricing to Equation (5.2)
TEMPLATE: formula_derivation
DEFINES: I, equation (5.2)
SHOW:
1. ```latex
F_0 = (S_0 - I)e^{rT} \quad (5.2)
```
2. ```latex
F_0 = (900.00 - 39.60)e^{0.04 \times 0.75}
```
3. ```latex
F_0 = \$886.60
```
4. "If F_0 > (S_0 - I)e^{rT}: buy asset, short forward. If F_0 < (S_0 - I)e^{rT}: short asset (or sell if owned), long forward."
SAY: [SHOW 1] Generalizing this result, let I denote the present value of all known cash income during the forward contract's life. Equation (5.2) states that the forward price equals today's spot price minus the present value of that income, compounded forward at the risk-free rate. [SHOW 2] Substituting our bond's \$900.00 price, \$39.60 income present value, 4% rate, and 0.75-year maturity [SHOW 3] returns \$886.60. [SHOW 4] Whenever the market forward price deviates from this value, arbitrageurs—or existing owners if short sales are restricted—trade to capture the gap.
SOURCE: [Book §5.5, pp. 110–111]

### Scene 27: Apply Equation (5.2) to a dividend-paying stock in Example 5.2
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "10-month forward on a stock: S_0 = \$50, r = 8% per annum, dividends = \$0.75 after 3, 6, and 9 months"
2. ```latex
I = 0.75e^{-0.08 \times 3/12} + 0.75e^{-0.08 \times 6/12} + 0.75e^{-0.08 \times 9/12} = 2.162
```
3. ```latex
F_0 = (S_0 - I)e^{rT}
```
4. ```latex
F_0 = (50 - 2.162)e^{0.08 \times 10/12} = \$51.14
```
SAY: [SHOW 1] Let's apply this to Example 5.2: a 10-month forward contract on a \$50 stock when the risk-free rate is 8% per annum for all maturities, and \$0.75 dividends are expected at 3, 6, and 9 months. [SHOW 2] First, we discount each \$0.75 dividend at 8% and sum them, giving a present value of 2.162. [SHOW 3] Next, we use equation (5.2) to subtract that income present value from the spot price and compound forward. [SHOW 4] Subtracting 2.162 from 50 and compounding for 10/12 of a year at 8% gives a forward price of \$51.14.
SOURCE: [Book §5.5, p. 111]

## 5.6 Known yield

### Scene 28: Link known dollar income to income expressed as a percentage yield
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.5: When dollar income PV is I, F_0 = (S_0 - I)e^{rT}"
2. "Next case: Income is known as a percentage of the asset's price when paid"
3. "Why it matters: Lets us price forwards on assets with proportional payouts, like stock indices and currencies"
SAY: [SHOW 1] So far, we have handled assets that pay fixed dollar amounts of cash. [SHOW 2] Often, though, an asset's payout is known as a percentage of its price at the time the income is paid—what we call a known yield. [SHOW 3] Learning to handle a known yield gives us a clean formula that will later power our pricing of stock index and currency contracts.
SOURCE: [Book §5.6, p. 112]

### Scene 29: Define known yield and continuous yield rate q
TEMPLATE: definition_card
DEFINES: known yield, q
SHOW:
1. "Example: 5% annual yield = 5% paid once a year (annual compounding), or 2.5% paid twice a year (5% semiannual compounding)"
2. "Convention: Like interest rates in §4.2, yields are normally measured with continuous compounding"
3. "q: Average yield per annum on an asset during the life of a forward contract, with continuous compounding"
SAY: [SHOW 1] Suppose an asset provides a 5% annual yield. If it pays 5% once a year, that is 5% with annual compounding; if it pays 2.5% twice a year, that is 5% per annum with semiannual compounding. [SHOW 2] Just as we measure interest rates with continuous compounding, we normally convert yields to continuous compounding too. [SHOW 3] We define q as the asset's average continuously compounded yield per year during the life of the forward contract.
SOURCE: [Book §5.6, p. 112]

### Scene 30: Present the known-yield forward pricing formula, Equation (5.3)
TEMPLATE: formula_derivation
DEFINES: equation (5.3)
SHOW:
1. ```latex
F_0 = S_0 e^{(r - q)T} \quad (5.3)
```
2. "Intuition: Earning yield q offsets financing cost r, reducing the net growth rate to r - q"
SAY: [SHOW 1] When an asset provides a continuously compounded yield q, equation (5.3) shows that the forward price equals today's spot price compounded forward at the risk-free rate minus that yield. [SHOW 2] Intuitively, the yield earned by holding the asset offsets part of the financing cost, so the forward price grows from the spot price at the net rate of the risk-free rate minus the yield.
SOURCE: [Book §5.6, p. 112]

### Scene 31: Correct the misconception of plugging non-continuous yields directly into Equation (5.3)
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. "Misconception: An asset paying 2% once in 6 months (4% p.a. semiannual) uses q = 0.04 in F_0 = S_0 e^{(r-q)T}"
2. "Reality: Convert to continuous compounding first (equation 4.3)—4% semiannual becomes 3.96% continuous, so q = 0.0396"
SAY: [SHOW 1] If an asset pays 2% once in 6 months—which is 4% per annum with semiannual compounding—it is tempting to plug 0.04 straight into the formula for the yield. [SHOW 2] In reality, equation (5.3) requires a continuously compounded yield. Converting 4% per annum semiannually into continuous compounding gives 3.96% per annum, so we must use 0.0396.
SOURCE: [Book §5.6, p. 112]

### Scene 32: Solve Example 5.3 with a 6-month forward on a \$25 asset
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "6-month forward: S_0 = \$25, r = 0.10 (10%), T = 0.5 years, q = 0.0396 (3.96% continuous)"
2. ```latex
F_0 = S_0 e^{(r - q)T}
```
3. ```latex
F_0 = 25 e^{(0.10 - 0.0396) \times 0.5}
```
4. ```latex
F_0 = \$25.77
```
SAY: [SHOW 1] Let's finish with Example 5.3: a 6-month forward contract on a \$25 asset when the risk-free rate is 10% per annum and the continuously compounded yield is 3.96% per annum. [SHOW 2] We start with equation (5.3), compounding the spot price at the risk-free rate minus the yield. [SHOW 3] Plugging in \$25 for the spot price, 0.10 for the risk-free rate, 0.0396 for the yield, and 0.5 years for maturity [SHOW 4] gives a forward price of \$25.77.
SOURCE: [Book §5.6, p. 112]

### Scene 33: Recap known-income and known-yield forward pricing
TEMPLATE: recap
DEFINES: none
SHOW:
1. "§5.5 Known cash income (PV = I): F_0 = (S_0 - I)e^{rT}"
2. "§5.6 Known continuous yield (q): F_0 = S_0 e^{(r - q)T}"
3. "Next: How do we value an existing forward contract after it has been entered into?"
SAY: [SHOW 1] To recap, when an investment asset pays known cash income with present value I, we subtract that present value from the spot price before compounding at the risk-free rate. [SHOW 2] When it pays a known continuously compounded yield q, we compound the spot price at the risk-free rate minus the yield. [SHOW 3] Next, we will look at how to value an existing forward contract once prices have moved after inception.
SOURCE: [Book §5.5–5.6, pp. 110–112]

🎬 Want me to continue with Sections 5.7 and 5.8 (valuing forward contracts and comparing forward vs. futures prices)?

## 5.5 Known income

### Scene 23: Link no-income pricing to assets that pay predictable cash income
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.4: For an investment asset with no income, \\(F_0 = S_0 e^{rT}\\)"
2. "Next case: Investment assets with predictable cash income (coupon-bearing bonds, dividend-paying stocks)"
3. "Why it matters: Expected cash payouts reduce the net cost of holding the asset until delivery"
SAY: [SHOW 1] In the last section, we proved that for an investment asset with no income, the forward price is today's spot price compounded at the risk-free rate. [SHOW 2] Many real-world investment assets, however, pay predictable cash income during the contract's life, such as coupon-bearing bonds or stocks with known dividends. [SHOW 3] Because the holder collects that cash before delivery, we need to adjust our arbitrage argument to account for it.
SOURCE: [Book §5.5, p. 110]

### Scene 24: Walk through the \$900 coupon-bond arbitrage example
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "9-month forward on a coupon bond: \\(S_0 = \$900\\), \$40 coupon in 4 months, 4-month rate = 3%, 9-month rate = 4%"
2. ```latex
\text{PV of coupon} = 40e^{-0.03 \times 4/12} = \$39.60
```
3. ```latex
\text{Amount owing at 9 months} = 860.40e^{0.04 \times 0.75} = \$886.60
```
4. ```latex
\text{If } F_0 = \$910: \quad 910.00 - 886.60 = \$23.40 \quad | \quad \text{If } F_0 = \$870: \quad 886.60 - 870 = \$16.60
```
SAY: [SHOW 1] Consider a 9-month forward contract on a coupon bond priced at \$900, with a \$40 coupon expected after 4 months, when the 4-month and 9-month risk-free rates are 3% and 4% per annum. [SHOW 2] Discounting the \$40 coupon for 4 months at 3% gives a present value of \$39.60, which can be borrowed or invested separately. [SHOW 3] The remaining \$860.40 financed for 9 months at 4% grows to \$886.60. [SHOW 4] If the forward price is \$910, borrowing to buy the bond and shorting the forward locks in \$23.40; if it is \$870, shorting the bond and going long the forward nets \$16.60.
SOURCE: [Book §5.5, p. 110]

### Scene 25: Compare both coupon-bond arbitrage trades in Table 5.3
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Table header: "| Timing | Forward price = \$910 | Forward price = \$870 |"
2. Row 1: "| Action now | Borrow \$900 (\$39.60 for 4 mos, \$860.40 for 9 mos); buy 1 unit; short forward at \$910 | Short 1 unit for \$900; invest \$39.60 for 4 mos and \$860.40 for 9 mos; long forward at \$870 |"
3. Row 2: "| Action in 4 months | Receive \$40 income; repay first loan with interest | Receive \$40 from 4-month investment; pay \$40 income on asset |"
4. Row 3: "| Action in 9 months | Sell asset for \$910; repay \$886.60 second loan | Receive \$886.60 from 9-month investment; buy asset for \$870; close short |"
5. Row 4: "| Profit realized | \$23.40 | \$16.60 |"
SAY: [SHOW 1] Table 5.3 puts both arbitrage strategies side by side. [SHOW 2] Today, both trades split the \$900 into \$39.60 for 4 months and \$860.40 for 9 months. [SHOW 3] In 4 months, the \$40 coupon either repays the short-term loan or covers the short-sale income payment. [SHOW 4] In 9 months, the remaining loan or investment settles at \$886.60 against the forward delivery. [SHOW 5] Because any forward price above \$886.60 yields a riskless profit—such as \$23.40 at \$910—and any price below yields a profit—such as \$16.60 at \$870—no-arbitrage pins the forward price to \$886.60.
SOURCE: [Book §5.5, pp. 110–111]

### Scene 26: Generalize known-income pricing to Equation (5.2)
TEMPLATE: formula_derivation
DEFINES: I, equation (5.2)
SHOW:
1. ```latex
F_0 = (S_0 - I)e^{rT} \quad (5.2)
```
2. ```latex
F_0 = (900.00 - 39.60)e^{0.04 \times 0.75}
```
3. ```latex
F_0 = \$886.60
```
4. "If \\(F_0 > (S_0 - I)e^{rT}\\): buy asset, short forward. If \\(F_0 < (S_0 - I)e^{rT}\\): short asset (or sell if owned), long forward."
SAY: [SHOW 1] Generalizing this result, let I denote the present value of all known cash income during the forward contract's life. Equation (5.2) states that the forward price equals today's spot price minus the present value of that income, compounded forward at the risk-free rate. [SHOW 2] Substituting our bond's \$900.00 price, \$39.60 income present value, 4% rate, and 0.75-year maturity [SHOW 3] gives \$886.60. [SHOW 4] Whenever the market forward price moves away from this level, arbitrageurs—or existing owners if short sales are not possible—trade to capture the difference.
SOURCE: [Book §5.5, pp. 110–111]

### Scene 27: Apply Equation (5.2) to a dividend-paying stock in Example 5.2
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "10-month forward on a stock: \\(S_0 = \$50\\), \\(r = 8\%\\) per annum, dividends = \$0.75 after 3, 6, and 9 months"
2. ```latex
I = 0.75e^{-0.08 \times 3/12} + 0.75e^{-0.08 \times 6/12} + 0.75e^{-0.08 \times 9/12} = 2.162
```
3. ```latex
F_0 = (S_0 - I)e^{rT}
```
4. ```latex
F_0 = (50 - 2.162)e^{0.08 \times 10/12}
```
5. ```latex
F_0 = \$51.14
```
SAY: [SHOW 1] Let's apply this to Example 5.2: a 10-month forward contract on a \$50 stock when the risk-free rate is 8% per annum for all maturities, and \$0.75 dividends are expected at 3, 6, and 9 months. [SHOW 2] First, we discount each \$0.75 dividend back to today at 8% and sum them, giving a present value of 2.162. [SHOW 3] Next, we use equation (5.2) to subtract that income present value from the spot price and compound forward. [SHOW 4] Subtracting 2.162 from 50 and compounding for 10/12 of a year at 8% [SHOW 5] yields a forward price of \$51.14.
SOURCE: [Book §5.5, p. 111]

## 5.6 Known yield

### Scene 28: Link known dollar income to income expressed as a percentage yield
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.5: When cash income has present value \\(I\\), \\(F_0 = (S_0 - I)e^{rT}\\)"
2. "Next case: Income is known as a percentage of the asset's price when paid"
3. "Why it matters: Prepares us to price forwards on stock indices and foreign currencies"
SAY: [SHOW 1] In Section 5.5, we handled assets that pay fixed dollar amounts of cash. [SHOW 2] Often, though, an asset's income is known when expressed as a percentage of the asset's price at the time the income is paid. [SHOW 3] Modeling this percentage payout gives us a compact formula that we will use later for stock index futures and currency contracts.
SOURCE: [Book §5.6, p. 112]

### Scene 29: Define known yield and continuous yield rate q
TEMPLATE: definition_card
DEFINES: known yield, q
SHOW:
1. "Example: 5% per annum yield = 5% paid once a year (annual compounding), or 2.5% paid twice a year (5% semiannual compounding)"
2. "Convention: Yields are normally measured with continuous compounding, just like interest rates in §4.2"
3. "Known yield (\\(q\\)): Average yield per annum on an asset during the life of a forward contract, with continuous compounding"
SAY: [SHOW 1] Suppose an asset provides a 5% annual yield. If it pays 5% once a year, that is 5% with annual compounding; if it pays 2.5% twice a year, that is 5% per annum with semiannual compounding. [SHOW 2] Just as we measure interest rates with continuous compounding, we normally convert yields to continuous compounding as well. [SHOW 3] We define a known yield, denoted by q, as the average continuously compounded yield per annum on the asset during the life of the forward contract.
SOURCE: [Book §5.6, p. 112]

### Scene 30: Present the known-yield forward pricing formula, Equation (5.3)
TEMPLATE: formula_derivation
DEFINES: equation (5.3)
SHOW:
1. ```latex
F_0 = S_0 e^{(r - q)T} \quad (5.3)
```
2. "Intuition: Earning yield \\(q\\) offsets financing cost \\(r\\), so the forward price grows from \\(S_0\\) at net rate \\(r - q\\)"
SAY: [SHOW 1] When an asset provides a continuously compounded yield q, equation (5.3) shows that the forward price today equals the spot price compounded forward at the risk-free rate minus that yield. [SHOW 2] Intuitively, the yield earned by holding the asset offsets part of the interest cost of financing it, leaving a net growth rate equal to the risk-free rate minus the yield.
SOURCE: [Book §5.6, p. 112]

### Scene 31: Correct the misconception of plugging non-continuous yields directly into Equation (5.3)
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. "Misconception: An asset paying 2% once in 6 months (4% p.a. semiannual) uses \\(q = 0.04\\) in \\(F_0 = S_0 e^{(r-q)T}\\)"
2. "Reality: Convert to continuous compounding first (equation 4.3)—4% semiannual equals 3.96% continuous, so \\(q = 0.0396\\)"
SAY: [SHOW 1] If an asset pays 2% once during a 6-month period—which is 4% per annum with semiannual compounding—it is tempting to plug 0.04 directly into the formula. [SHOW 2] In reality, equation (5.3) requires a continuously compounded yield. Using the conversion formula from Chapter 4, 4% per annum with semiannual compounding equals 3.96% per annum with continuous compounding, so we must set q equal to 0.0396.
SOURCE: [Book §5.6, p. 112]

### Scene 32: Solve Example 5.3 with a 6-month forward on a \$25 asset
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "6-month forward: \\(S_0 = \$25\\), \\(r = 0.10\\) (10%), \\(T = 0.5\\) years, \\(q = 0.0396\\) (3.96% continuous)"
2. ```latex
F_0 = S_0 e^{(r - q)T}
```
3. ```latex
F_0 = 25e^{(0.10 - 0.0396) \times 0.5}
```
4. ```latex
F_0 = \$25.77
```
SAY: [SHOW 1] Let's finish with Example 5.3: a 6-month forward contract on a \$25 asset when the continuously compounded risk-free rate is 10% per annum and the continuously compounded yield is 3.96% per annum. [SHOW 2] We start with equation (5.3), compounding the spot price at the risk-free rate minus the yield. [SHOW 3] Plugging in \$25 for the spot price, 0.10 for the risk-free rate, 0.0396 for the yield, and 0.5 years for maturity [SHOW 4] gives a forward price of \$25.77.
SOURCE: [Book §5.6, p. 112]

### Scene 33: Recap known-income and known-yield forward pricing
TEMPLATE: recap
DEFINES: none
SHOW:
1. "§5.5 Known cash income (present value \\(I\\)): \\(F_0 = (S_0 - I)e^{rT}\\)"
2. "§5.6 Known continuous yield (\\(q\\)): \\(F_0 = S_0 e^{(r - q)T}\\)"
3. "Next: How do we value an existing forward contract after it has been entered into?"
SAY: [SHOW 1] To recap, when an investment asset pays known cash income with present value I, we subtract that present value from the spot price before compounding forward at the risk-free rate. [SHOW 2] When it pays a known continuously compounded yield q, we compound the spot price at the risk-free rate minus the yield. [SHOW 3] Next, we will examine how to value an existing forward contract after prices move.
SOURCE: [Book §5.5–5.6, pp. 110–112]

🎬 Want me to continue with Sections 5.7 and 5.8 (valuing forward contracts and comparing forward vs. futures prices)?

## 5.7 Valuing forward contracts

### Scene 34: Link initial forward pricing to valuing an existing forward contract
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.5–5.6: We know how to find today's forward price \\(F_0\\) for a new contract"
2. "Next question: What is an existing forward contract worth after time passes and prices move?"
3. "Why it matters: Banks and financial institutions must value their forward contracts every day"
SAY: [SHOW 1] In the last two sections, we learned how to determine the forward price for a brand-new contract when an asset pays known cash income or a known yield. [SHOW 2] Now suppose you already entered into a forward contract some time ago, and the market has moved since then. What is that existing contract worth today? [SHOW 3] Answering this question is essential because banks and other financial institutions must value their open forward contracts every single day.
SOURCE: [Book §5.7, p. 112]

### Scene 35: Define marking to market, delivery price K, and forward value f
TEMPLATE: definition_card
DEFINES: marking to market, K, f
SHOW:
1. "At inception: Delivery price equals the forward price at that time, so the contract is worth 0"
2. "Later: The agreed delivery price stays fixed, while the market forward price \\(F_0\\) changes"
3. "Marking to market: Valuing a derivative contract each day"
4. "\\(K\\): Delivery price in the existing contract; \\(f\\): Value of the forward contract today"
SAY: [SHOW 1] When a forward contract is first entered into, its value is close to 0 because the agreed delivery price equals the forward price at that time. [SHOW 2] As time passes, that original delivery price stays fixed in the contract, while the market forward price for the same delivery date moves up or down, giving the contract a positive or negative value. [SHOW 3] Valuing the contract each day is called marking to market. [SHOW 4] We denote the fixed delivery price by K, and today's value of the forward contract by f, with T years left to delivery and T-year risk-free rate r.
SOURCE: [Book §5.7, pp. 112–113]

### Scene 36: Derive the general forward valuation formula, Equation (5.4)
TEMPLATE: formula_derivation
DEFINES: equation (5.4)
SHOW:
1. "Portfolio: (a) Long forward to buy at \\(K\\) + (b) Short forward to sell at \\(F_0\\) (worth 0 today)"
2. "Payoff at time \\(T\\): \\((S_T - K) + (F_0 - S_T) = F_0 - K\\) (risk-free, known today)"
3. ```latex
f = (F_0 - K)e^{-rT} \quad (5.4)
```
4. "Short forward value: \\((K - F_0)e^{-rT}\\) | Valuation rule: Assume asset price at \\(T\\) equals \\(F_0\\)"
SAY: [SHOW 1] To value a long forward contract with delivery price K, imagine adding a second forward contract entered into today to sell the asset at the current forward price—this second contract costs nothing today. [SHOW 2] At delivery, the two contracts combine to lock in a guaranteed cash payoff equal to the current forward price minus the original delivery price. [SHOW 3] Discounting that certain payoff at the risk-free rate gives equation (5.4): today's value of a long forward contract equals the current forward price minus the delivery price, discounted back to today. [SHOW 4] A short forward has the opposite sign, and both formulas mean we value forwards by assuming the future spot price equals today's forward price.
SOURCE: [Book §5.7, p. 113]

### Scene 37: Value an existing 6-month stock forward in Example 5.4
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "Long forward on non-dividend-paying stock: \\(S_0 = \$25\\), \\(K = \$24\\), \\(r = 0.10\\) (10%), \\(T = 0.5\\) years"
2. ```latex
F_0 = S_0 e^{rT} \rightarrow F_0 = 25e^{0.1 \times 0.5} \rightarrow F_0 = \$26.28
```
3. ```latex
f = (F_0 - K)e^{-rT}
```
4. ```latex
f = (26.28 - 24)e^{-0.1 \times 0.5}
```
5. ```latex
f = \$2.17
```
SAY: [SHOW 1] Let's walk through Example 5.4. An existing long forward contract on a non-dividend-paying stock has 6 months—0.5 years—left to maturity, with a delivery price of \$24, a current stock price of \$25, and a 10% continuously compounded risk-free rate. [SHOW 2] First, we use our no-income pricing formula, compounding the \$25 stock price at 10% for 0.5 years to find a current 6-month forward price of \$26.28. [SHOW 3] Next, we apply equation (5.4) to discount the difference between the current forward price and the delivery price. [SHOW 4] Subtracting \$24 from \$26.28 and discounting at 10% for 0.5 years [SHOW 5] gives a contract value of \$2.17 today.
SOURCE: [Book §5.7, p. 113]

### Scene 38: Express forward value directly in terms of S_0 in Equations (5.5)–(5.7)
TEMPLATE: formula_derivation
DEFINES: equation (5.5), equation (5.6), equation (5.7)
SHOW:
1. ```latex
f = S_0 - Ke^{-rT} \quad (5.5) \quad \text{(no income)}
```
2. ```latex
f = S_0 - I - Ke^{-rT} \quad (5.6) \quad \text{(known income with PV } I\text{)}
```
3. ```latex
f = S_0 e^{-qT} - Ke^{-rT} \quad (5.7) \quad \text{(known yield } q\text{)}
```
SAY: [SHOW 1] Substituting our three forward pricing formulas into equation (5.4) lets us value a long forward directly from today's spot price. When the investment asset pays no income, equation (5.5) shows the contract value equals today's spot price minus the discounted delivery price. [SHOW 2] When the asset pays known cash income with present value I, equation (5.6) subtracts that income present value as well. [SHOW 3] Finally, when the asset provides a known continuously compounded yield q, equation (5.7) discounts the spot price at that yield before subtracting the discounted delivery price.
SOURCE: [Book §5.7, pp. 113–114]

### Scene 39: Correct the misconception about forward vs. futures desk profits
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. "Misconception (Business Snapshot 5.2): Both traders go long 1 million pounds at 1.5000 for 3 months (16 futures contracts of 62,500 pounds). Price rises to 1.5040—futures shows \$4,000 profit, forward shows \$3,900. Systems error?"
2. "Reality: Futures settle daily so \$4,000 is realized now; forward profit of \$4,000 occurs in 3 months, so its value today is its present value \$3,900 (symmetrically, a drop to 1.4960 gives -\$4,000 vs. -\$3,900)"
SAY: [SHOW 1] Consider Business Snapshot 5.2. One bank trader goes long 1 million pounds sterling in a 3-month forward at 1.5000, while another goes long 16 sterling futures contracts—62,500 pounds each—at 1.5000. Minutes later, both prices hit 1.5040. The system shows \$4,000 profit for futures, but only \$3,900 for the forward. Is that a systems error? [SHOW 2] No. Because futures settle daily, that \$4,000 gain is realized immediately. The forward trader's \$4,000 gain happens in 3 months, so equation (5.4) values it today at its present value of \$3,900—and if the rate fell to 1.4960, the forward loss would likewise be only \$3,900.
SOURCE: [Book §5.7, pp. 113–114]

## 5.8 Are forward prices and futures prices equal?

### Scene 40: Link forward-futures valuation differences to whether their prices match
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.7: Daily settlement makes futures gains/losses immediate while forward gains/losses are discounted"
2. "Next question: Does daily settlement also cause forward prices and futures prices to differ?"
3. "Why it matters: Determines whether our forward formulas can also price futures contracts"
SAY: [SHOW 1] We just saw that daily settlement causes a futures trader's gain or loss to be realized right away, whereas a forward trader's gain or loss is discounted from maturity. [SHOW 2] That raises a natural question: does daily settlement also cause forward prices and futures prices themselves to differ? [SHOW 3] Knowing when those two prices match—and when they diverge—tells us whether we can safely use our forward pricing formulas for futures contracts too.
SOURCE: [Book §5.8, p. 114]

### Scene 41: State when forward and futures prices are theoretically equal
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. "Theoretical result: When the short-term risk-free interest rate is constant, forward price = futures price for the same delivery date"
2. "Extension: Also holds when the interest rate is a known (deterministic) function of time"
SAY: [SHOW 1] In theory, an arbitrage argument shows that if the short-term risk-free interest rate is constant, the forward price and the futures price for a contract with the same delivery date are exactly equal. [SHOW 2] The same result still holds even if interest rates change over time, as long as they follow a known, predictable path.
SOURCE: [Book §5.8, p. 114]

### Scene 42: Compare forward and futures prices when interest rates vary unpredictably
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. "When interest rates vary unpredictably, daily settlement interacts with rate movements"
2. Table header: "| Correlation between asset price S and interest rates | Effect on daily settlement | Which price is slightly higher? |"
3. Row 1: "| Strongly positive | Gains invested at higher rates; losses financed at lower rates | Futures price > Forward price |"
4. Row 2: "| Zero (or constant rates) | No systematic advantage | Futures price = Forward price |"
5. Row 3: "| Strongly negative | Gains invested at lower rates; losses financed at higher rates | Forward price > Futures price |"
SAY: [SHOW 1] In the real world, interest rates vary unpredictably, so forward and futures prices are no longer identical in theory. [SHOW 2] Everything depends on how the underlying asset's price correlates with interest rates. [SHOW 3] When the asset price is strongly positively correlated with interest rates, a long futures holder receives daily gains when rates are high and finances daily losses when rates are low—making long futures more attractive, so futures prices tend to be slightly higher than forward prices. [SHOW 4] With zero correlation, they match. [SHOW 5] When correlation is strongly negative, the reverse happens, and forward prices tend to be slightly higher.
SOURCE: [Book §5.8, p. 114]

### Scene 43: Note practical factors and the chapter's working assumption for F_0
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. "Short maturities (a few months): Theoretical differences are usually small enough to ignore"
2. "Practical factors: Taxes, transaction costs, margin requirements, lower default risk via clearing house, liquidity"
3. "Exception: Eurodollar futures (covered in §6.3)"
4. "Working convention: Use \\(F_0\\) for both today's forward price and today's futures price"
SAY: [SHOW 1] For contracts lasting only a few months, these theoretical differences are usually small enough to ignore. [SHOW 2] In practice, taxes, transaction costs, margin requirements, liquidity differences, and lower counterparty default risk through the exchange clearing house can also separate forward and futures prices. [SHOW 3] One notable exception where the difference matters is Eurodollar futures, which we will study in Chapter 6. [SHOW 4] Aside from such exceptions, it is reasonable for most purposes to treat forward and futures prices as equal, so we use the same symbol F_0 for both.
SOURCE: [Book §5.8, pp. 114–115]

### Scene 44: Recap forward valuation and the forward-futures price relationship
TEMPLATE: recap
DEFINES: none
SHOW:
1. "§5.7: \\(f = (F_0 - K)e^{-rT}\\), giving \\(S_0 - Ke^{-rT}\\), \\(S_0 - I - Ke^{-rT}\\), and \\(S_0 e^{-qT} - Ke^{-rT}\\)"
2. "§5.8: Forward and futures prices are theoretically equal under constant rates and very close in practice for short maturities"
3. "Next: Applying these results to stock index futures (§5.9) and currency contracts (§5.10)"
SAY: [SHOW 1] To recap, an existing long forward contract is valued by discounting the difference between the current forward price and the fixed delivery price at the risk-free rate, which adapts cleanly to no-income, known-income, and known-yield assets. [SHOW 2] Meanwhile, forward and futures prices are equal when interest rates are predictable and close enough for most short-term contracts in practice. [SHOW 3] Next, we will apply these tools to stock index futures and currency contracts.
SOURCE: [Book §5.7–5.8, pp. 112–115]

🎬 Ready to continue with Sections 5.9 and 5.10 (stock index futures and currency forwards/futures)?

## 5.9 Futures prices of stock indices

### Scene 45: Link the forward-futures equivalence to pricing stock index futures
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.8: Forward and futures prices are close enough to share the symbol \\(F_0\\)"
2. "Next application: Futures contracts on stock indices"
3. "Why it matters: An equity index is a portfolio of dividend-paying stocks, letting us apply our known-yield formula"
SAY: [SHOW 1] In the last section, we saw that forward and futures prices are close enough for most purposes to share the same symbol. [SHOW 2] Now we put our pricing formulas to work on real markets, starting with futures contracts on stock indices. [SHOW 3] Because a stock index tracks a portfolio of stocks that pay dividends, we can treat it as an investment asset with a known yield and price its futures directly.
SOURCE: [Book §5.9, p. 115]

### Scene 46: Derive Equation (5.8) for stock index futures prices
TEMPLATE: formula_derivation
DEFINES: equation (5.8)
SHOW:
1. "Concrete view: A stock index is the value of a portfolio of stocks paying dividends"
2. "Intuition: Treat the dividends as a continuous yield \\(q\\) rather than individual cash payouts"
3. ```latex
F_0 = S_0 e^{(r - q)T} \quad (5.8)
```
4. "Table 3.3 (May 14, 2013): S&P 500 Dec. settlement is about 0.75% below June, implying \\(r\\) was about 1.5% per year below \\(q\\)"
SAY: [SHOW 1] A stock index can usually be treated as the price of an investment asset—specifically, the portfolio of stocks underlying the index. [SHOW 2] Rather than tracking every individual dividend payment, we assume those dividends provide a known continuous yield. [SHOW 3] Applying equation 5.3 gives equation 5.8: the index futures price today equals the current index level compounded forward at the risk-free rate minus the dividend yield. [SHOW 4] For instance, in Table 3.3 on May 14, 2013, the December S&P 500 settlement price was about 0.75% below June's, showing that the short-term risk-free rate was roughly 1.5% per year below the dividend yield.
SOURCE: [Book §5.9, pp. 115–116]

### Scene 47: Price a 3-month index futures contract in Example 5.5
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "3-month index futures: \\(S_0 = 1,300\\), \\(q = 1\%\\) (0.01), \\(r = 5\%\\) (0.05), \\(T = 0.25\\) years"
2. ```latex
F_0 = S_0 e^{(r - q)T}
```
3. ```latex
F_0 = 1,300 e^{(0.05 - 0.01) \times 0.25}
```
4. ```latex
F_0 = \$1,313.07
```
5. "In practice: Estimate \\(q\\) as the average annualized yield from ex-dividend dates during the contract's life"
SAY: [SHOW 1] Consider Example 5.5: a 3-month futures contract on an index currently at 1,300, with a 1% annual dividend yield and a 5% continuously compounded risk-free rate. [SHOW 2] We start with equation 5.8, growing the index level at the risk-free rate minus the dividend yield. [SHOW 3] Plugging in 1,300 for the index, 0.05 for the risk-free rate, 0.01 for the dividend yield, and 0.25 years for maturity [SHOW 4] gives a futures price of \$1,313.07. [SHOW 5] In practice, because NYSE dividends cluster in February, May, August, and November, we estimate the yield using only dividends with ex-dividend dates during the contract's life.
SOURCE: [Book §5.9, p. 116]

### Scene 48: Correct the misconception that Equation (5.8) applies to every index futures contract
TEMPLATE: misconception_split
DEFINES: quanto
SHOW:
1. "Misconception: Equation (5.8) applies to any stock index futures contract, including CME's Nikkei 225 futures"
2. "Reality (Business Snapshot 5.3): Nikkei 225 is measured in yen (\\(S\\)), but CME settles it at \\(5S\\) dollars—you cannot trade a portfolio always worth \\(5S\\) dollars, making it a quanto"
SAY: [SHOW 1] You might assume equation 5.8 works for every stock index futures contract, including the CME's contract on the Nikkei 225 Index. [SHOW 2] In reality, Business Snapshot 5.3 explains why it fails there. The Nikkei 225 is a portfolio of 225 Japanese stocks measured in yen, yet the CME contract sets its dollar value to 5 times the index in dollars. Since you cannot invest in a portfolio always worth 5 times the index in dollars—only in yen, or in dollars converted at the yen exchange rate—equation 5.8 does not apply. This cross-currency contract is called a quanto.
SOURCE: [Book §5.9, pp. 115–116]

### Scene 49: Define index arbitrage and program trading
TEMPLATE: definition_card
DEFINES: index arbitrage, program trading
SHOW:
1. "If \\(F_0 > S_0 e^{(r - q)T}\\): Buy the underlying stocks at spot and short index futures (e.g., banks or corporations)"
2. "If \\(F_0 < S_0 e^{(r - q)T}\\): Short or sell the underlying stocks and go long index futures (e.g., pension funds)"
3. "Index arbitrage: Trading the underlying index stocks against index futures when prices diverge"
4. "Program trading: Using a computer system to generate index arbitrage trades rapidly"
SAY: [SHOW 1] When the futures price rises above the theoretical level, a bank or corporation can buy the stocks in the index and short index futures. [SHOW 2] When it falls below, a pension fund holding an indexed portfolio can sell stocks and go long futures. [SHOW 3] Both strategies are known as index arbitrage. [SHOW 4] Because trading hundreds of stocks at once requires speed, index arbitrage is usually executed through program trading—using computer systems to fire off trades rapidly, sometimes using a small representative sample of stocks that mirrors the index.
SOURCE: [Book §5.9, pp. 116–117]

### Scene 50: Illustrate how index arbitrage can break down in a crisis
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. "Black Monday (Oct. 19, 1987): Market fell over 20%; record 604 million NYSE shares delayed stock orders up to 2 hours"
2. "Close of Oct. 19: S&P 500 Index at 225.06 (down 57.88) vs. Dec. futures at 201.50 (down 80.75)"
3. "Oct. 20, 1987: NYSE restricted program trading; Dec. futures traded up to 18% below the S&P 500 before normal linkage returned"
SAY: [SHOW 1] Normally, index arbitrage keeps futures and spot prices tightly aligned, but Business Snapshot 5.4 shows how that link can snap. On Black Monday, October 19, 1987, the market dropped over 20%, and a record 604 million shares traded on the NYSE overloaded systems, delaying stock orders by up to 2 hours. [SHOW 2] By the close, the S&P 500 stood at 225.06, down 57.88, while December futures sat at 201.50, down 80.75. [SHOW 3] After NYSE restrictions on program trading on October 20, futures fell as much as 18% below the index before markets normalized and arbitrage restored equation 5.8.
SOURCE: [Book §5.9, pp. 116–117]

## 5.10 Forward and futures contracts on currencies

### Scene 51: Connect stock index yields to foreign currency contracts
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.9: Stock indices behave like an investment asset paying a continuous dividend yield \\(q\\)"
2. "Next asset class: Forward and futures contracts on foreign currencies"
3. "Why it matters: A foreign currency also pays a continuous yield—the foreign risk-free interest rate"
SAY: [SHOW 1] In Section 5.9, we saw that stock index futures are priced by treating the index as an investment asset paying a continuous dividend yield. [SHOW 2] Now we turn to forward and futures contracts on foreign currencies. [SHOW 3] Just like a dividend-paying index, a foreign currency pays a return to whoever holds it—namely, the risk-free interest rate in that foreign country—allowing us to price currency contracts with the exact same logic.
SOURCE: [Book §5.10, p. 117]

### Scene 52: Define spot and forward currency notation and the foreign risk-free rate r_f
TEMPLATE: definition_card
DEFINES: r_f
SHOW:
1. "Perspective: US investor; underlying asset = 1 unit of foreign currency"
2. "\\(S_0\\): Current spot price in US dollars of 1 unit of foreign currency; \\(F_0\\): Forward or futures price in US dollars"
3. "Quote note: GBP, EUR, AUD, NZD quote as USD per foreign unit; most other major currencies quote as foreign units per USD"
4. "\\(r_f\\): Foreign risk-free interest rate for maturity \\(T\\) (with \\(r\\) = US dollar risk-free rate for maturity \\(T\\))"
SAY: [SHOW 1] Let's look at currency contracts from a US investor's perspective, where the underlying asset is 1 unit of foreign currency. [SHOW 2] We define S_0 and F_0 as the spot and forward or futures prices in US dollars per unit of foreign currency. [SHOW 3] Keep in mind that while the British pound, euro, Australian dollar, and New Zealand dollar are normally quoted this way, most other major currencies quote spot and forward rates as foreign units per US dollar. [SHOW 4] Because holding a foreign currency earns interest in that country, we define r_f as the foreign risk-free rate for maturity T, alongside the US risk-free rate r.
SOURCE: [Book §5.10, pp. 117–118]

### Scene 53: Derive the interest rate parity formula, Equation (5.9)
TEMPLATE: formula_derivation
DEFINES: equation (5.9), interest rate parity
SHOW:
1. "Figure 5.1: Convert 1,000 foreign units to USD at time \\(T\\) via 2 paths"
2. "Path 1 (invest foreign, sell forward): \\(1,000 e^{r_f T} F_0\\) USD | Path 2 (convert spot, invest USD): \\(1,000 S_0 e^{rT}\\) USD"
3. ```latex
F_0 = S_0 e^{(r - r_f)T} \quad (5.9)
```
4. "Interest rate parity: Foreign currency acts like an investment asset paying known yield \\(q = r_f\\)"
SAY: [SHOW 1] Figure 5.1 shows two ways to turn 1,000 units of a foreign currency into US dollars at maturity. [SHOW 2] You can invest the foreign currency at the foreign risk-free rate and lock in a forward sale for dollars, or convert to dollars today at the spot rate and invest at the US risk-free rate. [SHOW 3] Since no-arbitrage requires both paths to yield the same dollars, equating them gives equation 5.9: the forward exchange rate equals the spot rate compounded at the US rate minus the foreign rate. [SHOW 4] This is interest rate parity—showing that a foreign currency behaves like an asset paying a known yield equal to the foreign risk-free rate.
SOURCE: [Book §5.10, pp. 118, 120]

### Scene 54: Execute currency arbitrage in Example 5.6
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "2-year rates: Australia \\(r_f = 3\%\\), US \\(r = 1\%\\); spot \\(S_0 = 0.9800\\) USD per AUD; \\(T = 2\\)"
2. ```latex
F_0 = S_0 e^{(r - r_f)T}
```
3. ```latex
F_0 = 0.9800 e^{(0.01 - 0.03) \times 2}
```
4. ```latex
F_0 = 0.9416 \text{ USD per AUD}
```
5. "If forward = 0.9300: Borrow 1,000 AUD → 980 USD → 999.80 USD; buy 1,061.84 AUD forward for 987.51 USD → 12.29 USD profit"
6. "If forward = 0.9600: Borrow 1,000 USD → 1,020.41 AUD → 1,083.51 AUD; sell forward for 1,040.17 USD; repay 1,020.20 USD → 19.97 USD profit"
SAY: [SHOW 1] In Example 5.6, 2-year interest rates are 3% in Australia and 1% in the US, and the spot rate is 0.9800 US dollars per Australian dollar. [SHOW 2] Using equation 5.9, we compound the spot rate at the US rate minus the Australian rate. [SHOW 3] Plugging in 0.9800, 0.01, 0.03, and 2 years [SHOW 4] gives a theoretical 2-year forward rate of 0.9416. [SHOW 5] If the forward rate is lower at 0.9300, borrowing 1,000 Australian dollars, investing in US dollars, and buying Australian dollars forward nets 12.29 US dollars. [SHOW 6] If it is higher at 0.9600, borrowing 1,000 US dollars, investing in Australian dollars, and selling forward nets 19.97 US dollars.
SOURCE: [Book §5.10, pp. 118–119]

### Scene 55: Read interest rate differentials from Table 5.4 and Example 5.7
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "Table 5.4 (May 14, 2013): JPY, CHF, EUR futures rise with maturity (\\(r > r_f\\)); AUD, GBP, CAD futures fall (\\(r_f > r\\))"
2. "Example 5.7 (AUD in Table 5.4): Sept. 2013 settlement (0.9869) is about 0.6% lower than June 2013 (0.9930)"
3. ```latex
\text{Annualized decrease} \approx 0.6\% \times 4 = 2.4\% \text{ per year}
```
SAY: [SHOW 1] Table 5.4 shows CME currency futures quotes on May 14, 2013, all quoted in US dollars per foreign unit, or per 100 yen. Because short-term interest rates were lower than US rates for the yen, Swiss franc, and euro, their futures prices rose with maturity; for the Australian, British, and Canadian currencies, higher foreign rates made futures prices fall with maturity. [SHOW 2] In Example 5.7, the Australian dollar's September settlement price is about 0.6% below June's. [SHOW 3] Across 3 months, that implies futures prices fall at about 2.4% per year—our estimate of how much Australian rates exceeded US rates.
SOURCE: [Book §5.10, pp. 119–120]

### Scene 56: Recap stock index and currency futures pricing
TEMPLATE: recap
DEFINES: none
SHOW:
1. "§5.9 Stock indices: \\(F_0 = S_0 e^{(r - q)T}\\), enforced by index arbitrage (except quantos like CME Nikkei 225)"
2. "§5.10 Currencies: \\(F_0 = S_0 e^{(r - r_f)T}\\) (interest rate parity, treating \\(r_f\\) as the yield)"
3. "Next (§5.11): What happens when the underlying asset is a physical commodity with storage costs and convenience yields?"
SAY: [SHOW 1] To recap, stock index futures follow our known-yield pricing formula using the index's dividend yield, enforced by index arbitrage—though cross-currency quantos like the CME Nikkei 225 contract are an exception. [SHOW 2] Foreign currency forwards and futures follow interest rate parity, which is the exact same formula with the foreign risk-free rate playing the role of the yield. [SHOW 3] Next, we move to physical commodities, where storage costs and convenience yields enter the picture.
SOURCE: [Book §5.9–5.10, pp. 115–120]

🎬 Want me to continue with Sections 5.11–5.14 (commodity futures, cost of carry, delivery options, and expected future spot prices)?
## 5.11 Futures on commodities

### Scene 57: Link financial assets to physical commodities with storage costs
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.10: Financial assets (stocks, indices, currencies) have 0 storage costs"
2. "Next asset class: Physical commodities—both investment commodities (gold, silver) and consumption commodities (copper, crude oil)"
3. "Why it matters: Storage costs act like negative income, and physical ownership can carry extra benefits"
SAY: [SHOW 1] Up to now, every asset we have priced—stocks, indices, and currencies—has been a financial asset with 0 storage costs. [SHOW 2] Now we turn to physical commodities, starting with investment commodities like gold and silver, and then moving to consumption commodities like copper and crude oil. [SHOW 3] For physical commodities, storage costs act like negative income, and holding the physical good can also provide operational benefits that a futures contract cannot match.
SOURCE: [Book §5.11, p. 120]

### Scene 58: Introduce gold lease rates and Equations (5.10) and (5.11)
TEMPLATE: definition_card
DEFINES: gold lease rate, U, equation (5.10), equation (5.11)
SHOW:
1. "Gold & silver: Central banks charge a gold lease rate when lending gold; all commodities also incur storage costs"
2. ```latex
F_0 = S_0 e^{rT} \quad (5.10) \quad \text{(no storage costs or income)}
```
3. "Storage costs act as negative income: let \\(U\\) = present value of all storage costs, net of income, during contract life"
4. ```latex
F_0 = (S_0 + U)e^{rT} \quad (5.11)
```
SAY: [SHOW 1] Gold and silver are investment assets that can earn income—central banks charge a gold lease rate when lending gold—while also incurring storage costs. [SHOW 2] If there were no storage costs or income, equation 5.10 shows the forward price would just be the spot price compounded at the risk-free rate. [SHOW 3] Because storage costs act like negative income, we let U be the present value of all storage costs, net of income, during the contract's life. [SHOW 4] Equation 5.11 adds that present value to the spot price before compounding forward at the risk-free rate.
SOURCE: [Book §5.11, pp. 120–121]

### Scene 59: Price a 1-year commodity futures contract with storage costs in Example 5.8
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "1-year futures on an investment asset with no income: \\(S_0 = \$450\\)/unit, \\(r = 7\%\\) (0.07), \\(T = 1\\) year, storage = \$2/unit paid at year-end"
2. ```latex
U = 2e^{-0.07 \times 1} = 1.865
```
3. ```latex
F_0 = (S_0 + U)e^{rT}
```
4. ```latex
F_0 = (450 + 1.865)e^{0.07 \times 1}
```
5. ```latex
F_0 = \$484.63
```
SAY: [SHOW 1] Let's apply this in Example 5.8: a 1-year futures contract on an investment asset with no income, a spot price of \$450 per unit, a 7% risk-free rate, and a \$2 per unit storage cost paid at the end of the year. [SHOW 2] First, discounting the \$2 storage cost back 1 year at 7% gives a present value of 1.865. [SHOW 3] Next, we use equation 5.11 to add that storage cost to the spot price and compound forward. [SHOW 4] Adding 1.865 to 450 and compounding for 1 year at 7% [SHOW 5] gives a theoretical futures price of \$484.63.
SOURCE: [Book §5.11, p. 121]

### Scene 60: Model proportional storage costs in Equation (5.12)
TEMPLATE: formula_derivation
DEFINES: u, equation (5.12)
SHOW:
1. "Alternative: Storage costs (net of income) are proportional to the commodity's price"
2. "Treat proportional storage costs as a negative yield: \\(u\\) = annual storage costs as a proportion of spot price net of yield"
3. ```latex
F_0 = S_0 e^{(r + u)T} \quad (5.12)
```
SAY: [SHOW 1] Sometimes storage costs, net of any income earned, are proportional to the commodity's price rather than a fixed dollar amount. [SHOW 2] In that case, they behave like a negative yield, where u is the annual storage cost as a proportion of the spot price net of any yield. [SHOW 3] Replacing the negative yield in our known-yield formula gives equation 5.12: the futures price equals today's spot price compounded forward at the risk-free rate plus the proportional storage cost.
SOURCE: [Book §5.11, p. 121]

### Scene 61: Correct the misconception that consumption commodities obey no-arbitrage equality
TEMPLATE: misconception_split
DEFINES: equation (5.13), equation (5.14), equation (5.15), equation (5.16)
SHOW:
1. "Misconception: If \\(F_0 < (S_0 + U)e^{rT}\\) (5.14) for oil or copper, owners will sell spot and buy futures—forcing equality just like when \\(F_0 > (S_0 + U)e^{rT}\\) (5.13)"
2. "Reality: Industrial users cannot refine or manufacture with a futures contract, so they hold physical inventory; only the upper bounds \\(F_0 \le (S_0 + U)e^{rT}\\) (5.15) and \\(F_0 \le S_0 e^{(r+u)T}\\) (5.16) hold"
SAY: [SHOW 1] For any commodity, if the futures price exceeds the spot price plus storage compounded at the risk-free rate—inequality 5.13—arbitrageurs can borrow, buy the commodity, and short futures. It is tempting to think that if the futures price falls below that level—inequality 5.14—owners will sell spot and buy futures to force equality. [SHOW 2] In reality, companies holding consumption commodities plan to use them in production, and a futures contract cannot be used in a factory. Because they will not sell their physical inventory, only the upper bounds in equations 5.15 and 5.16 hold.
SOURCE: [Book §5.11, pp. 121–122]

### Scene 62: Define convenience yield and derive Equation (5.17)
TEMPLATE: definition_card
DEFINES: convenience yield, y, equation (5.17)
SHOW:
1. "Concrete situation: An oil refiner keeps physical crude oil in inventory to keep refining running and profit from local shortages"
2. "Convenience yield (\\(y\\)): Benefits from holding the physical commodity that a futures contract does not provide"
3. ```latex
F_0 e^{yT} = S_0 e^{(r + u)T} \rightarrow F_0 = S_0 e^{(r + u - y)T} \quad (5.17)
```
4. "Investment assets: \\(y = 0\\) | Consumption assets: High inventories → low \\(y\\); low inventories (shortage risk) → high \\(y\\) (e.g., Table 2.2 soybeans July–Nov. 2013)"
SAY: [SHOW 1] Consider an oil refiner holding crude oil in inventory. Physical oil keeps the refinery running and lets the firm profit from temporary local shortages, whereas a futures contract cannot be fed into a refinery. [SHOW 2] We call these ownership benefits the convenience yield, denoted by y. [SHOW 3] Equation 5.17 adjusts our proportional storage formula by subtracting the convenience yield from the growth rate. [SHOW 4] For investment assets, the convenience yield must be 0; for consumption assets, high inventories keep it low, while low inventories and shortage risks push it higher.
SOURCE: [Book §5.11, pp. 122–123]

## 5.12 The cost of carry

### Scene 63: Unify all asset pricing formulas under one summary measure
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.4–5.11: Different formulas for non-dividend stocks (\\(r\\)), indices (\\(r-q\\)), currencies (\\(r-r_f\\)), and commodities (\\(r-q+u\\))"
2. "Next step: Combine financing, storage, and income into a single rate"
3. "Why it matters: Gives 2 compact equations covering every investment and consumption asset"
SAY: [SHOW 1] Across this chapter, we have seen separate growth rates for non-dividend-paying stocks, stock indices, currencies, and commodities. [SHOW 2] Rather than memorizing a different formula for each market, we can summarize all of them with a single measure combining financing costs, storage costs, and income. [SHOW 3] That gives us 2 compact equations that cover every investment and consumption asset we have studied.
SOURCE: [Book §5.12, p. 123]

### Scene 64: Define cost of carry c and Equations (5.18) and (5.19)
TEMPLATE: definition_card
DEFINES: cost of carry, c, equation (5.18), equation (5.19)
SHOW:
1. "Examples: Non-dividend stock = \\(r\\); stock index = \\(r - q\\); currency = \\(r - r_f\\); commodity = \\(r - q + u\\)"
2. "Cost of carry (\\(c\\)): Storage cost plus interest paid to finance the asset, minus income earned on the asset"
3. ```latex
F_0 = S_0 e^{cT} \quad (5.18) \quad \text{(investment asset)}
```
4. ```latex
F_0 = S_0 e^{(c - y)T} \quad (5.19) \quad \text{(consumption asset)}
```
SAY: [SHOW 1] Look at the net growth rates across our assets: r for a non-dividend stock, r minus q for a stock index, r minus r_f for a currency, and r minus q plus u for a commodity. [SHOW 2] We call this net rate the cost of carry, denoted by c: the storage cost plus the financing interest, minus the income earned on the asset. [SHOW 3] Equation 5.18 states that for any investment asset, the futures price is the spot price compounded at the cost of carry. [SHOW 4] For a consumption asset, equation 5.19 simply subtracts the convenience yield.
SOURCE: [Book §5.12, p. 123]

## 5.13 Delivery options

### Scene 65: Connect cost of carry to the short party's delivery-timing choice
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.12: Futures prices depend on whether \\(c > y\\) or \\(c < y\\)"
2. "Next wrinkle: Unlike forwards, futures often let the short party choose when to deliver during a delivery period"
3. "Why it matters: Determines whether theoretical pricing should use the start or end of the delivery window"
SAY: [SHOW 1] Now that we know how the cost of carry and convenience yield shape futures prices, we can tackle a practical wrinkle in futures contracts. [SHOW 2] Unlike a forward contract with a single delivery date, a futures contract often lets the short party choose when to deliver during a delivery window. [SHOW 3] Even when traders close out early, knowing when delivery would happen tells us which maturity date to plug into our pricing formulas.
SOURCE: [Book §5.13, p. 124]

### Scene 66: Compare early vs. late optimal delivery in futures contracts
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. "Short party holds the delivery timing option (typically giving a few days' notice)"
2. Table header: "| Futures curve pattern | Carry vs. convenience yield | Optimal delivery time for short party |"
3. Row 1: "| Increasing with maturity | \\(c > y\\) (holding benefits < risk-free rate) | Beginning of delivery period (earn interest on cash sooner) |"
4. Row 2: "| Decreasing with maturity | \\(c < y\\) (holding benefits > risk-free rate) | End of delivery period (keep asset benefits longer) |"
SAY: [SHOW 1] When the short party chooses when to deliver, the optimal timing depends on whether holding the asset pays more or less than the risk-free rate. [SHOW 2] Equation 5.19 connects that directly to the shape of the futures curve. [SHOW 3] When futures prices rise with maturity, the cost of carry exceeds the convenience yield, meaning the interest earned on cash outweighs the benefits of holding the asset—so the short party should deliver at the beginning of the delivery period. [SHOW 4] When futures prices fall with maturity, the reverse holds, and delivering as late as possible is optimal.
SOURCE: [Book §5.13, p. 124]

## 5.14 Futures prices and expected future spot prices

### Scene 67: Link futures pricing to market expectations of future spot prices
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.1–5.13: We linked \\(F_0\\) to today's spot price \\(S_0\\)"
2. "Final question: How does today's futures price \\(F_0\\) relate to the market's expectation of the future spot price at maturity?"
3. "Why it matters: Reveals whether futures prices are unbiased predictors or systematically biased by risk"
SAY: [SHOW 1] Throughout this chapter, we have tied today's futures price to today's spot price. [SHOW 2] We close the chapter with one final question: how does today's futures price relate to what the market expects the spot price to be at maturity? [SHOW 3] Answering this shows whether futures prices are unbiased forecasts of future spot prices, or whether risk premiums push them systematically above or below expectations.
SOURCE: [Book §5.14, p. 124]

### Scene 68: Define expected spot price and the Keynes–Hicks risk-compensation argument
TEMPLATE: definition_card
DEFINES: expected spot price
SHOW:
1. "Concrete situation: In June, September corn futures trade at 350 cents; futures converge to spot at maturity (Figure 2.1)"
2. "Expected spot price: The market's average opinion about what the spot price of an asset will be at a future time"
3. "Keynes & Hicks: If hedgers are mostly short and speculators mostly long, \\(F_0 < E(S_T)\\) so long speculators earn a risk premium; if hedgers are long and speculators short, \\(F_0 > E(S_T)\\)"
SAY: [SHOW 1] Suppose it is June and September corn futures trade at 350 cents. Because futures converge to spot at maturity, if the market expects September corn to be below 350 cents, futures must be expected to fall; if above, they must be expected to rise. [SHOW 2] We call the market's average opinion of that future price the expected spot price. [SHOW 3] Economists John Maynard Keynes and John Hicks argued that if hedgers are mostly short and speculators are mostly long, the futures price sits below the expected spot price so speculators earn compensation for bearing risk—and sits above it if speculators are mostly short.
SOURCE: [Book §5.14, p. 124]

### Scene 69: Derive Equation (5.20) from risk, return, and zero net present value
TEMPLATE: formula_derivation
DEFINES: k, equation (5.20)
SHOW:
1. "Strategy: Invest \\(F_0 e^{-rT}\\) at risk-free rate \\(r\\) + go long futures; at \\(T\\), buy asset for \\(F_0\\) and sell at \\(S_T\\)"
2. "Cash flows: Today = \\(-F_0 e^{-rT}\\) | At time \\(T\\) = \\(+S_T\\)"
3. "Let \\(k\\) = investor's required return on this investment; zero NPV means \\(-F_0 e^{-rT} + E(S_T)e^{-kT} = 0\\)"
4. ```latex
F_0 = E(S_T)e^{(r - k)T} \quad (5.20)
```
SAY: [SHOW 1] Modern finance frames this using risk and return. Imagine a speculator who invests the present value of the futures price at the risk-free rate while going long 1 futures contract, using the proceeds at maturity to buy the asset and immediately sell it at the spot price. [SHOW 2] The speculator pays that discounted futures price today and receives the uncertain future spot price at maturity. [SHOW 3] Discounting the expected future spot price at the investor's required return, k, and setting net present value to 0 [SHOW 4] yields equation 5.20: today's futures price equals the expected future spot price adjusted by the gap between the risk-free rate and the required return.
SOURCE: [Book §5.14, pp. 124–125]

### Scene 70: Summarize how systematic risk drives Table 5.5
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Table header: "| Underlying asset | Expected return k vs. risk-free rate r | Futures price F_0 vs. expected future spot price E(S_T) |"
2. Row 1: "| No systematic risk | \\(k = r\\) | \\(F_0 = E(S_T)\\) |"
3. Row 2: "| Positive systematic risk | \\(k > r\\) | \\(F_0 < E(S_T)\\) |"
4. Row 3: "| Negative systematic risk | \\(k < r\\) | \\(F_0 > E(S_T)\\) |"
SAY: [SHOW 1] Under the capital asset pricing model, the required return k depends only on systematic risk—correlation with the overall stock market—because nonsystematic risk can be diversified away. [SHOW 2] Table 5.5 shows the 3 cases: with 0 systematic risk, k equals the risk-free rate, so the futures price is an unbiased estimate of the expected future spot price. [SHOW 3] With positive systematic risk, such as a stock index, investors demand a return above the risk-free rate, so the futures price understates the expected future spot price. [SHOW 4] With negative systematic risk, the futures price overstates it.
SOURCE: [Book §5.14, pp. 125–126]

### Scene 71: Define normal backwardation and contango
TEMPLATE: definition_card
DEFINES: normal backwardation, contango
SHOW:
1. "Normal backwardation: Futures price is below the expected future spot price (\\(F_0 < E(S_T)\\))"
2. "Contango: Futures price is above the expected future spot price (\\(F_0 > E(S_T)\\))"
3. "Terminology note: Sometimes used in practice to compare \\(F_0\\) to the current spot price \\(S_0\\), rather than \\(E(S_T)\\)"
SAY: [SHOW 1] Two classic terms describe these regimes. When the futures price is below the expected future spot price, the situation is called normal backwardation. [SHOW 2] When the futures price is above the expected future spot price, it is called contango. [SHOW 3] Keep in mind that in market practice, people sometimes also use normal backwardation and contango to describe whether the futures price is below or above today's current spot price rather than the expected future spot price.
SOURCE: [Book §5.14, p. 126]

### Scene 72: Recap Sections 5.11–5.14 and the full Chapter 5 pricing framework
TEMPLATE: recap
DEFINES: none
SHOW:
1. "§5.11 Commodities: Investment assets add storage (\\(U\\) or \\(u\\)); consumption assets add convenience yield (\\(y\\)) and only satisfy upper bounds"
2. "§5.12–5.13 Cost of carry & delivery: \\(F_0 = S_0 e^{cT}\\) or \\(S_0 e^{(c-y)T}\\); short party delivers early if \\(c > y\\), late if \\(c < y\\)"
3. "§5.14 Expectations: \\(F_0 = E(S_T)e^{(r-k)T}\\) links bias to systematic risk (normal backwardation vs. contango)"
SAY: [SHOW 1] To wrap up Chapter 5, physical commodities add storage costs—and for consumption assets, a convenience yield that leaves only an upper bound on futures prices. [SHOW 2] Unifying financing, storage, and income into the cost of carry gives a single framework for every asset and tells us when the short party delivers early or late. [SHOW 3] Finally, comparing today's futures price to the expected future spot price shows that any gap reflects systematic risk—completing our picture of how forward and futures prices are determined.
SOURCE: [Book §5.11–5.14, pp. 120–127]

🎬 The full Chapter 5 narration script (§5.1–5.14) is now complete! Would you like me to export this script as a clean Markdown document or review any specific scenes?

## 5.11 Futures on commodities

### Scene 57: Link financial assets to physical commodities with storage costs
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.10: Financial assets (stocks, indices, currencies) have 0 storage costs"
2. "Next asset class: Physical commodities—both investment commodities (gold, silver) and consumption commodities (copper, crude oil)"
3. "Why it matters: Storage costs act like negative income, and holding physical goods can carry extra benefits"
SAY: [SHOW 1] Up to now, every asset we have priced—stocks, stock indices, and currencies—has been a financial asset with 0 storage costs. [SHOW 2] Now we turn to futures contracts on physical commodities, starting with investment commodities like gold and silver, and then moving to consumption commodities like copper and crude oil. [SHOW 3] For physical commodities, storage costs act like negative income, and holding the physical good can also provide operational benefits that a futures contract cannot match.
SOURCE: [Book §5.11, p. 120]

### Scene 58: Introduce gold lease rates and Equations (5.10) and (5.11)
TEMPLATE: definition_card
DEFINES: gold lease rate, U, equation (5.10), equation (5.11)
SHOW:
1. "Gold & silver: Central banks charge a gold lease rate when lending gold; all commodities also incur storage costs"
2. ```latex
F_0 = S_0 e^{rT} \quad (5.10)
```
3. "Storage costs as negative income: \\(U\\) = present value of all storage costs, net of income, during the contract's life"
4. ```latex
F_0 = (S_0 + U)e^{rT} \quad (5.11)
```
SAY: [SHOW 1] Gold and silver are investment commodities that can earn income—central banks charge what is called a gold lease rate when lending gold to investment banks—while also incurring storage costs. [SHOW 2] If there were no storage costs or income, equation 5.10 shows the forward price would just be today's spot price compounded at the risk-free rate. [SHOW 3] Because storage costs act like negative income, we define U as the present value of all storage costs, net of income, during the contract's life. [SHOW 4] Equation 5.11 adds that present value to the spot price before compounding forward at the risk-free rate.
SOURCE: [Book §5.11, pp. 120–121]

### Scene 59: Price a 1-year commodity futures contract with storage costs in Example 5.8
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "1-year futures on an investment asset with no income: \\(S_0 = \$450\\)/unit, \\(r = 7\%\\) (0.07), \\(T = 1\\) year, storage = \$2/unit paid at year-end"
2. ```latex
U = 2e^{-0.07 \times 1} = 1.865
```
3. ```latex
F_0 = (S_0 + U)e^{rT}
```
4. ```latex
F_0 = (450 + 1.865)e^{0.07 \times 1}
```
5. ```latex
F_0 = \$484.63
```
SAY: [SHOW 1] Let's apply this in Example 5.8: a 1-year futures contract on an investment asset with no income, a spot price of \$450 per unit, a 7% risk-free rate for all maturities, and a \$2 per unit storage cost paid at the end of the year. [SHOW 2] First, discounting the \$2 storage cost back 1 year at 7% gives a present value of 1.865. [SHOW 3] Next, we use equation 5.11 to add that storage cost to the spot price and compound forward. [SHOW 4] Adding 1.865 to 450 and compounding for 1 year at 7% [SHOW 5] gives a theoretical futures price of \$484.63.
SOURCE: [Book §5.11, p. 121]

### Scene 60: Model proportional storage costs in Equation (5.12)
TEMPLATE: formula_derivation
DEFINES: u, equation (5.12)
SHOW:
1. "Alternative: Storage costs (net of income) are proportional to the commodity's price"
2. "\\(u\\) = storage costs per annum as a proportion of the spot price net of any yield earned on the asset"
3. ```latex
F_0 = S_0 e^{(r + u)T} \quad (5.12)
```
SAY: [SHOW 1] Sometimes storage costs, net of any income earned on the commodity, are proportional to the commodity's price rather than a fixed dollar amount. [SHOW 2] In that case, they behave like a negative yield, where u denotes the annual storage costs as a proportion of the spot price net of any yield. [SHOW 3] Replacing a negative yield in our known-yield formula gives equation 5.12: the futures price equals today's spot price compounded forward at the risk-free rate plus the proportional storage cost.
SOURCE: [Book §5.11, p. 121]

### Scene 61: Correct the misconception that consumption commodities obey no-arbitrage equality
TEMPLATE: misconception_split
DEFINES: equation (5.13), equation (5.14), equation (5.15), equation (5.16)
SHOW:
1. "Misconception: If \\(F_0 < (S_0 + U)e^{rT}\\) (5.14) for oil or copper, owners will sell spot and buy futures—forcing equality just like when \\(F_0 > (S_0 + U)e^{rT}\\) (5.13)"
2. "Reality: Companies holding consumption commodities plan to use them—a futures contract cannot be used in a manufacturing process—so only \\(F_0 \le (S_0 + U)e^{rT}\\) (5.15) and \\(F_0 \le S_0 e^{(r+u)T}\\) (5.16) hold"
SAY: [SHOW 1] For any commodity, if the futures price exceeds the spot price plus storage compounded at the risk-free rate—inequality 5.13—arbitrageurs can borrow, buy the commodity, and short futures. It is tempting to think that if the futures price falls below that level—inequality 5.14—owners will sell spot and buy futures to force equality. [SHOW 2] In reality, companies holding consumption commodities plan to use them in production, and a futures contract cannot be used in a factory. Because they are reluctant to sell their physical inventory, only the upper bounds in equations 5.15 and 5.16 hold.
SOURCE: [Book §5.11, pp. 121–122]

### Scene 62: Define convenience yield and derive Equation (5.17)
TEMPLATE: definition_card
DEFINES: convenience yield, y, equation (5.17)
SHOW:
1. "Concrete situation: An oil refiner keeps physical crude oil in inventory to keep refining running and profit from temporary local shortages"
2. "Convenience yield (\\(y\\)): Benefits from holding the physical commodity that are not obtained by holders of futures contracts"
3. ```latex
F_0 e^{yT} = S_0 e^{(r + u)T} \rightarrow F_0 = S_0 e^{(r + u - y)T} \quad (5.17)
```
4. "Investment assets: \\(y = 0\\) | Consumption assets: High inventories → low \\(y\\); low inventories (shortage risk) → high \\(y\\) (e.g., Table 2.2 soybeans July–Nov. 2013)"
SAY: [SHOW 1] Consider an oil refiner holding crude oil in inventory. Physical oil can be refined and lets a manufacturer profit from temporary local shortages, whereas a futures contract cannot. [SHOW 2] We call these benefits from holding the physical asset the convenience yield, denoted by y. [SHOW 3] Equation 5.17 adjusts our proportional storage formula by subtracting the convenience yield from the growth rate. [SHOW 4] For investment assets, the convenience yield must be 0; for consumption assets, high inventories keep it low, while low inventories and shortage risks push it higher, as seen in soybeans in Table 2.2.
SOURCE: [Book §5.11, pp. 122–123]

## 5.12 The cost of carry

### Scene 63: Unify all asset pricing formulas under one summary measure
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.4–5.11: Different growth rates for non-dividend stocks (\\(r\\)), indices (\\(r-q\\)), currencies (\\(r-r_f\\)), and commodities (\\(r-q+u\\))"
2. "Next step: Summarize financing, storage, and income in a single rate"
3. "Why it matters: Gives 2 compact equations covering every investment and consumption asset"
SAY: [SHOW 1] Across this chapter, we have seen separate growth rates for non-dividend-paying stocks, stock indices, currencies, and commodities. [SHOW 2] Rather than memorizing a different formula for each market, we can summarize the relationship between futures and spot prices using a single measure combining financing costs, storage costs, and income. [SHOW 3] That gives us 2 compact equations covering every investment and consumption asset we have studied.
SOURCE: [Book §5.12, p. 123]

### Scene 64: Define cost of carry c and Equations (5.18) and (5.19)
TEMPLATE: definition_card
DEFINES: cost of carry, c, equation (5.18), equation (5.19)
SHOW:
1. "Examples: Non-dividend stock = \\(r\\); stock index = \\(r - q\\); currency = \\(r - r_f\\); commodity = \\(r - q + u\\)"
2. "Cost of carry (\\(c\\)): Storage cost plus interest paid to finance the asset, minus income earned on the asset"
3. ```latex
F_0 = S_0 e^{cT} \quad (5.18) \quad \text{(investment asset)}
```
4. ```latex
F_0 = S_0 e^{(c - y)T} \quad (5.19) \quad \text{(consumption asset)}
```
SAY: [SHOW 1] Look at the net growth rates across our assets: r for a non-dividend-paying stock, r minus q for a stock index, r minus r_f for a currency, and r minus q plus u for a commodity. [SHOW 2] We call this net rate the cost of carry, denoted by c—the storage cost plus the interest paid to finance the asset, minus the income earned on the asset. [SHOW 3] Equation 5.18 states that for an investment asset, the futures price equals the spot price compounded at the cost of carry. [SHOW 4] For a consumption asset, equation 5.19 subtracts the convenience yield.
SOURCE: [Book §5.12, p. 123]

### Scene 65: Recap commodity futures and the cost of carry framework
TEMPLATE: recap
DEFINES: none
SHOW:
1. "§5.11 Commodities: Investment commodities add storage (\\(U\\) or \\(u\\)); consumption commodities add convenience yield (\\(y\\)) and satisfy upper bounds"
2. "§5.12 Cost of carry (\\(c\\)): \\(F_0 = S_0 e^{cT}\\) for investment assets; \\(F_0 = S_0 e^{(c - y)T}\\) for consumption assets"
3. "Next (§5.13–5.14): Delivery timing options and how futures prices relate to expected future spot prices"
SAY: [SHOW 1] To recap, physical commodities bring storage costs into pricing—and for consumption commodities, a convenience yield that leaves only an upper bound on futures prices rather than an arbitrage equality. [SHOW 2] Unifying financing interest, storage costs, and income into the cost of carry gives us a single framework for both investment and consumption assets. [SHOW 3] Next, we will look at how delivery-timing options affect futures pricing and how today's futures price relates to expected future spot prices.
SOURCE: [Book §5.11–5.12, pp. 120–123]

🎬 Ready to continue with Sections 5.13 and 5.14 (delivery options and expected future spot prices)?

## 5.13 Delivery options

### Scene 66: Link cost of carry to the short party's delivery-timing choice
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.12: Futures prices depend on cost of carry \\(c\\) and convenience yield \\(y\\)"
2. "Next wrinkle: Unlike forwards, futures often let the short party choose when to deliver during a delivery period"
3. "Why it matters: Determines whether theoretical pricing should use the beginning or end of the delivery period"
SAY: [SHOW 1] In Section 5.12, we unified financing, storage, and income into the cost of carry and convenience yield. [SHOW 2] Now we address a practical difference between forwards and futures: whereas a forward contract specifies 1 delivery day, a futures contract often lets the party with the short position choose when to deliver during a delivery period, typically with a few days' notice. [SHOW 3] Even though most contracts are closed out early, knowing when delivery would happen tells us which maturity date to use in our pricing formulas.
SOURCE: [Book §5.13, p. 124]

### Scene 67: Compare early versus late optimal delivery in futures contracts
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. "Question: Assume maturity at the beginning, middle, or end of the delivery period?"
2. Table header: "| Futures price vs. maturity | Carry vs. convenience yield | Optimal delivery time for short party |"
3. Row 1: "| Increasing with maturity | \\(c > y\\) (holding benefits < risk-free rate) | Beginning of delivery period (earn interest on cash sooner) |"
4. Row 2: "| Decreasing with maturity | \\(c < y\\) (holding benefits > risk-free rate) | End of delivery period (keep asset benefits longer) |"
SAY: [SHOW 1] Should we assume the contract matures at the beginning, middle, or end of the delivery period? [SHOW 2] Equation 5.19 gives us the answer from the shape of the futures curve. [SHOW 3] When futures prices increase with maturity, the cost of carry exceeds the convenience yield, meaning the benefits of holding the asset are less than the risk-free rate. The short party should deliver at the beginning of the delivery period to earn interest on the cash sooner. [SHOW 4] When futures prices decrease with maturity, holding benefits win, so delivering at the end is optimal.
SOURCE: [Book §5.13, p. 124]

## 5.14 Futures prices and expected future spot prices

### Scene 68: Link futures pricing to market expectations of future spot prices
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §5.1–5.13: We linked today's futures price \\(F_0\\) to today's spot price \\(S_0\\)"
2. "Final question: How does \\(F_0\\) relate to what the market expects the spot price to be at maturity?"
3. "Why it matters: Reveals whether futures prices are unbiased forecasts or systematically shifted by risk"
SAY: [SHOW 1] Throughout this chapter, we have tied today's futures price to today's spot price using no-arbitrage and cost of carry. [SHOW 2] We close with 1 final question: how does today's futures price relate to what the market expects the spot price to be at maturity? [SHOW 3] Answering this tells us whether futures prices are unbiased predictors of future spot prices, or whether risk pushes them systematically above or below market expectations.
SOURCE: [Book §5.14, p. 124]

### Scene 69: Define expected spot price and the Keynes–Hicks risk argument
TEMPLATE: definition_card
DEFINES: expected spot price
SHOW:
1. "Concrete situation: In June, September corn futures trade at 350 cents; futures converge to spot at maturity (Figure 2.1)"
2. "Expected spot price: The market's average opinion about what the spot price of an asset will be at a certain future time"
3. "Keynes & Hicks: Short hedgers & long speculators → \\(F_0 < E(S_T)\\) (speculators earn risk compensation); long hedgers & short speculators → \\(F_0 > E(S_T)\\)"
SAY: [SHOW 1] Suppose it is June and September corn futures trade at 350 cents. Because futures converge to spot at maturity, if the market expects September corn to be below 350 cents, the futures price must be expected to fall; if above, it must be expected to rise. [SHOW 2] We call the market's average opinion of that future price the expected spot price. [SHOW 3] Economists John Maynard Keynes and John Hicks argued that when hedgers are short and speculators are long, the futures price sits below the expected spot price so speculators earn compensation for bearing risk—and above it when speculators are short.
SOURCE: [Book §5.14, p. 124]

### Scene 70: Derive Equation (5.20) from risk, return, and zero net present value
TEMPLATE: formula_derivation
DEFINES: k, equation (5.20)
SHOW:
1. "Strategy: Invest \\(F_0 e^{-rT}\\) at risk-free rate \\(r\\) + go long futures; at \\(T\\), buy asset for \\(F_0\\) and sell at \\(S_T\\)"
2. "Cash flows: Today = \\(-F_0 e^{-rT}\\) | At time \\(T\\) = \\(+S_T\\)"
3. "Let \\(k\\) = investor's required return; zero NPV gives \\(-F_0 e^{-rT} + E(S_T)e^{-kT} = 0\\)"
4. ```latex
F_0 = E(S_T)e^{(r - k)T} \quad (5.20)
```
SAY: [SHOW 1] Modern finance frames this using risk and return. Imagine a speculator who invests the present value of the futures price at the risk-free rate while going long 1 futures contract, then uses the proceeds at maturity to buy the asset and sell it immediately at the spot price. [SHOW 2] The speculator pays that discounted futures price today and receives the uncertain future spot price at maturity. [SHOW 3] Discounting the expected future spot price at the investor's required return, k, and setting net present value to 0 [SHOW 4] gives equation 5.20: today's futures price equals the expected future spot price adjusted for the gap between the risk-free rate and required return.
SOURCE: [Book §5.14, pp. 124–125]

### Scene 71: Summarize how systematic risk drives Table 5.5
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. "CAPM insight: Only systematic risk (correlation with the whole stock market) raises required return \\(k\\); nonsystematic risk can be diversified away"
2. Table header: "| Underlying asset | Relationship of expected return k to risk-free rate r | Relationship of futures price F_0 to expected future spot price E(S_T) |"
3. Row 1: "| No systematic risk | \\(k = r\\) | \\(F_0 = E(S_T)\\) |"
4. Row 2: "| Positive systematic risk | \\(k > r\\) | \\(F_0 < E(S_T)\\) |"
5. Row 3: "| Negative systematic risk | \\(k < r\\) | \\(F_0 > E(S_T)\\) |"
SAY: [SHOW 1] Under the capital asset pricing model, only systematic risk—correlation with the overall stock market—affects the required return, because nonsystematic risk can be diversified away. [SHOW 2] Table 5.5 summarizes the 3 cases. [SHOW 3] With 0 systematic risk, the required return equals the risk-free rate, so the futures price is an unbiased estimate of the expected future spot price. [SHOW 4] With positive systematic risk, such as a stock index, investors require a return above the risk-free rate, so the futures price understates the expected future spot price. [SHOW 5] With negative systematic risk, the futures price overstates it.
SOURCE: [Book §5.14, pp. 125–126]

### Scene 72: Define normal backwardation and contango and clarify common usage
TEMPLATE: misconception_split
DEFINES: normal backwardation, contango
SHOW:
1. "Misconception: Normal backwardation means \\(F_0 < S_0\\) (below today's spot price), and contango means \\(F_0 > S_0\\) (above today's spot price)"
2. "Definition: Normal backwardation = \\(F_0 < E(S_T)\\) (below expected future spot price); Contango = \\(F_0 > E(S_T)\\) (above expected future spot price)—though market practice sometimes compares \\(F_0\\) to \\(S_0\\)"
SAY: [SHOW 1] In trading rooms, people often say a market is in normal backwardation whenever the futures price is below today's current spot price, and in contango whenever it is above today's current spot price. [SHOW 2] Strictly speaking, those terms compare the futures price to the expected future spot price, not today's spot price: normal backwardation means the futures price is below the expected future spot price, and contango means it is above the expected future spot price. Keep both usages in mind when reading market commentary.
SOURCE: [Book §5.14, p. 126]

### Scene 73: Recap delivery options, expected spot prices, and Chapter 5
TEMPLATE: recap
DEFINES: none
SHOW:
1. "§5.13 Delivery options: Short party delivers early when \\(c > y\\) (increasing curve) and late when \\(c < y\\) (decreasing curve)"
2. "§5.14 Expected spot prices: \\(F_0 = E(S_T)e^{(r - k)T}\\), where systematic risk determines whether \\(F_0\\) equals, understates (normal backwardation), or overstates (contango) \\(E(S_T)\\)"
3. "Chapter 5 complete: From spot-forward no-arbitrage (§5.1–5.12) to delivery timing and risk premiums (§5.13–5.14)"
SAY: [SHOW 1] To wrap up, delivery options mean we price futures using the start of the delivery period when futures prices rise with maturity, and the end when they fall. [SHOW 2] Comparing today's futures price to the expected future spot price shows that any bias reflects systematic risk—producing normal backwardation when systematic risk is positive and contango when it is negative. [SHOW 3] With that, we have completed Chapter 5's full framework for how forward and futures prices are determined.
SOURCE: [Book §5.13–5.14, pp. 124–126]

🎬 Would you like me to assemble all scenes from §5.1 through §5.14 into a single downloadable Markdown script or review any section?
## 6.1 Day count and quotation conventions

### Scene 74: Link Chapter 5 forward pricing to interest rate futures conventions
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From Chapter 5: Forward and futures pricing for stocks, indices, currencies, and commodities"
2. "Next chapter: Interest rate futures—starting with day count and quotation conventions"
3. "Why it matters: Exact bond and money market prices depend on how days and quotes are counted"
SAY: [SHOW 1] In Chapter 5, we learned how to price forwards and futures on stocks, indices, currencies, and commodities. [SHOW 2] Now we move into Chapter 6 on interest rate futures, starting with the day count and quotation conventions used in bond and money markets. [SHOW 3] Before we can price Treasury bond or Eurodollar futures, we need to know the exact rules traders use to count days and quote prices.
SOURCE: [Book §6.1, p. 132]

### Scene 75: Define day count conventions and the 3 US standards
TEMPLATE: definition_card
DEFINES: day count convention, actual/actual, 30/360, actual/360
SHOW:
1. "Accrued interest formula: \\(\\text{Interest earned} = \\frac{\\text{Number of days between dates}}{\\text{Number of days in reference period}} \\times \\text{Interest earned in reference period}\\)"
2. "Day count convention (X/Y): Defines how days between dates (X) and days in the reference period (Y) are counted"
3. "Actual/actual (in period): Used for US Treasury bonds (e.g., Mar. 1 to July 3 = 124/184 of \$4 = 2.6957)"
4. "30/360: Used for US corporate & municipal bonds (e.g., Mar. 1 to July 3 = 122/180 of \$4 = 2.7111)"
5. "Actual/360: Used for US money market instruments (90 days = 1/4 of quoted rate; 365 days = 365/360 of quoted rate)"
SAY: [SHOW 1] To find the interest earned between two dates, we multiply the interest earned over a reference coupon period by the fraction of days elapsed. [SHOW 2] A day count convention, written as X over Y, defines how both day counts are measured. [SHOW 3] Under actual/actual, used for US Treasury bonds, 124 actual days out of 184 from March 1 to September 1 earns 2.6957 on a \$4 coupon. [SHOW 4] Under 30/360, used for US corporate and municipal bonds, 122 days out of 180 earns 2.7111. [SHOW 5] Under actual/360, used in US money markets, 90 days earns one-fourth of the quoted rate.
SOURCE: [Book §6.1, pp. 132–133]

### Scene 76: Correct the misconception that identical coupons earn the same daily interest
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. "Misconception (Business Snapshot 6.1): Between Feb. 28 and Mar. 1, 2015, a US government bond and corporate bond with the same coupon and quoted price earn the same interest"
2. "Reality: Under 30/360 (corporate), Feb. 28 to Mar. 1 counts as 3 days; under actual/actual (government), it counts as 1 day—so the corporate bond earns about 3 times as much interest"
SAY: [SHOW 1] Imagine choosing between a US government bond and a US corporate bond between February 28 and March 1, 2015, assuming both have the same coupon, quoted price, and no default risk. It is easy to assume you would be indifferent. [SHOW 2] In reality, Business Snapshot 6.1 shows you should strongly prefer the corporate bond. Under the 30/360 convention, February 28 to March 1 counts as 3 days, whereas under actual/actual it counts as only 1 day—so you earn roughly 3 times as much interest on the corporate bond.
SOURCE: [Book §6.1, pp. 132–133]

### Scene 77: Define Treasury bill discount rate quotes and convert to cash price
TEMPLATE: formula_derivation
DEFINES: discount rate
SHOW:
1. "Concrete example: 91-day US Treasury bill quoted at 8 on \$100 face value → interest = \\(\$100 \\times 0.08 \\times 91/360 = \$2.0222\\) (true 91-day return = 2.064%)"
2. "Discount rate: Interest earned expressed as a percentage of final face value rather than initial price paid"
3. ```latex
P = \frac{360}{n}(100 - Y)
```
4. ```latex
P = \frac{360}{90}(100 - 99) = 4
```
SAY: [SHOW 1] US Treasury bills are quoted differently from bonds. If a 91-day Treasury bill is quoted at 8, it earns 8% of its \$100 face value per 360 days, or \$2.0222—a true 91-day return of 2.064% on the initial price. [SHOW 2] This convention is called a discount rate because interest is stated as a percentage of final face value. [SHOW 3] In general, the quoted price equals 360 divided by the remaining calendar days, times 100 minus the cash price. [SHOW 4] For a 90-day bill with a cash price of 99, the quoted price is 4.
SOURCE: [Book §6.1, p. 134]

### Scene 78: Define clean price vs. dirty price for US Treasury bonds
TEMPLATE: worked_example
DEFINES: clean price, dirty price
SHOW:
1. "US Treasury bonds quote in dollars and 32nds per \$100 face value (90-05 = \$90,156.25 per \$100,000)"
2. "Clean price = Quoted price | Dirty price = Cash price = Quoted price + Accrued interest since last coupon date"
3. "Mar. 5, 2015: 11% bond maturing July 10, 2038, quoted at 95-16 (\$95.50); 54 days since Jan. 10 out of 181-day period"
4. ```latex
\text{Accrued interest} = \frac{54}{181} \times \$5.50 = \$1.64
```
5. ```latex
\text{Cash price} = \$95.50 + \$1.64 = \$97.14 \quad (\$97,140 \text{ per } \$100,000 \text{ bond})
```
SAY: [SHOW 1] US Treasury bonds are quoted in dollars and thirty-seconds per \$100 face value, so 90-05 means \$90,156.25 on a \$100,000 bond. [SHOW 2] Traders call this quoted price the clean price, while the full cash price paid—the dirty price—adds accrued interest since the last coupon. [SHOW 3] Consider an 11% bond on March 5, 2015, quoted at 95-16, or \$95.50, with 54 days elapsed in a 181-day coupon period. [SHOW 4] Multiplying the \$5.50 semiannual coupon by 54 over 181 gives \$1.64 of accrued interest. [SHOW 5] Adding \$1.64 to \$95.50 gives a cash price of \$97.14, or \$97,140 per \$100,000 bond.
SOURCE: [Book §6.1, pp. 134–135]

## 6.2 Treasury bond futures

### Scene 79: Connect bond quotation conventions to Treasury bond futures contracts
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §6.1: Treasury bonds quote in 32nds and settle at clean price plus accrued interest"
2. "Next contract: CME Group Treasury bond and Treasury note futures"
3. "Why it matters: The short party can choose from many deliverable bonds, requiring a price-adjustment system"
SAY: [SHOW 1] Now that we know how Treasury bonds are quoted and how accrued interest works, we can examine Treasury bond futures. [SHOW 2] In the CME Group's Treasury bond futures contract, any US government bond with 15 to 25 years to maturity on the first day of the delivery month can be delivered, while the ultra T-bond contract covers bonds over 25 years. [SHOW 3] Because those eligible bonds have different coupons and maturities, the exchange needs a systematic way to adjust the delivery price.
SOURCE: [Book §6.2, p. 135]

### Scene 80: Read Treasury bond and note futures quotes in Table 6.1
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Table header: "| Contract (May 14, 2013) | Contract size | Precision | Example quote | Decimal equivalent |"
2. Row 1: "| Treasury Bonds (June 2013) | \$100,000 | 32nds | 144-20 | 144.625 |"
3. Row 2: "| 10-Year T-Notes (Sept. 2013) | \$100,000 | Half of a 32nd | 131-025 | 131.078125 |"
4. Row 3: "| 5-Year T-Notes (June 2013) | \$100,000 | Quarter of a 32nd | 123-307 | 123.9609375 |"
5. Row 4: "| 5-Year T-Notes (Sept. 2013 trade) | \$100,000 | Quarter of a 32nd | 123-122 | 123.3828125 |"
SAY: [SHOW 1] Table 6.1 lists CME interest rate futures quotes on May 14, 2013. [SHOW 2] Treasury bond and ultra T-bond futures quote in dollars and thirty-seconds per \$100 face value, so June's 144-20 settlement equals 144.625. [SHOW 3] The 10-year Treasury note contract quotes to the nearest half of a thirty-second, making September's 131-025 equal to 131.078125. [SHOW 4] The 5-year and 2-year note contracts quote to the nearest quarter of a thirty-second, so June's 123-307 means 123 and 30.75 thirty-seconds, or 123.9609375, [SHOW 5] and September's 123-122 trade equals 123.3828125.
SOURCE: [Book §6.2, pp. 135–136]

### Scene 81: Define conversion factor and calculate invoice cash received
TEMPLATE: definition_card
DEFINES: conversion factor
SHOW:
1. "Problem: Deliverable bonds have different coupons and maturities, so a single futures price cannot apply equally to all"
2. "Conversion factor: The quoted price a bond would have per \$1 of principal on the first day of the delivery month assuming a flat 6% per annum rate (semiannual compounding)"
3. ```latex
\text{Cash received per \$100} = (\text{Most recent settlement price} \times \text{Conversion factor}) + \text{Accrued interest}
```
4. ```latex
\text{Cash received} = (1.3800 \times 90.00) + 3.00 = \$127.20 \quad (\$127,200 \text{ per } \$100,000 \text{ contract})
```
SAY: [SHOW 1] Because deliverable bonds differ in coupon and maturity, the exchange assigns each bond a conversion factor. [SHOW 2] The conversion factor equals the bond's quoted price per \$1 of principal on the first day of the delivery month, assuming a 6% annual interest rate with semiannual compounding. [SHOW 3] When a bond is delivered, the short party receives the most recent futures settlement price multiplied by the conversion factor, plus accrued interest. [SHOW 4] For example, with a settlement price of 90-00, a conversion factor of 1.3800, and \$3 of accrued interest, the short receives \$127.20 per \$100 face value, or \$127,200 per contract.
SOURCE: [Book §6.2, pp. 136–137]

### Scene 82: Compute conversion factors for 20-year and 18-year bonds
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "Rule: Round maturity and coupon dates down to nearest 3 months; discount at 6% p.a. semiannual (3% per 6 months)"
2. "Bond 1: 10% coupon, 20 yrs 2 mos → 20 yrs (40 periods): \\(\\sum_{i=1}^{40} \\frac{5}{1.03^i} + \\frac{100}{1.03^{40}} = \$146.23 \\rightarrow \\text{CF} = 1.4623\\)"
3. "Bond 2: 8% coupon, 18 yrs 4 mos → 18 yrs 3 mos: at 3 mos, \\(4 + \\sum_{i=1}^{36} \\frac{4}{1.03^i} + \\frac{100}{1.03^{36}} = \$125.83\\)"
4. "Discount 3 mos at \\(\\sqrt{1.03} - 1 = 1.4889\%\\): \\(125.83 / 1.014889 = \$123.99\\); subtract accrued interest 2.0 → \\(\$121.99 \\rightarrow \\text{CF} = 1.2199\\)"
SAY: [SHOW 1] To build conversion factor tables, the exchange rounds bond maturity and coupon dates down to the nearest 3 months and discounts at 3% per 6 months. [SHOW 2] For a 10% coupon bond with 20 years and 2 months left, rounding gives 20 exact years; discounting 40 semiannual \$5 coupons and \$100 principal gives \$146.23, or a conversion factor of 1.4623. [SHOW 3] For an 8% bond with 18 years and 4 months left, rounding gives 18 years and 3 months, worth \$125.83 at the 3-month mark. [SHOW 4] Discounting back 3 months at 1.4889% gives \$123.99, and subtracting 2.0 of accrued interest leaves a conversion factor of 1.2199.
SOURCE: [Book §6.2, p. 137]

### Scene 83: Define the cheapest-to-deliver bond and the wild card play
TEMPLATE: definition_card
DEFINES: cheapest-to-deliver bond, wild card play
SHOW:
1. "Short party pays Quoted bond price + Accrued interest, and receives (Settlement × CF) + Accrued interest"
2. "Cheapest-to-deliver bond: The deliverable bond that minimizes Quoted bond price − (Most recent settlement price × Conversion factor)"
3. "Wild card play (Business Snapshot 6.2): Settlement is at 2:00 p.m. Chicago time, but spot bonds keep trading—if prices drop by 3:45 p.m., the short can issue notice to deliver at the 2:00 p.m. price"
SAY: [SHOW 1] When delivering, the short party pays the quoted bond price plus accrued interest and receives the settlement price times the conversion factor plus accrued interest. [SHOW 2] Accrued interest cancels out, so the cheapest-to-deliver bond is simply the one that minimizes the quoted bond price minus the settlement price times its conversion factor. [SHOW 3] In addition, Business Snapshot 6.2 describes the wild card play: futures settle at 2:00 p.m. Chicago time, but spot bonds keep trading, letting the short wait until later in the afternoon—say 3:45 p.m.—and deliver at the 2:00 p.m. price if spot prices fall.
SOURCE: [Book §6.2, pp. 137–139]

### Scene 84: State Equation (6.1) and price a Treasury bond futures contract in Example 6.2
TEMPLATE: worked_example
DEFINES: equation (6.1)
SHOW:
1. ```latex
F_0 = (S_0 - I)e^{rT} \quad (6.1)
```
2. "Example 6.2: 12% CTD bond, CF = 1.6000, delivery in 270 days (0.7397 yrs), quoted price = \$115, r = 10%, last coupon 60 days ago, next in 122 days (0.3342 yrs), then 305 days"
3. ```latex
S_0 = 115 + \frac{60}{60 + 122} \times 6 = 116.978 \quad | \quad I = 6e^{-0.1 \times 0.3342} = 5.803
```
4. ```latex
\text{Cash futures price} = (116.978 - 5.803)e^{0.1 \times 0.7397} = 119.711
```
5. ```latex
\text{Quoted futures price} = \frac{119.711 - 6 \times \frac{148}{148 + 35}}{1.6000} = \frac{114.859}{1.6000} = 71.79
```
SAY: [SHOW 1] If we know the cheapest-to-deliver bond and delivery date, equation 6.1 prices the cash futures price just like a known-income asset. [SHOW 2] In Example 6.2, a 12% bond with conversion factor 1.6000 is quoted at \$115, delivery is in 270 days, and the flat rate is 10%. [SHOW 3] Adding accrued interest gives a cash spot price of 116.978, and discounting the 122-day \$6 coupon gives a present value of 5.803. [SHOW 4] Compounding the difference forward for 270 days yields a cash futures price of 119.711. [SHOW 5] Subtracting 148 days of accrued interest at delivery gives 114.859, and dividing by 1.6000 yields 71.79.
SOURCE: [Book §6.2, pp. 138–140]

### Scene 85: Recap day count conventions and Treasury bond futures
TEMPLATE: recap
DEFINES: none
SHOW:
1. "§6.1: US day counts (actual/actual, 30/360, actual/360), T-bill discount rates, and clean vs. dirty bond prices"
2. "§6.2: Treasury bond futures quote in 32nds, adjust delivery via conversion factors, and reflect cheapest-to-deliver and wild card options"
3. "Next (§6.3): Eurodollar futures, convexity adjustments, and extending the LIBOR zero curve"
SAY: [SHOW 1] To recap, we covered the three US day count conventions, how Treasury bills quote on a discount rate, and how clean bond quotes convert to dirty cash prices. [SHOW 2] We then saw how Treasury bond futures quote in thirty-seconds, adjust invoice prices with conversion factors, and price off the cheapest-to-deliver bond. [SHOW 3] Next, we will examine Eurodollar futures, their convexity adjustment, and how traders use them to extend the LIBOR zero curve.
SOURCE: [Book §6.1–6.2, pp. 132–140]

🎬 Want me to continue with Sections 6.3–6.5 (Eurodollar futures, duration-based hedging, and hedging portfolios of assets and liabilities)?
## 6.3 Eurodollar futures

### Scene 86: Connect Treasury bond futures to short-term Eurodollar futures
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §6.2: Treasury bond and note futures hedge longer-term interest rates"
2. "Next contract: CME Group 3-month Eurodollar futures—the most popular interest rate futures in the US"
3. "Why it matters: Lets traders lock in short-term rates and extend the LIBOR zero curve"
SAY: [SHOW 1] In Section 6.2, we saw how Treasury bond and note futures cover longer-term interest rates. [SHOW 2] Now we turn to the most popular interest rate futures contract in the United States: the 3-month Eurodollar futures contract traded by the CME Group. [SHOW 3] We will see how Eurodollar futures lock in short-term borrowing and lending rates, why long-dated contracts require a convexity adjustment, and how traders use them to extend the LIBOR zero curve.
SOURCE: [Book §6.3, p. 140]

### Scene 87: Define Eurodollar futures mechanics, quotes, and Equation (6.2)
TEMPLATE: definition_card
DEFINES: Eurodollar, Eurodollar interest rate, three-month Eurodollar futures contract, Q, equation (6.2)
SHOW:
1. "Eurodollar: A dollar deposited in a US or foreign bank outside the US; Eurodollar interest rate ≈ LIBOR"
2. "Three-month Eurodollar futures contract: Futures on the interest paid on \$1 million for a future 3-month period; final settlement = \\(100 - R\\) (where \\(R\\) = 3-month LIBOR, actual/360, quarterly)"
3. "1 basis point (0.01) move in quote \\(Q\\) = \$25 gain or loss per contract (\\(1,000,000 \\times 0.0001 \\times 0.25\\))"
4. ```latex
\text{Contract price} = 10,000[100 - 0.25(100 - Q)] \quad (6.2)
```
5. ```latex
\text{June 2013 (}Q = 99.725\text{): } 10,000[100 - 0.25(100 - 99.725)] = \$999,312.50
```
SAY: [SHOW 1] A Eurodollar is a dollar deposited in a bank outside the United States, and the Eurodollar interest rate is essentially LIBOR. [SHOW 2] A 3-month Eurodollar futures contract locks in the interest on \$1 million for a future 3-month period, settling finally at 100 minus the 3-month LIBOR fixing. [SHOW 3] Every 1-basis-point move in the quote, Q, changes the contract's value by \$25. [SHOW 4] Equation 6.2 defines the contract price from the quote by multiplying 10,000 by 100 minus one-quarter of 100 minus the quote. [SHOW 5] For June 2013 at 99.725, that gives \$999,312.50.
SOURCE: [Book §6.3, pp. 140–141]

### Scene 88: Lock in a 3-month investment rate in Example 6.3
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "Example 6.3: Lock in 3-month rate on \$100 million starting in Sept.; futures quote = 96.50 (3.5% p.a.) → buy 100 contracts"
2. "Actual Sept. 3-month rate = 2.6% → final settlement = 97.40"
3. ```latex
\text{Futures gain} = 100 \times 25 \times (9,740 - 9,650) = \$225,000
```
4. ```latex
\text{Interest earned} = 100,000,000 \times 0.25 \times 0.026 = \$650,000 \rightarrow \text{Total} = \$875,000 \text{ (3.5%)}
```
5. "Timing adjustment: Multiply 100 contracts by \\(1/(1 + 0.035 \\times 0.25) = 0.9913\\) → buy 99 contracts"
SAY: [SHOW 1] In Example 6.3, an investor wants to lock in a 3-month rate on \$100 million starting in September when the futures quote is 96.50, or 3.5%, and buys 100 contracts. [SHOW 2] Suppose the actual 3-month rate in September turns out to be 2.6%, so the contract settles at 97.40. [SHOW 3] The 90-basis-point rise across 100 contracts at \$25 per basis point yields \$225,000. [SHOW 4] Added to \$650,000 of investment interest at 2.6%, total proceeds equal \$875,000—matching 3.5%. [SHOW 5] Because futures settle in September while interest is paid 3 months later, multiplying by 0.9913 adjusts the hedge to 99 contracts.
SOURCE: [Book §6.3, pp. 141–142]

### Scene 89: Correct the misconception that Eurodollar futures rates equal forward rates
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. "Misconception: The Eurodollar futures rate (\\(100 - Q\\)) equals the forward LIBOR rate in an FRA for all maturities"
2. "Reality: They match closely up to about 1 year, but for longer-dated contracts, daily settlement and settling at \\(T_1\\) instead of \\(T_2\\) push the forward rate below the futures rate"
SAY: [SHOW 1] Because Eurodollar futures and forward rate agreements both lock in a future 3-month interest rate, it is easy to assume the Eurodollar futures rate equals the forward rate for every maturity. [SHOW 2] That works up to about 1 year, but for longer-dated contracts it breaks down. Eurodollar futures settle daily and finish at the start of the 3-month period, whereas a forward rate agreement has no daily settlement and settles at the end. Both differences make daily settlement more attractive when rates rise, pushing the forward rate below the futures rate.
SOURCE: [Book §6.3, pp. 142–143]

### Scene 90: Apply the convexity adjustment in Equation (6.3) and Example 6.4
TEMPLATE: formula_derivation
DEFINES: convexity adjustment, T_1, T_2, sigma, equation (6.3)
SHOW:
1. ```latex
\text{Forward rate} = \text{Futures rate} - \frac{1}{2}\sigma^2 T_1 T_2 \quad (6.3)
```
2. "Example 6.4: 8-year Eurodollar quote = 94 (6% actual/360 = 6.038% continuous actual/365), \\(\\sigma = 0.012\\), \\(T_1 = 8\\), \\(T_2 = 8.25\\)"
3. ```latex
\text{Convexity adjustment} = \frac{1}{2} \times 0.012^2 \times 8 \times 8.25 = 0.00475 \text{ (47.5 basis points)}
```
4. ```latex
\text{Forward rate} = 6.038\% - 0.475\% = 5.563\% \text{ p.a. (continuous)}
```
5. "Adjustment grows roughly with \\(T_1^2\\): 2 yrs = 3.2 bps, 4 yrs = 12.2 bps, 6 yrs = 27.0 bps, 8 yrs = 47.5 bps, 10 yrs = 73.8 bps"
SAY: [SHOW 1] Equation 6.3 applies a convexity adjustment, subtracting half of the short-rate variance times the contract maturity and the underlying rate's maturity from the futures rate, with both rates continuously compounded. [SHOW 2] In Example 6.4, an 8-year quote of 94 converts to a 6.038% continuously compounded futures rate, with a 1.2% short-rate standard deviation. [SHOW 3] Plugging in 0.012, 8, and 8.25 gives a 47.5-basis-point adjustment. [SHOW 4] Subtracting 0.475% leaves a 5.563% forward rate. [SHOW 5] Notice how the adjustment scales roughly with maturity squared, jumping from 3.2 basis points at 2 years to 73.8 at 10 years.
SOURCE: [Book §6.3, pp. 143–144]

### Scene 91: Extend the LIBOR zero curve using Equation (6.4) and Example 6.5
TEMPLATE: worked_example
DEFINES: F_i, R_i, equation (6.4)
SHOW:
1. ```latex
R_{i+1} = \frac{F_i(T_{i+1} - T_i) + R_i T_i}{T_{i+1}} \quad (6.4)
```
2. "Example 6.5: 400-day LIBOR zero rate = 4.80%; 91-day forward rate (400–491) = 5.30%; 98-day forward rate (491–589) = 5.50%"
3. ```latex
R_{491} = \frac{0.053 \times 91 + 0.048 \times 400}{491} = 0.04893 \text{ (4.893%)}
```
4. ```latex
R_{589} = \frac{0.055 \times 98 + 0.04893 \times 491}{589} = 0.04994 \text{ (4.994%)}
```
SAY: [SHOW 1] Once convexity adjustments are applied, traders bootstrap the LIBOR zero curve beyond 1 year using equation 6.4, which blends each zero rate with the next futures-implied forward rate over the interval between maturities. [SHOW 2] In Example 6.5, the 400-day zero rate is 4.80%, followed by forward rates of 5.30% for the next 91 days and 5.50% for the 98 days after that. [SHOW 3] Weighting 5.30% over 91 days and 4.80% over 400 days gives a 491-day zero rate of 4.893%. [SHOW 4] Repeating the step with 5.50% over 98 days yields a 589-day zero rate of 4.994%.
SOURCE: [Book §6.3, pp. 144–145]

## 6.4 Duration-based hedging strategies using futures

### Scene 92: Link single-period rate hedges to hedging a full bond portfolio
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §6.3: Eurodollar futures hedge a single future 3-month interest rate"
2. "Next problem: How do we hedge an entire bond portfolio or money market position against yield curve shifts?"
3. "Why it matters: Combines Chapter 4's duration measure with interest rate futures to neutralize parallel shifts"
SAY: [SHOW 1] Eurodollar futures let us hedge a single 3-month interest rate exposure. [SHOW 2] What if you manage an entire bond portfolio and want to protect its total value against interest rate swings? [SHOW 3] By combining the duration measure we introduced in Chapter 4 with interest rate futures, we can calculate the exact number of contracts needed to immunize a portfolio against small parallel shifts in the yield curve.
SOURCE: [Book §6.4, p. 145]

### Scene 93: Derive the duration-based hedge ratio, Equation (6.5)
TEMPLATE: formula_derivation
DEFINES: V_F, D_F, P, D_P, duration-based hedge ratio, price sensitivity hedge ratio, equation (6.5)
SHOW:
1. "Let \\(P\\) = portfolio value at hedge maturity, \\(D_P\\) = portfolio duration, \\(V_F\\) = futures contract price, \\(D_F\\) = duration of underlying asset at futures maturity"
2. ```latex
\Delta P = -P D_P \Delta y \quad \text{and} \quad \Delta V_F = -V_F D_F \Delta y
```
3. ```latex
N^* = \frac{P D_P}{V_F D_F} \quad (6.5)
```
4. "Duration-based (price sensitivity) hedge ratio: Sets total position duration to 0 for parallel yield shifts \\(\\Delta y\\)"
SAY: [SHOW 1] Define P and D_P as the portfolio's value and duration at the hedge's maturity, and V_F and D_F as the futures contract's price and the duration of its underlying asset at futures maturity. [SHOW 2] Assuming a small parallel shift in yields, the change in portfolio value equals minus the portfolio's value times its duration times the yield change, and the futures contract's value moves analogously. [SHOW 3] Dividing the portfolio's dollar duration by the futures contract's dollar duration gives equation 6.5 for the optimal number of contracts. [SHOW 4] This duration-based, or price sensitivity, hedge ratio makes the combined position's duration 0.
SOURCE: [Book §6.4, pp. 145–146]

### Scene 94: Hedge a \$10 million bond portfolio in Example 6.6
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. "Aug. 2: \$10 million bond portfolio (\\(D_P = 6.80\\) yrs in 3 mos); Dec. T-bond futures at 93-02 (\\(V_F = \$93,062.50\\)); CTD 20-yr 12% bond (\\(D_F = 9.20\\) yrs)"
2. ```latex
N^* = \frac{P D_P}{V_F D_F}
```
3. ```latex
N^* = \frac{10,000,000 \times 6.80}{93,062.50 \times 9.20}
```
4. ```latex
N^* = 79.42 \rightarrow \text{short } 79 \text{ contracts}
```
SAY: [SHOW 1] In Example 6.6, on August 2, a fund manager holds a \$10 million government bond portfolio with a 3-month-forward duration of 6.80 years, and chooses December T-bond futures quoted at 93-02—or \$93,062.50 per contract—where the cheapest-to-deliver bond has a duration of 9.20 years. [SHOW 2] We apply equation 6.5 to match the portfolio's dollar duration with futures. [SHOW 3] Multiplying \$10 million by 6.80 and dividing by \$93,062.50 times 9.20 [SHOW 4] gives 79.42, so the manager shorts 79 contracts to offset portfolio losses if interest rates rise.
SOURCE: [Book §6.4, pp. 146–147]

## 6.5 Hedging portfolios of assets and liabilities

### Scene 95: Link single-portfolio hedging to bank asset-liability management
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "From §6.4: Shorting \\(N^*\\) futures contracts zeroes out a bond portfolio's duration"
2. "Next step: Apply duration matching to a financial institution's full balance sheet of assets and liabilities"
3. "Why it matters: Shows both the power and the real-world limits of duration-based hedging"
SAY: [SHOW 1] In Section 6.4, we saw how futures can zero out the duration of a bond portfolio. [SHOW 2] Financial institutions apply that same logic across their entire balance sheet by treating liabilities as short bond positions and matching asset and liability durations. [SHOW 3] Let's see how this strategy works—and why banks must go beyond it in practice.
SOURCE: [Book §6.5, p. 147]

### Scene 96: Correct the misconception that duration matching eliminates all yield-curve risk
TEMPLATE: misconception_split
DEFINES: duration matching, portfolio immunization, GAP management
SHOW:
1. "Misconception: Duration matching (portfolio immunization)—setting average asset duration equal to average liability duration—protects a bank from all interest rate risk"
2. "Reality (Business Snapshot 6.3): It only hedges small parallel shifts; short-term rates are more volatile and can move opposite to long-term rates, so banks use GAP management (yield-curve buckets) plus swaps, FRAs, and futures"
SAY: [SHOW 1] Financial institutions often use duration matching, also called portfolio immunization, by setting the average duration of assets equal to the average duration of liabilities. It is tempting to think that eliminates all interest rate risk. [SHOW 2] In reality, duration matching only protects against small parallel shifts in the zero curve. Because short-term rates are more volatile than long-term rates and can even move in the opposite direction, Business Snapshot 6.3 explains that banks use GAP management—dividing the zero curve into maturity buckets and hedging each bucket with deposit/lending rate adjustments, swaps, FRAs, and futures.
SOURCE: [Book §6.5, pp. 146–147]

### Scene 97: Recap Eurodollar futures, duration hedging, and Chapter 6
TEMPLATE: recap
DEFINES: none
SHOW:
1. "§6.3 Eurodollar futures: Quote \\(100 - R\\) (\$25/bp); long maturities need convexity adjustment \\(\\frac{1}{2}\\sigma^2 T_1 T_2\\) before bootstrapping the LIBOR zero curve"
2. "§6.4 Duration hedging: \\(N^* = \\frac{P D_P}{V_F D_F}\\) neutralizes small parallel yield shifts"
3. "§6.5 Asset–liability hedging: Duration matching is only a first step; GAP management handles nonparallel yield-curve shifts"
SAY: [SHOW 1] To wrap up Chapter 6, Eurodollar futures lock in 3-month rates at \$25 per basis point, and after applying a convexity adjustment, extend the LIBOR zero curve beyond 1 year. [SHOW 2] Duration-based hedging uses the ratio of portfolio dollar duration to futures dollar duration to offset parallel yield-curve shifts. [SHOW 3] Finally, matching asset and liability durations is only a first step for banks—real-world nonparallel rate moves require bucketed GAP management and interest rate derivatives.
SOURCE: [Book §6.3–6.5, pp. 140–147]

🎬 That completes all of Chapter 6 (§6.1–6.5)! Would you like to continue into Chapter 7 on swaps, or would you like me to compile Chapters 5 and 6 into a single Markdown script?

## Chapter 5 Wrap-Up & Review

### Scene 74: Recap the 7 core takeaways of Chapter 5 in teaching order
TEMPLATE: recap
DEFINES: none
SHOW:
1. "1. Asset split (§5.1–5.3): Investment assets allow arbitrage pricing; consumption assets do not"
2. "2. Investment-asset pricing (§5.4–5.6): \\(F_0 = S_0 e^{rT}\\) (no income), \\(F_0 = (S_0 - I)e^{rT}\\) (known income \\(I\\)), \\(F_0 = S_0 e^{(r - q)T}\\) (known yield \\(q\\))"
3. "3. Contract value & equivalence (§5.7–5.8): \\(f = (F_0 - K)e^{-rT}\\); forward and futures prices match when rates are predictable"
4. "4. Stock indices & currencies (§5.9–5.10): \\(F_0 = S_0 e^{(r - q)T}\\) and interest rate parity \\(F_0 = S_0 e^{(r - r_f)T}\\)"
5. "5. Commodities (§5.11): Storage acts as negative income; consumption assets satisfy \\(F_0 \\le (S_0 + U)e^{rT}\\) and \\(F_0 = S_0 e^{(r + u - y)T}\\)"
6. "6. Cost of carry & delivery (§5.12–5.13): \\(F_0 = S_0 e^{cT}\\) or \\(S_0 e^{(c - y)T}\\); deliver early if \\(c > y\\), late if \\(c < y\\)"
7. "7. Expected spot price (§5.14): \\(F_0 = E(S_T)e^{(r - k)T}\\) links bias to systematic risk"
SAY: [SHOW 1] Let's review Chapter 5's 7 core takeaways. First, only investment assets allow full no-arbitrage pricing. [SHOW 2] Second, for investment assets, the forward price compounds the spot price at the risk-free rate, subtracting any known cash income or yield. [SHOW 3] Third, an existing forward contract's value discounts the gap between the current forward price and delivery price, and forward and futures prices stay close under predictable rates. [SHOW 4] Fourth, stock indices and currencies follow the known-yield formula. [SHOW 5] Fifth, commodities add storage costs, while consumption goods carry a convenience yield. [SHOW 6] Sixth, cost of carry unifies pricing and delivery timing. [SHOW 7] Seventh, systematic risk explains gaps between futures and expected spot prices.
SOURCE: [Book §5.1–5.14, pp. 104–127]

### Scene 75: Retrieval Question 1 — Forward contract value vs. spot minus delivery price
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. "Question: A 1-year long forward on a non-dividend-paying stock has delivery price \\(K = \$40\\). Today, \\(S_0 = \$45\\) and \\(r = 10\%\\) per annum. What is the contract's value \\(f\\) today—and why is it not \$5?"
2. ```latex
f = S_0 - Ke^{-rT}
```
3. ```latex
f = 45 - 40e^{-0.10 \times 1} = 45 - 36.19 = \$8.81
```
4. "Why not \$5? The \$40 delivery price is paid in 1 year, not today—so its present value is only \$36.19"
SAY: [SHOW 1] Time for a quick check. Suppose a 1-year long forward contract on a non-dividend-paying stock has a delivery price of \$40, while today's stock price is \$45 and the risk-free rate is 10% per annum. What is the contract's value today, and why is it not \$5? [PAUSE 3s] [SHOW 2] For a no-income asset, equation 5.5 subtracts the discounted delivery price from today's spot price. [SHOW 3] Discounting \$40 back 1 year at 10% gives \$36.19, leaving a contract value of \$8.81. [SHOW 4] It exceeds \$5 because you keep your \$40 until delivery, earning interest in the meantime.
SOURCE: [Book §5.7, p. 113]

### Scene 76: Retrieval Question 2 — Why gold obeys equality while crude oil has only an upper bound
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. "Question: Why does arbitrage force \\(F_0 = (S_0 + U)e^{rT}\\) for gold, whereas for crude oil we can only prove \\(F_0 \\le (S_0 + U)e^{rT}\\)?"
2. "Gold (investment asset): Traders hold it purely for investment—if \\(F_0 < (S_0 + U)e^{rT}\\), they sell spot and go long futures"
3. "Crude oil (consumption asset): Refiners need physical oil for production and will not sell inventory for a futures contract, creating convenience yield \\(y\\)"
SAY: [SHOW 1] Here is a second question. Why does arbitrage force an exact pricing equality for gold, whereas for crude oil we can only prove an upper bound on the futures price? [PAUSE 3s] [SHOW 2] Gold is an investment asset: because some traders hold it purely as an investment, whenever the futures price drops below spot plus storage compounded at the risk-free rate, they sell physical gold and buy futures, pushing prices back to equality. [SHOW 3] Crude oil is a consumption asset: refiners need physical oil to run refineries and will not swap it for futures, allowing a convenience yield to keep futures prices below the bound.
SOURCE: [Book §5.11, pp. 121–123]

### Scene 77: Bridge Chapter 5's pricing tools to Chapter 6 on interest rate futures
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. "Chapter 5 toolkit: Known-income pricing, delivery options, and forward-futures differences under random rates"
2. "Chapter 6 preview — Treasury bond futures (§6.2): Uses \\(F_0 = (S_0 - I)e^{rT}\\) once the cheapest-to-deliver bond and delivery date are known"
3. "Chapter 6 preview — Eurodollar futures (§6.3): Chapter 5's daily-settlement insight explains why long-dated contracts need a convexity adjustment"
4. "Chapter 6 goal (§6.4–6.5): Combine interest rate futures with Chapter 4's duration to hedge bond portfolios and balance sheets"
SAY: [SHOW 1] Everything you mastered in Chapter 5 carries straight into Chapter 6 on interest rate futures. [SHOW 2] First, our known-income forward formula will price Treasury bond futures once we account for the short party's delivery options and the cheapest-to-deliver bond. [SHOW 3] Second, our discovery that daily settlement separates forward and futures prices when interest rates vary unpredictably explains why long-dated Eurodollar futures require a convexity adjustment. [SHOW 4] Finally, Chapter 6 pairs these interest rate futures with Chapter 4's duration measure to hedge entire bond portfolios and bank balance sheets.
SOURCE: [Book §5.8, p. 115; §6.2–6.5, pp. 135–147]

🎬 That completes the Chapter 5 wrap-up, retrieval questions, and bridge into Chapter 6! Would you like to export the full Chapter 5 script as a Markdown document, or jump into another chapter?

