# 占优与效率前沿

假使另一个方案花得更少*并且*产出更多，一个方案就被**占优**。**效率前沿**是剔除被占优方案以后剩下来个：要多得就得多花个选择集合。

## 为啥重要

勒任何阈值或者预算个争论之前，卫生技术评估先剔除啥人侪勿应该选个方案。拿每个方案画勒成本—效果平面浪、画出前沿，是五分钟个功夫，常常直接砍脱一半候选名单。增量比较（[ICER](../增量成本效果比/)）然后只*沿前沿*算，每个方案搭下一个最便宜个非占优方案比——有更好个中间方案辰光，绝勿拿“啥也勿做”来比。

## 数学

```
Strict dominance:   A dominates B if Cost_A ≤ Cost_B and Effect_A ≥ Effect_B
                    (with at least one strict inequality)

Extended dominance: B is ruled out if a mix of A and C achieves more effect
                    per pound — detected when ICERs decrease as you move up
                    the frontier. Valid frontier ICERs must be increasing.
```

步骤：按效果排序方案；剔除严格占优个；计算相邻方案两两 ICER；剔除 ICER 高过下一个更有效方案个（扩展占优）；重复到 ICER 单调递增为止。

## 实例

减少预约爽约个四个方案（效果 = 每年挽回个预约数）：

```
Option          Cost/yr    Recovered
Do nothing      £0         0
SMS reminders   £20,000    2,000
Phone calls     £120,000   2,200
SMS + AI triage £90,000    3,500
```

电话被短信 + AI 分诊**严格占优**（花得多、挽回少）。前沿：啥也勿做 → 短信 → 短信 + AI。

```
ICER(SMS vs nothing)   = 20,000 / 2,000  = £10 per appointment recovered
ICER(SMS+AI vs SMS)    = (90,000 − 20,000) / (3,500 − 2,000) = £46.67 per appointment
```

ICER 递增 → 前沿有效。按每挽回一个医院预约省大约£160（参见[爽约率](../爽约-dna-率/)），前沿两步侪值得走；电话中心方案根本勿应该进委员会。

## 搭软件工程个关系

任何工具决策侪画同样个图：一条轴是每年成本，另一条是量到个结果（省脱小时、避免事故、放行部署）。勒前沿左上方个点，勒大家争预算之前就剔脱。搿把供应商选型从功能清单辩论变成“侬被占优了，会议结束”。也暴露企业常见做法：为了边际一点好处买最贵个——只有当增量单位个增量价格是组织明知也愿意付个，才算正当。

## 常见个坑

- **啥侪搭基线比**，而勿是搭前沿浪下一个方案比——搿样藏起更便宜个近似物，让贵个方案显得好看。
- 把要紧物事藏起来个**单一维度效果分**；假使有两个结果算数，要么站得住脚地合并（参见[成本效用分析](../成本效用分析/)），要么画两条前沿。
- **忘脱勿确定性**：靠近前沿个方案勒[敏感性分析](../敏感性分析/)下可能换位置。

## 来源

- York Health Economics Consortium glossary: dominance. <https://yhec.co.uk/glossary/dominance/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
