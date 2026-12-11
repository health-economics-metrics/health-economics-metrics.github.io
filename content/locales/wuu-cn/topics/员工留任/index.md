# 员工留任

员工留任经济学量化人员流动让卫生系统花几化——招聘、入职、补空——因此也量化减轻行政倦怠个软件值几化。重复行政数据任务造成个倦怠，是 NHS 里员工流动搭病假个主要驱动因素。

## 为啥重要

临床人员离职辰光，信托要付三趟：招替代（广告、中介费、面试）、带新人入职（几个月效率偏低、督导），以及中间补空——通常用中介或临时人员，费率是 Agenda for Change 在编费率个2–3倍（参见[可避免个外包成本](../可避免个外包成本/)搭[硬性现金释放节省](../硬性现金释放节省/)）。因为流动成本是真金白银，留任改善是少数财务总监好入账个人力收益。行政摩擦一直是临床倦怠最常被点名个驱动因素之一，使伊成为软件解决得了个成本。

## 数学

```
Cost per leaver = recruitment cost + onboarding/productivity-ramp cost
                + vacancy cover premium × vacancy duration

Annual turnover cost = headcount × turnover rate × cost per leaver

Value of software  = headcount × Δturnover rate × cost per leaver
                   + sickness-absence reduction × cover cost/day
```

因果链有两个估计环节——软件 → 倦怠/摩擦，倦怠 → 流动——所以两个侪要有证据（前后员工调查；已发表个倦怠—流失关联），声称个 Δ 要保守。

## 实例

一家信托雇1,200个护士；每年流动率11%。每个离职者成本：

```
Recruitment ≈ £4,500;  onboarding/ramp ≈ £6,000
Vacancy cover: 4 months × 0.6 WTE covered by agency premium ≈ £8,000
Total ≈ £18,500 per leaver
Baseline turnover cost = 1,200 × 0.11 × 18,500 ≈ £2.44M/year
```

减轻记录负担个软件（自动填评估、单点登录、口述）合理地让流动率降1个百分点：

```
Value = 1,200 × 0.01 × 18,500 = £222,000/year cash-relevant
```

有员工调查摩擦分数支撑个1个点主张可信；4个点个主张勿可信。对 Δ流动率跑[龙卷风图](../敏感性分析/)：伊主导模型里一切别个物事。

## 搭软件工程个关系

工程留任算术一模一样、记录得更差：替换一个资深工程师要花6–12个月满载薪水（招聘、上手、丢脱个上下文），所以一个200人、流失率15%个组织每年为流失烧脱几百万。开发者体验投资（[SPACE 搭 DevEx](../space-搭-devex/)）是护士记录负担减轻个直接对应——也应该同样论证：量过个摩擦分数、对流失个适度声称效果、自家财务数据里个每离职者成本。卫生经济学要抄个规矩是*老实给离职者算成本*，勿要争人“到底”阿会为工具离职。

## 常见个坑

- **拿全部流动变化归功于自家干预**——劳动力市场对流动个影响远大过软件；用对照组，至少做行业趋势调整。
- **重复计算**：留任节省搭中介支出节省重叠（补空*就是*中介支出）；要对账。
- **勿管滞后**：倦怠驱动个流失对摩擦变化个反应要1–2年，勿是下个季度。

## 来源

- NHS England, reducing agency spend. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Staff Survey (burnout and intention-to-leave data). <https://www.nhsstaffsurveys.com/>
