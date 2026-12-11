# NICE 证据标准框架（ESF）

ESF 是 NICE 规定**数字健康技术需要几化证据、按风险相称**个框架。伊是“NHS 买阿拉个应用之前，阿拉要证明啥？”最接近官方个答案。

## 为啥重要

ESF（2019年首发，2022年更新以覆盖 AI 搭自适应算法）按临床功能拿数字健康技术分级，证据标准**累积**——5组21条标准（设计因素、价值、性能/有效性、经济影响、部署）：

```
Tier A — system services, no direct patient outcome (e.g., e-rostering)
         → basic standards: credibility, data protection, technical assurance
Tier B — inform, simple monitoring, communication (e.g., symptom diary)
         → + evidence of user benefit, appropriate reliability
Tier C — treat, diagnose, or actively guide clinical management
         → + high-quality comparative effectiveness evidence (ideally RCT)
           and economic analysis
```

经济证据方面，大多数级别接受[成本后果分析](../成本后果分析/)；最高风险要求[成本效用分析](../成本效用分析/)。ESF 定义侬个**市场进入证据成本**——像别个建设成本一样做预算。

## 数学

呒没公式——是一张决策表。实际起作用个是商业计算：

```
Evidence investment required = f(tier)
  Tier A: documentation + assurance ≈ £10k–50k
  Tier B: observational/comparative user-benefit study ≈ £50k–250k
  Tier C: RCT-grade comparative study + economic model ≈ £250k–£2M+

Position your product's claims deliberately: claiming "supports clinical
decisions" instead of "informs patients" moves you a tier and can 10× the bill.
```

## 实例

一个用药提醒应用开发商考虑增加剂量调整建议功能。

- 作为提醒应用：**B 级**——一项显示依从性改善个队列研究就够。
- 带剂量建议：**C 级**——比较有效性证据（可能要对常规照护做 RCT）加经济分析。

假使 RCT 花£600k，剂量功能个增量收入每年£200k，功能要保值3年以浪证据成本才回本——ESF 级别一算进价，产品决定看起来完全勿同。好多团队先发 B 级产品，拿 C 级主张分阶段放勒融资后头。

## 搭软件工程个关系

ESF 是本仓库里最好搬个单一治理模式：**工具采用个风险分级证据要求**。内部版：代码格式化器要一个演示（A 级）；声称省时个生产力工具要一个量过个试点（B 级）；自动拦部署或自动写临床代码个 AI 门，全组织推开之前要对照试验级证据（C 级）。相称个证据挡牢两种失败——官僚主义勒死琐碎工具，凭感觉发布影响重大个工具。“带证据期限个临时采用”互补做法参见 [DiGA 快速通道](../德国-diga-快速通道/)。

## 常见个坑

- **凭一厢情愿错分级别**——监管者搭买家按产品*做啥*分级，勿是按营销讲啥。
- **产品做好才补证据**：对呒没埋点或呒没均衡性个已发布产品事后装 RCT，又慢又常常做勿到。
- **达到 ESF 就忘脱别个**：ESF 搭 DTAC（临床安全、数据保护、互操作）并列，AI 还有监管许可——参见 [AI 监管评价](../ai-监管评价/)。

## 来源

- NICE Evidence Standards Framework (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
