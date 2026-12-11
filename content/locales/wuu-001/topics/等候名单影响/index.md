# 等候名单影响

等候名单影响拿省下个临床产能换算成从等候名单移出（或更快通过）个病人。拿省下个小时变成额外门诊号源，直接缩小信托个等候名单——是向卫生系统展示腾出产能*用来做啥*最实在个办法。

## 为啥重要

择期等候名单是 NHS 疫情后个标志性难题（伊个规模是全国政治指标），每家信托侪对着伊开展择期恢复计划。商业论证讲“节省2,000个护士小时”是抽象个；讲“新增4,000个预约号源、接诊3,800个等候病人、专科名单缩短9%”，是首席运营官好拿去给董事会个故事。等候名单影响是[不释放现金个产能](../释放现金与不释放现金个节省/)天然个*记账单位*。

## 数学

```
Extra slots        = hours released / slot duration × utilization
Patients seen      = extra slots × (1 − DNA rate)
List reduction     = patients seen − induced new demand
Waiting-time gain  = queueing improvement from higher service rate
                     (for stable queues, cutting the backlog N by ΔN at
                     service rate μ pulls everyone forward ~ΔN/μ)
```

等候缩短个健康价值：病人勒较低个治疗前效用状态里少过几周——[转诊到治疗](../转诊到治疗/)里个 QALY 算术。

## 实例

环境记录软件让20个门诊护士每人每天省45分钟。按250天：20 × 0.75 × 250 = 每年3,750小时。

```
Slots (30 min, 85% usable) = 3,750 / 0.5 × 0.85 = 6,375 slots
Patients seen (7% DNA)     = 6,375 × 0.93       ≈ 5,929/year
```

对一个名单12,000人、每年24,000个需求匹配预约产能个专科，约5,900个额外预约让平均等候缩短大约四分之一——勿招人就让信托实质性地接近18周标准。按每次就诊约£160方案价值，活动值约每年£949,000（参见[全国价目表与单位成本](../全国价目表与单位成本/)）——但要先摆*等候名单*框架；系统就是按搿个管理个。

## 搭软件工程个关系

等候名单就是积压任务，积压消化经济学双向搬得通。从卫生到软件：积压减少要按*用户*等价值几长估价，勿是按关脱几项（每个排队项个[延误成本](../延误成本/)）。从软件到卫生：Little 定律讲，只有服务率超过到达率名单才缩短——产能增益被上升个转诊吸收，等候就勿变，所以到达也要建模。两个领域侪应该按严重度加权价值排优先级（临床紧急类别 ↔ [严重度修正](../qaly-缺口与严重度修正/)），勿是先到先得。

## 常见个坑

- **号源 ≠ 病人**：忘脱爽约率搭释放辰光里勿好用个零碎。
- **诱导需求**：看得见个额外产能吸引转诊；名单净影响小于毛影响。
- **声称现金**：等候名单影响是产能价值；现金主张（避免积压工作外包）是另一行——参见[可避免个外包成本](../可避免个外包成本/)。

## 来源

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
