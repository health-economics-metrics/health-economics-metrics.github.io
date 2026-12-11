# 统计生命价值（VSL）

统计生命价值（VSL）——英国叫“避免一例死亡价值”（VPF）——是一个*人群*集体愿意为降低一例统计死亡风险付个钞票，从工资—风险权衡研究（工人做更危险个工作要求加几化工钿）搭陈述偏好调查推出来。伊勿是任何具体个人生命个价格；伊是人群风险构造，做降低风险系统——分诊算法、救护车调度、安全监测——个软件工程师需要晓得，伊搭[支付意愿阈值](../支付意愿阈值/)来自勿同个理论传统。

## 为啥重要

VSL/VPF 是监管成本效益分析里给死亡风险降低货币化个标准工具：交通安全、环境监管、一些公共卫生干预侪用伊做商业论证。英国财政部 Green Book 公布根据英国劳动力市场搭调查证据得出个 VPF 数字，交通部勒道路安全评估里直接用。搿是跟 QALY × 支付意愿阈值方法学真个勿同个估值传统：阈值法按卫生*预算*现在勒边际浪产出个物事给健康增益估价，而 VSL/VPF 按劳动力市场或调查里人显示愿意付个钞票给风险降低估价。两个框架勿一定调和得拢，同一个案子里两个侪用却勿承认，是常见个分析错误。

## 数学

```
Deaths averted = population × risk_reduction_per_person
  (risk_reduction_per_person is a probability, e.g. 0.000001 = 1-in-a-million
   reduction in annual mortality risk)

Monetized mortality benefit = deaths_averted × value_of_prevented_fatality
```

## 实例

一个80万人个地区受益于一项道路安全数字调度/分诊干预，每人年死亡风险降低百万分之一（0.000001）：

```
Deaths averted = 800,000 × 0.000001 = 0.8
```

用英国避免一例死亡价值£2,180,000（财政部/交通部数字，2023/24年价格——Green Book 每年更新，用于实际分析前要重新核对）：

```
Monetized mortality benefit = 0.8 × £2,180,000 = £1,744,000/year
```

每年大约£175万个货币化死亡收益，来自一个大多数受影响个人单独根本察觉勿到个风险降低。

## 搭软件工程个关系

安全关键软件团队——医疗器械固件、自动驾驶软件、工业控制系统——勒做安全投资个成本效益论证辰光正好碰到搿个定价问题：故障罕见、严重、分布勒一大批用户头浪，侬哪能给“防止一次灾难性故障”定价？VSL/VPF 是几十年历史、公开记录个现实先例，给罕见、严重、人群层面个风险降低标数字——论证形状搭给应对罕见灾难性停机个 SRE 投资定价一样，只是结局是死亡而勿是停机。

## 常见个坑

- **拿 VSL 当“某个具体生命个价格”**：勿是。VSL/VPF 是从好多人个风险降低权衡推出来个人群统计构造，勿是给任何具体个人个生死估价。
- **搭基于 QALY 个净货币收益计算重复计算**：同一个案子里既用 VSL/VPF 数字又单独算 QALY × 阈值而勿调和，就悄悄拿同样避免个死亡算了两遍。一个案子选一个框架。
- **勿加调整就拿 VSL 估计跨场景搬**：用一个国家劳动力市场或者劳动年龄工资风险数据得出个 VSL，勿调整就套到勿同收入环境或者勿同人群（儿童、退休者），是长期、确实有争议个方法学问题——并呒没解决。

## 来源

- HM Treasury, The Green Book: Central Government Guidance on Appraisal and Evaluation — Value of a Prevented Fatality supplementary guidance (2023/24 prices; Green Book values are updated annually). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- US EPA, "Mortality Risk Valuation" (for the US VSL tradition, cited for contrast with the UK VPF figure above). <https://www.epa.gov/environmental-economics/mortality-risk-valuation>
- Viscusi WK, Aldy JE. "The Value of a Statistical Life: A Critical Review of Market Estimates Throughout the World." J Risk Uncertain. 2003;27(1):5-76.
