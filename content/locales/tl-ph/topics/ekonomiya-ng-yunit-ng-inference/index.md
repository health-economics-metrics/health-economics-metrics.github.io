# Ekonomiya ng Yunit ng Inference

Pinepresyuhan ng ekonomiya ng yunit ng inference ang mga feature ng AI ayon sa marginal na compute: **gastos bawat token**, iniaakyat sa gastos bawat transaksiyon, user, episodyong klinikal. Ang tumutukoy na dinamika: bumagsak ang presyo ng LLM nang humigit-kumulang **isang order of magnitude bawat 1–2 taon** sa parehong kakayahan — rate ng pagbaba ng presyo na walang kapantay sa pagkuwenta ng teknolohiyang pangkalusugan.

## Bakit ito mahalaga

Dalawang bunga ang sumusunod sa pagbagsak ng presyo. Sa komersiyo, maaaring walang kahirap-hirap kumita sa loob ng 18 buwan ang feature ng AI na marginal ngayon — at mahihigitan ang kakumpitensiyang nagpresyo sa gastos ngayon. Sa ebalwasyong pang-ekonomiya, **malaking sobra ang tantya ng patuloy na gastos** ng anumang modelo ng pagiging sulit ng klinikal na serbisyong may AI na nag-freeze ng presyo ng inference noong 2024 — kailangan ng pagsusuri ang mga senaryo ng pagbaba ng presyo gaya ng paghawak ng modelong gamot sa pagtatapos ng patent at pagpasok ng generic. (Mga sanggunian mula sa pananaliksik: ang frontier na output token ay ~$15–75/M sa kalagitnaan ng 2026, isang order na mas mura ang mid-tier, ang kakayahang antas-GPT-4 ay bumaba mula ~$20/M noong 2022 tungo ~$0.40/M; nasukat ng Epoch AI ang pagbaba na 9×–900×/taon depende sa milestone ng kakayahan.)

## Ang matematika

```
Cost per call     = input tokens × input rate + output tokens × output rate
Cost per unit     = Σ calls per unit of business output (per triage episode,
                    per drafted letter, per consultation summary)

Blended reality   = base call + retries + RAG context (input-heavy)
                    + evaluation/guardrail calls (often 20–50% overhead)

Price-decline scenario for multi-year models:
  cost_t = cost_0 × d^t, test d ∈ {0.3, 0.5, 0.7}/year in sensitivity analysis
```

## Halimbawang kinuwenta

Serbisyo ng AI na buod ng paglabas: gumagamit ang average na buod ng 12,000 input token (konteksto ng rekord) + 1,200 output, dagdag ang pass ng beripikasyon (6,000 in / 300 out). Sa $3/M in, $15/M out:

```
Draft:   12,000 × 3/1M + 1,200 × 15/1M  = $0.036 + $0.018 = $0.054
Verify:   6,000 × 3/1M +   300 × 15/1M  = $0.018 + $0.0045 ≈ $0.023
Per summary ≈ $0.077 → per 100,000 summaries/year ≈ $7,700

Against ~20 clinician-minutes saved per summary (≈ £25), inference is
0.25% of the value created — the economics are dominated by everything
EXCEPT the tokens: integration, evaluation, governance, adoption.
```

Ang konklusyong iyon — bihirang ang gastos ng inference ang nagtatakdang limitasyon, sa kasalukuyang presyo, para sa mahahalagang gawaing klinikal — ang mismong natuklasang sulit dalhin sa pulong ng pagpepresyo.

## Kaugnayan sa software engineering

Ito ang [ekonomiya ng yunit sa cloud](../ekonomiya-ng-yunit-sa-cloud/) na pinadalubhasa para sa AI, na may tatlong tala sa praktika: **sumukat bawat yunit ng negosyo**, hindi bawat tawag sa API, para tuwirang maisaksak ang bilang sa mga modelo ng [ICER](../incremental-cost-effectiveness-ratio/)/[epekto sa badyet](../pagsusuri-ng-epekto-sa-badyet/); **bantayan ang di-pagkakapantay ng input/output** (karaniwang ~4× ng presyo ng input ang output; mabigat sa input ang mga arkitekturang RAG — pili sa presyo ang pili sa arkitektura); at **magruta ayon sa antas ng gawain** — ang pagtutugma ng kakayahan ng modelo sa hirap ng gawain (mura para sa klasipikasyon, frontier para sa sintesis) ay karaniwang nagpapababa ng pinaghalong gastos nang 5–10× sa parehong kalidad, bersiyon ng software ng paggamit ng pinakamurang mabisang interbensiyon ([pagpapaliit ng gastos](../pagsusuri-ng-pagpapaliit-ng-gastos/), may ebidensiya ng pagkakatumbas).

## Mga patibong

- **Modelong maraming taon na nakapako ang presyo** — sobrang tantya ng gastos; pero pati **modelo ng kita na ipinagpapalagay ang pagbaba ng presyo** — hindi kontrata ang digmaan sa presyo; gawing senaryo ang dalawa.
- **Pagbalewala sa overhead ng ebalwasyon**: tunay na token ang guardrail, judge, at retry, madalas ang mayorya sa regulado.
- **Pagkabulag sa bawat token**: may dalang gastos na hindi nahuhuli ng presyo ng token ang latency, rate limit, at limitasyon ng context window.

## Mga sanggunian

- Epoch AI, LLM inference price trends. <https://epoch.ai/data-insights/llm-inference-price-trends>
- LLM pricing comparisons. <https://www.silicondata.com/blog/llm-cost-per-token>
