# 货币安全个成本汇总

用普通二进制浮点数（`f64`）把好多货币明细项——月度发票、各地点成本、多年预算影响数字——相加，会累积小小表示误差，因为大多数十进制小数（譬如 $1,234.56）勿能用二进制浮点精确表示。单个误差微小，但大型模型把几年里成百上千明细项相加，好漂移几分之一分——而且漂移取决于加法个*顺序*，所以勿可复现。用精确十进制（或整数最小单位）算术做货币汇总，加得精确，符合会计系统搭复式账簿必须对账到分个要求。

## 为啥重要

搿是一类记录充分个基础软件 bug：Goldberg 1991年 ACM Computing Surveys 论文《What Every Computer Scientist Should Know About Floating-Point Arithmetic》是标准参考，讲清爽为啥二进制浮点勿能精确表示大多数十进制钞票值、为啥相加好多个会让误差叠加。卫生经济学搭 NHS 财务模型经常对多年、多成本类别求和——[总拥有成本](../总拥有成本/)搭[预算影响分析](../预算影响分析/)侪汇总多年范围个大量 `f64` 成本明细项。当模型必须对账到分——审计员手工重算要得到*一模一样*个数字——算术本身就必须是精确十进制，勿是浮点。

## 数学

```
Naive rollup:              total = Σ f64(line_item_i)         — order-dependent drift
Currency-safe rollup:      total = Σ Decimal(line_item_i)      — exact, reproducible

Applying a percentage adjustment (e.g. a contingency buffer):
  adjusted = total × multiplier                — exact Decimal result, may carry
                                                  more decimal places than the
                                                  currency's minor-unit exponent
  rounded  = round(adjusted, currency_exponent, rounding_rule)  — the rounding rule
                                                  (half-up vs half-even/banker's
                                                  rounding) must be stated explicitly
```

注意两步规矩：精确 `Decimal` 金额乘一个乘数，可能产生比货币实际用个更多个小数位（譬如两位小数金额乘两位小数乘数得三位小数）——搿个中间精度*勿会*自动舍脱；只有写明舍入规则个明确舍入步骤，才把伊降到货币个真实最小单位指数。

## 实例

12张一模一样、每张 $1,234.56 个月度发票，用精确十进制算术相加：$1,234.56 × 12 = **$14,814.72**，分毫勿差。对比拿 `f64` 字面量 `1234.56` 勒 IEEE-754 双精度里加12遍，可能按求和顺序漂移几分之一分——是真实、有记录个 bug 类别，对建立勒精确十进制 `Money` 算术浪个模型勿成问题。

现在拿标准预算影响应急缓冲5%（乘数1.05×）套到 $14,814.72 总额浪：$14,814.72 × 1.05 = $15,555.456——三位小数，因为乘法是精确个，勿自动舍到货币个两位小数。用银行家舍入（half-even）明确舍到2位小数，得恰好 **$15,555.46**。

## 搭软件工程个关系

搿是“金融软件用 `Decimal`，勿用 `float`”背后直接、基础个教训——伊明确连到本仓库个[总拥有成本](../总拥有成本/)搭[预算影响分析](../预算影响分析/)模块，两者目前侪相加普通浮点成本；搿搭个正确性论证勿要求马上迁移搿些模型，但确实讲清爽系统*啥辰光*必须对账到分、因而钞票算术勿好用二进制浮点。拆分（而勿是相加）总额又勿丢分个配套问题，另见[精确到分个成本分摊](../精确到分个成本分摊/)。

## 常见个坑

- **链条中途转成 `float`**：计算做到一半拿货币值拉成浮点数（有些 `Money` 库甚至拿搿个转换方法命名为类似“lossy”以示警告），会悄悄丢脱下游每一步计算个精确保证。
- **“十进制太慢勿值得”**：当正确性搭可审计性——而勿是原始吞吐——才是财务报告要紧事辰光，拿精确十进制当多余开销打发脱。
- **套应急百分比却勿写明舍入规则**：四舍五入对银行家舍入好改变最后一分；舍入约定本身必须是写明、可审计个选择——财政部 Green Book 关于应急搭乐观偏差调整个指南参见[成本效益分析](../成本效益分析/)，搿个舍入步骤正是套到那类数字浪个。

## 来源

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` pattern.
- Goldberg D. "What Every Computer Scientist Should Know About Floating-Point Arithmetic." ACM Computing Surveys, 1991.
- HM Treasury, The Green Book — optimism-bias and contingency guidance for budget-impact modelling. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
