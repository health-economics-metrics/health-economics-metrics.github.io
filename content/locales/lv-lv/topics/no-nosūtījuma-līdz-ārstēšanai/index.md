# No nosūtījuma līdz ārstēšanai (RTT)

No nosūtījuma līdz ārstēšanai ir laiks, kas paiet no ģimenes ārsta nosūtījuma līdz konsultanta vadītas ārstēšanas sākumam. NHS konstitūcija nosaka standartu: **92% pacientu ārstēšanu sāk 18 nedēļu laikā**. RTT ir politiski redzamākā atsevišķā darbības metrika Anglijas NHS.

## Kāpēc tas ir svarīgi

Trestiem, kas neizpilda RTT mērķus, draud regulatora uzraudzība, iejaukšanās un reputācijas kaitējums; nacionālais gaidīšanas saraksts ir pirmās lappuses skaitlis. Katra nedēļa, ko pacients gaida, ir zaudēta veselība (gaidīšana sliktākā veselības stāvoklī — skatiet QALY matemātiku zemāk) un bieži iegūtas izmaksas (stāvokļi pasliktinās; skatiet [agrāku iejaukšanos](../agrāka-iejaukšanās/)). Programmatūra, kas ietaupa laiku jebkur ceļā no nosūtījuma līdz ārstēšanai — šķirošana, diagnostikas izpildes laiks, pieņemšanu jauda, plānošana —, tieši mīkstina standarta neizpildes darbības un finanšu sekas, tāpēc ietekme uz RTT NHS digitālajos biznesa pamatojumos ir pirmšķirīga ieguvuma rinda.

## Matemātika

```
RTT performance = patients treated within 18 weeks / total treated × 100
Waiting-time health cost per patient = wait duration × (utility_treated − utility_waiting)

Pathway view: RTT = Σ stage durations (referral triage → first appointment →
diagnostics → decision → treatment) — improve the longest queue, not the
busiest stage (see flow-metrics.md).
```

## Izstrādāts piemērs

Specialitāte gadā ārstē 5 000 ceļa pacientu; vidējā gaidīšana 24 nedēļas; gaidīšanas lietderība 0,68 pret ārstēta pacienta 0,80.

Digitālā šķirošana un "uzreiz uz izmeklējumu" protokoli noņem 5 nedēļas tīras rindas:

```
QALY gain = 5,000 × (5/52) × (0.80 − 0.68) = 57.7 QALYs/year
Monetized at £20,000–£30,000/QALY (see willingness-to-pay-thresholds.md):
  ≈ £1.15M–£1.73M/year of health value
```

— plus trests no 18 nedēļu standarta pārkāpšanas pāriet uz tā izpildi, kam ir pārvaldības vērtība, ko neviena izklājlapa pilnībā neaptver.

## Saistība ar programmatūras inženieriju

RTT ir **izpildes laika metrika daudzposmu rindā** — slimnīcas versija laikam no koda iesniegšanas līdz produkcijai (skatiet [DORA metrikas](../dora-metrikas/)). Uzlabošanas metode ir identiska: instrumentējiet katru posmu, atrodiet, kur uzkrājas kalendārais laiks (gandrīz vienmēr nodošanas un rindas, nevis klīniskais darbs), un noņemiet gaidīšanas stāvokļus. Tipiski programmatūras ieguvumi: e-šķirošana, kas nosūtījumus maršrutē stundās, nevis nedēļas partijās, diagnostikas rezultātu automātiska nosūtīšana, nevis atkārtotas vizītes, un automatizēti "uzreiz uz izmeklējumu" kritēriji. Uzlabojumu vērtējiet ar [kavējuma izmaksām](../kavējuma-izmaksas/), kas izteiktas QALY nedēļā.

## Biežākās kļūdas

- **Posma uzlabošana, kas nav ierobežojums** — saīsinot pirmās vizītes gaidīšanu, kamēr diagnostikas rindas aug, kopa vienkārši pārvietojas.
- **Spēlēšanās**: ceļa atiestatīšana un pulksteņa apturēšana var uzlabot ziņoto RTT, nevienu neārstējot ātrāk; revidējiet pamatā esošo sadalījumu.
- **Visa ceļa uzlabojuma piedēvēšana** vienam rīkam, kad vienlaikus ieviesa vairākas izmaiņas — attiecināšanai vajag salīdzinājumu.

## Avoti

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
