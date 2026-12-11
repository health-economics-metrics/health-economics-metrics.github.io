# 延误成本（CoD）

延误成本是一项功能、产品或服务每单位时间*呒没*交付所损失个经济价值。伊是软件交付指标搭卫生经济学之间最结实个一座桥：拿“阿拉发布晚了”换算成钞票——或者 QALY。

## 为啥重要

Reinertsen 个规则：“假使侬只量化一样物事，就量化延误成本。”大多数组织晓得项目花几化，勿晓得延误一个月花几化，所以伊拉优化预算个同时时间价值大出血。对医疗软件，利害是字面个：路径改进每晚一周，病人就勒更差个健康状态里多等一周。CoD 是向 NHS 利益相关者呈现个最有力数学框架，因为伊给侬软件个*缺席*定价。

## 数学

```
CoD = benefit per unit time forgone while undelivered   (£/week or QALYs/week)

Total delay loss = CoD × delay duration

For prioritization, see wsjf-and-cd3.md: CD3 = CoD / duration.
```

对临床软件，健康搭钞票两样计价：

```
CoD_health = patients affected per week × QALY gain per patient
CoD_money  = CoD_health × λ (willingness-to-pay threshold, £20k–30k/QALY)
             + operational savings per week forgone
```

## 实例

**运营**：软件让路径浪每个病人省£200；信托每周处理50个这样个病人。

```
CoD = 200 × 50 = £10,000/week
A 10-week procurement delay costs 200 × 50 × 10 = £100,000 in avoidable waste.
```

**临床**：一项分诊改进为每周100个病人消除5周等候（效用0.68 → 0.80 提早到）：

```
QALY gain per patient = (5/52) × 0.12 ≈ 0.0115
CoD_health = 100 × 0.0115 = 1.15 QALYs/week
CoD_money  = 1.15 × £20,000 ≈ £23,000/week of health value
```

部署延误6个月“花脱”约30个 QALY——拿 IT 上线跳票重新表述成临床事件个论证。（规模基准：Black Swan Farming 著名个 Maersk 分析发现，单个功能 CoD ≈ 每周$200k，已经等了38周。）

## 搭软件工程个关系

CoD 是让 [DORA 前置时间](../dora-指标/)搭[流动效率](../流动指标/)勒财务浪读得懂个指标：前置时间 × CoD = 勒队列里烧脱个钞票（或健康）。用途：

- **优先级**：按 CoD/时长（[WSJF/CD3](../wsjf-搭-cd3/)）排工作，勿是按声音最响个利益相关者。
- **流程经济学**：两周发布节奏搭持续交付比，每个功能预期延误成本约1周 × CoD——给批次定价。
- **采购**：NHS 6–18个月个采购周期有 CoD；展示伊会改变紧迫性对话（可负担性对应面参见[预算影响分析](../预算影响分析/)）。

## 常见个坑

- **假定线性 CoD**：有些工作价值是截止日形状（法规日期——日期以后 CoD 无穷大、以前为零）或衰减价值（先发窗口）。相乘之前先给紧迫性曲线分类。
- 对呒没人要个产出算 **CoD**：只有物事有价值，延误才花成本；垃圾延误是免费个。
- **延误搭贴现重复计算**：多年范围里[贴现](../贴现搭时间偏好/)已经给时间定价；CoD 是范围内个运营版。按周/月用 CoD，按年用 NPV 平移。

## 来源

- Reinertsen DG, *The Principles of Product Development Flow*.
- Black Swan Farming, Cost of Delay. <https://blackswanfarming.com/cost-of-delay/>
- Cost of delay overview. <https://en.wikipedia.org/wiki/Cost_of_delay>
