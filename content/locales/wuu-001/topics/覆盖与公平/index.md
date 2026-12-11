# 覆盖与公平

RE-AIM——覆盖（Reach）、有效性（Effectiveness）、采用（Adoption）、实施（Implementation）、维持（Maintenance）——是评判干预*人群*影响个标准框架。伊个核心算术是：**公共卫生影响 ≈ 覆盖 × 有效性**。数字工具加浪一个公平维度：数字鸿沟让覆盖系统性勿均，数字优先个交付好扩大伊本来想缩小个健康差距。

## 为啥重要

用 RE-AIM 评 mHealth 个系统综述寻出一贯个特征：覆盖搭采用强，**有效性搭维持弱**——应用传得快、凉得也快。对国家卫生服务来讲，意思是一个单用户效果惊人个产品可能是差个人群投资，反过来也一样：一个效果一般但覆盖几百万个工具，好胜过一个出色但只到几千人个工具（参见 [HALE](../健康调整期望寿命/) 算术）。公平勿是附带约束，是价值驱动因素：数字排斥跟年龄、贫困、残疾搭语言走——正是背最多可治负担个人群——所以被排斥个边际用户潜在获益常常*高过平均*。社会经济相关健康不平等个正式统计度量，参见[集中指数](../集中指数/)。

## 数学

```
Population impact ≈ reach × effectiveness
  reach         = participants / eligible population (see activation-and-uptake.md)
  effectiveness = real-world effect among participants (retention-weighted —
                  see retention-and-churn.md)

Equity-stratified version:
  impact_group_g = reach_g × effectiveness_g, reported per deprivation
  quintile / age band / language group
  equity gap = impact_top quintile − impact_bottom quintile

Distributional cost-effectiveness: apply equity weights to QALYs by
recipient group — a QALY to the worst-off counts more (an increasingly
mainstream HTA extension).
```

## 实例

一个数字糖尿病预防项目，两种报法：

```
Aggregate: reach 12%, effect 0.02 QALYs/participant → 0.0024 QALYs/eligible person

Stratified (deprivation quintiles):
  Q1 (least deprived): reach 22%, effect 0.02 → 0.0044
  Q5 (most deprived):  reach 4%,  effect 0.025 → 0.0010

The programme delivers 4.4× more health to the least deprived —
while Q5's per-participant effect is HIGHER (more headroom). An
assisted-digital arm (phone coaching + community access) costing 20%
more per Q5 participant that lifts Q5 reach to 12% triples Q5 impact
and improves the aggregate — the equity investment IS the efficiency
investment here.
```

## 搭软件工程个关系

覆盖很大程度浪是工程产物：设备搭操作系统最低要求、带宽假设、语言支持、无障碍合规（WCAG）、身份验证门槛、只走应用商店个分发，每样侪从分母里划脱一部分人——通常看勿见，因为被排斥个用户从来勿出现勒分析里。推动公平个工程做法：量*分母*（给合格人群埋点，勿单是用户）；为老设备搭差网络预留性能预算；拿协助数字化路径（电话、短信、自助机）做成一等流程，勿是丢人个旁门；每个看板指标侪按公平维度分层——呒没分层个均值就是勿公平藏身个地方（[GDS 使用率](../gds-服务指标/)带同样个警告）。

## 常见个坑

- **有效性按完成者报，影响按人群讲**——覆盖项被悄悄丢脱。
- **拿公平当事后审计**而勿是设计输入；事后补覆盖远比一开始设计进去贵。
- **维持健忘症**：RE-AIM 里 mHealth 最弱个维度——超出证据时间范围个影响主张。
- 只靠数字个**渠道节省**拿成本转嫁给被排斥个用户搭一线员工（参见 [GDS 服务指标](../gds-服务指标/)）。

## 来源

- RE-AIM framework. <https://re-aim.org/>
- RE-AIM systematic reviews of mHealth. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12358350/>
- CDC, PRISM/RE-AIM for equity planning. <https://www.cdc.gov/pcd/issues/2018/17_0271.htm>
