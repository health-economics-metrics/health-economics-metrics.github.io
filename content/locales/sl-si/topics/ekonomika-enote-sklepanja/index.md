# Ekonomika enote sklepanja

Ekonomika enote sklepanja določa ceno funkcij UI po njihovem mejnem računanju: **strošek na žeton**, seštet v strošek na transakcijo, uporabnika, klinično epizodo. Določujoča dinamika: cene LLM pri stalni zmogljivosti padajo za približno **velikostni red vsako leto do dve** — hitrost deflacije brez primere v obračunavanju stroškov zdravstvenih tehnologij.

## Zakaj je to pomembno

Iz zloma cen sledita dve posledici. Komercialno je lahko funkcija UI, ki je danes na robu, čez 18 mesecev zlahka donosna — tekmec s ceno na današnjih stroških pa bo spodrezan. Pri ekonomskem vrednotenju vsak model stroškovne učinkovitosti klinične storitve z UI, ki zamrzne cene sklepanja iz 2024, **bistveno preceni tekoče stroške** — analiza potrebuje scenarije padanja cen, tako kot modeli zdravil obravnavajo potek patenta in vstop generikov. (Referenčne točke iz raziskav: izhodni žetoni vodilnih modelov sredi 2026 ~15–75 $/milijon, modeli srednjega razreda za red cenejši, zmogljivost ravni GPT-4 s ~20 $/milijon v 2022 na ~0,40 $/milijon; Epoch AI je izmeril 9×–900×/leto padce glede na mejnik zmogljivosti.)

## Matematika

```
Cost per call     = input tokens × input rate + output tokens × output rate
Cost per unit     = Σ calls per unit of business output (per triage episode,
                    per drafted letter, per consultation summary)

Blended reality   = base call + retries + RAG context (input-heavy)
                    + evaluation/guardrail calls (often 20–50% overhead)

Price-decline scenario for multi-year models:
  cost_t = cost_0 × d^t, test d ∈ {0.3, 0.5, 0.7}/year in sensitivity analysis
```

## Praktični primer

Storitev UI za odpustne povzetke: povprečni povzetek porabi 12.000 vhodnih žetonov (kontekst kartoteke) + 1.200 izhodnih, poleg tega še prehod za preverjanje (6.000 vhodnih / 300 izhodnih). Pri 3 $/milijon vhodnih in 15 $/milijon izhodnih:

```
Draft:   12,000 × 3/1M + 1,200 × 15/1M  = $0.036 + $0.018 = $0.054
Verify:   6,000 × 3/1M +   300 × 15/1M  = $0.018 + $0.0045 ≈ $0.023
Per summary ≈ $0.077 → per 100,000 summaries/year ≈ $7,700

Against ~20 clinician-minutes saved per summary (≈ £25), inference is
0.25% of the value created — the economics are dominated by everything
EXCEPT the tokens: integration, evaluation, governance, adoption.
```

Ta sklep — da je strošek sklepanja pri sedanjih cenah za klinične naloge visoke vrednosti redko zavezujoča omejitev — je sam po sebi ugotovitev, ki jo velja prinesti na sestanke o cenah.

## Povezava s programskim inženirstvom

To je [ekonomika enote v oblaku](../ekonomika-enote-v-oblaku/), specializirana za UI, s tremi opombami iz prakse: **merite po poslovni enoti**, ne po klicu API, da se številka neposredno vklopi v modele [ICER](../inkrementalno-razmerje-stroškovne-učinkovitosti/) in [vpliva na proračun](../analiza-vpliva-na-proračun/); **pazite na asimetrijo vhod/izhod** (izhod je običajno ~4× dražji od vhoda; arhitekture RAG so vhodno težke — arhitekturne izbire so cenovne izbire); in **usmerjajte po razredu naloge** — ujemanje zmogljivosti modela s težavnostjo naloge (poceni modeli za razvrščanje, vodilni za sintezo) pogosto zmanjša mešani strošek za 5–10× pri enaki kakovosti, programska različica rabe najcenejše učinkovite intervencije ([minimizacija stroškov](../analiza-minimizacije-stroškov/), z dokazano enakovrednostjo).

## Pasti

- **Večletni modeli z zamrznjenimi cenami** — precenijo stroške; pa tudi **modeli prihodkov s predpostavljeno deflacijo** — cenovna vojna ni pogodba; pripravite oba scenarija.
- **Prezrtje režije vrednotenja**: varovalke, sodniki in ponovni poskusi so resnični žetoni, v reguliranih okoljih pogosto večina.
- **Kratkovidnost na žeton**: zakasnitev, omejitve hitrosti in kontekstnega okna nosijo stroške, ki jih nobena cena žetona ne zajame.

## Viri

- Epoch AI, LLM inference price trends. <https://epoch.ai/data-insights/llm-inference-price-trends>
- LLM pricing comparisons. <https://www.silicondata.com/blog/llm-cost-per-token>
