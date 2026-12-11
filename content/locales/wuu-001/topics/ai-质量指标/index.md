# AI 质量指标

衡量 AI 生成输出正确性个指标：对照真值个准确度、**忠实性/有据性**（每个声称阿有提供个上下文支撑？），以及**幻觉率**（输出里几化比例含呒没支撑或虚假内容？）。勒卫生场景，搿些勿是质量讲究——是伤害率。

## 为啥重要

医学领域基准量到**呒没依据个 LLM 勒医学任务浪幻觉率超过60%**（有些开放模型&gt;80%），而依据、检索搭推理模式让比率大降（例如 GPT-5 个思考模式勒某项基准浪把 HealthBench 幻觉从3.6%降到1.6%）。临床工作流里一个幻觉出来个剂量或编造个引用是**带伤害路径个虚假信息事件**——应该进任何经济模型个危害臂，像[筛查经济学](../筛查经济学/)个假阳性那样定价：每一个侪触发下游成本（按错信息行动、核实人工、医疗法律风险、信任受损）。

## 数学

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

## 实例

一个 AI 临床编码助手每年处理200,000个病历事件；审计显示2%个输出含实质编码错误；人工编码员抓到其中85%：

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

## 搭软件工程个关系

拿模型质量当测试覆盖经济学待，用卫生级规矩：**评估集就是侬个临床试验**——预先登记、代表*侬个*病例组合、对漂移刷新；**事实任务浪依据胜过规模**（检索 + 强制引用个提示通常是最便宜个幻觉降低办法——token 开销参见[推理单位经济学](../推理单位经济学/)）；**公布工作点**：像[敏感度/特异度](../临床-ai-评价/)一样，呒没任务分布搭检测阈值，“忠实97%”啥也呒没讲。上头个复审层算术就是任何筛查门个同样个 [NNT/NNH](../需治疗人数/) 算术。

## 常见个坑

- **基准到生产个移植**：幻觉率极度依赖任务；只有侬个病例组合才算数个基准。
- **呒没算钞票个人工复审**：“临床医生样样查”拿收益砍半，必须出现勒成本行——而且警觉会衰退（自动化自满），所以随信任上升 P(未检出) 也上升。
- **优化平均质量，伤害却勒尾部**：一条编造个过敏记录重过一千句别扭个措辞；按预期伤害公式，用后果给错误加权。

## 来源

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
