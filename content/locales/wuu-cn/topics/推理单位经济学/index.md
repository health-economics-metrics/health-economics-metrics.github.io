# 推理单位经济学

推理单位经济学按边际算力给 AI 功能定价：**每 token 成本**，汇总成每笔交易、每个用户、每次临床事件成本。决定性动态是：能力勿变个情况下，LLM 价格大约**每1–2年降一个数量级**——卫生技术成本核算里呒没先例个通缩速度。

## 为啥重要

价格崩塌带来两个后果。商业浪，今朝边际个 AI 功能18个月后可能轻松盈利——按今朝成本定价个对手会被压价。经济评价浪，任何拿2024年推理价格冻结个 AI 临床服务成本效果模型，**实质性高估持续成本**——分析需要价格下降情景，就像药物模型处理专利到期搭仿制药进入。（研究里个参考点：2026年中前沿输出 token 约 $15–75/M，中档模型便宜一个数量级，GPT-4 级能力从2022年约$20/M降到约$0.40/M；Epoch AI 按能力里程碑勿同测出每年9×–900×下降。）

## 数学

```
Cost per call     = input tokens × input rate + output tokens × output rate
Cost per unit     = Σ calls per unit of business output (per triage episode,
                    per drafted letter, per consultation summary)

Blended reality   = base call + retries + RAG context (input-heavy)
                    + evaluation/guardrail calls (often 20–50% overhead)

Price-decline scenario for multi-year models:
  cost_t = cost_0 × d^t, test d ∈ {0.3, 0.5, 0.7}/year in sensitivity analysis
```

## 实例

一个 AI 出院小结服务：平均一份小结用12,000输入 token（病历上下文）+ 1,200输出，外加一趟核验（6,000入 / 300出）。按输入$3/M、输出$15/M：

```
Draft:   12,000 × 3/1M + 1,200 × 15/1M  = $0.036 + $0.018 = $0.054
Verify:   6,000 × 3/1M +   300 × 15/1M  = $0.018 + $0.0045 ≈ $0.023
Per summary ≈ $0.077 → per 100,000 summaries/year ≈ $7,700

Against ~20 clinician-minutes saved per summary (≈ £25), inference is
0.25% of the value created — the economics are dominated by everything
EXCEPT the tokens: integration, evaluation, governance, adoption.
```

结论——按现价，对高价值临床任务来讲推理成本难得是约束——本身就是值得带进定价会议个发现。

## 搭软件工程个关系

搿是专门针对 AI 个[云单位经济学](../云单位经济学/)，有三条实践要点：**按业务单位计量**，勿是按 API 调用，数字好直接插进 [ICER](../增量成本效果比/)/[预算影响](../预算影响分析/)模型；**注意输入/输出勿对称**（输出通常约是输入价4倍；RAG 架构重输入——架构选择就是定价选择）；**按任务级别路由**——拿模型能力匹配任务难度（分类用便宜模型、综合用前沿模型），常规能让混合成本降5–10倍而质量一样，就是“用最便宜个有效干预”个软件版（[成本最小化](../成本最小化分析/)，等效有证据）。

## 常见个坑

- **冻结价格个多年模型**——高估成本；还有**假定通缩个收入模型**——价格战勿是合同；两样侪做情景。
- **勿管评估开销**：护栏、评判模型搭重试是实打实个 token，勒受监管场景常常占大头。
- **只看每 token**：延迟、限流搭上下文窗口限制带来 token 价格抓勿到个成本。

## 来源

- Epoch AI, LLM inference price trends. <https://epoch.ai/data-insights/llm-inference-price-trends>
- LLM pricing comparisons. <https://www.silicondata.com/blog/llm-cost-per-token>
