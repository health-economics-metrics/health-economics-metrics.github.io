# Izmaksu-seku analīze (CCA)

CCA uzrāda izmaksas līdzās **visu iznākumu nesadalītai tabulai** — klīniskiem, darbības, pieredzes —, nesabrūvējot tos vienā attiecībā vai punktu skaitā. Lēmuma pieņēmējs kompromisus nosver skaidri.

## Kāpēc tas ir svarīgi

CCA ir NICE **vēlamais ekonomiskais formāts lielākajai daļai digitālās veselības tehnoloģiju** saskaņā ar Pierādījumu standartu ietvaru. Digitālie produkti rada neviendabīgus efektus (ietaupīts laiks, apmierinātība, neierašanās samazinājums, mazi klīniski ieguvumi), kas pretojas godīgai apkopošanai vienā QALY skaitlī. Tā vietā, lai uzspiestu trauslu salikteni, CCA parāda visu virsgrāmatu. Lielākajai daļai programmatūras biznesa pamatojumu tā ir gan godīgākā, gan pārliecinošākā forma, jo katra ieinteresētā puse atrod savai lēmumam būtisko rindu.

## Matemātika

Apkopošanas formulas apzināti nav. Rezultāts ir tabula:

```
                          Intervention   Comparator   Difference
Costs (annual)            £X             £Y           ΔC
Outcome 1 (natural units) …              …            Δ1
Outcome 2                 …              …            Δ2
Qualitative outcomes      described, not scored
```

Katra rinda saglabā savas vienības. Likumi: katra seka noteikta iepriekš (bez ogu lasīšanas pēc rezultātiem); visur viena [perspektīva](../analīzes-perspektīva/) un [horizonts](../laika-horizonts/); nenoteiktība katrai rindai.

## Izstrādāts piemērs

Digitāla pirmsoperācijas novērtēšanas platforma pret telefonisku procesu, gadā, vienā trestā:

```
                              Digital      Phone       Difference
Running cost                  £180,000     £95,000     +£85,000
Nurse hours on assessments    6,200        11,800      −5,600 hrs
On-day surgery cancellations  92           174         −82
Patient satisfaction (CSAT)   4.5/5        3.9/5       +0.6
Assessments lost/incomplete   1.2%         4.8%        −3.6 pp
```

Nav viena punktu skaita — bet lēmumu ir viegli pārdomāt: £85 000 nopērk 5 600 māsu stundas (≈ £15 stundā, krietni zem jebkurām personāla izmaksām), 82 novērstas atcelšanas (katra izšķiež operāciju zāles vietu aptuveni £1 200 vērtībā) un labāku pieredzi. Komiteja var arī precīzi redzēt, ko *nesaņem*: nav apgalvota QALY vai mirstības efekta.

## Saistība ar programmatūras inženieriju

CCA ir formālā versija līdzsvarotajai rezultātu kartei, ko labs platformas priekšlikums jau lieto: izmaksas līdzās DORA metrikām, DevEx vērtējumiem, incidentu skaitam — neapkopotas. Veselības ekonomikas disciplīna, ko pievienot: **iepriekš nosakiet rindas** (pirms pilotprojekta izlemiet, kas skaitās, lai nevarētu klusi nomest metriku, kas pasliktinājās) un **parādiet nelabvēlīgās rindas** — CCA tikai ar labām ziņām ir mārketings. Lietojiet CCA, kad aizstāvama salikteņa nav, kas izstrādātāju rīkiem ir gandrīz vienmēr.

## Biežākās kļūdas

- **Izvēlētas sekas** — formāta integritāte balstās iepriekšējā noteikšanā.
- **Kontrabandēta apkopošana**: krāsu kodi vai "kopējie punkti" atkal ievieš patvaļīgos svarus, no kuriem CCA pastāv, lai izvairītos.
- **Lēmumu paralīze**: CCA vajag lēmuma pieņēmēju, kas gatavs nosvērt kompromisus; pievienojiet ieteikumu un pamatojumu.

## Avoti

- NICE Evidence Standards Framework for digital health technologies (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
