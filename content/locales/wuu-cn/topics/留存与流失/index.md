# 留存与流失

留存衡量一个用户队列开始 N 天后还有几化比例活跃（D1/D7/D30 曲线）；流失是伊个补数。数字健康残酷个基线：**大约90%个健康应用用户30天内放弃**——数字健康 D30 留存约3–4%，而所有应用平均约6%。

## 为啥重要

Eysenbach 2005年给搿个起名叫**流失定律**——高速流失用户是 eHealth 干预内在个结构性质，勿是实现 bug，eHealth 试验里流失率经常超过50%。经济后果是全盘个：留存定义任何收益好交付个*治疗窗口*，也定义[单位经济学](../健康应用单位经济学/)——为每个只待12天个用户付个 CAC，既交付勿了 LTV 也交付勿了 QALY。任何呒没用留存曲线给收益加权个消费健康产品经济模型，描述个是一个勿存在个产品。

## 数学

```
Retention_Dn = users active on day n / cohort size × 100
Churn rate   = users lost in period / users at period start × 100

Benefit weighting (the health-economics move):
  expected benefit per acquired user = Σ_t retention(t) × benefit rate(t)
  ≈ area under the retention curve × per-time benefit
  — NOT trial benefit × 100% of acquired users

Cost per retained-at-D30 user = CAC / D30 retention
  (at 4% D30, a £5 CAC is really £125 per retained user)
```

## 实例

一个心理健康应用：试验显示每个完成8周个用户获得0.02个 QALY。部署队列100,000次下载，留存 D7 25%、D30 8%、第8周4%：

```
Completers          = 100,000 × 0.04 = 4,000
QALYs delivered     = 4,000 × 0.02 = 80  (not 100,000 × 0.02 = 2,000)
At £20,000/QALY     = £1.6M of health value (not £40M)

Per-download health value = £16 — the number that should set what a
payer will pay per download, and it is 4% of the naive claim.
Retention improvement case: moving week-8 completion 4% → 6% adds
40 QALYs/year ≈ £800k — retention engineering IS health production.
```

## 搭软件工程个关系

按上头个算术，留存是产品工程最直接制造健康价值个指标。拨动伊个做法侪很普通：首次获得价值个时间、重新参与设计、性能，还有要紧个是**计划剂量完成**——有明确终点个项目（8周，然后结业）应该量*完成*，勿是永远个 DAU，让指标对齐临床模型而勿是广告驱动个注意力模型。生存分析是对头个工具箱（搭[获得生命年](../获得生命年/)同样个 Kaplan-Meier 数学）；按获客渠道分段画曲线，因为渠道组合对留存个改变比大多数功能还大。

## 常见个坑

- **反向个意向治疗洗白**：试验报告完成者；部署经济学必须算上获取个每一个人（Eysenbach 个核心警告）。
- **留存做戏**：通知驱动个“活跃”用户从来勿做治疗动作（参见[参与度指标](../参与度指标/)）。
- **跨定义比曲线**：“活跃”定义成打开对有意义动作，D30 差好几倍。
- **勿管啥人流失**：假使最重个病人流失最快，健康人群留存改善个同时每用户收益反而下降——曲线要配病例组合（参见[覆盖与公平](../覆盖与公平/)）。

## 来源

- Eysenbach G. "The law of attrition." JMIR 2005;7(1):e11. <https://www.jmir.org/2005/1/e11/>
- Mobile app retention benchmarks. <https://uxcam.com/blog/mobile-app-retention-benchmarks/>
- Healthcare product benchmarks. <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
