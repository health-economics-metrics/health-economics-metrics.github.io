# Analiza stroškov in koristnosti (CUA)

CUA je analiza stroškovne učinkovitosti s **splošnim, po preferencah uteženim izidom** — skoraj vedno [QALY](../leto-življenja-prilagojeno-kakovosti/) (ali preprečenim [DALY](../leto-življenja-prilagojeno-nezmožnosti/)). Ker je enota izida univerzalna, lahko CUA primerja intervencije med povsem različnimi boleznimi.

## Zakaj je to pomembno

Nacionalna zdravstvena služba mora iz enega proračuna izbirati med zdravilom proti raku, aplikacijo za duševno zdravje in kirurškim robotom. Naravne enote jih ne morejo primerjati; QALY lahko. CUA je zato metoda referenčnega primera pri NICE in večini organov HTA: njen rezultat — strošek na QALY, presojen po [pragu](../pragovi-pripravljenosti-za-plačilo/) — je v zdravstveni politiki najbližje univerzalnemu menjalnemu tečaju. Če želite, da vašo programsko opremo financirajo *namesto česa drugega*, je CUA prizorišče.

## Matematika

```
ICUR = ΔCost / ΔQALYs      (the ICER with QALYs as the effect unit)

ΔQALYs = Σ (duration_i × utility_i)_new − Σ (duration_i × utility_i)_old
```

Koristnosti iz validiranih instrumentov ([EQ-5D](../eq-5d/)); stroški in QALY oboji [diskontirani](../diskontiranje-in-časovna-preferenca/) po 3,5 % (referenčni primer NICE); negotovost prek [PSA](../verjetnostna-analiza-občutljivosti/).

## Praktični primer

Aplikacija CBT za zmerno anksioznost v primerjavi s čakalno vrsto za terapijo v živo, na bolnika:

```
Costs:  app licence + support        £250
        therapy displaced            −£680   (40% of users no longer need it)
        ΔC = 250 − 680 = −£430 (saves money)

QALYs:  6 months at utility 0.76 instead of 0.68 while waiting
        ΔE = 0.5 × (0.76 − 0.68) = +0.04 QALYs
```

ΔC &lt; 0 in ΔE > 0: aplikacija **dominira** — boljša in cenejša, razmerja ne potrebujete. Če bi bila predpostavka o nadomeščanju terapije le 10 %, bi bilo ΔC = 250 − 170 = +80 £ in ICUR = 80 / 0,04 = **2.000 £/QALY** — še vedno daleč pod 20.000 £. Utemeljitev preživi tudi z močno oklestjeno ključno predpostavko: tako je videti robustna CUA (in [tornado diagram](../analiza-občutljivosti/) to dokaže).

## Povezava s programskim inženirstvom

Globoka zamisel CUA — *ena sestavljena, po preferencah utežena enota za primerjavo neprimerljivega* — je vzorec za primerjanje različnih inženirskih naložb (varnost proti izkušnji razvijalcev proti zanesljivosti). Pošteni možnosti sta zagovorljiva sestavljena enota (redko) ali izrecna [tabela stroškov in posledic](../analiza-stroškov-in-posledic/) (običajno). CUA svari pred lažno sestavljenko: uteženo „oceno vpliva“, katere uteži so naknadno prilagodili, da zmaga želena možnost. Zdravstvena ekonomika je desetletja standardizirala ugotavljanje koristnosti prav zato, da uteži nastanejo pred primerjavo.

## Pasti

- **Pridobitve koristnosti pod občutljivostjo instrumenta** (glejte najmanjšo klinično pomembno razliko v [izidih po poročanju bolnikov](../izidi-o-katerih-poročajo-bolniki/)) — drobna ΔE krat velike populacije je klasičen trik pranja.
- **Manjkajoče nadomeščanje primerjalne oskrbe** — največja stroškovna postavka digitalnih izdelkov je pogosto tisto, kar nadomestijo.
- **Preslikovanje ocen brez preferenc v koristnosti** z nevalidiranimi pretvorniki.

## Viri

- York Health Economics Consortium glossary: cost-utility analysis. <https://yhec.co.uk/glossary/cost-utility-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
