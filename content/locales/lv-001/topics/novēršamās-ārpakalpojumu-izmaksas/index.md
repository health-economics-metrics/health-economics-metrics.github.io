# Novēršamās ārpakalpojumu izmaksas

Kad trests ar iekšējo jaudu nevar izpildīt mērķus, tas jaudu pērk par paaugstinātām likmēm: savam personālam brīvdienu virsstundas vai procedūras privātiem sniedzējiem ārpakalpojumā. Jaudu atbrīvojošas programmatūras ekonomiskā vērtība ietver šī paaugstinātās likmes darba **novēršamās izmaksas**.

## Kāpēc tas ir svarīgi

Plānveida aprūpes atjaunošanas spiedienā tresti regulāri maksā privātā sektora tirgus cenas (bieži 1,2–1,5 reizes virs NHS shēmas cenas) vai paaugstinātas gaidīšanas saraksta iniciatīvas likmes saviem konsultantiem par brīvdienu sarakstiem. Atšķirībā no parastiem jaudas apgalvojumiem novērsts ārpakalpojums ir **naudu atbrīvojošs**: rēķins privātajam sniedzējam patiešām netiek izrakstīts. Tāpēc tā ir viena no spēcīgākajām ieguvumu rindām programmatūrai, kas palielina iekšējo caurlaidi — un viena no visvieglāk pierādāmajām, jo ārpakalpojumu izdevumi jau ir redzama budžeta rinda.

## Matemātika

```
Avoidable outsourcing cost = activity moved in-house × (outsourced unit price
                             − internal marginal cost per case)

Internal marginal cost: consumables + variable staffing for the extra activity
— the fixed estate is already paid for (see marginal-vs-average-cost.md).
```

Apgalvojumam vajag, lai atbrīvotā iekšējā jauda darbību patiešām uzņemtu: operāciju zāļu sesijām, gultām un personālam jābūt pieejamiem (noteicošais ierobežojums valda — atkal ierobežojumu teorija).

## Izstrādāts piemērs

Trests gadā ārpakalpojumā nodod 800 kataraktas procedūras pa £900: £720 000 gadā ārējo izdevumu, pretstatā shēmas cenai ~£750.

Operāciju zāļu plānošanas programmatūra (saraksta optimizācija, atcelšanu radīto caurumu aizpildīšana, apmaiņas laika izsekošana) iekšējo zāļu izmantojumu palielina tiktāl, ka var atgriezt 500 procedūras:

```
Internal marginal cost per case ≈ £350 (consumables + sessional staffing)
Saving = 500 × (900 − 350) = £275,000/year — cash-releasing
Remaining outsourcing: 300 × £900 = £270,000 (was £720,000)
```

Programmatūras izmaksas £90 000 gadā → neto ≈ **+£185 000 gadā bankā ieliekamas naudas**, plus iekšējās kvalitātes un apmācības ieguvumi, darbu paturot pašu iekšienē.

## Saistība ar programmatūras inženieriju

Tiešais analogs ir **līgumdarbinieku un konsultāciju piemaksa**: kad iekšējā inženierijas jauda nevar izpildīt saistības, organizācijas ārējo jaudu pērk par 1,5–3 reizēm augstāku likmi nekā pilnās iekšējās. Platformas un produktivitātes investīcijām, kas palielina iekšējo caurlaidi, novērstos līgumdarbinieku izdevumus vajadzētu pieprasīt tieši kā iepriekš — ārējā dienas likme mīnus iekšējās robežizmaksas, reiz atgrieztais darbs —, jo tā ir viena no nedaudzajām patiešām naudu atbrīvojošajām rindām izstrādātāju produktivitātes pamatojumā. Tā pati atruna: iekšējai jaudai patiešām jāpastāv un jābūt ieplānotai atgrieztajam darbam, citādi apgalvojums ir fikcija.

## Biežākās kļūdas

- **Atgriešanas pieprasīšana bez pilnas jaudas ķēdes** — ķirurgi atbrīvoti, bet nav zāļu laiku (vai inženieri atbrīvoti, bet nav produktu pārvaldības jaudas) neatgriež neko.
- **Ārpakalpojuma cenas salīdzināšana ar iekšējām vidējām izmaksām**, nevis robežizmaksām — dīvainā kārtā ietaupījumu novērtē par zemu; fiksētās izmaksas rit tāpat.
- **Kvalitātes un sarežģītības asimetrija**: ārpakalpojumā nodotie gadījumi bieži ir vienkāršie; tos atgriežot, mainās iekšējais gadījumu sastāvs un vienības izmaksas.

## Avoti

- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
