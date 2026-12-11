# AI 监管评价

支配医疗里 AI 个监管框架——FDA 个软件即医疗器械（SaMD）制度加**预定变更控制计划（PCCP）**，以及 NHS AI in Health and Care Award 之类个真实世界评价项目——以及伊拉经济浪花几化、能让啥成为可能。

## 为啥重要

监管决定**市场进入个证据成本**搭**每次后续模型更新个成本**——对 AI 产品，后者常常更要紧。FDA 传统模式（锁定模型；变更要重新许可）让持续改进经济浪残酷。**PCCP 指南（2024年12月定稿）**改变了经济学：厂商好预先授权*指定个*将来模型更新——计划修改个描述、修改规程（每项哪能验证）搭影响评估——批准过个改进发布勿用新申报。超过1,000个 AI 赋能器械获得 FDA 授权；FDA 现在也探查真实世界性能监测（预先指定指标：基线 FP/FN 率、校准漂移、域偏移指示）。

## 数学

PCCP 就是套到受监管模型浪个 [DORA 前置时间](../dora-指标/)经济学：

```
Cost per model update (traditional) = re-submission cost + review delay × CoD
Cost per model update (PCCP-scoped) = protocol-execution cost only

Update economics over a product life:
  N updates × (submission cost + months of review × cost-of-delay per month)
  vs one-time PCCP authoring cost + N × protocol executions
```

NHS AI Award 模式个指标集比准确度更广：独立真实世界评价评估临床表现、工作流/实施效应搭经济影响——就是把完整个[效力 → 效果 → 成本效果](../ai-开发者生产力/)管线制度化。

## 实例

一家放射 AI 供应商计划3年里每季度改进模型（12次更新）：

```
Traditional: 12 × (£80k submission + 4 months × £50k/month delayed-benefit CoD)
           = 12 × £280k = £3.36M
PCCP route:  £250k PCCP authoring + 12 × £30k protocol execution = £610k
Saving ≈ £2.75M — and patients receive each improvement ~4 months sooner:
12 × 4 months × the update's clinical benefit, a QALY line in its own right.
```

PCCP 是监管方承认**部署频率有临床价值**——本仓库个总因果链，得到监管者背书。

## 搭软件工程个关系

把 PCCP 工程做好是软件问题：预先指定评估套件、版本化数据集、自动化验证管线、漂移监测——持续部署个受监管表亲，“部署门”是经过验证个规程而勿是代码评审。评估基础设施成熟个团队（[AI 质量指标](../ai-质量指标/)）便宜地拿到 PCCP；呒没个团队发现监管约束其实是工程成熟度约束。对进 NHS 个产品，平行个栈是 DTAC（临床安全、数据保护、互操作）加 [NICE ESF](../nice-证据标准框架/) 证据分级——全部当市场进入 [TCO](../总拥有成本/) 做预算。

## 常见个坑

- **PCCP 范围蔓延个梦**：只有*指定个*修改类型预先授权；架构变更或新预期用途照样要完整审查。
- **真实世界漂移呒没监测**：按上市性能授权 + 人群悄悄漂移 = 产品勒许可包络外运行；监测既是监管期望也是自我保护。
- **混淆许可搭价值**：FDA/UKCA 许可 ≠ 有人肯付钱——搿是单独跑个 [HTA](../卫生技术评估/) 关卡。

## 来源

- FDA, AI-enabled device software / SaMD. <https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-software-medical-device>
- PCCP implementation guidance analysis. <https://intuitionlabs.ai/articles/fda-pccp-implementation-guide-ai-ml-samd>
- NHS England, lessons from AI in Health and Care Award real-world evaluations. <https://www.england.nhs.uk/long-read/planning-and-implementing-real-world-ai-evaluations-lessons-from-the-ai-in-health-and-care-award/>
