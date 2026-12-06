### Scene 1: Chapter 8 big question and concrete hook
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. Picture a bank making home loans with customer deposits, then bundling thousands of loans to sell slices to global investors.
2. In 2007, US homeowners defaulted—and even "ultra-safe" slices collapsed, freezing global credit.
3. Big question: How did packaging mortgages turn a US housing downturn into the 2007 credit crisis?
SAY:
[SHOW 1] Imagine a bank that makes home loans using customer deposits, then bundles thousands of those loans together and sells slices of them to investors around the world. [SHOW 2] In 2007, when US homeowners began defaulting, even the supposedly safest slices collapsed, wiping out bank capital and freezing global lending. [SHOW 3] How did packaging mortgages work, and how did it turn a US housing downturn into the credit crisis of 2007?
SOURCE: [Hull Ch. 8 intro, p. 185]

## 8.1 Securitization

### Scene 2: Where we are and why securitization matters
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Chapters 1–7: Forwards, futures, and swaps transfer market and interest rate risk.
2. Section 8.1: Packaging loan cash flows into securities transfers credit risk—and lets banks lend faster than deposits grow.
SAY:
[SHOW 1] In Chapters 1 through 7, we saw how forwards, futures, and swaps transfer risk from one party to another. [SHOW 2] Now in Section 8.1, we examine another major risk-transfer tool: packaging portfolios of loans into securities. This is the mechanism that let banks expand mortgage lending far beyond their customer deposits—and set the stage for 2007.
SOURCE: [Hull Ch. 8 intro & §8.1, p. 185]

### Scene 3: From deposit-funded mortgages to GNMA and MBSs
TEMPLATE: definition_card
DEFINES: securitization, mortgage-backed security (MBS), Government National Mortgage Association (GNMA / Ginnie Mae)
SHOW:
1. 1960s problem: US banks could not meet residential mortgage demand using deposits alone.
2. **Securitization**: Packaging cash flows (interest and principal) from a loan portfolio into securities sold to investors.
3. **Mortgage-backed security (MBS)**: A security backed by a pool of mortgages.
4. **GNMA (Ginnie Mae)**, created in 1968: Guaranteed (for a fee) interest and principal on qualifying mortgages, letting banks move loans off their balance sheets.
SAY:
[SHOW 1] Traditionally, banks funded loans from customer deposits, but in the 1960s US banks could not keep pace with residential mortgage demand. [SHOW 2] Their solution was securitization: pooling loans and selling their future interest and principal cash flows to investors. [SHOW 3] For home loans, this created the mortgage-backed security, or MBS. [SHOW 4] In 1968, the US government created GNMA, or Ginnie Mae, which guaranteed qualifying mortgages for a fee so banks could move loans off their balance sheets and lend faster than deposits grew.
SOURCE: [Hull §8.1, pp. 185–186]

### Scene 4: Asset-backed securities without a government guarantee
TEMPLATE: definition_card
DEFINES: asset-backed security (ABS), special purpose vehicle (SPV), tranche, senior tranche, mezzanine tranche, equity tranche, basis point (bp)
SHOW:
1. 1980s–2007: Securitization expanded to auto loans and credit cards without default guarantees.
2. **Asset-backed security (ABS)** and **SPV**: Originating banks sell a \$100 million loan pool to a **special purpose vehicle (SPV)**, which issues **tranches** (tiered slices).
3. Figure 8.1 tranches (`1 bp = 0.01%`):
   - **Senior tranche**: \$80 million, promised `LIBOR + 60 bp`
   - **Mezzanine tranche**: \$15 million, promised `LIBOR + 250 bp`
   - **Equity tranche**: \$5 million, promised `LIBOR + 2,000 bp`
SAY:
[SHOW 1] By the 1980s, securitization expanded to auto loans and credit cards, and investors grew comfortable buying securities without government guarantees. [SHOW 2] In an asset-backed security, or ABS, banks sell a \$100 million loan pool to a special purpose vehicle, or SPV, which issues tiered slices called tranches. [SHOW 3] In Figure 8.1's simplified 2000 to 2007 structure, where 1 basis point equals 0.01%, the senior tranche holds \$80 million at LIBOR plus 60 bp, the mezzanine tranche holds \$15 million at LIBOR plus 250 bp, and the equity tranche holds \$5 million at LIBOR plus 2,000 bp.
SOURCE: [Hull §8.1, pp. 186–187]

### Scene 5: How the waterfall distributes cash flows and losses
TEMPLATE: cashflow_timeline
DEFINES: waterfall, overcollateralization
SHOW:
1. **Waterfall** (Figure 8.2): Interest and principal flow top-down — Senior → Mezzanine → Equity.
2. Principal losses hit bottom-up:
   - First 5% of losses → borne by **Equity tranche** (typically unrated)
   - Losses > 5% → **Mezzanine tranche** (typically rated BBB) absorbs losses
   - Losses > 20% → **Senior tranche** (typically rated AAA) absorbs losses
