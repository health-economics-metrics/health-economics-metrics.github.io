# 早期干预

假使省下个产能让从业人员更早审查诊断积压，病人就更快从等候名单进到积极治疗——早治通常比晚治又便宜又好，因为未治个病会进展。

## 为啥重要

疾病进展是医疗个复利。带着未治疾病等候个病人勿是处于稳态：癌症分期上移、心衰失代偿、轻度抑郁变重。所以更早干预带来双重红利——**结局更好**（更多 QALY，从更健康个基线治疗），常常还**治疗成本更低**（早期治疗强度低过晚期抢救）。搿个机制拿“更快路径”从运营浪个锦上添花升格为临床搭经济浪个必须——也是[延误成本](../延误成本/)适用于临床软件个深层原因。

## 数学

```
Value of earlier intervention (per patient) =
    [Cost_late − Cost_early]                       (treatment-cost offset)
  + [QALYs_early − QALYs_late] × λ                 (health gain × threshold)
  × P(progression during the delay)                 (probability weighting)
```

概率加权是必须个：勿是每个等候病人侪会进展。按单位时间个转移概率（来自自然史数据）建模，勿是按最坏情形。然后贴现：几年以后避免个成本今朝价值更低（[贴现](../贴现搭时间偏好/)）——还要注意大多数早期干预是成本*有效*而勿是成本*节约*（参见[预防经济学](../预防经济学/)）。

## 实例

糖尿病视网膜病变筛查积压：4,000个病人，滞后6个月。AI 辅助分级让吞吐翻三倍，8周清空队列。自然史：未审查个等候病人每年约2%进展到威胁视力个阶段。

```
Progression events avoided by ~4 months' acceleration:
  4,000 × 2% × (4/12) ≈ 27 patients

Per avoided progression:
  treatment offset (intravitreal therapy vs laser) ≈ £4,000
  QALY gain (vision preserved) ≈ 0.8 QALYs × £20,000 = £16,000

Value ≈ 27 × (4,000 + 16,000) ≈ £540,000 — from one backlog cleared once,
before counting the permanent throughput gain.
```

## 搭软件工程个关系

两点迁移。第一点明摆个：加快诊断搭治疗路径个软件（分诊、AI 分级、结果分发）正是按搿个模型变现——模型告诉侬应该加快阿条路径：进展曲线最陡个那条，勿是队列最长个。第二点是工程镜像：**缺陷也会进展**。设计阶段抓到个 bug 花一次交谈；生产里就花一次事故；“左移”成本曲线（每阶段10–100倍）是一个进展模型，老实版本带同样个告诫——早发现通常成本有效，勿是白捡个钞票，因为评审搭测试有真实成本，而且大多数抓到个问题本来永远勿会进展。

## 常见个坑

- **假定人人侪按最坏情形进展**——概率加权就是分析搭鼓吹个分别。
- **领先时间偏倚**：早发现却勿改变结局，看上去像收益其实勿是；主张应该是更早*有效干预*，勿单是更早发现（参见[筛查经济学](../筛查经济学/)）。
- 搭建立勒同一加速浪个等候名单、RTT 主张**重复计算**——一项路径改进、一套收益、只分配一次。

## 来源

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- NHS England, diabetic eye screening programme. <https://www.gov.uk/topic/population-screening-programmes/diabetic-eye>
