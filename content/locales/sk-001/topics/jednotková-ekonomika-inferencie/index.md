# Jednotková ekonomika inferencie

Jednotková ekonomika inferencie oceňuje funkcie AI podľa ich hraničných výpočtov: **náklady na token**, zrátané na náklady na transakciu, používateľa, klinickú epizódu. Určujúca dynamika: ceny LLM pri rovnakej schopnosti klesajú zhruba **o rád každé 1–2 roky** — tempo deflácie, ktoré v kalkulácii zdravotníckych technológií nemá obdobu.

## Prečo na tom záleží

Z kolapsu cien plynú dva dôsledky. Komerčne: funkcia AI, ktorá je dnes na hrane, môže byť o 18 mesiacov triviálne zisková — a konkurent oceňujúci podľa dnešných nákladov bude podhodený. Pre ekonomické hodnotenie: každý model nákladovej efektívnosti klinickej služby s AI, ktorý zmrazí ceny inferencie z roku 2024, **podstatne nadhodnocuje priebežné náklady** — analýza potrebuje scenáre poklesu cien tak, ako modely liekov riešia vypršanie patentu a vstup generík. (Referenčné body z výskumu: výstupné tokeny špičkových modelov ~15–75 $/M v polovici roka 2026, modely strednej triedy o rád lacnejšie, schopnosť na úrovni GPT-4 klesla z ~20 $/M v roku 2022 na ~0,40 $/M; Epoch AI namerala pokles 9×–900× ročne podľa míľnika schopnosti.)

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

## Riešený príklad

Služba AI na prepúšťacie správy: priemerná správa použije 12 000 vstupných tokenov (kontext záznamu) + 1 200 výstupných, plus overovací prechod (6 000 vstup / 300 výstup). Pri 3 $/M vstup a 15 $/M výstup:

```
Draft:   12,000 × 3/1M + 1,200 × 15/1M  = $0.036 + $0.018 = $0.054
Verify:   6,000 × 3/1M +   300 × 15/1M  = $0.018 + $0.0045 ≈ $0.023
Per summary ≈ $0.077 → per 100,000 summaries/year ≈ $7,700

Against ~20 clinician-minutes saved per summary (≈ £25), inference is
0.25% of the value created — the economics are dominated by everything
EXCEPT the tokens: integration, evaluation, governance, adoption.
```

Tento záver — náklady inferencie sú pri súčasných cenách a hodnotných klinických úlohách zriedka záväzným obmedzením — je sám zistením, ktoré sa oplatí priniesť na cenové porady.

## Súvislosť so softvérovým inžinierstvom

Je to [jednotková ekonomika cloudu](../jednotková-ekonomika-cloudu/) špecializovaná na AI s troma poznámkami z praxe: **merajte na obchodnú jednotku**, nie na volanie API, aby číslo vstupovalo priamo do modelov [ICER](../prírastkový-pomer-nákladov-a-účinnosti/) a [dopadu na rozpočet](../analýza-dopadu-na-rozpočet/); **sledujte asymetriu vstupu a výstupu** (výstup typicky ~4× cena vstupu; architektúry RAG sú náročné na vstup — voľby architektúry sú cenové voľby); a **smerujte podľa úrovne úlohy** — prispôsobenie schopnosti modelu náročnosti úlohy (lacné modely na klasifikáciu, špičkové na syntézu) bežne zníži zmiešané náklady 5–10× pri rovnakej kvalite, čo je softvérová verzia použitia najlacnejšej účinnej intervencie ([minimalizácia nákladov](../analýza-minimalizácie-nákladov/) s doloženou rovnocennosťou).

## Úskalia

- **Viacročné modely so zmrazenou cenou** — nadhodnocujú náklady; ale aj **modely príjmov s predpokladanou defláciou** — cenová vojna nie je zmluva; spracujte oba scenáre.
- **Ignorovanie réžie hodnotenia**: zábrany, hodnotiace modely a opakované pokusy sú skutočné tokeny, v regulovanom prostredí často väčšina.
- **Krátkozrakosť na token**: latencia, limity rýchlosti a obmedzenia kontextového okna nesú náklady, ktoré cena tokenu nezachytí.

## Zdroje

- Epoch AI, LLM inference price trends. <https://epoch.ai/data-insights/llm-inference-price-trends>
- LLM pricing comparisons. <https://www.silicondata.com/blog/llm-cost-per-token>
