# Ekonomiya ng Yunit ng Health App

Ang komersiyal na aritmetika ng mga produktong pangkalusugan ng mamimili: gastos sa pagkuha ng customer (CAC), halaga sa buong buhay (LTV), average na kita bawat user (ARPU), presyong per-member-per-month (PMPM), at ang pagkakaiba sa pamilihan ng amo sa pagitan ng **ROI at VOI** (value on investment).

## Bakit ito mahalaga

Naiipit sa istruktura ang health app: mahal ang pagkuha (reguladong pahayag, hadlang ng tiwala, gastos sa pagsunod) habang pinakamasama sa anumang software ang retention (~90% ang umaalis sa loob ng 30 araw — tingnan ang [pagpapanatili at pag-alis](../pagpapanatili-at-pag-alis/)). Kaya brutal sa consumer health ang karaniwang pagsubok ng pagiging mabubuhay — **LTV:CAC ≥ 3:1** — kaya lumilipat ang industriya sa mga modelong B2B2C: amo, tagaseguro, at sistemang pangkalusugan na nagbabayad ng PMPM para sa mga populasyon, kung saan ang bumibili ay hindi ang umaalis na indibiduwal.

## Ang matematika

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

## Halimbawang kinuwenta

B2C na app sa pagtulog: £6.99/buwan, buwanang churn 18%, pinaghalong CAC £38.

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

## Kaugnayan sa software engineering

Itinatakda ng pili sa inhinyeriya ang dalawang panig ng ratio: arkitektura ang **gastos sa paglilingkod** ([ekonomiya ng yunit sa cloud](../ekonomiya-ng-yunit-sa-cloud/) — nabubuhay o namamatay ang margin ng PMPM sa gastos ng imprastruktura bawat miyembro), at inhinyeriya ng retention ang **LTV** (aritmetikang kita ang bawat punto ng churn — may eksaktong kambal na kita ang matematika ng QALY sa dokumento ng [retention](../pagpapanatili-at-pag-alis/)). Para sa mga produktong pangkalusugan, dapat may ikatlong linya ang dashboard ng ekonomiya ng yunit katabi ng LTV at CAC: **halaga sa kalusugan bawat nakuhang user** (QALY na tinimbang sa retention × hangganan) — dahil lalong nagpepresyo rito ang pamilihan ng nagbabayad at estilong DiGA, at dahil ang produktong naghihiwalay ang komersiyal at klinikal na ekonomiya (kumikita pero walang epekto sa kalusugan, o mabisa pero hindi mapopondohan) ay kailangang malaman kung aling problema ang mayroon ito.

## Mga patibong

- **LTV mula sa churn ng maagang cohort**: tumatatag pababa ang churn; pero may survivorship din — mas nananatili ang mga unang gumamit kaysa sa pinalawak na madla. Gumamit ng datos ng hinog na cohort.
- **CAC na pinaghalo sa mga channel**: 10× ang pagkakaiba ng CAC ng paid social at ng referral ng klinisyan, na magkasalungat ang profile ng retention — hatiin o malinlang.
- **PMPM na walang takda ng paggamit**: maaaring baligtarin ng sobrang aktibong miyembro ang margin; imodelo ang distribusyon, hindi ang mean.
- **VOI na inilalahad bilang ROI** sa CFO — ang pagkabigo sa kredibilidad na isang dekadang pinaghirapan ng industriya ng wellness ng amo na makamit.

## Mga sanggunian

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
