# 成本最小化分析（CMA）

CMA 只比成本、挑最便宜个——*只有*当替代方案个结局已经被证明等效辰光才正当。

## 为啥重要

CMA 是最简单、也最常被滥用个分析。全部分量侪压勒等效主张浪：假使结局真个呒没差别（生物类似药对原研药；两家供应商同一服务满足同一规格），成本就是唯一问题，CMA 就对。严谨性在于*先证明*等效——通常用预先指定界值个非劣效研究——搿正是买方常常跳过个一步。

## 数学

```
Given evidence that Effect_A ≈ Effect_B (within a pre-specified margin δ):
Choose min(Cost_A, Cost_B)

Costs measured from the same perspective, over the same horizon,
including switching/transition costs.
```

假使等效勿能用证据支撑，CMA 无效——改用 [CEA](../成本效果分析/)/[CUA](../成本效用分析/)。

## 实例

一家信托要勒两个视频问诊平台之间选。3个月平行试点显示完成率94.1%对93.8%，病人满意度4.4对4.4——差异勒预先商定个2个百分点 δ 以内。结局：等效。3年成本：

```
                     Platform A     Platform B
Licences             £360,000       £210,000
Integration          £80,000        £150,000
Training/support     £60,000        £90,000
Total                £500,000       £450,000
```

平台 B 赢£50,000——*包括*伊更高个集成成本。呒没试点，等效主张就只靠供应商宣传册，而完成率差1个点（≈ 每年几千次问诊失败）会让£50,000显得微不足道。

## 搭软件工程个关系

CMA 是商品化采购个正式形状：两家 CI 供应商满足相同 SLO，两个对象存储耐久性规格一样。卫生经济学个教训是*操作顺序*：先用证据证明等效（对侬个工作负载做基准测试、对侬个 SLO 做试点、界值事先商定），再比包括迁移勒内个总成本。呒没第一步就讲“伊拉基本一样、B 便宜”，组织就是搿能买到便宜10%、差40%个工具个。推论：供应商讲价格辰光，要伊拉明确承认等效——搿个承认对反方向同样有约束力。

## 常见个坑

- **假定等效**——定义性个大错；呒没差异个证据勿是等效个证据（效力勿足个试点白白“显示”等效）。
- **漏脱切换成本**——迁移、再培训、并行运行侪属于成本侧。
- **勒错个结局浪等效**：量个指标等效，要紧个指标却勿同（无障碍、尾延迟、数据出口费）。

## 来源

- York Health Economics Consortium glossary: cost-minimization analysis. <https://yhec.co.uk/glossary/cost-minimisation-analysis/>
- Briggs AH, O'Brien BJ. "The death of cost-minimization analysis?" Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11288052/>
