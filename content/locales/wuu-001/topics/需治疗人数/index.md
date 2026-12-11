# 需治疗人数（NNT）

NNT 是勒指定时间段内，要让**多一个**病人受益需要接受干预个病人数。伊拿百分比风险降低——容易误导——换成人人好推理个“每获益要费几化功夫”单位。

## 为啥重要

“心脏病发作减少25%！”听上去很决定性。假使5年基线风险是4%，绝对降低就是1个百分点，所以**100个人要吃5年药才有1个受益**——而100个人侪付成本搭副作用。NNT 是相对风险营销个解药，所以循证医学拿伊打头。他汀一级预防：5年里每避免一次心脏病发作 NNT ≈ 50–100。伊个镜像 **NNH**（需伤害人数）数每伤害一个人要治几化人。

## 数学

```
ARR = control event rate − treatment event rate   (absolute risk reduction)
NNT = 1 / ARR

NNH = 1 / (harm rate_treatment − harm rate_control)

Economic bridge:
cost per event prevented = NNT × cost per treatment course
```

总归要写明时间段搭基线人群——呒没两者，NNT 呒没意义。

## 实例

医院里一个跌倒预测系统标记高危病人做干预（床传感器、评估、看护）。试验：有伤害跌倒从入院个3.2%降到2.4%。

```
ARR = 0.8 percentage points → NNT = 1/0.008 = 125
   (125 patients must get the intervention bundle to prevent 1 injurious fall)

Intervention cost ≈ £40/patient → cost per fall prevented = 125 × 40 = £5,000
Cost of an injurious inpatient fall (extra stay, imaging, litigation) ≈ £12,000
Net: prevention pays ~2.4:1 — and the QALY gain is on top.
```

注意 NNT 哪能让主张保持老实：“跌倒减少25%”搭“每治125个病人防一次跌倒”是同一个结果，说服力勿同。

## 搭软件工程个关系

NNT 是任何对好多条目起作用、抓少数几条个门或检查个对头单位：**“为抓一个会进生产个缺陷，要有几化个 PR 过 AI 评审门。”**假使门每抓一个真问题要审400个 PR（NNT = 400），每个费开发者4分钟注意力，抓一个花约27开发者小时——拿搿个搭伊防住个事故成本比。NNH 对应假阳性：每几化个 PR 出一次*假*标记，每次费几化注意力搭信任？筛查式工具（linter、安全扫描器、异常检测）应该带 NNT/NNH 算术发布——低患病率为啥让搿些数字残酷，参见[筛查经济学](../筛查经济学/)。[需筛查人数](../需筛查人数/)是高一层个类似数字，针对整个筛查后治疗项目而勿单是治疗。

## 常见个坑

- **呒没时间段**：“NNT = 50”啥也呒没讲；“5年内 NNT = 50”才是主张。
- **基线风险移植**：勒高危试验人群算个 NNT，勒低危部署人群里就垮脱。
- **勿管 NNH**——NNT 400、NNH 3个门是扰民发生器，勿是安全系统。

## 来源

- Laupacis A, Sackett DL, Roberts RS. "An assessment of clinically useful measures of the consequences of treatment." NEJM 1988. <https://pubmed.ncbi.nlm.nih.gov/3374545/>
- TheNNT explained. <https://www.thennt.com/thennt-explained/>
