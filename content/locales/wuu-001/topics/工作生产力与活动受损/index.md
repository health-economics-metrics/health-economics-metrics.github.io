# 工作生产力与活动受损（WPAI）

WPAI 是一份经过验证个自评问卷（Reilly、Zbrozek、Dasbach，1993），测量健康问题对有酬工作搭日常活动影响几化，通常看过去7天。伊拿损失分成*缺勤*——字面浪错过个工作辰光——搭*出勤主义*（presenteeism，人勒岗但是效率下降），后者通常是更大、更隐蔽个成本部分。

## 为啥重要

简单数病假天数只看得见缺勤。一个临床医生或知识工作者，从来勿请一天假，但因为慢性病一直只发挥60%产能，缺勤登记浪贡献是零，却照样造成大笔真实生产力损失——WPAI 专门就是为了拿搿笔看勿见个成本挖出来。因为伊是经过验证个工具，勿是自家编个调查，分数好直接用勒[患者报告结局](../患者报告结局/)证据包搭疾病成本研究里，审查员勿用重新验证。作为自评工具，伊本身就是一种 PROM，主要区别是聚焦工作搭活动，勿是症状或生活质量。

## 数学

```
Absenteeism % = hours_missed_due_to_health / (hours_missed_due_to_health + hours_worked) × 100

Presenteeism %  = self-rated 0–10 impairment while working, × 10
                  (elicited directly via questionnaire, not derived here)

Overall Work Impairment % =
    Absenteeism% + (1 − Absenteeism%/100) × Presenteeism%
    (combines the two so the total can never exceed 100%)

Productivity cost = Overall Work Impairment% / 100 × period_earnings
```

总体受损公式有意勿是简单相加：两个百分比直接加可能超过100%，所以出勤主义只套到*剩下来*（呒没缺勤）个工作辰光浪。

## 实例

一个有偏头痛个员工报告排班每周40小时，错过其中4小时：

```
hours_missed = 4, hours_worked = 36
Absenteeism% = 4 / (4 + 36) × 100 = 10%
```

伊另外勒 WPAI 问卷浪自评工作辰光生产力影响是10分里3分，就是 `Presenteeism% = 30%`（搿一步是问卷原始回答，勿是从别个数字推出来个）：

```
Overall Work Impairment% = 10 + (1 − 10/100) × 30
                          = 10 + 0.9 × 30
                          = 10 + 27
                          = 37%
```

一个5天周、收入£800（每天£160）：

```
Productivity cost = 37/100 × 800 = £296
```

注意天真个病假计数只会记错过个4小时（10%）——算上出勤主义部分，真实受损差勿多三倍。

## 搭软件工程个关系

搿直接对应到工程团队健康指标：

- **缺勤**是病假搭年假——看得见、早就勒跟踪、是容易个部分。
- **出勤主义**是倦怠或上下文切换过载个工程师，每次站会侪勒、但产能打折扣——通常是更大、更隐蔽个成本，人头搭出勤数据里看勿见。伊表现为 [DORA](../dora-指标/) 搭[流动指标](../流动指标/)里吞吐量下降，或者[技术债](../技术债/)解决变慢，而技术债个“利息”又进一步加重受损。
- 工程教训搭临床一样：只量缺勤就叫“生产力损失”，系统性低估真实成本，因为漏脱所有人勒场但受损个人。

## 常见个坑

- **自评回忆偏差。** 7天回忆窗口跟任何回顾性自评一样会失真。
- **拿0–10个出勤主义量表当真正个物理测量。** 伊是序数个、靠自评得来，勿是经过验证个物理量——拿差值当严格线性或等距是建模便利，勿是经过验证个事实。
- **跨 WPAI 变体合并分数。** WPAI 有几个按病种个版本——WPAI:GH（一般健康）、WPAI:SHP（特定健康问题）搭病种专用变体——勿先核对是同一工具版本，就勿应该合并或比较。

## 来源

- Reilly MC, Zbrozek AS, Dasbach EJ. "The validity and reproducibility of a work productivity and activity impairment instrument." PharmacoEconomics 1993;4(5):353-65.
- WPAI instrument documentation, Reilly Associates — the official scoring reference. <https://www.reillyassociates.net/>
