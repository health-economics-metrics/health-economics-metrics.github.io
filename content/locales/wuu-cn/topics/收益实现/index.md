# 收益实现

收益实现管理（BRM）是识别、定基线、跟踪并*取证*商业论证里许诺个收益交付以后阿真个兑现个规矩。勒英国公共投资里，伊住勒财政部 Green Book **五案模型（Five Case Model）**里；医学里伊个表亲是上市后监测。

## 为啥重要

商业论证是许诺；收益实现是审计。对 NHS 大型数字项目个评估一再发现预测收益从来呒没兑现——而当收益勿释放现金辰光，对信托个盈亏啥也呒没做。Green Book 个回应是：每个支出案例必须过**五案**（战略、经济、商业、财务、管理），收益实现要勒*批准之前*勒管理案例里规划好——指定负责人、采好基线、定好测量日期。呒没搿些，“软件为每个护士省30分钟”永远是供应商小说。

## 数学

```
Realization rate = benefits realized / benefits forecast   (per benefit, per period)

Mechanics that make it computable:
  baseline captured BEFORE go-live (else the delta is unmeasurable)
  each benefit: owner, metric, data source, measurement schedule
  forecast adjusted for optimism bias at appraisal (Green Book mandate)
  benefits classed cash / non-cash / qualitative and tracked separately
  (see cash-releasing-vs-non-cash-releasing.md)
```

## 实例

一个电子排班商业论证每年许诺：中介支出减少£450k（现金）、病区主管8,000小时（产能）、补班率合规改善（定性）。上线十二个月后：

```
Benefit           Forecast    Realized    Rate   Evidence
Agency spend      £450,000    £287,000    64%    ledger vs baseline year
Manager hours     8,000       5,100       64%    time-motion sample
Fill compliance   +10pp       +12pp       120%   rostering system data

Actions from the review (the point of BRM):
agency shortfall traced to two wards never onboarded → onboard them;
forecast model's 30%-optimism error logged → applied to the next case.
```

64%实现率勿是失败——是*知识*。呒没测量个案子永远声称100%。

## 搭软件工程个关系

工程组织按预测收益批平台投资、几乎从来勿审计——正是 BRM 治个病。轻量移植版：超过门槛个每个提案指定收益负责人、基线指标搭 T+6 个月复审日期；实现率回流到组织对该团队（或供应商）下回预测打几化折扣浪。搿也是对 AI 工具怀疑个回答：[MIT 发现约95%生成式 AI 试点呒没可测损益回报](../ai-投资回报/)就是一个收益实现结果——*有*回报个试点有可跟踪、有人负责个收益项。预测 → 测量 → 重新校准，搭用 [EVPI](../完全信息期望价值/) 定价个试点是同一个循环，只是勒组合规模浪跑。

## 常见个坑

- **呒没上线前基线**——致命、补勿回个遗漏。
- **收益孤儿**：呒没指定负责人，就呒没人收数据，次次评审讲“大体按计划”。
- 多个项目声称同一份腾出产能个**跨项目重复收益**——要保持一份跨组合个收益登记册。
- **实现做戏**：量容易个定性胜果，现金项悄悄勿查。

## 来源

- HM Treasury, Green Book and Five Case Model guidance. <https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents>
- Global Digital Exemplar programme evaluation (NHS digital benefits lessons). <https://pmc.ncbi.nlm.nih.gov/articles/PMC8685936/>
