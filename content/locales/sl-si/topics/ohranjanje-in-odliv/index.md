# Ohranjanje in odliv

Ohranjanje meri, kolikšen delež kohorte uporabnikov je N dni po začetku še dejaven (krivulje D1/D7/D30); odliv je njegovo dopolnilo. Neusmiljeno izhodišče digitalnega zdravja: **približno 90 % uporabnikov zdravstvenih aplikacij jih opusti v 30 dneh** — ohranjanje D30 v digitalnem zdravju je ~3–4 % proti povprečju vseh aplikacij ~6 %.

## Zakaj je to pomembno

Eysenbach je to leta 2005 poimenoval **zakon osipa** — izgubljanje uporabnikov z visoko hitrostjo je notranja, strukturna lastnost intervencij e-zdravja, ne napaka izvedbe, osip v študijah e-zdravja pa redno presega 50 %. Ekonomska posledica je popolna: ohranjanje določa *okno zdravljenja*, v katerem je sploh mogoče dostaviti korist, in [ekonomiko enote](../ekonomika-enote-zdravstvenih-aplikacij/) — CAC, plačan za uporabnika, ki ostane 12 dni, ne prinese ne LTV ne QALY. Vsak ekonomski model potrošniškega zdravstvenega izdelka, ki koristi ne uteži s krivuljo ohranjanja, opisuje izdelek, ki ne obstaja.

## Matematika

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

## Praktični primer

Aplikacija za duševno zdravje: študija je pokazala 0,02 QALY pridobljenih na uporabnika, ki dokonča 8 tednov. Kohorta po uvedbi 100.000 prenosov, ohranjanje D7 25 %, D30 8 %, 8. teden 4 %:

```
Completers          = 100,000 × 0.04 = 4,000
QALYs delivered     = 4,000 × 0.02 = 80  (not 100,000 × 0.02 = 2,000)
At £20,000/QALY     = £1.6M of health value (not £40M)

Per-download health value = £16 — the number that should set what a
payer will pay per download, and it is 4% of the naive claim.
Retention improvement case: moving week-8 completion 4% → 6% adds
40 QALYs/year ≈ £800k — retention engineering IS health production.
```

## Povezava s programskim inženirstvom

Ohranjanje je metrika, pri kateri produktno inženirstvo najbolj neposredno proizvaja zdravstveno vrednost, po zgornji aritmetiki. Prakse, ki jo premikajo, so običajne: čas do prve vrednosti ob uvajanju, zasnova ponovnega vključevanja, zmogljivost in predvsem **dokončanje načrtovanega odmerka** — program z določenim koncem (8 tednov, nato zaključek) naj meri *dokončanje*, ne trajnega DAU, in tako metriko uskladi s kliničnim modelom namesto z modelom pozornosti, ki ga financirajo oglasi. Analiza preživetja je pravi nabor orodij (ista matematika Kaplan-Meierja kot pri [pridobljenih letih življenja](../pridobljena-leta-življenja/)); krivulje razčlenite po kanalu pridobivanja, saj mešanica kanalov ohranjanje spremeni bolj kot večina funkcij.

## Pasti

- **Pranje namena zdravljenja v obratni smeri**: študije poročajo o tistih, ki dokončajo; ekonomika uvedbe mora šteti vse pridobljene (Eysenbachovo osrednje opozorilo).
- **Gledališče ohranjanja**: „dejavni“ zaradi obvestil, ki terapevtskega dejanja nikoli ne opravijo (glejte [metrike angažiranosti](../metrike-angažiranosti/)).
- **Primerjava krivulj med opredelitvami**: „dejaven“ kot odprtje proti pomembnemu dejanju D30 premakne za večkratnike.
- **Prezrtje, kdo odhaja**: če najbolj bolni odhajajo najhitreje, koristi na uporabnika padajo, medtem ko se ohranjanje med zdravimi izboljšuje — krivulje združite z mešanico primerov (glejte [doseg in enakost](../doseg-in-enakost/)).

## Viri

- Eysenbach G. "The law of attrition." JMIR 2005;7(1):e11. <https://www.jmir.org/2005/1/e11/>
- Mobile app retention benchmarks. <https://uxcam.com/blog/mobile-app-retention-benchmarks/>
- Healthcare product benchmarks. <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
