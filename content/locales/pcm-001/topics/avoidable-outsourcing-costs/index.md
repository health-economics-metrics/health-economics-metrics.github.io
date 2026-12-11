# Avoidable Outsourcing Costs

When trust no fit meet targets with internal capacity, e dey buy capacity at expensive rates: weekend overtime for im own staff, or outsourcing procedures to private providers. Di economic value of software wey release capacity include di **cost of dat expensive work wey you avoid**.

## Why e dey important

Under pressure of elective recovery, trusts dey regularly pay private sector spot prices (often 1.2–1.5× di NHS scheme price) or expensive waiting-list-initiative rates to dia own consultants for weekend lists. Unlike normal capacity claims, outsourcing wey you avoid dey **release cash**: di invoice to di private provider truly no dey raise. Na why e be one of di strongest benefit lines for software wey increase internal throughput — and one of di easiest to prove, because di outsourcing spend already be visible budget line.

## Di maths

```
Avoidable outsourcing cost = activity moved in-house × (outsourced unit price
                             − internal marginal cost per case)

Internal marginal cost: consumables + variable staffing for the extra activity
— the fixed estate is already paid for (see marginal-vs-average-cost.md).
```

Di claim need say released internal capacity actually absorb di activity: theatre sessions, beds, and staff must all dey available (di binding constraint dey rule — theory of constraints again).

## Example wey we work out

Trust dey outsource 800 cataract procedures per year at £900 each: £720,000 per year of external spend, versus scheme price of about £750.

Theatre scheduling software (list optimisation, filling gaps from cancellations, tracking turnover time) raise internal theatre utilisation enough to bring back 500 procedures:

```
Internal marginal cost per case ≈ £350 (consumables + sessional staffing)
Saving = 500 × (900 − 350) = £275,000/year — cash-releasing
Remaining outsourcing: 300 × £900 = £270,000 (was £720,000)
```

Software cost £90,000 per year → net ≈ **+£185,000 per year in cash wey you fit bank**, plus quality and training benefits of keeping di work inside house.

## How e take connect with software engineering

Di direct version na **contractor and consultancy premium**: when internal engineering capacity no fit meet commitments, orgs dey buy external capacity at 1.5–3× loaded internal rates. Platform and productivity investments wey raise internal throughput suppose claim contractor spend wey dem avoid exactly like above — external day rate minus internal marginal cost, times work wey come back — because na one of di few lines wey truly release cash for developer productivity business case. Di same warning apply: di internal capacity must actually exist and dey scheduled for di work wey come back, or di claim na fiction.

## Mistakes wey pipol dey make

- **To claim say work don come back without di full capacity chain** — surgeons free but no theatre slots (or engineers free but no product management bandwidth) bring back nothing.
- **To compare outsourced price with internal average cost** instead of marginal cost — funny enough, e dey understate di saving; di fixed costs dey run anyway.
- **Quality/complexity wahala**: outsourced cases often na di simple ones; to bring dem back change internal case mix and unit costs.

## Sources

- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
