# Metricile de calitate AI

Metrici pentru corectitudinea rezultatelor generate de AI: acuratețe față de adevărul de referință, **fidelitate/ancorare** (este fiecare afirmație susținută de contextul furnizat?) și **rata halucinațiilor** (ce fracțiune din rezultate conține informații nesusținute sau false). În sănătate acestea nu sunt detalii de calitate — sunt rate de vătămare.

## De ce contează

Benchmarkurile din domeniul medical au măsurat rate de halucinație de **peste 60% pentru LLM-uri neancorate** pe sarcini medicale (unele modele deschise peste 80%), în timp ce ancorarea, recuperarea și modurile de raționament reduc ratele dramatic (de ex. modul de gândire al GPT-5 a redus halucinațiile HealthBench de la 3,6% la 1,6% pe un benchmark). O doză halucinată sau o citare inventată într-un flux clinic este un **eveniment de informație falsă cu o cale spre vătămare** — aparține brațului de daune al oricărui model economic, evaluat ca fals pozitivele din [economia screeningului](../economia-screeningului/): fiecare declanșează costuri în aval (acționare pe informații greșite, muncă de verificare, expunere medico-legală, încredere erodată).

## Matematica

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

## Exemplu lucrat

Un asistent AI de codificare clinică procesează 200.000 de episoade/an; auditul arată că 2% din rezultate conțin o eroare de codificare materială; codificatorii umani prind 85% dintre ele:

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

## Legătura cu ingineria software

Tratați calitatea modelului ca pe economia acoperirii testelor, cu disciplină de nivel medical: **seturile de evaluare sunt studiul vostru clinic** — preînregistrate, reprezentative pentru structura *voastră* de cazuri, reîmprospătate contra derivei; **ancorarea bate scala pentru sarcinile factuale** (recuperare + cerința citării este de obicei cea mai ieftină reducere disponibilă a halucinațiilor — comparați cu [economia unitară a inferenței](../economia-unitară-a-inferenței/) pentru surplusul de tokenuri); și **publicați punctul de operare**: ca [sensibilitatea/specificitatea](../evaluarea-ai-clinic/), „97% fidel” nu înseamnă nimic fără distribuția sarcinilor și pragul de detectare. Matematica stratului de revizuire de mai sus este aceeași aritmetică [NNT/NNH](../numărul-necesar-de-tratat/) ca la orice filtru de screening.

## Capcane

- **Transplantarea benchmarkului în producție**: ratele de halucinație depind enorm de sarcină; structura voastră de cazuri este singurul benchmark care contează.
- **Revizuire umană fără cost**: „un clinician verifică totul” înjumătățește beneficiul și trebuie să apară în linia de cost — iar vigilența scade (complacerea față de automatizare), deci P(nedetectat) crește odată cu încrederea.
- **Optimizarea calității medii în timp ce riscul de coadă poartă dauna**: o singură notă inventată despre alergie cântărește cât o mie de formulări stângace; ponderați erorile după consecință, conform formulei daunei așteptate.

## Surse

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
