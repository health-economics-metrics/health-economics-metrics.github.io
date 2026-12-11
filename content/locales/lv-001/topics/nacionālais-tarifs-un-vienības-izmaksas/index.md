# Nacionālais tarifs un vienības izmaksas

NHS pakalpojumu sniedzējiem par darbībām maksā pēc likumos balstīta nacionālā cenrāža — vēsturiski National Tariff / Payment by Results, ko 2023. gada 1. aprīlī nomainīja **NHS apmaksas shēma (NHSPS)**. Aiz cenām stāv nacionāla vienības izmaksu infrastruktūra: **National Cost Collection (NCC)** un **PSSRU veselības un sociālās aprūpes vienības izmaksu** apkopojums.

## Kāpēc tas ir svarīgi

Tie ir katra ticama NHS biznesa pamatojuma saucēji. Kad apgalvo "ambulatora vizīte ir £160 vērta" vai "6. algu grupas māsas stunda maksā £31", šie skaitļi nāk no šīs infrastruktūras — un oficiālu, nevis izdomātu skaitļu lietošana ir tas, kas neatkarīgus novērtējumus padara salīdzināmus un finanšu komandas atsaucīgas. Piegādātājam tarifs nosaka arī *ienākumu* pusi: darbību, ko jūsu programmatūra iespējo (papildu pieņemšanas, aizpildītas gultas), vērtē pēc shēmas cenām.

## Matemātika

```
Tariff price per unit of activity (HRG-coded spell, outpatient attendance)
  = national average unit cost (from NCC) × Market Forces Factor (local adjustment)
  under NHSPS: blended fixed + variable ("aligned payment and incentive") elements

NCC unit cost = trust-reported total cost of an activity type / activity volume
                (built on Patient-Level Information and Costing Systems, PLICS)

PSSRU compendium: ~80 standard unit costs (GP consultation, nurse-hour by band,
ED attendance…) — the default source in UK economic evaluations.
```

## Izstrādāts piemērs

Jūsu programmatūra atbrīvo 1 stundu dienā 6. algu grupas māsas laika 250 darba dienu gadā:

```
PSSRU-based Band 6 cost incl. overheads ≈ £31/hour (check current edition)
Capacity value = 250 × £31 = £7,750/nurse/year (non-cash-releasing)
```

Cita iespēja — māsa dienā veic 2 papildu ambulatoras atkārtotas vizītes pa ~£160 shēmas vērtībā: 500 × £160 = **£80 000 gadā finansētas darbības** — desmitkārtīga atšķirība apgalvotajā vērtībā atkarībā no pārvirzīšanas, viss no oficiālām vienības izmaksām. Abi apgalvojumi ir auditējami, jo saucēji ir publicēti; tā ir visa jēga.

## Saistība ar programmatūras inženieriju

Šis ir **iekšējā cenrāža** modelis. Apvienotās Karalistes veselības ekonomika darbojas, jo katrs novērtējums lieto vienas un tās pašas publicētās vienības izmaksas; inženierijas organizācijām tā parasti nav, tāpēc katrs biznesa pamatojums izdomā savas inženiera stundas, incidenta vai izvietojuma izmaksas. Platformas komanda var publicēt tieši šādu grāmatu — pilnās izmaksas par inženiera stundu pa līmeņiem, par incidentu pa smagumu, par būvēšanas minūti — un prasīt to lietot visos priekšlikumos. Iekšējo norēķinu un izmaksu parādīšanas sistēmas atkārto arī zināmās tarifa neveiksmes: vidējo izmaksu cenas rada apjoma spēles, fiksētie maksājumi — nepietiekamu nodrošinājumu. NHSPS evolūcija no tīras darbību apmaksas uz jauktu fiksēto + mainīgo ir divdesmit gadu mācība par stimulu veidošanu iekšējo platformu cenām.

## Biežākās kļūdas

- **Novecojuši skaitļi**: NCC, PSSRU un NHSPS cenas atjaunina katru gadu — datējiet katru skaitli.
- **Tarifa cena ≠ izmaksas**: cenas ir nacionālie vidējie ar korekcijām; jūsu vietējās robežizmaksas atšķiras (skatiet [robežizmaksas un vidējās izmaksas](../robežizmaksas-un-vidējās-izmaksas/)).
- **Jaudas vērtēšana pēc tarifa bez mehānisma**, kā papildu darbību faktiski veikt un par to saņemt samaksu.

## Avoti

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