3. **Overcollateralization**: Total tranche principal is less than underlying asset principal.
SAY:
[SHOW 1] That high promised yield on the equity tranche comes with a catch: payments follow a waterfall. Cash flows for interest and principal go first to the senior tranche, then to the mezzanine tranche, and only last to the equity tranche. [SHOW 2] Losses work in reverse: the equity tranche absorbs the first 5% of losses. Above 5%, the BBB-rated mezzanine tranche takes losses, and only if losses exceed 20% does the AAA-rated senior tranche lose principal. [SHOW 3] Real deals also often used overcollateralization, where total tranche principal was smaller than the underlying asset pool.
SOURCE: [Hull §8.1, pp. 186–187]

### Scene 6: Resecuritizing BBB tranches into an ABS CDO
TEMPLATE: definition_card
DEFINES: collateralized debt obligation (CDO), ABS CDO (Mezz ABS CDO)
SHOW:
1. AAA senior tranches sold easily; equity tranches were kept by originators or sold to hedge funds.
2. BBB mezzanine tranches were hard to sell → Wall Street pooled them into a new **collateralized debt obligation (CDO)**.
3. **ABS CDO (Mezz ABS CDO)** in Figure 8.3 (sliced from the 15% BBB ABS tranches):
   - Senior tranche (AAA): 65%
   - Mezzanine tranche (BBB): 25%
   - Equity tranche (Not rated): 10%
SAY:
[SHOW 1] Selling the AAA senior tranches was easy because they paid more than regular AAA bonds, while originators or hedge funds took the equity tranches. [SHOW 2] The BBB mezzanine tranches were harder to place, so banks pooled them into a new collateralized debt obligation, or CDO. [SHOW 3] In Figure 8.3, this ABS CDO slices the 15% BBB ABS tranches into a 65% AAA senior tranche, a 25% BBB mezzanine tranche, and a 10% unrated equity tranche.
SOURCE: [Hull §8.1, p. 188]

### Scene 7: How much AAA is created, and when does ABS CDO AAA break?
TEMPLATE: formula_derivation
DEFINES: none
SHOW:
1. Total AAA share in Figure 8.3:
```latex
\text{Total AAA share} = 80\% + (65\% \times 15\%) \approx 90\%
```
2. At 10.25% underlying portfolio loss, ABS mezzanine absorbs `10.25% - 5% = 5.25%` of ABS principal:
```latex
\text{Loss to ABS mezzanine tranche} = \frac{5.25}{15} = 35\%
```
3. Result: `10%` equity + `25%` mezzanine = `35%` of the ABS CDO are wiped out; the 65% AAA ABS CDO tranche survives only if underlying losses are `10.25% or less`.
SAY:
[SHOW 1] Adding the original 80% ABS senior tranche to 65% of the 15% mezzanine tranche turns about 90% of the underlying pool into AAA-rated securities. [SHOW 2] Now suppose underlying assets lose 10.25%. After the 5% equity tranche is wiped out, the 15% mezzanine tranche absorbs 5.25%, which is 5.25 divided by 15, or 35% of its principal. [SHOW 3] That 35% wipes out the 10% equity and 25% mezzanine tranches of the ABS CDO, so its AAA tranche survives only if losses stay at 10.25% or less.
SOURCE: [Hull §8.1, pp. 188–189]

### Scene 8: Worked example — 17% loss on underlying portfolios
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. Input: Underlying asset portfolios suffer a `17%` loss (all ABS portfolios have the same default rate).
2. ABS equity absorbs `5%`; ABS mezzanine absorbs `17% - 5% = 12%` of ABS principal:
```latex
\text{Loss to ABS mezzanine tranche} = \frac{12}{15} = 80\%
```
3. ABS CDO equity (`10%`) + mezzanine (`25%`) absorb the first `35%`; remaining `80% - 35% = 45%` hits the `65%` senior tranche:
```latex
\text{Loss to ABS CDO senior tranche} = \frac{45}{65} = 69.2\%
```
SAY:
[SHOW 1] What happens if underlying portfolios lose 17%? [SHOW 2] First, the ABS equity tranche absorbs 5%, leaving 12% for the 15% ABS mezzanine tranche—so 12 divided by 15, or 80% of the mezzanine tranche is lost. [SHOW 3] Next, the ABS CDO equity and mezzanine tranches absorb the first 35%, leaving 45% to hit the 65% senior tranche. Dividing 45 by 65 gives a 69.2% loss on that AAA-rated ABS CDO tranche.
SOURCE: [Hull §8.1, p. 189]

