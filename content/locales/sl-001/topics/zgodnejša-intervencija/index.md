# Zgodnejša intervencija

Če prihranjena zmogljivost omogoči, da delavec prej pregleda diagnostične zaostanke, bolniki hitreje preidejo s čakalnega seznama v dejavno zdravljenje — zgodnejše zdravljenje pa je običajno cenejše in boljše od poznejšega, ker nezdravljena stanja napredujejo.

## Zakaj je to pomembno

Napredovanje bolezni je obrestno obrestovanje v zdravstvu. Bolnik, ki čaka z nezdravljenim stanjem, ni v ustaljenem stanju: rak napreduje v višji stadij, srčno popuščanje dekompenzira, blaga depresija postane huda. Zgodnejša intervencija zato prinese dvojno dividendo — **boljše izide** (več QALY, zdravljenje iz bolj zdravega izhodišča) in pogosto **nižje stroške zdravljenja** (zdravljenje v zgodnjem stadiju je manj intenzivno kot reševanje v poznem). Ta mehanizem „hitrejše poti“ iz operativne prijetnosti povzdigne v klinično in ekonomsko nujo — in je globlji razlog, zakaj za klinično programsko opremo veljajo [stroški zamude](../stroški-zamude/).

## Matematika

```
Value of earlier intervention (per patient) =
    [Cost_late − Cost_early]                       (treatment-cost offset)
  + [QALYs_early − QALYs_late] × λ                 (health gain × threshold)
  × P(progression during the delay)                 (probability weighting)
```

Uteževanje z verjetnostjo je bistveno: ne napreduje vsak čakajoči bolnik. Modelirajte verjetnost prehoda na časovno enoto (iz podatkov o naravnem poteku), ne najslabšega primera. Nato diskontirajte: stroški, preprečeni čez leta, so danes vredni manj ([diskontiranje](../diskontiranje-in-časovna-preferenca/)) — in upoštevajte, da je večina zgodnje intervencije stroškovno *učinkovita*, ne stroške *varčujoča* (glejte [ekonomiko preventive](../ekonomika-preventive/)).

## Praktični primer

Zaostanek presejanja diabetične retinopatije: 4.000 bolnikov, 6 mesecev zaostanka. Ocenjevanje s pomočjo UI potroji prepustnost in vrsto odpravi v 8 tednih. Naravni potek: ~2 % čakajočih bolnikov/leto brez pregleda napreduje v stadije, ki ogrožajo vid.

```
Progression events avoided by ~4 months' acceleration:
  4,000 × 2% × (4/12) ≈ 27 patients

Per avoided progression:
  treatment offset (intravitreal therapy vs laser) ≈ £4,000
  QALY gain (vision preserved) ≈ 0.8 QALYs × £20,000 = £16,000

Value ≈ 27 × (4,000 + 16,000) ≈ £540,000 — from one backlog cleared once,
before counting the permanent throughput gain.
```

## Povezava s programskim inženirstvom

Dva prenosa. Prvi je očiten: programska oprema, ki pospeši diagnostične in terapevtske poti (triaža, ocenjevanje z UI, usmerjanje izvidov), se denarno ovrednoti prav po tem modelu — model pa pove, katero pot pospešiti: tisto z najstrmejšo krivuljo napredovanja, ne tisto z najdaljšo vrsto. Drugi je inženirsko zrcalo: **tudi napake napredujejo**. Hrošč, odkrit pri zasnovi, stane pogovor; v produkciji stane incident; krivulja stroškov „premika v levo“ (10–100× po fazah) je model napredovanja, poštena različica pa nosi isti pridržek — zgodnje odkritje je običajno stroškovno učinkovito, ne zastonj denar, ker imajo pregledi in testi resnične stroške in večina ujetih težav ne bi nikoli napredovala.

## Pasti

- **Predpostavka najslabšega napredovanja pri vseh** — uteževanje z verjetnostjo je razlika med analizo in zagovorništvom.
- **Pristranskost zaradi vodilnega časa**: zgodnejše odkritje bolezni brez spremembe izidov je videti kot korist, a ni; uveljavlja se zgodnejša *učinkovita intervencija*, ne le zgodnejše odkritje (glejte [ekonomiko presejanja](../ekonomika-presejanja/)).
- **Dvojno štetje** s trditvami o čakalnih seznamih in RTT, zgrajenimi na istem pospešku — ena izboljšava poti, en nabor koristi, dodeljen enkrat.

## Viri

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- NHS England, diabetic eye screening programme. <https://www.gov.uk/topic/population-screening-programmes/diabetic-eye>
