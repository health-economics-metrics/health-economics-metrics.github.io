# 依从与持续

依从是实际使用搭规定使用个接近程度（强度）；持续是停用之前用了几长辰光（时长）。药学有标准化度量——**MPR** 搭 **PDC**，惯例以≥80%为“依从”线——数字疗法连概念带问题一道继承：依从是效力搭实现价值之间个乘数。

## 为啥重要

付钱方本来就靠搿些数字运转：PDC ≥80% 喂进美国 Medicare 星级评分，挪动付钱方真实收入——依从是财务浪承重个基础设施，勿是软指标。数字疗法里模式重复：DiGA 数据显示处方量大、持续依从弱，基于结局个 DTx 定价（德国2026年起引入）会按过依从门槛个结果付钱。数字健康研究个概念升级：**有效参与**——*足够*达成预期结局个参与——及其推论**最小有效剂量**，按每个干预实证确定，勿是假定“越多越好”。

## 数学

```
MPR = Σ days' supply dispensed / days in period × 100   (can exceed 100%;
      overestimates via early refills)
PDC = days covered by supply / days in period × 100     (capped at 100%;
      the conservative, CMS-preferred estimator)
Digital adherence = actual usage events / prescribed usage events × 100
Persistence       = days from initiation to discontinuation
                    (report % persistent at N months; survival methods)

Value gating: realized outcome ≈ efficacy × g(adherence)
  where g is the dose-response function; below the minimum effective
  dose, g ≈ 0 — cost incurred, benefit forfeited
```

## 实例

一个失眠数字 CBT 产品，处方为6周6个模块；完成≥4个模块（实证确定个最小有效剂量）者试验效力0.025个 QALY：

```
1,000 prescriptions at £250 → £250,000 payer spend
Module completion: ≥4 modules 38%; 1–3 modules 34%; zero modules 28%

QALYs realized = 1,000 × 0.38 × 0.025 = 9.5
Cost per QALY  = 250,000 / 9.5 ≈ £26,300 — marginal at NICE thresholds

Adherence engineering (reminders redesign, session shortening) lifts
≥4-module completion to 50%: 12.5 QALYs → £20,000/QALY. The product
crossed the funding threshold without touching the therapy content.
```

勒2026式绩效定价下，同样个挪动直接动*收入*——依从工程成为商业路线图。

## 搭软件工程个关系

两套词汇收敛到一个概念：软件分析（[激活](../激活与采用/)、[粘性](../参与度指标/)、[留存](../留存与流失/)）搭临床药学（MPR、PDC、持续）侪勒量对干预个暴露——拿产品事件映射到临床词汇，付钱方就读得懂侬个看板。工程掌管依从杠杆：提醒逻辑（每天傻推送训练人划脱；自适应时机勿会）、会话成本（一个20分钟模块比3×7分钟个完成率低），以及定位用户勒方案*阿里*脱落个摩擦遥测。从第一天起给剂量-反应埋点——卡住整个经济模型个最小有效剂量分析，需要只有产品收得到个使用-结局关联数据。

## 常见个坑

- **混淆 MPR/PDC**：MPR 虚高；写明用阿个估计量，面向付钱方个一切用 PDC。
- **依从个是指标勿是治疗**：拿打开次数当剂量（参见[参与度指标](../参与度指标/)）。
- 干预剂量有限个辰光还设**“越多越好”参与目标**——结业才是成功，永远使用勿是。
- **基于幸存者个效力主张**：依从者里个结局含选择效应（依从个人本来就勿同）；老实个因果估计需要随机化或仔细调整。

## 来源

- MPR vs PDC. <https://phslrx.com/medication-adherence-metrics/>
- Yardley L, et al., effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
- DiGA adherence findings, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
