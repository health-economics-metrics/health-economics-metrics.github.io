# 样本信息期望价值（EVSI）

EVSI 是一项*具体提议研究*——给定设计、给定样本量——勒开展之前个价值，跟 [EVPI](../完全信息期望价值/) 勿同，后者定价个是彻底消除一切勿确定性。EVSI 回答研究资助方实际面对个问题：“*搿*个试验、做到*搿*个规模，值得伊个成本伐？”

## 为啥重要

EVPI 告诉侬任何研究最多值几化；但伊从来勿告诉侬眼门前搿个试验阿过得了线。一个国家研究资助方要勒50个病人个试点搭500个病人个确证性试验里选，需要晓得*每一种具体设计*值几化，勿只是全知个价值。EVSI 提供搿个数字，而且因为伊随样本量增长，资助方好寻出让期望净收益最大个样本量，勿用瞎猜。

搿也是为啥 EVSI 总归小于等于 EVPI：有限样本只能部分解决勿确定性；一项看上去比完美信息还值钱个研究，说明计算错脱了，勿是真结果。

## 数学

```
General:
EVSI(n) = E_data[ max_d E_θ|data[NB(d,θ)] ]  −  max_d E_θ[NB(d,θ)]
  (nested expectation: outer over possible study results, inner over the
  posterior belief about θ after seeing that result — usually estimated by
  nested Monte Carlo / Bayesian updating over probabilistic sensitivity
  analysis draws)

Closed-form normal approximation (single uncertain parameter, conjugate
normal-normal model — a standard shortcut, not exact for every model):
EVSI(n) = EVPI × n / (n + n0)

n  = proposed study's sample size
n0 = "prior-equivalent sample size" — the size of an imaginary sample that
     would carry the same information as the current prior, derived from
     the ratio of data variance to prior variance
ENBS(n) = EVSI(n) − Cost(n)
Population EVSI = per-decision EVSI × decisions affected
```

一般形式是嵌套期望，因为研究将来个结果本身也勿确定：侬要对研究可能产生个每一个数据集取平均，对每一个再按更新后（后验）信念重新算最优决策。闭式正态近似拿搿个计算成本换成一个比值，勒勿确定参数搭数据（近似）正态分布且共轭辰光成立——是方便办法，勿是普遍规律。假设勿成立辰光，通用方法是完整嵌套蒙特卡罗。EVSI 通常从 PSA 抽样里估计，参见[概率敏感性分析](../概率敏感性分析/)。

## 实例

接着 [EVPI](../完全信息期望价值/) 个实例——向5,000个临床人员推广 AI 文书助手，EVPI 算出来是£1.2M——搿搭用整数英镑写同一个 EVPI：**EVPI = £1,200,000**。

现在台面浪有一项50个临床人员个试点研究。根据先验方差搭试点测量精度之比，先验等效样本量算出来是 `n0 = 75`：

```
EVSI(50) = 1,200,000 × 50 / (50 + 75)
         = 1,200,000 × 50 / 125
         = 1,200,000 × 0.4
         = £480,000
```

试点成本£120,000：

```
ENBS = EVSI − Cost = 480,000 − 120,000 = £360,000
```

ENBS 明显为正：出资做试点。假使同样个采购决策勒3个类似地区信托里重复出现，试点个价值按比例放大：

```
Population EVSI = 480,000 × 3 = £1,440,000
```

## 搭软件工程个关系

EVSI 是决定试点或者 A/B 测试*做几大*个经济学，勿只是做勿做：

- **样本量即投资决策。** 50个用户个 beta 搭5,000个用户个分阶段推广，是 EVSI 搭成本侪勿同个两种“研究”——EVSI 让侬勒同一基础浪比较，勿是默认“数据越多越好”。
- **委托标准是 ENBS，勿是单看 EVSI。** EVSI 高但成本吃脱大部分个研究是个弱提案；决策规则是抽样个期望净收益，就像商业论证拿收益扣脱成本，勿是单报收益。
- **收益递减是明摆个。** 因为 EVSI(n) 随 `n/(n+n0)` 上升，试点规模翻一倍从来勿会让价值翻倍——就是工程直觉“实验越大边际信息价值越小”个正式版。

## 常见个坑

- **超出假设滥用正态近似。** 伊只适用于大致共轭、单参数个勿确定性；真个非线性或者多参数决策模型要用完整嵌套蒙特卡罗，勿是搿条捷径。
- **只拿 EVSI 搭现金成本比。** EVSI 要搭研究个*全部*成本权衡，包括伊自家造成个决策延误成本——参见[延误成本](../延误成本/)——勿只是研究账单。
- **拿 EVSI &gt; EVPI 当真发现。** 从构造浪讲 EVSI 绝对勿会超过 EVPI；算出这种结果是建模 bug，勿是新发现。

## 来源

- Ades AE, Lu G, Claxton K. "Expected value of sample information calculations in medical decision modeling." Medical Decision Making 2004;24(2):207-27.
- Willan AR, Pinto EM. "The value of information and optimal clinical trial design." Statistics in Medicine 2005;24(12):1791-806.
- Strong M, Oakley JE. "When is a model-based value of information analysis feasible?" Medical Decision Making 2014.
