# 多准则决策分析（MCDA）

多准则决策分析（MCDA）是卫生技术评估里用个加权求和评分模型，用勒单一 ICER/支付意愿阈值抓勿全决策者关心个物事辰光：公平、未满足需求、创新、预算影响、疾病严重度。每个准则得一个反映重要性个权重（从利益相关者提取，权重和为1），每个方案勒每个准则浪得一个归一化分数（通常0–1），总分就是加权和——搭软件供应商选型记分卡同样个数学形状。

## 为啥重要

MCDA 用勒 EVIDEM 等框架里，也有一些 HTA 机构用伊做孤儿病/罕见病评估，认为严格个每 QALY 成本阈值法太窄、抓勿全决策要紧个一切。ISPOR MCDA 新兴优良实践工作组把站得住脚地提取权重搭分数个优良实践指南正式化，正是因为随意加权个决策又好造又好做手脚。当卫生技术确实有单一[支付意愿阈值](../支付意愿阈值/)表达勿了个价值维度——严重度、创新、公平——MCDA 给决策者一个明确、可审计个组合结构，而勿是呒没讲出来个主观判断。

## 数学

```
MCDA score = Σ_i (weight_i × score_i)

weights should sum to 1 (elicited via stakeholder methods such as swing
weighting or the Analytic Hierarchy Process)
```

## 实例

一个 HTA 委员会按四个准则给一个数字疗法打分：

```
Criterion                          Weight   Score   Weight × Score
Clinical benefit                   0.4      0.8     0.32
Cost impact                        0.3      0.5     0.15
Disease severity / unmet need      0.2      0.9     0.18
Innovation                         0.1      0.6     0.06
                                    ─────                ─────
                                    1.0                  0.71
```

权重和为1.0（0.4 + 0.3 + 0.2 + 0.1），MCDA 分数是0.71（0.32 + 0.15 + 0.18 + 0.06）。委员会拿0.71对照预先商定个阈值，或者搭同样打分个竞争技术排序。

## 搭软件工程个关系

搿搭加权供应商选型记分卡、RFP 评估矩阵或功能优先级评分模型是完全一样个数学——参见[自研还是采购](../自研还是采购/)，软件采购里经典个加权记分卡用例。也值得搭 [WSJF 搭 CD3](../wsjf-搭-cd3/) 对照：WSJF/CD3 是基于*比值*个排序法（延误成本除以工作量或时长），MCDA 是加权*和*。MCDA 搭 WSJF/CD3 是“哪能给竞争方案排序”个两个结构勿同个答案，晓得某个决策实际要阿个——独立准则间可加价值，还是单位稀缺产能个价值密度——比阿个公式看上去更严谨要紧。

## 常见个坑

- **权重提取偏倚**：啥人定权重，实际浪就预先定了排名，所以“公式”会把政治或商业决定洗成客观计算。要记录啥人定权重、哪能定个。
- **重复计算别处已经抓住个准则**：“成本效果”当一个准则打分，又*单独*打“成本影响”，让钞票相对别个准则权重过大，却呒没人有意搿能做。
- **虚假精确**：两位小数个加权分（0.71）暗示个严谨超过底层0–10利益相关者评分实际支撑个程度，评分者间变异常常根本勿报。

## 来源

- Thokala P, Devlin N, Marsh K, et al. "Multiple Criteria Decision Analysis for Health Care Decision Making — An Introduction: Report 1 of the ISPOR MCDA Emerging Good Practices Task Force." Value Health. 2016;19(1):1-13.
- Goetghebeur MM, Wagner M, Khoury H, et al. "Evidence and Value: Impact on DEcisionMaking — the EVIDEM framework and potential applications." BMC Health Serv Res. 2008;8:270.
