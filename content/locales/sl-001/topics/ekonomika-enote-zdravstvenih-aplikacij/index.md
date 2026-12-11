# Ekonomika enote zdravstvenih aplikacij

Komercialna aritmetika potrošniških zdravstvenih izdelkov: strošek pridobitve stranke (CAC), življenjska vrednost (LTV), povprečni prihodek na uporabnika (ARPU), cene na člana na mesec (PMPM) in na trgu delodajalcev razlikovanje med **ROI in VOI** (vrednost naložbe).

## Zakaj je to pomembno

Zdravstvene aplikacije so v strukturnem precepu: pridobivanje je drago (regulirane trditve, ovire zaupanja, stroški skladnosti), ohranjanje pa najslabše med vsemi vertikalami programske opreme (~90 % opustitev v 30 dneh — glejte [ohranjanje in odliv](../ohranjanje-in-odliv/)). Standardni preizkus donosnosti — **LTV:CAC ≥ 3:1** — je zato v potrošniškem zdravju neusmiljeno težak, zaradi česar se panoga seli k modelom B2B2C: delodajalci, zavarovalnice in zdravstveni sistemi plačujejo PMPM za populacije, kupec pa ni posameznik, ki odhaja.

## Matematika

```
CAC   = sales + marketing spend / new paying customers
ARPU  = revenue / active users (per period)
LTV   = ARPU × average lifetime  =  ARPU / churn rate
Viability: LTV : CAC ≥ 3, payback period ≤ 12–18 months

Effective CAC per retained user = CAC / retention(t)
  — at 4% D30 retention, £5 per install = £125 per 30-day-retained user

PMPM revenue = rate × enrolled members × months
  vendor margin = PMPM − cost-to-serve per member per month
  — engagement flips sign: under B2C subscriptions engagement drives
    revenue; under PMPM, engaged members COST more to serve than
    dormant ones, and outcomes contracts flip it back again
```

## Praktični primer

Aplikacija B2C za spanje: 6,99 £/mesec, mesečni odliv 18 %, mešani CAC 38 £.

```
LTV = 6.99 / 0.18 ≈ £38.8 → LTV:CAC ≈ 1.0 — non-viable

Pivot to employer PMPM: £1.20 PMPM × 40,000 covered lives = £48k/month
Cost-to-serve: infrastructure £0.15 + support £0.10 + content £0.05
  per member ≈ £0.30 → margin ~75%, sales cycle long but churn is
  contract-level (annual), not user-level (daily)

The employer's question shifts the metric: hard-dollar ROI (reduced
claims, absenteeism) is rarely demonstrable for wellness products —
the industry answer is VOI: productivity, recruitment appeal,
engagement — which is honest only when labelled as VOI, not dressed
as ROI (see return-on-investment.md and social-return-on-investment.md).
```

## Povezava s programskim inženirstvom

Inženirske odločitve določajo obe strani razmerja: **strošek strežbe** je arhitektura ([ekonomika enote v oblaku](../ekonomika-enote-v-oblaku/) — marža PMPM živi ali umre s stroškom infrastrukture na člana), **LTV** pa je inženirstvo ohranjanja (vsaka točka odliva je aritmetika prihodka — matematika QALY v zapisu o [ohranjanju](../ohranjanje-in-odliv/) ima natančnega prihodkovnega dvojčka). Pri zdravstvenih izdelkih mora nadzorna plošča ekonomike enote ob LTV in CAC nositi še tretjo vrstico: **zdravstveno vrednost na pridobljenega uporabnika** (QALY, uteženi z ohranjanjem, × prag) — ker trgi plačnikov in trgi v slogu DiGA vse pogosteje določajo cene po njej in ker mora izdelek, pri katerem se komercialna in klinična ekonomika enote razhajata (dobičkonosen, a zdravstveno brez učinka, ali učinkovit, a nefinanciran), vedeti, kateri problem ima.

## Pasti

- **LTV iz odliva zgodnjih kohort**: odliv se ustali navzdol; a velja tudi pristranskost preživelih — zgodnji uporabniki ostajajo bolje kot razširjena občinstva. Uporabite podatke dozorelih kohort.
- **CAC, mešan čez kanale**: CAC plačanih družbenih omrežij in napotitev klinikov se razlikujeta 10-krat, z nasprotnimi profili ohranjanja — razčlenite ali pa vas bo zavedlo.
- **PMPM brez omejitev rabe**: izjemno dejavni člani lahko obrnejo marže; modelirajte porazdelitev, ne povprečja.
- **VOI, predstavljen kot ROI** finančnemu direktorju — izguba verodostojnosti, ki si jo je panoga dobrega počutja pri delodajalcih prislužila v desetletju.

## Viri

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
