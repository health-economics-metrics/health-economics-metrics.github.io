# Health Economics Metrics

Full introduction to health economics maths, examples, and reasoning. Each file cover one metric or concept: definition, why e dey important, di maths, example wey we work out, how e take connect with software engineering, mistakes wey pipol dey make, and sources.

You just dey come? Start with [Opportunity Cost](locales/en-gb-oxendict/topics/opportunity-cost/), [Quality-Adjusted Life Year (QALY)](locales/en-gb-oxendict/topics/quality-adjusted-life-year/), and [Cost of Delay (CoD)](locales/en-gb-oxendict/topics/cost-of-delay/) — di three ideas wey everytin else dey build on.

## Foundations of economic reasoning

- [Opportunity Cost](locales/en-gb-oxendict/topics/opportunity-cost/) — di value of di best oda option wey you lef; why fixed budget make every choice push anoda tin comot
- [Discounting and Time Preference](locales/en-gb-oxendict/topics/discounting-and-time-preference/) — present values, di 3.5% Green Book/NICE rate
- [Analysis Perspective](locales/en-gb-oxendict/topics/analysis-perspective/) — payer vs provider vs society: whose cost dey count
- [Time Horizon](locales/en-gb-oxendict/topics/time-horizon/) — how long to count costs and effects, and horizon gaming
- [Marginal Cost vs Average Cost](locales/en-gb-oxendict/topics/marginal-vs-average-cost/) — why to free one bed no dey save im average cost
- [Savings Wey Dey Release Cash vs Di Ones Wey No Dey Release Am](locales/en-gb-oxendict/topics/cash-releasing-vs-non-cash-releasing/) — di honesty test for every claim of "time wey we save"
- [Sensitivity Analysis](locales/en-gb-oxendict/topics/sensitivity-analysis/) — tornado diagrams; which assumption dey carry your case
- [Probabilistic Sensitivity Analysis (PSA)](locales/en-gb-oxendict/topics/probabilistic-sensitivity-analysis/) — Monte Carlo, CEACs, probability say you correct
- [Expected Value of Perfect Information (EVPI)](locales/en-gb-oxendict/topics/expected-value-of-perfect-information/) — price di pilot before you run am
- [Expected Value of Sample Information (EVSI)](locales/en-gb-oxendict/topics/expected-value-of-sample-information/) — price one *specific* study wey dem propose, no be to comot all uncertainty
- [Real Options Valuation](locales/en-gb-oxendict/topics/real-options-valuation/) — price di option to expand phased project later, instead of di option to gather information first
- [Human Capital Approach vs Friction Cost Method](locales/en-gb-oxendict/topics/human-capital-and-friction-cost/) — two ways to value lost productivity, 2x+ difference for di cost wey dem report
- [Dominance and Di Efficiency Frontier](locales/en-gb-oxendict/topics/dominance-and-efficiency-frontier/) — comot options wey nobody suppose pick

## Outcome measures

- [Quality-Adjusted Life Year (QALY)](locales/en-gb-oxendict/topics/quality-adjusted-life-year/) — di common currency of health value
- [Disability-Adjusted Life Year (DALY)](locales/en-gb-oxendict/topics/disability-adjusted-life-year/) — di mirror for di burden side; di global health metric
- [EQ-5D](locales/en-gb-oxendict/topics/eq-5d/) — di instrument behind most QALY utility weights
- [Time Trade-Off (TTO) Utility Elicitation](locales/en-gb-oxendict/topics/time-trade-off-utility/) — how dem actually collect utility weight from pesin
- [Incremental Cost-Effectiveness Ratio (ICER)](locales/en-gb-oxendict/topics/incremental-cost-effectiveness-ratio/) — extra cost per extra unit of health
- [Willingness-to-Pay Thresholds](locales/en-gb-oxendict/topics/willingness-to-pay-thresholds/) — NICE £20–30k/QALY and di oda lines for di world
- [Value of a Statistical Life (VSL)](locales/en-gb-oxendict/topics/value-of-a-statistical-life/) — di labour market alternative to threshold-based valuation
- [Net Monetary Benefit (NMB)](locales/en-gb-oxendict/topics/net-monetary-benefit/) — value minus cost, done well
- [Life-Years Gained (LYG)](locales/en-gb-oxendict/topics/life-years-gained/) — survival maths, and di evLYG equity version
- [Health-Adjusted Life Expectancy (HALE)](locales/en-gb-oxendict/topics/health-adjusted-life-expectancy/) — accounting of healthy years for whole population
- [QALY Shortfall and Severity Modifiers](locales/en-gb-oxendict/topics/qaly-shortfall-and-severity-modifiers/) — why QALYs of sicker pipol count more
- [Work Productivity and Activity Impairment (WPAI)](locales/en-gb-oxendict/topics/work-productivity-and-activity-impairment/) — absence vs presence-but-low-output, di hidden half of di cost

