# Length of Stay (LOS)

Length of stay na di number of days from hospital admission to discharge — di core flow-efficiency metric of inpatient care. UK acute average dey around 4–5 days; every extra day dey consume scarce bed and expose di patient to risks wey dem dey catch for hospital.

## Why e dey important

LOS dey drive almost everytin for acute hospital economics: bed capacity, elective throughput, emergency flow, staffing. To reduce average LOS even by fraction of a day at scale go release huge capacity (see [bed days saved](../bed-days-saved/)). LOS na also quality signal for both directions — too long mean process failure (delayed diagnostics, discharge paperwork, waiting for social care); too short fit mean premature discharge, wey go show later as [readmissions](../readmission-rate/).

## Di maths

```
LOS (per spell)  = discharge date − admission date
Average LOS      = occupied bed days / discharges (report mean AND median;
                   LOS is heavily right-skewed by long-stay outliers)

Comparisons require case-mix adjustment (age, diagnosis, acuity),
or you are measuring who the hospital admits, not how it performs.
```

Little's Law connect di flow variables: `beds occupied = admission rate × average LOS` — di same law wey govern software queues (see [flow metrics](../flow-metrics/)).

## Example wey we work out

Trust dey admit 40 emergency medical patients per day at mean LOS 6.0 days: 240 beds permanently occupied (40 × 6). Discharge coordination software (task tracking, pharmacy-to-take-out automation, transport booking) cut di non-clinical tail of stays by 0.4 days on average.

```
Beds needed = 40 × 5.6 = 224 → 16 beds freed continuously
            = 16 × 365 = 5,840 bed days/year
```

Value di 5,840 bed days by mechanism (refill/close/slack) according to [bed days saved](../bed-days-saved/). Notice wetin move: no be medicine, na *waiting* — di patient don medically fit; di system still dey do paperwork. Dat na queueing problem, and software good for queueing problems.

## How e take connect with software engineering

LOS na di hospital cycle time, and di improvement playbook na di same as delivery flow work: instrument di stages (admission → treatment → medically fit → actually discharged), find where time dey pool (na di handoffs), comot wait states instead of adding capacity. Di "medically fit for discharge but still dey occupy bed" cohort na di hospital version of PR wey dem approve but never merge. Direct software opportunities: discharge task orchestration, diagnostic turnaround, e-prescribing of discharge medicines, social care referral integration.

## Mistakes wey pipol dey make

- **To report only mean** — outliers dey dominate; falling mean fit hide long-stay tail wey dey grow.
- **No case-mix adjustment** in before/after claims: admission thresholds dey change with season and long-term trends.
- **LOS reduction wey come back as readmission** — always pair LOS claims with 30-day readmission data.

## Sources

- OECD, length of hospital stay indicator. <https://www.oecd.org/en/data/indicators/length-of-hospital-stay.html>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
