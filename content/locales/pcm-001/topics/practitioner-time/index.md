# Practitioner Time

Practitioner time na di scarcest resource for most health systems. To measure di value of saving clinician some minutes every day, you need move from simple wage maths to **opportunity cost and system capacity**: for national health service, practitioner time na rigid operational bottleneck, no be cost line wey dey flex.

## Why e dey important

You no fit quickly make more GPs, consultants, or specialist nurses — training pipelines dey take 5–15 years, and vacancies dey always. So one hour of practitioner time wey you save no be "wages wey you avoid" (dem still dey pay di practitioner); na *bottleneck capacity wey you release*, and bottleneck capacity worth wetin di bottleneck dey produce. Na why claims of "e save 10 minutes per consultation" be both di most common and di most wrongly priced line for digital health.

## Di maths

Three levels of valuation, from less honest to more honest:

```
1. Wage basis:        hours × loaded salary rate (PSSRU unit costs)
                      — what the time costs, not what it produces
2. Output basis:      hours → appointments/procedures enabled × scheme value
                      (see national-tariff-and-unit-costs.md)
3. Bottleneck basis:  if this role gates a whole pathway, hours × value of
                      pathway throughput released (theory of constraints)
```

Fragmentation discount: time wey you save in small pieces below usable size (like 3 minutes scattered across clinic) no dey redeploy well; apply utilisation factor wey you declare.

## Example wey we work out

Ambient scribing save GP 2 minutes per consultation, 30 consultations per day: 60 minutes per day, or **220 hours per year per GP** over 220 working days.

```
Wage basis:   220 × £80 (loaded GP hour, PSSRU-region) ≈ £17,600/GP/year
Output basis: 60 min/day = 5 extra 12-min consultations/day
              = 1,100 extra appointments/GP/year × £42 ≈ £46,200/GP/year
              — or the same appointments absorbed as reduced overtime and
              safer, unhurried consultations (qualitative line)
```

Across federation of 50 GPs di output-basis capacity worth ~£2.3M per year — as long as di minutes real (you measure am, no be vendor claim), consolidated (whole consultations, no be pieces), and redeployed (see [cash-releasing vs non-cash-releasing](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/)).

## How e take connect with software engineering

Senior engineer time behave di same: e be di bottleneck wey designs, reviews, and incidents dey pass through, so value am by wetin di bottleneck dey control, no be by salary. Di same three-level valuation apply to any claim of "AI save each developer X minutes" — wage maths dey flatter small numbers; di honest questions na whether minutes gather into blocks wey you fit use and wetin di released capacity actually produce. See [downstream resource optimization](../downstream-resource-optimisation/) for di multiplier when di saved hour belong to di pesin wey everybody else dey wait for.

## Mistakes wey pipol dey make

- **Minutes × salary = savings** — di classic blow-up; na capacity, and only at di utilisation wey you state.
- **To ignore di size problem**: 12 × 5-minute savings ≠ one free hour.
- **To value all roles di same**: one hour of di pathway bottleneck worth many times one hour of role wey no dey block anybody.

## Sources

- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
