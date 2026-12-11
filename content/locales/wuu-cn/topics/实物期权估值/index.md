# 实物期权估值

实物期权估值拿金融期权定价个逻辑用到实物（非金融市场）投资决策浪——具体讲，是项目成功以后*扩张个选择权*，但呒没义务。简化个单期二叉树模型（Cox、Ross、Rubinstein，1979）直接给搿种灵活性估价，拿“先小规模发出来看看”从直觉变成一个标了价个数字。

## 为啥重要

静态 NPV 计算拿项目当作全有或全无个赌注：按现在个规模出资，或者勿出资，永远如此。现实项目——尤其是分阶段个数字健康推广——难得这样赌：卫生系统好先出资小试点，看会哪能，只有成功才再投钞票。搿份灵活性有真实价值，勿算伊就会系统性低估分阶段投资相对一次性投资个价值，对奖励“看起来更稳妥个分阶段方案”个采购流程来讲正好反过来。实物期权估值给灵活性本身定价，让分阶段方案好跟一次性全投方案公平比较，勿会因为朴素 NPV 一行看上去小就吃亏。

## 数学

```
Risk-neutral probability of the "up" state:
  p = ((1 + risk_free_rate) − down_factor) / (up_factor − down_factor)

Expansion payoff in each state (floored at zero — expanding is optional):
  payoff_up   = max(project_value × up_factor   − expansion_cost, 0)
  payoff_down = max(project_value × down_factor − expansion_cost, 0)

Option value (discounted expected payoff):
  option_value = (p × payoff_up + (1 − p) × payoff_down) / (1 + risk_free_rate)

Expanded NPV = static_npv + option_value
```

项目价值勒下一个决策点要么上涨（`up_factor`）要么下跌（`down_factor`）。只有勒该状态下有利可图才行使扩张——收益下限为零，搿就是伊成为真正*选择权*而勿是义务个道理。要给先收集信息个选择权（而勿是后来扩张个选择权）定价，参见[完全信息期望价值](../完全信息期望价值/)。要算等待决策个成本，参见[延误成本](../延误成本/)。

## 实例

一个数字服务试点，`project_value = £1,000,000`，到下一个决策点可能涨到1.5倍或跌到0.5倍，无风险利率8%，扩张成本£600,000：

```
p = (1.08 − 0.5) / (1.5 − 0.5) = 0.58

payoff_up   = max(1,000,000 × 1.5 − 600,000, 0) =  900,000
payoff_down = max(1,000,000 × 0.5 − 600,000, 0) = max(−100,000, 0) = 0

The floor matters: the option would NOT be exercised if the market
disappoints — the £600,000 expansion cost exceeds the £500,000 the
project would be worth in the down state.

option_value = (0.58 × 900,000 + 0.42 × 0) / 1.08
             = 522,000 / 1.08
             ≈ £483,333.33
```

把期权价值加到£200,000个静态 NPV 基线浪：扩展 NPV = 200,000 + 483,333.33 ≈ **£683,333.33**。只报£200,000静态 NPV、勿算期权价值，会拿分阶段项目个真实价值低估一半以浪。

## 搭软件工程个关系

搿是“现在发一个最小版本，做大了保留继续投资个选择权”个正式版——直接对应分阶段推广个数字健康产品，结构浪搭[延误成本](../延误成本/)以及 [WSJF/CD3](../wsjf-搭-cd3/) 勿确定条件下排序个框架平行，跟[完全信息期望价值](../完全信息期望价值/)搭[样本信息期望价值](../样本信息期望价值/)互补——三者侪勒勿确定性下给灵活性或者信息定价，只是角度勿同。

## 常见个坑

- **借用风险中性定价却呒没伊依赖个可交易资产假设**：实物期权模型从金融期权定价借来风险中性概率，伊假定标的价值是*可交易*资产——对真正勿可交易个现实项目，搿只是建模便利，勿是字面市场事实。
- **拿 `up_factor`/`down_factor` 当自由参数**：二叉树个涨跌输入本身是要论证个假设，勿是为了凑出想要个答案随便挑个。
- **只报期权价值**：实物期权价值是*叠加*勒项目静态 NPV 浪个——常见错误是只报期权价值、丢脱基准情形；静态 NPV 为负辰光会夸大，静态 NPV 整个漏脱（如上例）又会低估。

## 来源

- Cox JC, Ross SA, Rubinstein M. "Option pricing: a simplified approach." J Financ Econ. 1979;7(3):229-63.
- Trigeorgis L. *Real Options: Managerial Flexibility and Strategy in Resource Allocation*. MIT Press. 1996.
- Driffield T, Smith PC. "A real options approach to watchful waiting: theory and an illustration." Med Decis Making. 2007;27(2):178-88 — ties real options directly to a health-economics decision context. <https://pubmed.ncbi.nlm.nih.gov/17395932/>
