# Hard Cash-Releasing Savings (Deficit Defence)

Hard cash-releasing savings na line items wey hospital fit actually **delete from next month budget** because of your software. For strict money accountant — and for trust wey dey run deficit — na di only benefit class wey count full.

## Why e dey important

Many NHS trusts dey work under deficit recovery plans with serious check on every spending line. For dat kind place, capacity benefits and quality improvements — no matter how real — no dey close di gap; only cash dey close am. Software product wey fit prove say e delete budget lines dey *fund imself from CFO point of view*, and dat one change procurement: di talk stop to be "we fit afford dis?" and become "we fit afford make we no get am?". Dis document na di sharp end wey face deficit for [cash-releasing vs non-cash-releasing savings](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/).

## Di maths

Di most reliable hard cash target for NHS na **expensive temporary staffing**. Trusts dey cover gaps with internal "Bank" staff (wey dem pay normal-ish rates) and external "Agency" staff (often 2–3× Agenda for Change rates, wey get cap but dem dey pass am for scarce roles).

```
Hard saving = premium shifts avoided × (premium rate − substantive rate)
            + overtime hours avoided × overtime premium
            + external contracts cancelled × contract value

Mechanism requirement: name the specific budget line and the manager who
will confirm its reduction. If no one can point to the line, it isn't hard cash.
```

## Example wey we work out

Band 6 nurse dey lose ~1 hour per shift to admin wahala; documentation dey regularly spill pass end of shift into overtime, and wards dey book extra Bank cover to catch up documentation.

Software return dat hour to di scheduled shift across 300 nurses:

```
Overtime avoided:   300 nurses × 2.5 paid overtime hrs/week × £8 premium × 46 wks
                    ≈ £276,000/year
Bank/agency shifts: 15 catch-up shifts/week × £180 premium × 52
                    ≈ £140,400/year
Hard cash total     ≈ £416,000/year against a licence cost of ~£150,000
```

Every pound fit audit against di e-rostering and payroll systems — na exactly how you suppose prove di benefit, every month, through [benefits realization](../benefits-realisation/). (Published NHS workforce models don claim ratios as high as £11+ saved per £1 spent for dis mechanism; take any such ratio as hypothesis for *your* trust rostering data, no be fact wey you fit carry go anywhere.)

## How e take connect with software engineering

Di engineering versions of agency premium na di org own panic purchases: contractor day rates wey cover delivery gaps, overtime wey incident cause, expedited support contracts, and cloud spot-price panic. Productivity software wey claim hard cash suppose target dose lines with di same discipline — name di budget line, di owner, and di month wey e go shrink. Everytin else wey e deliver na capacity ([value-generating capacity](../value-generating-capacity/)) or quality: real, valuable, and different.

## Mistakes wey pipol dey make

- **To call capacity "savings"** — e dey kill credibility with finance sharp sharp; see di classification for [cash-releasing vs non-cash-releasing](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/).
- **Vendor model ratios wey dem present as local fact** (di £11:£1 wahala) — build di model again on di trust own rostering data.
- **To confuse one-off with recurrent**: contract wey you cancel save im value once per year, no be once forever; post wey you delete save salary only as long as e stay deleted.

## Sources

- NHS England, reducing agency spend in the NHS. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Digital business case guidance, economic case. <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
