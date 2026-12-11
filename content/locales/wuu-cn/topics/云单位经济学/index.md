# 云单位经济学（FinOps）

云单位经济学拿原始云开支翻译成**每单位产出个成本**——每个客户、每笔交易、每个办结案例、每个 token。伊是 FinOps 个能力，拿“阿拉个 AWS 账单每月£400k”变成“服务一个病人花£0.83”。

## 为啥重要

总开支数字回答勿了要紧个问题：产品效率勒变高还是变低？增长改善还是毁脱利润？阿拉应该收几化钿？单位成本三个侪回答。专门对数字健康，“每个办结案例成本”*就是*一个卫生服务单位成本——直接好搭委托方给别个服务用个[全国成本归集](../全国价目表与单位成本/)数字比，让伊成为数字路径对传统路径定价个天然语言。

## 数学

```
Unit cost = total allocated cost (incl. shared/platform costs) / units delivered

Two families:
  resource-efficiency units: cost/GB stored, cost/vCPU-hour, cost/token,
                             cost/build-minute
  business units:            cost/customer, cost/transaction, cost/consultation,
                             cost/case-resolved

Marginal vs average discipline applies (marginal-vs-average-cost.md):
committed/reserved spend makes marginal unit cost ≈ 0 until the next
commitment step — price expansion decisions at marginal, efficiency
trends at average.
```

## 实例

一个数字分诊服务：云开支每月£62,000（算力£30k、数据£18k、共享平台分摊£14k），每月处理380,000次分诊：

```
Average cost per episode = 62,000 / 380,000 ≈ £0.163

Commissioner comparison: telephone triage ≈ £8–12/call, GP consultation ≈ £42
→ digital episode runs at ~2% of the cheapest human alternative — the
channel-shift economics of gds-service-metrics.md, from the cost side.

Trend check: last year £0.21/episode at 240k episodes → improving scale
economics (fixed platform costs amortizing), worth a headline in the QBR.
```

## 搭软件工程个关系

单位经济学是工程选择变得财务读得懂个地方：每次事件成本减半个架构是定价优势；超线性扩展个架构是只勒搿个指标里看得见个定时炸弹。从卫生成本核算搬来个做法：**公布分摊规则**（PLICS 把病人层面成本核算标准化之前，共享成本一直扭曲单位数字——侬个平台成本分摊需要同样严谨）；**挑买家用来思考个单位**（委托方买个是事件，勿是 vCPU）；拿单位成本作为权威成本分母喂进每个 [ICER](../增量成本效果比/) 搭[预算影响](../预算影响分析/)模型。AI 功能个单位是 token——参见[推理单位经济学](../推理单位经济学/)。

## 常见个坑

- **勿管共享成本**：排除平台/安全/值班分摊个单位成本低估30–50%，一审计就垮。
- **虚荣分母**：“每次 API 调用成本”好看；“每个完成个病人事件成本”有信息量。
- **边际决策用平均成本定价**：对边际浪免费个用量向团队收平均单位成本，驱动避免浪费个做戏（NHS 版个搿个激励 bug 见[全国价目表](../全国价目表与单位成本/)）。

## 来源

- FinOps Foundation, unit economics. <https://www.finops.org/framework/capabilities/unit-economics/>
- FinOps Foundation, introduction to cloud unit economics. <https://www.finops.org/wg/introduction-cloud-unit-economics/>
