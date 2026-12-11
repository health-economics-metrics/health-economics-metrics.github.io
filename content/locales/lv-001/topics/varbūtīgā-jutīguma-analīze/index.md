# Varbūtīgā jutīguma analīze (PSA)

PSA katram nenoteiktam parametram piešķir varbūtību sadalījumu, tūkstošiem reižu vienlaikus izlozē visus (Montekarlo) un ziņo *varbūtību*, ka kāds variants ir labākā izvēle, nevis vienu punktveida novērtējumu.

## Kāpēc tas ir svarīgi

NICE atsauces gadījums PSA *prasa*. Deterministiskā analīze atbild uz jautājumu "ja nu viena ieeja ir nepareiza?"; PSA atbild uz jautājumu "ņemot vērā visu, ko vienlaikus nezinām, cik varbūtīgi ir, ka pieņemam pareizo lēmumu?" Tās raksturīgais rezultāts, **rentabilitātes pieņemamības līkne (CEAC)**, attēlo varbūtību, ka variants ir rentabls, atkarībā no gatavības maksāt sliekšņa — pārvēršot "ICER ir £24 000 par QALY" par "ar 78% varbūtību šī ir pareizā izvēle pie £30 000 par QALY".

## Matemātika

```
For each of N draws (N ≈ 10,000):
  sample every parameter θ from its distribution
    (costs ~ Gamma, probabilities ~ Beta, utilities ~ Beta, effects ~ Normal/logNormal)
  compute NMB_j(θ) = λ × Effect_j(θ) − Cost_j(θ) for each option j

CEAC_j(λ) = fraction of draws in which option j has the highest NMB at threshold λ
```

NMB skatiet [neto monetāro ieguvumu](../neto-monetārais-ieguvums/), λ — [gatavības maksāt sliekšņus](../gatavības-maksāt-sliekšņi/).

## Izstrādāts piemērs

Platformas migrācijas biznesa pamatojums. Trīs nenoteiktas ieejas:

```
Migration cost      ~ Gamma,  mean £800k, sd £200k
Annual benefit      ~ Normal, mean £350k, sd £150k
Benefit duration    ~ Uniform, 3–6 years
```

Katrai no 10 000 izlozēm aprēķina neto ieguvumu = ilgums × gada vērtība − izmaksas (diskontēšana skaidrības labad izlaista). Ilustratīvi rezultāti:

```
Mean net benefit:      £775k
Probability net > 0:   0.86
5th–95th percentile:  −£180k … +£1.9M
```

Punktveida novērtējums teica "acīmredzami jā". PSA saka "86% jā, ar reālu asti, kurā zaudējam vairāk nekā £180 tūkst." — tieši tas, kas portfeļa īpašniekam patiešām vajadzīgs, un tas arī novērtē, vai vispirms vērts veikt izpētes sprintu (skatiet [EVPI](../pilnīgas-informācijas-sagaidāmā-vērtība/)).

## Saistība ar programmatūras inženieriju

Inženieri jau uzticas Montekarlo piegādes prognozēšanā (caurlaides izlase pārspēj punktveida novērtējumus). Paplašiniet to pašu mehānismu uz naudu: sadalījumi ieviešanai, ietaupītajam laikam un algām, un tad ziņojiet "varbūtība, ka šī platformas investīcija ir neto pozitīva", nevis viltus precizitātes ROI. CEAC stila līkne — varbūtība būt labākajam variantam kā funkcija no tā, cik organizācija vērtē inženiera stundu — finansēšanas komitejai ir patiešām labāks artefakts nekā jebkurš viens skaitlis.

## Biežākās kļūdas

- **Atkritumu sadalījumi**: PSA ar izdomātām standartnovirzēm ir deterministiska analīze baltā halātā. Izkliedes balstiet datos vai strukturētā ekspertu aptaujā.
- **Korelācijas ignorēšana** starp parametriem (augsta ieviešana parasti korelē ar lielu ietaupīto laiku); neatkarīga izlase par zemu novērtē astes risku.
- **Tikai simulācijas vidējā ziņošana** — visa jēga ir sadalījumā un lēmuma varbūtībā.

## Avoti

- Fenwick E, Claxton K, Sculpher M. "Representing uncertainty: the role of cost-effectiveness acceptability curves." Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11316594/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
