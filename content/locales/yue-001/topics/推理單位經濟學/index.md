# 推理單位經濟學

推理單位經濟學按邊際運算為 AI 功能定價：**每 token 成本**，匯總到每交易、每用戶、每臨床個案成本。決定性動態：喺能力不變下，LLM 價格大約**每1至2年跌一個數量級**——衞生科技成本核算冇先例嘅通縮率。

## 點解重要

價格崩跌帶嚟兩個後果。商業上，今日邊緣嘅 AI 功能18個月後可能輕鬆賺錢——而按今日成本定價嘅競爭者會被削價。對經濟評估，任何將2024年推理價格凍結嘅 AI 臨床服務成本效益模型**實質高估持續成本**——分析需要降價情景，好似藥物模型處理專利到期同仿製藥入市。（研究參考點：2026年中前沿輸出 token 約$15至75/M，中級模型便宜一個級數，GPT-4 級能力由2022年約$20/M跌到約$0.40/M；Epoch AI 量到按能力里程碑每年9×至900×下跌。）

## 數學

```
Cost per call     = input tokens × input rate + output tokens × output rate
Cost per unit     = Σ calls per unit of business output (per triage episode,
                    per drafted letter, per consultation summary)

Blended reality   = base call + retries + RAG context (input-heavy)
                    + evaluation/guardrail calls (often 20–50% overhead)

Price-decline scenario for multi-year models:
  cost_t = cost_0 × d^t, test d ∈ {0.3, 0.5, 0.7}/year in sensitivity analysis
```

## 實例

一個 AI 出院摘要服務：平均摘要用12,000輸入 token（紀錄脈絡）+ 1,200輸出，加一次核實（6,000入 / 300出）。按入$3/M、出$15/M：

```
Draft:   12,000 × 3/1M + 1,200 × 15/1M  = $0.036 + $0.018 = $0.054
Verify:   6,000 × 3/1M +   300 × 15/1M  = $0.018 + $0.0045 ≈ $0.023
Per summary ≈ $0.077 → per 100,000 summaries/year ≈ $7,700

Against ~20 clinician-minutes saved per summary (≈ £25), inference is
0.25% of the value created — the economics are dominated by everything
EXCEPT the tokens: integration, evaluation, governance, adoption.
```

嗰個結論——按現價，高價值臨床任務嘅推理成本好少係約束——本身就係值得帶入定價會議嘅發現。

## 同軟件工程嘅關係

呢個係專為 AI 嘅[雲端單位經濟學](../雲端單位經濟學/)，三個實務提示：**按業務單位計量**，唔係按 API 呼叫，令數字直接插入 [ICER](../增量成本效果比/)/[預算影響](../預算影響分析/)模型；**留意輸入／輸出不對稱**（輸出通常約4×輸入價；RAG 架構重輸入——架構選擇就係定價選擇）；**按任務層級分派**——將模型能力匹配任務難度（分類用平模型、綜合用前沿），常常喺同等質素下將混合成本削5至10倍，軟件版嘅用最平有效干預（[成本最小化](../成本最小化分析/)，等效有證據）。

## 常見陷阱

- **凍價多年模型**——高估成本；但亦有**假設通縮嘅收入模型**——價格戰唔係合約；兩邊都做情景。
- **忽略評估開銷**：護欄、評判模型同重試都係真 token，喺受規管環境成日係大部分。
- **每 token 短視**：延遲、速率限制同脈絡窗口約束帶嚟 token 價格捕捉唔到嘅成本。

## 資料來源

- Epoch AI, LLM inference price trends. <https://epoch.ai/data-insights/llm-inference-price-trends>
- LLM pricing comparisons. <https://www.silicondata.com/blog/llm-cost-per-token>
