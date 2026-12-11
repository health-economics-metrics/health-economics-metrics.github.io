# It-Tariffa Nazzjonali u l-Kostijiet Unitarji

In-NHS iħallas lill-fornituri għall-attività taħt lista nazzjonali ta' prezzijiet ibbażata fuq regoli — storikament in-National Tariff / Payment by Results, sostitwit mill-**NHS Payment Scheme (NHSPS)** fl-1 ta' April 2023. Wara l-prezzijiet hemm infrastruttura nazzjonali tal-kostijiet unitarji: in-**National Cost Collection (NCC)** u l-kumpendju **PSSRU Unit Costs of Health and Social Care**.

## Għaliex huwa importanti

Dawn huma d-denominaturi ta' kull każ kredibbli ta' negozju tan-NHS. Meta pretensjoni tgħid "attendenza ta' outpatient tiswa £160" jew "siegħa ta' infermiera Band 6 tiswa £31", dawk in-numri ġejjin minn din l-infrastruttura — u li tuża ċ-ċifri uffiċjali minflok oħrajn ivvintati hija dak li jagħmel l-evalwazzjonijiet indipendenti komparabbli u t-timijiet finanzjarji kooperattivi. Għal bejjiegħ, it-tariffa tiddefinixxi wkoll in-naħa tad-*dħul*: l-attività li s-softwer tiegħek jippermetti (kliniċi żejda, sodod mimlija) tiġi vvalutata bil-prezzijiet tal-iskema.

## Il-matematika

```
Tariff price per unit of activity (HRG-coded spell, outpatient attendance)
  = national average unit cost (from NCC) × Market Forces Factor (local adjustment)
  under NHSPS: blended fixed + variable ("aligned payment and incentive") elements

NCC unit cost = trust-reported total cost of an activity type / activity volume
                (built on Patient-Level Information and Costing Systems, PLICS)

PSSRU compendium: ~80 standard unit costs (GP consultation, nurse-hour by band,
ED attendance…) — the default source in UK economic evaluations.
```

## Eżempju maħdum

Is-softwer tiegħek jeħles siegħa kuljum mill-ħin ta' infermiera Band 6 f'sena tax-xogħol ta' 250 jum:

```
PSSRU-based Band 6 cost incl. overheads ≈ £31/hour (check current edition)
Capacity value = 250 × £31 = £7,750/nurse/year (non-cash-releasing)
```

Alternattivament l-infermiera tmexxi 2 appuntamenti ta' segwitu tal-outpatient żejda kuljum bil-valur tal-iskema ta' ~£160: 500 × £160 = **£80,000 fis-sena ta' attività ffinanzjata** — differenza ta' għaxar darbiet fil-valur iddikjarat skont ir-ridistribuzzjoni, kollha minn kostijiet unitarji uffiċjali. Iż-żewġ pretensjonijiet huma awditjabbli għax id-denominaturi huma ppubblikati; dak huwa l-punt kollu.

## Rabta mal-inġinerija tas-softwer

Dan huwa l-mudell tal-**ktieb tal-prezzijiet intern**. L-ekonomija tas-saħħa tar-Renju Unit taħdem għax kull evalwazzjoni tuża l-istess kostijiet unitarji ppubblikati; l-organizzazzjonijiet tal-inġinerija l-aktar ma għandhomx dan, għalhekk kull każ ta' negozju jivvinta l-kost tiegħu ta' siegħa ta' inġinier, ta' inċident, ta' deploy. Tim ta' pjattaforma jista' jippubblika eżattament ktieb bħal dan — kost mgħobbi għal kull siegħa ta' inġinier skont il-livell, għal kull inċident skont is-severità, għal kull minuta ta' bini — u jeħtieġ l-użu tiegħu fil-proposti kollha. Is-sistemi ta' chargeback/showback jirreplikaw ukoll il-modi ta' falliment magħrufa tat-tariffa: il-prezzar b'kost medju jmexxi l-manipulazzjoni tal-volum, il-ħlasijiet fissi jmexxu l-provvista nieqsa. L-evoluzzjoni tal-NHSPS minn ħlas pur bl-attività għal fiss+varjabbli mħallat hija għoxrin sena ta' lezzjonijiet fid-disinn tal-inċentivi għall-prezzar intern tal-pjattaformi.

## Nases komuni

- **Ċifri skaduti**: il-prezzijiet NCC, PSSRU u NHSPS jiġġeddu kull sena — agħti data lil kull numru.
- **Prezz tat-tariffa ≠ kost**: il-prezzijiet huma medji nazzjonali b'aġġustamenti; il-kost marġinali lokali tiegħek ivarja (ara [il-kost marġinali kontra l-medju](../il-kost-marġinali-kontra-l-kost-medju/)).
- **Tivvaluta l-kapaċità bit-tariffa mingħajr mekkaniżmu** biex verament tikkunsinna u titħallas għall-attività żejda.

## Sorsi

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