### Scene 9: Comparing tranche losses across Table 8.1
TEMPLATE: comparison_table
DEFINES: none
SHOW:
1. Table 8.1: Estimated losses to AAA-rated tranches of ABS CDO in Figure 8.3
2. | Losses on underlying assets | Losses to mezzanine tranche of ABS | Losses to equity tranche of ABS CDO | Losses to mezzanine tranche of ABS CDO | Losses to senior tranche of ABS CDO |
3. | 10% | 33.3% | 100.0% | 93.3% | 0.0% |
4. | 13% | 53.3% | 100.0% | 100.0% | 28.2% |
5. | 17% | 80.0% | 100.0% | 100.0% | 69.2% |
6. | 20% | 100.0% | 100.0% | 100.0% | 100.0% |
SAY:
[SHOW 1] [SHOW 2] Table 8.1 summarizes how fast losses escalate for the ABS CDO senior tranche. [SHOW 3] At 10% underlying loss, the ABS CDO senior tranche still loses 0.0%. [SHOW 4] At 13%, it loses 28.2%. [SHOW 5] At 17%, losses jump to 69.2%. [SHOW 6] And at 20%, right when the original ABS senior tranche only begins to take losses, the ABS CDO senior tranche is already 100.0% wiped out.
SOURCE: [Hull §8.1, Table 8.1, p. 189]

### Scene 10: Misconception check — AAA ABS vs. AAA ABS CDO
TEMPLATE: misconception_split
DEFINES: none
SHOW:
1. **Misconception:** An AAA-rated senior tranche of an ABS CDO has the same risk as an AAA-rated senior tranche of an ABS.
2. **Correction:** In Figure 8.3, the ABS AAA tranche survives intact if underlying losses are less than `20%`, whereas the ABS CDO AAA tranche starts losing principal above `10.25%` and loses `69.2%` at `17%` underlying losses.
SAY:
[SHOW 1] A common mistake is assuming that an AAA rating means the same safety whether it sits on an ABS or an ABS CDO. [SHOW 2] In reality, the ABS AAA tranche stays intact until underlying losses reach 20%, whereas the ABS CDO AAA tranche starts taking losses above 10.25% and loses 69.2% of its value when underlying losses hit 17%.
SOURCE: [Hull §8.1, pp. 188–189]

## 8.2 The US housing market

### Scene 11: Linking securitization to the US housing bubble
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section 8.1: Securitization and ABS CDOs created structures sensitive to loan losses.
2. Section 8.2: The US housing market supplied the risky mortgages—and collapsed in 2007.
SAY:
[SHOW 1] In Section 8.1, we saw how securitization and ABS CDOs turned loan pools into tiered securities. [SHOW 2] Now in Section 8.2, we look at the US housing market between 2000 and 2008 to see what kind of mortgages went into those pools—and how their collapse triggered a global credit crisis.
SOURCE: [Hull §8.2, p. 189]

### Scene 12: House prices surge and subprime lending booms
TEMPLATE: line_chart
DEFINES: S&P/Case–Shiller Composite-10 index, subprime mortgage
SHOW:
1. Figure 8.4: **S&P/Case–Shiller Composite-10 index** (tracks US house prices across 10 metropolitan areas, Jan 1987 to Feb 2013; vertical axis 50 to 250).
2. About 2000–2006: House prices rose sharply, aided by very low interest rates (2002–2005) and **subprime mortgages** (mortgages to borrowers significantly riskier than average).
3. 2007–2011: Sharp reversal after the housing bubble burst in 2007.
SAY:
[SHOW 1] Figure 8.4 plots the S&P/Case–Shiller Composite-10 index, which tracks house prices in 10 US metropolitan areas from January 1987 to February 2013. [SHOW 2] Around the year 2000, prices began climbing much faster than before, fueled by low interest rates from 2002 to 2005 and a surge in subprime mortgages—loans to borrowers considered significantly riskier than average. [SHOW 3] Then in 2007, that steep climb reversed just as sharply.
SOURCE: [Hull §8.2, pp. 189–190, Figure 8.4]

### Scene 13: Relaxed lending standards and "originate to distribute"
TEMPLATE: definition_card
DEFINES: adjustable-rate mortgage (ARM), teaser rate, loan-to-value (LTV) ratio, FICO score, predatory lending, liar loans, NINJA
SHOW:
1. **Adjustable-rate mortgages (ARMs)** (e.g., 2/28 ARM) offered a 2- or 3-year **teaser rate** (~6%, or as low as 1%–2%) before resetting to `6-month LIBOR + 6%`.
2. Securitization shifted lenders' focus to **loan-to-value (LTV) ratio** and **FICO score** (300 to 850), ignoring income checks.
3. Result: **liar loans**, **NINJA** borrowers (no income, no job, no assets), and **predatory lending**.
SAY:
[SHOW 1] To keep attracting buyers as prices rose, lenders offered adjustable-rate mortgages, or ARMs—like 2/28 ARMs—with 2- or 3-year teaser rates around 6%, or even 1% or 2%, before resetting to 6-month LIBOR plus 6%. [SHOW 2] Knowing loans would be securitized, originators focused only on the loan-to-value ratio and the borrower's FICO score, ranging from 300 to 850. [SHOW 3] Applications went unchecked, spawning "liar loans," NINJA borrowers with no income, no job, and no assets, and predatory lending.
SOURCE: [Hull §8.2, pp. 190–191]

