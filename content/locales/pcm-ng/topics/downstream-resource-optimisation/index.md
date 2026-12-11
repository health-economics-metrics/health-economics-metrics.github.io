# Downstream Resource Optimisation

To save one hour for senior practitioner — GP, senior registrar, consultant — often dey prevent bottleneck delays for whole multi-disciplinary team (MDT) of nurses, admin clerks, and therapists wey dey wait for clinical sign-off. Di value of opening di bottleneck na di throughput of everybody wey dey after am.

## Why e dey important

Health care dey run on authorisation chains: discharges dey wait for consultant sign-off, treatment plans dey wait for MDT review, referrals dey wait for triage. When di gate role delay, di cost no be one pesin hour — na idle or blocked time across every role wey depend on am, plus patient time wey hang (extra [bed days](../bed-days-saved/), longer [RTT waits](../referral-to-treatment/)). Na theory of constraints applied to clinical pathways: one hour wey you save *at di constraint* worth di whole system marginal throughput; one hour wey you save elsewhere worth much less.

## Di maths

```
Value of unblocking = Σ over downstream roles (blocked hours released × unit cost)
                    + pathway throughput gain × value per pathway completion

Contrast: value of the same hour saved at a non-gating role ≈ that role's
capacity value alone (see practitioner-time.md).
```

Identify di constraint from real data: where work dey queue longest? Whose inbox delays dey trace back to?

## Example wey we work out

Ward discharges need consultant review every morning. Di consultant dey spend 90 minutes per day to gather information wey scatter across systems; reviews finish by 14:00, and 6 discharges per day complete too late for dat day — each one cost bed day wey you for avoid.

Discharge summary dashboard (labs, medicines, flags in one view) cut di gathering to 20 minutes; reviews finish by 11:30:

```
Bed days avoided     = 4 of the 6 late discharges × 365 ≈ 1,460 bed days/year
Downstream unblocking: 2 discharge coordinators + pharmacy + transport
                       previously idle-then-crunched each afternoon —
                       ~3 staff-hours/day of blocked time released ≈ 1,100 hrs/yr
```

Di consultant own 70 minutes na di *smallest* part of di value — na di whole point of dis metric. Value di bed days by mechanism (see [bed days saved](../bed-days-saved/)) and di staff hours as capacity.

## How e take connect with software engineering

Dis na code review, architecture sign-off, and di staff engineer inbox. When five engineers wait one day for di one pesin wey fit approve design, di cost na five engineer-days plus one day of [cost of delay](../cost-of-delay/) on di work itself — no be one reviewer-hour. Tooling wey compress di gate role task (beta review context, automated pre-checks, dashboards wey gather wetin di approver need) dey buy system throughput, no be one pesin convenience. Measure pickup/wait time at di constraint (see [flow metrics](../flow-metrics/)) — na di software version of di 14:00 discharge cliff.

## Mistakes wey pipol dey make

- **To optimise wetin no be constraint**: fine tooling for role wey nothing dey queue behind produce near zero system value.
- **Constraint dey move**: open di consultant bottleneck and di constraint move (go pharmacy, go transport) — model di *next* constraint before you claim full throughput gains.
- **To count downstream hours as cash**: releasing blocked time na capacity, e dey under di usual [redeployment test](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/).

## Sources

- Goldratt EM, *The Goal* (theory of constraints).
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
