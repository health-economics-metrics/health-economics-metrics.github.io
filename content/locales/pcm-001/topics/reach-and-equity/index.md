# Reach and Equity

RE-AIM — Reach, Effectiveness, Adoption, Implementation, Maintenance — na di standard framework to judge di *population* impact of intervention. Im central arithmetic: **public health impact ≈ reach × effectiveness**. Digital tools add equity dimension: di digital divide mean say reach systematically uneven, and digital-first delivery fit widen di health gaps wey e aim to close.

## Why e dey important

Systematic reviews wey apply RE-AIM to mHealth find one consistent signature: strong Reach and Adoption, **weak Effectiveness and Maintenance** — apps dey spread easily and fade fast. For national health service, dis mean say impressive per-user product fit be poor population investment, and di oda way round: modestly effective tool wey reach millions fit produce pass brilliant one wey reach thousands (see di [HALE](../health-adjusted-life-expectancy/) arithmetic). Equity no be side limit but value driver: digital exclusion dey follow age, deprivation, disability, and language — exactly di populations wey carry di most treatable burden — so di excluded user at di margin often get potential benefit wey *pass average*. For formal statistical measure of health inequality wey relate to socioeconomic status, see [Concentration Index](../concentration-index/).

## Di maths

```
Population impact ≈ reach × effectiveness
  reach         = participants / eligible population (see activation-and-uptake.md)
  effectiveness = real-world effect among participants (retention-weighted —
                  see retention-and-churn.md)

Equity-stratified version:
  impact_group_g = reach_g × effectiveness_g, reported per deprivation
  quintile / age band / language group
  equity gap = impact_top quintile − impact_bottom quintile

Distributional cost-effectiveness: apply equity weights to QALYs by
recipient group — a QALY to the worst-off counts more (an increasingly
mainstream HTA extension).
```

## Example wey we work out

Digital diabetes prevention programme, wey dem report two ways:

```
Aggregate: reach 12%, effect 0.02 QALYs/participant → 0.0024 QALYs/eligible person

Stratified (deprivation quintiles):
  Q1 (least deprived): reach 22%, effect 0.02 → 0.0044
  Q5 (most deprived):  reach 4%,  effect 0.025 → 0.0010

The programme delivers 4.4× more health to the least deprived —
while Q5's per-participant effect is HIGHER (more headroom). An
assisted-digital arm (phone coaching + community access) costing 20%
more per Q5 participant that lifts Q5 reach to 12% triples Q5 impact
and improves the aggregate — the equity investment IS the efficiency
investment here.
```

## How e take connect with software engineering

Reach na largely engineering artefact: minimum device and OS requirements, bandwidth assumptions, language support, accessibility conformance (WCAG), identity verification hurdles, and app-store-only distribution each dey cut populations comot from di denominator — usually invisibly, because excluded users never show for analytics. Engineering practices wey move equity: measure di *denominator* (instrument di eligible population, no be only users); budget performance for old devices and poor network; ship assisted-digital paths (phone, SMS, kiosk) as first-class flows instead of shame channels; and split every dashboard metric by equity dimensions — average wey you no split na where inequity dey hide ([GDS take-up](../gds-service-metrics/) carry di same warning).

## Mistakes wey pipol dey make

- **To report effectiveness on completers, claim impact on populations** — di reach terms dey quietly drop.
- **Equity as audit wey you think of later** instead of design input; to retrofit reach cost far pass to design for am.
- **To forget maintenance**: RE-AIM weakest mHealth dimension — impact claims wey pass di time horizon of di evidence.
- **Digital-only channel savings** wey shift costs go excluded users and front-line staff (see [GDS service metrics](../gds-service-metrics/)).

## Sources

- RE-AIM framework. <https://re-aim.org/>
- RE-AIM systematic reviews of mHealth. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12358350/>
- CDC, PRISM/RE-AIM for equity planning. <https://www.cdc.gov/pcd/issues/2018/17_0271.htm>
