# Work Productivity and Activity Impairment (WPAI)

WPAI na validated questionnaire wey pesin fill about imself (Reilly, Zbrozek, Dasbach, 1993) wey measure how much health problem dey affect paid work and daily activities, usually over di past 7 days. E split di loss into *absenteeism* — work time wey pesin literally miss — and *presenteeism* — productivity wey drop while pesin still dey physically for work — and di second one dey usually bigger, and e hide pass.

## Why e dey important

Simple count of sick days dey see only absenteeism. Clinician or knowledge worker wey no dey ever take day off but dey work at 60% capacity because of chronic condition add zero to absence register but still dey cause big, real productivity loss — dem design WPAI specifically to bring out dat invisible cost. Because e be validated instrument instead of one custom survey, you fit use im scores for [patient-reported outcome](../patient-reported-outcomes/) evidence packages and cost-of-illness studies without di reviewer needing to validate di measure again. As self-report instrument, e itself be one kind PROM, wey differ mainly because e focus on work and activity instead of symptoms or quality of life.

## Di maths

```
Absenteeism % = hours_missed_due_to_health / (hours_missed_due_to_health + hours_worked) × 100

Presenteeism %  = self-rated 0–10 impairment while working, × 10
                  (elicited directly via questionnaire, not derived here)

Overall Work Impairment % =
    Absenteeism% + (1 − Absenteeism%/100) × Presenteeism%
    (combines the two so the total can never exceed 100%)

Productivity cost = Overall Work Impairment% / 100 × period_earnings
```

Di overall impairment formula no be simple sum on purpose: if you add di two percentages direct e fit pass 100%, so presenteeism dey apply only to di *remaining* (non-absent) share of work time.

## Example wey we work out

Staff wey get migraine report say dem schedule am for 40-hour week but e miss 4 hours of am:

```
hours_missed = 4, hours_worked = 36
Absenteeism% = 4 / (4 + 36) × 100 = 10%
```

E also rate di impact on im productivity while e dey work as 3 out of 10 on di WPAI questionnaire, meaning `Presenteeism% = 30%` (dis step na raw questionnaire answer, no be sometin wey dem derive from oda numbers):

```
Overall Work Impairment% = 10 + (1 − 10/100) × 30
                          = 10 + 0.9 × 30
                          = 10 + 27
                          = 37%
```

Over 5-day week wey e earn £800 (£160 per day):

```
Productivity cost = 37/100 × 800 = £296
```

Notice say simple sick-day count for record only di 4 hours (10%) wey e miss — di presenteeism part nearly triple di true impairment once you count am.

## How e take connect with software engineering

Dis one match direct with engineering team health metrics:

- **Absenteeism** na sick leave and PTO — visible, dem don dey track am already, and na di easy part.
- **Presenteeism** na di burned-out or context-switching-overloaded engineer wey dey every stand-up but dey work with reduced capacity — usually di bigger and more hidden cost, and e no dey show for headcount or attendance data. E dey show instead as reduced throughput for [DORA](../dora-metrics/) and [flow metrics](../flow-metrics/), or as slower fixing of di very [technical debt](../technical-debt/) wey im "interest" dey make di impairment worse.
- Di engineering lesson na di same as di clinical one: to measure only absence and call am "productivity loss" dey understate di real cost every time, because e miss everybody wey dey present but impaired.

## Mistakes wey pipol dey make

- **Self-report recall bias.** 7-day recall window get di same reporting distortions as any look-back self-report.
- **To take di 0–10 presenteeism scale as true physical measurement.** Na ordinal, wey pesin rate imself, no be validated physical quantity — to treat differences on am as strictly linear or interval na modelling convenience, no be validated physical fact.
- **To pool scores across WPAI versions.** WPAI get several condition-specific versions — WPAI:GH (general health), WPAI:SHP (specific health problem), and disease-specific ones — and you no suppose pool or compare scores from different versions without checking first say na di same instrument version.

## Sources

- Reilly MC, Zbrozek AS, Dasbach EJ. "The validity and reproducibility of a work productivity and activity impairment instrument." PharmacoEconomics 1993;4(5):353-65.
- WPAI instrument documentation, Reilly Associates — the official scoring reference. <https://www.reillyassociates.net/>
