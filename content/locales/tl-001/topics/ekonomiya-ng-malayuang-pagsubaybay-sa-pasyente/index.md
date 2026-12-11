# Ekonomiya ng Malayuang Pagsubaybay sa Pasyente

Ang ekonomiya ng reimbursement at bawas-gastos ng pagsubaybay sa pasyente sa bahay: sa US, tinukoy na patong ng kita mula sa CPT code; sa mga pambansang serbisyong pangkalusugan, ekonomiya ng pag-iwas sa pagpasok at virtual ward hanggang sa buong pagpapalit na **hospital-at-home**.

## Bakit ito mahalaga

Sa RPM nagiging nasisingil na pangangalaga ang datos ng aparato. Di-karaniwang hayag ang istruktura ng US Medicare (pambansang average ng 2025):

```
99453  setup & patient education     ~$19.73  one-time (after 16 days of data)
99454  device supply + transmission  ~$43.03  per 30 days — REQUIRES ≥16 days
                                              of readings in the 30
99457  first 20 min/month management ~$47.87  requires ≥20 logged minutes
99458  each additional 20 min        ~$38.49
```

Umaabot sa humigit-kumulang **$90–130 PMPM** ang isang sumusunod na buwan-pasyente. Sa panig ng bawas-gastos, ipinakikita ng mga programang hospital-at-home (CMS Acute Hospital Care at Home waiver: 300+ ospital) ang ~$1,800–$3,000 na natitipid bawat encounter kumpara sa inpatient na may mas mababang muling pagpasok at impeksiyon — ang pinakamalinaw na patunay na maaaring pumalit ang pagsubaybay at virtual na pangangalaga sa pinakamahal na rekurso ng sistema, ang kamang may tauhan.

## Ang matematika

```
RPM revenue (US)  = enrolled × billing-compliant fraction × code stack PMPM
  — the 16-day rule makes wear-time compliance (wearable-validation.md)
    a revenue variable, and the 20-minute rule makes clinical-time
    logging an engineering requirement

NHS-style value   = admissions avoided × marginal admission cost
                  + bed days substituted × (inpatient − virtual-ward day cost)
                  − service cost (devices, platform, monitoring staff)
  (see emergency-attendance-avoidance.md and bed-days-saved.md for the
   attribution and marginal-cost rules)
```

## Halimbawang kinuwenta

Nag-enrol ang isang praktis sa US ng 400 pasyenteng may altapresyon; 70% ang umaabot sa 16-araw na hangganan sa karaniwang buwan; may na-log na minuto ng pamamahala sa 60%:

```
Monthly revenue ≈ 400 × [0.70 × 43.03 + 0.60 × 47.87] = 400 × 58.84 ≈ $23,500
Annual ≈ $282,000; service cost (devices $12/mo, staff 0.8 FTE) ≈ $180,000
Margin ≈ $100k/year — and note the levers are engineering levers:
raising the 16-day compliance from 70% → 85% adds ~$31k/year
(device comfort, sync reliability, reminder design).
```

Salamin sa NHS: virtual ward na 50 kama sa 80% okupasyon na pumapalit sa araw ng inpatient sa £150 netong tipid/araw ≈ 50 × 0.8 × 365 × 150 ≈ **£2.19M/taon** na gross — laban sa platform, aparato, at ang community nursing team na nagtatauhan.

## Kaugnayan sa software engineering

Bihirang produkto ang mga platform ng RPM kung saan **tuwirang nagiging kita ang uptime at pagiging maaasahan ng sync** (sinisira ng isang linggong bigong sync ang tarangkahang 16-araw ng isang cohort) at kung saan pangunahing feature, hindi pahabol, ang pagsubaybay ng oras na antas-audit (tuntuning 20-minuto). Buuin para sa: dashboard ng pagsunod bawat pasyente na naglalantad ng nanganganib na buwan ng singil habang mababawi pa; daanang datos na may timestamp at nahahalata ang pagbabago (karaniwan ang audit ng nagbabayad); at pag-tune ng ekonomiya ng alerto — kumakain ang bawat alerto ng minuto ng koponan ng pagsubaybay, na siyang kapwa nasisingil na yunit at kakaunting rekurso (ang [ekonomiya ng screening](../ekonomiya-ng-screening/) ang namamahala sa pagpili ng hangganan).

## Mga patibong

- **Hindi kita ang enrolment**: ang bahaging sumusunod ang bilang; imodelo, huwag ipagpalagay.
- **Code ng US na inilipat sa kaso ng NHS** — pag-iwas sa pagpasok ang binibili ng mga pambansang serbisyo, hindi patong ng CPT; patakbuhin ang ikalawang modelo.
- **Pahayag ng offset sa average cost** sa mga pagpasok na nananatili ang takdang gastos (tingnan ang [marginal laban sa average cost](../marginal-laban-sa-karaniwang-gastos/)).
- **Pagkasaid ng koponan ng pagsubaybay**: lumalaki ang dami ng alerto kasabay ng enrolment; ang linya ng tauhan ang nagtatakdang limitasyong kinakaligtaan ng karamihan ng modelo.

## Mga sanggunian

- RPM CPT codes and 2025 rates. <https://blog.prevounce.com/quick-guide-remote-patient-monitoring-rpm-cpt-codes-to-know>
- CMS hospital-at-home outcomes reporting. <https://www.mcknightshomecare.com/news/hospital-at-home-achieved-cost-savings-among-all-top-diagnosis-groups-cms-reports/>
- Telehealth.HHS.gov, billing for RPM. <https://telehealth.hhs.gov/providers/best-practice-guides/telehealth-and-remote-patient-monitoring/billing-remote-patient>
