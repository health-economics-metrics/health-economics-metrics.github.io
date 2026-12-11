# 成本效用分析（CUA）

CUA 是带**通用、按偏好加权结局**个成本效果分析——几乎总是 [QALY](../质量调整生命年/)（或者避免个 [DALY](../伤残调整生命年/)）。因为结局单位通用，CUA 好跨完全勿同个疾病比较干预。

## 为啥重要

国家卫生服务要从一个预算里，勒癌症药、心理健康应用搭手术机器人之间选。自然单位比勿了；QALY 好比。所以 CUA 是 NICE 搭大多数 HTA 机构个参考案例方法：伊个产出——每 QALY 成本，对照[阈值](../支付意愿阈值/)评判——是卫生政策里最接近通用汇率个物事。假使侬想让侬个软件*代替别个物事*得到出资，CUA 就是赛场。

## 数学

```
ICUR = ΔCost / ΔQALYs      (the ICER with QALYs as the effect unit)

ΔQALYs = Σ (duration_i × utility_i)_new − Σ (duration_i × utility_i)_old
```

效用来自经过验证个工具（[EQ-5D](../eq-5d/)）；成本搭 QALY 侪按3.5%[贴现](../贴现搭时间偏好/)（NICE 参考案例）；勿确定性用 [PSA](../概率敏感性分析/)。

## 实例

给中度焦虑个 CBT 应用对面对面治疗等候名单，每个病人：

```
Costs:  app licence + support        £250
        therapy displaced            −£680   (40% of users no longer need it)
        ΔC = 250 − 680 = −£430 (saves money)

QALYs:  6 months at utility 0.76 instead of 0.68 while waiting
        ΔE = 0.5 × (0.76 − 0.68) = +0.04 QALYs
```

ΔC &lt; 0 且 ΔE &gt; 0：应用**占优**——更好又更便宜，勿用算比值。假使替代治疗假设只有10%，ΔC = 250 − 170 = +£80，ICUR = 80 / 0.04 = **£2,000/QALY**——还是远低于£20,000。关键假设大砍以后案子照样站得住：搿就是稳健 CUA 个样子（[龙卷风图](../敏感性分析/)证明得出）。

## 搭软件工程个关系

CUA 个深层想法——*用一个复合、按偏好加权个单位比较勿同类个物事*——是比较勿同类工程投资（安全、开发者体验、可靠性）个模式。老实个选项要么是站得住个复合单位（少见），要么是明明白白个[成本后果表](../成本后果分析/)（通常）。CUA 警告个是假复合：事后调权重、让心仪方案赢个“影响分”。卫生经济学花几十年把效用提取标准化，正是为了让权重勒比较之前就定好。

## 常见个坑

- **低于工具灵敏度个效用增益**（参见[患者报告结局](../患者报告结局/)里个最小临床重要差异）——微小 ΔE 乘巨大人群是经典洗白手法。
- **漏脱对照照护个替代**——数字产品最大个成本项常常是伊替代脱个物事。
- 用呒没验证过个换算表**把非偏好分数映射成效用**。

## 来源

- York Health Economics Consortium glossary: cost-utility analysis. <https://yhec.co.uk/glossary/cost-utility-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
