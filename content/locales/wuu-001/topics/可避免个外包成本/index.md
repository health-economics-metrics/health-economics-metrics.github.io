# 可避免个外包成本

当信托用内部产能达勿到目标，就按溢价买产能：给自家员工周末加班费，或者拿手术外包给私营提供方。释放产能个软件个经济价值包括**搿些溢价工作个可避免成本**。

## 为啥重要

勒择期恢复压力下，信托经常付私营部门现货价（常常是 NHS 方案价个1.2–1.5倍），或者给自家顾问周末名单付溢价个等候名单专项费率。跟普通产能主张勿同，避免外包是**释放现金**个：给私营提供方个发票真个勿会开。所以伊是提高内部吞吐个软件好拿到个最强收益项之一——也是最容易取证个之一，因为外包支出本来就是看得见个预算科目。

## 数学

```
Avoidable outsourcing cost = activity moved in-house × (outsourced unit price
                             − internal marginal cost per case)

Internal marginal cost: consumables + variable staffing for the extra activity
— the fixed estate is already paid for (see marginal-vs-average-cost.md).
```

主张需要释放个内部产能实际吸收活动：手术台时段、床位搭人员侪要到位（约束支配——还是约束理论）。

## 实例

一家信托每年外包800台白内障手术，每台£900：外部支出每年£720,000，方案价约£750。

手术排程软件（名单优化、取消后补位、周转时间跟踪）提高内部手术台利用率，足以收回500台：

```
Internal marginal cost per case ≈ £350 (consumables + sessional staffing)
Saving = 500 × (900 − 350) = £275,000/year — cash-releasing
Remaining outsourcing: 300 × £900 = £270,000 (was £720,000)
```

软件成本每年£90,000 → 净额 ≈ **每年+£185,000可入账现金**，再加把工作留勒内部个质量搭培训收益。

## 搭软件工程个关系

直接对应是**外包人员搭咨询溢价**：内部工程产能完勿成承诺辰光，组织按满载内部费率个1.5–3倍买外部产能。提高内部吞吐个平台搭生产力投资，应该照上头声称避免个外包支出——外部日费率扣脱内部边际成本，乘收回个工作量——因为伊是开发者生产力商业论证里少数真正释放现金个一行。同样个告诫适用：内部产能必须实际存在并排到收回个工作浪，否则主张是虚构。

## 常见个坑

- **呒没完整产能链就声称收回**——医生腾出来但呒没手术台时段（或者工程师腾出来但呒没产品管理带宽），啥也收勿回。
- **拿外包价搭内部平均成本比**而勿是边际成本——奇怪得很，反而低估节省；固定成本两边侪照付。
- **质量/复杂度勿对称**：外包个常常是简单病例；收回会改变内部病例组合搭单位成本。

## 来源

- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
