# Analýza nákladov a prínosov (CBA)

CBA oceňuje peniazmi náklady *aj* výsledky. Je to jediný typ analýzy, ktorý dokáže odpovedať na otázku „oplatí sa to vôbec robiť?“ — nielen „ktorá možnosť je najlepšia?“ —, pretože speňažené prínosy možno priamo porovnať s nákladmi.

## Prečo na tom záleží

CBA je štandardom **Green Book** britského ministerstva financií pre všetko hodnotenie verejných výdavkov, vrátane zdravotníctva, keď sa výsledky dajú speňažiť. Kde sa [CEA](../analýza-nákladovej-efektívnosti/)/[CUA](../analýza-nákladov-a-úžitku/) zastavujú pri „nákladoch na jednotku zdravia“, CBA oceňuje samotné zdravie (QALY × hodnota prahu) aj všetko ostatné — čas, cestovanie, uhlík — a uvádza jedno čisté číslo. Každý plný digitálny obchodný prípad NHS obsahuje ekonomický prípad v tvare CBA.

## Matematika

```
NPV (net present social value) = Σ_t [ (Benefits_t − Costs_t) / (1 + r)^t ]
BCR (benefit-cost ratio)       = PV(benefits) / PV(costs)

Adopt if NPV > 0 (equivalently BCR > 1); rank by NPV, not BCR.
r = 3.5% (Green Book social time preference rate)
```

Zdravotné účinky môžu vstupovať speňažené ako QALY × λ (pozri [prahy ochoty platiť](../prahy-ochoty-platiť/)). Green Book tiež predpisuje **úpravy o optimistické skreslenie** — navýšenie odhadov nákladov a zrazenie prínosov percentami založenými na dôkazoch, lebo hodnotenia bývajú systematicky ružové.

## Riešený príklad

Systém elektronických odporúčaní, 5-ročný horizont, diskont 3,5 %:

```
Costs:    build £1.2M (year 0), run £300k/yr (years 1–5)
Benefits: admin savings £250k/yr, avoided duplicate diagnostics £280k/yr,
          patient time saved 40,000 hrs/yr × £15 = £600k/yr → £1,130k/yr

PV costs    = 1,200k + 300k × 4.515 (annuity factor) = £2,555k
PV benefits = 1,130k × 4.515                          = £5,102k

NPV = 5,102 − 2,555 = +£2,547k     BCR = 2.0
```

Uplatnite optimistické skreslenie podľa Green Book (povedzme +40 % na náklady vývoja, −20 % na prínosy): súčasná hodnota nákladov ≈ 3 035 tis. £, prínosov ≈ 4 082 tis. £, NPV ≈ **+1 047 tis. £** — stále kladná, a to je zmysel úpravy: prípady by mali prežiť vlastný optimizmus.

## Súvislosť so softvérovým inžinierstvom

Inžinierske obchodné prípady sú neformálne CBA. Vylepšenia z Green Book, ktoré sa oplatí prevziať:

- **Optimistické skreslenie ako štandardné navýšenie** — inžinieri podceňujú náklady migrácie rovnako spoľahlivo, ako ministerstvá podceňujú náklady infraštruktúry; uplatnite priznané navýšenie namiesto predstierania, že tentoraz je to inak.
- **Dominantný prínos speňažte poctivo alebo vôbec** — čas pacientov/používateľov sa speňažuje obhájiteľnými sadzbami; „hodnota značky“ nie.
- **NPV zoraďuje, BCR nie**: drobný projekt s BCR 5 môže znamenať menej než veľký s BCR 1,6.

## Úskalia

- **Speňažovanie nespeňažiteľného** na nafúknutie prínosov (morálka, „strategické zosúladenie“) — nechajte ich kvalitatívne podľa [analýzy nákladov a dôsledkov](../analýza-nákladov-a-dôsledkov/).
- **Počítanie transferov ako prínosov**: peniaze medzi verejnými orgánmi sa zo spoločenskej [perspektívy](../perspektíva-analýzy/) vynulujú.
- **Chýbajúci kontrafakt**: prínosy sa merajú oproti možnosti „urobiť minimum“, nie oproti nule.

## Zdroje

- HM Treasury, The Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
- Green Book discounting guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
