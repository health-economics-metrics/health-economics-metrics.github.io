# EQ-5D

EQ-5D ir EuroQol grupas standartizēta anketa ar veselību saistītās dzīves kvalitātes mērīšanai. Šis instruments rada lietderības svarus lielākajā daļā [QALY](../kvalitātei-koriģēts-dzīves-gads/) aprēķinu — NICE atsauces gadījums to nosauc par vēlamo mēru pieaugušajiem.

## Kāpēc tas ir svarīgi

Jebkuram digitālās veselības produktam, kas vēlas pretendēt uz QALY, vajag lietderības no validēta instrumenta, un EQ-5D ir noklusējums Apvienotajā Karalistē un lielā daļā Eiropas. Tas ir pietiekami īss, lai to iegultu lietotnē (5 jautājumi + vizuālā skala), tātad programmatūras produkti var vākt HTA līmeņa iznākumu datus kā parastas lietošanas blakusefektu — strukturāla priekšrocība pār zālēm, kurām vajag atsevišķus pētījumus.

## Matemātika

EQ-5D-5L uzdod vienu jautājumu katrā no **5 dimensijām** — mobilitāte, pašaprūpe, ikdienas aktivitātes, sāpes vai diskomforts, trauksme vai depresija —, uz katru atbildot **5 līmeņos** (nav problēmu … ārkārtīgas problēmas), plus vizuālā analogā skala 0–100 (EQ VAS).

```
Health state = 5-digit profile, e.g. "21221"
Utility index = value_set(profile)

The value set is country-specific, derived from time-trade-off /
discrete-choice surveys of the general public. Anchors: 1 = full health,
0 = dead; states worse than death are negative (UK 3L set floor: −0.594).
```

Pēc tam QALY aritmētika notiek kā `duration × utility`.

## Izstrādāts piemērs

Skeleta un muskuļu rehabilitācijas lietotne mēra EQ-5D-5L reģistrācijā un pēc 6 mēnešiem 1 000 lietotājiem, kas kursu pabeidz.

```
Mean utility at baseline:  0.62
Mean utility at 6 months:  0.71
Gain sustained (assume) 1 year: (0.71 − 0.62) × 1.0 = 0.09 QALYs per user
```

Pret kontroles grupas izmaiņu 0,03 (dabiska atveseļošanās) attiecināmais ieguvums ir 0,06 QALY uz lietotāju. Naudā pie £20 000–£30 000 par QALY: **£1 200–£1 800 veselības vērtības uz pabeigušo lietotāju** — skaitlis, kas noenkuro lietotnes cenas sarunas ar maksātāju. (Minimālās klīniski nozīmīgās atšķirības EQ-5D indeksam parasti ir 0,03–0,08 robežās, tāpēc 0,06 ir ticami, taču tam jāiztur salīdzinājums ar kontroli; skatiet [pacientu ziņotos iznākumus](../pacientu-ziņotie-iznākumi/).)

## Saistība ar programmatūras inženieriju

- **Instrumentējiet to.** EQ-5D reģistrācijā un turpmākos intervālos ir daži saskarnes ekrāni; atdeve ir HTA līmeņa pierādījumi. Saņemiet licenci no EuroQol (obligāta, dažiem lietojumiem bezmaksas).
- **Lietojiet pareizo vērtību kopu** ieviešanas valstij — vienas un tās pašas atbildes Apvienotajā Karalistē, Vācijā un Japānā novērtē atšķirīgi.
- **Dizaina mācība**: EQ-5D parāda, kā neliela standartizēta aptauja un publicēta punktu funkcija dod salīdzināmu vienotu indeksu. Tāds pats modelis der jebkuram ticamam izstrādātāja pieredzes indeksam — standartizēts instruments, publicēti svari, nevis improvizētas sajūtas. Skatiet [SPACE un DevEx](../space-un-devex/).

## Biežākās kļūdas

- **Pirms/pēc bez salīdzinājuma** — regresija uz vidējo un dabiska atveseļošanās uzpūš naivos ieguvumus.
- **Izdzīvojušo nobīde**: mērīti tikai iesaistītie lietotāji (skatiet [noturēšanu un aiziešanu](../noturēšana-un-aiziešana/)).
- **3L un 5L versiju vai vērtību kopu jaukšana** starp pētījumiem — sistemātiski atšķirīgi skaitļi.
- **Griestu efekti** viegli skartās populācijās: daudzi lietotāji sākumā ir tuvu 1,0, neatstājot vietu ieguvuma pierādīšanai.
- **Vērtību kopas uztveršana par pašpamatotu**: vērtību kopas lietderības skaitļi paši ir iegūti no sabiedrības ar laika maiņas (vai līdzīgām izvēlēs balstītām) aptaujām — skatiet [laika maiņas (TTO) lietderības noskaidrošanu](../laika-maiņas-tto-lietderības-noskaidrošana/).

## Avoti

- EuroQol: EQ-5D-5L. <https://euroqol.org/information-and-support/euroqol-instruments/eq-5d-5l/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
