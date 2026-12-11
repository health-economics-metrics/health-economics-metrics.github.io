# Retenția și abandonul

Retenția măsoară ce fracțiune dintr-o cohortă de utilizatori mai este activă la N zile de la început (curbele D1/D7/D30); abandonul (churn) este complementul ei. Reperul brutal din sănătatea digitală: **aproximativ 90% dintre utilizatorii aplicațiilor de sănătate le abandonează în 30 de zile** — retenția D30 în sănătatea digitală este de ~3–4% față de o medie de ~6% pentru toate aplicațiile.

## De ce contează

Eysenbach a numit fenomenul în 2005: **legea uzurii** — pierderea utilizatorilor în rate mari este o proprietate intrinsecă și structurală a intervențiilor eHealth, nu o eroare de implementare, uzura în studiile eHealth depășind în mod curent 50%. Consecința economică este totală: retenția definește *fereastra de tratament* în care se poate livra vreun beneficiu, iar [economia unitară](../economia-unitară-a-aplicațiilor-de-sănătate/) — CAC plătit pentru un utilizator care rămâne 12 zile nu aduce nici LTV, nici QALY. Orice model economic pentru un produs de sănătate pentru consumatori care nu ponderează beneficiile cu curba de retenție descrie un produs care nu există.

## Matematica

```
Retention_Dn = users active on day n / cohort size × 100
Churn rate   = users lost in period / users at period start × 100

Benefit weighting (the health-economics move):
  expected benefit per acquired user = Σ_t retention(t) × benefit rate(t)
  ≈ area under the retention curve × per-time benefit
  — NOT trial benefit × 100% of acquired users

Cost per retained-at-D30 user = CAC / D30 retention
  (at 4% D30, a £5 CAC is really £125 per retained user)
```

## Exemplu lucrat

O aplicație de sănătate mintală: studiul a arătat 0,02 QALY câștigate per utilizator care finalizează 8 săptămâni. Cohortă de implementare de 100.000 de descărcări, retenție D7 25%, D30 8%, săptămâna 8 4%:

```
Completers          = 100,000 × 0.04 = 4,000
QALYs delivered     = 4,000 × 0.02 = 80  (not 100,000 × 0.02 = 2,000)
At £20,000/QALY     = £1.6M of health value (not £40M)

Per-download health value = £16 — the number that should set what a
payer will pay per download, and it is 4% of the naive claim.
Retention improvement case: moving week-8 completion 4% → 6% adds
40 QALYs/year ≈ £800k — retention engineering IS health production.
```

## Legătura cu ingineria software

Retenția este metrica în care ingineria de produs fabrică cel mai direct valoare de sănătate, conform aritmeticii de mai sus. Practicile care o mișcă sunt obișnuite: timpul de la înscriere până la prima valoare, designul reimplicării, performanța și, esențial, **finalizarea dozei planificate** — un program cu un final definit (8 săptămâni, apoi absolvire) ar trebui să măsoare *finalizarea*, nu DAU perpetuu, aliniind metrica cu modelul clinic, nu cu modelul atenției finanțat din reclame. Analiza supraviețuirii este setul potrivit de instrumente (aceeași matematică Kaplan-Meier ca la [anii de viață câștigați](../anii-de-viață-câștigați/)); segmentați curbele după canalul de achiziție, deoarece amestecul de canale schimbă retenția mai mult decât majoritatea funcțiilor.

## Capcane

- **Spălarea intenției-de-a-trata în sens invers**: studiile raportează pe cei care finalizează; economia implementării trebuie să numere pe toți cei atrași (avertismentul central al lui Eysenbach).
- **Teatrul retenției**: utilizatori „activi” aduși de notificări care nu fac niciodată acțiunea terapeutică (vedeți [metricile de implicare](../metricile-de-implicare/)).
- **Compararea curbelor între definiții**: „activ” definit ca deschidere față de acțiune semnificativă schimbă D30 de câteva ori.
- **Ignorarea cine abandonează**: dacă cei mai bolnavi abandonează cel mai repede, beneficiile per utilizator scad pe măsură ce retenția se îmbunătățește printre cei sănătoși — asociați curbele cu structura cazurilor (vedeți [acoperire și echitate](../acoperire-și-echitate/)).

## Surse

- Eysenbach G. "The law of attrition." JMIR 2005;7(1):e11. <https://www.jmir.org/2005/1/e11/>
- Mobile app retention benchmarks. <https://uxcam.com/blog/mobile-app-retention-benchmarks/>
- Healthcare product benchmarks. <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
