# Dominance un efektivitātes robeža

Variants ir **dominēts**, ja cits variants maksā mazāk *un* dod vairāk. **Efektivitātes robeža** ir tas, kas paliek pēc dominēto variantu izslēgšanas: izvēļu kopa, kurā, lai iegūtu vairāk, jāmaksā vairāk.

## Kāpēc tas ir svarīgi

Pirms jebkādām debatēm par sliekšņiem vai budžetiem veselības tehnoloģiju novērtējums vispirms izslēdz variantus, ko nevienam nekad nevajadzētu izvēlēties. Visu variantu atlikšana izmaksu un efekta plaknē un robežas novilkšana ir piecu minūšu vingrinājums, kas regulāri nogalina pusi no īsā saraksta. Inkrementālos salīdzinājumus ([ICER](../inkrementālā-izmaksu-efektivitātes-attiecība/)) pēc tam rēķina tikai *gar robežu*, katru variantu pret nākamo lētāko nedominēto — nekad pret "nedarīt neko", ja pastāv labāki starpvarianti.

## Matemātika

```
Strict dominance:   A dominates B if Cost_A ≤ Cost_B and Effect_A ≥ Effect_B
                    (with at least one strict inequality)

Extended dominance: B is ruled out if a mix of A and C achieves more effect
                    per pound — detected when ICERs decrease as you move up
                    the frontier. Valid frontier ICERs must be increasing.
```

Procedūra: sakārtojiet variantus pēc efekta; izņemiet stingri dominētos; aprēķiniet pāru ICER starp kaimiņiem; izņemiet jebkuru variantu, kura ICER pārsniedz nākamā efektīvāka varianta ICER (paplašinātā dominance); atkārtojiet, līdz ICER aug monotoni.

## Izstrādāts piemērs

Četri varianti neierašanās uz pierakstiem samazināšanai (efekts = gadā atgūtie pieraksti):

```
Option          Cost/yr    Recovered
Do nothing      £0         0
SMS reminders   £20,000    2,000
Phone calls     £120,000   2,200
SMS + AI triage £90,000    3,500
```

Telefona zvani ir **stingri dominēti** no SMS + MI šķirošanas (maksā vairāk, atgūst mazāk). Robeža: nekas → SMS → SMS + MI.

```
ICER(SMS vs nothing)   = 20,000 / 2,000  = £10 per appointment recovered
ICER(SMS+AI vs SMS)    = (90,000 − 20,000) / (3,500 − 2,000) = £46.67 per appointment
```

Augoši ICER → derīga robeža. Pie aptuveni £160 ietaupījuma par atgūtu slimnīcas pierakstu (skatiet [neierašanās rādītāju](../neierašanās-rādītājs/)) abi robežas soļi ir tā vērti; telefona banka priekšlikumam komitejā nekad nevajadzētu nonākt.

## Saistība ar programmatūras inženieriju

Uzzīmējiet to pašu grafiku jebkuram rīku lēmumam: gada izmaksas uz vienas ass, izmērītais iznākums (ietaupītas stundas, novērsti incidenti, iespējoti izvietojumi) uz otras. Punkti virs un pa kreisi no robežas tiek izslēgti, pirms kāds strīdas par budžetu. Tas piegādātāja izvēli pārformulē no funkciju kontrolsarakstu debatēm uz "jūs esat dominēts; sapulce beigusies". Tas arī atklāj izplatīto uzņēmuma modeli — pirkt visdārgāko variantu par niecīgu pieaugumu —, kas ir leģitīms tikai tad, ja inkrementālā cena par inkrementālu vienību ir tāda, ko organizācija apzināti maksātu.

## Biežākās kļūdas

- **Visa salīdzināšana ar bāzi**, nevis ar nākamo variantu uz robežas — tas glaimo dārgiem variantiem, noslēpjot lētākus gandrīz līdzvērtīgus.
- **Viendimensijas efekta punkti**, kas slēpj svarīgo; ja nozīme ir diviem iznākumiem, vai nu tos aizstāvami apvienojiet (skatiet [izmaksu-lietderības analīzi](../izmaksu-lietderības-analīze/)), vai parādiet divas robežas.
- **Aizmiršana par nenoteiktību**: varianti pie robežas [jutīguma analīzē](../jutīguma-analīze/) var apmainīties vietām.

## Avoti

- York Health Economics Consortium glossary: dominance. <https://yhec.co.uk/glossary/dominance/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
