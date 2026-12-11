# Remote Patient Monitoring Economics

Di reimbursement and cost-offset economics of monitoring patients at home: for US, a defined CPT-code revenue stack; for national health services, avoiding admission and virtual ward economics up to full **hospital-at-home** replacement.

## Why e dey important

RPM na where device data become healthcare wey you fit bill. US Medicare structure (2025 national averages) dey unusually clear:

```
99453  setup & patient education     ~$19.73  one-time (after 16 days of data)
99454  device supply + transmission  ~$43.03  per 30 days — REQUIRES ≥16 days
                                              of readings in the 30
99457  first 20 min/month management ~$47.87  requires ≥20 logged minutes
99458  each additional 20 min        ~$38.49
```

One compliant patient-month dey stack to roughly **$90–130 PMPM**. For di cost-offset side, hospital-at-home programmes (CMS Acute Hospital Care at Home waiver: 300+ hospitals) show about $1,800–$3,000 saved per encounter compared with inpatient care, with lower readmissions and infections — di clearest proof say monitoring plus virtual care fit replace di most expensive resource for di system, di staffed bed.

## Di maths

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

## Example wey we work out

US practice enrol 400 hypertension patients; 70% meet di 16-day threshold in typical month; dem log management minutes for 60%:

```
Monthly revenue ≈ 400 × [0.70 × 43.03 + 0.60 × 47.87] = 400 × 58.84 ≈ $23,500
Annual ≈ $282,000; service cost (devices $12/mo, staff 0.8 FTE) ≈ $180,000
Margin ≈ $100k/year — and note the levers are engineering levers:
raising the 16-day compliance from 70% → 85% adds ~$31k/year
(device comfort, sync reliability, reminder design).
```

NHS mirror: 50-bed virtual ward at 80% occupancy wey replace inpatient days at £150 net saving per day ≈ 50 × 0.8 × 365 × 150 ≈ **£2.19M per year** gross — against platform, devices, and di community nursing team wey staff am.

## How e take connect with software engineering

RPM platforms na di rare product where **uptime and sync reliability turn direct to revenue** (one week of failed syncs break di 16-day gate for one cohort) and where audit-grade time tracking (di 20-minute rule) na first-class feature, no be afterthought. Build for: per-patient compliance dashboards wey show billing months wey dey at risk while you fit still recover dem; data trails wey get timestamp and show if pesin tamper (payer audits dey normal); and tuning of alert economics — every alert dey chop di monitoring team minutes, wey be both di billable unit and di scarce resource ([screening economics](../screening-economics/) govern di threshold choice).

## Mistakes wey pipol dey make

- **Enrolment ≠ revenue**: di compliant fraction na di number; model am, no assume am.
- **To transplant US codes enter NHS cases** — national health services dey buy avoiding of admission, no be CPT stacks; run di second model.
- **Offset claims at average cost** for admissions wey dia fixed costs remain (see [marginal vs average cost](../marginal-cost-vs-average-cost/)).
- **Monitoring team saturation**: alert volume dey scale with enrolment; di staffing line na di binding constraint wey most models leave comot.

## Sources

- RPM CPT codes and 2025 rates. <https://blog.prevounce.com/quick-guide-remote-patient-monitoring-rpm-cpt-codes-to-know>
- CMS hospital-at-home outcomes reporting. <https://www.mcknightshomecare.com/news/hospital-at-home-achieved-cost-savings-among-all-top-diagnosis-groups-cms-reports/>
- Telehealth.HHS.gov, billing for RPM. <https://telehealth.hhs.gov/providers/best-practice-guides/telehealth-and-remote-patient-monitoring/billing-remote-patient>
