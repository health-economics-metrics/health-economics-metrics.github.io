# Donosnost naložbe (ROI)

ROI je razmerje med neto dobičkom in vloženim denarjem. To je metrika, ki si jo inženirstvo in finance že delijo — zdravstvena ekonomika doda disciplino, zaradi katere trditev o ROI zdrži preverjanje: navedeno perspektivo, primerjalnik, horizont in kategorije koristi.

## Zakaj je to pomembno

ROI je skupni jezik nosilcev proračunov in uporablja ga tudi javno zdravje: prelomni pregled Mastersa in sod. je ugotovil **mediani ROI 14,3 : 1** za javnozdravstvene intervencije (vsak funt širšemu gospodarstvu in zdravstvenemu sistemu vrne ~14 £) — številka, ki se pogosto uporablja za zagovor porabe za preventivo. A ta 14 : 1 je *družbeni podatek z dolgim horizontom*; ROI finančnega direktorja bolnišnice je s perspektive plačnika in za 1–3 leta. Večina prepirov o ROI so v resnici prepiri o nenavedeni perspektivi.

## Matematika

```
ROI = (Benefits − Costs) / Costs      (often × 100%)

Payback period = Costs / annual net benefit
```

Trditev o ROI je premalo določena brez štirih navedb:

1. **Perspektiva** — čigave koristi štejejo? (glejte [perspektivo analize](../perspektiva-analize/))
2. **Primerjalnik** — glede na katero alternativo? (glejte [oportunitetne stroške](../oportunitetni-stroški/))
3. **Horizont** — v kolikšnem času in ali [diskontirano](../diskontiranje-in-časovna-preferenca/)?
4. **Razred koristi** — sprošča denar, zmogljivost ali kvalitativno? (glejte [prihranke, ki sproščajo in ki ne sproščajo denarja](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/))

## Praktični primer

Sistem elektronskih urnikov, strošek 500.000 £ v 3 letih.

```
Cash-releasing:  agency shift reduction        £450,000
Capacity:        ward-manager admin time freed £600,000 (valued, not banked)
Qualitative:     staff satisfaction, safety    not monetized

Strict financial ROI  = (450,000 − 500,000)/500,000 = −10%
Economic ROI          = (1,050,000 − 500,000)/500,000 = +110%
```

Obe številki sta resnični. Dobavitelj, ki finančnemu direktorju, ki lahko vknjiži le 450 tisoč £, navaja „+110 % ROI“, bo izgubil zaupanje; predstavitev obeh, z oznakami, ga pridobi. Ista delitev zaščiti notranjega zagovornika, ko finance čez dve leti revidirajo koristi.

## Povezava s programskim inženirstvom

Vsak predlog orodja ima prosojnico z ROI; skoraj nobeden ne navede štirih parametrov. Najpogostejša napaka je mešanje kategorij: prirastki zmogljivosti (minute razvijalcev), predstavljeni kot finančni donos. ROI za UI oziroma platformo strukturirajte kot v praktičnem primeru zgoraj — gotovinska vrstica, vrstica zmogljivosti, kvalitativna vrstica — in na mehkih številkah dodajte [analizo občutljivosti](../analiza-občutljivosti/). Za preizkus resničnosti v izkazu poslovnega izida posebej za ROI iz UI glejte [donosnost naložb v UI](../donosnost-naložbe-v-ui/).

## Pasti

- **Pranje perspektive**: družbene koristi v desetletju, navedene nosilcu proračuna z 12-mesečnim horizontom.
- **Bruto namesto neto**: „vrne 3 milijone £“ ob porabi 2 milijonov £ je 50 % ROI, ne 300 %.
- **Maksimiranje razmerja**: drobni imenovalci dajo spektakularne ROI pri nepomembnih naložbah; portfelje razvrščajte po NPV ali [neto denarni koristi](../neto-denarna-korist/), ROI uporabite kot sito.
- **Brez revizije koristi**: napovedani ROI brez spremljanja [uresničevanja koristi](../uresničevanje-koristi/) je obljuba, ne rezultat.

## Viri

- Masters R, et al. "Return on investment of public health interventions: a systematic review." J Epidemiol Community Health 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
- HM Treasury Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
