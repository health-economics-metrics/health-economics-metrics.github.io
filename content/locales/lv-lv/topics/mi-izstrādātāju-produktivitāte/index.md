# MI izstrādātāju produktivitāte

Metrikas tam, ko MI kodēšanas palīdzība patiešām nodara inženierijas izlaidei: ieteikumu pieņemšanas rādītāji, paātrinājums kontrolētos pētījumos, PR caurlaide un koda saglabāšanās. Pierādījumu bāze ir patiesi pretrunīga — kas to padara par izcilu gadījumu efektivitātes (ideālos apstākļos) un efektivitātes (reālos apstākļos) atšķirībai, kuras risināšanai veselības ekonomika tika būvēta.

## Kāpēc tas ir svarīgi

Divi visbiežāk citētie kontrolētie pētījumi norāda pretējos virzienos:

- **Peng et al. 2023 (GitHub Copilot RCT)**: izstrādātāji jauna HTTP servera uzdevumu ar Copilot pabeidza **par 55,8% ātrāk** (1 h 11 min pret 2 h 41 min, n=95).
- **METR 2025 RCT**: pieredzējuši atvērtā koda izstrādātāji, strādājot ar *pašu nobriedušiem repozitorijiem*, ar 2025. gada sākuma MI rīkiem bija **par 19% lēnāki** (16 izstrādātāji, 246 uzdevumi) — lai gan *ticēja*, ka ir par 20% ātrāki.

Abi ir labi pētījumi. Pretruna ir pats atklājums: jauna uzdevuma efektivitāte nepārnesas uz nobriedušas kodu bāzes efektivitāti, un *uztvertais* ieguvums nevar aizstāt izmērīto. Medicīnai ir nosaukumi abām parādībām (skaidrojošie pret pragmatiskajiem pētījumiem; placebo problēma) un mehānismi to risināšanai.

## Matemātika

```
Acceptance rate  = accepted suggestions / shown suggestions
                   (GitHub telemetry ~30% avg; varies: SQL 45%, Python 35%, JS 28%)
Retention rate   = AI code surviving to merge / accepted AI code (~88% reported)
Speedup          = (t_control − t_AI) / t_control  (from controlled comparison ONLY)
Throughput delta = Δ merged PRs/dev/week (GitHub/Accenture field data: +8.7%)

Value model     = devs × time saved × loaded rate × utilization factor
                  — every term needs local measurement; see the tornado in
                  sensitivity-analysis.md, where time-saved dominates all
                  other parameters combined
```

## Izstrādāts piemērs

500 izstrādātāju organizācija pilotē asistentu ar pienācīgu kontroli (saskaņotas komandas, 3 mēneši, iepriekš reģistrētas metrikas):

```
Pilot result: PR cycle time −18%; merged PRs +6%; CFR unchanged;
              self-reported time saved 45 min/day; measured task-level ≈ 15 min/day

Value the MEASURED number: 500 × 0.25h × 220d × £60 × 0.6 utilization
                          ≈ £990,000/year capacity (non-cash-releasing)
Cost: 500 × £39/mo × 12 ≈ £234,000/year
Net capacity ratio ≈ 4:1 — fundable, at one-third the self-reported claim.
```

Trīskāršā atstarpe starp uztverto un izmērīto ir METR atklājums darbībā; budžetējot pēc pašziņojuma, ieguvuma rinda būtu trīskāršojusies.

## Saistība ar programmatūras inženieriju

Veselības ekonomikas ievedumi ikvienam, kas vērtē MI rīkus: veiciet **pragmatiskus pētījumus** (jūsu kodu bāze, jūsu inženieri, īsti pieteikumi — nevis piegādātāja demonstrācijas uzdevumi); **pieņemšanas rādītāju** uztveriet kā aizstājēju, nevis iznākumu (no izstrādātāja skatpunkta tas ir ieteikumu [PPV](../klīniskā-mi-novērtēšana/) — augsta pieņemšana ar zemu saglabāšanos ir pārdiagnosticēšana); katru caurlaides ieguvumu pāriet ar **stabilitātes pārbaudi** (DORA 2025: MI paaugstina caurlaidi, kaitē stabilitātei — intervencei ar blakusparādībām vajag neto ieguvuma analīzi saskaņā ar [DORA metrikām](../dora-metrikas/)); un ieguvumu godīgi klasificējiet kā jaudu ([naudu atbrīvojošs un neatbrīvojošs](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/)).

## Biežākās kļūdas

- **Piegādātāja pētījuma pārstādīšana**: jauna projekta RCT skaitļi, piemēroti darbam ar mantotu kodu bāzi — tieši kļūda, ko atklāja METR pētījums.
- **Pašziņojums kā mērījums**: 20 procentpunktu uztveres atstarpe ir lielākā zināmā nobīde šajā literatūrā.
- **Aktivitātes uzpūšana**: vairāk PR un vairāk koda ir aktivitāte, nevis iznākumi ([SPACE](../space-un-devex/)); pāriet ar pārdarīšanu un neveiksmes rādītāju.
- **Mācīšanās līknes ignorēšana**: 2. nedēļas mērījumi noķer jaunuma efektus jebkurā virzienā; mēriet stabilā stāvoklī ([laika horizonts](../laika-horizonts/)).

## Avoti

- Peng S, et al. "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot." 2023. <https://arxiv.org/abs/2302.06590>
- METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." 2025. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
- DORA 2025 report. <https://dora.dev/dora-report-2025/>
