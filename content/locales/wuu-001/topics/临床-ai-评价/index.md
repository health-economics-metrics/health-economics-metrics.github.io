# 临床 AI 评价

评价临床 AI 或诊断模型个核心统计量：敏感度、特异度、AUROC、预测值搭需筛查人数。核心经济教训是：**AUROC 出色勿等于部署成本有效**——价值取决于工作点、患病率，以及每个阳性下游发生啥。

## 为啥重要

监管机构（FDA、MHRA）按**锁定个工作点**批准临床 AI——一对具体个敏感度/特异度（例如首个 FDA 批准个自主糖尿病视网膜病变系统：关键试验里敏感度87.2%、特异度90.7%）。卫生经济学家接下来问准确度指标回答勿了个问题：按侬部署人群个患病率，每次检出*花*几化，据此行动阿值得？一项对视网膜病变筛查 AI 个经济评价（npj Digital Medicine 2024）显示，算进转诊成本以后，单靠更高准确度并勿保证成本有效。

## 数学

```
Sensitivity = TP / (TP + FN)        — of the truly positive, share caught
Specificity = TN / (TN + FP)        — of the truly negative, share cleared
AUROC       = P(model ranks a random positive above a random negative)
              0.5 chance … 1.0 perfect; threshold-independent — and therefore
              deployment-decision-insufficient

PPV = TP / (TP + FP)   ← prevalence-dependent (Bayes); collapses when rare
NPV = TN / (TN + FN)

NNS  ≈ 1 / (prevalence × sensitivity)       — screened per true case found
Cost per true case = programme cost / TP      — the economic bottom line
```

## 实例

同一个模型、两个场景——敏感度90%、特异度93%：

```
Specialist clinic (prevalence 20%):
  PPV = (0.9×0.2)/(0.9×0.2 + 0.07×0.8) = 0.18/0.236 ≈ 76%  → 3 in 4 alerts real

Primary care (prevalence 1%):
  PPV = (0.9×0.01)/(0.9×0.01 + 0.07×0.99) = 0.009/0.0783 ≈ 11.5%
  → 8 in 9 alerts false; workup at £350 each:
  cost per true case = (0.009 + 0.0693) × 350 / 0.009 ≈ £3,045 per case found
```

一模一样个模型，经济学天差地别——所以站点专属评价是监管主题，所以“阿拉模型 AUROC 0.95”是经济案子个开头、勿是结尾。完整项目数学参见[筛查经济学](../筛查经济学/)。

## 搭软件工程个关系

对建造或购买临床 AI 个工程师：**按部署患病率发布混淆矩阵**，勿单是 ROC 曲线；**让阈值成为经济决定**——敏感度/特异度权衡应该让预期成本最小（漏诊数 × 漏诊成本对假警报数 × 检查成本），勿是让基准统计量最大；还要认出侬自家工具里一样个数学——告警系统、异常检测器搭安全扫描器是低患病率事件流浪个诊断检测，告警疲劳就是 [NNH](../需治疗人数/)。移动工作点个模型更新会重开经济账（搭监管许可——参见 [AI 监管评价](../ai-监管评价/)）。

## 常见个坑

- **挑 AUROC**：模型要勒一个阈值浪运行，却按 AUROC 比较——应该勒工作点比。
- **拿试验患病率个 PPV 用于现实部署**——经典错误；总归按本地患病率重算。
- **疾病谱偏倚**：勒明显病例对健康对照浪验证个模型，勒实践里占主导个模糊中间地带表现虚高。
- **呒没给下游路径算成本**：每个阳性侪触发一轮检查；模型是对*整条路径*经济学个干预。

## 来源

- Diagnostic accuracy measures reference. <https://www.medcalc.org/en/manual/roc-curves.php>
- Economic evaluation of AI retinopathy screening, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01032-9>
- Laupacis et al., NEJM 1988 (NNT foundations). <https://pubmed.ncbi.nlm.nih.gov/3374545/>