### Scene 14: The bubble bursts and the nonrecourse put option
TEMPLATE: worked_example
DEFINES: negative equity, nonrecourse mortgage
SHOW:
1. 2007: Teaser rates expire → defaults and foreclosures → falling prices create **negative equity** (mortgage > house value).
2. **Nonrecourse mortgage**: Lender can seize the house, not the borrower's other assets → a free American-style put option.
3. Neighbor example: Two identical houses, each with a `$250,000` mortgage, `$200,000` market value, and `$170,000` expected foreclosure price.
4. Optimal strategy: Each owner hands the keys to the lender and buys the neighbor's foreclosed house for `$170,000`.
SAY:
[SHOW 1] In 2007, expiring teaser rates triggered defaults, pushing foreclosed homes onto the market and leaving near-100% borrowers with negative equity. [SHOW 2] Because mortgages in many US states are nonrecourse—lenders can take the house, not other assets—borrowers held a free American-style put option. [SHOW 3] Imagine two neighbors with identical \$250,000 mortgages on houses worth \$200,000 that sell for \$170,000 in foreclosure. [SHOW 4] Financially, each owner should hand over the keys and buy the neighbor's house for \$170,000, accelerating the price drop.
SOURCE: [Hull §8.2, pp. 191–192]

### Scene 15: Misconception check — house price drops vs. mortgage losses
TEMPLATE: misconception_split
DEFINES: ABX, TABX
SHOW:
1. **Misconception:** A `35%` drop in house prices causes at most a `35%` loss of principal on defaulting mortgages.
2. **Correction:** Foreclosed homes were often in poor condition and sold at steep discounts, causing principal losses as high as `75%` in 2008 and 2009.
3. Index collapse:
   - **ABX** (subprime ABS): BBB tranches lost `~80%` by end of 2007 and `~97%` by mid-2009.
   - **TABX** (ABS CDO): AAA tranches lost `~80%` by end of 2007 and were essentially worthless by mid-2009.
SAY:
[SHOW 1] You might assume a 35% drop in house prices limits mortgage principal losses to 35%. [SHOW 2] In fact, foreclosed homes were often in poor condition and sold for a fraction of prior values, producing losses as high as 75% in 2008 and 2009. [SHOW 3] On the ABX index, BBB subprime ABS tranches lost about 80% by late 2007 and 97% by mid-2009, while AAA ABS CDO tranches on TABX became essentially worthless.
SOURCE: [Hull §8.2, p. 192]

### Scene 16: Bank capital erodes and the TED spread spikes
TEMPLATE: formula_derivation
DEFINES: credit spread, TED spread
SHOW:
1. 2008: Huge tranche losses wiped out bank capital (Bear Stearns, Merrill Lynch, Lehman Brothers, AIG).
2. **Credit spread**: Excess of a loan's interest rate over the risk-free rate.
3. **TED spread**:
```latex
\text{TED spread} = r_{\text{3m Eurodollar}} - r_{\text{3m Treasury}}
```
4. Normal markets: `30 to 50 basis points` → October 2008: `over 450 basis points`.
SAY:
[SHOW 1] Those tranche losses eroded bank capital, leading to the 2008 rescues and failures of Bear Stearns, Merrill Lynch, AIG, and Lehman Brothers. [SHOW 2] Reluctant to lend, banks demanded much higher credit spreads—the extra interest over the risk-free rate. [SHOW 3] One key stress gauge is the TED spread: the 3-month Eurodollar deposit rate minus the 3-month Treasury rate. [SHOW 4] Normally 30 to 50 basis points, the TED spread surged past 450 basis points in October 2008.
SOURCE: [Hull §8.2, pp. 192–193]

### Scene 17: Section 8.1–8.2 recap
TEMPLATE: recap
DEFINES: none
SHOW:
1. Securitization moves loans off bank balance sheets via SPVs and allocates cash flows/losses through a waterfall.
2. ABS CDOs magnified risk: AAA ABS CDO tranches broke above `10.25%` underlying losses (`69.2%` loss at `17%`).
3. Subprime ARMs, unchecked applications, and nonrecourse put options turned the 2007 housing bust into a global credit crisis (`TED spread > 450 bp` in October 2008).
SAY:
[SHOW 1] To recap: securitization let banks move loans off their balance sheets into SPVs with tiered waterfalls. [SHOW 2] Resecuritizing BBB slices into ABS CDOs created fragile AAA tranches that broke above 10.25% underlying losses. [SHOW 3] When subprime ARMs reset and nonrecourse borrowers exercised their put options in 2007, foreclosures and 75% principal losses froze global credit markets, pushing the TED spread above 450 basis points.
SOURCE: [Hull §8.1–8.2, pp. 185–193]

## 8.3 What went wrong?

