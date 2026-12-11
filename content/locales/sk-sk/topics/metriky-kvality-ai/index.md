# Metriky kvality AI

Metriky správnosti výstupu generovaného AI: presnosť oproti pravde, **vernosť/ukotvenosť** (je každé tvrdenie podložené poskytnutým kontextom?) a **miera halucinácií** (aký podiel výstupov obsahuje nepodložený alebo nepravdivý obsah?). V zdravotníctve to nie sú drobnosti kvality — sú to miery ujmy.

## Prečo na tom záleží

Benchmarky z medicínskej oblasti namerali miery halucinácií **nad 60 % pri neukotvených LLM** na medicínskych úlohách (niektoré otvorené modely &gt;80 %), kým ukotvenie, vyhľadávanie a režimy uvažovania miery výrazne znižujú (napr. režim uvažovania GPT-5 na jednom benchmarku znížil halucinácie HealthBench z 3,6 % na 1,6 %). Halucinovaná dávka či vymyslená citácia v klinickom pracovnom postupe je **udalosť nepravdivej informácie s cestou k ujme** — patrí do ramena ujm každého ekonomického modelu, ocenená ako falošné pozitivity v [ekonomike skríningu](../ekonomika-skríningu/): každá spúšťa následné náklady (konanie podľa nesprávnej informácie, prácu s overovaním, medicínsko-právne riziko, narušenú dôveru).

## Matematika

```
Hallucination rate = outputs containing unsupported/false content / total outputs
  intrinsic:  contradicts the provided context
  extrinsic:  unverifiable fabrication beyond the context

Faithfulness (RAGAS-style) = supported claims in answer / total claims in answer
Context precision/recall   = retrieval quality feeding the generator

Economic weighting — not all hallucinations cost alike:
  expected harm cost = Σ over error types (rate × P(undetected) ×
                       P(acted upon) × cost per acted-upon error)
  The human-review layer sets P(undetected) — and its cost belongs
  in the model too (reviewer minutes × volume).
```

## Riešený príklad

AI asistent na klinické kódovanie spracuje 200 000 epizód/rok; audit ukazuje, že 2 % výstupov obsahujú podstatnú chybu kódovania; ľudskí kóderi z nich zachytia 85 %:

```
Errors reaching submission = 200,000 × 0.02 × 0.15 = 600/year
Cost per uncaught error (mis-billing avg + audit exposure) ≈ £250
Expected error cost         = 600 × 250 = £150,000/year
Review cost (2 min × 200k × £0.50/min)  = £200,000/year

Improvement case: retrieval grounding cuts error rate to 0.8%
→ uncaught errors 240, error cost £60,000 (−£90k/yr); review time
  can also drop (sampling instead of full review) — the quality
  investment pays before any speed claim.
```

## Súvislosť so softvérovým inžinierstvom

S kvalitou modelu zaobchádzajte ako s ekonomikou pokrytia testami, so zdravotníckou disciplínou: **hodnotiace sady sú vaša klinická štúdia** — vopred zaregistrované, reprezentatívne pre *vaše* zloženie prípadov, obnovované kvôli posunu; **pri faktických úlohách ukotvenie poráža veľkosť** (vyhľadávanie + zadanie vyžadujúce citácie je zvyčajne najlacnejšie dostupné zníženie halucinácií — o jeho réžii v tokenoch pozri [jednotkovú ekonomiku inferencie](../jednotková-ekonomika-inferencie/)); a **zverejnite pracovný bod**: ako pri [senzitivite a špecificite](../klinické-hodnotenie-ai/), „97 % verný“ neznamená nič bez rozdelenia úloh a detekčného prahu. Matematika revíznej vrstvy vyššie je tá istá aritmetika [NNT/NNH](../počet-potrebných-liečených/) ako pri každej skríningovej bráne.

## Úskalia

- **Transplantácia z benchmarku do produkcie**: miery halucinácií nesmierne závisia od úlohy; jediný benchmark, ktorý sa počíta, je vaše zloženie prípadov.
- **Neocenená ľudská kontrola**: „klinik skontroluje všetko“ zníži prínos na polovicu a musí sa objaviť v nákladovom riadku — a bdelosť opadá (samoľúbosť z automatizácie), takže P(nezachytené) s dôverou rastie.
- **Optimalizácia priemernej kvality, kým ujmu nesie chvostové riziko**: jedna vymyslená poznámka o alergii preváži tisíc kostrbatých formulácií; chyby vážte podľa následkov podľa vzorca očakávanej ujmy.

## Zdroje

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
