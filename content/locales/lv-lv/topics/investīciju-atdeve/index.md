# Investīciju atdeve (ROI)

ROI ir neto ieguvuma attiecība pret ieguldīto naudu. Tā ir metrika, ko inženierija un finanses jau dala — veselības ekonomika pievieno disciplīnu, kas liek ROI apgalvojumam izturēt pārbaudi: paziņota perspektīva, salīdzinājums, horizonts un ieguvumu kategorijas.

## Kāpēc tas ir svarīgi

ROI ir budžetu turētāju kopīgā valoda, un to lieto arī sabiedrības veselība: nozīmīgajā Masters et al. pārskatā sabiedrības veselības intervencēm atrada **mediāno ROI 14,3:1** (katrs £1 atnes ~£14 plašākai ekonomikai un veselības sistēmai) — skaitlis, ko plaši lieto, argumentējot par profilakses izdevumiem. Taču šie 14:1 ir *sabiedrības, ilga horizonta* skaitlis; slimnīcas finanšu direktora ROI ir maksātāja perspektīva un 1–3 gadi. Lielākā daļa ROI strīdu patiesībā ir nepaziņotas perspektīvas strīdi.

## Matemātika

```
ROI = (Benefits − Costs) / Costs      (often × 100%)

Payback period = Costs / annual net benefit
```

ROI apgalvojums nav pilnīgs bez četriem paziņojumiem:

1. **Perspektīva** — kā ieguvumus skaita? (skatiet [analīzes perspektīvu](../analīzes-perspektīva/))
2. **Salīdzinājums** — pret kādu alternatīvu? (skatiet [alternatīvās izmaksas](../alternatīvās-izmaksas/))
3. **Horizonts** — cik ilgā laikā, un vai [diskontēts](../diskontēšana-un-laika-preference/)?
4. **Ieguvuma klase** — naudu atbrīvojošs, jauda vai kvalitatīvs? (skatiet [naudu atbrīvojošus un neatbrīvojošus](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/))

## Izstrādāts piemērs

E-maiņu plānošanas sistēma, izmaksas £500 000 3 gados.

```
Cash-releasing:  agency shift reduction        £450,000
Capacity:        ward-manager admin time freed £600,000 (valued, not banked)
Qualitative:     staff satisfaction, safety    not monetized

Strict financial ROI  = (450,000 − 500,000)/500,000 = −10%
Economic ROI          = (1,050,000 − 500,000)/500,000 = +110%
```

Abi skaitļi ir patiesi. Piegādātājs, kas "+110% ROI" nosauc finanšu direktoram, kurš bankā var ielikt tikai £450 tūkst., zaudēs uzticību; abus pasniedzot ar etiķetēm, to iegūst. Tas pats sadalījums pasargā iekšējo aizstāvi, kad finanses pēc diviem gadiem revidē ieguvumus.

## Saistība ar programmatūras inženieriju

Katrā rīku priekšlikumā ir ROI slaids; gandrīz neviens nepaziņo četrus parametrus. Izplatītākā neveiksme ir kategoriju sajaukšana: jaudas ieguvumi (izstrādātāju minūtes), kas pasniegti kā finanšu atdeve. Strukturējiet MI/platformas ROI kā piemērā iepriekš — naudas rinda, jaudas rinda, kvalitatīvā rinda — un mīkstajiem skaitļiem pievienojiet [jutīguma analīzi](../jutīguma-analīze/). Par MI ROI realitātes pārbaudi peļņas un zaudējumu aprēķinā skatiet [MI investīciju atdevi](../mi-investīciju-atdeve/).

## Biežākās kļūdas

- **Perspektīvas atmazgāšana**: desmit gadu sabiedrības ieguvumi, nosaukti budžeta turētājam ar 12 mēnešu horizontu.
- **Bruto, nevis neto**: "atdod £3 milj." pie £2 milj. izdevumiem ir 50% ROI, nevis 300%.
- **Attiecības maksimizēšana**: sīki saucēji dod iespaidīgus ROI niecīgām investīcijām; portfeļus ranžējiet pēc NPV vai [neto monetārā ieguvuma](../neto-monetārais-ieguvums/), ROI lietojiet kā sietu.
- **Nav ieguvumu revīzijas**: prognozēts ROI bez [ieguvumu realizācijas](../ieguvumu-realizācija/) izsekošanas ir solījums, nevis rezultāts.

## Avoti

- Masters R, et al. "Return on investment of public health interventions: a systematic review." J Epidemiol Community Health 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
- HM Treasury Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
