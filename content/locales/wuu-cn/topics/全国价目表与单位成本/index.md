# 全国价目表与单位成本

NHS 按基于规则个全国价目表向提供方支付活动费用——历史浪叫全国价目（National Tariff）/按结果付费，2023年4月1日起由 **NHS 支付方案（NHSPS）**取代。价格背后是一套全国单位成本基础设施：**全国成本归集（NCC）**搭 **PSSRU 卫生与社会照护单位成本**汇编。

## 为啥重要

搿些是每一份可信 NHS 商业论证个分母。当主张讲“一次门诊就诊值£160”或者“一个 Band 6 护士小时成本£31”，数字就从搿套基础设施来——用官方数字而勿是自编，独立评估才好比较、财务团队才肯合作。对供应商来讲，价目表也定义*收入*一侧：侬软件促成个活动（增开门诊、回填床位）按方案价格估价。

## 数学

```
Tariff price per unit of activity (HRG-coded spell, outpatient attendance)
  = national average unit cost (from NCC) × Market Forces Factor (local adjustment)
  under NHSPS: blended fixed + variable ("aligned payment and incentive") elements

NCC unit cost = trust-reported total cost of an activity type / activity volume
                (built on Patient-Level Information and Costing Systems, PLICS)

PSSRU compendium: ~80 standard unit costs (GP consultation, nurse-hour by band,
ED attendance…) — the default source in UK economic evaluations.
```

## 实例

侬个软件每个工作日为一个 Band 6 护士省1小时，一年250个工作日：

```
PSSRU-based Band 6 cost incl. overheads ≈ £31/hour (check current edition)
Capacity value = 250 × £31 = £7,750/nurse/year (non-cash-releasing)
```

或者护士每天多做2个门诊随访，按方案价值约£160：500 × £160 = **每年£80,000获资活动**——按重新部署方式勿同，声称价值差十倍，侪来自官方单位成本。两个主张侪可审计，因为分母是公开个；搿正是要义。

## 搭软件工程个关系

搿是**内部价目册**模式。英国卫生经济学行得通，是因为每个评估用同一份公开单位成本；工程组织大多呒没，所以每个商业论证自编工程师小时、事故、部署个成本。平台团队好正式发布这样一本——按级别个工程师小时满载成本、按严重度个事故成本、每构建分钟成本——并要求所有提案使用。内部结算/展示系统也复现价目表个已知失效模式：平均成本定价引发刷量，固定付款引发供给勿足。NHSPS 从纯按活动付费演变到固定+可变混合，是二十年内部平台定价激励设计个教训。

## 常见个坑

- **过时数字**：NCC、PSSRU、NHSPS 价格每年更新——每个数字侪注日期。
- **价目价格 ≠ 成本**：价格是带调整个全国平均；侬本地边际成本勿同（参见[边际成本对平均成本](../边际成本对平均成本/)）。
- **呒没机制实际交付并收取额外活动费用就按价目给产能估价**。

## 来源

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
