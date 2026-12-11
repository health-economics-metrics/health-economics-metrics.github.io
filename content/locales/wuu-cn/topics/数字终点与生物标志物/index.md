# 数字终点与生物标志物

数字生物标志物是经传感器收集个客观生理或行为测量（手机量步速、可穿戴量睡眠、加速度计量震颤）。数字终点是把这类测量抬升为**试验结局**——用来证明治疗效果。从“设备吐出来个数据”升级为“监管接受个证据”，要走一条明确个验证阶梯。

## 为啥重要

传统试验终点是间歇个（每3个月门诊一次）又贵；数字终点是连续个、生态个（现实生活，勿是门诊表现）、每个观测便宜——伊好缩小试验、更早检出效应、让去中心化研究成为可能。难处是验证：公认框架（对齐 FDA，三支柱）要求**核实/分析验证**（传感器准确量物理量）、**临床验证**（测量反映伊声称个临床状态），以及证明**健康个有意义方面**（病人在乎伊抓住个物事）。三样勿全个终点是遥测，勿是证据。

## 数学

```
Analytical validation: agreement with reference (see wearable-validation.md —
                       MAPE, CCC, Bland-Altman)
Clinical validation:   correlation/discrimination against clinical anchors
                       (known-groups validity, responsiveness to change)
Endpoint economics:
  events detected per patient-year (continuous) vs per-visit sampling
  trial power: continuous measures cut sample size when between-visit
  variance dominates — N ∝ σ²/Δ², and σ² falls with dense sampling
```

## 实例

一项帕金森病试验考虑用腕部传感器步速对每季度门诊评分：

```
Clinic endpoint:  4 measurements/patient/year, high day-to-day noise
Digital endpoint: ~200 passive measurements/patient/year

Variance of the annual-change estimate falls ~5× with dense sampling →
detectable effect size at fixed power improves ~√5 ≈ 2.2×, or
equivalently sample size shrinks ~40–60% for the same hypothesis.
At £25,000 per enrolled patient, cutting 200 patients ≈ £5M saved
per trial — the commercial case for the validation investment
(itself perhaps £1–2M) across a sponsor's pipeline.
```

## 搭软件工程个关系

数字终点是穿了临床衣裳个数据工程学科：**来源与版本管理**（研究中途算法更新威胁可比性——试验形式个 [PCCP](../ai-监管评价/) 问题；锁版本并做桥接验证）；**缺失数据设计**（佩戴时间缺口是有信息个，勿是随机个——参见[可穿戴验证](../可穿戴验证/)；插补选择是科学主张）；还有决定以后连啥原始信号还好复原个**端/云划分决定**。从第一天就拿测量管线当受监管软件对待——测试、版本化、成文——个团队，便宜地买到终点可信度；拿跑得快搭出来个管线事后补验证，正是数字终点项目个葬身处。

## 常见个坑

- **拿搭门诊相关当完整验证**：吻合一个有缺陷个门诊测量，证明个是继承缺陷勿是真理；要对照健康有意义方面验证。
- **新终点个监管风险**：呒没先例个终点科学浪可能更优，照样弄沉申报——尽早搭监管沟通（有资格认定项目）。
- **传感器与人群勿匹配**：勒年轻健康手腕浪验证，部署到有震颤、肤色差异、PPG 从来呒没见过个老年病人。
- **特征漂移**：用新数据重训步态算法，悄悄勒研究中途重定义了终点。

## 来源

- Coravos A, Khozin S, Mandl KD. "Developing and adopting safe and effective digital biomarkers to improve patient outcomes." npj Digital Medicine 2019. <https://www.nature.com/articles/s41746-019-0090-4>
- Digital Medicine Society (DiMe), digital endpoints resources. <https://dimesociety.org/>
