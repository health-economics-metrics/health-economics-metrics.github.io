# 再入院率

30天再入院率是出院病人里30天内以急诊身份返回个百分比。伊是卫生系统典型个*出院质量*指标——并带直接个财务处罚。

## 为啥重要

再入院意味着头一次出院呒没“站住”：过早出院、用药交接失败、呒没随访，或者缺社会支持。付钱方明确处罚——美国医院再入院减少计划最多扣脱医院3%个 Medicare 付款；NHS 历史浪对可避免个30天急诊再入院勿付钱。所以避免再入院是少数对提供方*直接*现金相关、而勿只是产能个收益类别之一。

## 数学

```
Readmission rate = emergency readmissions within 30 days / index discharges × 100

Risk-standardized comparisons adjust for case mix; penalty programmes
compare observed vs expected for like hospitals.

Value of avoidance = avoided readmissions × (cost per readmission spell
                     + penalty exposure per readmission)
```

## 实例

一个心衰出院支持应用（症状跟踪、体重预警、用药提醒、护士升级处理）：每年2,000例出院，基线再入院率18%，试验显示用应用后14%。

```
Avoided readmissions = 2,000 × (0.18 − 0.14) = 80/year
Cost per readmission spell ≈ £3,500 → £280,000/year avoided treatment cost
Plus penalty/non-payment exposure on those spells.
App cost: 2,000 × £60 = £120,000/year

Net ≈ +£160,000/year, before any QALY claim for avoided deterioration.
```

要守住个数字是4个百分点个效果：必须来自对照比较，因为再入院率随病例组合搭季节摆动。

## 搭软件工程个关系

再入院是卫生系统个**变更失败率**（参见 [DORA 指标](../dora-指标/)）：30天内“发布”出去又弹回来个工作。类比蛮深——重开工单搭回归事故说明“出院质量”差（验证弱、过早关闭、缺交接文档）；惩罚式核算（修个团队付账，勿是接收团队）改变行为；两个领域学到同一个教训：只推原始吞吐（出院更快、发布更快）而勿投资交接，只是拿看得见个队列变成看勿见个返工。任何庆祝周期时间个团队看板浪，侪应该有一个“30天重开率”。

## 常见个坑

- **改标签做手脚**：再入院编码成观察住院或新病症；要审计定义。
- **全因对相关原因**：30天全因包括真正勿相干个事件；处罚通常用全因，正是因为“相关”好做手脚。
- **病例组合盲区**：服务更重、更穷人群个医院再入院更多，原因勿是任何应用能解决——比较之前要做风险调整。

## 来源

- CMS, Hospital Readmissions Reduction Program. <https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/hospital-readmissions-reduction-program-hrrp>
- NHS Digital, emergency readmissions statistics. <https://digital.nhs.uk/data-and-information/publications/statistical/compendium-emergency-readmissions>
