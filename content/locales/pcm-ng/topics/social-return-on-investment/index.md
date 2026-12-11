# Social Return on Investment (SROI)

SROI dey extend [ROI](../return-on-investment/) go outcomes wey market no dey price — wellbeing, social connection, environmental impact — by putting money on dem with financial proxies, for *all* stakeholders wey e affect.

## Why e dey important

Plenty of wetin health and community interventions dey produce no dey ever touch budget line: loneliness wey reduce, relief for carers, employment gains, dignity. SROI, wey Social Value International seven principles dey govern (carry stakeholders along, value wetin matter, no over-claim, dey transparent, verify…), dey produce statements like "£3.20 of social value per £1 wey you invest." UK public procurement social value requirements make SROI-style evidence matter for business: bids for public contracts (including NHS) dey score points for social value wey you demonstrate.

## Di maths

```
SROI ratio = PV(monetized social outcomes) / PV(investment)

For each outcome:
  value = quantity × financial proxy × attribution × (1 − deadweight) × (1 − displacement)

deadweight   = would have happened anyway
attribution  = share caused by others
displacement = benefit moved from elsewhere rather than created
drop-off     = decay of the outcome over years
```

Di adjustment factors na di integrity of di method: without dem, SROI na fiction wey wear currency sign.

## Example wey we work out

Befriending app wey connect lonely old pipol with volunteers; programme cost £200,000 per year; 1,500 active pairs.

```
Outcome: reduced loneliness for 1,500 people
  proxy: wellbeing valuation of "relief from loneliness" ≈ £1,800/person/yr
  deadweight 25% (some would have found connection anyway)
  attribution 80% (some credit to other services)

Value = 1,500 × 1,800 × 0.80 × 0.75 = £1,620,000

Outcome: reduced GP visits, 1,500 × 1.2 visits × £42 = £75,600 (payer-real)

SROI = (1,620,000 + 75,600) / 200,000 ≈ 8.5 : 1
```

Notice say di ratio na 96% proxy-valued wellbeing and 4% hard cash. Dat na legitimate SROI — but you must present am as social value, no ever let am imply say £1.7M fit enter bank.

## How e take connect with software engineering

SROI na di honest framework for engineering work wey im beneficiaries dey outside di team wey dey pay: open-source maintenance, accessibility improvements, platform work wey oda teams dey consume, investment for developer community. Di mechanics wey transfer: identify all stakeholders, put money with proxies wey you state, and apply deadweight/attribution discounts (dat OSS fix for happen anyway? how much of di gain na your work vs di ecosystem own?). Di discipline of *discounting your own impact claims* na wetin separate SROI from marketing number.

## Mistakes wey pipol dey make

- **To shop for proxy**: to choose di most generous wellbeing valuation wey dey.
- **To skip deadweight/attribution** — di most common inflation, wey often double di ratio.
- **To compare ratios across studies**: SROI ratios dey sensitive to method; compare only inside one consistent framework.
- **To present social value as cashable savings** to budget holder.

## Sources

- Social Value International, Guide to SROI. <https://www.socialvalueint.org/guide-to-sroi>
- UK Government guide to SROI. <https://www.gov.uk/government/publications/a-guide-to-social-return-on-investment>
