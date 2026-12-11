# Doseg in enakost

RE-AIM — doseg, učinkovitost, sprejetje, izvedba, vzdrževanje — je standardni okvir za presojo *populacijskega* učinka intervencije. Njegova osrednja aritmetika: **vpliv na javno zdravje ≈ doseg × učinkovitost**. Digitalna orodja dodajo razsežnost enakosti: digitalna ločnica pomeni, da je doseg sistematično neenakomeren, digitalno usmerjeno izvajanje pa lahko poveča zdravstvene vrzeli, ki jih želi zapreti.

## Zakaj je to pomembno

Sistematični pregledi, ki RE-AIM uporabljajo na mHealth, najdejo dosleden vzorec: močen doseg in sprejetje, **šibki učinkovitost in vzdrževanje** — aplikacije se zlahka širijo in hitro zbledijo. Za nacionalno zdravstveno službo to pomeni, da je izdelek z impresivnim učinkom na uporabnika lahko slaba populacijska naložba in obratno: zmerno učinkovito orodje, ki doseže milijone, lahko proizvede več kot briljantno, ki doseže tisoče (glejte aritmetiko [HALE](../zdravju-prilagojena-pričakovana-življenjska-doba/)). Enakost ni stranska omejitev, temveč gonilo vrednosti: digitalna izključenost sledi starosti, prikrajšanosti, invalidnosti in jeziku — prav populacijam z največjim ozdravljivim bremenom —, zato ima mejni izključeni uporabnik pogosto *nadpovprečno* možno korist. Za formalno statistično mero zdravstvene neenakosti, povezane s socialno-ekonomskim položajem, glejte [indeks koncentracije](../indeks-koncentracije/).

## Matematika

```
Population impact ≈ reach × effectiveness
  reach         = participants / eligible population (see activation-and-uptake.md)
  effectiveness = real-world effect among participants (retention-weighted —
                  see retention-and-churn.md)

Equity-stratified version:
  impact_group_g = reach_g × effectiveness_g, reported per deprivation
  quintile / age band / language group
  equity gap = impact_top quintile − impact_bottom quintile

Distributional cost-effectiveness: apply equity weights to QALYs by
recipient group — a QALY to the worst-off counts more (an increasingly
mainstream HTA extension).
```

## Praktični primer

Digitalni program preprečevanja sladkorne bolezni, poročan na dva načina:

```
Aggregate: reach 12%, effect 0.02 QALYs/participant → 0.0024 QALYs/eligible person

Stratified (deprivation quintiles):
  Q1 (least deprived): reach 22%, effect 0.02 → 0.0044
  Q5 (most deprived):  reach 4%,  effect 0.025 → 0.0010

The programme delivers 4.4× more health to the least deprived —
while Q5's per-participant effect is HIGHER (more headroom). An
assisted-digital arm (phone coaching + community access) costing 20%
more per Q5 participant that lifts Q5 reach to 12% triples Q5 impact
and improves the aggregate — the equity investment IS the efficiency
investment here.
```

## Povezava s programskim inženirstvom

Doseg je v veliki meri inženirski izdelek: minimalne zahteve glede naprave in operacijskega sistema, predpostavke o pasovni širini, jezikovna podpora, skladnost z dostopnostjo (WCAG), ovire pri preverjanju identitete in distribucija le prek trgovin z aplikacijami vsaka zase izrežejo populacije iz imenovalca — običajno nevidno, ker se izključeni uporabniki v analitiki nikoli ne pojavijo. Inženirske prakse, ki premaknejo enakost: merite *imenovalec* (instrumentirajte upravičeno populacijo, ne le uporabnikov); predvidite zmogljivost za stare naprave in slabo povezljivost; poti s pomočjo (telefon, SMS, kiosk) dobavite kot tokove prvega razreda, ne kot kanale sramu; in vsako metriko na nadzorni plošči razslojite po razsežnostih enakosti — v nerazslojenem povprečju se skriva neenakost (isto opozorilo nosi [delež rabe GDS](../metrike-storitev-gds/)).

## Pasti

- **Učinkovitost, poročana na tistih, ki dokončajo, vpliv pa uveljavljan na populacijah** — člena dosega sta tiho izpuščena.
- **Enakost kot naknadna revizija** namesto vhoda v zasnovo; naknadno doseganje je precej dražje kot zasnova zanj.
- **Amnezija o vzdrževanju**: najšibkejša razsežnost RE-AIM v mHealth — trditve o vplivu čez časovni horizont dokazov.
- **Prihranki le z digitalnim kanalom**, ki stroške prevalijo na izključene uporabnike in osebje v prvi liniji (glejte [metrike storitev GDS](../metrike-storitev-gds/)).

## Viri

- RE-AIM framework. <https://re-aim.org/>
- RE-AIM systematic reviews of mHealth. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12358350/>
- CDC, PRISM/RE-AIM for equity planning. <https://www.cdc.gov/pcd/issues/2018/17_0271.htm>
