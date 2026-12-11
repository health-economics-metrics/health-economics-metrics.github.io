# Atkārtotas hospitalizācijas rādītājs

30 dienu atkārtotas hospitalizācijas rādītājs ir to izrakstīto pacientu procentuālā daļa, kas 30 dienu laikā atgriežas neatliekamā kārtā. Tā ir veselības sistēmas kanoniskā *izrakstīšanas kvalitātes* metrika — un tai ir tiešas finansiālas sankcijas.

## Kāpēc tas ir svarīgi

Atkārtota hospitalizācija nozīmē, ka pirmā izrakstīšana nenoturējās: priekšlaicīga izrakstīšana, neizdevusies medikamentu nodošana, nav kontroles vizītes vai trūkst sociālā atbalsta. Maksātāji to skaidri soda — ASV Slimnīcu atkārtotas hospitalizācijas samazināšanas programma atskaita līdz 3% no slimnīcas Medicare maksājumiem; NHS vēsturiski nav maksājis par novēršamām 30 dienu neatliekamām atkārtotām hospitalizācijām. Tāpēc atkārtotas hospitalizācijas novēršana ir viena no nedaudzajām ieguvumu kategorijām, kas pakalpojuma sniedzējam ir *tieši* naudiski svarīga, ne tikai jaudai.

## Matemātika

```
Readmission rate = emergency readmissions within 30 days / index discharges × 100

Risk-standardized comparisons adjust for case mix; penalty programmes
compare observed vs expected for like hospitals.

Value of avoidance = avoided readmissions × (cost per readmission spell
                     + penalty exposure per readmission)
```

## Izstrādāts piemērs

Sirds mazspējas izrakstīšanas atbalsta lietotne (simptomu izsekošana, svara brīdinājumi, zāļu atgādinājumi, māsas eskalācija): 2 000 izrakstīšanu gadā, bāzes atkārtotas hospitalizācijas rādītājs 18%, pētījums ar lietotni rāda 14%.

```
Avoided readmissions = 2,000 × (0.18 − 0.14) = 80/year
Cost per readmission spell ≈ £3,500 → £280,000/year avoided treatment cost
Plus penalty/non-payment exposure on those spells.
App cost: 2,000 × £60 = £120,000/year

Net ≈ +£160,000/year, before any QALY claim for avoided deterioration.
```

Aizstāvamais skaitlis ir 4 procentpunktu efekts: tam jānāk no kontrolēta salīdzinājuma, jo atkārtotas hospitalizācijas rādītāji svārstās ar gadījumu sastāvu un sezonu.

## Saistība ar programmatūras inženieriju

Atkārtota hospitalizācija ir veselības sistēmas **izmaiņu neveiksmes rādītājs** (skatiet [DORA metrikas](../dora-metrikas/)): darbs, kas "piegādāts" un 30 dienu laikā atsitās atpakaļ. Analoģijas ir dziļas — no jauna atvērti pieteikumi un regresijas incidenti liecina par sliktu "izrakstīšanas kvalitāti" (vāja pārbaude, priekšlaicīga slēgšana, trūkstoša nodošanas dokumentācija); sankciju stila uzskaite (maksā labotāja komanda, nevis saņēmēja) maina uzvedību; un abas jomas guva vienu mācību: neapstrādātas caurlaides spiešana (ātrāka izrakstīšana, ātrāka piegāde), neieguldot nodošanā, vienkārši pārvērš redzamas rindas neredzamā pārdarīšanā. "30 dienu atkārtotas atvēršanas rādītājs" pieder jebkuras komandas informācijas panelim, kas svin cikla laiku.

## Biežākās kļūdas

- **Spēlēšanās ar pārklasificēšanu**: atkārtotas hospitalizācijas, kodētas kā novērošanas uzturēšanās vai jauni stāvokļi; revidējiet definīciju.
- **Visi cēloņi pret saistītiem cēloņiem**: 30 dienu visu cēloņu rādītājs ietver patiesi nesaistītus notikumus; sankcijas parasti lieto visus cēloņus tieši tāpēc, ka "saistīts" ir manipulējams.
- **Gadījumu sastāva aklums**: slimnīca, kas apkalpo slimākas, nabadzīgākas populācijas, atkārtoti hospitalizē vairāk iemeslu dēļ, ko neviena lietotne neatrisina — pirms salīdzināšanas koriģējiet pēc riska.

## Avoti

- CMS, Hospital Readmissions Reduction Program. <https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/hospital-readmissions-reduction-program-hrrp>
- NHS Digital, emergency readmissions statistics. <https://digital.nhs.uk/data-and-information/publications/statistical/compendium-emergency-readmissions>
