# 健康经济学指标

一份全面介绍健康经济学数学、实例搭推理方法个入门书。每个文件讲一个指标或概念：定义、为啥重要、数学、实例、搭软件工程个关系、常见个坑，还有来源。

头一趟来？从[机会成本](locales/en-gb-oxendict/topics/opportunity-cost/)、[质量调整生命年（QALY）](locales/en-gb-oxendict/topics/quality-adjusted-life-year/)搭[延误成本（CoD）](locales/en-gb-oxendict/topics/cost-of-delay/)开始——别个一切侪建立勒搿三个想法浪。

## 经济推理基础

- [机会成本](locales/en-gb-oxendict/topics/opportunity-cost/) — 放弃脱个最佳替代方案个价值；为啥固定预算让每个选择侪是一种挤占
- [贴现搭时间偏好](locales/en-gb-oxendict/topics/discounting-and-time-preference/) — 现值，Green Book/NICE 个3.5%比率
- [分析视角](locales/en-gb-oxendict/topics/analysis-perspective/) — 付钱方、提供方还是社会：算啥人个成本
- [时间范围](locales/en-gb-oxendict/topics/time-horizon/) — 成本搭效果要算几长辰光，以及时间范围做手脚
- [边际成本对平均成本](locales/en-gb-oxendict/topics/marginal-vs-average-cost/) — 为啥腾出一张床省勿脱伊个平均成本
- [释放现金与不释放现金个节省](locales/en-gb-oxendict/topics/cash-releasing-vs-non-cash-releasing/) — 对每个“节省时间”主张个诚实考验
- [敏感性分析](locales/en-gb-oxendict/topics/sensitivity-analysis/) — 龙卷风图；阿个假设撑起侬个案子
- [概率敏感性分析（PSA）](locales/en-gb-oxendict/topics/probabilistic-sensitivity-analysis/) — 蒙特卡罗、CEAC、选对个概率
- [完全信息期望价值（EVPI）](locales/en-gb-oxendict/topics/expected-value-of-perfect-information/) — 开试点之前先给试点定价
- [样本信息期望价值（EVSI）](locales/en-gb-oxendict/topics/expected-value-of-sample-information/) — 给一项*具体*提议个研究定价，勿是消除一切勿确定性
- [实物期权估值](locales/en-gb-oxendict/topics/real-options-valuation/) — 给日后扩张分阶段项目个选择权定价，勿是给先收集信息个选择权定价
- [人力资本法与摩擦成本法](locales/en-gb-oxendict/topics/human-capital-and-friction-cost/) — 给损失生产力估价个两种办法，报出来个成本差两倍以浪
- [占优与效率前沿](locales/en-gb-oxendict/topics/dominance-and-efficiency-frontier/) — 剔除啥人侪勿应该选个方案

## 结局度量

- [质量调整生命年（QALY）](locales/en-gb-oxendict/topics/quality-adjusted-life-year/) — 健康价值个通用货币
- [伤残调整生命年（DALY）](locales/en-gb-oxendict/topics/disability-adjusted-life-year/) — 负担一侧个镜像；全球卫生个指标
- [EQ-5D](locales/en-gb-oxendict/topics/eq-5d/) — 大多数 QALY 效用权重背后个工具
- [时间权衡法（TTO）效用提取](locales/en-gb-oxendict/topics/time-trade-off-utility/) — 效用权重实际哪能从应答者身浪提取
- [增量成本效果比（ICER）](locales/en-gb-oxendict/topics/incremental-cost-effectiveness-ratio/) — 每多一单位健康个额外成本
- [支付意愿阈值](locales/en-gb-oxendict/topics/willingness-to-pay-thresholds/) — NICE 个 £20–30k/QALY 搭世界浪别个线
- [统计生命价值（VSL）](locales/en-gb-oxendict/topics/value-of-a-statistical-life/) — 对基于阈值估价个劳动力市场替代办法
- [净货币收益（NMB）](locales/en-gb-oxendict/topics/net-monetary-benefit/) — 价值减成本，做得规范
- [获得生命年（LYG）](locales/en-gb-oxendict/topics/life-years-gained/) — 生存数学，以及 evLYG 公平变体
- [健康调整期望寿命（HALE）](locales/en-gb-oxendict/topics/health-adjusted-life-expectancy/) — 人群层面个健康年数核算
- [QALY 缺口与严重度修正](locales/en-gb-oxendict/topics/qaly-shortfall-and-severity-modifiers/) — 为啥病得更重个人群个 QALY 更值钱
- [工作生产力与活动受损（WPAI）](locales/en-gb-oxendict/topics/work-productivity-and-activity-impairment/) — 缺勤对出勤主义，成本里藏起个一半

