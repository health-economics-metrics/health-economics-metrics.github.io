# SPACE 搭 DevEx

SPACE（Satisfaction &amp; well-being 满意与幸福、Performance 绩效、Activity 活动、Communication &amp; collaboration 沟通协作、Efficiency &amp; flow 效率与心流）搭 DevEx（反馈回路、认知负荷、心流状态）是**多维度**测量开发者生产力个框架——业内对“呒没单一指标经得起现实考验”搿个发现个回答。

## 为啥重要

两个框架侪编码了卫生结局研究几十年前就学到个同一个痛教训：单一数字（代码行数；血压）会歪曲多维现实，优化伊只产生做手脚，勿产生改进。SPACE 规定至少组合三个维度个指标，混合遥测搭自评——结构浪搭 [EQ-5D](../eq-5d/) 勒算任何指数之前先画五个维度轮廓一模一样，也是 [PROM](../患者报告结局/) 搭临床指标并存个道理。满意/幸福也勿是软装饰：伊喂进[员工留任](../员工留任/)经济学，流失按几个月满载薪水定价。

## 数学

两个框架侪勿是公式；侪是测量设计：

```
SPACE rule: ≥ 3 dimensions, ≥ 1 perceptual (survey) + ≥ 1 system (telemetry) metric

DevEx dimensions and example pairings:
  feedback loops  → CI duration (telemetry) + "waiting feels slow" (survey)
  cognitive load  → docs findability, onboarding time + perceived effort
  flow state      → meeting/interrupt density + self-reported focus

Derived indices (e.g., DX's DXI) map survey composites to time:
vendor claim ≈ 13 min/dev/week per index point — treat as a vendor
benchmark to validate locally, not a constant of nature.
```

## 实例

一个平台团队为300个开发者论证一项 DevEx 投资（CI 提速 + 文档大修）：

```
Baseline: CI p75 = 28 min; survey "I lose focus waiting for builds": 62% agree
After:    CI p75 = 9 min;  agreement 24%

Time reclaimed (telemetry): 6 builds/day × 19 min × 0.4 usable = ~45 min/day/dev
Capacity value: 300 × 0.75h × 220d × £60/h ≈ £2.97M/year (non-cash-releasing —
see cash-releasing-vs-non-cash-releasing.md; the 0.4 usability factor is the
fragmentation discount from practitioner-time.md)
Perceptual corroboration is what makes the telemetry claim credible — either
alone is gameable; together they triangulate.
```

## 搭软件工程个关系

本文*就是*软件一侧；迁移朝卫生经济学方向走。“质量调整工程师年”——用标准化体验指数给辰光加权——是 [QALY](../质量调整生命年/) 个构造套到工程产能浪，伊继承 QALY 个规则：权重来自经过验证个工具（一致个调查、公开个计分），勒比较*之前*提取，绝勿为了美化心仪工具而调。[SF-6D 对 EQ-5D](../eq-5d/) 个教训也适用：勿同工具给出系统性勿同个数字，所以绝勿要跨供应商工具比 DevEx 指数。

## 常见个坑

- **塌成单一指标**：拿 SPACE 压成一个分数个看板，重造框架本来要防个问题。
- **拿活动指标当结局**：提交、PR、故事点是活动——SPACE 明确警告最好做手脚个维度（卫生类比：数手术台数，勿数康复）。
- **调查疲劳搭霍桑效应**：每季度轻量工具胜过每周盘问。
- **团队相互比**：像呒没做病例组合调整个医院排行榜——情境差异（领域、遗留负担、值班）占主导。

## 来源

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
