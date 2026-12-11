# Leto življenja, prilagojeno nezmožnosti (DALY)

DALY je eno izgubljeno leto zdravega življenja — zrcalo [QALY](../leto-življenja-prilagojeno-kakovosti/) na strani bremena. Kjer QALY štejejo *pridobljeno* zdravje, DALY štejejo zdravje, *izgubljeno* zaradi bolezni; intervencije se vrednotijo po **preprečenih** DALY.

## Zakaj je to pomembno

DALY je standard globalnega zdravja (WHO, študija o svetovnem bremenu bolezni in večina ministrstev za zdravje v državah z nizkimi in srednjimi dohodki načrtujejo v DALY). Če je vaša programska oprema namenjena mednarodnim zdravstvenim sistemom, donatorjem ali programom, usklajenim z WHO, so jezik vrednosti preprečeni DALY, ne pridobljeni QALY. Zgodovinsko merilo WHO-CHOICE: intervencija, ki prepreči DALY za manj kot 1× BDP na prebivalca, je „zelo stroškovno učinkovita“, za 1–3× BDP na prebivalca pa „stroškovno učinkovita“ (WHO danes togo uporabo teh razredov odsvetuje, v praksi pa so še vedno povsod).

## Matematika

```
DALY = YLL + YLD

YLL (years of life lost)         = deaths × standard life expectancy at age of death
YLD (years lived with disability) = prevalence × disability weight

disability weight ∈ [0, 1], 0 = full health, 1 = equivalent to death
(weights published by the Global Burden of Disease study)
```

## Praktični primer

Platforma za opominjanje na presejanje v neki regiji poveča zgodnje odkrivanje bolezni. Letno prepreči 10 prezgodnjih smrti (vsaka pomeni 20 izgubljenih let glede na standardno pričakovano življenjsko dobo) in 200 ljudem prepreči leto življenja s stanjem, katerega utež nezmožnosti je 0,2.

```
YLL averted = 10 × 20        = 200
YLD averted = 200 × 0.2      = 40
DALYs averted               = 240 per year
```

Če platforma stane 600.000 $/leto, je strošek na preprečeni DALY 600.000 / 240 = **2.500 $**. V državi z BDP na prebivalca 8.000 $ je to precej pod merilom 1× BDP — po WHO-CHOICE „zelo stroškovno učinkovito“.

## Povezava s programskim inženirstvom

- Digitalno zdravje, namenjeno financerjem globalnega zdravja (Gavi, Global Fund, nacionalni programi), naj vpliv izraža kot **strošek na preprečeni DALY** — to je metrika, v kateri ocenjevalci vlog že razmišljajo.
- DALY je tudi uporabna predloga *obračunavanja bremena* za inženirstvo: incidenti, nestabilne gradnje in trenje starih sistemov so „leta, preživeta z nezmožnostjo“ kodne baze — popis bremena, utežen po mučnem delu, pove, kje odprava kupi največ „zdravih inženirskih let“, tako kot tabele bremena bolezni usmerjajo porabo v zdravstvu.

## Pasti

- **Pridobljeni QALY ≠ preprečeni DALY številčno** — različne uteži, različne tablice umrljivosti, različne konvencije (DALY so zgodovinsko v sami meri uporabljali starostno uteževanje in diskontiranje). Ne pretvarjajte lahkomiselno.
- **Uporaba pragov iz večkratnikov BDP kot žiga** — WHO sam opozarja, da prezrejo proračune in oportunitetne stroške; glejte [pragove pripravljenosti za plačilo](../pragovi-pripravljenosti-za-plačilo/).
- **Uveljavljanje DALY v merilu populacije iz učinkovitosti na uporabnika** brez množenja s sprejetostjo in privrženostjo — glejte [doseg in enakost](../doseg-in-enakost/).

## Viri

- WHO indicator registry: DALYs. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/158>
- Bertram MY, et al. "Cost-effectiveness thresholds: pros and cons." (WHO) <https://pmc.ncbi.nlm.nih.gov/articles/PMC4339959/>
- Marseille E, et al. on GDP-based thresholds, Health Policy and Planning. <https://academic.oup.com/heapol/article/32/1/141/2555408>
