# Wearable Validation

Validation metrics dey measure how well wearable measurements agree with clinical gold standard (ECG for heart rate, polysomnography for sleep): **MAPE**, concordance correlation, Bland–Altman agreement — plus di operational metrics wey gate real-world data quality: **wear-time compliance** and **data completeness**.

## Why e dey important

Validation na di condition before anytin downstream: device wey no fit prove say e agree with reference measurement no fit anchor [digital endpoints](../digital-endpoints-and-biomarkers/), support [RPM billing](../remote-patient-monitoring-economics/), or carry clinical claims. Di field accepted thresholds for heart rate: **MAPE ≤5%** (strict) or **≤10%** (lenient) against ECG. Reference points from literature: Oura Gen 3 resting HR MAPE 1.67% (CCC 0.97); Fitbit Charge 6 MAPE about 5.5% — consumer devices now dey both sides of di clinical-grade line, na exactly why di measurement matter per device and per condition.

## Di maths

```
MAPE = (1/n) Σ |measured_i − reference_i| / reference_i × 100

CCC (concordance correlation) = agreement including both correlation
      and systematic bias (Pearson r penalized by location/scale shift)

Bland–Altman: mean bias ± 1.96 SD limits of agreement — shows whether
      error depends on the value's magnitude

Operational gates:
Wear-time compliance = time worn / protocol time × 100
Data completeness    = observed data points / expected × 100
```

You must report validation **per activity condition** (rest, movement, sleep) and per population — PPG optical sensing dey get worse with movement artefact, poor contact, and darker skin tones, one documented failure wey matter for equity.

## Example wey we work out

Virtual ward programme dey select monitoring wearable. Candidate A: rest MAPE 2.1%, exercise MAPE 11.4%. Candidate B: rest 3.8%, exercise 6.9%.

```
Use case: deteriorating-patient detection at home — alerts trigger on
sustained elevated HR, often during activity.
Candidate A's headline (2.1%) wins the brochure; candidate B wins the
use case: at the alert-relevant condition (motion), A's 11.4% error
at HR 100 = ±11 bpm — spanning the entire alert threshold band,
generating false escalations (each a nurse callout, ~£40) or misses.

False-alert economics: 500 patients × 2 extra false alerts/week × £40
= £2.08M/year of error cost from choosing the wrong validation number.
```

## How e take connect with software engineering

Engineers dey consume validation data when dem choose sensors and dey *produce* am when dem build measurement features — both roles need di same discipline: test for deployment condition, no be demo condition (di software version: benchmark on your production workload, no be di vendor own). Wear time and completeness na product engineering outcomes — comfort, battery life, design of charging routine, and sync reliability determine whether di RPM billing gate of 16 days inside 30 pass ([remote patient monitoring economics](../remote-patient-monitoring-economics/)) and whether trial datasets fit be analysed. Take missingness as signal wey you design: separate "not worn," "worn but no signal," and "sync failed" for di schema from day one — if you crush dem into null, dem go poison every downstream analysis.

## Mistakes wey pipol dey make

- **Aggregate MAPE wey hide condition-specific failure** — di trap for di worked example.
- **Validation population ≠ deployment population**: age, skin tone, tremor, obesity all shift optical sensor error; check di study demographics.
- **To report correlation where agreement dey needed**: high Pearson r with systematic bias still dey wrongly classify against absolute thresholds — insist on CCC/Bland–Altman.
- **Completeness wey imputation blow up**: filled gaps wey dem report as observed data.

## Sources

- Consumer wearable HR validation (Oura Gen 3/4). <https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/>
- Wearable validity thresholds (MAPE standards). <https://formative.jmir.org/2025/1/e70835>
- Multi-device validation studies. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6431828/>
