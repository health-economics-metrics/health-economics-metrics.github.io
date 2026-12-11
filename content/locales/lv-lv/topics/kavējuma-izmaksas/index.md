# Kavējuma izmaksas (CoD)

Kavējuma izmaksas ir ekonomiskā vērtība, kas zaudēta laika vienībā, kamēr funkcija, produkts vai pakalpojums *netiek* piegādāts. Tas ir spēcīgākais atsevišķais tilts starp programmatūras piegādes metrikām un veselības ekonomiku: tas "piegādājām vēlu" pārvērš naudā — vai QALY.

## Kāpēc tas ir svarīgi

Reinertsena likums: "Ja kvantificējat tikai vienu lietu, kvantificējiet kavējuma izmaksas." Lielākā daļa organizāciju zina, cik maksā projekts, bet ne cik maksā kavējuma mēnesis, tāpēc tās optimizē budžetus, vienlaikus noasiņojot laika vērtību. Veselības programmatūrā likmes ir burtiskas: katru nedēļu, kad ceļa uzlabojums kavējas, pacienti ilgāk gaida sliktākā veselības stāvoklī. CoD ir spēcīgākais matemātiskais ietvars, ko rādīt NHS ieinteresētajām pusēm, jo tas novērtē jūsu programmatūras *prombūtni*.

## Matemātika

```
CoD = benefit per unit time forgone while undelivered   (£/week or QALYs/week)

Total delay loss = CoD × delay duration

For prioritization, see wsjf-and-cd3.md: CD3 = CoD / duration.
```

Klīniskajai programmatūrai izsakiet gan veselībā, gan naudā:

```
CoD_health = patients affected per week × QALY gain per patient
CoD_money  = CoD_health × λ (willingness-to-pay threshold, £20k–30k/QALY)
             + operational savings per week forgone
```

## Izstrādāts piemērs

**Darbības**: programmatūra ietaupa £200 uz pacientu ceļā; trests nedēļā apstrādā 50 šādus pacientus.

```
CoD = 200 × 50 = £10,000/week
A 10-week procurement delay costs 200 × 50 × 10 = £100,000 in avoidable waste.
```

**Klīnisks**: šķirošanas uzlabojums 100 pacientiem nedēļā noņem 5 nedēļas gaidīšanas (lietderība 0,68 → 0,80 ātrāk):

```
QALY gain per patient = (5/52) × 0.12 ≈ 0.0115
CoD_health = 100 × 0.0115 = 1.15 QALYs/week
CoD_money  = 1.15 × £20,000 ≈ £23,000/week of health value
```

6 mēnešu ieviešanas kavēšanās "maksā" ~30 QALY — arguments, kas IT palaišanas aizkavēšanos pārformulē par klīnisku notikumu. (Mēroga atskaites punkts: Black Swan Farming slavenā Maersk analīze atrada atsevišķas funkcijas ar CoD ≈ $200 tūkst. nedēļā, kas bija gaidījušas 38 nedēļas.)

## Saistība ar programmatūras inženieriju

CoD ir metrika, kas [DORA izpildes laiku](../dora-metrikas/) un [plūsmas efektivitāti](../plūsmas-metrikas/) padara finansiāli saprotamu: izpildes laiks × CoD = nauda (vai veselība), kas sadeg rindās. Lietojumi:

- **Prioritizēšana**: ranžējiet darbu pēc CoD/ilgums ([WSJF/CD3](../wsjf-un-cd3/)), nevis pēc skaļākās ieinteresētās puses.
- **Procesa ekonomika**: 2 nedēļu laidienu ritmam sagaidāmās kavējuma izmaksas ir ~1 nedēļa × CoD uz funkciju salīdzinājumā ar nepārtrauktu piegādi — novērtējiet partiju.
- **Iepirkums**: NHS 6–18 mēnešu iepirkuma cikliem ir CoD; to parādot, mainās steidzamības sarunas (pieejamības pusi skatiet [budžeta ietekmes analīzē](../budžeta-ietekmes-analīze/)).

## Biežākās kļūdas

- **Lineāras CoD pieņemšana**: daļai darba vērtība ir termiņa formas (regulatīvie datumi — bezgalīgas CoD pēc datuma, nulle pirms tā) vai dilstoša (pirmā gājiena logi). Pirms reizināt, klasificējiet steidzamības profilu.
- **CoD izlaidei, ko neviens negrib**: kavējums maksā tikai tad, ja lietai ir vērtība; aizkavēti atkritumi ir par velti.
- **Kavējuma un diskontēšanas dubulta uzskaite**: [diskontēšana](../diskontēšana-un-laika-preference/) jau novērtē laiku daudzgadu horizontos; CoD ir horizonta iekšējā darbības versija. Lietojiet CoD nedēļām un mēnešiem, NPV nobīdi — gadiem.

## Avoti

- Reinertsen DG, *The Principles of Product Development Flow*.
- Black Swan Farming, Cost of Delay. <https://blackswanfarming.com/cost-of-delay/>
- Cost of delay overview. <https://en.wikipedia.org/wiki/Cost_of_delay>
