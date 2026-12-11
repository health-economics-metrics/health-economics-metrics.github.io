# 德国 DiGA 快速通道

DiGA（Digitale Gesundheitsanwendungen）是德国法定个“处方应用”路径——世界浪头一个医生可以开经批准个健康应用、法定保险必须报销个全国制度。伊是全国规模为数字疗法付费最领先个活实验。

## 为啥重要

DiGA 用立法（DVG，2019）回答了每家数字健康公司问个问题——“到底啥人付钱？”设计蛮出色：

- **快速决定**：BfArM（监管机构）必须3个月内决定。
- **临时列名**：应用可以*一边生成证据*一边列名12个月——勒关键研究期间就赚收入。
- **证据期限**：用比较研究——通常是 RCT——证明“积极医疗效果”（医学获益，或与病人相关个结构/流程改善），否则除名。临时条目大约一半转正勿了。
- **定价**：厂商自由定第1年价格；之后搭保险公司联合会谈判。最初3个月价格中位数约€500；基于绩效个定价要素从2026年起引入。

市场现实核对（研究到2024年底）：约68个应用列名，累计处方&gt;100万张，约81%处方被激活，保险公司累计支出约€234M——是真实市场，但比起宣传蛮有限，激活以后个依从性仍是弱点。

## 数学

每个 DiGA 创始人跑个商业模型：

```
Revenue = prescriptions × activation rate × price per prescription period
Evidence cost = pivotal RCT (typically €1M–3M) within the 12-month window
Expected value = P(evidence succeeds) × steady-state revenue − evidence cost

With ~50% conversion failure, P must be honestly assessed — half the field
spends the RCT money and loses the listing.
```

## 实例

一个抑郁管理应用以每季度€450临时列名：

```
Year 1: 20,000 prescriptions × 81% activation × €450 ≈ €7.3M revenue
RCT cost: €2M, running concurrently
Outcome A (evidence positive): permanent listing, negotiated price ~€380,
  steady state 60,000 scripts/yr ≈ €18.5M/yr
Outcome B (evidence fails): delisted at month 12; revenue stops.
```

临时年为证据生成出资——搿是路径个核心创新。对比传统顺序（先证据，几年后收入），后者恰恰饿死 DiGA 想让伊存在个产品。

## 搭软件工程个关系

DiGA 个模式——**带预注册成功指标搭自动日落个临时采用**——好直接抄到工程工具治理浪：拿工具发给生产用户12个月，预注册指标（量过个省时、事故减少），证据勿到就自动到期。伊解决试点悖论（要规模才证明价值个工具永远拿勿到规模），又勿给呒没证明个技术永久席位。81%激活/低依从个数据还带一个产品教训：处方（或高层指令）带来安装；只有产品质量带来持续使用——参见[依从与持续](../依从与持续/)。

## 常见个坑

- **拿列名当终点**——处方需要开方者信任；好多列名个 DiGA 量几乎可以忽略。
- 为了勒收入年省钞票**让关键研究效力勿足**——解释好大一部分50%失败率个假省钱。
- **勿带付费方就移植模式**：DiGA 行得通是因为报销是法定个；呒没强制付款个翻版只是个试点项目。

## 来源

- Analysis of the DiGA market, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- DiGA pricing trends, npj Digital Medicine 2025. <https://www.nature.com/articles/s41746-025-01879-6>
- BfArM, Digital Health Applications. <https://www.bfarm.de/EN/Medical-devices/Tasks/DiGA-and-DiPA/Digital-Health-Applications/_node.html>
