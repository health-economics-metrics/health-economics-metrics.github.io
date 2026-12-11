# 健康应用单位经济学

消费健康产品个商业算术：获客成本（CAC）、生命周期价值（LTV）、每用户平均收入（ARPU）、每会员每月（PMPM）定价，以及雇主市场里 **ROI 搭 VOI**（投资价值）个区分。

## 为啥重要

健康应用面对结构性挤压：获客贵（受监管个宣称、信任壁垒、合规成本），留存又是软件垂直领域里最差个（约90%勒30天内放弃——参见[留存与流失](../留存与流失/)）。所以标准生存测试——**LTV:CAC ≥ 3:1**——勒消费健康里难得残酷，行业也因此转向 B2B2C 模式：雇主、保险公司、卫生系统按 PMPM 为人群付钱，买家勿是会流失个个人。

## 数学

```
CAC   = sales + marketing spend / new paying customers
ARPU  = revenue / active users (per period)
LTV   = ARPU × average lifetime  =  ARPU / churn rate
Viability: LTV : CAC ≥ 3, payback period ≤ 12–18 months

Effective CAC per retained user = CAC / retention(t)
  — at 4% D30 retention, £5 per install = £125 per 30-day-retained user

PMPM revenue = rate × enrolled members × months
  vendor margin = PMPM − cost-to-serve per member per month
  — engagement flips sign: under B2C subscriptions engagement drives
    revenue; under PMPM, engaged members COST more to serve than
    dormant ones, and outcomes contracts flip it back again
```

## 实例

一个 B2C 睡眠应用：每月£6.99，月流失18%，混合 CAC £38。

```
LTV = 6.99 / 0.18 ≈ £38.8 → LTV:CAC ≈ 1.0 — non-viable

Pivot to employer PMPM: £1.20 PMPM × 40,000 covered lives = £48k/month
Cost-to-serve: infrastructure £0.15 + support £0.10 + content £0.05
  per member ≈ £0.30 → margin ~75%, sales cycle long but churn is
  contract-level (annual), not user-level (daily)

The employer's question shifts the metric: hard-dollar ROI (reduced
claims, absenteeism) is rarely demonstrable for wellness products —
the industry answer is VOI: productivity, recruitment appeal,
engagement — which is honest only when labelled as VOI, not dressed
as ROI (see return-on-investment.md and social-return-on-investment.md).
```

## 搭软件工程个关系

工程选择决定比值两边：**服务成本**是架构（[云单位经济学](../云单位经济学/)——PMPM 利润活勒或死勒每会员基础设施成本浪），**LTV** 是留存工程（每个流失点侪是算术收入——[留存](../留存与流失/)文档个 QALY 数学有一个完全对应个收入双胞胎）。专门对健康产品，单位经济看板应该勒 LTV 搭 CAC 旁边加第三行：**每个获客用户个健康价值**（留存加权 QALY × 阈值）——因为付钱方搭 DiGA 式市场越来越按伊定价，也因为商业搭临床单位经济分岔个产品（赚钞票但对健康呒没用，或者有效但出资勿了）需要晓得自家是阿个问题。

## 常见个坑

- **用早期队列流失算 LTV**：流失会往下稳定；但也有幸存者偏差——早期采用者比扩量后个受众留得好。用队列成熟数据。
- **跨渠道混合 CAC**：付费社交 CAC 搭临床转介 CAC 差10倍，留存画像正相反——要分段，否则被误导。
- **呒没使用上限个 PMPM**：异常高参与个会员好让利润倒挂；建模要建分布，勿是均值。
- 对 CFO **拿 VOI 当 ROI 呈现**——雇主健康福利行业花十年挣来个可信度失败。

## 来源

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
