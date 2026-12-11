# 卫生技术评估（HTA）

HTA 是卫生系统决定一项技术——药物、器械或软件——值勿值得付钱个正式、制度化流程。伊拿临床有效性证据搭经济评价结合起来，用公开、强制个方法学。

## 为啥重要

假使侬向国家卫生服务销售，HTA 机构可能字面浪决定侬个市场准入。晓得本地流程就是晓得侬真正个价值监管者：

- **NICE（英格兰）**：按明确个*参考案例*做法定评估——[EQ-5D](../eq-5d/) 个 QALY、NHS+PSS [视角](../分析视角/)、3.5%[贴现](../贴现搭时间偏好/)、必须 [PSA](../概率敏感性分析/)——对照 £20k–£30k/QALY 加[严重度修正](../qaly-缺口与严重度修正/)评判；高度专门化技术加权后可到£100k以浪。
- **ICER（美国，非政府）**：证据报告带*健康收益价格基准*——产品按每 QALY/evLYG $100k–$150k 划算个价格——当谈判筹码；外加预算影响“可负担性警报”。
- **加拿大（CADTH → CDA-AMC）**：按约 CAD$50k/QALY 做报销审查；历史浪约95%个申报被要求降价。

## 数学

HTA 个力量勿是公式，是**强制个方法**：每份申报按同一套参考案例规则算同一个 [ICER](../增量成本效果比/)，结果跨产品、跨年份可比。参考案例规定结局指标、效用工具、视角、对照选择、贴现率、时间范围搭勿确定性分析——去脱申办方好做手脚个一切自由度。

## 实例

一个数字疗法提交 NICE 式评价：

```
Model: ΔC = +£450/patient, ΔE = +0.03 QALYs → ICER = £15,000/QALY ✓ under £20k
Reference-case checks:
  utilities from EQ-5D-5L with UK value set              ✓
  comparator = current care pathway (not "no treatment") ✓
  PSA: 71% probability cost-effective at £20k            ✓ (reported)
  severity modifier: shortfall below ×1.2 bounds         — none claimed
Recommendation: routine commissioning, with real-world data collection.
```

申办方自家偏爱个分析显示£9,000/QALY；参考案例强制用老实个对照，推到£15,000。搿个差距就是参考案例*存在个理由*。

## 搭软件工程个关系

好搬个产物是**内部参考案例**：给所有工具/平台商业论证定一套强制方法——声明对照、标准单位成本（模式见[全国价目表与单位成本](../全国价目表与单位成本/)）、固定贴现率、必需敏感性分析、标准模板。向平台委员会提交“工具版 AMCP 卷宗”，让提案可比、做手脚看得见，搭 HTA 对医药做个一模一样。起步比 NICE 小：两页模板加一本公开价目册，胜过呒没标准。

多周期 HTA 模型实际哪能按队列逐周期模拟，参见 [Markov 队列模拟](../markov-队列模拟/)。

## 常见个坑

- **拿 HTA 当监管许可后个走过场**——CE/UKCA/FDA 许可讲产品安全；HTA 决定*值勿值得买*。关卡勿同，证据勿同。
- **试验以后才搭经济模型**——证据生成应该从参考案例要求倒推设计。
- **勿管辖区差异**：勒美国按 $120k/QALY 可出资个 ICER，勒 NICE £30k 下过勿了；按市场规划证据搭定价。

## 来源

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER 2023 Value Assessment Framework. <https://icer.org/our-approach/methods-process/value-assessment-framework/>
- Canada's Drug Agency (CDA-AMC). <https://www.cda-amc.ca/>
