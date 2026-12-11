# Návratnosť investície (ROI)

ROI je pomer čistého zisku k vloženým peniazom. Je to metrika, ktorú inžinierstvo a financie už zdieľajú — zdravotnícka ekonómia pridáva disciplínu, vďaka ktorej tvrdenie o ROI prežije preverenie: priznanú perspektívu, komparátor, horizont a kategórie prínosov.

## Prečo na tom záleží

ROI je lingua franca držiteľov rozpočtov a používa ju aj verejné zdravotníctvo: známy prehľad Masters et al. zistil **medián ROI 14,3:1** pre verejno-zdravotné intervencie (každá 1 £ vráti ~14 £ širšej ekonomike a zdravotnému systému) — číslo bežne používané na obhajobu výdavkov na prevenciu. No oných 14:1 je *spoločenský údaj s dlhým horizontom*; ROI finančného riaditeľa nemocnice je z perspektívy platiteľa a za 1–3 roky. Väčšina sporov o ROI sú v skutočnosti spory o nepriznanú perspektívu.

## Matematika

```
ROI = (Benefits − Costs) / Costs      (often × 100%)

Payback period = Costs / annual net benefit
```

Tvrdenie o ROI je neúplné bez štyroch údajov:

1. **Perspektíva** — čie prínosy sa počítajú? (pozri [perspektívu analýzy](../perspektíva-analýzy/))
2. **Komparátor** — oproti akej alternatíve? (pozri [náklady príležitosti](../náklady-príležitosti/))
3. **Horizont** — za aký čas a [diskontované](../diskontovanie-a-časová-preferencia/)?
4. **Trieda prínosu** — uvoľňujúci hotovosť, kapacitný alebo kvalitatívny? (pozri [hotovosť uvoľnenú a neuvoľnenú](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/))

## Riešený príklad

Systém elektronických rozpisov, náklady 500 000 £ za 3 roky.

```
Cash-releasing:  agency shift reduction        £450,000
Capacity:        ward-manager admin time freed £600,000 (valued, not banked)
Qualitative:     staff satisfaction, safety    not monetized

Strict financial ROI  = (450,000 − 500,000)/500,000 = −10%
Economic ROI          = (1,050,000 − 500,000)/500,000 = +110%
```

Obe čísla sú pravdivé. Dodávateľ, ktorý finančnému riaditeľovi, čo dokáže vybrať len 450 tis. £, cituje „ROI +110 %“, stratí dôveru; kto predloží obe označené čísla, ju získa. To isté rozdelenie chráni interného zástancu, keď financie o dva roky prínosy auditujú.

## Súvislosť so softvérovým inžinierstvom

Každý návrh nástroja má slajd o ROI; takmer žiadny neuvádza štyri parametre. Najčastejším zlyhaním je miešanie kategórií: kapacitné zisky (minúty vývojárov) predkladané ako finančný výnos. ROI pre AI/platformu štruktúrujte ako príklad vyššie — riadok hotovosti, riadok kapacity, kvalitatívny riadok — a na neisté čísla pridajte [analýzu citlivosti](../analýza-citlivosti/). Konkrétne o realite výsledovky pri ROI z AI pozri [návratnosť investície do AI](../návratnosť-investície-do-ai/).

## Úskalia

- **Pranie perspektívy**: spoločenské prínosy za desaťročie citované držiteľovi rozpočtu s horizontom 12 mesiacov.
- **Hrubé namiesto čistého**: „vráti 3 mil. £“ pri výdavku 2 mil. £ je ROI 50 %, nie 300 %.
- **Maximalizácia pomeru**: nepatrné menovatele dávajú pri triviálnych investíciách úžasné ROI; portfóliá zoraďujte podľa NPV alebo [čistého peňažného prínosu](../čistý-peňažný-prínos/), ROI používajte ako sito.
- **Žiadny audit prínosov**: prognóza ROI bez sledovania [realizácie prínosov](../realizácia-prínosov/) je sľub, nie výsledok.

## Zdroje

- Masters R, et al. "Return on investment of public health interventions: a systematic review." J Epidemiol Community Health 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
- HM Treasury Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
