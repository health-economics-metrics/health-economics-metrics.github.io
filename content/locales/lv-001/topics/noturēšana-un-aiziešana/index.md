# Noturēšana un aiziešana

Noturēšana mēra, kāda lietotāju kohortas daļa joprojām ir aktīva N dienas pēc sākuma (D1/D7/D30 līknes); aiziešana ir tās papildinājums. Brutālā digitālās veselības bāze: **aptuveni 90% veselības lietotņu lietotāju pamet 30 dienās** — digitālās veselības D30 noturēšana ir ~3–4% pret visu lietotņu vidējo ~6%.

## Kāpēc tas ir svarīgi

Eizenbahs to nosauca 2005. gadā: **nodiluma likums** — lietotāju zaudēšana augstā tempā ir eVeselības intervenču iekšēja, strukturāla īpašība, nevis ieviešanas kļūda, un nodilums eVeselības pētījumos regulāri pārsniedz 50%. Ekonomiskās sekas ir totālas: noturēšana nosaka *ārstēšanas logu*, kurā var piegādāt jebkādu ieguvumu, un [vienības ekonomiku](../veselības-lietotņu-vienības-ekonomika/) — CAC, kas samaksāts par lietotāju, kurš paliek 12 dienas, nedod ne LTV, ne QALY. Jebkurš patērētāju veselības produkta ekonomiskais modelis, kas ieguvumus nesver ar noturēšanas līkni, apraksta produktu, kas nepastāv.

## Matemātika

```
Retention_Dn = users active on day n / cohort size × 100
Churn rate   = users lost in period / users at period start × 100

Benefit weighting (the health-economics move):
  expected benefit per acquired user = Σ_t retention(t) × benefit rate(t)
  ≈ area under the retention curve × per-time benefit
  — NOT trial benefit × 100% of acquired users

Cost per retained-at-D30 user = CAC / D30 retention
  (at 4% D30, a £5 CAC is really £125 per retained user)
```

## Izstrādāts piemērs

Garīgās veselības lietotne: pētījums rādīja 0,02 QALY ieguvumu uz lietotāju, kas pabeidz 8 nedēļas. Ieviešanas kohorta 100 000 lejupielāžu, noturēšana D7 25%, D30 8%, 8. nedēļā 4%:

```
Completers          = 100,000 × 0.04 = 4,000
QALYs delivered     = 4,000 × 0.02 = 80  (not 100,000 × 0.02 = 2,000)
At £20,000/QALY     = £1.6M of health value (not £40M)

Per-download health value = £16 — the number that should set what a
payer will pay per download, and it is 4% of the naive claim.
Retention improvement case: moving week-8 completion 4% → 6% adds
40 QALYs/year ≈ £800k — retention engineering IS health production.
```

## Saistība ar programmatūras inženieriju

Noturēšana ir metrika, kur produkta inženierija vistiešāk ražo veselības vērtību saskaņā ar iepriekšējo aritmētiku. Prakses, kas to kustina, ir parastas: ievadīšanas laiks līdz pirmajai vērtībai, atkārtotas iesaistes dizains, veiktspēja un, būtiski, **plānota devas pabeigšana** — programmai ar noteiktu beigu punktu (8 nedēļas, tad absolvēšana) jāmēra *pabeigšana*, nevis mūžīgs DAU, metriku saskaņojot ar klīnisko modeli, nevis ar reklāmām finansēto uzmanības modeli. Dzīvildzes analīze ir pareizais rīku komplekts (tā pati Kaplana–Meiera matemātika kā [iegūtajos dzīves gados](../iegūtie-dzīves-gadi/)); līknes dalieties pēc piesaistes kanāla, jo kanālu sastāvs maina noturēšanu vairāk nekā lielākā daļa funkciju.

## Biežākās kļūdas

- **Apgriezta "nodoma ārstēt" atmazgāšana**: pētījumi ziņo pabeidzējus; ieviešanas ekonomikai jāskaita visi piesaistītie (Eizenbaha galvenais brīdinājums).
- **Noturēšanas teātris**: paziņojumu virzīti "aktīvie" lietotāji, kas nekad neveic terapeitisko darbību (skatiet [iesaistes metrikas](../iesaistes-metrikas/)).
- **Līkņu salīdzināšana starp definīcijām**: "aktīvs" kā atvēršana vai nozīmīga darbība D30 maina vairākkārt.
- **Neievērošana, kas aiziet**: ja visslimākie aiziet visātrāk, ieguvums uz lietotāju krīt, kamēr noturēšana starp veselajiem uzlabojas — līknes pāriet ar gadījumu sastāvu (skatiet [sasniedzamību un vienlīdzību](../sasniedzamība-un-vienlīdzība/)).

## Avoti

- Eysenbach G. "The law of attrition." JMIR 2005;7(1):e11. <https://www.jmir.org/2005/1/e11/>
- Mobile app retention benchmarks. <https://uxcam.com/blog/mobile-app-retention-benchmarks/>
- Healthcare product benchmarks. <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