## Types of economic analysis

- [Cost-Effectiveness Analysis (CEA)](locales/en-gb-oxendict/topics/cost-effectiveness-analysis/) — cost per natural unit of outcome
- [Cost-Utility Analysis (CUA)](locales/en-gb-oxendict/topics/cost-utility-analysis/) — cost per QALY; compare interventions wey no be di same
- [Cost-Benefit Analysis (CBA)](locales/en-gb-oxendict/topics/cost-benefit-analysis/) — everytin in money; Green Book NPV
- [Cost-Minimisation Analysis (CMA)](locales/en-gb-oxendict/topics/cost-minimization-analysis/) — di cheapest option, after you prove equivalence
- [Cost-Consequence Analysis (CCA)](locales/en-gb-oxendict/topics/cost-consequence-analysis/) — di table wey separate everytin; wetin NICE prefer for digital health
- [Budget Impact Analysis (BIA)](locales/en-gb-oxendict/topics/budget-impact-analysis/) — whether you fit afford am, wey differ from value
- [Return on Investment (ROI)](locales/en-gb-oxendict/topics/return-on-investment/) — di shared metric, with parameters wey you declare
- [Social Return on Investment (SROI)](locales/en-gb-oxendict/topics/social-return-on-investment/) — put money on wetin market no dey price
- [Cross-Currency ICER Comparison](locales/en-gb-oxendict/topics/cross-currency-icer-comparison/) — PPP vs market FX; di conversion choice wey fit flip adoption decision

## Health system operational economics

- [Bed Days Saved](locales/en-gb-oxendict/topics/bed-days-saved/) — di workhorse benefit, and im valuation traps
- [Length of Stay (LOS)](locales/en-gb-oxendict/topics/length-of-stay/) — di hospital cycle time
- [Readmission Rate](locales/en-gb-oxendict/topics/readmission-rate/) — di health system change failure rate
- [Did-Not-Attend (DNA) Rate](locales/en-gb-oxendict/topics/did-not-attend-rate/) — missed appointments; di purest waste metric
- [Emergency Attendance Avoidance](locales/en-gb-oxendict/topics/emergency-attendance-avoidance/) — economics of intervening upstream
- [National Tariff and Unit Costs](locales/en-gb-oxendict/topics/national-tariff-and-unit-costs/) — di NHS price book and costing infrastructure
- [Referral to Treatment (RTT)](locales/en-gb-oxendict/topics/referral-to-treatment/) — di 18-week standard as lead-time metric
- [Waiting List Impact](locales/en-gb-oxendict/topics/waiting-list-impact/) — turn saved hours into patients wey dem see
- [Practitioner Time](locales/en-gb-oxendict/topics/practitioner-time/) — value bottleneck capacity, no be wages
- [Workforce Retention](locales/en-gb-oxendict/topics/workforce-retention/) — cost of staff leaving and burnout economics
- [Avoidable Outsourcing Costs](locales/en-gb-oxendict/topics/avoidable-outsourcing-costs/) — bring back work wey dem do at expensive rate
- [Downstream Resource Optimisation](locales/en-gb-oxendict/topics/downstream-resource-optimization/) — open di role wey everybody dey wait for
- [Earlier Intervention](locales/en-gb-oxendict/topics/earlier-intervention/) — economics of treating before e progress
- [Value-Generating Capacity (Operational Turnaround)](locales/en-gb-oxendict/topics/value-generating-capacity-operational-turnaround/) — make capacity without hiring
- [Hard Cash-Releasing Savings (Deficit Defence)](locales/en-gb-oxendict/topics/hard-cash-releasing-savings-deficit-defence/) — delete budget lines; di CFO metric

