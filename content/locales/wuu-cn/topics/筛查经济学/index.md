# 筛查经济学

筛查经济学支配对呒没症状人群做检测个价值。核心数学事实是：**疾病患病率低个辰光，哪怕极好个检测也多数产生假阳性**——追查伊拉个下游成本会淹脱真阳性个收益。

## 为啥重要

从1968年起，WHO 个 Wilson–Jungner 标准就定好人群筛查个门槛：病症要要紧、检测可接受且准确、要有有效治疗、经济账要平衡。英国国家筛查委员会批准任何全国项目之前做正式成本效果分析——大多数提案被拒。每个“AI 帮人人筛查一切”个推销侪撞上搿套机器，通常输勒下头个算术。

## 数学

阳性预测值（PPV）——阳性结果是真个个概率——勒低患病率下崩脱：

```
PPV = (sens × prev) / [sens × prev + (1 − spec) × (1 − prev)]

Example: sensitivity 90%, specificity 95%, prevalence 0.5%:
PPV = (0.9 × 0.005) / (0.9 × 0.005 + 0.05 × 0.995)
    = 0.0045 / (0.0045 + 0.04975) ≈ 8.3%
```

12个阳性里有11个是假个。整个项目经济学：

```
Cost per true case found = (screening cost + workup cost × all positives) / true positives
Then: is finding a case worth that? (earlier-intervention value per case,
      minus overdiagnosis harm — cases found that would never have mattered)
```

## 实例

AI 视网膜筛查一种罕见病，100,000人，患病率0.5%，敏感度90%，特异度95%，扫描£15，确诊检查£400：

```
True positives:  100,000 × 0.005 × 0.90 = 450
False positives: 100,000 × 0.995 × 0.05 = 4,975
Cost = 100,000 × 15 + (450 + 4,975) × 400 = 1.5M + 2.17M = £3.67M
Cost per true case ≈ £8,156
```

假使早期治疗每例省£20,000 + 1个 QALY，项目轻松过关。拿特异度提到99%（假警报更少）：检查成本降到 (450 + 995) × 400 = £0.58M，合计£2.08M，每例成本 ≈ **£4,622**——低患病率下，筛查经济学赢勒特异度浪，勿是敏感度。

## 搭软件工程个关系

静态分析、安全扫描、异常检测是对代码库搭遥测个筛查项目，真缺陷患病率常常每次告警机会远低于1%。同一套数学解释告警疲劳：特异度95%个扫描器扫低患病率代码，团队淹勒假阳性里，每个假阳性费注意力、蚀脱信任，直到真告警也勿睬（临床术语是*筛查伤害*；工程术语是*呼机麻木*）。药方从卫生搬过来：先提特异度再提敏感度、筛患病率更高个亚人群（基于风险个靶向 ↔ 只扫改动代码）、拿分诊成本算进工具经济学——参见 [NNT](../需治疗人数/) 搭[临床 AI 评价](../临床-ai-评价/)。给整个筛查项目而勿是一个检测定规模，参见[需筛查人数](../需筛查人数/)——要多少人走完整个筛查加治疗路径才防止一个结局。

## 常见个坑

- **呒没患病率就引敏感度/特异度**——呒没 PPV 个准确度是营销。
- **勿管过度诊断**：寻出本来永远勿会害人个惰性“病”，引发真实治疗成本搭伤害。
- **领先时间偏倚**：早发现却勿改变结局，虚增表观生存——参见[早期干预](../早期干预/)。

## 来源

- Wilson JMG, Jungner G. "Principles and practice of screening for disease." WHO 1968. <https://apps.who.int/iris/handle/10665/37650>
- UK National Screening Committee. <https://www.gov.uk/government/groups/uk-national-screening-committee-uk-nsc>
