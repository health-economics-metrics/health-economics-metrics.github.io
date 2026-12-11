# Digitālie galapunkti un biomarķieri

Digitālais biomarķieris ir objektīvs fizioloģisks vai uzvedības mērs, ko vāc ar sensoriem (gaitas ātrums no tālruņa, miegs no valkājamas ierīces, trīce no akselerometrijas). Digitālais galapunkts ir šāds mērs, kas paaugstināts par **pētījuma iznākumu** — to lieto ārstēšanas efekta pierādīšanai. Paaugstinājums no "datiem, ko izdod ierīce" uz "pierādījumu, ko pieņem regulators" iet pa noteiktām validācijas kāpnēm.

## Kāpēc tas ir svarīgi

Tradicionālie pētījumu galapunkti ir epizodiski (klīnikas vizītes reizi 3 mēnešos) un dārgi; digitālie ir nepārtraukti, ekoloģiski (reālā dzīve, nevis snieguma rādīšana klīnikā) un lēti uz novērojumu — tie var samazināt pētījumus, agrāk atklāt efektus un ļaut veikt decentralizētus pētījumus. Āķis ir validācija: pieņemtais ietvars (saskaņots ar FDA, trīs pīlāri) prasa **verifikāciju/analītisko validāciju** (sensors precīzi mēra fizisko lielumu), **klīnisko validāciju** (mērs atspoguļo klīnisko stāvokli, ko apgalvo) un pierādītu **nozīmīgu veselības aspektu** (pacientiem rūp, ko tas uztver). Galapunkts bez visiem trim ir telemetrija, nevis pierādījums.

## Matemātika

```
Analytical validation: agreement with reference (see wearable-validation.md —
                       MAPE, CCC, Bland-Altman)
Clinical validation:   correlation/discrimination against clinical anchors
                       (known-groups validity, responsiveness to change)
Endpoint economics:
  events detected per patient-year (continuous) vs per-visit sampling
  trial power: continuous measures cut sample size when between-visit
  variance dominates — N ∝ σ²/Δ², and σ² falls with dense sampling
```

## Izstrādāts piemērs

Parkinsona pētījumā apsver gaitas ātrumu no plaukstas locītavas sensora pretstatā ceturkšņa klīnikā vērtētiem punktiem:

```
Clinic endpoint:  4 measurements/patient/year, high day-to-day noise
Digital endpoint: ~200 passive measurements/patient/year

Variance of the annual-change estimate falls ~5× with dense sampling →
detectable effect size at fixed power improves ~√5 ≈ 2.2×, or
equivalently sample size shrinks ~40–60% for the same hypothesis.
At £25,000 per enrolled patient, cutting 200 patients ≈ £5M saved
per trial — the commercial case for the validation investment
(itself perhaps £1–2M) across a sponsor's pipeline.
```

## Saistība ar programmatūras inženieriju

Digitālie galapunkti ir datu inženierijas disciplīna klīniskās drēbēs: **izcelsme un versionēšana** (algoritma atjauninājumi pētījuma vidū apdraud salīdzināmību — [PCCP](../mi-regulatīvā-novērtēšana/) problēma pētījuma formā; fiksējiet versiju un validējiet pārejas); **trūkstošo datu dizains** (valkāšanas pārtraukumi nes informāciju, nav nejauši — skatiet [valkājamo ierīču validāciju](../valkājamo-ierīču-validācija/); imputācijas izvēles ir zinātniski apgalvojumi); un **malas/mākoņa sadalījuma lēmumi**, kas nosaka, kādu neapstrādātu signālu vēlāk vispār var atgūt. Komandas, kas mērījumu cauruli no pirmās dienas uztver kā regulētu programmatūru — testētu, versionētu, dokumentētu —, savu galapunktu ticamību nopērk lēti; validācijas pievienošana jau steigā uzbūvētai caurulei ir vieta, kur digitālo galapunktu programmas mirst.

## Biežākās kļūdas

- **Korelācija ar klīniku kā pilna validācija**: sakritība ar nepilnīgu klīnikas mēru pierāda mantojumu, nevis patiesību; validējiet pret nozīmīgo veselības aspektu.
- **Jauna galapunkta regulatīvais risks**: bezprecedenta galapunkts var būt zinātniski pārāks un tomēr nogremdēt pieteikumu — regulatorus iesaistiet agri (pastāv kvalifikācijas programmas).
- **Sensora un populācijas neatbilstība**: validēts uz jaunām veselām plaukstu locītavām, ieviests veciem pacientiem ar trīci un pigmentācijas atšķirībām, ko PPG nekad nav redzējis.
- **Pazīmju dreifs**: gaitas algoritma pārtrenēšana uz jauniem datiem klusi pārdefinē galapunktu pētījuma vidū.

## Avoti

- Coravos A, Khozin S, Mandl KD. "Developing and adopting safe and effective digital biomarkers to improve patient outcomes." npj Digital Medicine 2019. <https://www.nature.com/articles/s41746-019-0090-4>
- Digital Medicine Society (DiMe), digital endpoints resources. <https://dimesociety.org/>