### Scene 18: Linking the 2007–2008 crisis to its root causes
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section 8.2: Subprime ARMs, unchecked applications, and nonrecourse put options triggered the 2007 housing bust and 2008 credit crisis.
2. Section 8.3: Why did investors trust AAA tranches, and why did no one stop lending standards from collapsing?
SAY:
[SHOW 1] In Section 8.2, we saw how subprime adjustable-rate mortgages, unchecked applications, and nonrecourse put options turned the 2007 housing bust into a global credit crisis. [SHOW 2] Now in Section 8.3, we step back and ask why: why did sophisticated institutions buy AAA-rated tranches that collapsed, and why did no one stop the breakdown in lending standards?
SOURCE: [Hull §8.3, p. 193]

### Scene 19: Irrational exuberance and overreliance on credit ratings
TEMPLATE: concept_card
DEFINES: irrational exuberance
SHOW:
1. Assumption before 2007: US house prices would keep rising (or dip only in 1 or 2 local areas), never decline nationwide.
2. **Irrational exuberance**: Phrase coined by Federal Reserve Chairman Alan Greenspan in the 1990s for investors assuming good times will last forever.
3. Investors saw AAA tranches paying higher yields than AAA bonds as a "money machine" and relied on rating agencies instead of checking the underlying mortgages.
SAY:
[SHOW 1] Before 2007, mortgage lenders, tranche buyers, and protection sellers all assumed US house prices would keep rising, or at worst dip in one or two areas. [SHOW 2] Federal Reserve Chairman Alan Greenspan had coined the phrase irrational exuberance for the 1990s bull market, and it applied again here: people assumed good times would last forever. [SHOW 3] Investors treated high-yielding AAA tranches like a money machine, relying on rating agencies that had little historical data on these complex new products.
SOURCE: [Hull §8.3, p. 193]

### Scene 20: Default correlation in normal vs. stressed markets
TEMPLATE: concept_card
DEFINES: default correlation
SHOW:
1. **Default correlation**: Measure of the tendency for different borrowers to default at about the same time.
2. Normal markets: Moderate default correlation → high overall default rates are unlikely → AAA ABS and ABS CDO tranches look safe.
3. Stressed markets: Default correlation jumps → widespread defaults hit AAA ABS tranches and, even more severely, AAA ABS CDO tranches.
SAY:
[SHOW 1] Structured products depend heavily on default correlation, which measures the tendency for different borrowers to default at about the same time. [SHOW 2] In normal times, mortgage defaults show only moderate correlation, so widespread defaults look unlikely and AAA tranches of both ABSs and ABS CDOs appear fairly safe. [SHOW 3] But in stressed markets, default correlations spike together, making high portfolio default rates possible and leaving AAA ABS CDO tranches especially vulnerable.
SOURCE: [Hull §8.3, pp. 193–194]

### Scene 21: Misconception check — BBB tranches vs. BBB corporate bonds
TEMPLATE: misconception_split
DEFINES: thin tranche
SHOW:
1. **Misconception:** A BBB-rated ABS tranche has the same risk profile as a BBB-rated corporate bond.
2. S&P and Fitch matched only the probability of a loss; Moody's matched only the expected loss—not the rest of the loss distribution.
3. **Thin tranche**: Outside the ~80% AAA slice, 15 to 20 tranches were often only 1% or 2% wide (e.g., 5% to 6% loss band: 0% loss below 5%, 100% wiped out above 6%).
4. **Correction:** A portfolio of BBB corporate bonds is unlikely to lose more than 25% in severe conditions, whereas BBB ABS tranches can easily suffer a 100% loss.
SAY:
[SHOW 1] Many investors assumed a BBB-rated ABS tranche carried the same risk as a BBB corporate bond. [SHOW 2] Rating agencies matched either the probability of any loss, for S&P and Fitch, or the expected loss, for Moody's, but not the full loss distribution. [SHOW 3] Deals often had 15 to 20 thin tranches only 1% or 2% wide—for example, covering losses from 5% to 6%, where you are safe below 5% and wiped out above 6%. [SHOW 4] While BBB corporate bond portfolios rarely lose over 25%, BBB ABS tranches can easily suffer a 100% loss.
SOURCE: [Hull §8.3, p. 194]

### Scene 22: Regulatory arbitrage — why banks bought their own tranches
TEMPLATE: concept_card
DEFINES: regulatory arbitrage
SHOW:
1. Puzzle: Banks originated many of the mortgages—and then banks themselves were the main buyers of the securitized tranches.
2. **Regulatory arbitrage**: Structuring or holding assets to reduce required regulatory capital.
3. Result: Banks had to hold much less regulatory capital for the mortgage tranches than for the original mortgages on their balance sheets.
SAY:
[SHOW 1] Here is a puzzle: banks originated many of these mortgages, and yet banks themselves were the main buyers of the securitized tranches. Why sell loans only to buy back slices of them? [SHOW 2] The answer is regulatory arbitrage. [SHOW 3] Regulators required banks to hold far less capital against securitized tranches than against the underlying mortgages, so securitizing and buying back the tranches lowered a bank's capital burden.
SOURCE: [Hull §8.3, p. 194]

