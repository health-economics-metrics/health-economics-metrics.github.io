# 患者报告结局（PROM、PREM、MCID）

PROM 是病人报告自家健康状态（症状、功能、生活质量）个标准化工具；PREM 抓照护*体验*。**MCID**——最小临床重要差异——是病人真正感觉到有益个最小分数变化：任何声称个改善必须过个线。

## 为啥重要

PROM 是数字健康个主要效力货币：应用难得挪动死亡率，但好可信地挪动经过验证个症状分数。要紧个工具少而标准化——**PHQ-9**（抑郁，0–27；严重度分段5/10/15/20）、**GAD-7**（焦虑，0–21；分段5/10/15）、**EQ-5D**（[QALY](../质量调整生命年/) 用个效用）——监管机构、HTA 机构搭付钱方接受伊拉，正是因为跨产品、跨试验可比。MCID 是老实关口：PHQ-9 MCID ≈ 5分，GAD-7 ≈ 4，EQ-5D 指数通常约0.03–0.08——大样本浪统计显著个1.5分 PHQ-9 变化是*真实但临床浪呒没意义*，证据审查员会直讲。

## 数学

```
PROM scoring: instrument-specific sums (e.g., PHQ-9 = Σ 9 items × 0–3)

MCID estimation:
  anchor-based:      score change among patients who report "somewhat better"
  distribution-based: ≈ 0.5 × SD of baseline scores (rough heuristic)

Response rate framing (for trials and dossiers):
  responder = patient improving ≥ MCID (or ≥50% for PHQ-9 convention)
  NNT = 1 / (responder rate_treatment − responder rate_control)
  — see number-needed-to-treat.md
```

## 实例

一个抑郁支持应用，对等候名单个 RCT，12周：

```
PHQ-9 change: app −6.2 points, control −2.1 → adjusted difference −4.1
MCID check: 4.1 < 5 → mean difference below MCID; report responders instead:
  responders (≥5-point drop): app 48%, control 22% → ARR 26%
  NNT = 1/0.26 ≈ 4 — four users treated per additional clinical response

Economic bridge: responders' EQ-5D gain 0.06 sustained 6 months
  = 0.03 QALYs; per 1,000 users: 260 extra responders × 0.03 = 7.8 QALYs
  ≈ £156,000–£234,000 of health value at NICE thresholds
```

应答者/NNT 框架经得起审查，而低于 MCID 个均值差本来会被打脱。

## 搭软件工程个关系

PROM 是软件特别适合解决个数据收集问题：应用内工具拿到纸质从来做勿到个完成率搭纵向密度，拿日常产品遥测变成 HTA 级证据（[EQ-5D](../eq-5d/) 就五屏）。工程规则：*一字勿差*用经过验证个工具（改措辞就失效——有许可要求）；按方案而勿是按参与方便安排测量（只测活跃用户是幸存者偏差——参见[留存](../留存与流失/)）；像任何数据模式一样锁定工具数据版本——研究中途改措辞是数据损坏。PREM 对应 CSAT/NPS 式工具，同样个教训适用：只要受众是付钱方，标准化胜过自制。专门讲工作生产力个工具，参见 [WPAI](../工作生产力与活动受损/)。

## 常见个坑

- 把**低于 MCID 个统计显著性**当临床获益摆出来——本领域最常见个虚胀。
- **均值回归**：用户勒症状高峰辰光入组；单臂前后对比高估得厉害——对照是勿好商量个。
- **挑工具**：跑 PHQ-9、GAD-7、WHO-5，然后报动了个阿个——要预注册主要指标。
- **数字问卷个同意压力**：轻推用户朝有利回答会污染工具（审查员晓得基础比率）。

## 来源

- MCID estimation review (EQ-5D). <https://pmc.ncbi.nlm.nih.gov/articles/PMC10526144/>
- PROMs vs PREMs primer. <https://www.forcetherapeutics.com/blog/whats-the-difference-between-pros-proms-pro-pms-and-prems>
- Kroenke K, et al. PHQ-9 validation literature. <https://pubmed.ncbi.nlm.nih.gov/11556941/>
