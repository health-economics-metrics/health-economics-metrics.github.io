# Veselības lietotņu vienības ekonomika

Patērētāju veselības produktu komerciālā aritmētika: klienta piesaistes izmaksas (CAC), mūža vērtība (LTV), vidējie ienākumi uz lietotāju (ARPU), cenošana par dalībnieku mēnesī (PMPM) un darba devēju tirgus atšķirība starp **ROI un VOI** (investīciju vērtība).

## Kāpēc tas ir svarīgi

Veselības lietotnes saskaras ar strukturālu spīlēm: piesaiste ir dārga (regulēti apgalvojumi, uzticības barjeras, atbilstības izmaksas), bet noturēšana ir sliktākā no visām programmatūras nozarēm (~90% pamet 30 dienās — skatiet [noturēšanu un aiziešanu](../noturēšana-un-aiziešana/)). Standarta dzīvotspējas tests — **LTV:CAC ≥ 3:1** — tāpēc patērētāju veselībā ir nežēlīgi grūts, un nozare migrē uz B2B2C modeļiem: darba devēji, apdrošinātāji un veselības sistēmas maksā PMPM par populācijām, kur pircējs nav aizejošais indivīds.

## Matemātika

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

## Izstrādāts piemērs

B2C miega lietotne: £6,99 mēnesī, mēneša aiziešana 18%, jauktais CAC £38.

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

## Saistība ar programmatūras inženieriju

Inženierijas izvēles nosaka abas attiecības puses: **apkalpošanas izmaksas** ir arhitektūra ([mākoņa vienības ekonomika](../mākoņa-vienības-ekonomika/) — PMPM peļņas norma stāv vai krīt ar infrastruktūras izmaksām uz dalībnieku), bet **LTV** ir noturēšanas inženierija (katrs aiziešanas punkts ir aritmētiski ienākumi — [noturēšanas](../noturēšana-un-aiziešana/) tēmas QALY matemātikai ir precīzs ienākumu dvīnis). Tieši veselības produktiem vienības ekonomikas panelim līdzās LTV un CAC vajadzētu nest trešo rindu: **veselības vērtība uz piesaistīto lietotāju** (pēc noturēšanas svērti QALY × slieksnis) — jo maksātāju un DiGA stila tirgi arvien vairāk cenas nosaka pēc tā, un jo produktam, kura komerciālā un klīniskā vienības ekonomika atšķiras (pelnošs, bet veselībai nederīgs, vai efektīvs, bet nefinansējams), jāzina, kura problēma tam ir.

## Biežākās kļūdas

- **LTV no agrīnās kohortas aiziešanas**: aiziešana stabilizējas uz leju; bet ir arī izdzīvojušo efekts — agrīnie lietotāji noturas labāk nekā paplašinātā auditorija. Lietojiet nobriedušu kohortu datus.
- **CAC, sajaukts pa kanāliem**: apmaksāto sociālo tīklu CAC un klīnicista nosūtījuma CAC atšķiras 10 reizes ar pretējiem noturēšanas profiliem — segmentējiet vai būsiet maldināts.
- **PMPM bez izmantojuma griestiem**: ārkārtīgi iesaistīti dalībnieki var apgriezt peļņas normu; modelējiet sadalījumu, nevis vidējo.
- **VOI, pasniegts kā ROI** finanšu direktoram — uzticības neveiksme, ko darba devēju labbūtības nozare pelnīja desmit gadus.

## Avoti

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
