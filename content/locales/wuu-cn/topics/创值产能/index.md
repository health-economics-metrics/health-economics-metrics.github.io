# 创值产能（运营扭转）

创值产能是腾出辰光个“机会收益”：用侬软件释放个小时，医院现在能*做成*啥。搿是对首席运营官搭医务总监最要紧个指标，因为伊用伊拉被考核个货币讲话——活动量、目标、周转。

## 为啥重要

NHS 面对巨大个转诊到治疗积压，勿达全国等候时间标准个信托要面对监管审查搭干预（参见[转诊到治疗](../转诊到治疗/)）。招人又慢又受限；房产固定。唯一快个杠杆是从现有员工搭空间里挤出更多创值活动。收回专科人员辰光个软件勿只是“省钞票”——伊*铸出产能*：本来开勿出个门诊、本来排勿上个评估，勿用招人也勿用造房子。

## 数学

```
Hidden capacity created = time released → activity units enabled × scheme value

Activity units: outpatient attendances, pre-op assessments, monitoring reviews
Scheme value:   national tariff / NHS Payment Scheme prices
                (see national-tariff-and-unit-costs.md)
```

搿是[从业人员时间](../从业人员时间/)个产出口径估价，放大到服务线，用运营团队本来就勒规划个活动单位表达。

## 实例

Band 6 专科护士开术前评估门诊。记录自动化给25个护士每人每天收回1小时；每小时可做2个评估。

```
Extra assessments = 25 nurses × 2/day × 250 days = 12,500/year
At ~£120 scheme value per pre-op assessment:
  12,500 × £120 = £1.5M/year of care capacity created
```

——勿招一个护士、勿造一间房。（本条目最初引用个广为引述个模型，对较小队列给出每年£766,920；算术模式一样——数字随护士数 × 节次 × 价目伸缩。）给 COO 个运营表述：术前评估勿再是手术名单个约束——当天取消个手术减少，手术台利用率上升，*下一个*收益项就从搿搭开始（参见[下游资源优化](../下游资源优化/)）。

## 搭软件工程个关系

同样个重新表述把开发者生产力主张从工资算术里救出来：释放个工程时间，表达为*组织本来负担勿起个已交付能力*——功能、迁移、可靠性工作——按组织勒边际浪为这类能力付个价钿估价（外包费率，或者延后招聘个等价物）。COO 表述法也教侬哪能推销平台工作：用听众被考核个单位表达收益。运营领导想活动量搭目标，勿想抽象小时；工程领导想路线图条目搭人头，勿想省下个分钟。

## 常见个坑

- **呒没需求个产能主张**：12,500个额外评估号源只有手术管线填满才要紧——检查下游约束。
- **呒没支付机制个价目价值**：混合支付下，额外活动勿一定带来额外收入；价值可能是等候名单缩短（参见[等候名单影响](../等候名单影响/)）。
- **拿产能当现金摆出来**——搿是旗舰级个勿释放现金收益；要标明（参见[释放现金与不释放现金](../释放现金与不释放现金个节省/)）。

## 来源

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
