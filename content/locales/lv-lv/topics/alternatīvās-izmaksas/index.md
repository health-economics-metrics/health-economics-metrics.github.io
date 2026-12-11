# Alternatīvās izmaksas

Alternatīvās izmaksas ir labākās atmestās iespējas vērtība, no kuras atsakāties, kad piešķirat resursu. Veselības sistēmā ar fiksētu budžetu 1 miljona £ iztērēšana vienai lietai nozīmē, ka 1 miljona £ vērtu veselību *nesaražo* citur.

## Kāpēc tas ir svarīgi

Alternatīvās izmaksas ir dziļākā ideja veselības ekonomikā, un programmatūras inženieri to izlaiž visbiežāk. Veselības budžeti jebkurā gadā ir fiksēti, tāpēc jaunu tehnoloģiju nekad nefinansē no "papildu" naudas — tā kaut ko izspiež. Maksātāja patiesais jautājums nav "vai tas ir labi?", bet gan "vai tas ir labāk par to, ko par to pašu naudu pērk pašlaik?"

Tieši tāpēc vispār pastāv rentabilitātes sliekšņi: slieksnis ir novērtējums, cik daudz veselības nauda nopērk pašreizējās sistēmas robežā. Skatiet [gatavības maksāt sliekšņus](../gatavības-maksāt-sliekšņi/).

## Matemātika

Vienas formulas nav; alternatīvās izmaksas ir salīdzināšanas disciplīna:

```
Opportunity cost of choosing A = value of best forgone alternative B
Net gain from A = value(A) − value(B)
```

Empīriskais atskaites punkts: Claxton et al. (2015) aprēķināja, ka NHS robežā vienu QALY saražo par aptuveni **£13 000**. Tātad £13 000, kas iztērēti tehnoloģijai, kura dod mazāk par vienu QALY, padara tautu *mazāk* veselu, pat ja tehnoloģija "strādā".

## Izstrādāts piemērs

NHS tresta pārveides budžets var finansēt tikai vienu no šīm iespējām:

- **A variants**: e-maiņu plānošanas programmatūra — ietaupa £400 000 gadā aģentūru personāla izdevumos.
- **B variants**: izrakstīšanas koordinācijas programmatūra — ietaupa 2 000 gultasdienas gadā. Ar robežizmaksām aptuveni £150 par patiešām atbrīvotu gultasdienu tas ir £300 000 gadā, plus ātrāka ārstēšana gaidošajiem pacientiem.

Finansējot A, jāatsakās no B. A alternatīvās izmaksas ir B £300 000 un ieguvums pacientiem; A *neto* pamatojums ir tikai starpība, nevis A galvenie £400 000. Jebkurš biznesa pamatojums, kas priekšlikumu salīdzina ar "nedarīt neko", nevis ar labāko alternatīvu, tā vērtību pārspīlē.

## Saistība ar programmatūras inženieriju

Arī inženierijas jauda ir fiksēts budžets — ceļveža vietas, nevis mārciņas. Platformas komanda, kas finansē rīku A, kurš ietaupa inženieru stundas par £500 stundā, kamēr rīks B to pašu dod par £200 stundā, iznīcina jaudu tieši tāpat kā veselības sistēma, kas, finansējot £40 000 par QALY vērtas zāles, izspiež aprūpi par £13 000 par QALY. Disciplīna pārnesama tieši:

- Vienmēr nosauciet salīdzinājumu ("pret ko?").
- Vērtējiet inženieru laiku pēc tā, ko tas citādi saražotu, nevis tikai pēc algas.
- "Mums vēl ir atlikušs budžets" uztveriet kā analīzes sākumu, nevis beigas.

## Biežākās kļūdas

- **Salīdzināšana ar neko.** Pareizais salīdzinājums ir naudas nākamais labākais izlietojums, kas reti ir "nedarīt neko".
- **Pieņēmums, ka ietaupītajam laikam nav alternatīvo izmaksu.** Ietaupīts laiks ir vērtīgs tikai tad, ja to pārvirza kaut kam vērtīgam — skatiet [naudu atbrīvojošus un naudu neatbrīvojošus ietaupījumus](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/).
- **Izspiešanas ignorēšana.** "Budžets paplašināsies, lai ietilptu" nacionālā veselības dienestā gada laikā gandrīz nekad nav patiess.
- **Neievērošana, ar kādu metodi vērtē izspiestu resursu.** Tieši zaudētai produktivitātei — slimības, invaliditātes vai aizejoša darbinieka dēļ — skatiet [cilvēkkapitāla pieeju un berzes izmaksu metodi](../cilvēkkapitāla-pieeja-un-berzes-izmaksu-metode/), šīs idejas produktivitātes izmaksām specifisko versiju.

## Avoti

- Claxton K, et al. "Methods for the estimation of the NICE cost effectiveness threshold." Health Technology Assessment 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/opportunity-cost/>
