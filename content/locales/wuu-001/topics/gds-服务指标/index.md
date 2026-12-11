# GDS 服务指标

英国政府数字服务（GDS）服务手册强制每个政府数字服务有四个 KPI：**每笔交易成本、用户满意度、完成率搭数字渠道使用率**。合起来是公共数字服务个最小经济学——也是 NHS 数字服务继承个模板。

## 为啥重要

GDS 指标编码了支撑十年政府数字化个渠道转移商业论证：数字效率报告发现数字交易比电话便宜约20倍、比面对面便宜约50倍（地方政府数字：网页£0.15、电话£2.83、面对面£8.62）。但节省只有当人*完成*数字旅程（完成率）、*代替*贵个渠道（使用率）辰光才兑现——四个 KPI 是一个经济模型，勿是四块看板。

## 数学

```
Cost per transaction = total service cost / completed transactions
Completion rate      = completed / started transactions × 100
Digital take-up      = digital transactions / all-channel transactions × 100
User satisfaction    = % satisfied+very satisfied (5-point, in-service survey)

Channel-shift saving = volume × take-up shift × (cost_old_channel − cost_digital)
… minus failure demand: (1 − completion rate) × fallback channel cost
```

## 实例

一个 NHS 预约管理服务：每年200万笔交易，目前70%电话（每通£3.20）/ 30%数字（£0.25）。重新设计拿数字使用率提到55%、完成率从84%提到93%：

```
Take-up shift saving = 2M × 0.25 × (3.20 − 0.25) = £1,475,000/year

Failure-demand saving: failed digital journeys fall back to phone
  before: 2M × 0.30 × 0.16 × £3.20 = £307,200
  after:  2M × 0.55 × 0.07 × £3.20 = £246,400
  net £60,800/year — completion improvements protect the take-up gains

Satisfaction is the leading indicator: dissatisfied users revert to phone,
so a satisfaction drop forecasts take-up decay before it appears.
```

## 搭软件工程个关系

搿四个 KPI 是生产级个[成本后果表](../成本后果分析/)实例：一个成本指标、三个结局指标，从来勿压成一个分数。对产品工程师个运营教训：**完成率是漏斗埋点问题**（每个流失点侪寻得出、修得好）；**每笔交易成本就是[云单位经济学](../云单位经济学/)**加人工协助渠道成本；**使用率是伪装起来个公平指标**——转勿了或者勿肯转渠道个用户里，老人、残疾人、贫困者多得勿成比例，所以激进关渠道拿“节省”变成就医障碍伤害（参见[覆盖与公平](../覆盖与公平/)）。公布 KPI（GOV.UK 按服务公布）本身就是一种机制：透明约束预测，搭[收益实现](../收益实现/)审计一样。

## 常见个坑

- **靠强迫提升使用率**：关脱电话线抬高使用率，拿失败需求倒给一线员工；要量全系统成本。
- **完成率从第2页起量**：勒流失点之后开漏斗，美化比率。
- **每笔成本勿算协助数字化支持**搭失败需求处理。
- **只勒成功完成时做满意度调查**——勿满意个人大多根本到勿了调查。

## 来源

- GOV.UK Service Manual, measuring success / mandatory KPIs. <https://www.gov.uk/service-manual/measuring-success/data-you-must-publish>
- Digital Efficiency Report. <https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report>