## 经济分析类型

- [成本效果分析（CEA）](locales/en-gb-oxendict/topics/cost-effectiveness-analysis/) — 每个自然结局单位个成本
- [成本效用分析（CUA）](locales/en-gb-oxendict/topics/cost-utility-analysis/) — 每 QALY 成本；比较勿同类个干预
- [成本效益分析（CBA）](locales/en-gb-oxendict/topics/cost-benefit-analysis/) — 样样换成钞票；Green Book NPV
- [成本最小化分析（CMA）](locales/en-gb-oxendict/topics/cost-minimization-analysis/) — 证明等效以后挑最便宜个
- [成本后果分析（CCA）](locales/en-gb-oxendict/topics/cost-consequence-analysis/) — 分项列出个表；NICE 对数字健康个偏好
- [预算影响分析（BIA）](locales/en-gb-oxendict/topics/budget-impact-analysis/) — 付得起伐，跟价值是两桩事体
- [投资回报率（ROI）](locales/en-gb-oxendict/topics/return-on-investment/) — 共用个指标，参数要声明
- [社会投资回报（SROI）](locales/en-gb-oxendict/topics/social-return-on-investment/) — 给市场勿定价个物事货币化
- [跨币种 ICER 比较](locales/en-gb-oxendict/topics/cross-currency-icer-comparison/) — PPP 对市场汇率；好翻转采用决定个换算选择

## 卫生系统运营经济学

- [节省床日](locales/en-gb-oxendict/topics/bed-days-saved/) — 主力收益，以及伊个估价陷阱
- [住院时长（LOS）](locales/en-gb-oxendict/topics/length-of-stay/) — 医院个周期时间
- [再入院率](locales/en-gb-oxendict/topics/readmission-rate/) — 卫生系统个变更失败率
- [爽约（DNA）率](locales/en-gb-oxendict/topics/did-not-attend-rate/) — 爽约个预约；最纯粹个浪费指标
- [避免急诊就诊](locales/en-gb-oxendict/topics/emergency-attendance-avoidance/) — 上游干预经济学
- [全国价目表与单位成本](locales/en-gb-oxendict/topics/national-tariff-and-unit-costs/) — NHS 价目册搭成本核算基础设施
- [转诊到治疗（RTT）](locales/en-gb-oxendict/topics/referral-to-treatment/) — 拿18周标准当前置时间指标
- [等候名单影响](locales/en-gb-oxendict/topics/waiting-list-impact/) — 拿省下个小时换成看到个病人
- [从业人员时间](locales/en-gb-oxendict/topics/practitioner-time/) — 给瓶颈产能估价，勿是给工钿估价
- [员工留任](locales/en-gb-oxendict/topics/workforce-retention/) — 流动成本搭倦怠经济学
- [可避免个外包成本](locales/en-gb-oxendict/topics/avoidable-outsourcing-costs/) — 拿付溢价个工作收回来自家做
- [下游资源优化](locales/en-gb-oxendict/topics/downstream-resource-optimization/) — 解开人人侪勒等个搿个角色
- [早期干预](locales/en-gb-oxendict/topics/earlier-intervention/) — 进展之前就治个经济学
- [创值产能（运营扭转）](locales/en-gb-oxendict/topics/value-generating-capacity-operational-turnaround/) — 勿招人就铸出产能
- [硬性现金释放节省（赤字防御）](locales/en-gb-oxendict/topics/hard-cash-releasing-savings-deficit-defence/) — 删脱预算科目；CFO 个指标

