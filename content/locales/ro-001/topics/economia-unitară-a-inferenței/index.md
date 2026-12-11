# Economia unitară a inferenței

Economia unitară a inferenței stabilește prețul funcțiilor AI după calculul lor marginal: **cost per token**, agregat în cost per tranzacție, per utilizator, per episod clinic. Dinamica definitorie: prețurile LLM au scăzut cu aproximativ **un ordin de mărime la fiecare 1–2 ani** la capabilitate constantă — o rată de deflație fără precedent în calculul costurilor tehnologiilor medicale.

## De ce contează

Din prăbușirea prețurilor decurg două consecințe. Comercial, o funcție AI care azi este marginală poate fi lejer profitabilă peste 18 luni — iar un concurent cu preț bazat pe costurile de azi va fi subminat. Pentru evaluarea economică, orice model de cost-eficacitate pentru un serviciu clinic cu AI care îngheață prețurile de inferență din 2024 **supraestimează material costul continuu** — analiza are nevoie de scenarii de scădere a prețului, cum modelele de medicamente tratează expirarea brevetului și intrarea genericelor. (Repere din cercetare: tokenuri de output ale modelelor de frontieră ~15–75 $/M la mijlocul lui 2026, modelele de nivel mediu cu un ordin de mărime mai ieftine, capabilitate de nivel GPT-4 coborâtă de la ~20 $/M în 2022 la ~0,40 $/M; Epoch AI a măsurat scăderi de 9×–900×/an, în funcție de pragul de capabilitate.)

## Matematica

```
Cost per call     = input tokens × input rate + output tokens × output rate
Cost per unit     = Σ calls per unit of business output (per triage episode,
                    per drafted letter, per consultation summary)

Blended reality   = base call + retries + RAG context (input-heavy)
                    + evaluation/guardrail calls (often 20–50% overhead)

Price-decline scenario for multi-year models:
  cost_t = cost_0 × d^t, test d ∈ {0.3, 0.5, 0.7}/year in sensitivity analysis
```

## Exemplu lucrat

Un serviciu AI de sumare de externare: sumarul mediu folosește 12.000 de tokenuri de intrare (context din dosar) + 1.200 de ieșire, plus o trecere de verificare (6.000 intrare / 300 ieșire). La 3 $/M intrare și 15 $/M ieșire:

```
Draft:   12,000 × 3/1M + 1,200 × 15/1M  = $0.036 + $0.018 = $0.054
Verify:   6,000 × 3/1M +   300 × 15/1M  = $0.018 + $0.0045 ≈ $0.023
Per summary ≈ $0.077 → per 100,000 summaries/year ≈ $7,700

Against ~20 clinician-minutes saved per summary (≈ £25), inference is
0.25% of the value created — the economics are dominated by everything
EXCEPT the tokens: integration, evaluation, governance, adoption.
```

Această concluzie — costul de inferență este rareori constrângerea care leagă, la prețurile actuale, pentru sarcini clinice de mare valoare — este ea însăși constatarea de dus în discuțiile despre preț.

## Legătura cu ingineria software

Aceasta este [economia unitară cloud](../economia-unitară-cloud/) specializată pentru AI, cu trei note practice: **contorizați per unitate de business**, nu per apel API, ca numărul să se conecteze direct în modelele de [ICER](../raportul-incremental-cost-eficacitate/)/[impact bugetar](../analiza-impactului-bugetar/); **urmăriți asimetria intrare/ieșire** (ieșirea costă de obicei de ~4× intrarea; arhitecturile RAG sunt grele pe intrare — alegerile de arhitectură sunt alegeri de preț); și **rutați după nivelul sarcinii** — potrivirea capabilității modelului cu dificultatea sarcinii (modele ieftine pentru clasificare, de frontieră pentru sinteză) reduce în mod curent costul mixt de 5–10× la calitate egală, versiunea software a folosirii celei mai ieftine intervenții eficace ([minimizarea costurilor](../analiza-de-minimizare-a-costurilor/), cu echivalența dovedită).

## Capcane

- **Modele multianuale cu preț înghețat** — supraestimează costul; dar și **modelele de venit cu deflație presupusă** — un război al prețurilor nu este un contract; faceți scenarii pentru ambele.
- **Ignorarea cheltuielii de evaluare**: gardurile de protecție, judecătorii și reîncercările sunt tokenuri reale, adesea majoritatea în contexte reglementate.
- **Miopie per token**: latența, limitele de rată și constrângerile ferestrei de context au costuri pe care niciun preț per token nu le surprinde.

## Surse

- Epoch AI, LLM inference price trends. <https://epoch.ai/data-insights/llm-inference-price-trends>
- LLM pricing comparisons. <https://www.silicondata.com/blog/llm-cost-per-token>
