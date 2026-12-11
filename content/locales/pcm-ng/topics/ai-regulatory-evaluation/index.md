# AI Regulatory Evaluation

Di regulatory frameworks wey govern AI for health care — FDA Software as a Medical Device (SaMD) regime with **Predetermined Change Control Plans (PCCPs)**, and real-world evaluation programmes like di NHS AI in Health and Care Award — and wetin dem cost and enable economically.

## Why e dey important

Regulation dey determine both di **evidence cost of entering market** and di **cost of every model update wey follow** — for AI products, di second one often matter pass. FDA traditional mode (lock di model; clear again for changes) make continuous improvement economically brutal. Di **PCCP guidance (finalised December 2024)** change di economics: manufacturer fit pre-authorise *specified* future model updates — description of planned changes, modification protocol (how dem go validate each), and impact assessment — so approved improvements fit ship without new submission. Over 1,000 AI-enabled devices get FDA authorisation; FDA now also dey ask about real-world performance monitoring (pre-specified metrics: baseline FP/FN rates, calibration drift, domain shift indicators).

## Di maths

PCCP na [DORA lead time](../dora-metrics/) economics applied to regulated models:

```
Cost per model update (traditional) = re-submission cost + review delay × CoD
Cost per model update (PCCP-scoped) = protocol-execution cost only

Update economics over a product life:
  N updates × (submission cost + months of review × cost-of-delay per month)
  vs one-time PCCP authoring cost + N × protocol executions
```

For di NHS AI Award pattern, di metric set broad pass accuracy: independent real-world evaluations dey assess clinical performance, workflow/implementation effects, and economic impact — di full [efficacy → effectiveness → cost-effectiveness](../ai-developer-productivity/) pipeline wey don become institution.

## Example wey we work out

Radiology AI vendor plan quarterly model improvements over 3 years (12 updates):

```
Traditional: 12 × (£80k submission + 4 months × £50k/month delayed-benefit CoD)
           = 12 × £280k = £3.36M
PCCP route:  £250k PCCP authoring + 12 × £30k protocol execution = £610k
Saving ≈ £2.75M — and patients receive each improvement ~4 months sooner:
12 × 4 months × the update's clinical benefit, a QALY line in its own right.
```

PCCP na regulatory recognition say **deployment frequency get clinical value** — di repo master causal chain, wey regulator endorse.

## How e take connect with software engineering

To engineer di PCCP well na software problem: pre-specified evaluation suites, versioned datasets, automated validation pipelines, drift monitoring — di regulated cousin of continuous deployment, where di "deploy gate" na validated protocol instead of code review. Teams wey get mature eval infrastructure ([AI quality metrics](../ai-quality-metrics/)) dey get PCCPs cheap; teams wey no get dey discover say di regulatory limit na really engineering maturity limit. For products wey dey enter NHS, di parallel stack na DTAC (clinical safety, data protection, interoperability) plus [NICE ESF](../nice-evidence-standards-framework/) evidence tiers — budget all of dem as market entry [TCO](../total-cost-of-ownership/).

## Mistakes wey pipol dey make

- **Dreams of PCCP scope creep**: only *specified* modification types dem pre-authorise; architecture changes or new intended uses still need full review.
- **Real-world drift wey nobody monitor**: authorisation at launch performance + quiet population drift = product wey dey perform outside im cleared envelope; monitoring na both regulatory expectation and self-defence.
- **To confuse clearance with value**: FDA/UKCA clearance no mean say anybody go pay — dat one na di [HTA](../health-technology-assessment/) hurdle, wey you run separate.

## Sources

- FDA, AI-enabled device software / SaMD. <https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-software-medical-device>
- PCCP implementation guidance analysis. <https://intuitionlabs.ai/articles/fda-pccp-implementation-guide-ai-ml-samd>
- NHS England, lessons from AI in Health and Care Award real-world evaluations. <https://www.england.nhs.uk/long-read/planning-and-implementing-real-world-ai-evaluations-lessons-from-the-ai-in-health-and-care-award/>
