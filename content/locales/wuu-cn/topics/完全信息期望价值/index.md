# 完全信息期望价值（EVPI）

EVPI 是决策者为了勒决策之前消除勿确定性、最多应该付个钞票——就是“阿拉先做个研究”个正式价格。

## 为啥重要

卫生系统一直勒面对搿个选择：现在就凭勿完美个证据采用，还是先出资做更多研究。EVPI 给第二个选项一个数字。假使 EVPI 是£50,000，而提议个试验要£200万，就现在采用。假使 EVPI 是£2000万，搿个试验就便宜得勿得了。同样个问题——“推开之前阿要先试点？”——每个企业工具决策侪会出现，但几乎呒没人给伊定价。要定价个是将来扩张项目个选择权、而勿是先收集信息个选择权，参见[实物期权估值](../实物期权估值/)。

## 数学

EVPI 是“有完美预见辰光做决定”搭“现在按期望做决定”之间个差距：

```
EVPI = E_θ[ max_j NMB(j, θ) ]  −  max_j E_θ[ NMB(j, θ) ]

θ        = uncertain parameters (with their joint distribution)
NMB(j,θ) = net monetary benefit of option j given θ
```

第一项：每个可能世界里最优选择收益个平均（侬总归选对）。第二项：平均最好个单一方案个收益（侬现在就要拍板）。EVPI 总归 ≥ 0。总体 EVPI 再乘以受影响个决策数。直接从 [PSA](../概率敏感性分析/) 抽样算出来。

## 实例

要勿要向5,000个临床人员推广一个 AI 文书助手。两个世界：

```
World A (p = 0.6): assistant saves 20 min/day → NMB of rollout = +£8M
World B (p = 0.4): assistant saves ~0 (workflow friction) → NMB of rollout = −£3M
NMB of "don't roll out" = £0 in both worlds.
```

现在决定：E[推广个 NMB] = 0.6 × 8 − 0.4 × 3 = **+£3.6M** → 推广。

有完美信息：世界 A 选推广（+£8M），世界 B 选啥也勿做（£0）。期望价值 = 0.6 × 8 + 0.4 × 0 = **£4.8M**。

```
EVPI = 4.8M − 3.6M = £1.2M
```

一个花£150,000、严谨个3个月试点，能够基本分清侬勒啥个世界，绝对值得——而任何超过£1.2M个试点，做得再周全也勿值得。

## 搭软件工程个关系

EVPI 就是探索冲刺、试点、A/B 测试搭概念验证个经济学。伊推出两条实用规则：

- **只有决策真个可能改变，试点才值得出资。** 假使结果哪能侬侪要推广，EVPI = 0，试点就是做戏。
- **试点支出以 EVPI 为上限。** 信息个价值受伊所支撑个决策价值限制。

部分 EVPI（EVPPI）把搿个扩展到单个参数：“专门拿省时数字钉死，值几化钞票？”——伊告诉侬试点应该量啥。要给一项*具体*提议个研究定价、而勿是消除一切勿确定性，参见 [EVSI](../样本信息期望价值/)。

## 常见个坑

- **做呒没决策规则个试点**——改变勿了选择个信息，按定义就一钱勿值。
- **勿管收集信息个延误成本**：6个月试点拖延6个月收益（[延误成本](../延误成本/)）；试点净价值 = 解决脱个 EVPI − 延误成本 − 试点成本。
- **拿 EVPI 当预测。** 伊是信息价值个上界，勿是某项研究实际能交付几化个估计。

## 来源

- Claxton K. "Exploring uncertainty in cost-effectiveness analysis." PharmacoEconomics 2008. <https://pubmed.ncbi.nlm.nih.gov/18279550/>
- York Health Economics Consortium glossary: EVPI. <https://yhec.co.uk/glossary/expected-value-of-perfect-information-evpi/>
