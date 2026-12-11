# AI 質素指標

AI 生成產出正確性嘅指標：對照真值嘅準確度、**忠實度／有根據**（每個聲稱係咪有提供脈絡支持？），同**幻覺率**（幾多比例產出含冇根據或虛假內容？）。喺衞生環境呢啲唔係質素講究——係傷害率。

## 點解重要

醫學領域基準量到**無根據 LLM 喺醫學任務幻覺率超過60%**（有啲開放模型&gt;80%），而根據、檢索同推理模式大幅削減（例如 GPT-5 嘅思考模式喺一個基準將 HealthBench 幻覺由3.6%減到1.6%）。臨床工作流入面幻覺劑量或虛構引文係**帶傷害路徑嘅虛假資訊事件**——應該放喺任何經濟模型嘅傷害臂，定價好似[篩查經濟學](../篩查經濟學/)嘅假陽性：每個都觸發下游成本（照錯資訊行動、核實人手、醫療法律風險、信任受損）。

## 數學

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

## 實例

一個 AI 臨床編碼助手每年處理200,000宗個案；審計顯示2%產出含實質編碼錯誤；人手編碼員捉到其中85%：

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

## 同軟件工程嘅關係

將模型質素當測試覆蓋經濟學，帶衞生級紀律：**評估集就係你嘅臨床試驗**——預先登記、代表*你嘅*病例組合、對漂移更新；**事實任務上根據勝過規模**（檢索 + 要求引文嘅提示通常係最平嘅幻覺削減——參考[推理單位經濟學](../推理單位經濟學/)嘅 token 開銷）；同**公布工作點**：好似[敏感度／特異度](../臨床-ai-評估/)咁，「97%忠實」冇任務分佈同偵測門檻就冇意義。上面審查層數學同任何篩查關卡嘅 [NNT/NNH](../需治療人數/) 算術一樣。

## 常見陷阱

- **基準移植到生產**：幻覺率極度取決於任務；你嘅病例組合係唯一算數嘅基準。
- **冇計成本嘅人手審查**：「臨床人員乜都睇」將效益減半，一定要出現喺成本行——而警覺會衰退（自動化自滿），所以 P(未偵測) 隨信任上升。
- **優化平均質素而尾部風險帶傷害**：一個虛構嘅過敏紀錄重過一千句生硬措辭；按後果加權錯誤，用預期傷害公式。

## 資料來源

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
