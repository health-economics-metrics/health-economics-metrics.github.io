# Time Trade-Off (TTO) Utility Elicitation

TTO na standard method to collect health-state utility value direct from pesin wey dey answer, instead of cooking am up. Na one of di elicitation methods — together with standard gamble and discrete-choice experiments — wey dey produce di value sets behind instruments like [EQ-5D](../eq-5d/), and so behind most [QALY](../quality-adjusted-life-year/) calculations wey follow.

## Why e dey important

Every utility weight wey dey enter QALY calculation must come from somewhere. TTO na how: for state wey beta pass death, dem go ask pesin how many years `X` of full health e go take as equal to `T` years for di bad state (`X &lt; T`); di utility na `X / T`. For state wey some pipol consider worse pass death, di standard formula scatter (e no fit show utilities below zero well), so extended TTO apply instead. Software engineer or analyst wey take utility weight as given input, without knowing say e need validated elicitation protocol to produce am, dey one step far from number wey e no fit defend if dem challenge am.

## Di maths

```
Standard TTO (state better than death):
  utility = time_in_full_health / time_in_impaired_state

Extended TTO (state worse than death):
  utility = -time_traded_for_death / (total_duration - time_traded_for_death)
```

`time_in_full_health` / `time_in_impaired_state` — years `X` for full health wey dem judge equal to `T` years for di bad state. `time_traded_for_death` / `total_duration` — for di worse-than-death formulation, years `a` of `T`-year life wey remain wey di pesin go trade for death immediately, e prefer `T − a` years for full health follow by death pass `T` years for di worse-than-death state. Di result negative, dem anchor am so dat death = 0.

## Example wey we work out

**Standard**: pesin dey inside bad state for 10 years and e no mind am pass 7 years of full health: utility = 7 / 10 = **0.7**.

**Worse than death**: over 10-year life wey remain, di pesin go trade 2 years for death immediately — dem prefer 8 years of full health follow by death pass 10 years for di worse-than-death state: utility = −2 / (10 − 2) = −2 / 8 = **−0.25**.

## How e take connect with software engineering

Di same point wey DevEx or engagement survey dey meet when e ask pipol to rate sometin on 0–10 scale wey nobody check, e apply here for reverse: TTO dey exist exactly because "just ask pipol to rate am" no be validated elicitation method by imself. Before you build composite index — DevEx score, engagement index, burnout scale — on top of number wey pesin rate imself, ask wetin elicit am and whether dat method don validate, di same question health economists dey ask of utility weight before e enter QALY.

## Mistakes wey pipol dey make

- **To generalise individual value**: TTO values na from *sample* of general public (or patients) dem collect am, no be from di pesin wey dem dey decide im care — to use one respondent TTO value as if e apply to everybody na sampling error.
- **Wrong formulation for di state**: di standard TTO formula assume say di state clearly beta pass death; if you apply am to state wey some pipol consider worse than death, without switching to di extended formulation, e go quietly give wrong (positive) utility.
- **Durations wey no fit compare**: TTO values wey dem collect with different remaining-life durations `T` for di worse-than-death comparison no fit compare direct unless you check say di study design keep `T` constant.

## Sources

- Torrance GW. "Social preferences for health states: an empirical evaluation of three measurement techniques." Socioecon Plan Sci. 1976;10(3):129-36.
- Patrick DL, Starks HE, Cain KC, Uhlmann RF, Pearlman RA. "Measuring preferences for health states worse than death." Med Decis Making. 1994;14(1):9-18.
