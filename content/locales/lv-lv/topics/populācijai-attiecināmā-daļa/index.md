# Populācijai attiecināmā daļa (PAF)

PAF ir slimības vai iznākuma sloga daļa populācijā, kas attiecināma uz konkrēta riska faktora iedarbību — daļa, kas pazustu, ja iedarbību pilnībā novērstu. Tā "šis riska faktors divkāršo jūsu izredzes" pārvērš populācijas līmeņa skaitlī, ap kuru pasūtītājs patiešām var plānot: cik gadījumu un cik izmaksu noteikta iedarbība ir patiešām vērts vajāt.

## Kāpēc tas ir svarīgi

Levins ieviesa PAF 1953. gadā, lai atbildētu uz šauru, konkrētu jautājumu: ja neviens nesmēķētu, cik daudz plaušu vēža pazustu? Tā pati aritmētika tagad nosaka nacionālās profilakses plānošanas apjomu visur — no tabakas un aptaukošanās stratēģijām līdz PVO Globālā slimību sloga pētījuma riska faktoru reitingiem —, jo relatīvais risks pats par sevi neko nesaka par ietekmi: riska faktors var divkāršot reta notikuma izredzes un tik tikko izkustināt populācijas slimību slogu vai tikai nedaudz paaugstināt bieža notikuma izredzes un tomēr veidot lielu gadījumu daļu. PAF ir tas, kas "riska faktors X ir bīstams" pārvērš par "riska faktora X novēršana gadā novērstu tik daudz gadījumu" — skaitli, ko profilakses programmas biznesa pamatojumam patiešām vajag. Par to, cik maksā rīkoties pēc šī skaitļa, kad tas jums ir, skatiet [profilakses ekonomiku](../profilakses-ekonomika/).

## Matemātika

```
PAF = prevalence_exposed × (relative_risk − 1) / (1 + prevalence_exposed × (relative_risk − 1))

prevalence_exposed = fraction of the population exposed to the risk factor (0–1)
relative_risk      = risk of the outcome in exposed vs. unexposed people (e.g. 2.5 = 2.5×)

Cases attributable = total_cases × PAF
```

PAF aug gan ar iedarbības izplatību, gan relatīvo risku — mēreni paaugstināts relatīvais risks (teiksim, 1,5 reizes), kas saistīts ar ļoti izplatītu iedarbību, var dot lielāku PAF nekā iespaidīgs relatīvais risks (teiksim, 5 reizes), kas saistīts ar retu. Tas ir viss iemesls, kāpēc tas pastāv kā atsevišķs skaitlis līdzās relatīvajam riskam.

## Izstrādāts piemērs

Riska faktors ir 30% populācijas (`prevalence_exposed = 0.3`) un iznākuma risku palielina 2,5 reizes (`relative_risk = 2.5`):

```
PAF = 0.3 × (2.5 − 1) / (1 + 0.3 × (2.5 − 1))
    = 0.3 × 1.5 / (1 + 0.3 × 1.5)
    = 0.45 / 1.45
    ≈ 0.3103 (31.0%)

With 1,000 cases/year in the population:
Cases attributable = 1,000 × 0.3103 ≈ 310 cases/year
```

Nedaudz mazāk par trešdaļu šī iznākuma gada sloga ir attiecināmi uz iedarbību — to pilnībā novēršot (teorētiskie griesti; neviena reāla intervence nesasniedz 100% iedarbības novēršanu), no 1 000 gadījumiem gadā novērstu aptuveni 310.

## Saistība ar programmatūras inženieriju

PAF ir epidemioloģiskā versija jautājumam "cik liela daļa no mūsu incidentu apjoma ir attiecināma uz šo vienu pamatcēloni?" — tādas pašas formas jautājums, ko komandas uzdod, mērot konkrētu izvietojumu vai atkarību klasi pret visiem produkcijas incidentiem, nevis uztverot katru incidentu kā vienlīdz vērtu tādai pašai labošanai. Pamatcēloņa kategorija, kas ir lielā daļā izvietojumu ar tikai mērenu relatīvo risku radīt incidentu, var apsteigt retu augsta relatīvā riska kategoriju jautājumā, kur vispirms tērēt inženierijas pūles — tieši PAF atziņa, pārtulkota.

## Biežākās kļūdas

- **PAF summēšana pa riska faktoriem**: vairāku faktoru PAF, kas ietekmē vienu iznākumu, nesummējas līdz 100% — kopā tie var to pārsniegt, jo faktori mijiedarbojas un dala cēloņu ceļus. Katru PAF uztveriet kā "ja novērstu tikai šo faktoru", nekad kā kopējā riska sadalījumu.
- **Relatīvā riska pārstādīšana starp populācijām**: vienā populācijā novērtēts relatīvais risks (atšķirīga bāzes iedarbības izplatība, citi jaucēji), piemērots citas populācijas iedarbības izplatībai, dod maldinošu PAF.
- **PAF jaukšana ar attiecināmo risku eksponētajiem**: PAF ir populācijas līmenī un atkarīgs no iedarbības izplatības; attiecināmais risks eksponētajiem ir individuāls un no tās neatkarīgs. Tie atbild uz dažādiem jautājumiem — neciējiet vienu, lai atbildētu uz otru.

## Avoti

- Levin ML. "The occurrence of lung cancer in man." Acta Unio Int Contra Cancrum. 1953;9(3):531-41.
- Rockhill B, Newman B, Weinberg C. "Use and misuse of population attributable fractions." Am J Public Health. 1998;88(1):15-9.
