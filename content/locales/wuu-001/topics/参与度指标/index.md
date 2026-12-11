# 参与度指标

参与度指标衡量用户实际用一个健康应用几化：DAU/MAU 粘性、会话频率搭时长、功能使用。勒数字健康里，参与度勿是虚荣——伊是**剂量**：任何临床效果侪必须通过个暴露。

## 为啥重要

留勒瓶子里个药啥人也治勿好；呒没安装或者呒没打开个应用是同样个失效模式。消费级健康产品个每个卫生经济学主张侪要乘过参与度——试验里显示个效力是勒某个使用水平浪量个，现实价值随部署使用量接近搿个水平个程度伸缩。标准产品基准：一般移动应用 DAU/MAU 约**20%算健康**，&gt;25%算出众；健康应用常常更低。

## 数学

```
Stickiness (DAU/MAU) = daily active users / monthly active users × 100
Session metrics      = sessions/user/period; avg duration = total time / sessions
Feature engagement   = users performing key action / active users

Dose-response framing (the health-economics upgrade):
  realized effect ≈ trial effect × f(actual usage / trial usage)
  where f comes from dose-response analysis — see the "effective
  engagement" concept in adherence-and-persistence.md: enough usage
  to achieve the intended outcome, which may be modest and finite
```

## 实例

一个血压应用个关键研究显示，每周记录≥4次读数个用户收缩压降低6 mmHg。部署勒50,000个注册用户：

```
MAU 20,000 (40%); of those, logging ≥4×/week: 7,000
Effective-dose users = 7,000 / 50,000 = 14% of the registered base

Population-level effect ≈ trial effect delivered to 14%, not 100%:
any economic model quoting "50,000 users × 6 mmHg" overstates ~7×.
Honest model: 7,000 × full effect + partial credit (from dose-response
data, if any) for the 13,000 sub-threshold users.
```

搿个乘法——经参与度漏斗到有效剂量——是数字健康经济学最常见个虚胀处。

## 搭软件工程个关系

工程师掌管参与度漏斗，所以伊拉掌管一个*临床*变量：入门摩擦、通知策略、加载时间、离线韧性，侪挪动交付个剂量。两条设计含义：给**有临床意义个动作**（记录个读数、完成个课程）埋点，勿是打开次数——靠通知弹跳会话堆出来个 DAU 是剂量造假；把参与度目标当*足量*目标，勿是最大化——一个每周5分钟达成结局就让开个应用，临床浪理想、指标浪“差”（有效参与见[依从与持续](../依从与持续/)）。参与工作本身个价值用上头个人群效应模型算：有效剂量占比提高2个点就是一行可量化个 QALY。

## 常见个坑

- **拿参与当结局**：使用是手段；结局是 [PROM](../患者报告结局/) 或临床终点。
- **双峰使用浪取平均**：健康应用人群分成忠实用户搭幽灵用户；均值啥人也呒没描述——按队列分。
- **暗黑模式虚增剂量**：连续打卡搭内疚通知抬高指标，却好伤害健康应用服务个焦虑人群；临床产品要守临床伦理。
- **供应商基准个出处**：大多数公开参与度基准来自分析供应商，勿是同行评审；要对照自家个试验校准。

## 来源

- App engagement benchmarks. <https://getstream.io/blog/app-retention-guide/>
- Health app KPI guides. <https://www.darly.solutions/blog/key-metrics-for-health-apps-success-a-guide-to-kpis-and-outcomes>
- Yardley L, et al. on effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
