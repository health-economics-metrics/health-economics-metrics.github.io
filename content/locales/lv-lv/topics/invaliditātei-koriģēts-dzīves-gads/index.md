# Invaliditātei koriģēts dzīves gads (DALY)

DALY ir viens zaudēts veselīgas dzīves gads — [QALY](../kvalitātei-koriģēts-dzīves-gads/) spoguļattēls sloga pusē. QALY skaita *iegūto* veselību, DALY — slimību dēļ *zaudēto*; intervences vērtē pēc **novērstajiem** DALY.

## Kāpēc tas ir svarīgi

DALY ir globālās veselības standarts (PVO, Globālā slimību sloga pētījums un lielākā daļa zemu un vidēju ienākumu valstu veselības ministriju plāno DALY). Ja jūsu programmatūra ir vērsta uz starptautiskām veselības sistēmām, donoriem vai PVO saskaņotām programmām, vērtības valoda ir novērstie DALY, nevis iegūtie QALY. PVO-CHOICE vēsturiskais atskaites punkts: intervence, kas novērš DALY par mazāk nekā 1× IKP uz iedzīvotāju, ir "ļoti rentabla", 1–3× IKP uz iedzīvotāju — "rentabla" (PVO tagad neiesaka šīs joslas lietot stingri, taču praksē tās joprojām ir visuresošas).

## Matemātika

```
DALY = YLL + YLD

YLL (years of life lost)         = deaths × standard life expectancy at age of death
YLD (years lived with disability) = prevalence × disability weight

disability weight ∈ [0, 1], 0 = full health, 1 = equivalent to death
(weights published by the Global Burden of Disease study)
```

## Izstrādāts piemērs

Skrīninga atgādinājumu platforma kādā reģionā uzlabo slimības agrīnu atklāšanu. Gadā tā novērš 10 priekšlaicīgas nāves (katra zaudē 20 gadus pret standarta dzīvildzi) un 200 cilvēkiem novērš gada dzīvošanu ar stāvokli, kura invaliditātes svars ir 0,2.

```
YLL averted = 10 × 20        = 200
YLD averted = 200 × 0.2      = 40
DALYs averted               = 240 per year
```

Ja platformas uzturēšana maksā $600 000 gadā, izmaksas par novērstu DALY ir 600 000 / 240 = **$2 500**. Valstī ar IKP uz iedzīvotāju $8 000 tas ir krietni zem 1× IKP atskaites punkta — PVO-CHOICE izpratnē "ļoti rentabli".

## Saistība ar programmatūras inženieriju

- Digitālajai veselībai, kas vērsta uz globālās veselības finansētājiem (Gavi, Globālais fonds, nacionālās programmas), ietekmi vajadzētu izteikt kā **izmaksas par novērstu DALY** — tā ir metrika, kurā grantu recenzenti jau domā.
- DALY ir arī noderīgs *sloga uzskaites* paraugs inženierijai: incidenti, nestabili būvējumi un mantotā berze ir kodu bāzes "gadi, kas nodzīvoti ar invaliditāti" — pēc smaguma svērts sloga uzskaitījums parāda, kur uzlabojumi nopērk visvairāk "veselīgu inženierijas gadu", tāpat kā GBD sloga tabulas virza veselības izdevumus.

## Biežākās kļūdas

- **Iegūtie QALY ≠ novērstie DALY skaitliski** — atšķirīgi svari, atšķirīgas dzīvildzes tabulas, atšķirīgas konvencijas (DALY vēsturiski mērā iekšēji izmantoja vecuma svērumu un diskontēšanu). Nepārrēķiniet pavirši.
- **IKP reizinājuma sliekšņu lietošana kā zīmoga** — pati PVO brīdina, ka tie ignorē budžetus un alternatīvās izmaksas; skatiet [gatavības maksāt sliekšņus](../gatavības-maksāt-sliekšņi/).
- **Populācijas mēroga DALY pieprasīšana no efekta uz vienu lietotāju**, nereizinot ar pievienošanos un līdzestību — skatiet [sasniedzamību un vienlīdzību](../sasniedzamība-un-vienlīdzība/).

## Avoti

- WHO indicator registry: DALYs. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/158>
- Bertram MY, et al. "Cost-effectiveness thresholds: pros and cons." (WHO) <https://pmc.ncbi.nlm.nih.gov/articles/PMC4339959/>
- Marseille E, et al. on GDP-based thresholds, Health Policy and Planning. <https://academic.oup.com/heapol/article/32/1/141/2555408>