### Scene 23: Agency costs and short-term bonus incentives
TEMPLATE: worked_example
DEFINES: agency costs
SHOW:
1. **Agency costs**: Situation where incentives in a business relationship are not perfectly aligned.
2. Five misaligned links:
   - Originators: Write loans acceptable to tranche creators.
   - House appraisers: Give high valuations to please lenders.
   - Tranche creators: Maximize AAA-rated volume using rating criteria.
   - Rating agencies: Paid by issuers (about half their income from structured products).
3. Bank employee example (2006): Even knowing a US housing bubble exists, buying ABS CDOs in 2006 still pays a large 2006 year-end bonus if the bubble bursts after 2006.
SAY:
[SHOW 1] The crisis was also riddled with agency costs, where one party's incentives do not align with another's best interests. [SHOW 2] Originators wanted loans that tranche creators would buy; appraisers gave high home valuations to win repeat business; tranche creators engineered maximum AAA volume; and rating agencies, paid by issuers, earned about half their income from structured products. [SHOW 3] Even a bank trader in 2006 who knew a housing bubble existed could keep buying ABS CDOs, knowing that if the bubble burst after 2006, they would still collect a big 2006 year-end bonus.
SOURCE: [Hull §8.3, pp. 194–195]

## 8.4 The aftermath

### Scene 24: From crisis causes to post-crisis reforms
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Section 8.3: Overreliance on ratings, thin tranches, regulatory arbitrage, and agency costs amplified the 2007 crisis.
2. Section 8.4: Regulators responded with sweeping changes to OTC derivatives clearing, trader pay, bank structure, and capital and liquidity rules.
SAY:
[SHOW 1] In Section 8.3, we saw how rating shortcuts, thin tranches, regulatory arbitrage, and misaligned incentives amplified the 2007 crisis. [SHOW 2] Now in Section 8.4, we look at the aftermath: how regulators and lawmakers reshaped over-the-counter derivatives, bank bonuses, and global capital rules to prevent a repeat.
SOURCE: [Hull §8.4, p. 195]

### Scene 25: Central clearing for OTC derivatives and bonus reform
TEMPLATE: concept_card
DEFINES: central counterparty (CCP)
SHOW:
1. Before 2007: Over-the-counter (OTC) derivatives markets were largely unregulated.
2. **Central counterparty (CCP)**: Clearing house for standardized OTC derivatives; bank members must post initial margin, variation margin, and contribute to a default fund.
3. Bilateral trades: Collateral rules are now set by legislation rather than left to the two parties' judgment.
4. Bonus reform: Shifting from full cash year-end payouts to multi-year deferred bonuses forfeited if later results are poor.
SAY:
[SHOW 1] Before the crisis, over-the-counter derivatives markets were largely unregulated. [SHOW 2] Afterward, regulators required most standardized OTC derivatives to clear through central counterparties, or CCPs, where member banks post initial margin, variation margin, and contribute to a default fund, much like futures exchanges. [SHOW 3] For remaining bilateral trades, collateral rules are now set by law. [SHOW 4] Bank pay also changed: instead of paying full year-end bonuses with no strings attached, bonuses are increasingly spread over several years and forfeited if later results turn poor.
SOURCE: [Hull §8.4, p. 195]

