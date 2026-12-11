# 预防经济学

疾病发生或进展之前就干预个经济学。头条发现是反直觉个：**大多数预防勿省钱**——伊是以好价钱买健康。Cohen、Neumann 搭 Weinstein 个里程碑式 NEJM 分析发现，勿到20%个预防干预是净节约成本个；其余最多是成本有效。

## 为啥重要

“预防省钱”是卫生政策里重复得最多个错误主张，建立勒伊浪个商业论证会被卫生经济学家拆脱。老实个结构是：预防现在花钱（筛查整个人群、治疗本来永远勿会生病个人个风险因素），后来返还健康——通常以*好*个每 QALY 成本，偶尔节省，有辰光价钱糟得吓人。晓得侬勒阿个区间就是分析。搿个区分有商业意义：当“替 NHS 省钱”卖个预防产品招来一个伊过勿了个审计；当“以£4,000买 QALY”卖，同样个事实就好赢。路径内版本参见[早期干预](../早期干预/)。给预防项目算成本之前，[人群归因分数](../人群归因分数/)先回答规模问题——项目针对个风险因素合理地能消除几化目标疾病负担。

## 数学

```
Net cost of prevention (per person) =
    intervention cost × everyone treated
  − downstream costs avoided × the few who would have progressed
  (both discounted — the avoided costs are years away; see
   discounting-and-time-preference.md)

Cost-saving requires: intervention cost < P(progression) × avoided cost × discount factor
Cost-effective requires only: net cost / QALYs gained < threshold
```

预防悖论：干预成本乘以整个人群；收益只落到反事实里个少数人身浪。

## 实例

一个高血压管理应用提供给100,000个高危成人，每人每年£25。10年里伊防止400例卒中（每例贴现成本£45,000，并损失3个 QALY）。

```
Cost:    100,000 × £25 × 10 yrs (discounted ≈ ×8.3) ≈ £20.8M
Offsets: 400 × £45,000 = £18.0M
Net cost ≈ £2.8M — NOT cost-saving

QALYs gained = 400 × 3 = 1,200
Cost per QALY = 2.8M / 1,200 ≈ £2,300/QALY — outstandingly cost-effective
```

同一个项目，两个事实：现金浪亏脱£2.8M，以 NICE 阈值十分之一买到健康。凭第二个数字出资；绝勿许诺第一个。

## 搭软件工程个关系

左移质量就是预防经济学，连告诫一道。评审、测试、静态分析对*每一处*改动施加成本，为了抓少数会进展到生产事故个问题。缺陷成本曲线（每阶段10–100倍）扮演卒中成本个角色——老实个结论搭卫生一样：左移通常成本*有效*，勿自动成本*节约*，因为大多数标记个问题本来永远勿会变成事故（反事实少数问题）。算一算：每期门禁总成本对实际避免个事故 × 事故成本——同样个实例结构，以 [NNT](../需治疗人数/) 为每抓一次个单位。

## 常见个坑

- **证据只支持成本有效却声称节约成本**——两个领域里预防鼓吹个定义性错误。
- **未贴现个未来抵扣**：15年后个收益按面值。
- **勿管过度诊断/过度治疗成本**：预防也会寻出假性疾病——参见[筛查经济学](../筛查经济学/)。

## 来源

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- Masters R, et al. "Return on investment of public health interventions." JECH 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
