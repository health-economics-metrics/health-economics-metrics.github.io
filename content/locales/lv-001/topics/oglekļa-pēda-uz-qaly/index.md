# Oglekļa pēda uz QALY

Ogleklis uz QALY ir efektivitātes attiecība — intervences oglekļa emisijas (vai novērstās emisijas), dalītas ar tās dotajiem QALY —, tieši analogs izmaksām par QALY, ļaujot intervences oglekļa efektivitāti vērtēt līdzās izmaksu efektivitātei. "Ogleklim koriģēts neto monetārais ieguvums" iet soli tālāk, oglekļa ietekmi izsakot naudā ar Apvienotās Karalistes Green Book oficiālajām ārpustirdzniecības oglekļa vērtībām un to ieskaitot standarta [neto monetārajā ieguvumā](../neto-monetārais-ieguvums/).

## Kāpēc tas ir svarīgi

NICE un NHS England tagad sagaida, ka līdzās izmaksām un QALY ņem vērā arī ietekmi uz vidi. NHS ir publiska neto nulles apņemšanās: tiešajām emisijām neto nulle līdz 2040. gadam un visai piegādes ķēdes pēdai — līdz 2045. gadam. NICE veselības tehnoloģiju novērtējumu rokasgrāmata (PMG36) vides ilgtspēju min kā jaunu apsvērumu tehnoloģiju novērtējumā. Digitālās veselības produktam tas nozīmē, ka ogleklis kļūst par vērtības pamatojuma ceturto balstu līdzās izmaksām, QALY un [dominancei uz efektivitātes robežas](../dominance-un-efektivitātes-robeža/) — neviena no tām neaizstājot, bet esot dimensijai, ko labi veidotam biznesa pamatojumam arvien biežāk jāziņo.

## Matemātika

```
Carbon per QALY = total_emissions_tonnes_co2e / total_qalys
  (a negative value means net emissions AVOIDED per QALY gained — a
  double win: better health and lower carbon)

Monetized carbon impact = emissions_tonnes_co2e × carbon_value_per_tonne
  (negative emissions × positive value = a negative cost, i.e. a benefit)

Carbon-adjusted NMB = net_monetary_benefit − monetized_carbon_impact
```

Tas izmaksu/QALY efektivitātes robežas ideju paplašina ar otru asi — ogleklis uz QALY —, tā pati "uzzīmē visas iespējas un redzi, kas dominēts" loģika kā [dominancē un efektivitātes robežā](../dominance-un-efektivitātes-robeža/), tikai piemērota ogleklim, nevis izmaksām.

## Izstrādāts piemērs

Telemedicīnas pakalpojums aizstāj klātienes vizītes, novēršot 5 000 braucienu ar automašīnu gadā, katrs aptuveni 8 kg CO2e — novērstas 40 tonnas CO2e, ko attēlo kā negatīvu emisiju skaitli (−40,0 tonnas) —, un dod 25 QALY gadā:

```
Carbon per QALY = −40.0 / 25.0 = −1.6 tonnes CO2e avoided per QALY gained
```

Lietojot Green Book ārpustirdzniecības oglekļa vērtību (ilustratīvs skaitlis, 2023. gada ārpustirdzniecības centrālā vērtība ≈ £269 par tonnu CO2e — Green Book oglekļa vērtības atjaunina katru gadu, pirms citēšanas reālā analīzē pārbaudiet no jauna):

```
Monetized carbon impact = −40.0 × £269 = −£10,760
```

−£10 760 "izmaksas" ir £10 760 ieguvums. Ja intervences atsevišķais neto monetārais ieguvums ir £500 000:

```
Carbon-adjusted NMB = £500,000 − (−£10,760) = £510,760
```

Oglekļa ietaupījums pamatojumu papildina, nevis mazina — dubulta uzvara, ko negatīvo emisiju attēlojumam jāizceļ.

## Saistība ar programmatūras inženieriju

Tā ir dzīva, aktuāla saskare ar MI/mākoņa ekonomiku: MI modeļa trenēšanas un darbināšanas skaitļošanas oglekļa pēda tagad ir reāla rinda NHS iepirkumā, jo NHS piegādātāju līgumiem virs noteiktiem sliekšņiem vajag oglekļa samazināšanas plānu. [Mākoņa vienības ekonomika](../mākoņa-vienības-ekonomika/) jau seko izmaksām par skaitļošanas izlaides vienību; ogleklis uz QALY ir dabisks paraugs nākotnes metrikai "oglekļa izmaksas par secinājumu", kas šo moduli un secinājumu vienības ekonomiku paplašinātu vides dimensijā, lai gan šādas metrikas vēl nav.

## Biežākās kļūdas

- **Spēlēšanās ar tvēruma robežām**: skaitot tikai tiešās (1. tvēruma) emisijas un izslēdzot piegādes ķēdes (3. tvēruma) emisijas, kas digitālās veselības produkta faktiskajā pēdā parasti ir lielākā daļa.
- **Novecojušas oglekļa vērtības lietošana**: Green Book ārpustirdzniecības oglekļa vērtības atjaunina katru gadu, tāpēc katrs citēts £/tonnas skaitlis jādatē, nevis jānosauc par pastāvīgu konstanti.
- **"Oglekļa efektīvs" uztveršana par "rentabla" aizstājēju**: zema oglekļa, mazvērtīga intervence joprojām ir slikts NHS resursu izlietojums. Ogleklis ir ceturtais balsts līdzās izmaksām un QALY, nevis neviena aizstājējs.

## Avoti

- NHS England, "Delivering a Net Zero National Health Service" (2020, updated 2022). <https://www.england.nhs.uk/greenernhs/publication/delivering-a-net-zero-national-health-service/>
- HM Treasury, The Green Book: Carbon Values supplementary guidance (updated annually; non-traded central value ≈ £269/tCO2e, 2023 — date any citation). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