## HTA frameworks and prevention economics

- [Health Technology Assessment (HTA)](locales/en-gb-oxendict/topics/health-technology-assessment/) — NICE, ICER (US), CADTH: who dey decide wetin worth buying
- [Markov Cohort Simulation](locales/en-gb-oxendict/topics/markov-cohort-simulation/) — how dem actually simulate multi-cycle HTA model cohort by cycle
- [NICE Evidence Standards Framework (ESF)](locales/en-gb-oxendict/topics/nice-evidence-standards-framework/) — evidence requirements by risk tier for digital health
- [Germany's DiGA Fast-Track](locales/en-gb-oxendict/topics/diga-fast-track/) — apps on prescription; provisional listing with evidence deadline
- [Number Needed to Treat (NNT)](locales/en-gb-oxendict/topics/number-needed-to-treat/) — effort-per-benefit units wey keep claims honest
- [Population Attributable Fraction (PAF)](locales/en-gb-oxendict/topics/population-attributable-fraction/) — how much disease burden one risk factor really worth chasing
- [Prevention Economics](locales/en-gb-oxendict/topics/prevention-economics/) — why prevention cost-effective but hardly cost-saving
- [Screening Economics](locales/en-gb-oxendict/topics/screening-economics/) — Wilson–Jungner, PPV collapse at low prevalence, alert fatigue
- [Number Needed to Screen (NNS)](locales/en-gb-oxendict/topics/number-needed-to-screen/) — NNT version for screening programme level
- [Avoided Downstream Costs](locales/en-gb-oxendict/topics/avoided-downstream-costs/) — cost offsets and di rules wey make dem believable
- [Multi-Criteria Decision Analysis (MCDA)](locales/en-gb-oxendict/topics/multi-criteria-decision-analysis/) — weighted scoring when one threshold no reach
- [Carbon Footprint per QALY](locales/en-gb-oxendict/topics/carbon-footprint-per-qaly/) — NHS net-zero commitment meet cost-per-QALY

## Software engineering and digital delivery

- [Cost of Delay (CoD)](locales/en-gb-oxendict/topics/cost-of-delay/) — £ per week or QALYs per week of no delivery; di master bridge metric
- [DORA Metrics](locales/en-gb-oxendict/topics/dora-metrics/) — delivery performance, translated into health economics language
- [Flow Metrics](locales/en-gb-oxendict/topics/flow-metrics/) — Little's Law, WIP, flow efficiency; di shared queueing maths of hospitals and pipelines
- [WSJF and CD3](locales/en-gb-oxendict/topics/wsjf-and-cd3/) — prioritisation by value density; backlog as QALY league table
- [SPACE and DevEx](locales/en-gb-oxendict/topics/space-and-devex/) — productivity with many dimensions; di EQ-5D lesson for engineering metrics
- [Technical Debt](locales/en-gb-oxendict/topics/technical-debt/) — principal, interest, and chronic disease economics for codebases
- [Total Cost of Ownership (TCO)](locales/en-gb-oxendict/topics/total-cost-of-ownership/) — maintenance na 50–80%; di simple-minded drug-price error for software
- [Cloud Unit Economics (FinOps)](locales/en-gb-oxendict/topics/cloud-unit-economics/) — cost per unit of output; di digital service reference cost
- [Exact-Cents Cost Allocation](locales/en-gb-oxendict/topics/exact-cents-cost-allocation/) — di largest remainder method; split total so di parts add back exactly
- [Currency-Safe Cost Rollup](locales/en-gb-oxendict/topics/currency-safe-cost-rollup/) — exact decimal `Money`, no be `f64`, for totals wey must match to di penny
- [Build vs Buy](locales/en-gb-oxendict/topics/build-vs-buy/) — comparison wey adjust for risk, with di delay term priced
- [Benefits Realisation](locales/en-gb-oxendict/topics/benefits-realization/) — audit say di forecast benefits actually happen
- [GDS Service Metrics](locales/en-gb-oxendict/topics/gds-service-metrics/) — cost per transaction, satisfaction, completion, take-up

## AI acceleration

- [AI Developer Productivity](locales/en-gb-oxendict/topics/ai-developer-productivity/) — Copilot RCT vs METR RCT; efficacy vs effectiveness
- [AI Return on Investment](locales/en-gb-oxendict/topics/ai-return-on-investment/) — di finding say 95% get no return and wetin di 5% do different
- [Inference Unit Economics](locales/en-gb-oxendict/topics/inference-unit-economics/) — cost per token, and modelling price wey dey fall non-stop
- [AI Quality Metrics](locales/en-gb-oxendict/topics/ai-quality-metrics/) — hallucination rates as harm rates wey get price
- [Clinical AI Evaluation](locales/en-gb-oxendict/topics/clinical-ai-evaluation/) — sensitivity, specificity, AUROC, and why prevalence dey rule di economics
- [AI Regulatory Evaluation](locales/en-gb-oxendict/topics/ai-regulatory-evaluation/) — FDA SaMD, PCCPs, and economics of model updates

## Consumer health apps and devices

- [Engagement Metrics](locales/en-gb-oxendict/topics/engagement-metrics/) — engagement as clinical dose
- [Retention and Churn](locales/en-gb-oxendict/topics/retention-and-churn/) — di law of attrition; retention curves as treatment windows
- [Activation and Uptake](locales/en-gb-oxendict/topics/activation-and-uptake/) — di front gates of di value funnel
- [Adherence and Persistence](locales/en-gb-oxendict/topics/adherence-and-persistence/) — MPR, PDC, effective engagement, minimum effective dose
- [Patient-Reported Outcomes (PROMs, PREMs, MCID)](locales/en-gb-oxendict/topics/patient-reported-outcomes/) — PROMs, PREMs, and di MCID honesty bar
- [Digital Endpoints and Biomarkers](locales/en-gb-oxendict/topics/digital-endpoints-and-biomarkers/) — from sensor telemetry to evidence of regulator grade
- [Wearable Validation](locales/en-gb-oxendict/topics/wearable-validation/) — MAPE, agreement statistics, wear time, completeness
- [Remote Patient Monitoring Economics](locales/en-gb-oxendict/topics/remote-patient-monitoring-economics/) — CPT code stacks and hospital-at-home replacement
- [Health App Unit Economics](locales/en-gb-oxendict/topics/health-app-unit-economics/) — CAC, LTV, PMPM, and ROI vs VOI
- [Reach and Equity](locales/en-gb-oxendict/topics/reach-and-equity/) — RE-AIM; population impact = reach × effectiveness
- [Concentration Index](locales/en-gb-oxendict/topics/concentration-index/) — formal statistical measure of health inequality wey relate to socioeconomic status

## How fresh di benchmarks be

Many figures wey dem quote dey refresh every year (NHS unit costs, payment scheme prices, DORA clusters, DiGA counts, LLM prices). Each document put date on im benchmarks inside di text; check dem again before you use am for real business case.

## Claude skills

Dis repo come with two [Claude Skills](https://code.claude.com/docs/en/skills) — drop any one inside project `.claude/skills/` (or point Claude to dis repo `skills/`) to put dis book to work direct inside agentic coding session:

- [health-economics-metrics-skill](https://github.com/health-economics-metrics/health-economics-metrics/blob/main/skills/health-economics-metrics-skill/SKILL.md) — For general use: explain concept, compute metric from your own numbers, or put together business case with many metrics, wey base on dis book formulas, worked examples, and mistakes instead of general memory.
- [health-economics-metrics-maintainer-skill](https://github.com/health-economics-metrics/health-economics-metrics/blob/main/skills/health-economics-metrics-maintainer-skill/SKILL.md) — For pipol wey dey maintain dis repo: di template per topic, README indexing conventions, and checklist to validate links/sync when you add or edit topics.
