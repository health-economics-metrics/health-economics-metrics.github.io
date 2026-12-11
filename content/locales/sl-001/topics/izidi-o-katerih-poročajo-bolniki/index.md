# Izidi, o katerih poročajo bolniki (PROM, PREM, MCID)

PROM so standardizirani instrumenti, s katerimi bolniki poročajo o lastnem zdravstvenem stanju (simptomi, delovanje, kakovost življenja); PREM zajemajo *izkušnjo* oskrbe. **MCID** — najmanjša klinično pomembna razlika — je najmanjša sprememba ocene, ki jo bolniki dejansko zaznajo kot koristno: letvica, ki jo mora preseči vsaka uveljavljana izboljšava.

## Zakaj je to pomembno

PROM so glavna valuta učinkovitosti v digitalnem zdravju: aplikacije redko premaknejo umrljivost, verodostojno pa lahko premaknejo validirane ocene simptomov. Pomembnih instrumentov je malo in so standardizirani — **PHQ-9** (depresija, 0–27; meje resnosti pri 5/10/15/20), **GAD-7** (tesnoba, 0–21; meje pri 5/10/15), **EQ-5D** (koristnost za [QALY](../leto-življenja-prilagojeno-kakovosti/)) —, regulatorji, organi HTA in plačniki pa jih sprejemajo prav zato, ker so primerljivi med izdelki in študijami. MCID je vrata poštenosti: MCID za PHQ-9 ≈ 5 točk, za GAD-7 ≈ 4, za indeks EQ-5D običajno ~0,03–0,08 — statistično značilna sprememba PHQ-9 za 1,5 točke na velikem vzorcu je *resnična, a klinično nepomembna*, in pregledovalec dokazov bo to povedal.

## Matematika

```
PROM scoring: instrument-specific sums (e.g., PHQ-9 = Σ 9 items × 0–3)

MCID estimation:
  anchor-based:      score change among patients who report "somewhat better"
  distribution-based: ≈ 0.5 × SD of baseline scores (rough heuristic)

Response rate framing (for trials and dossiers):
  responder = patient improving ≥ MCID (or ≥50% for PHQ-9 convention)
  NNT = 1 / (responder rate_treatment − responder rate_control)
  — see number-needed-to-treat.md
```

## Praktični primer

Aplikacija za podporo pri depresiji, randomizirana študija proti čakalnemu seznamu, 12 tednov:

```
PHQ-9 change: app −6.2 points, control −2.1 → adjusted difference −4.1
MCID check: 4.1 < 5 → mean difference below MCID; report responders instead:
  responders (≥5-point drop): app 48%, control 22% → ARR 26%
  NNT = 1/0.26 ≈ 4 — four users treated per additional clinical response

Economic bridge: responders' EQ-5D gain 0.06 sustained 6 months
  = 0.03 QALYs; per 1,000 users: 260 extra responders × 0.03 = 7.8 QALYs
  ≈ £156,000–£234,000 of health value at NICE thresholds
```

Okvir odzivnikov in NNT pregled prestane tam, kjer bi razliko v povprečju pod MCID zavrnili.

## Povezava s programskim inženirstvom

PROM so problem zbiranja podatkov, ki ga je programska oprema edinstveno sposobna rešiti: instrumenti v aplikaciji dosegajo stopnje izpolnjevanja in longitudinalno gostoto, kakršne papir nikoli ni, in običajno produktno telemetrijo spremenijo v dokaze kakovosti HTA ([EQ-5D](../eq-5d/) je pet zaslonov). Inženirska pravila: validirani instrument uporabite *dobesedno* (preoblikovanje ga razveljavi — velja licenciranje); merjenje razporedite po protokolu, ne po priročnosti angažiranosti (merjenje le dejavnih uporabnikov je pristranskost preživelih — glejte [ohranjanje](../ohranjanje-in-odliv/)); in podatke instrumentov različicirajte kot vsako shemo — sprememba besedila sredi študije je okvara podatkov. PREM ustrezajo instrumentom v slogu CSAT/NPS in velja isti nauk: standardizirano premaga domače, kjer koli je občinstvo plačnik. Za instrument, specifičen za delovno produktivnost, glejte [WPAI](../okrnjenost-delovne-produktivnosti-in-dejavnosti/).

## Pasti

- **Statistična značilnost pod MCID**, predstavljena kot klinična korist — najpogostejše napihovanje na tem področju.
- **Regresija k povprečju**: uporabniki se vključijo na vrhu simptomov; primerjava prej/potem brez kontrolne skupine močno preceni — primerjalniki so nujni.
- **Nakupovanje po instrumentih**: zagnati PHQ-9, GAD-7 in WHO-5 ter poročati o tistem, ki se je premaknil — glavnega vnaprej zabeležite.
- **Pritisk ankete ob digitalni privolitvi**: dreganje uporabnikov k ugodnim odgovorom pokvari instrument (pregledovalci pa poznajo izhodiščne deleže).

## Viri

- MCID estimation review (EQ-5D). <https://pmc.ncbi.nlm.nih.gov/articles/PMC10526144/>
- PROMs vs PREMs primer. <https://www.forcetherapeutics.com/blog/whats-the-difference-between-pros-proms-pro-pms-and-prems>
- Kroenke K, et al. PHQ-9 validation literature. <https://pubmed.ncbi.nlm.nih.gov/11556941/>
