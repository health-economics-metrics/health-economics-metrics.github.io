# Ieguvumu realizācija

Ieguvumu realizācijas pārvaldība (BRM) ir disciplīna, kas identificē, nosaka bāzi, izseko un *pierāda*, ka biznesa pamatojumā solītie ieguvumi pēc piegādes patiešām materializējās. Apvienotās Karalistes publiskajās investīcijās tā dzīvo HM Treasury Green Book **piecu lietu modelī**; medicīnā tās radinieks ir pēctirgus uzraudzība.

## Kāpēc tas ir svarīgi

Biznesa pamatojumi ir solījumi; ieguvumu realizācija ir revīzija. Lielu NHS digitālo programmu novērtējumi atkārtoti konstatēja, ka prognozētie ieguvumi nemaz nematerializējās — un, kad ieguvumi nebija naudu atbrīvojoši, tie tresta bilancē neko nedeva. Green Book atbilde: katrai izdevumu lietai jāiztur **piecas lietas** (stratēģiskā, ekonomiskā, komerciālā, finanšu, pārvaldības), ieguvumu realizāciju plānojot pārvaldības lietā *pirms apstiprināšanas* — nosaukti atbildīgie, fiksētas bāzes, noteikti mērīšanas datumi. Bez tā "programmatūra ietaupīja 30 minūtes uz māsu" paliek piegādātāja izdoma uz visiem laikiem.

## Matemātika

```
Realization rate = benefits realized / benefits forecast   (per benefit, per period)

Mechanics that make it computable:
  baseline captured BEFORE go-live (else the delta is unmeasurable)
  each benefit: owner, metric, data source, measurement schedule
  forecast adjusted for optimism bias at appraisal (Green Book mandate)
  benefits classed cash / non-cash / qualitative and tracked separately
  (see cash-releasing-vs-non-cash-releasing.md)
```

## Izstrādāts piemērs

E-maiņu plānošanas biznesa pamatojums gadā solīja: £450 tūkst. aģentūru izdevumu samazinājumu (nauda), 8 000 nodaļas vadītāja stundas (jauda), uzlabotu maiņu aizpildījuma atbilstību (kvalitatīvs). Divpadsmit mēnešus pēc ieviešanas:

```
Benefit           Forecast    Realized    Rate   Evidence
Agency spend      £450,000    £287,000    64%    ledger vs baseline year
Manager hours     8,000       5,100       64%    time-motion sample
Fill compliance   +10pp       +12pp       120%   rostering system data

Actions from the review (the point of BRM):
agency shortfall traced to two wards never onboarded → onboard them;
forecast model's 30%-optimism error logged → applied to the next case.
```

64% realizācija nav neveiksme — tās ir *zināšanas*. Neizmērīti pamatojumi uz mūžiem apgalvo 100%.

## Saistība ar programmatūras inženieriju

Inženierijas organizācijas apstiprina platformu investīcijas pēc prognozētiem ieguvumiem un gandrīz nekad tos nerevidē — tieši tā patoloģija, ko BRM labo. Vieglā pārnese: katrs priekšlikums virs sliekšņa nosauc ieguvumu atbildīgos, bāzes metrikas un T+6 mēnešu pārskata datumu; realizācijas rādītāji atgriežas tajā, cik daudz organizācija diskontē šīs komandas (vai piegādātāja) nākamo prognozi. Tā ir arī atbilde uz skepsi par MI rīkiem: [MIT atklājums, ka ~95% GenAI pilotprojektu neuzrādīja izmērāmu atdevi peļņas un zaudējumu aprēķinā](../mi-investīciju-atdeve/), ir ieguvumu realizācijas rezultāts — pilotprojektiem, kas *atdeva*, bija izsekojamas ieguvumu rindas ar atbildīgo. Prognozē → mēri → pārkalibrē ir tā pati cilpa kā [EVPI](../pilnīgas-informācijas-sagaidāmā-vērtība/) cenotie pilotprojekti, tikai portfeļa mērogā.

## Biežākās kļūdas

- **Nav bāzes pirms ieviešanas** — liktenīgā, nelabojamā izlaidība.
- **Ieguvumu bāreņi**: nav nosaukta atbildīgā — neviens nevāc datus un katrs pārskats saka "kopumā pa plānam".
- **Divreiz skaitīti ieguvumi starp programmām**, kas apgalvo vienu un to pašu atbrīvoto jaudu — turiet ieguvumu reģistru visā portfelī.
- **Realizācijas teātris**: viegli kvalitatīvie panākumi mērīti, bet naudas rindas klusi nepārbaudītas.

## Avoti

- HM Treasury, Green Book and Five Case Model guidance. <https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents>
- Global Digital Exemplar programme evaluation (NHS digital benefits lessons). <https://pmc.ncbi.nlm.nih.gov/articles/PMC8685936/>
