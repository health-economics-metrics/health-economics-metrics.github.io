# Kvalitātei koriģēts dzīves gads (QALY)

QALY ir viens dzīves gads pilnīgā veselībā. Tas apvieno, *cik ilgi* cilvēki dzīvo, ar to, *cik labi* viņi dzīvo, tā ka gads sliktā veselībā skaitās mazāk par vienu QALY — padarot pilnīgi atšķirīgas veselības intervences salīdzināmas vienā skalā.

## Kāpēc tas ir svarīgi

QALY ir veselības tehnoloģiju novērtējuma kopējā valūta. NICE (Anglija) veselības ieguvumus vērtē **£20 000–£30 000 par QALY**: intervenci, kas QALY pērk lētāk par šo slieksni, parasti iesaka; tādu, kas pērk dārgāk, parasti noraida. Ar šo vienu skaitli nacionālais veselības dienests salīdzina pretvēža zāles, gūžas locītavas protezēšanu un šķirošanas lietotni uz vienas ass. Ja jūsu programmatūra var ticami pretendēt uz QALY — novēršot stāvokļa pasliktināšanos, paātrinot ārstēšanu vai uzlabojot drošību —, varat tās veselības vērtību novērtēt tajā pašā valūtā kā pašu medicīnu.

## Matemātika

```
QALYs = Σ_i (duration_i × utility_i)

duration_i = years spent in health state i
utility_i  = quality weight of state i, anchored at 1 = perfect health, 0 = dead
             (negative values allowed for states worse than death)
```

Lietderības svarus iegūst no validētiem instrumentiem, visbiežāk [EQ-5D](../eq-5d/). QALY *ieguvums* no intervences ir starpība starp QALY plūsmām ar to un bez tās, [diskontēta](../diskontēšana-un-laika-preference/) ar 3,5% gadā NICE atsauces gadījumā.

## Izstrādāts piemērs

Pacients gaida sirds ārstēšanu stāvoklī ar lietderību 0,6. Ārstēšana viņa lietderību atjauno līdz 0,85.

- **Ārstēts tagad**: 1 gads pie 0,85 = 0,85 QALY šogad.
- **Ārstēts pēc 6 mēnešu kavēšanās**: 0,5 × 0,6 + 0,5 × 0,85 = 0,725 QALY.
- **QALY zudums uz pacientu kavēšanās dēļ**: 0,85 − 0,725 = **0,125 QALY**.

Naudā pēc NICE sliekšņa: 0,125 × £20 000–£30 000 = **£2 500–£3 750 zaudētas veselības vērtības uz pacientu par katriem 6 kavēšanās mēnešiem**. Ja programmatūra, kas paātrina ceļu, šo kavēšanos novērš 400 pacientiem gadā, veselības vērtība ir 50 QALY ≈ **£1,0–£1,5 miljoni gadā** — pirms jebkādu darbības ietaupījumu skaitīšanas.

## Saistība ar programmatūras inženieriju

- **Ātrāki ceļi = agrāki QALY.** Viss, kas saīsina [laiku no nosūtījuma līdz ārstēšanai](../no-nosūtījuma-līdz-ārstēšanai/), gaidīšanas laika lietderības zudumu pārvērš veselības ieguvumā, kā vērtēts iepriekš.
- **Drošība = saglabāti QALY.** Novērstas medikamentu kļūdas un neatpazītas diagnozes ir novērsti QALY zudumi.
- **QALY ir arī metrikas dizaina paraugs**: daudzuma × kvalitātes saliktenis, kur kvalitātes svarus iegūst no standartizēta instrumenta. "Kvalitātei koriģēts inženiera gads" (laiks × DevEx aptaujas svars) ir tā pati konstrukcija — skatiet [SPACE un DevEx](../space-un-devex/).
- Lai QALY biznesa pamatojumā pārvērstu naudā, izmantojiet [neto monetāro ieguvumu](../neto-monetārais-ieguvums/); lai pārvērstu lēmumā — [gatavības maksāt sliekšņus](../gatavības-maksāt-sliekšņi/).

## Biežākās kļūdas

- **Lietderības svaru izdomāšana.** Svariem jānāk no validētiem instrumentiem (EQ-5D) un publicētām vērtību kopām, nevis intuīcijas.
- **QALY pieprasīšana bez cēloņu ķēdes.** "Mūsu lietotne uzlabo labsajūtu" nav QALY apgalvojums; "novērš X nedēļas gaidīšanas stāvoklī ar lietderību 0,6" ir.
- **Dubulta uzskaite**: vienas un tās pašas novērstas pasliktināšanās QALY ieguvuma un izmaksu ietaupījuma pieprasīšana prasa rūpību, lai tie patiešām būtu atsevišķi.
- **Vienlīdzības aklie punkti**: QALY dzīves pagarināšanas gadu vērtē pēc sākotnējās lietderības, kas var nostādīt neizdevīgā stāvoklī cilvēkus ar invaliditāti — tāpēc ICER (ASV) ziņo arī evLYG (skatiet [iegūtos dzīves gadus](../iegūtie-dzīves-gadi/)).

## Avoti

- NICE glossary: QALY. <https://www.nice.org.uk/glossary?letter=q>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
