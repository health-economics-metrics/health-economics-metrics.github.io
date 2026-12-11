# 成本效益分析（CBA）

CBA 拿成本*搭*结局侪换成钞票。伊是唯一好回答“到底值勿值得做？”个分析类型——勿只是“阿里个方案最好？”——因为货币化收益好直接搭成本比。

## 为啥重要

CBA 是英国财政部 **Green Book** 给所有公共支出评估定个标准，结局好货币化辰光也包括卫生。[CEA](../成本效果分析/)/[CUA](../成本效用分析/) 停勒“每单位健康个成本”，CBA 给健康本身定价（QALY × 阈值价值），连别个一切——辰光、出行、碳——一道，报一个净数字。每一份完整个 NHS 数字化商业论证侪有一个 CBA 形状个经济案例。

## 数学

```
NPV (net present social value) = Σ_t [ (Benefits_t − Costs_t) / (1 + r)^t ]
BCR (benefit-cost ratio)       = PV(benefits) / PV(costs)

Adopt if NPV > 0 (equivalently BCR > 1); rank by NPV, not BCR.
r = 3.5% (Green Book social time preference rate)
```

健康效果好按 QALY × λ 货币化进入（参见[支付意愿阈值](../支付意愿阈值/)）。Green Book 还强制**乐观偏差调整**——按基于证据个百分比上调成本估计、下调收益，因为评估系统性地偏乐观。

## 实例

一套电子转诊系统，5年范围，3.5%贴现：

```
Costs:    build £1.2M (year 0), run £300k/yr (years 1–5)
Benefits: admin savings £250k/yr, avoided duplicate diagnostics £280k/yr,
          patient time saved 40,000 hrs/yr × £15 = £600k/yr → £1,130k/yr

PV costs    = 1,200k + 300k × 4.515 (annuity factor) = £2,555k
PV benefits = 1,130k × 4.515                          = £5,102k

NPV = 5,102 − 2,555 = +£2,547k     BCR = 2.0
```

套 Green Book 乐观偏差（譬如建设成本 +40%、收益 −20%）：PV 成本 ≈ £3,035k，PV 收益 ≈ £4,082k，NPV ≈ **+£1,047k**——还是正个，调整个用意正在于此：案子应该扛得过自家个乐观。

## 搭软件工程个关系

工程商业论证是非正式 CBA。值得偷个 Green Book 升级：

- **乐观偏差作为标准上调**——工程师低估迁移成本，稳定得像部委低估基建成本；套一个写明个上调，勿要假装搿趟勿一样。
- **主要收益要么老实货币化、要么干脆勿货币化**——病人/用户辰光按站得住个费率货币化；“品牌价值”勿行。
- **NPV 排得出、BCR 排勿出**：BCR 5 个小项目，可能还勿如 BCR 1.6 个大项目要紧。

## 常见个坑

- **拿勿可货币化个物事货币化**来虚增收益（士气、“战略一致”）——按[成本后果分析](../成本后果分析/)保持定性。
- **拿转移支付算收益**：公共机构之间挪钞票，勒社会[视角](../分析视角/)下净额为零。
- **呒没反事实**：收益是对照“最小行动”方案量个，勿是对照零。

## 来源

- HM Treasury, The Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
- Green Book discounting guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
