# EQ-5D

EQ-5D 是 EuroQol 集团个标准化问卷，用来测量健康相关生活质量。大多数 [QALY](../质量调整生命年/) 计算里个效用权重侪是伊产出个——NICE 参考案例把伊定为成人首选指标。

## 为啥重要

任何想声称带来 QALY 个数字健康产品，侪需要从经过验证个工具得到效用，而 EQ-5D 勒英国搭欧洲大部分地方是默认选择。伊短到好嵌进应用（5个问题 + 一条视觉标尺），意思是软件产品好勒正常使用当中顺带收集 HTA 级结局数据——比起需要专门研究个药物，是结构性优势。

## 数学

EQ-5D-5L 勒**5个维度**——行动能力、自我照护、日常活动、疼痛/勿适、焦虑/抑郁——每个维度问一个问题，各按**5个水平**回答（呒没问题 … 极端问题），再加一条0–100个视觉模拟量表（EQ VAS）。

```
Health state = 5-digit profile, e.g. "21221"
Utility index = value_set(profile)

The value set is country-specific, derived from time-trade-off /
discrete-choice surveys of the general public. Anchors: 1 = full health,
0 = dead; states worse than death are negative (UK 3L set floor: −0.594).
```

之后 QALY 算术按 `时长 × 效用` 进行。

## 实例

一个肌肉骨骼康复应用，勒1,000个完成课程个用户开始时搭6个月时测 EQ-5D-5L。

```
Mean utility at baseline:  0.62
Mean utility at 6 months:  0.71
Gain sustained (assume) 1 year: (0.71 − 0.62) × 1.0 = 0.09 QALYs per user
```

相对对照组0.03个变化（自然恢复），可归因个增益是每个用户0.06个 QALY。按每个 QALY £20,000–£30,000货币化：**每个完成用户健康价值£1,200–£1,800**——搿个数字就是应用跟付钱方谈价个锚。（EQ-5D 指数个最小临床重要差异通常勒0.03–0.08，所以0.06是可信个，但必须过对照比较搿一关；参见[患者报告结局](../患者报告结局/)。）

## 搭软件工程个关系

- **把伊装进产品。** 注册辰光搭随访间隔放 EQ-5D 就几屏界面；回报是 HTA 级证据。向 EuroQol 取得许可（必需，部分用途免费）。
- **用部署国家正确个价值集**——同样个回答勒英国、德国、日本得分勿同。
- **设计启示**：EQ-5D 说明一份小小个标准化问卷加一个公开个计分函数，就好得出可比个单一指数。任何可信个开发者体验指数也该是搿个路数——标准化工具、公开权重，勿是临时凭感觉。参见 [SPACE 搭 DevEx](../space-搭-devex/)。

## 常见个坑

- **呒没对照个前后比较**——均值回归搭自然恢复会虚增朴素增益。
- **幸存者偏差**：只测留下来个用户（参见[留存与流失](../留存与流失/)）。
- 研究之间**混用 3L 搭 5L 版本或价值集**——数字有系统性差异。
- 轻症人群个**天花板效应**：好多用户基线就接近1.0，呒没空间显出增益。
- **把价值集当自明之理**：价值集给出个效用数字本身是用时间权衡法（或相关选择型调查）从公众处得来——参见[时间权衡法（TTO）效用提取](../时间权衡法-tto-效用提取/)。

## 来源

- EuroQol: EQ-5D-5L. <https://euroqol.org/information-and-support/euroqol-instruments/eq-5d-5l/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
