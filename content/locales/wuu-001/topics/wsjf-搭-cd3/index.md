# WSJF 搭 CD3

CD3（延误成本除以时长）搭 WSJF（加权最短作业优先）是按**价值密度**排工作个优先级规则：每消耗一单位稀缺产能能去脱几化延误成本。勒共享固定产能下，CD3 最高个先做，是让总延误成本最小个数学最优顺序。

## 为啥重要

每个积压清单侪是配给问题：好多值得做个事项、一条管线。卫生经济学为卫生预算解决了同样个问题，用成本效果排行榜——按每英镑获得几化健康给干预排序，顺着名单出资到预算用光。CD3 是交付产能浪一样个逻辑：每单位*受约束资源*个收益，按排名出资。顺序排对是白捡个钞票——同样个工作、同样个产能，总延误成本更少。

## 数学

```
CD3  = Cost of Delay (£/week) / Duration (weeks)      — real units (Black Swan Farming)

WSJF = (user-business value + time criticality + risk reduction/opportunity
        enablement) / job size                         — SAFe's relative-scale proxy,
                                                        modified-Fibonacci scores
```

用真实货币个 CD3（[延误成本](../延误成本/)）严格强过 WSJF 个无单位点数——WSJF 搭 CD3 个关系，就像多准则评分搭完整[成本效用分析](../成本效用分析/)：货币化勿现实辰光好用，分数呒没锚就好做手脚。

## 实例

三个功能、一个团队：

```
Feature   CoD (£/wk)   Duration   CD3
A         30,000       10 wks     3,000
B         12,000       2 wks      6,000
C         5,000        1 wk       5,000
```

CD3 顺序：B、C、A。搭“CoD 最大先做”（A、B、C）比总延误成本：

```
CD3 order  (B,C,A): A waits 3 wks, C waits 2 → 30k×3 + 5k×2  = £100k delay cost
CoD order  (A,B,C): B waits 10, C waits 12   → 12k×10 + 5k×12 = £180k
```

同样个功能、同样个团队——单靠顺序省£80,000。直觉是：小而急个先做，因为伊拉便宜地释放延误成本；大项目稍等一歇损失蛮少。

## 搭软件工程个关系

医疗软件组合，用本仓库教个单位给 CoD 计价：每周 QALY × 阈值 + 运营每周£，积压清单就搭卫生系统给别个一切采购排序个方式直接可通约。两条实践要点：（1）时长是*占用约束个日历时间*，勿是工作量——一个经过2周但只需瓶颈团队2天个事项，比看上去便宜（参见[下游资源优化](../下游资源优化/)）；（2）医院按紧急度加权吞吐排手术名单辰光，实际浪就勒跑同一条规则——临床优先级类别就是严重度加权个 CD3（参见 [QALY 缺口与严重度修正](../qaly-缺口与严重度修正/)）。

## 常见个坑

- **WSJF 分数做戏**：无单位斐波那契辩论收敛到啥人嗓门大；至少积压清单顶部个事项要用真实 CoD 定锚。
- **时长做手脚**：拆事项抬高 CD3 排名——拆出来能独立交付价值就好，勿能就是欺诈。
- **勿管紧迫性曲线**：截止日形状个 CoD（法规日期）打破稳定速率假设；先按日期可行性排伊拉，剩下个再用 CD3。
- **反复重排**：CD3 是勒承诺辰光做排序决定用个，勿是用来每天洗牌在制工作（WIP 见[流动指标](../流动指标/)）。

## 来源

- Black Swan Farming, CD3 and WSJF. <https://blackswanfarming.com/wsjf-weighted-shortest-job-first/>
- SAFe, WSJF. <https://framework.scaledagile.com/wsjf>
- Reinertsen DG, *The Principles of Product Development Flow*.
