# AI 投资回报

AI ROI 是可归因于 AI 项目个可测损益回报。清醒个基准：MIT 2025年“生成式 AI 鸿沟”研究发现，尽管企业生成式 AI 投资$30–40B，**约95%个试点呒没可测损益回报**——而成功个5%有可识别个共同习惯。

## 为啥重要

卫生系统对 AI 试点模式有个名字：**pilotitis（试点病）**——NHS 里前途看好个应用永远试点、从来勿推广个坟场。MIT 发现干净利落地对应卫生技术评估早就晓得个物事：价值主张需要预先指定终点，归因需要对照，“人人觉着有帮助”勿是收益项。MIT 数据里成功个少数集中勒有可跟踪成本基线个后台自动化，而且**购买个工具成功率约67%，内部自建大约只有三分之一**——应该进每个 AI 投资案例个先验（参见[自研还是采购](../自研还是采购/)）。

## 数学

```
AI ROI = (attributable benefit − total AI cost) / total AI cost

Total AI cost = licences/inference (see inference-unit-economics.md)
              + integration + data readiness + evaluation
              + workflow redesign + governance/assurance
              (the licence is typically the minority of the denominator)

Attributable benefit: measured against a baseline or control, classed
cash / capacity / quality per cash-releasing-vs-non-cash-releasing.md
```

## 实例

一个医院集团为两个用例部署 AI：

```
Use case A — clinical-letter drafting (back office, trackable):
  baseline: outsourced transcription £380k/yr
  after:    transcription contract cancelled; clinician review time +£60k
  AI cost:  £120k/yr all-in
  ROI = (380k − 60k − 120k) / 120k ≈ 167% — cash-releasing, auditable ✓

Use case B — "AI copilot for clinicians" (broad, untracked):
  benefit claim: "saves time across 4,000 staff" — no baseline captured
  measured P&L effect: none demonstrable
  → the 95% bucket, regardless of whether it actually helps
```

差别勿是 AI 个质量——是收益阿有**基线、负责人搭预算科目**（[收益实现](../收益实现/)）。

## 搭软件工程个关系

AI 投资个 HTA 形状手册：**像 [NICE ESF 分级](../nice-证据标准框架/)那样分阶段取证**——低风险工具演示级证据就够，全组织花钞票之前做对照试点，推广关口预先登记（[DiGA 个](../德国-diga-快速通道/)带期限临时列名模式）；**像卫生经济学算需求避免那样算成本避免**——只有具体预算科目动了才算真；**用 [EVPI](../完全信息期望价值/) 给试点本身定价**——改变勿了推广决定个试点值£0。开发者工具那一块专门参见 [AI 开发者生产力](../ai-开发者生产力/)。

## 常见个坑

- **收益扩散**：价值摊薄勒几千个用户浪，从构造浪就量勿出；选基线集中、可跟踪个用例。
- **只算许可成本**：集成、评估搭工作流重设计通常占真分母个大头。
- **归因偷窃**：搭流程重设计一道部署个 AI 把全部差额算成自家个。
- **沉没试点升级**：因为停脱就是认输而延长失败试点——日落日期必须预先商定。

## 来源

- MIT Project NANDA "GenAI Divide" coverage. <https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/>
- MIT GenAI ROI findings summary. <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- MIT Technology Review, finding ROI on AI. <https://www.technologyreview.com/2025/10/28/1126693/finding-return-on-ai-investments-across-industries/>
