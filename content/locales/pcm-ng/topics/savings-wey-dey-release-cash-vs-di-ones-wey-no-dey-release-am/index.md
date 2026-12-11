# Savings Wey Dey Release Cash vs Di Ones Wey No Dey Release Am

Cash-releasing savings dey reduce actual spending — one budget line go small. Non-cash-releasing savings dey free time or capacity wey dem go *use again* instead of bank am. Finance directors for health system dey treat dem as different animals, and you too suppose.

## Why e dey important

Na dis be di sharpest test of honesty wey dem dey apply to any digital business case for national health service. NHS benefit frameworks clearly put every claimed benefit inside cash-releasing, non-cash-releasing, or qualitative. Most digital health "savings" — clinician minutes saved per patient, faster documentation — na non-cash-releasing: dem get value, but dem no dey reduce di deficit. Trust CFO wey get funding gap fit only spend cash. See also [hard cash-releasing savings](../hard-cash-releasing-savings/).

## Di maths

```
Cash-releasing saving   = budget line before − budget line after
                          (must be extractable: a cancelled contract, closed ward,
                           reduced agency spend, avoided purchase)

Non-cash-releasing value = time released × unit cost of that time
                          (valued at opportunity cost; the money is NOT extractable)
```

Di same physical event (one hour saved) go land for one category or di oda, depend on wetin happen next:

```
hour saved → overtime/agency shift cancelled        → cash-releasing
hour saved → clinician sees one more waiting patient → non-cash-releasing (capacity)
hour saved → absorbed into slack, nothing changes    → no benefit at all
```

## Example wey we work out

Software save each of 100 nurses 30 minutes every shift. Dat na 100 × 0.5 × 5 shifts per week × 46 weeks ≈ 11,500 hours per year. At Band 5 employer cost of about £25 per hour, di sweet headline na £287,500 per year.

Di honest split:

- 20% of di time land where wards dey currently pay bank/agency premium to cover documentation overrun: 2,300 hours × £35 agency rate = **£80,500 cash-releasing** (shifts wey dem truly no book).
- 60% go to direct patient care: 6,900 hours × £25 = **£172,500 non-cash-releasing capacity** — real value, report am separate, never call am "savings."
- 20% disappear inside break and interruption: **£0**. To claim am na fiction.

Business case wey present £80.5k cash + £172.5k capacity get credibility. Di one wey present £287.5k "savings" go get rejected by di first accountant wey read am.

## How e take connect with software engineering

Di same logic dey govern ROI of AI coding assistant: "30 minutes per developer every day" na non-cash-releasing capacity unless headcount, contractor spend, or cloud cost actually drop. Report di categories separate:

- Cash-releasing: contractor engagements wey dem cancel, tool licences wey dem decommission, cloud spend wey reduce.
- Capacity: features wey ship quicker (value via [cost of delay](../cost-of-delay/)), backlog wey dem burn down.
- Nothing: minutes saved wey scatter into context switching.

Also track *where di released time actually go* — benefits realisation ([benefits-realization.md](../benefits-realisation/)) dey exist because claimed capacity gains dey often vanish when dem audit am.

## Mistakes wey pipol dey make

- **To multiply minutes by salary and call am savings** — di number one sin.
- **To value released time at average loaded cost** when di marginal use of dat time no get much value — see [marginal vs average cost](../marginal-cost-vs-average-cost/).
- **To count di same hour twice**: as cash (shift wey dem avoid) and as capacity (extra patients wey dem see).

## Sources

- NHS Digital connectivity business case guidance, economic case (benefit categories). <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
