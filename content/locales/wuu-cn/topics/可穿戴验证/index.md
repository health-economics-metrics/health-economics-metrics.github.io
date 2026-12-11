# 可穿戴验证

验证指标量化可穿戴设备个测量搭临床金标准（心率对 ECG、睡眠对多导睡眠图）吻合几化：**MAPE**、一致性相关、Bland–Altman 一致性分析——加浪把守现实世界数据质量个运营指标：**佩戴时间依从**搭**数据完整性**。

## 为啥重要

验证是下游一切个前提：证明勿了搭参考测量一致个设备，锚勿住[数字终点](../数字终点与生物标志物/)、撑勿起 [RPM 计费](../远程病人监测经济学/)，也背勿起临床主张。领域公认个心率阈值是对照 ECG **MAPE ≤5%**（严）或 **≤10%**（宽）。文献参考点：Oura Gen 3 静息心率 MAPE 1.67%（CCC 0.97）；Fitbit Charge 6 MAPE 约5.5%——消费级设备现在横跨临床级边界，正是为啥测量要按设备、按条件来。

## 数学

```
MAPE = (1/n) Σ |measured_i − reference_i| / reference_i × 100

CCC (concordance correlation) = agreement including both correlation
      and systematic bias (Pearson r penalized by location/scale shift)

Bland–Altman: mean bias ± 1.96 SD limits of agreement — shows whether
      error depends on the value's magnitude

Operational gates:
Wear-time compliance = time worn / protocol time × 100
Data completeness    = observed data points / expected × 100
```

验证必须**按活动状态**（静息、运动、睡眠）搭按人群分别报告——PPG 光学传感会随运动伪影、接触勿良搭深肤色而变差，是一个有记录、关系到公平个失效模式。

## 实例

一个虚拟病房项目挑监测可穿戴设备。候选 A：静息 MAPE 2.1%，运动 MAPE 11.4%。候选 B：静息3.8%，运动6.9%。

```
Use case: deteriorating-patient detection at home — alerts trigger on
sustained elevated HR, often during activity.
Candidate A's headline (2.1%) wins the brochure; candidate B wins the
use case: at the alert-relevant condition (motion), A's 11.4% error
at HR 100 = ±11 bpm — spanning the entire alert threshold band,
generating false escalations (each a nurse callout, ~£40) or misses.

False-alert economics: 500 patients × 2 extra false alerts/week × £40
= £2.08M/year of error cost from choosing the wrong validation number.
```

## 搭软件工程个关系

工程师挑传感器辰光消费验证数据，做测量功能辰光*生产*验证数据——两个角色需要同样个规矩：勒部署条件下测，勿是演示条件下测（软件类比：勒侬个生产负载浪做基准，勿是供应商个）。佩戴时间搭完整性是产品工程结局——舒适度、电池续航、充电习惯设计、同步可靠性决定30天里16天个 RPM 计费门槛阿达得到（[远程病人监测经济学](../远程病人监测经济学/)），也决定试验数据集阿分析得了。拿缺失当设计过个信号：从第一天起勒数据模式里区分“呒没戴”“戴了但呒没信号”“同步失败”——塌成 null，就毒脱下游每个分析。

## 常见个坑

- **总体 MAPE 藏起特定状态个失效**——实例里个陷阱。
- **验证人群 ≠ 部署人群**：年龄、肤色、震颤、肥胖侪会让光学传感误差挪动；要查研究人口学。
- **需要一致性个地方报相关**：Pearson r 高但有系统偏差，照样勒绝对阈值浪分错类——坚持要 CCC/Bland–Altman。
- **靠插补虚增完整性**：填个缺口当观测数据报。

## 来源

- Consumer wearable HR validation (Oura Gen 3/4). <https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/>
- Wearable validity thresholds (MAPE standards). <https://formative.jmir.org/2025/1/e70835>
- Multi-device validation studies. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6431828/>
