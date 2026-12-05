# Chapter 4: Interest Rates — Draft Teaching Script

**Source:** `projects/hull-9e/chapters/ch04/inputs/research_notes.md` (Hull 9e, Chapter 4, pp. 77–103)
**Sections covered:** 4.1–4.10

## 4.1 Types of rates
Introduce Treasury rates, overnight Federal Funds, LIBOR, SOFR, and repo rates. Explain why credit risk and collateral explain rate differences. Define basis points (1 bp = 0.01% = 0.0001).

## 4.2 Measuring interest rates
Compare annual, semiannual, quarterly, and continuous compounding on $100 at 10% for 1 year ($110.00, $110.25, $110.38, $110.52). Derive Eqs. 4.1–4.4 and work Examples 4.1 (10% semiannual -> 9.758% continuous) and 4.2 (8% continuous -> 8.08% quarterly; $20.20 quarterly interest on $1,000).

## 4.3 Zero rates
Define the n-year zero-coupon interest rate. Example: $100 invested for 5 years at a 5% continuously compounded zero rate grows to $128.40.

## 4.4 Bond pricing
Discount each coupon and the principal at the matching zero rate. Compute bond yield and par yield.

## 4.5 Determining Treasury zero rates
Demonstrate the bootstrap method from Treasury bills and coupon bonds step by step.

## 4.6 Forward rates
Derive the forward rate formula between maturities T1 and T2 from zero rates R1 and R2: R_F = (R2*T2 - R1*T1)/(T2 - T1).

## 4.7 Forward rate agreements (FRAs)
Explain how an FRA locks in a borrowing or lending rate for a future period, and how it is valued using forward rates.

## 4.8 Duration
Define Macaulay duration as the weighted average time to cash flows, and modified duration for price sensitivity: Delta B / B = -D * Delta y.

## 4.9 Convexity
Explain why duration is a linear approximation and how convexity adds the second-order curvature correction.

## 4.10 Theories of the term structure of interest rates
Contrast Expectations Theory, Market Segmentation Theory, and Liquidity Preference Theory, and visualize a 3D term-structure surface.
