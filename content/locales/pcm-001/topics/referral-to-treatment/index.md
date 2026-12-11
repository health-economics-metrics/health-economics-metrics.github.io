# Referral to Treatment (RTT)

Referral to treatment na di time wey pass from when GP refer pesin to di start of treatment wey consultant dey lead. NHS Constitution set di standard: **92% of patients suppose start treatment inside 18 weeks**. RTT na di one operational metric wey politicians dey look pass for English NHS.

## Why e dey important

Trusts wey miss RTT targets dey face regulator wahala, intervention, and damage to dia name; di national waiting list na front page number. Every week wey patient dey wait na health wey dey lose (dem dey wait for worse health state — see di QALY maths below) and many times na cost wey dey rise (condition dey worse; see [earlier intervention](../earlier-intervention/)). Software wey save time anywhere for di referral-to-treatment pathway — triage, diagnostics turnaround, clinic capacity, scheduling — dey reduce di operational and money consequences of failing di standard direct, na why RTT impact na first-class benefit line for NHS digital business cases.

## Di maths

```
RTT performance = patients treated within 18 weeks / total treated × 100
Waiting-time health cost per patient = wait duration × (utility_treated − utility_waiting)

Pathway view: RTT = Σ stage durations (referral triage → first appointment →
diagnostics → decision → treatment) — improve the longest queue, not the
busiest stage (see flow-metrics.md).
```

## Example wey we work out

One specialty dey treat 5,000 pathway patients per year; average wait 24 weeks; waiting utility 0.68 vs treated 0.80.

Digital triage plus straight-to-test protocols comot 5 weeks of pure queueing:

```
QALY gain = 5,000 × (5/52) × (0.80 − 0.68) = 57.7 QALYs/year
Monetized at £20,000–£30,000/QALY (see willingness-to-pay-thresholds.md):
  ≈ £1.15M–£1.73M/year of health value
```

— plus di trust move from breaching to meeting di 18-week standard, wey get governance value wey no spreadsheet fit capture finish.

## How e take connect with software engineering

RTT na **lead-time metric over multi-stage queue** — di hospital version of commit-to-production lead time (see [DORA metrics](../dora-metrics/)). Di way to improve am na di same: instrument every stage, find where calendar time dey pool (e nearly always be handoffs and queues, no be clinical work), and comot wait states. Normal software wins: e-triage wey route referrals in hours instead of weekly batches, push of diagnostic results instead of follow-up appointments, and automated straight-to-test criteria. Value di improvement with [cost of delay](../cost-of-delay/) wey you count for QALYs per week.

## Mistakes wey pipol dey make

- **To improve stage wey no be di constraint** — to cut first appointment waits while diagnostics queues dey grow just move di pool.
- **Gaming**: pathway resets and clock pauses fit improve reported RTT without treating anybody quicker; audit di underlying distribution.
- **To claim di whole pathway improvement** for one tool when several changes land together — attribution need comparator.

## Sources

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
