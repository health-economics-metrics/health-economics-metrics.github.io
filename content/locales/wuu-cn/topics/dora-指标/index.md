# DORA 指标

DORA（DevOps Research and Assessment）指标是软件交付表现个四个度量——部署频率、变更前置时间、变更失败率、失败部署恢复时间——外加可靠性作为第五个。伊是业内验证最充分个交付基准，每一个侪有直接个卫生经济学读法。

## 为啥重要

DORA 十年研究把搿些指标搭组织绩效挂钩。2024年报告个分群：**精英**团队按需部署（一天多次）、从提交到生产勿到一天、约5%变更失败、一小时内恢复；**低**绩效者每月或更少部署一次、要几个月、约40%变更失败、几周才恢复。对卫生系统，搿些勿是 IT 虚荣数字：伊拉决定临床价值几快到病人手里，每次变更带几化风险。

## 数学

```
Deployment frequency    = production deployments / time
Lead time for changes   = t(deploy) − t(commit), median
Change failure rate     = failed changes / total changes × 100
Recovery time (MTTR)    = t(restored) − t(failure), median
Reliability             = SLO attainment (availability, latency, correctness)
```

卫生经济学翻译：

```
Lead time     → cost-of-delay.md: weeks in the pipeline × CoD (£ or QALYs/week)
Failure rate  → adverse-event rate of software change: CFR × cost per incident
Recovery time → downtime harm: MTTR × (lost clinical activity + safety exposure)/hr
Reliability   → benefit discount: a service at 99% availability delivers ≈ 0.99
                of its modelled benefit — the software analogue of adherence
```

## 实例

一家信托个病人流软件团队，交付工程投资前后：

```
                    Before      After
Deploys             monthly     weekly
Lead time           6 weeks     4 days
CFR                 25%         8%
MTTR                2 days      2 hours
```

团队每年发布约30项改进，每项平均价值每周£4,000（[CoD](../延误成本/)）。前置时间缩短约5.4周，让每项改进个收益流提前：30 × 5.4 × 4,000 ≈ **每年£648,000**个价值早到。CFR 改善：30 × (0.25 − 0.08) = 每年少约5次失败变更 × 平均事故成本£15,000（临床系统停机、补救）= **每年£76,500**。交付投资用搭任何临床干预一样个货币估价。

## 搭软件工程个关系

搿*就是*软件一侧——值得点出个联系是反向映射：DORA 指标是医院运营指标换了身衣裳。前置时间 ↔ [转诊到治疗](../转诊到治疗/)；变更失败率 ↔ [再入院率](../再入院率/)（弹回来个工作）；MTTR ↔ 急救响应；部署频率 ↔ 门诊吞吐。两者侪是安全约束下个排队系统，改进方法双向搬得通。还要注意 DORA 2025个 AI 发现：AI 采用现在相关更高吞吐但*更差*稳定性——一个带疗效搭副作用个干预，要求个正是本仓库教个净收益分析（参见 [AI 开发者生产力](../ai-开发者生产力/)）。

## 常见个坑

- **指标做手脚**：空发布灌水部署数；热修复勿算失败压低 CFR。像 HTA 定义终点那样精确定义事件。
- **跨团队排行榜**：DORA 分群比较个是实践，勿是风险画像勿同个团队；临床系统团队勒“高”档可能最优，“精英”反而鲁莽。
- **优化单一指标**：呒没 CFR/可靠性个速度就是吞吐—不稳定权衡——四个总归一道报（伊拉是一张[成本后果表](../成本后果分析/)，勿是一个分数）。

## 来源

- DORA research and reports. <https://dora.dev/>
- 2024 DORA benchmarks summary. <https://octopus.com/devops/metrics/dora-metrics/>
- DORA 2025 State of AI-assisted Software Development. <https://dora.dev/dora-report-2025/>
