# Bed Days Saved

One bed day na one patient wey occupy one hospital bed for one day. "Bed days saved" — through early discharge, avoiding admission, or virtual wards — na di workhorse benefit of NHS digital business cases, and di one wey pipol dey overvalue pass.

## Why e dey important

Beds na di binding constraint of acute care: when beds full, dem cancel elective surgery, ambulances queue, and emergency department back up. Interventions wey free bed days therefore carry real value — but di *kind* of value depend entirely on wetin happen to di free bed. Finance directors don learn to discount simple-minded bed-day claims heavily; to get dis arithmetic right na test of credibility.

## Di maths

```
Bed days saved = patients affected × Δ length of stay (or admissions avoided × avg LOS)

Value depends on the use of the freed capacity:
  refilled with elective activity → value = activity income or waiting-list benefit
  ward closed / flexed down      → value = staffing + running cost released (cash)
  absorbed as slack              → value ≈ marginal (hotel) cost only, £50–£150/day
```

Dem dey often quote average fully-absorbed cost of acute bed day as £400+ (National Cost Collection before ~£350 for excess bed days) — but see [marginal vs average cost](../marginal-cost-vs-average-cost/): di average almost never be di saving.

## Example wey we work out

Remote monitoring "virtual ward" let 600 patients per year go home 2 days early: 1,200 bed days saved.

- **Simple-minded claim**: 1,200 × £400 = £480,000. Wrong unless ward close.
- **Honest claim**: di trust fill di beds with elective orthopaedic patients. 1,200 bed days ÷ 3-day average stay = 400 extra elective spells at ~£6,000 income each under activity-based payment = **£2.4M of extra funded activity** (minus di marginal cost of treating dose patients), *plus* 400 patients comot from waiting list. Di virtual ward running cost (£350,000) net against dis.

Free capacity wey dem *reuse* often worth pass di simple cash claim — but na different kind of value and you must label am like dat ([cash-releasing vs non-cash-releasing](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/)).

## How e take connect with software engineering

"Server days saved" behave di same way. To decommission always-on environments only release cash when instances terminate or reservations expire; capacity wey enter back into di pool worth im marginal cost (~0 on committed spend). Di parallel discipline: for every saving wey you claim, name di *mechanism* — terminated, refilled with valuable work, or vanish. Software wey reduce hospital length of stay (discharge coordination, remote monitoring, diagnostics turnaround) suppose model all three scenarios and let di trust choose per ward.

## Mistakes wey pipol dey make

- **Average-cost valuation** of marginal capacity — di classic error.
- **To count twice**: bed days saved *and* admissions avoided *and* waiting list reduction from di same free bed.
- **To assume say di saved days na di expensive days**: di days wey you save at end of stay na di cheapest (low-acuity) days.

## Sources

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- Economics by Design, NHS cost calculator. <https://economicsbydesign.com/tools/nhs-cost-calculator/>