## HTA 框架与预防经济学

- [卫生技术评估（HTA）](locales/en-gb-oxendict/topics/health-technology-assessment/) — NICE、ICER（美国）、CADTH：啥人决定啥值得买
- [Markov 队列模拟](locales/en-gb-oxendict/topics/markov-cohort-simulation/) — 多周期 HTA 模型实际哪能按队列逐周期模拟
- [NICE 证据标准框架（ESF）](locales/en-gb-oxendict/topics/nice-evidence-standards-framework/) — 数字健康按风险分级个证据要求
- [德国 DiGA 快速通道](locales/en-gb-oxendict/topics/diga-fast-track/) — 处方应用；带证据期限个临时列名
- [需治疗人数（NNT）](locales/en-gb-oxendict/topics/number-needed-to-treat/) — 让主张保持老实个“每获益要费几化功夫”单位
- [人群归因分数（PAF）](locales/en-gb-oxendict/topics/population-attributable-fraction/) — 一个风险因素到底值得追几化疾病负担
- [预防经济学](locales/en-gb-oxendict/topics/prevention-economics/) — 为啥预防成本有效却难得省钱
- [筛查经济学](locales/en-gb-oxendict/topics/screening-economics/) — Wilson–Jungner、低患病率下 PPV 崩脱、告警疲劳
- [需筛查人数（NNS）](locales/en-gb-oxendict/topics/number-needed-to-screen/) — NNT 勒筛查项目层面个对应物
- [避免个下游成本](locales/en-gb-oxendict/topics/avoided-downstream-costs/) — 成本抵扣，以及让伊可信个规则
- [多准则决策分析（MCDA）](locales/en-gb-oxendict/topics/multi-criteria-decision-analysis/) — 单一阈值勿够辰光个加权评分
- [每 QALY 碳足迹](locales/en-gb-oxendict/topics/carbon-footprint-per-qaly/) — NHS 净零承诺碰到每 QALY 成本

## 软件工程与数字交付

