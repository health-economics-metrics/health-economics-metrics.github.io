# 节省床日

一个床日是一个病人占一张医院床一天。“节省床日”——通过提早出院、避免入院或虚拟病房——是 NHS 数字化商业论证个主力收益，也是最常被高估个。

## 为啥重要

床位是急性照护个硬约束：床满了，择期手术取消、救护车排队、急诊室积压。腾出床日个干预因此带来真实价值——但价值*阿里一种*完全看腾出个床后来哪能。财务总监已经学会大幅打折天真个床日主张；拿搿笔算术算对是可信度考试。

## 数学

```
Bed days saved = patients affected × Δ length of stay (or admissions avoided × avg LOS)

Value depends on the use of the freed capacity:
  refilled with elective activity → value = activity income or waiting-list benefit
  ward closed / flexed down      → value = staffing + running cost released (cash)
  absorbed as slack              → value ≈ marginal (hotel) cost only, £50–£150/day
```

急性床日个平均全额分摊成本常引用£400以浪（全国成本归集历史浪超额床日约£350）——但参见[边际成本对平均成本](../边际成本对平均成本/)：平均数几乎从来勿是节省额。

## 实例

远程监测“虚拟病房”让每年600个病人提早2天回家：节省1,200个床日。

- **天真主张**：1,200 × £400 = £480,000。除非关脱一个病区，否则错。
- **老实主张**：信托用择期骨科病人填床。1,200床日 ÷ 平均住3天 = 多400个择期住院，按活动付费每个收入约£6,000 = **£2.4M额外获资活动**（扣脱治疗搿些病人个边际成本），*再加* 400个病人离开等候名单。虚拟病房运行成本（£350,000）从中抵扣。

*重新利用*个腾出产能常常比天真现金主张更值钱——但是另一种价值，必须照实标注（[释放现金与不释放现金](../释放现金与不释放现金个节省/)）。

## 搭软件工程个关系

“节省服务器日”行为一模一样。停用常开环境只有实例终止或预留到期才释放现金；吸收回资源池个产能只值伊个边际成本（承诺支出浪约0）。平行个规矩：每一项声称个节省侪点名*机制*——终止、用有价值工作回填，还是蒸发。缩短住院时长个软件（出院协调、远程监测、诊断周转）应该三种情景侪建模，让信托按病区选。

## 常见个坑

- 对边际产能**按平均成本估价**——经典错误。
- **重复计算**：同一张腾出个床既算节省床日、又算避免入院、又算等候名单缩短。
- **假定省下个是贵个日子**：住院末尾省下个是最便宜（低敏锐度）个日子。

## 来源

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- Economics by Design, NHS cost calculator. <https://economicsbydesign.com/tools/nhs-cost-calculator/>
