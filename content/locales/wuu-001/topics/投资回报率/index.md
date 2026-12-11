# 投资回报率（ROI）

ROI 是净收益对投入钞票个比。伊是工程搭财务本来就共用个指标——卫生经济学加上让 ROI 主张经得起审查个规矩：声明视角、对照、时间范围搭收益类别。

## 为啥重要

ROI 是预算掌管者个通用语，公共卫生也用伊：里程碑式个 Masters 等人综述发现公共卫生干预个 **ROI 中位数为14.3:1**（每£1给更广个经济搭卫生系统带回约£14）——搿个数字广泛用来主张预防支出。但 14:1 是*社会、长期*个数字；医院 CFO 个 ROI 是付钱方视角、1–3年。大多数 ROI 之争其实是呒没声明视角之争。

## 数学

```
ROI = (Benefits − Costs) / Costs      (often × 100%)

Payback period = Costs / annual net benefit
```

呒没四项声明，ROI 主张就是欠定义个：

1. **视角**——算啥人个收益？（参见[分析视角](../分析视角/)）
2. **对照**——搭啥替代方案比？（参见[机会成本](../机会成本/)）
3. **时间范围**——几长辰光，阿[贴现](../贴现搭时间偏好/)？
4. **收益类别**——释放现金、产能，还是定性？（参见[释放现金与不释放现金](../释放现金与不释放现金个节省/)）

## 实例

电子排班系统，3年成本£500,000。

```
Cash-releasing:  agency shift reduction        £450,000
Capacity:        ward-manager admin time freed £600,000 (valued, not banked)
Qualitative:     staff satisfaction, safety    not monetized

Strict financial ROI  = (450,000 − 500,000)/500,000 = −10%
Economic ROI          = (1,050,000 − 500,000)/500,000 = +110%
```

两个数字侪是真个。供应商对只能入账£450k个 CFO 报“+110% ROI”会丢脱信任；两个侪摆出来、贴好标签，就赢得信任。两年后财务审计收益辰光，同样个拆分保护内部推动者。

## 搭软件工程个关系

每个工具提案侪有一页 ROI；几乎呒没一个声明四个参数。最常见个失败是类别混搅：拿产能增益（开发者分钟）当财务回报摆出来。拿 AI/平台 ROI 按上头实例个结构做——现金行、产能行、定性行——再给软数字加[敏感性分析](../敏感性分析/)。专门讲 AI ROI 个损益现实检验，参见 [AI 投资回报](../ai-投资回报/)。

## 常见个坑

- **视角洗白**：拿十年个社会收益报给时间范围只有12个月个预算掌管者。
- **毛额当净额**：花£2M“回报£3M”是50% ROI，勿是300%。
- **追求比值最大**：分母极小，琐碎投资也能得出惊人 ROI；组合排序用 NPV 或[净货币收益](../净货币收益/)，ROI 当筛子用。
- **呒没收益审计**：呒没[收益实现](../收益实现/)跟踪个预测 ROI 是承诺，勿是结果。

## 来源

- Masters R, et al. "Return on investment of public health interventions: a systematic review." J Epidemiol Community Health 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
- HM Treasury Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
