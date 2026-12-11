# Cross-Currency ICER Comparison

To compare [ICER](../incremental-cost-effectiveness-ratio/) wey dem compute in one country currency against anoda country [willingness-to-pay threshold](../willingness-to-pay-thresholds/) — or to pool cost data wey dem collect across multinational trial — need clear, auditable currency conversion step. If you get di conversion method wrong, di same evidence fit flip adoption decision, even though nothing for di clinical or cost data change.

## Why e dey important

ISPOR methods guidance for multinational clinical trials (Willke et al., *Health Economics*, 1998) recommend make you convert resource costs using **purchasing power parity (PPP)** — no be market exchange rates — when you dey compare di real economic value of resources across countries, and keep market foreign exchange rates for wetin dem really dey for: to model real cross-border cash payment flows. To mix di two na one of di most common multinational HTA method errors, exactly because both look like "di exchange rate" to pesin wey never read di guidance, and spreadsheet no dey stop you from doing am wrong.

## Di maths

```
icer_in_local_currency = convert(icer_in_source_currency, conversion_factor)

conversion_factor should be:
  PPP conversion factor  — for comparing real economic value of resources
                            across countries (ISPOR-recommended for
                            multinational CEA)
  market FX rate         — only for actual cross-border cash payments

adopt if icer_in_local_currency < local_threshold
```

Di decision rule itself na di ordinary [ICER threshold rule](../willingness-to-pay-thresholds/) — `adopt if ICER &lt; λ` — di methodological question wey dis topic address na entirely about *which conversion factor* produce di `icer_in_local_currency` figure wey dem apply dat rule to.

## Example wey we work out

Drug ICER from US trial na $45,000/QALY. One example importing country set im own illustrative threshold at £34,000/QALY (na made-up country-specific figure for dis example only — real thresholds dey differ by country and dey change over time, and you must always source and date dem).

**If you use PPP conversion factor of 0.72** (example only, for dis worked example): $45,000 × 0.72 = £32,400/QALY. £32,400 &lt; £34,000 → **adopt**.

**If you use market exchange rate of 0.79** instead (example): $45,000 × 0.79 = £35,550/QALY. £35,550 &gt; £34,000 → **reject**.

Di same underlying $45,000/QALY ICER produce adopt decision under PPP conversion and reject decision under market FX conversion. Na dis be di concrete illustration of why ISPOR guidance take di choice of conversion factor as serious methodological matter — no be small rounding detail, and no be sometin to leave hidden inside spreadsheet formula wey nobody dey double check.

## How e take connect with software engineering

Dis na health economics mirror of one engineering area wey pipol know well: i18n/l10n multi-currency pricing correctness in commercial software, where SaaS pricing page must never quietly compare `$` amount with `£` price. Di type-level guarantee wey well-built `Money` type dey give — comparison methods wey refuse to compare mismatched currencies, wey force clear conversion step first — na direct software engineering parallel to di health economics point here: no compare figures wey you never convert across currencies, and no let di conversion step hide or go without documentation.

## Mistakes wey pipol dey make

- **To quietly compare amounts for different currencies**: ad hoc spreadsheet HTA work wey subtract or compare dollar figure and pound figure without converting first — na bug class wey real currency-aware `Money` type dey catch by design instead of leaving am as silent error.
- **To mix market exchange rate with PPP**: di single most common multinational HTA method error according to ISPOR guidance — di two numbers fit differ well well and dem dey answer different questions (real economic value vs actual cash flow).
- **To no date di exchange rate or PPP index wey you use**: both dey move over time, so any conversion factor wey you cite must get date di same way dis repo dey date im oda benchmark figures (Green Book carbon values, value of a prevented fatality, and so on).

## Sources

- Willke RJ, Glick HA, Polsky D, Schulman K. "Estimating country-specific cost-effectiveness from multinational clinical trials." *Health Economics*. 1998;7(6):481-93.
- OECD, Purchasing Power Parities (PPP) data. <https://www.oecd.org/en/data/indicators/purchasing-power-parities-ppp.html>
