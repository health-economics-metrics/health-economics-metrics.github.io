# Izmaksu minimizācijas analīze (CMA)

CMA salīdzina tikai izmaksas un izvēlas lētāko variantu — leģitīmi *tikai* tad, ja pierādīts, ka alternatīvu iznākumi ir ekvivalenti.

## Kāpēc tas ir svarīgi

CMA ir vienkāršākā un visvairāk ļaunprātīgi lietotā analīze. Visu darbu dara ekvivalences apgalvojums: ja iznākumi patiešām neatšķiras (biolīdzīgas zāles pret oriģinālu; divi piegādātāji vienam pakalpojumam ar vienu specifikāciju), tad izmaksas ir vienīgais jautājums un CMA ir pareiza. Stingrība ir ekvivalences *pierādīšanā* vispirms — parasti ar neinferioritātes pētījumu ar iepriekš noteiktu robežu —, un tieši šo soli pircēji parasti izlaiž.

## Matemātika

```
Given evidence that Effect_A ≈ Effect_B (within a pre-specified margin δ):
Choose min(Cost_A, Cost_B)

Costs measured from the same perspective, over the same horizon,
including switching/transition costs.
```

Ja ekvivalenci nevar pierādīt, CMA nav derīga — lietojiet [CEA](../izmaksu-efektivitātes-analīze/)/[CUA](../izmaksu-lietderības-analīze/).

## Izstrādāts piemērs

Trests izvēlas starp divām videokonsultāciju platformām. 3 mēnešu paralēls pilotprojekts rāda pabeigšanas rādītāju 94,1% pret 93,8%, pacientu apmierinātību 4,4 pret 4,4 — atšķirības iepriekš saskaņotās δ = 2 procentpunktu robežās. Iznākumi: ekvivalenti. Izmaksas 3 gados:

```
                     Platform A     Platform B
Licences             £360,000       £210,000
Integration          £80,000        £150,000
Training/support     £60,000        £90,000
Total                £500,000       £450,000
```

Platforma B uzvar ar £50 000 — *ieskaitot* augstākās integrācijas izmaksas. Bez pilotprojekta ekvivalences apgalvojums balstītos piegādātāja bukletos, un 1 punkta atšķirība pabeigšanā (≈ tūkstošiem neizdevušos konsultāciju gadā) aizēnotu £50 000.

## Saistība ar programmatūras inženieriju

CMA ir preču iepirkuma formālā forma: divi CI piegādātāji ar identiskiem SLO, divas objektu krātuves ar vienu noturības specifikāciju. Veselības ekonomikas mācība ir *darbību secība*: vispirms pierādiet ekvivalenci (salīdziniet ar savu darba slodzi, pilotējiet pret saviem SLO, robežu saskaņojot iepriekš), tad salīdziniet kopējās izmaksas, ieskaitot migrāciju. "Tie būtībā ir vienādi, B ir lētāks" bez pirmā soļa ir tas, kā organizācijas nopērk rīku, kas ir par 10% lētāks un par 40% sliktāks. Secinājums: kad piegādātājs argumentē ar cenu, lieciet viņam paust ekvivalenci — tā saista arī otrā virzienā.

## Biežākās kļūdas

- **Pieņemta ekvivalence** — noteicošais grēks; atšķirības pierādījumu trūkums nav ekvivalences pierādījums (nepietiekami jaudīgi pilotprojekti ekvivalenci "parāda" par velti).
- **Pārslēgšanās izmaksu izlaišana** — migrācija, pārmācīšana un paralēla darbība pieder izmaksu pusei.
- **Ekvivalence nepareizos iznākumos**: ekvivalenti mērītajā metrikā, atšķirīgi tajā, kas ir svarīga (pieejamība, astes latentums, datu izvešana).

## Avoti

- York Health Economics Consortium glossary: cost-minimization analysis. <https://yhec.co.uk/glossary/cost-minimisation-analysis/>
- Briggs AH, O'Brien BJ. "The death of cost-minimization analysis?" Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11288052/>
