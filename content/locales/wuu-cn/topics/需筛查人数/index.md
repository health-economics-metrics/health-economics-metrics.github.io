# 需筛查人数（NNS）

NNS 是按人群基线风险搭早发现早治疗达到个相对风险降低，勒规定随访期内要防止**一个**不良结局必须筛查（勿单是治疗）个人数。伊是 NNT 勒筛查项目层面个对应物：NNT 问要*治*几化人防一个结局；NNS 问要几化人走完整条*筛查再治疗*路径。

## 为啥重要

Rembold 1998年专门引入 NNS，让筛查项目好搭治疗勒同一基础浪比较，因为筛查检测个标题相对风险降低藏起两样治疗呒没藏个物事：实际被邀请筛查人群个基线风险，以及人人筛查侪承担检测成本搭假阳性负担、勿单是后来受益个少数人。英国国家筛查委员会个成本效果关口（参见[筛查经济学](../筛查经济学/)）正建立勒搿个区分浪——勒低基线风险人群里相对风险降低惊人个筛查项目，NNS 照样可能好几千，到辰光每防止一个结局个项目成本才是真问题。

## 数学

```
NNS = 1 / (baseline_risk × relative_risk_reduction)

baseline_risk           = probability of the outcome in the screened
                           population over the follow-up period (0–1)
relative_risk_reduction = proportional risk reduction achieved by
                           screening-enabled early treatment (0–1)

Program cost per outcome prevented = NNS × cost_per_screen
```

直接搭 [NNT](../需治疗人数/) 比：NNS 拿整个筛查 → 诊断 → 治疗漏斗个有效性折进一个数字，而 NNT 假定病人已经确诊、开始治疗。

## 实例

一个筛查项目个目标人群研究期内基线事件风险2%（`baseline_risk = 0.02`），早发现达到相对风险降低25%（`relative_risk_reduction = 0.25`）：

```
NNS = 1 / (0.02 × 0.25) = 1 / 0.005 = 200

200 people must be screened to prevent one outcome.

At £50 per screen:
Programme cost per outcome prevented = 200 × £50 = £10,000
```

要拿搿£10,000数字搭结局本身个成本、伊本来要损失个 QALY 比——搭[预防经济学](../预防经济学/)对预防项目做个比较一样。

## 搭软件工程个关系

NNS 就是“要几化用户、事件或请求走过检测或分诊流，才抓到一个值得处理个真阳性”——直接关系到基于告警个监测搭分诊系统：目标病症患病率低，NNS 虚高，搭阳性预测值崩脱一个道理（参见[筛查经济学](../筛查经济学/)搭[临床 AI 评价](../临床-ai-评价/)）。一条监测规则每抓一个真问题要处理200个事件，只有当抓到个价值至少是单事件分诊成本200倍辰光才值得跑——搭上头医疗实例一样个算术。

## 常见个坑

- **勿管基线风险依赖**：同一个筛查检测或项目，勒高危人群搭低危人群里 NNS——以及成本效果——大有两样。勿写明计算人群，绝勿引 NNS。
- **数错分母**：NNS 数个是*被筛查*个人，勿是阳性者或开始治疗者——伊已经含了整个漏斗个有效性，所以绝勿能搭只按阳性者计个指标比。
- **跨随访期比较**：随访期越短通常 NNS 越高，因为窗口里观察到个事件少。NNS 数字只有随访时长一样辰光才可比。

## 来源

- Rembold CM. "Number needed to screen: development of a statistic for disease screening." BMJ. 1998;317(7154):307-12.
