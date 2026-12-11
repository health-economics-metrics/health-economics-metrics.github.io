# 总拥有成本（TCO）

TCO 是系统整个生命周期个全部成本：购置或建设、集成、运行、维护、支持、培训搭退役。让人勿适意个基线是：**维护占软件 TCO 个50–80%**——大约四分之三个终身成本是*上线以后*才来。

## 为啥重要

卫生技术评估老早就学到药价勿是药个成本——给药、监测、处理副作用侪要进模型。只算建设/许可成本个软件商业论证，重复了天真药价个错误，系统性低估喂进每个 [ICER](../增量成本效果比/) 搭[预算影响](../预算影响分析/)个成本侧。对 NHS 采购，TCO 规矩让数字产品个成本效果主张保持老实——看上去便宜个选项就输勒搿搭。

## 数学

```
TCO = initial cost (build/licence + integration + data migration + training)
    + Σ_t [operations + maintenance + support + infrastructure + upgrades
           + compliance/assurance]_t / (1 + r)^t
    + decommissioning cost (exit, data extraction, parallel running)

Horizon: 3–5 years commercial, system-lifetime for clinical infrastructure
r: 3.5% public sector (Green Book), 8–12% commercial
Benchmarks: annual maintenance ≈ 15–20% of build cost; ~78% of lifetime
TCO post-launch; ignore decommissioning and vendor lock-in prices itself.
```

## 实例

一套电子观察系统两个选项，5年范围：

```
                        Vendor SaaS     In-house build
Year 0 (licence/build)  £250,000        £900,000
Integration + training  £180,000        £150,000
Annual run (yrs 1–5)    £120,000/yr     £190,000/yr  (hosting + 1.5 FTE maint.)
Exit/decommission       £60,000         £30,000

Undiscounted TCO        £1,090,000      £2,030,000
```

自研选项个工程估计（£900k）只有伊真实 TCO 个44%——而且建设估计本身通常超支30–40%（参见[自研还是采购](../自研还是采购/)）。除非内部方案交付实质性勿同个*结局*，否则适用[成本最小化](../成本最小化分析/)逻辑，SaaS 赢约£940k。

## 搭软件工程个关系

工程师鼓吹自研辰光低估了本领域自家个维护数据：每年维护花建设成本15–20%个规则意思是，每个£1M个系统悄悄承诺将来每年£150–200k个产能——搿笔负债应该搭[技术债](../技术债/)记勒同一张心里个资产负债表浪。TCO 也是本仓库每个指标个成本那一半：每次部署成本、[云单位经济学](../云单位经济学/)，以及 HTA 对药品申办方强制个分母规矩。侬个产品价钱受质疑辰光，包含在位方真实运行成本个 TCO 比较通常是最有力个重新表述。像上头搿样个多年 TCO 数字是好多成本明细项跨时间个总和——当模型必须对账到便士，为啥搿个总和要用精确十进制而勿是浮点，参见[货币安全个成本汇总](../货币安全个成本汇总/)；拿 TCO 总额按成本中心拆分又勿丢便士，参见[精确到分个成本分摊](../精确到分个成本分摊/)。

## 常见个坑

- **锚定上线成本**：按第0年成本比选项，到第3年排名反转。
- **内部人工免费谬误**：内部维护按零算，因为“团队反正发工钿”——参见[机会成本](../机会成本/)。
- **勿管退出成本**：数据出口费、合同终止、并行运行是“便宜”SaaS 变贵个地方。
- **违反同一范围**：拿3年 SaaS TCO 搭10年建设摊销比（参见[时间范围](../时间范围/)）。

## 来源

- IBM, total cost of ownership. <https://www.ibm.com/think/topics/total-cost-of-ownership>
- Software maintenance cost benchmarks. <https://pegotec.net/software-maintenance-cost-percentage-2026-industry-benchmarks/>