### Scene 26: Dodd–Frank, the Volcker rule, living wills, and 5% skin in the game
TEMPLATE: definition_card
DEFINES: Dodd–Frank Act, Volcker rule, living will
SHOW:
1. **Dodd–Frank Act** (US) and similar UK/EU laws: Greater oversight of financial institutions.
2. **Volcker rule** (US): Restricts proprietary trading by deposit-taking institutions (paralleled by Sir John Vickers' ring-fencing in the UK and the Likanen committee in the EU).
3. **Living will**: Plan required of systemically important institutions mapping out how they can be safely wound up if they fail.
4. Securitization rule: Issuers (with some exceptions) must keep 5% of each product created.
SAY:
[SHOW 1] New national laws—including the Dodd–Frank Act in the United States and parallel rules in the UK and European Union—tightened bank oversight. [SHOW 2] The US Volcker rule restricts proprietary trading by deposit-taking banks, alongside Sir John Vickers' retail ring-fencing proposals in the UK and the Likanen committee's separation proposals in the EU. [SHOW 3] Systemically important institutions must also write a living will showing how they can be safely wound up if they fail. [SHOW 4] And securitization issuers must generally keep 5% of every product they create.
SOURCE: [Hull §8.4, pp. 195–196]

### Scene 27: The Basel Committee, Basel II.5, and Basel III
TEMPLATE: comparison_table
DEFINES: Basel Committee on Banking Supervision, Basel I, Basel II, Basel II.5, Basel III
SHOW:
1. **Basel Committee on Banking Supervision**: International committee formed in the 1980s to set global bank capital and liquidity standards.
2. | Framework | Year | Focus |
3. | Basel I | 1988 (1995 netting; 1996/1998 market risk) | Capital for credit risk, then netting and market risk |
4. | Basel II | Proposed 1999 (delayed until 2007) | Revised credit risk capital + operational risk |
5. | Basel II.5 | Crisis / post-crisis | Increased capital requirements for market risk |
6. | Basel III | Published 2010 (implemented until 2019) | Higher quantity and quality of capital + liquidity requirements |
SAY:
[SHOW 1] [SHOW 2] Globally, banks are regulated by the Basel Committee on Banking Supervision, formed in the 1980s. [SHOW 3] Basel I in 1988 set credit-risk capital rules, later adding netting in 1995 and market-risk capital in 1996, implemented in 1998. [SHOW 4] Basel II, proposed in 1999 and delayed until 2007, updated credit risk and added operational risk. [SHOW 5] During and after the crisis, Basel II.5 raised market-risk capital. [SHOW 6] Finally, Basel III—published in 2010 for rollout through 2019—raises capital quality and adds liquidity requirements so banks cannot overrely on short-term funding.
SOURCE: [Hull §8.4, Business Snapshot 8.1, p. 196]

### Scene 28: Chapter 8 recap and bridge to Chapter 9
TEMPLATE: recap
DEFINES: none
SHOW:
1. Sections 8.1–8.2: Securitization, ABS CDOs, subprime ARMs, and nonrecourse put options turned the 2007 housing bust into a global credit crisis.
2. Section 8.3: Irrational exuberance, spiking default correlation, thin tranches, regulatory arbitrage, and agency costs drove the losses.
3. Section 8.4: Post-crisis reforms brought CCPs, deferred bonuses, Dodd–Frank (Volcker rule, living wills, 5% retention), and Basel II.5/III.
4. Next: Chapter 9 examines how the crisis changed derivatives valuation—OIS discounting, credit adjustments, and funding costs.
SAY:
[SHOW 1] Pulling Chapter 8 together: securitization and ABS CDOs amplified losses when subprime ARMs reset and nonrecourse borrowers walked away in 2007. [SHOW 2] Those losses were fueled by irrational exuberance, spiking default correlations, thin tranches, regulatory arbitrage, and misaligned incentives. [SHOW 3] In response, regulators mandated CCP clearing, deferred bonuses, Dodd–Frank reforms including the Volcker rule, living wills, and 5% risk retention, plus Basel II.5 and Basel III. [SHOW 4] In Chapter 9, we see how the crisis also transformed derivatives pricing through OIS discounting, credit adjustments, and funding costs.
SOURCE: [Hull §8.1–8.4 & Summary, pp. 185–197]

### Scene 29: Chapter 8 complete recap
TEMPLATE: recap
DEFINES: none
SHOW:
1. **Securitization & SPVs**: Banks move loans off balance sheets into SPVs, expanding lending faster than deposits grow.
2. **Waterfall & Tranches**: Cash flows go top-down; losses hit bottom-up (equity: first `5%`; mezzanine: `> 5%`; senior: `> 20%`).
3. **ABS CDOs**: Resecuritizing `15%` BBB tranches creates `80% + (65% \times 15%) \approx 90%` AAA securities, but ABS CDO AAA breaks above `10.25%` losses (`45/65 = 69.2%` loss at `17%`).
4. **U.S. Housing Bubble**: Low rates (2002–2005), 2/28 ARM teaser rates (`6%` or `1%–2%`, resetting to `6-month LIBOR + 6%`), and unchecked "liar loans" fueled the 2000–2006 surge.
5. **2007 Bust & Credit Crisis**: Nonrecourse put options accelerated foreclosures (up to `75%` principal loss); TED spread spiked from `30–50 bp` to `> 450 bp` (Oct 2008):
```latex
\text{TED spread} = r_{\text{3m Eurodollar}} - r_{\text{3m Treasury}}
```
6. **What Went Wrong**: Irrational exuberance, spiking default correlation, thin tranches (`1%–2%` wide), regulatory arbitrage, and agency costs.
7. **The Aftermath**: CCP clearing for standardized OTC derivatives, deferred bonuses, Dodd–Frank (Volcker rule, living wills, `5%` retention), and Basel II.5/III.
SAY:
[SHOW 1] Let's review Chapter 8 in order. First, securitization let banks move loans off their balance sheets via SPVs. [SHOW 2] Second, waterfalls send cash flows top-down and losses bottom-up. [SHOW 3] Third, ABS CDOs created about 90% AAA securities, yet their AAA tranche broke above 10.25% underlying losses. [SHOW 4] Fourth, subprime ARMs and unchecked applications fueled the 2000 to 2006 housing bubble. [SHOW 5] Fifth, nonrecourse put options deepened the 2007 bust, pushing the TED spread—3-month Eurodollar minus 3-month Treasury—above 450 basis points in October 2008. [SHOW 6] Sixth, thin tranches, spiking default correlation, regulatory arbitrage, and agency costs amplified losses. [SHOW 7] Finally, regulators responded with CCP clearing, deferred bonuses, Dodd–Frank, and Basel II.5 and III.
SOURCE: [Hull §8.1–8.4, pp. 185–196]

### Scene 30: Retrieval check 1 — why ABS CDO AAA tranches broke
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. **Question:** In Figure 8.3, if underlying portfolios lose `17%`, why does the AAA senior tranche of the ABS CDO lose `69.2%` while the AAA senior tranche of the ABS loses `0%`?
2. **Step 1 (ABS losses):** ABS equity absorbs `5%`; `15%` ABS mezzanine absorbs `12%` (`12/15 = 80%` loss). ABS senior loses `0%` (losses `< 20%`).
3. **Step 2 (ABS CDO losses):** ABS CDO equity (`10%`) + mezzanine (`25%`) absorb `35%`; remaining `80% - 35% = 45%` hits the `65%` senior tranche:
```latex
\text{Loss to senior tranche of ABS CDO} = \frac{45}{65} = 69.2\%
```
SAY:
[SHOW 1] Time for a quick check. In Figure 8.3, if underlying portfolios lose 17%, why does the AAA senior tranche of the ABS CDO lose 69.2%, while the AAA senior tranche of the original ABS loses 0%? [PAUSE 3s] [SHOW 2] Here is why: the ABS equity tranche absorbs the first 5%, and the 15% ABS mezzanine tranche absorbs the remaining 12%, which is 80% of its principal. Because total losses are under 20%, the ABS senior tranche is untouched. [SHOW 3] In the ABS CDO, however, the 10% equity and 25% mezzanine tranches only cover the first 35%, leaving 45% to hit the 65% senior tranche—a 45 over 65, or 69.2% loss.
SOURCE: [Hull §8.1, pp. 187–189]

### Scene 31: Retrieval check 2 — foreclosure losses and thin tranches
TEMPLATE: concept_card
DEFINES: none
SHOW:
1. **Question:** Why did a `35%` house-price drop cause mortgage principal losses up to `75%`, and why were `1%–2%` BBB ABS tranches riskier than BBB corporate bonds?
2. **Answer (Foreclosures):** Foreclosed homes were often in poor condition and sold at steep discounts, producing principal losses as high as `75%` in 2008 and 2009.
3. **Answer (Thin tranches):** Rating agencies matched only loss probability (S&P/Fitch) or expected loss (Moody's). Thin `1%–2%` tranches suffer `0%` or `100%` loss with little partial recovery, whereas BBB corporate bond portfolios rarely lose over `25%`.
SAY:
[SHOW 1] Second check: why could a 35% drop in house prices cause mortgage principal losses up to 75%, and why were thin 1% to 2% BBB ABS tranches much riskier than BBB corporate bonds? [PAUSE 3s] [SHOW 2] First, foreclosed homes were often in poor condition and sold for a fraction of their pre-crisis value, driving losses as high as 75% in 2008 and 2009. [SHOW 3] Second, rating agencies matched only loss probability or expected loss, not the full loss distribution. Thin 1% or 2% tranches leave little room for partial recovery and can easily suffer 100% losses, unlike BBB corporate bond portfolios, which rarely lose more than 25%.
SOURCE: [Hull §8.2–8.3, pp. 192, 194]

### Scene 32: Closing bridge to Chapter 9
TEMPLATE: roadmap
DEFINES: none
SHOW:
1. Chapter 8 takeaway: In October 2008, the TED spread exceeded `450 bp` as banks grew reluctant to lend—proving LIBOR is not truly risk-free.
2. Chapter 9 preview: **OIS discounting, credit issues, and funding costs**
   - Switching collateralized derivatives from LIBOR to **overnight indexed swap (OIS)** discounting.
   - Accounting for bilateral counterparty default risk via **credit value adjustment (CVA)** and **debit value adjustment (DVA)**.
   - Debating whether bank funding costs belong in valuation (**funding value adjustment**, or **FVA**).
SAY:
[SHOW 1] Chapter 8 showed that when the credit crisis hit and the TED spread surged past 450 basis points in October 2008, banks no longer treated interbank lending—or LIBOR—as risk-free. [SHOW 2] That directly sets up Chapter 9: OIS discounting, credit issues, and funding costs. Next, we will see why dealers switched collateralized derivatives from LIBOR discounting to overnight indexed swap, or OIS, discounting, how they price bilateral default risk using credit and debit value adjustments, and why funding value adjustments remain one of the most debated topics in modern derivatives valuation.
SOURCE: [Hull §8.2, p. 193; Ch. 9 intro & §9.1–9.6, pp. 200–210]

