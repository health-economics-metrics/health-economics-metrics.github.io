# Mga Sukatan ng Kalidad ng AI

Mga sukatan ng kawastuhan ng output na likha ng AI: katumpakan laban sa ground truth, **faithfulness/groundedness** (sinusuportahan ba ng ibinigay na konteksto ang bawat pahayag?), at **rate ng halusinasyon** (gaanong bahagi ng output ang may walang-batayan o maling nilalaman?). Sa setting ng kalusugan, hindi ito palamuti ng kalidad — mga rate ito ng pinsala.

## Bakit ito mahalaga

Nasukat ng mga benchmark sa larangang medikal ang rate ng halusinasyon na **higit sa 60% sa mga LLM na walang grounding** sa mga gawaing medikal (may open model na &gt;80%), samantalang malaki ang ibinababa ng grounding, retrieval, at reasoning mode (hal., binawasan ng thinking mode ng GPT-5 ang halusinasyon sa HealthBench mula 3.6% → 1.6% sa isang benchmark). Ang inimbentong dosis o huwad na sipi sa daloy ng klinika ay **pangyayaring maling impormasyon na may daan tungo sa pinsala** — nararapat ito sa panig ng pinsala ng anumang modelong pang-ekonomiya, pinresyuhan gaya ng false positive ng [ekonomiya ng screening](../ekonomiya-ng-screening/): bawat isa ay nagpapasimula ng gastos sa kalaunan (pagkilos sa maling impormasyon, paggawa ng beripikasyon, panganib na medikolegal, nawalang tiwala).

## Ang matematika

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

## Halimbawang kinuwenta

Nagpoproseso ang AI assistant sa klinikal na pag-code ng 200,000 episodyo/taon; ipinakikita ng audit na 2% ng output ang may mahalagang mali sa code; 85% niyon ang nahuhuli ng mga taong coder:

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

## Kaugnayan sa software engineering

Tratuhin ang kalidad ng modelo gaya ng ekonomiya ng test coverage, na may disiplinang antas-kalusugan: **ang mga set ng ebalwasyon ang klinikal na pagsubok mo** — itinakda nang maaga, kumakatawan sa *iyong* case mix, pinasasariwa laban sa drift; **mas mabisa ang grounding kaysa laki sa mga gawaing batay sa katotohanan** (karaniwang pinakamurang pagbawas ng halusinasyon ang retrieval + prompt na humihingi ng sipi — ihambing sa [ekonomiya ng yunit ng inference](../ekonomiya-ng-yunit-ng-inference/) para sa overhead sa token); at **ilathala ang punto ng operasyon**: gaya ng [sensitivity/specificity](../ebalwasyon-ng-klinikal-na-ai/), walang saysay ang "97% faithful" kung walang distribusyon ng gawain at hangganan ng pagtuklas. Parehong aritmetika ng [NNT/NNH](../bilang-na-kailangang-gamutin/) ang matematika ng layer ng pagsusuri sa itaas gaya ng anumang gate ng screening.

## Mga patibong

- **Paglipat mula benchmark tungo production**: lubhang nakadepende sa gawain ang rate ng halusinasyon; iyong case mix lang ang benchmark na may bilang.
- **Di-ginastusang pagsusuri ng tao**: hinahati ng "sinusuri ng klinisyan ang lahat" ang benepisyo at dapat lumitaw sa linya ng gastos — at humihina ang pagbabantay (automation complacency), kaya tumataas ang P(undetected) kasabay ng tiwala.
- **Pag-optimize ng average na kalidad habang nasa buntot ang pinsala**: mas mabigat ang isang inimbentong tala ng alerhiya kaysa isang libong asiwang pagkakasabi; timbangin ang pagkakamali ayon sa bunga, ayon sa pormula ng inaasahang pinsala.

## Mga sanggunian

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
