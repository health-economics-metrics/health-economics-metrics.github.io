# 质量调整生命年（QALY）

一个 QALY 是勒完全健康状态下活一年。伊拿人活*几长*搭活得*几好*结合起来，健康差个一年算勿足一个 QALY——让天差地别个健康干预好勒同一把尺浪比较。

## 为啥重要

QALY 是卫生技术评估个通用货币。NICE（英格兰）按**每个 QALY £20,000–£30,000**给健康增益估价：买 QALY 比阈值便宜个干预通常推荐；更贵个通常拒绝。国家卫生服务就是靠搿一个数字，勒同一条轴浪比癌症药、髋关节置换搭分诊应用。假使侬个软件能令人信服地声称带来 QALY——预防恶化、加快治疗、改善安全——侬就好用搭医学同一种货币给伊个健康价值定价。

## 数学

```
QALYs = Σ_i (duration_i × utility_i)

duration_i = years spent in health state i
utility_i  = quality weight of state i, anchored at 1 = perfect health, 0 = dead
             (negative values allowed for states worse than death)
```

效用权重来自经过验证个工具，最常见是 [EQ-5D](../eq-5d/)。一项干预个 QALY *增益*是有伊搭呒没伊两条 QALY 流个差，NICE 参考案例里按每年3.5%[贴现](../贴现搭时间偏好/)。

## 实例

一个病人勒效用0.6个状态下等心脏治疗。治疗让伊恢复到效用0.85。

- **现在就治**：1年 × 0.85 = 本年0.85个 QALY。
- **延误6个月后治**：0.5 × 0.6 + 0.5 × 0.85 = 0.725 个 QALY。
- **延误造成个每病人 QALY 损失**：0.85 − 0.725 = **0.125 个 QALY**。

按 NICE 阈值货币化：0.125 × £20,000–£30,000 = **每个病人每延误6个月损失£2,500–£3,750健康价值**。假使加快路径个软件每年为400个病人消除搿个延误，健康价值是50个 QALY ≈ **每年£1.0–£1.5 百万**——还呒没算任何运营节省。

## 搭软件工程个关系

- **路径越快 = QALY 越早。** 任何缩短[转诊到治疗](../转诊到治疗/)个做法，侪拿等候时间个负效用变成健康增益，按上面办法估价。
- **安全 = 保住 QALY。** 防住个用药差错搭漏诊就是避免个 QALY 损失。
- **QALY 也是指标设计个模板**：数量 × 质量个复合物，质量权重从标准化工具得来。“质量调整工程师年”（时间 × DevEx 调查权重）是同样个构造——参见 [SPACE 搭 DevEx](../space-搭-devex/)。
- 要拿 QALY 变成商业论证里个钞票，用[净货币收益](../净货币收益/)；要变成决策，用[支付意愿阈值](../支付意愿阈值/)。

## 常见个坑

- **自家编效用权重。** 权重必须来自经过验证个工具（EQ-5D）搭公布个价值集，勿是凭直觉。
- **呒没因果路径就声称 QALY。** “阿拉个应用改善幸福感”勿是 QALY 主张；“消除勒效用0.6状态下 X 周等候”才是。
- **重复计算**：同一次避免恶化既声称 QALY 增益又声称成本节省，要小心确认两者真个分开。
- **公平盲点**：QALY 按基线效用给延长个一年生命估价，可能让残疾人吃亏——所以 ICER（美国）同时报告 evLYG（参见[获得生命年](../获得生命年/)）。

## 来源

- NICE glossary: QALY. <https://www.nice.org.uk/glossary?letter=q>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
