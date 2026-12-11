# Health App Unit Economics

Di business arithmetic of consumer health products: customer acquisition cost (CAC), lifetime value (LTV), average revenue per user (ARPU), per-member-per-month (PMPM) pricing, and di employer market difference between **ROI and VOI** (value on investment).

## Why e dey important

Health apps dey face structural squeeze: acquisition expensive (regulated claims, trust barriers, compliance costs) while retention na di worst of any software vertical (~90% abandon inside 30 days — see [retention and churn](../retention-and-churn/)). Di standard viability test — **LTV:CAC ≥ 3:1** — therefore brutally hard for consumer health, na why di industry dey move toward B2B2C models: employers, insurers, and health systems wey pay PMPM for populations, where di buyer no be di individual wey dey churn.

## Di maths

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

## Example wey we work out

B2C sleep app: £6.99 per month, monthly churn 18%, blended CAC £38.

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

## How e take connect with software engineering

Engineering choices set both sides of di ratio: **cost to serve** na architecture ([cloud unit economics](../cloud-unit-economics/) — di PMPM margin dey live or die on infrastructure cost per member), and **LTV** na retention engineering (each churn point na arithmetic revenue — di QALY maths of di [retention](../retention-and-churn/) document get exact revenue twin). For health products specifically, di unit economics dashboard suppose carry third line beside LTV and CAC: **health value per acquired user** (retention-weighted QALYs × threshold) — because payer and DiGA-style markets increasingly price on am, and because product wey im commercial and clinical unit economics dey go different ways (profitable but health-dead, or effective but no fit be funded) need to know which problem e get.

## Mistakes wey pipol dey make

- **LTV from early-cohort churn**: churn dey stabilise downward; but also survivorship — early adopters dey stay beta pass scaled audiences. Use cohort-matured data.
- **CAC wey dem blend across channels**: paid social CAC and clinician referral CAC differ 10×, with opposite retention profiles — segment or dem go mislead you.
- **PMPM without utilisation caps**: members wey engage far pass others fit turn margins upside down; model di distribution, no be di mean.
- **VOI wey dem present as ROI** to CFO — di credibility failure wey di employer wellness industry spend ten years to earn.

## Sources

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
