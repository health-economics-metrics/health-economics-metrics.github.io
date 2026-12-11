# 预算影响分析（BIA）

BIA 估计采用一项干预对特定付钱方未来1–5年**预算**有啥影响。伊回答*付得起伐*；成本效果回答*值伐*。一项技术可以价值极好却付勿起——或者付得起却价值差。认真个评估两样侪要。

## 为啥重要

财务总监个问题从来勿是“ICER 几化？”——是“搿个对明年预算有啥影响？”ISPOR 优良实践指南（领域标准）规定：付钱方自家视角、1–5年范围、*勿贴现*个年现金流、现实个采用曲线、情景（勿是概率）勿确定性。NICE 要求成本效果之外提供预算影响信息；勒英格兰全国预算影响超过每年约£20M 个产品，勿管 ICER 几化侪会触发商业谈判。

## 数学

```
BI_year_t = Cost_scenario_with_new(t) − Cost_scenario_current(t)

Cost_scenario(t) = Σ over patient groups:
   eligible population(t) × uptake(t) × net cost per patient(t)

net cost per patient = intervention cost − displaced care cost + induced care cost
```

关键建模选择：合格人群增长、采用曲线（采用从来勿是一下子个）、新方案替代脱啥，以及伊*诱发*个需求（获取更方便 → 用户更多）。

## 实例

一个覆盖200万人个付钱方考虑一个每病人每年£300个数字疗法；1.5%成员合格（30,000）；3年采用率 20% → 40% → 60%；每个用户替代每年£120个别个照护。

```
Net cost per user = 300 − 120 = £180

Year 1: 30,000 × 0.20 × 180 = £1.08M
Year 2: 30,000 × 0.40 × 180 = £2.16M
Year 3: 30,000 × 0.60 × 180 = £3.24M
```

哪怕产品个 ICER 是出色个£8,000/QALY，付钱方到第3年也要寻出£3.24M个*新钱*——替代脱个£120摊薄勒别个预算科目里，勿会作为现金释放出来（参见[释放现金与不释放现金](../释放现金与不释放现金个节省/)）。所以单位价值搭付得起是两道分开个关。

## 搭软件工程个关系

BIA 正是面向 CFO、搭每席位 ROI 主张互补个物事：“对每个开发者划算，但今年阿付得起全组织推开？”要建模许可档位、采用 S 曲线、只有老合同真个终止才释放现金个被替代工具开支，以及诱发用量（CI 更便宜 → CI 跑得更多）。勒 ROI 旁边附一张3年预算影响表，才让企业工具提案勒财务眼里可信。拿公布个预算影响总额按地点、队列或财年拆分——并让各部分精确对上公布数字——正是[精确到分个成本分摊](../精确到分个成本分摊/)；一开始拿喂进总额个好多明细项加起来，是[货币安全个成本汇总](../货币安全个成本汇总/)。

## 常见个坑

- **瞬间采用个幻想**：第1年影响按稳态采用率算。
- 替代成本是分散产能辰光**当现金算**。
- **勿管诱发需求**——获取改善会提高合格人群个使用量。
- **混淆 BIA 搭 CEA 个范围/贴现**：BIA 按设计就是短期、勿贴现、付钱方专属。

## 来源

- Sullivan SD, et al. ISPOR BIA Good Practice II Task Force. Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
- ISPOR good practices: budget impact analysis. <https://www.ispor.org/heor-resources/good-practices/article/principles-of-good-practice-for-budget-impact-analysis-ii>
