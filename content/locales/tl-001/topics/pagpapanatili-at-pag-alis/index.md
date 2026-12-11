# Pagpapanatili at Pag-alis

Sinusukat ng retention kung anong bahagi ng cohort ng user ang aktibo pa N araw matapos magsimula (mga kurbang D1/D7/D30); kapupunan nito ang churn. Ang brutal na batayan sa digital health: **mga 90% ng user ng health app ang tumitigil sa loob ng 30 araw** — ~3–4% ang D30 retention ng digital health laban sa ~6% na average ng lahat ng app.

## Bakit ito mahalaga

Pinangalanan ito ni Eysenbach noong 2005: ang **batas ng attrition** — likas at istrukturang katangian ng mga interbensiyong eHealth ang mabilis na pagkawala ng user, hindi bug sa pagpapatupad, na karaniwang lampas 50% sa mga pagsubok ng eHealth. Buo ang bunga sa ekonomiya: tinutukoy ng retention ang *palugit ng gamutan* kung saan maihahatid ang anumang benepisyo, at ang [ekonomiya ng yunit](../ekonomiya-ng-yunit-ng-health-app/) — walang naihahatid na LTV ni QALY ang CAC na binayaran bawat user na 12 araw lang nanatili. Anumang modelong pang-ekonomiya ng consumer health na hindi tumitimbang ng benepisyo sa kurba ng retention ay naglalarawan ng produktong hindi umiiral.

## Ang matematika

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

## Halimbawang kinuwenta

App sa kalusugang pangkaisipan: ipinakita ng pagsubok ang 0.02 QALY na dagdag bawat user na nakatapos ng 8 linggo. Cohort sa deployment na 100,000 download, retention D7 25%, D30 8%, ika-8 linggo 4%:

```
Completers          = 100,000 × 0.04 = 4,000
QALYs delivered     = 4,000 × 0.02 = 80  (not 100,000 × 0.02 = 2,000)
At £20,000/QALY     = £1.6M of health value (not £40M)

Per-download health value = £16 — the number that should set what a
payer will pay per download, and it is 4% of the naive claim.
Retention improvement case: moving week-8 completion 4% → 6% adds
40 QALYs/year ≈ £800k — retention engineering IS health production.
```

## Kaugnayan sa software engineering

Retention ang sukatang pinakatuwirang lumilikha ng halaga sa kalusugan ang product engineering, ayon sa aritmetika sa itaas. Karaniwan ang mga gawing nagpapagalaw nito: oras sa unang halaga sa onboarding, disenyo ng muling pakikilahok, pagganap, at higit sa lahat ang **nakaplanong pagkumpleto ng dosis** — dapat sukatin ng programang may tiyak na wakas (8 linggo, saka pagtatapos) ang *pagkumpleto*, hindi walang hanggang DAU, para ihanay ang sukatan sa klinikal na modelo sa halip na modelo ng atensiyon na pinopondohan ng anunsiyo. Survival analysis ang tamang kasangkapan (parehong matematikang Kaplan-Meier ng [nadagdag na taon ng buhay](../nadagdag-na-taon-ng-buhay/)); hatiin ang kurba ayon sa channel ng pagkuha, dahil mas binabago ng halo ng channel ang retention kaysa karamihan ng feature.

## Mga patibong

- **Baligtad na paglilinis ng intention-to-treat**: mga nakatapos ang iniuulat ng pagsubok; dapat bilangin ng ekonomiya sa deployment ang lahat ng nakuha (pangunahing babala ni Eysenbach).
- **Teatro ng retention**: "aktibong" user na dulot ng notipikasyon na hindi kailanman gumagawa ng aksiyong panterapiya (tingnan ang [mga sukatan ng pakikilahok](../mga-sukatan-ng-pakikilahok/)).
- **Paghahambing ng kurba sa magkaibang depinisyon**: maraming ulit na gumagalaw ang D30 depende kung "aktibo" ay pagbukas o makahulugang aksiyon.
- **Pagbalewala kung sino ang umaalis**: kung pinakamabilis umalis ang pinakamay-sakit, bumababa ang benepisyo bawat user habang bumubuti ang retention ng malulusog — ipares ang kurba sa case mix (tingnan ang [abot at pagkakapantay](../abot-at-pagkakapantay/)).

## Mga sanggunian

- Eysenbach G. "The law of attrition." JMIR 2005;7(1):e11. <https://www.jmir.org/2005/1/e11/>
- Mobile app retention benchmarks. <https://uxcam.com/blog/mobile-app-retention-benchmarks/>
- Healthcare product benchmarks. <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
