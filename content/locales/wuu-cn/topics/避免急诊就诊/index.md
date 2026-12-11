# 避免急诊就诊

避免急诊就诊是计算靠上游干预——分诊应用、远程监测、虚拟病房、紧急照护分流——防住个急诊（A&amp;E）就诊搭急诊入院。伊拿“阿拉早点发现了”变成一个算得出成本个主张。

## 为啥重要

急诊照护是系统里最贵个常规场景（按全国成本归集/PSSRU 数字，急诊就诊单位成本£250–£400；一次急诊入院几千英镑），急诊拥挤又连锁引发救护车延误搭择期手术取消。任何安全地勒上游解决需求个办法——自我照护建议、当日初级保健、社区响应——侪勒系统最吃紧个点浪买到产能。搿是症状自查工具、111式分诊服务搭[远程病人监测](../远程病人监测经济学/)个标准收益项。

## 数学

```
Avoided attendances = population × (baseline rate − intervention rate)
Gross saving        = avoided attendances × unit cost per attendance
                      (+ avoided admissions × admission cost, counted separately)

Net saving          = gross saving − intervention cost − cost of new pathway usage
                      (redirected demand isn't free: a 111 call, a GP slot,
                       a virtual-ward day all have unit costs)
```

因果主张需要对照：就诊率有趋势、有季节变化，所以单单前后对比啥也证明勿了。

## 实例

一个给3,000个高危病人个 COPD 远程监测服务。匹配对照评估显示，急性加重相关个急诊就诊从每人年0.9降到0.7，急诊入院从0.5降到0.42。

```
Avoided attendances = 3,000 × 0.2  = 600 × £300   = £180,000
Avoided admissions  = 3,000 × 0.08 = 240 × £3,800 = £912,000
Gross                                              £1,092,000/year

Costs: monitoring service £600,000; extra community-nurse responses £150,000
Net ≈ +£342,000/year — plus the QALY gains of exacerbations treated earlier.
```

注意入院那一项占主导：单靠避免就诊难得付得起监测服务；避免*入院*才是钞票个来处。

## 搭软件工程个关系

搿是**事故避免经济学**。可观测性、金丝雀发布、早期预警系统个价值就是避免个“急诊就诊”——呼叫、作战室、一级事故——每个侪有满载成本（工程师小时 × 费率 + 客户影响）。同样个建模规则适用：扣脱新上游路径个成本（告警分诊勿是免费个），小心替代（只造工作勿防事故个告警是健康焦虑，勿是健康），用对照证明反事实（团队事故率有趋势、会均值回归，搭急诊就诊一模一样）。

## 常见个坑

- **均值回归**：按“坏年头”挑出来个高危队列勿治也会好转；匹配对照或者阶梯楔形设计是必需个。
- **供给诱导需求**：便捷数字分诊可能*增加*总接触量（求助门槛降低），同时减少急诊占比——要算系统总成本。
- 急诊固定成本勿降辰光**按平均成本给就诊估价**——参见[边际成本对平均成本](../边际成本对平均成本/)。

## 来源

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
