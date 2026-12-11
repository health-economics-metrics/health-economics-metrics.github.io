# 技术债

技术债是代码库里过去图省事个决定隐含个将来成本：欠下个修复工作（**本金**）搭伊对交付个持续拖累（**利息**）。SQALE 之类个量化方法拿伊从比喻变成一笔算得出成本个负债。

## 为啥重要

呒没量化，技术债是抱怨；量化了，就是商业论证。行业基线（CAST Appmarq，1,400个应用 / 5.5亿行代码）：历史浪大约**每行代码 $3.61 技术债本金**，典型代码库个债务比率是重建成本个15–20%，而常用健康线是 ≤5%（SonarQube 个“A”级）。卫生经济学框架正好对得上：债是*慢性病*——勿治就进展，“利息”以交付变慢搭缺陷率升高复利累积，修复搭功能工作争产能，就像预防搭治疗相争。

## 数学

```
SQALE principal   = Σ over violations (remediation time) × developer cost rate
Technical debt ratio (TDR) = remediation cost / redevelopment cost × 100
                    (SonarQube grades: A ≤ 5%, B ≤ 10%, C ≤ 20%, D ≤ 50%)

Interest (the number that justifies paydown):
  interest/year = Δ delivery velocity × value per unit velocity
                + Δ defect rate × cost per defect
Paydown case  = PV(interest avoided over horizon) − remediation cost
                (discounted — see discounting-and-time-preference.md)
```

本金讲负债；**利息**撑投资理由。花£500k本金避免每年£40k利息是亏本生意；避免每年£400k就极好。

## 实例

一个40万行个临床记录集成层：SQALE 本金 3,800小时 × £75 = **£285k**；TDR ≈ 12%（C 级）。量到个利息：碰搿一层个团队周期时间比全资产基线长40%，变更失败率高一倍。搿一层吃脱每年6,000开发小时：

```
Interest ≈ 6,000 × 0.40 × £75      = £180,000/year (velocity drag)
         + 12 extra failures × £8,000 = £96,000/year (rework/incidents)
         ≈ £276,000/year

Remediate the worst 30% of principal (£85k) targeting hotspots → modelled
interest reduction 60%: saves ~£166k/year. Payback ≈ 6 months.
```

热点靶向要紧：债息集中勒变更频率 × 债密度最高个地方——修难得碰个债啥也买勿到，就像治永远勿会进展个病（[预防经济学](../预防经济学/)）。

## 搭软件工程个关系

升级技术债论证个卫生经济学进口货：拿资产表达成**负担清单**（[DALY](../伤残调整生命年/) 式——丧失个健康工程年勒阿里？）；用进展数学老实论证还债（通常成本有效，勿是节约成本）；按[严重度缺口](../qaly-缺口与严重度修正/)给最差系统个修复加权；大型修复提案附一份经得起[避免个下游成本](../避免个下游成本/)规则个抵扣分析——概率加权、贴现、只算一次。

## 常见个坑

- **只报本金**：一个吓人大数字呒没利息估计，啥也证明勿了。
- **字面相信工具生成个债务数字**：SQALE 数违规条数；伊漏脱架构债（贵个那种）又数鸡毛蒜皮。
- **零债乌托邦**：最优债务水平勿是零——债是杠杆；问题是利率几化。
- **“重写就全避免了”**：重写提案要过同样个抵扣规则——反事实成本、概率、贴现。

## 来源

- CAST, technical debt estimation. <https://www.castsoftware.com/glossary/technical-debt-estimation>
- Letouzey J-L, "The SQALE method for evaluating Technical Debt." <https://www.researchgate.net/publication/239763591_The_SQALE_method_for_evaluating_Technical_Debt>
