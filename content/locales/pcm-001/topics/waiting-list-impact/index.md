# Waiting List Impact

Waiting list impact dey turn saved clinical capacity into patients wey comot from (or move faster through) di waiting list. To turn saved hours into extra clinic slots dey reduce di size of trust waiting list direct — di most concrete way to show health system wetin di free capacity dey *for*.

## Why e dey important

Di elective waiting list na di biggest NHS challenge since di pandemic (im size na national political metric), and every trust dey run elective recovery programme against am. Business case wey talk say "e save 2,000 nurse-hours" dey abstract; one wey talk say "e create 4,000 extra appointment slots, see 3,800 waiting patients, cut di specialty list by 9%" na story wey Chief Operating Officer fit carry go dia board. Waiting list impact na di natural *unit of account* for [non-cash-releasing capacity](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/).

## Di maths

```
Extra slots        = hours released / slot duration × utilization
Patients seen      = extra slots × (1 − DNA rate)
List reduction     = patients seen − induced new demand
Waiting-time gain  = queueing improvement from higher service rate
                     (for stable queues, cutting the backlog N by ΔN at
                     service rate μ pulls everyone forward ~ΔN/μ)
```

Health value of shorter waits: patients dey spend fewer weeks for di lower pre-treatment utility state — di QALY arithmetic for [referral-to-treatment](../referral-to-treatment/).

## Example wey we work out

Ambient documentation software save each of 20 clinic nurses 45 minutes per day. Over 250 days: 20 × 0.75 × 250 = 3,750 hours per year.

```
Slots (30 min, 85% usable) = 3,750 / 0.5 × 0.85 = 6,375 slots
Patients seen (7% DNA)     = 6,375 × 0.93       ≈ 5,929/year
```

For specialty with list of 12,000 patients and 24,000 appointments per year of capacity wey match demand, about 5,900 extra appointments cut average waits by roughly one quarter — e move di trust well well toward di 18-week standard without hiring. At about £160 scheme value per attendance di activity worth ~£949,000 per year (see [national tariff and unit costs](../national-tariff-and-unit-costs/)) — but present di *waiting list* framing first; na di one dem dey manage di system on.

## How e take connect with software engineering

Waiting list na backlog, and backlog burndown economics dey transfer both ways. From health to software: value backlog reduction by how long *users* dey wait for value, no be by items wey you close ([cost of delay](../cost-of-delay/) per queued item). From software to health: Little's Law talk say di list dey shrink only if service rate pass arrival rate — capacity gains wey rising referrals swallow leave waits as e be, so model arrivals too. And for both areas, prioritise by value wey you weigh by severity (clinical urgency categories ↔ [severity modifiers](../qaly-shortfall-and-severity-modifiers/)), no be first come first served.

## Mistakes wey pipol dey make

- **Slots ≠ patients**: to forget DNA rates and small small pieces of released time wey you no fit use.
- **Induced demand**: extra capacity wey pipol see dey attract referrals; net impact on di list smaller pass di gross.
- **To claim cash**: waiting list impact na capacity value; di cash claim (outsourcing of backlog work wey you avoid) na different line — see [avoidable outsourcing costs](../avoidable-outsourcing-costs/).

## Sources

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
