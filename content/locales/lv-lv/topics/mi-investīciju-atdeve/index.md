# MI investīciju atdeve

MI ROI ir izmērāmā peļņas un zaudējumu atdeve, kas attiecināma uz MI iniciatīvām. Nomācošais atskaites punkts: MIT 2025. gada pētījums "GenAI Divide" konstatēja, ka, lai gan uzņēmumi GenAI ieguldījuši $30–40 mljrd., **~95% pilotprojektu neuzrādīja izmērāmu atdevi** — un veiksmīgajiem 5% bija atpazīstami paradumi.

## Kāpēc tas ir svarīgi

Veselības sistēmām MI pilotprojektu modelim ir nosaukums: **pilotīts** — NHS daudzsološu lietotņu kapsēta, ko piloto mūžīgi un nekad nepaplašina. MIT atklājumi tīri atbilst tam, ko veselības tehnoloģiju novērtējums jau zina: vērtības apgalvojumiem vajag iepriekš noteiktus galapunktus, attiecināšanai — salīdzinājumus, un "visiem šķiet, ka palīdz" nav ieguvumu rinda. Veiksmīgais mazākums MIT datos koncentrējās biroja aizmugures automatizācijā ar izsekojamu izmaksu bāzi, un **pirktie rīki izdevās ~67% gadījumu, bet pašu būvētie — apmēram trešdaļu tik bieži** — sākuma pieņēmumi, kas pieder katrā MI investīciju pamatojumā (skatiet [būvēt pret pirkt](../būvēt-pret-pirkt/)).

## Matemātika

```
AI ROI = (attributable benefit − total AI cost) / total AI cost

Total AI cost = licences/inference (see inference-unit-economics.md)
              + integration + data readiness + evaluation
              + workflow redesign + governance/assurance
              (the licence is typically the minority of the denominator)

Attributable benefit: measured against a baseline or control, classed
cash / capacity / quality per cash-releasing-vs-non-cash-releasing.md
```

## Izstrādāts piemērs

Slimnīcu grupa ievieš MI diviem lietojumiem:

```
Use case A — clinical-letter drafting (back office, trackable):
  baseline: outsourced transcription £380k/yr
  after:    transcription contract cancelled; clinician review time +£60k
  AI cost:  £120k/yr all-in
  ROI = (380k − 60k − 120k) / 120k ≈ 167% — cash-releasing, auditable ✓

Use case B — "AI copilot for clinicians" (broad, untracked):
  benefit claim: "saves time across 4,000 staff" — no baseline captured
  measured P&L effect: none demonstrable
  → the 95% bucket, regardless of whether it actually helps
```

Atšķirība nav MI kvalitātē — tā ir tajā, vai ieguvumam bija **bāze, atbildīgais un budžeta rinda** ([ieguvumu realizācija](../ieguvumu-realizācija/)).

## Saistība ar programmatūras inženieriju

HTA formas rokasgrāmata MI investīcijām: **pierādījumus būvējiet pa posmiem kā [NICE ESF līmeņos](../nice-pierādījumu-standartu-ietvars/)** — demonstrācijas līmeņa pierādījumi zema riska rīkiem, kontrolēti pilotprojekti pirms izdevumiem visā organizācijā, ar iepriekš reģistrētiem ieviešanas vārtiem ([DiGA](../vācijas-diga-ātrais-ceļš/) pagaidu iekļaušanas ar termiņu modelis); **izmaksu novēršanu skaitiet tā, kā veselības ekonomika skaita pieprasījuma novēršanu** — reāla tikai tad, kad kustas konkrēta budžeta rinda; un **pašu pilotprojektu cenojiet ar [EVPI](../pilnīgas-informācijas-sagaidāmā-vērtība/)** — pilotprojekts, kas nevar mainīt ieviešanas lēmumu, ir £0 vērts. Izstrādātāju rīku daļai skatiet [MI izstrādātāju produktivitāti](../mi-izstrādātāju-produktivitāte/).

## Biežākās kļūdas

- **Ieguvuma izkliede**: vērtība, kas plāni izsmērēta pa tūkstošiem lietotāju, pēc konstrukcijas nav izmērāma; izvēlieties lietojumus ar koncentrētu, izsekojamu bāzi.
- **Tikai licenču izmaksu rēķināšana**: integrācija, novērtēšana un darbplūsmas pārbūve parasti dominē patieso saucēju.
- **Attiecinājuma zādzība**: MI, kas ieviests līdzās procesa pārbūvei, apgalvo visu delta.
- **Nogremdēta pilotprojekta eskalācija**: neizdevušos pilotprojektu pagarināšana, jo apturēšana nozīmē atzīt neveiksmi — izbeigšanas datumam jābūt iepriekš saskaņotam.

## Avoti

- MIT Project NANDA "GenAI Divide" coverage. <https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/>
- MIT GenAI ROI findings summary. <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- MIT Technology Review, finding ROI on AI. <https://www.technologyreview.com/2025/10/28/1126693/finding-return-on-ai-investments-across-industries/>
