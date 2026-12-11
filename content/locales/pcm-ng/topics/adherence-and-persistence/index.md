# Adherence and Persistence

Adherence na how close actual use match prescribed use (intensity); persistence na how long use continue before pesin stop (duration). Pharmacy get standard measures — **MPR** and **PDC**, with ≥80% as di normal "adherent" bar — and digital therapeutics inherit both di concepts and di problem: adherence na di multiplier between efficacy and value wey you realise.

## Why e dey important

Payers don already dey run on dis numbers: PDC ≥80% dey feed US Medicare Star Ratings, wey move real payer revenue — adherence na infrastructure wey carry money load, no be soft metric. For digital therapeutics di pattern repeat: DiGA data show strong prescription volume with weak sustained adherence, and outcomes-based DTx pricing (wey dey come Germany from 2026) go pay based on results wey adherence gate. Di concept upgrade from digital health research: **effective engagement** — engagement wey *sufficient* to achieve di intended outcome — and im consequence, di **minimum effective dose**, wey dem establish from real data per intervention instead of assume say na "more."

## Di maths

```
MPR = Σ days' supply dispensed / days in period × 100   (can exceed 100%;
      overestimates via early refills)
PDC = days covered by supply / days in period × 100     (capped at 100%;
      the conservative, CMS-preferred estimator)
Digital adherence = actual usage events / prescribed usage events × 100
Persistence       = days from initiation to discontinuation
                    (report % persistent at N months; survival methods)

Value gating: realized outcome ≈ efficacy × g(adherence)
  where g is the dose-response function; below the minimum effective
  dose, g ≈ 0 — cost incurred, benefit forfeited
```

## Example wey we work out

Digital CBT-for-insomnia product, prescribed as 6 modules over 6 weeks; trial efficacy 0.025 QALYs among pipol wey complete ≥4 modules (di minimum effective dose wey dem establish from data):

```
1,000 prescriptions at £250 → £250,000 payer spend
Module completion: ≥4 modules 38%; 1–3 modules 34%; zero modules 28%

QALYs realized = 1,000 × 0.38 × 0.025 = 9.5
Cost per QALY  = 250,000 / 9.5 ≈ £26,300 — marginal at NICE thresholds

Adherence engineering (reminders redesign, session shortening) lifts
≥4-module completion to 50%: 12.5 QALYs → £20,000/QALY. The product
crossed the funding threshold without touching the therapy content.
```

Under 2026-style performance pricing, di same shift move *revenue* direct — adherence engineering become di business roadmap.

## How e take connect with software engineering

Two vocabularies meet for one concept: software analytics ([activation](../activation-and-uptake/), [stickiness](../engagement-metrics/), [retention](../retention-and-churn/)) and clinical pharmacy (MPR, PDC, persistence) both dey measure exposure to intervention — map your product events onto di clinical vocabulary and payers fit read your dashboards. Engineering own di adherence levers: reminder logic (dumb daily pings dey train pipol to dismiss; adaptive timing no dey do am), session cost (20-minute module dey complete less pass 3×7-minute ones), and friction telemetry wey find *where* inside di protocol users dey drop. Instrument dose-response from day one — di minimum effective dose analysis wey gate di whole economic model need usage-linked-to-outcome data wey only di product fit collect.

## Mistakes wey pipol dey make

- **To mix up MPR/PDC**: MPR dey blow up; state which estimator and use PDC for anytin wey face payer.
- **Adherence to di metric, no be di therapy**: app opens wey dem count as doses (see [engagement metrics](../engagement-metrics/)).
- **Engagement targets of "more is better"** where di intervention get finite dose — graduation na success, forever use no be.
- **Efficacy claims wey base on survivors**: outcomes among adherent pipol include selection effects (adherent pipol dey different); di honest causal estimate need randomisation or careful adjustment.

## Sources

- MPR vs PDC. <https://phslrx.com/medication-adherence-metrics/>
- Yardley L, et al., effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
- DiGA adherence findings, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