- [延误成本（CoD）](locales/en-gb-oxendict/topics/cost-of-delay/) — 勿交付个每周英镑或每周 QALY；总桥梁指标
- [DORA 指标](locales/en-gb-oxendict/topics/dora-metrics/) — 交付表现，翻译成卫生经济学术语
- [流动指标](locales/en-gb-oxendict/topics/flow-metrics/) — Little 定律、WIP、流动效率；医院搭流水线共用个排队数学
- [WSJF 搭 CD3](locales/en-gb-oxendict/topics/wsjf-and-cd3/) — 按价值密度排优先级；拿积压清单当 QALY 排行榜
- [SPACE 搭 DevEx](locales/en-gb-oxendict/topics/space-and-devex/) — 多维生产力；EQ-5D 给工程指标个教训
- [技术债](locales/en-gb-oxendict/topics/technical-debt/) — 代码库个本金、利息搭慢性病经济学
- [总拥有成本（TCO）](locales/en-gb-oxendict/topics/total-cost-of-ownership/) — 维护占50–80%；软件里个天真药价错误
- [云单位经济学（FinOps）](locales/en-gb-oxendict/topics/cloud-unit-economics/) — 每单位产出成本；数字服务个参考成本
- [精确到分个成本分摊](locales/en-gb-oxendict/topics/exact-cents-cost-allocation/) — 最大余数法；拆分总额让各部分精确加回去
- [货币安全个成本汇总](locales/en-gb-oxendict/topics/currency-safe-cost-rollup/) — 要对账到便士个总额，用精确十进制 \`Money\`，勿用 \`f64\`
- [自研还是采购](locales/en-gb-oxendict/topics/build-vs-buy/) — 带风险调整个比较，延误那一项要定价
- [收益实现](locales/en-gb-oxendict/topics/benefits-realization/) — 审计预测个收益阿真个发生
- [GDS 服务指标](locales/en-gb-oxendict/topics/gds-service-metrics/) — 每笔交易成本、满意度、完成率、使用率

## AI 加速

- [AI 开发者生产力](locales/en-gb-oxendict/topics/ai-developer-productivity/) — Copilot RCT 对 METR RCT；效力对效果
- [AI 投资回报](locales/en-gb-oxendict/topics/ai-return-on-investment/) — 95%呒没回报个发现，以及搿5%做法有啥勿同
- [推理单位经济学](locales/en-gb-oxendict/topics/inference-unit-economics/) — 每 token 成本，以及给勿停个降价建模
- [AI 质量指标](locales/en-gb-oxendict/topics/ai-quality-metrics/) — 幻觉率就是带价钿个伤害率
- [临床 AI 评价](locales/en-gb-oxendict/topics/clinical-ai-evaluation/) — 敏感度、特异度、AUROC，以及为啥患病率主宰经济学
- [AI 监管评价](locales/en-gb-oxendict/topics/ai-regulatory-evaluation/) — FDA SaMD、PCCP，以及模型更新经济学

## 消费健康应用与设备

- [参与度指标](locales/en-gb-oxendict/topics/engagement-metrics/) — 参与度就是临床剂量
- [留存与流失](locales/en-gb-oxendict/topics/retention-and-churn/) — 流失定律；留存曲线就是治疗窗口
- [激活与采用](locales/en-gb-oxendict/topics/activation-and-uptake/) — 价值漏斗个前门
- [依从与持续](locales/en-gb-oxendict/topics/adherence-and-persistence/) — MPR、PDC、有效参与、最小有效剂量
- [患者报告结局（PROM、PREM、MCID）](locales/en-gb-oxendict/topics/patient-reported-outcomes/) — PROM、PREM，以及 MCID 诚实线
- [数字终点与生物标志物](locales/en-gb-oxendict/topics/digital-endpoints-and-biomarkers/) — 从传感器遥测到监管级证据
- [可穿戴验证](locales/en-gb-oxendict/topics/wearable-validation/) — MAPE、一致性统计量、佩戴时间、完整性
- [远程病人监测经济学](locales/en-gb-oxendict/topics/remote-patient-monitoring-economics/) — CPT 编码栈搭居家住院替代
- [健康应用单位经济学](locales/en-gb-oxendict/topics/health-app-unit-economics/) — CAC、LTV、PMPM，以及 ROI 对 VOI
- [覆盖与公平](locales/en-gb-oxendict/topics/reach-and-equity/) — RE-AIM；人群影响 = 覆盖 × 有效性
- [集中指数](locales/en-gb-oxendict/topics/concentration-index/) — 社会经济相关健康不平等个正式统计度量

## 基准数字个时效

好多引用个数字每年更新（NHS 单位成本、支付方案价格、DORA 分群、DiGA 数量、LLM 价格）。每篇文档勒正文里给基准数字注日期；用到实际商业论证之前要重新核对。

## Claude 技能

本仓库带两个 [Claude Skills](https://code.claude.com/docs/en/skills)——随便放阿个进项目个 `.claude/skills/`（或者让 Claude 指向本仓库个 `skills/`），就好勒智能体编程会话里直接用搿本书：

- [health-economics-metrics-skill](https://github.com/health-economics-metrics/health-economics-metrics/blob/main/skills/health-economics-metrics-skill/SKILL.md) — 通用场景：解释一个概念、用侬自家个数字算一个指标，或者拼一个多指标商业论证——依据本书个公式、实例搭常见个坑，勿是凭一般记忆。
- [health-economics-metrics-maintainer-skill](https://github.com/health-economics-metrics/health-economics-metrics/blob/main/skills/health-economics-metrics-maintainer-skill/SKILL.md) — 给本仓库维护者：每个主题个模板、README 索引惯例，以及增改主题时用个链接/同步核对清单。
