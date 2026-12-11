# 人力资本法与摩擦成本法

搿是疾病成本搭成本效益研究里给损失生产力——因病、残疾或死亡——估价个两种竞争方法。人力资本法（HCA）按工资率给整个缺勤期间一切损失产出估价；摩擦成本法（FCM）只按雇主实际恢复生产需要个较短期间估价。选阿一个，间接成本估计会相差两倍甚至更多。

## 为啥重要

间接（生产力）成本是卫生经济学里争议最大个项目之一，正是因为两种标准方法分歧太大。HCA 认为缺勤个每一天侪是经济真个损失一天产出，按全额工资算全部时长——死亡或永久残疾则算剩余工作年限。FCM 认为勒有失业搭劳动力市场闲置个经济里，只要雇主培训了替工或者重新分配工作，长期缺勤大部分并勿减少国民产出；只有“摩擦期”——恢复原有生产水平需要个辰光——才是真实损失。所以 FCM 得出个间接成本系统性地低于 HCA、更保守，两者勿是可以互换个脚注：伊拉是关于“损失生产力”意思是啥个两种经济理论。搿也是为啥 [NICE 参考案例](../卫生技术评估/)默认排除生产力成本，要报也只作为单独个社会视角敏感性分析，勿混进参考案例 ICER——参见[分析视角](../分析视角/)。

## 数学

```
Human Capital Approach:
HCA_cost = daily_wage × days_lost

Friction Cost Method (simplified, capped-at-friction-period form):
FCM_cost = daily_wage × min(days_lost, friction_period_days)

friction_period_days = country/sector-specific estimate of time-to-restore
                        production (historically ~85 days in Dutch iMTA
                        costing guidance; varies by country and is
                        periodically re-estimated)
```

两种方法个全部分歧侪勒 `min()` 里：HCA 从来勿给 `days_lost` 封顶，成本随整个缺勤期一路涨；FCM 拿计算天数封顶勒摩擦期，勿管实际缺勤多长。

## 实例

一个员工缺勤 `days_lost = 180` 天，`daily_wage = £150`。

**人力资本法**：

```
HCA_cost = 150 × 180 = £27,000
```

**摩擦成本法**，摩擦期 `friction_period_days = 85`（荷兰 iMTA 历史基准，按指南定期重估）：

```
FCM_cost = 150 × min(180, 85) = 150 × 85 = £12,750
```

对*同一段*缺勤，FCM 个£12,750还勿到 HCA £27,000个一半——单单方法个选择就让疾病成本案例大有两样，其他假设还呒没碰呢。

## 搭软件工程个关系

搿直接对应团队哪能给工程师离职估价：

- **HCA 式流失成本**：按岗位空缺期间离职工程师个全薪估损失。搿是大多数流失成本模型个朴素版，高估损失个道理搭 HCA 高估生产力损失一样——假定空出来个产能本来全程满效，呒没别个东西吸收松弛。参见[员工留任](../员工留任/)，伊量化本方法所输入个招聘/入职/补空链条。
- **FCM 式流失成本**：只按实际补人搭上手个时间估损失——工程版“摩擦期”。作为商业论证数字更站得住，就像 FCM 勒疾病成本研究里更保守。
- 底层规矩搭[机会成本](../机会成本/)一样：按真正损失脱个物事给被挤脱资源估价，勿是用标题时长乘费率。

## 常见个坑

- **一个分析里混用 HCA 搭 FCM，或者只报一个又勿披露选择。** 同样个缺勤数据，方法勿同，报出来个成本能差2倍以浪；选择必须写明，勿好埋脱。
- **社会视角案子用 HCA 却勿标成敏感性分析。** NICE 参考案例明确排除生产力成本；社会视角个 HCA 估计应该放勒情景分析，勿是标题 ICER。
- **勿加调整就拿两种方法套到无偿或非市场工作（例如照护）浪。** 两者侪假定工资率可以代表价值，对呒没市场工资个工作并勿好直接搬。

## 来源

- Koopmanschap MA, Rutten FFH, van Ineveld BM, van Roijen L. "The friction cost method for measuring indirect costs of disease." Journal of Health Economics 1995;14(2):171-89.
- Drummond MF, Sculpher MJ, Claxton K, Stoddart GL, Torrance GW. "Methods for the Economic Evaluation of Health Care Programmes." 4th ed. Oxford University Press — topic on productivity costs.
- NICE health technology evaluations manual (PMG36) — reference-case perspective and optional societal-perspective guidance. <https://www.nice.org.uk/process/pmg36>
