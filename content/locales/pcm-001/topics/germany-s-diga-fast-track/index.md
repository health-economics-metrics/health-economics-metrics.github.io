# Germany's DiGA Fast-Track

DiGA (Digitale Gesundheitsanwendungen) na Germany statutory "apps on prescription" pathway — di first national system for di world where doctors dey prescribe approved health apps and statutory insurance must reimburse dem. Na di leading live experiment for paying for digital therapeutics at national scale.

## Why e dey important

DiGA answer di question wey every digital health company dey ask — "who go actually pay?" — with law (di DVG, 2019). Di design remarkable:

- **Fast decision**: BfArM (di regulator) must decide within 3 months.
- **Provisional listing**: apps fit list for 12 months *while dem still dey generate evidence* — dem dey earn revenue during dia main study.
- **Evidence deadline**: prove "positive healthcare effect" (medical benefit, or structural/procedural improvement wey matter to patient) through comparative study — usually RCT — or dem go delist you. Roughly half of provisional entries no dey convert.
- **Pricing**: manufacturer dey set year-1 price freely; after dat dem negotiate with di insurers federation. Median first 3-month prices dey around €500; performance-based pricing elements dey come from 2026.

Market reality check (research reach end of 2024): ~68 apps listed, &gt;1M total prescriptions, ~81% of prescriptions activated, ~€234M total insurer spend — real market, but modest compared with di hype, and adherence after activation still be di weak point.

## Di maths

Di commercial model wey every DiGA founder dey run:

```
Revenue = prescriptions × activation rate × price per prescription period
Evidence cost = pivotal RCT (typically €1M–3M) within the 12-month window
Expected value = P(evidence succeeds) × steady-state revenue − evidence cost

With ~50% conversion failure, P must be honestly assessed — half the field
spends the RCT money and loses the listing.
```

## Example wey we work out

Depression management app list provisionally at €450 per quarter:

```
Year 1: 20,000 prescriptions × 81% activation × €450 ≈ €7.3M revenue
RCT cost: €2M, running concurrently
Outcome A (evidence positive): permanent listing, negotiated price ~€380,
  steady state 60,000 scripts/yr ≈ €18.5M/yr
Outcome B (evidence fails): delisted at month 12; revenue stops.
```

Di provisional year dey finance evidence generation — di main innovation of di pathway. Compare with di traditional sequence (evidence first, revenue years later), wey dey starve exactly di products wey DiGA want make dem exist.

## How e take connect with software engineering

DiGA pattern — **provisional adoption with pre-registered success metric and automatic expiry** — you fit copy am direct for engineering tool governance: ship di tool to production users for 12 months, pre-register di metric (time saved wey you measure, incident reduction), auto-expire unless di evidence land. E solve di pilot paradox (tools wey need scale to prove value never get scale) without giving permanent tenure to tech wey never prove. Di 81% activation/low adherence data also carry product lesson: prescription (or executive order) get installs; only product quality get sustained use — see [adherence and persistence](../adherence-and-persistence/).

## Mistakes wey pipol dey make

- **To take listing as finish line** — prescriptions need prescriber trust; many listed DiGAs dey see small small volume.
- **To underpower di main study** to save money during di revenue year — na false economy wey explain much of di 50% failure rate.
- **To carry di model go without di payer**: DiGA work because reimbursement na by law; copy without compulsory payment na just pilot programme.

## Sources

- Analysis of the DiGA market, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- DiGA pricing trends, npj Digital Medicine 2025. <https://www.nature.com/articles/s41746-025-01879-6>
- BfArM, Digital Health Applications. <https://www.bfarm.de/EN/Medical-devices/Tasks/DiGA-and-DiPA/Digital-Health-Applications/_node.html>
