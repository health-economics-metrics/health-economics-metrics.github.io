# 概率敏感性分析（PSA）

PSA 给每个勿确定参数指定概率分布，成千浪万次同时抽样（蒙特卡罗），报告某个方案是最佳选择个*概率*——勿是单点估计。

## 为啥重要

NICE 参考案例*要求*做 PSA。确定性分析回答“假使一个输入错了哪能？”；PSA 回答“假使阿拉勿晓得个物事一道考虑，决定做对个可能性有几化大？”伊个招牌产出是**成本效果可接受曲线（CEAC）**，画出方案勒各个支付意愿阈值下划算个概率——拿“ICER 是£24,000/QALY”变成“勒£30,000/QALY 下，搿个选择正确个概率是78%”。

## 数学

```
For each of N draws (N ≈ 10,000):
  sample every parameter θ from its distribution
    (costs ~ Gamma, probabilities ~ Beta, utilities ~ Beta, effects ~ Normal/logNormal)
  compute NMB_j(θ) = λ × Effect_j(θ) − Cost_j(θ) for each option j

CEAC_j(λ) = fraction of draws in which option j has the highest NMB at threshold λ
```

NMB 参见[净货币收益](../净货币收益/)，λ 参见[支付意愿阈值](../支付意愿阈值/)。

## 实例

平台迁移个商业论证。三个勿确定输入：

```
Migration cost      ~ Gamma,  mean £800k, sd £200k
Annual benefit      ~ Normal, mean £350k, sd £150k
Benefit duration    ~ Uniform, 3–6 years
```

对10,000次抽样里每一次，计算净收益 = 时长 × 年值 − 成本（为清爽起见勿贴现）。示意结果：

```
Mean net benefit:      £775k
Probability net > 0:   0.86
5th–95th percentile:  −£180k … +£1.9M
```

单点估计讲“当然要做”。PSA 讲“86%要做，但是有一条真实个尾巴，会亏脱£180k以浪”——搿正是组合负责人需要个物事，还给先跑一个探索冲刺个做法标了价（参见[EVPI](../完全信息期望价值/)）。

## 搭软件工程个关系

工程师早就信任用蒙特卡罗做交付预测（吞吐量抽样胜过单点估计）。拿同一套机器用到钞票浪：对采用、省时、薪水设分布，然后报告“搿项平台投资净为正个概率”，勿是虚假精确个 ROI。一条 CEAC 式曲线——按组织对一个工程师小时个估价，画出成为最佳方案个概率——对出资委员会来讲，确实比任何单一数字好。

## 常见个坑

- **垃圾分布**：用瞎编个标准差做 PSA，是穿了白大褂个确定性分析。离散度要基于数据或者结构化专家意见。
- **勿管参数之间个相关**（高采用率通常搭高省时相关）；独立抽样会低估尾部风险。
- **只报模拟个均值**——整桩事体个要点就是分布搭决策概率。

## 来源

- Fenwick E, Claxton K, Sculpher M. "Representing uncertainty: the role of cost-effectiveness acceptability curves." Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11316594/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
