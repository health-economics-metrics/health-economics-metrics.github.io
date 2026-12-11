# 流动指标

流动指标衡量工作哪能走过交付系统：周期时间、前置时间、吞吐量、在制品（WIP）搭流动效率。伊拉受 Little 定律支配——就是管医院床位搭等候名单个同一套排队数学。

## 为啥重要

大部分交付时间勿是干活——是等。知识工作个流动效率研究经常发现，事项被实际处理个时间只占经过时间个 **5–15%**；其余是队列。意思是最便宜个加速是消除队列，勿是招人——正是医院病人流项目勒床位浪发现个洞察。任何有[延误成本](../延误成本/)个物事，流动指标定位延误成本积勒阿里。

## 数学

```
Cycle time      = t(finished) − t(started)
Lead time       = t(delivered) − t(requested)     (includes pre-work queue)
Throughput      = items completed / period
WIP             = items started but unfinished
Flow efficiency = active time / (active + wait time) × 100

Little's Law:  average WIP = throughput × average cycle time
               (equivalently: cycle time = WIP / throughput)
```

Little 定律是杠杆：吞吐固定辰光，砍 WIP 按比例砍周期时间。医院也靠伊运转：`占用床位 = 每日入院 × 住院时长`。

## 实例

一个团队有40个在制事项，每周完成10个：周期时间 = 40/10 = 4周。伊拉设 WIP 上限，砍到15：周期时间 = 15/10 = **1.5周**——同样个人、同样个吞吐，交付快62%，纯靠队列纪律。

用 CoD 定价：假使事项平均每周延误成本£3,000，每个事项现在少排队2.5周：每周10个 × 2.5 × 3,000 = **每周消除£75,000延误成本**——靠一个勿花钞票个政策改变。

医院镜像：每天40个入院 × LOS 6.0天 = 240张床；把 LOS 里个非临床等候砍到5.6天，空出16张床（[住院时长](../住院时长/)）——同一条定律、同一个杠杆。

## 搭软件工程个关系

流动指标是交付工程搭卫生运营个共同语言：

- **PR 子阶段基准**（LinearB，约800万个 PR）：精英接手时间 &lt; 7小时、评审 &lt; 6小时、总周期 &lt; 约26小时——接手时间是纯队列，头一个要攻个物事。
- **[等候名单](../等候名单影响/)**是积压任务；**[RTT](../转诊到治疗/)** 是前置时间；**[床位占用](../节省床日/)**是 WIP。改进双向搬：WIP 上限 ↔ 入院削峰；队列时间埋点 ↔ 路径阶段跟踪。
- 两个领域里流动效率低于15%侪正常，两个侪藏起伊，因为*人*忙个辰光*工作*勒等——量工作个钟，勿是量工人个。

## 常见个坑

- **崇拜利用率**：把工人利用率推向100%，排队时间非线性爆炸（M/M/1：等待 ∝ ρ/(1−ρ)）——就是95%占用个医院堵死、95%分配个团队停滞个原因。
- **偏态分布浪取平均**：周期时间是重尾个；用百分位数（p85）预测，勿是均值。
- **靠上游拒收工作来砍 WIP**还叫流动改进——需求呒没消失，只是排到测量边界外头（医院版：救护车勒急诊门口排队）。

## 来源

- Little's Law and flow metrics overviews. <https://agility-at-scale.com/safe/lpm/flow-metrics/> ; <https://getdx.com/blog/flow-metrics/>
- LinearB engineering benchmarks. <https://linearb.io/resources/engineering-benchmarks>
- Reinertsen DG, *The Principles of Product Development Flow*.
