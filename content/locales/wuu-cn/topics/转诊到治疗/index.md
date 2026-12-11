# 转诊到治疗（RTT）

转诊到治疗是从全科医生转诊到开始专科医生主导治疗经过个辰光。《NHS 宪章》定个标准是：**92%个病人应该勒18周内开始治疗**。RTT 是英格兰 NHS 政治浪最显眼个单项运营指标。

## 为啥重要

勿达 RTT 目标个信托要面对监管审查、干预搭声誉损害；全国等候名单是头版数字。病人每多等一周就是丧失健康（勒更差个健康状态里等——见下头 QALY 算术），常常还多花成本（病情恶化；参见[早期干预](../早期干预/)）。勒转诊到治疗路径任何地方省辰光个软件——分诊、诊断周转、门诊产能、排程——直接减轻勿达标个运营搭财务后果，所以 RTT 影响是 NHS 数字化商业论证里一等个收益项。

## 数学

```
RTT performance = patients treated within 18 weeks / total treated × 100
Waiting-time health cost per patient = wait duration × (utility_treated − utility_waiting)

Pathway view: RTT = Σ stage durations (referral triage → first appointment →
diagnostics → decision → treatment) — improve the longest queue, not the
busiest stage (see flow-metrics.md).
```

## 实例

一个专科每年收治5,000个路径病人；平均等候24周；等候效用0.68对治疗后0.80。

数字分诊加直达检查方案消除5周纯排队：

```
QALY gain = 5,000 × (5/52) × (0.80 − 0.68) = 57.7 QALYs/year
Monetized at £20,000–£30,000/QALY (see willingness-to-pay-thresholds.md):
  ≈ £1.15M–£1.73M/year of health value
```

——外加信托从违反18周标准变成达标，搿个治理价值呒没一张电子表格抓得全。

## 搭软件工程个关系

RTT 是**多阶段队列浪个前置时间指标**——医院版个从提交到生产个前置时间（参见 [DORA 指标](../dora-指标/)）。改进方法一模一样：给每个阶段装仪表，寻出日历时间积勒阿里（几乎总是交接搭队列，勿是临床工作），消除等候状态。典型软件胜绩：电子分诊拿按周批量转诊改成几小时内分流、诊断结果推送代替随访预约、自动化直达检查标准。用以每周 QALY 计价个[延误成本](../延误成本/)给改进估价。

## 常见个坑

- **改进非约束阶段**——诊断队列勒涨辰光砍首次门诊等候，只是拿水池挪脱。
- **做手脚**：路径重置搭停表可以让报出来个 RTT 变好看，却呒没让任何人早点治疗；要审计底层分布。
- 好几项改动一道落地辰光**拿整条路径个改进归功于一个工具**——归因需要对照。

## 来源

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
