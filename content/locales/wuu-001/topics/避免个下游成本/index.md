# 避免个下游成本

避免个下游成本（成本抵扣）是靠更早或更好个行动防住个将来治疗开支，扣脱干预自家成本。抵扣是干预成为*占优*——更便宜*又*更好——个机制，也是卫生经济学里最常被重复计算、过度声称个一行。

## 为啥重要

几乎每个数字健康价值主张侪带抵扣主张：“阿拉个应用防止入院”“阿拉个告警防止恶化”“阿拉个平台避免重复检查”。抵扣是真个辰光，经济学大改样（参见 [ICER](../增量成本效果比/) 实例，£600k抵扣撑起案子）。付钱方晓得搿点——所以抵扣主张勒任何评估里受最严审查。下头个可信度规则就是区分可出资模型搭营销个物事。

## 数学

```
Net cost = intervention cost − Σ offsets

A valid offset must be:
  Attributable — causally linked to the intervention (comparator evidence)
  Marginal     — the money actually stops being spent, at marginal not
                 average cost (see marginal-vs-average-cost.md)
  Probability- — weighted by P(the downstream event would have occurred)
  weighted
  Discounted   — future avoided costs at present value
  Unique       — counted once, in one benefit line
```

## 实例

“搿个迁移风险主张，做对个版本”：一个给5,000个术后病人个伤口监测应用声称避免感染相关再入院。

```
Baseline readmission for infection: 4.0% ; with app (RCT): 3.1%
Attributable events avoided = 5,000 × 0.009 = 45/year
Cost per readmission spell (marginal, this trust): £3,200
Offset = 45 × 3,200 = £144,000/year
App cost = 5,000 × £20 = £100,000/year
Net cost = −£44,000 → genuinely cost-saving, with:
  attribution from an RCT ✓  marginal costing ✓  probability from trial data ✓
```

建立勒“再入院平均花£5,800，阿拉能防好多”浪个同一主张，四个考验侪过勿了，活该被拒。

## 搭软件工程个关系

“搿次迁移避免将来重写”是抵扣主张，卫生经济学规则让伊老实：

- **反事实成本**：重写实际要花几化，哪能取证？
- **概率**：搿个将来可能性几化大？（勿是100%——产品会砍脱、优先级会变。）
- **贴现**：第4年避免个重写按3.5–10%贴现，远勿值面值。
- **唯一性**：勿要勒技术债行搭留任行里再声称同一个避免个重写。

`抵扣价值 = P(将来事件) × 反事实成本 × 贴现因子`——勒提案里写下搿一行，看估计变成可辩论个，搿正是要义。

## 常见个坑

- **重复计算**——同一个避免个入院既当抵扣、又当床日、又当带成本个 QALY。
- 固定成本照样延续个事件用**平均成本抵扣**。
- 对只是可能个下游事件**默默当100%概率**。
- **别个预算个抵扣**当成被要求付钱个付费方个节省——参见[分析视角](../分析视角/)。

## 来源

- York Health Economics Consortium glossary: cost offset. <https://yhec.co.uk/glossary/cost-offset/>
- Cohen JT, Neumann PJ, Weinstein MC. NEJM 2008 (offsets rarely exceed costs). <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
