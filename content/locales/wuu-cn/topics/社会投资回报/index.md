# 社会投资回报（SROI）

SROI 拿 [ROI](../投资回报率/) 扩展到市场勿定价个结局——幸福感、社会联结、环境影响——对*所有*受影响个利益相关者用财务代理值货币化。

## 为啥重要

卫生搭社区干预产出个好多物事从来勿进预算科目：孤独减少、照护者喘口气、就业增加、尊严。SROI 由国际社会价值组织（Social Value International）个七项原则指导（让利益相关者参与、给要紧个物事估价、勿夸大主张、透明、核验……），产出像“每投入£1产生£3.20社会价值”这样个陈述。英国公共采购个社会价值要求让 SROI 式证据有了商业意义：公共合同（包括 NHS）投标，展示得出社会价值就加分。

## 数学

```
SROI ratio = PV(monetized social outcomes) / PV(investment)

For each outcome:
  value = quantity × financial proxy × attribution × (1 − deadweight) × (1 − displacement)

deadweight   = would have happened anyway
attribution  = share caused by others
displacement = benefit moved from elsewhere rather than created
drop-off     = decay of the outcome over years
```

调整因子是方法个诚信所在：呒没伊拉，SROI 就是带货币符号个虚构。

## 实例

一个拿孤独老人搭志愿者连起来个陪伴应用；项目成本每年£200,000；1,500对活跃组合。

```
Outcome: reduced loneliness for 1,500 people
  proxy: wellbeing valuation of "relief from loneliness" ≈ £1,800/person/yr
  deadweight 25% (some would have found connection anyway)
  attribution 80% (some credit to other services)

Value = 1,500 × 1,800 × 0.80 × 0.75 = £1,620,000

Outcome: reduced GP visits, 1,500 × 1.2 visits × £42 = £75,600 (payer-real)

SROI = (1,620,000 + 75,600) / 200,000 ≈ 8.5 : 1
```

注意比值里96%是代理估值个幸福感、4%是真金白银。搿是正当个 SROI——但必须当社会价值呈现，绝勿能让人以为£1.7M好入账。

## 搭软件工程个关系

对受益人勒买单团队以外个工程工作，SROI 是老实框架：开源维护、无障碍改进、别个团队使用个平台工作、开发者社区投入。可搬个做法：识别所有利益相关者，用写明个代理值货币化，打无谓损失/归因折扣（搿个 OSS 修复本来阿会发生？收益里几化是侬个工作、几化是生态个？）。*对自家个影响主张打折扣*个规矩，正是区分 SROI 搭营销数字个物事。

## 常见个坑

- **挑代理值**：选能寻到个最慷慨个幸福感估值。
- **跳过无谓损失/归因**——最常见个虚胀，常常拿比值翻倍。
- **跨研究比比值**：SROI 比值对方法敏感；只勒一致框架内比。
- 对预算掌管者**拿社会价值当可变现节省**摆出来。

## 来源

- Social Value International, Guide to SROI. <https://www.socialvalueint.org/guide-to-sroi>
- UK Government guide to SROI. <https://www.gov.uk/government/publications/a-guide-to-social-return-on-investment>
