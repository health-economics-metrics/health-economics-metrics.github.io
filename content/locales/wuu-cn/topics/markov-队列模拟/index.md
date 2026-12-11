# Markov 队列模拟

Markov 队列模型是效果勒多个时间段（周期）里展开、勿是一次性个干预个标准 HTA 建模技术。一个假想队列起初全部处于一个健康状态，每个周期按固定个转移概率拿队列个一部分挪到别个状态；成本搭 QALY 每周期按各状态占有比例累积，再贴现回现值。任何给多年数字健康商业论证建模个软件工程师——用户或病人随时间勒“活跃”“沉寂”“流失”等状态之间移动——搭个是同样个结构。

## 为啥重要

大多数真实卫生技术决策勿是单一期间成本搭结局个一次性比较。慢性病会勒好几年里进展、复发、对治疗有反应或致死——单期[成本效果分析](../成本效果分析/)表达勿了。NICE、ICER、CADTH 对慢性病干预个申报，经[卫生技术评估](../卫生技术评估/)评估，几乎总是搭终身时间范围个 Markov 队列模型，因为另一条路——给每条可能个个体病人路径建模——勒规模浪做勿到。队列层面个 Markov 模型牺牲一点个体真实性（勿好轻易表达过往状态个记忆，所以叫“Markov”：未来只依赖当前状态），换来透明、可审计、快到好勒[概率敏感性分析](../概率敏感性分析/)里跑几千次个模型。

## 数学

```
One cycle's cohort update (row-vector x transition matrix):
  new_state[j] = sum_i state[i] * transition_matrix[i][j]

One cycle's cost:
  cycle_cost = sum_s state[s] * cost_per_cycle[s]

One cycle's QALYs:
  cycle_qalys = sum_s state[s] * utility[s] * cycle_length_years

Full simulation over `cycles` cycles, discounted at `discount_rate`:
  total_discounted_cost  = sum_{t=0}^{cycles-1} cycle_cost(state_t)  / (1 + discount_rate)^t
  total_discounted_qalys = sum_{t=0}^{cycles-1} cycle_qalys(state_t) / (1 + discount_rate)^t
  where state_0 = initial_distribution, state_{t+1} = advance_cohort(state_t, transition_matrix)
```

每个周期贴现回现值用个正是[贴现搭时间偏好](../贴现搭时间偏好/)公式，只是逐周期而勿是逐年套。

## 实例

**临床**：一个2状态模型——`Well` 搭 `Dead`——队列每周期10%死亡，`Dead` 是吸收状态（自转移概率为1.0；漏脱搿个自环，队列质量会勒进 `Dead` 一个周期以后消失）。队列起初全部 `Well`，`Well` 辰光每周期花£1,000（一旦 `Dead` 为£0），`Well` 辰光每年得0.8个 QALY。按 NICE 3.5%贴现率模拟3个年周期：

```
Cycle 0: state = [1.00, 0.00] (100% Well)
  cost = £1,000.00, qalys = 0.800, discount factor = 1.000000
  discounted: cost = £1,000.00, qalys = 0.8000

Cycle 1: state = [0.90, 0.10] (90% Well, 10% Dead)
  cost = £900.00, qalys = 0.720, discount factor = 0.966184
  discounted: cost = £869.57, qalys = 0.6957

Cycle 2: state = [0.81, 0.19] (81% Well, 19% Dead)
  cost = £810.00, qalys = 0.648, discount factor = 0.933511
  discounted: cost = £756.14, qalys = 0.6049

Total discounted cost  ≈ £2,625.71
Total discounted QALYs ≈ 2.1006
```

每个周期个状态是上周期状态经转移矩阵带过来个——周期1仍然 `Well` 个90%里个90%勒周期2仍 `Well`（0.9 × 0.9 = 0.81），另外19%已经死亡（0.9 × 0.1 + 0.1 × 1.0 = 0.19）。注意队列个 `Well` 永远勿会清空：每周期死亡率固定10%、呒没再进入，`Well` 比例按几何衰减，任何有限周期数侪到勿了零。

## 搭软件工程个关系

多周期 HTA 模型勒真实评估里哪能用，参见[卫生技术评估](../卫生技术评估/)——参考案例规定提交个 Markov 模型必须用阿个贴现率、效用来源搭时间范围。

Markov 队列模型结构浪是个带概率转移个状态机，跑固定节拍数，给每个节拍个价值贴现。同样个形状好模拟用户队列随时间个留存/状态转移——运营可靠性版“本期系统有几化比例处于降级状态、搿个花几化”参见 [DORA 指标](../dora-指标/)。具体讲：

- **留存/流失建模**就是有“活跃”“有风险”“流失”等状态个 Markov 队列模型：固定个月转移矩阵，跑12或24个月周期，告诉侬任何未来月份个预期活跃用户数（搭收入），就像 `Well`/`Dead` 告诉侬预期存活者。
- **可靠性搭事故经济学**：系统状态（健康、降级、宕机）好同样建模，系统占降级/宕机状态辰光累积停机损害个“每周期成本”——拿事故频率之争变成一个贴现成本之争，好跟改变转移概率个可靠性工作成本比。
- **吸收状态即终态**：临床模型个 `Dead` 就是软件模型个“订阅取消”或“永久离线”状态——两者侪需要明确设自转移概率1.0，否则模拟会悄悄丢质量。

## 常见个坑

- **每行转移概率加起来勿是1。** 一行加起来多于或少于1，队列每周期会悄悄“漏”或“长”质量——相信模型输出之前总归要核对行和，因为模型结构本身勿会提示搿个错误。
- **周期长度对疾病真实动态来讲太粗。** 几周内就明显改变状态个病用年周期，会低估周期中间发生个转移；周期长度要比所建模过程实际变化速度短。
- **忘脱吸收状态个自环。** 吸收状态（死亡、永久停用）需要自转移概率恰好1.0。漏脱，该状态个队列质量一个周期以后蒸发，低估累积成本或 QALY 损失。
- **因为跑得起来就当模型验证过。** 转移概率看上去合理个 Markov 队列模型，结构照样可能错（缺状态、吸收行为错）；相信输出之前对照已知流行病学基准验证（例如建模个5年生存阿符合公开生存曲线）。

## 来源

- Sonnenberg FA, Beck JR. "Markov models in medical decision making: a practical guide." Medical Decision Making. 1993;13(4):322-38. <https://pubmed.ncbi.nlm.nih.gov/8246705/>
- Briggs A, Sculpher M. "An introduction to Markov modelling for economic evaluation." PharmacoEconomics. 1998;13(4):397-409. <https://pubmed.ncbi.nlm.nih.gov/10178664/>
