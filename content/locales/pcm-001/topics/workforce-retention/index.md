# Workforce Retention

Workforce retention economics dey measure wetin staff turnover cost health system — recruitment, onboarding, vacancy cover — and therefore wetin software wey reduce admin burnout worth. Burnout from repeating admin data tasks na one main driver of staff leaving and sickness absence for NHS.

## Why e dey important

When clinician comot, di trust dey pay three times: to recruit replacement (adverts, agency fees, interviews), to onboard dem (months of reduced productivity, supervision), and to cover di vacancy meanwhile — usually with agency or locum staff at 2–3× di normal Agenda for Change rates (see [avoidable outsourcing costs](../avoidable-outsourcing-costs/) and [hard cash-releasing savings](../hard-cash-releasing-savings/)). Because turnover costs na real cash, retention improvements dey among di few workforce benefits wey finance director fit bank. Admin friction dey consistently among di top drivers of clinical burnout wey pipol talk, so na cost wey software fit address.

## Di maths

```
Cost per leaver = recruitment cost + onboarding/productivity-ramp cost
                + vacancy cover premium × vacancy duration

Annual turnover cost = headcount × turnover rate × cost per leaver

Value of software  = headcount × Δturnover rate × cost per leaver
                   + sickness-absence reduction × cover cost/day
```

Di causal chain get two links wey you estimate — software → burnout/friction, and burnout → turnover — so show evidence for both (staff surveys before/after; published burnout-attrition associations) and keep di claimed Δ modest.

## Example wey we work out

Trust employ 1,200 nurses; turnover 11% per year. Cost per leaver:

```
Recruitment ≈ £4,500;  onboarding/ramp ≈ £6,000
Vacancy cover: 4 months × 0.6 WTE covered by agency premium ≈ £8,000
Total ≈ £18,500 per leaver
Baseline turnover cost = 1,200 × 0.11 × 18,500 ≈ £2.44M/year
```

Software wey reduce documentation burden (auto-filled assessments, single sign-on, dictation) fit reasonably move turnover by 1 percentage point:

```
Value = 1,200 × 0.01 × 18,500 = £222,000/year cash-relevant
```

1-point claim wey staff survey friction scores support get credibility; 4-point claim no get. Run di [tornado](../sensitivity-analysis/) on Δturnover: e dey dominate everytin else for di model.

## How e take connect with software engineering

Engineering retention maths na di same and e worse documented: to replace senior engineer cost 6–12 months of loaded salary (recruiting, ramp up, lost context), so org of 200 pipol with 15% attrition dey burn millions every year on churn. Developer experience investment ([SPACE and DevEx](../space-and-devex/)) na direct version of documentation burden relief for nurses — and you suppose justify am di same way: measured friction scores, modest claimed effect on attrition, cost per leaver from your own finance data. Di health economics discipline to copy na *to cost di leaver honestly* instead of arguing whether pipol "really" comot because of tooling.

## Mistakes wey pipol dey make

- **To attribute all turnover movement to your intervention** — labour markets dey move turnover far more pass software; use control groups or at least adjust for sector trend.
- **To count twice**: retention savings and agency spend savings overlap (vacancy cover *na* agency spend); reconcile di lines.
- **To ignore di lag**: attrition wey burnout drive dey respond to friction changes over 1–2 years, no be next quarter.

## Sources

- NHS England, reducing agency spend. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Staff Survey (burnout and intention-to-leave data). <https://www.nhsstaffsurveys.com/>
