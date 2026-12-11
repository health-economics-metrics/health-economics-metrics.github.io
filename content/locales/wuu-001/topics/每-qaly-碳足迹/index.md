# 每 QALY 碳足迹

每 QALY 碳是一个效率比——干预个碳排放（或避免个排放）除以伊交付个 QALY——直接类比每 QALY 成本，让干预个碳效率好搭成本效率一道评估。“碳调整净货币收益”更进一步，用英国 Green Book 官方非交易碳价值把碳影响货币化，搭标准[净货币收益](../净货币收益/)相抵。

## 为啥重要

NICE 搭 NHS 英格兰现在期望环境影响搭成本、QALY 一道考虑。NHS 有公开净零承诺：到2040年直接排放净零，到2045年整个供应链足迹净零。NICE 卫生技术评估手册（PMG36）把环境可持续性列为技术评估里个新兴考量。对数字健康产品来讲，意思是碳正勒成为价值论证个第四根支柱，搭成本、QALY 搭[效率前沿浪个占优](../占优与效率前沿/)并列——勿是替代任何一个，而是搭得好个商业论证越来越需要报告个维度。

## 数学

```
Carbon per QALY = total_emissions_tonnes_co2e / total_qalys
  (a negative value means net emissions AVOIDED per QALY gained — a
  double win: better health and lower carbon)

Monetized carbon impact = emissions_tonnes_co2e × carbon_value_per_tonne
  (negative emissions × positive value = a negative cost, i.e. a benefit)

Carbon-adjusted NMB = net_monetary_benefit − monetized_carbon_impact
```

搿拿成本/QALY 效率前沿个想法延伸出第二根轴——每 QALY 碳——同样个“画出所有方案看阿个被占优”逻辑（参见[占优与效率前沿](../占优与效率前沿/)），套到碳而勿是成本浪。

## 实例

一个远程医疗服务代替面诊，每年避免5,000次开车出行，每次约8kg CO2e——避免40吨 CO2e，用负排放数字表示（−40.0吨），并交付每年25个 QALY：

```
Carbon per QALY = −40.0 / 25.0 = −1.6 tonnes CO2e avoided per QALY gained
```

用 Green Book 非交易碳价值（示意数字，2023年非交易中心值 ≈ £269/吨 CO2e——Green Book 每年更新碳价值，用于实际分析前要重新核对）：

```
Monetized carbon impact = −40.0 × £269 = −£10,760
```

−£10,760个“成本”就是£10,760个收益。假使干预单独个净货币收益是£500,000：

```
Carbon-adjusted NMB = £500,000 − (−£10,760) = £510,760
```

碳节省是给案子加分而勿是减分——搿就是负排放框架要显出来个双赢。

## 搭软件工程个关系

搿是搭 AI/云经济学眼门前活生生个交汇：训练搭运行 AI 模型个算力碳足迹现在是 NHS 采购里个实打实科目，因为超过一定门槛个 NHS 供应商合同要求碳减排计划。[云单位经济学](../云单位经济学/)已经跟踪每单位算力产出个成本；每 QALY 碳是将来拿搿个模块搭推理单位经济学扩展到环境维度个“每次推理碳成本”指标个天然模板，虽然搿个指标还勿存在。

## 常见个坑

- **范围边界做手脚**：只算直接（范围1）排放、排除供应链（范围3）排放，而后者通常是数字健康产品实际足迹个大头。
- **用过时碳价值**：Green Book 每年更新非交易碳价值，所以引用个任何 £/吨数字侪要注日期，勿能当固定常数引。
- **拿“碳高效”代替“成本有效”**：低碳、低价值个干预照样是 NHS 资源个差用法。碳是搭成本、QALY 并列个第四根支柱，勿是替代两者。

## 来源

- NHS England, "Delivering a Net Zero National Health Service" (2020, updated 2022). <https://www.england.nhs.uk/greenernhs/publication/delivering-a-net-zero-national-health-service/>
- HM Treasury, The Green Book: Carbon Values supplementary guidance (updated annually; non-traded central value ≈ £269/tCO2e, 2023 — date any citation). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
