# Validarea dispozitivelor purtabile

Metricile de validare cuantifică cât de bine concordă măsurătorile unui dispozitiv purtabil cu un standard de aur clinic (ECG pentru frecvența cardiacă, polisomnografia pentru somn): **MAPE**, corelația de concordanță, acordul Bland–Altman — plus metricile operaționale care condiționează calitatea datelor din lumea reală: **conformitatea timpului de purtare** și **completitudinea datelor**.

## De ce contează

Validarea este precondiția pentru tot ce urmează: un dispozitiv care nu își poate dovedi concordanța cu măsurătoarea de referință nu poate ancora [obiective digitale](../obiective-și-biomarkeri-digitali/), susține [facturarea RPM](../economia-monitorizării-pacienților-la-distanță/) sau purta afirmații clinice. Pragurile acceptate în domeniu pentru frecvența cardiacă: **MAPE ≤5%** (strict) sau **≤10%** (permisiv) față de ECG. Repere din literatură: MAPE al frecvenței cardiace în repaus la Oura Gen 3 de 1,67% (CCC 0,97); MAPE Fitbit Charge 6 ~5,5% — dispozitivele de consum se întind acum de o parte și de alta a graniței de nivel clinic, exact motivul pentru care măsurarea contează per dispozitiv și per condiție.

## Matematica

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

Validarea trebuie raportată **pe condiție de activitate** (repaus, mișcare, somn) și pe populație — senzorii optici PPG se degradează cu artefactele de mișcare, contactul slab și tonurile de piele mai închise, un mod de eșec documentat și relevant pentru echitate.

## Exemplu lucrat

Un program de salon virtual alege un dispozitiv purtabil de monitorizare. Candidatul A: MAPE în repaus 2,1%, MAPE la efort 11,4%. Candidatul B: repaus 3,8%, efort 6,9%.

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

## Legătura cu ingineria software

Inginerii consumă date de validare când aleg senzorii și le *produc* când construiesc funcții de măsurare — ambele roluri au nevoie de aceeași disciplină: testați în condiția de implementare, nu în cea a demonstrației (analogul software: benchmark pe sarcina voastră din producție, nu pe a furnizorului). Timpul de purtare și completitudinea sunt rezultate ale ingineriei de produs — confortul, autonomia bateriei, designul ritualului de încărcare și fiabilitatea sincronizării determină dacă pragul de facturare RPM de 16 zile din 30 este atins ([economia monitorizării pacienților la distanță](../economia-monitorizării-pacienților-la-distanță/)) și dacă seturile de date ale studiilor pot fi analizate. Tratați lipsa datelor ca pe un semnal proiectat: distingeți în schemă din prima zi „nepurtat”, „purtat fără semnal” și „sincronizare eșuată” — comprimate în null, otrăvesc orice analiză ulterioară.

## Capcane

- **MAPE agregat care ascunde eșecul pe o anume condiție** — capcana din exemplul lucrat.
- **Populația de validare ≠ populația de implementare**: vârsta, tonul pielii, tremorul, obezitatea mută toate eroarea senzorului optic; verificați demografia studiului.
- **Corelație raportată unde e nevoie de acord**: un r Pearson mare cu bias sistematic tot clasifică greșit față de praguri absolute — insistați pe CCC/Bland–Altman.
- **Completitudine umflată prin imputare**: goluri completate raportate drept date observate.

## Surse

- Consumer wearable HR validation (Oura Gen 3/4). <https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/>
- Wearable validity thresholds (MAPE standards). <https://formative.jmir.org/2025/1/e70835>
- Multi-device validation studies. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6431828/>
