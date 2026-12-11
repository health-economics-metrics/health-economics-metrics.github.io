# Economia screeningului

Economia screeningului guvernează valoarea testării populațiilor asimptomatice. Faptul matematic central: **la prevalență scăzută a bolii, chiar și testele excelente generează mai ales rezultate fals pozitive** — iar costul din aval al urmăririi lor poate depăși beneficiul descoperirilor reale.

## De ce contează

Din 1968, criteriile OMS Wilson–Jungner stabilesc ștacheta pentru screeningul populațional: afecțiunea trebuie să fie importantă, testul acceptabil și precis, trebuie să existe tratament eficace, iar economia trebuie să se echilibreze. UK National Screening Committee aplică o analiză formală cost-eficacitate înainte de a aproba orice program național — și respinge majoritatea propunerilor. Orice prezentare de tipul „AI va face screening la toată lumea pentru orice” se lovește de acest mecanism și de obicei pierde în fața aritmeticii de mai jos.

## Matematica

Valoarea predictivă pozitivă (PPV) — probabilitatea ca un rezultat pozitiv să fie real — se prăbușește la prevalență scăzută:

```
PPV = (sens × prev) / [sens × prev + (1 − spec) × (1 − prev)]

Example: sensitivity 90%, specificity 95%, prevalence 0.5%:
PPV = (0.9 × 0.005) / (0.9 × 0.005 + 0.05 × 0.995)
    = 0.0045 / (0.0045 + 0.04975) ≈ 8.3%
```

Unsprezece din douăsprezece pozitive sunt false. Economia completă a programului:

```
Cost per true case found = (screening cost + workup cost × all positives) / true positives
Then: is finding a case worth that? (earlier-intervention value per case,
      minus overdiagnosis harm — cases found that would never have mattered)
```

## Exemplu lucrat

Screening retinian cu AI pentru o afecțiune rară, 100.000 de oameni, prevalență 0,5%, sensibilitate 90%, specificitate 95%, scanare 15 £, investigație de confirmare 400 £:

```
True positives:  100,000 × 0.005 × 0.90 = 450
False positives: 100,000 × 0.995 × 0.05 = 4,975
Cost = 100,000 × 15 + (450 + 4,975) × 400 = 1.5M + 2.17M = £3.67M
Cost per true case ≈ £8,156
```

Dacă tratamentul timpuriu economisește 20.000 £ + 1 QALY per caz, programul trece lejer. Ridicați specificitatea la 99% (mai puține alarme false): costul investigațiilor scade la (450 + 995) × 400 = 0,58 mil. £, total 2,08 mil. £, cost per caz ≈ **4.622 £** — la prevalență scăzută, specificitatea, nu sensibilitatea, este locul unde se câștigă economia screeningului.

## Legătura cu ingineria software

Analiza statică, scanarea de securitate și detectarea anomaliilor sunt programe de screening peste baze de cod și telemetrie, cu o prevalență a defectelor reale adesea mult sub 1% per ocazie de alertă. Aceeași matematică explică oboseala de alerte: un scaner cu specificitate de 95% pe cod cu prevalență scăzută îneacă echipele în fals pozitive, iar fiecare fals pozitiv costă atenție și erodează încrederea până când alertele reale sunt ignorate (termenul clinic este *dauna screeningului*; cel ingineresc este *amorțeala de pager*). Remediile se transferă din sănătate: ridicați specificitatea înainte de sensibilitate, faceți screening pe subpopulații cu prevalență mai mare (țintire pe risc ↔ scanare doar a codului modificat) și includeți costul triajului în economia instrumentului — vedeți [NNT](../numărul-necesar-de-tratat/) și [evaluarea AI clinic](../evaluarea-ai-clinic/). Pentru dimensionarea unui întreg program de screening, nu a unui singur test, vedeți [numărul necesar de screenuit](../numărul-necesar-de-screenuit/) — câți oameni trebuie să treacă prin întregul traseu screening-și-tratament ca să se prevină un rezultat.

## Capcane

- **Citarea sensibilității/specificității fără prevalență** — precizia fără PPV este marketing.
- **Ignorarea supradiagnosticului**: găsirea unei „boli” indolente care nu ar fi făcut niciodată rău declanșează costuri și daune reale de tratament.
- **Bias de avans**: detectarea mai timpurie fără rezultate schimbate umflă supraviețuirea aparentă — vedeți [intervenția mai timpurie](../intervenția-mai-timpurie/).

## Surse

- Wilson JMG, Jungner G. "Principles and practice of screening for disease." WHO 1968. <https://apps.who.int/iris/handle/10665/37650>
- UK National Screening Committee. <https://www.gov.uk/government/groups/uk-national-screening-committee-uk-nsc>
