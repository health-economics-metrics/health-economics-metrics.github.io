# Economia unitară a aplicațiilor de sănătate

Aritmetica comercială a produselor de sănătate pentru consumatori: costul de achiziție a clientului (CAC), valoarea pe durata de viață (LTV), venitul mediu per utilizator (ARPU), prețul per membru pe lună (PMPM) și distincția de pe piața angajatorilor între **ROI și VOI** (valoarea pe investiție).

## De ce contează

Aplicațiile de sănătate se confruntă cu o strângere structurală: achiziția este scumpă (afirmații reglementate, bariere de încredere, costuri de conformitate), iar retenția este cea mai slabă din orice verticală software (~90% abandon în 30 de zile — vedeți [retenția și abandonul](../retenția-și-abandonul/)). Testul standard de viabilitate — **LTV:CAC ≥ 3:1** — este de aceea brutal de greu în sănătatea de consum, motiv pentru care industria migrează spre modele B2B2C: angajatori, asigurători și sisteme de sănătate care plătesc PMPM pentru populații, unde cumpărătorul nu este individul care abandonează.

## Matematica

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

## Exemplu lucrat

O aplicație de somn B2C: 6,99 £/lună, abandon lunar 18%, CAC mixt 38 £.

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

## Legătura cu ingineria software

Alegerile de inginerie stabilesc ambele părți ale raportului: **costul de deservire** este arhitectura ([economia unitară cloud](../economia-unitară-cloud/) — marja PMPM trăiește sau moare după costul de infrastructură per membru), iar **LTV** este ingineria retenției (fiecare punct de abandon este venit aritmetic — matematica QALY din documentul despre [retenție](../retenția-și-abandonul/) are un geamăn exact în venit). Pentru produsele de sănătate în mod specific, tabloul de bord al economiei unitare ar trebui să aibă o a treia linie lângă LTV și CAC: **valoarea de sănătate per utilizator atras** (QALY ponderați cu retenția × prag) — pentru că piețele plătitorilor și de tip DiGA evaluează tot mai mult pe ea și pentru că un produs a cărui economie unitară comercială și clinică diverg (profitabil, dar inert pentru sănătate, sau eficace, dar nefinanțabil) trebuie să știe ce problemă are.

## Capcane

- **LTV din abandonul cohortelor timpurii**: abandonul se stabilizează în jos; dar există și supraviețuire — adoptatorii timpurii se rețin mai bine decât audiențele scalate. Folosiți date de cohorte mature.
- **CAC mixt peste canale**: CAC din social media plătit și CAC din trimiterile clinicienilor diferă de 10×, cu profiluri de retenție opuse — segmentați sau veți fi induși în eroare.
- **PMPM fără plafoane de utilizare**: membrii excepțional de implicați pot inversa marjele; modelați distribuția, nu media.
- **VOI prezentat ca ROI** unui director financiar — eșecul de credibilitate pe care industria wellness pentru angajatori și l-a câștigat într-un deceniu.

## Surse

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
