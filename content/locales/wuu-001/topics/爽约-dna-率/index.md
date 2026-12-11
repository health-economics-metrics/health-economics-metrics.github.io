# 爽约（DNA）率

爽约率是已预约门诊里病人既勿到场也勿取消个百分比。临床医生、诊室、号源侪付过钞票了；啥也呒没发生。伊是医疗里最纯粹个浪费指标——也是最好用软件解决个之一。

## 为啥重要

NHS 英格兰数字（2019）：爽约个全科预约每年超过1,500万次，每次约£30——超过每年**£216M**——医院门诊爽约约每年800万次（约6.4%预约），每个错过号源平均约**£160**。因为一条提醒个边际成本只有几便士，挽回个价值却是一个人员齐备个临床号源，减少爽约是数字健康里 ROI 算术最好个几项之一，所以短信提醒、便捷改约、预测性超额预订属于最早得到证明个数字健康成功案例。

## 数学

```
DNA rate = DNAs / booked appointments × 100

Value of reduction = appointments × ΔDNA rate × value per recovered slot

value per recovered slot: the slot is refilled (activity value / waiting-list
reduction) or it is not (staff time partially reusable) — mechanism matters,
as with bed-days-saved.md.
```

## 实例

一个门诊部：每年200,000个预约，爽约率8%。提醒加改约服务（一键改约短信、交通信息、无障碍格式）拿爽约率降到5.5%。

```
Recovered slots = 200,000 × 0.025 = 5,000/year
Refilled from the waiting list at ~£160 average outpatient value:
  5,000 × £160 = £800,000/year of recovered activity
Service cost: 200,000 × £0.40 = £80,000/year

Return ≈ 10:1, plus 5,000 waiting-list patients seen sooner
(see waiting-list-impact.md and referral-to-treatment.md).
```

效果量（2.5个百分点）是现实个：提醒 RCT 一致显示爽约相对减少25–40%。

## 搭软件工程个关系

- **搿是排程系统问题**：提醒、自助改约、取消后等候名单自动回填、驱动定向超额预订个爽约预测模型。每一样侪是普通软件工程，经济理由却清楚得少见。
- **工程类比**：预留产能个爽约——订了但闲置个 CI 时段、预留云产能、会议室、面试小组。经济学搬得过来：便宜个自动提醒（或者自动释放闲置预留）挽回昂贵个已承诺产能。
- **预测伦理预告**：用出勤数据训练个爽约模型编码了贫困搭就医障碍；拿伊来*降低*可能勿来者个优先级会放大勿公平，拿伊来*支持*出勤（交通帮助、电话替代）会减少勿公平。参见[覆盖与公平](../覆盖与公平/)。

## 常见个坑

- **拿取消后改约算两遍挽回价值。**
- **给呒没回填个挽回号源估价**——发了提醒个空号还是空个。
- **追求爽约归零**：最后几个百分点是面对真实障碍个病人；惩罚做法（爽约 N 次就除名）靠抛弃病人来压低指标。

## 来源

- NHS England, "Missed GP appointments costing NHS millions" (2019). <https://www.england.nhs.uk/2019/01/missed-gp-appointments-costing-nhs-millions/>
- DNA cost summaries. <https://www.deep-medical.ai/cost-of-missed-nhs-appointments/>
