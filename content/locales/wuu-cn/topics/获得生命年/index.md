# 获得生命年（LYG）

获得生命年是归因于一项干预个额外生存，勿做质量调整：就是有搭呒没干预两条生存曲线之间个面积。等值获得生命年（evLYG）是现代变体，对一切生命延长一视同仁。

## 为啥重要

LYG 是最原始个健康结局：人多活几长辰光？质量数据缺失辰光、面对怀疑 QALY 个听众辰光，以及生存曲线是主要试验产出个肿瘤领域，伊就要紧。**evLYG**（美国 ICER 研究所搭成本/QALY 并列使用）出于伦理理由：QALY 按病人效用给延长个一年估价，所以延长残疾人个生命“算得少”——evLYG 对每延长个一年按固定效用估价，消除搿种歧视。

## 数学

```
LYG = mean survival_new − mean survival_comparator
    = area between survival curves (restricted to the time horizon)

QALY view of life extension:  extension × patient utility
evLYG view of life extension: extension × fixed utility (ICER uses ~0.851,
                              the average US population utility)
```

经济模型里两者侪要[贴现](../贴现搭时间偏好/)。

## 实例

医院里一个脓毒症早期预警算法：建模显示更早用抗生素每年避免12例死亡；搿些病人个平均年龄给出每人8个剩余生命年，效用0.7。

```
LYG   = 12 × 8            = 96 life-years/year
QALYs = 96 × 0.7          = 67.2
evLYG = 96 × 0.851        = 81.7
```

按每个 QALY £20,000，QALY 框架给生存估价每年£1.34M；evLYG 框架是£1.63M。差额恰恰就是关于效用0.7个一个生命年是否值“完整”一年个70%个伦理判断。认真个卷宗两个侪报。

## 搭软件工程个关系

- 生存分析是共享工具箱：病人个 Kaplan-Meier 曲线搭*服务*个曲线（故障时间、流失时间）是同样个数学。可靠性投资带来个“获得服务年” = 系统有搭呒没投资两条生存曲线之间个面积——比单点 MTTF 主张老实。
- evLYG 对工程也有指标设计警示：任何拿“团队质量”因子给产出加权个生产力指标，会系统性低估受限或吃力团队个改进——有辰光侬就是要有意用等值变体。

## 常见个坑

- **中位生存对平均生存**：经济模型需要均值（曲线下面积）；试验常拿中位数做标题。偏态分布里两者差得多。
- 慢性病里**超出试验随访个外推**占 LYG 模型值个大头——要写明外推模型并做[敏感性分析](../敏感性分析/)。
- **用观察性前后数据声称避免死亡**却勿调整病例组合搭长期趋势。

## 来源

- York Health Economics Consortium glossary: life-years gained. <https://yhec.co.uk/glossary/life-years-gained/>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
