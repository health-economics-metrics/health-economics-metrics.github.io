# 住院时长（LOS）

住院时长是从入院到出院个天数——住院照护流动效率个核心指标。英国急性住院均值大约4–5天；每多一天就吃脱一张紧缺床位，还让病人暴露勒院内风险里。

## 为啥重要

LOS 驱动急性医院经济学里几乎一切：床位产能、择期吞吐、急诊流动、人员配置。规模化地哪怕缩短平均 LOS 几分之一天，也释放巨大产能（参见[节省床日](../节省床日/)）。LOS 也是双向质量信号——太长暗示流程失效（诊断延误、出院文书、社会照护等候）；太短可能是过早出院，后来表现为[再入院](../再入院率/)。

## 数学

```
LOS (per spell)  = discharge date − admission date
Average LOS      = occupied bed days / discharges (report mean AND median;
                   LOS is heavily right-skewed by long-stay outliers)

Comparisons require case-mix adjustment (age, diagnosis, acuity),
or you are measuring who the hospital admits, not how it performs.
```

Little 定律连接流动变量：`占用床位 = 入院率 × 平均 LOS`——就是支配软件队列个同一条定律（参见[流动指标](../流动指标/)）。

## 实例

一家信托每天收40个急诊内科病人，平均 LOS 6.0天：长期占用240张床（40 × 6）。出院协调软件（任务跟踪、出院带药自动化、交通预订）拿住院个非临床尾巴平均缩短0.4天。

```
Beds needed = 40 × 5.6 = 224 → 16 beds freed continuously
            = 16 × 365 = 5,840 bed days/year
```

按[节省床日](../节省床日/)个机制（回填/关闭/松弛）给5,840床日估价。注意动个是啥：勿是医学，是*等候*——病人医学浪已经好出院，系统还勒做文书。搿是排队问题，软件擅长排队问题。

## 搭软件工程个关系

LOS 是医院个周期时间，改进手册搭交付流动工作一模一样：给各阶段装仪表（入院 → 治疗 → 医学浪可出院 → 实际出院），寻出时间积勒阿里（是交接环节），消除等候状态而勿是加产能。“医学浪可以出院但还占床”个人群，就是医院版个“已批准但呒没合并个 PR”。软件直接机会：出院任务编排、诊断周转、出院药电子处方、社会照护转介集成。

## 常见个坑

- **只报均值**——离群值占主导；均值下降好藏起增长个长住尾巴。
- 前后对比呒没**病例组合调整**：入院门槛随季节搭长期趋势变化。
- **以再入院形式回来个 LOS 缩短**——LOS 主张总归要配30天再入院数据。

## 来源

- OECD, length of hospital stay indicator. <https://www.oecd.org/en/data/indicators/length-of-hospital-stay.html>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
