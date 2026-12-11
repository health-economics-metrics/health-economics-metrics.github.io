# AI 开发者生产力

衡量 AI 编程辅助实际对工程产出做了啥个指标：建议采纳率、对照研究提速、PR 吞吐量搭代码保留。证据基础确实互相矛盾——所以伊是卫生经济学专门为之而建个“效力对效果”区分个绝佳案例。

## 为啥重要

引用最多个两项对照研究指向相反方向：

- **Peng 等 2023（GitHub Copilot RCT）**：开发者用 Copilot 完成一个全新 HTTP 服务器任务**快55.8%**（1小时11分对2小时41分，n=95）。
- **METR 2025 RCT**：勒*自家成熟代码库*浪工作个资深开源开发者，用2025年初个 AI 工具**慢19%**（16名开发者、246个任务）——同时*以为*自家快了20%。

两项侪是好研究。矛盾就是发现：全新任务个效力迁移勿到成熟代码库个效果，*感知*收益代替勿了测量收益。医学对两种现象侪有名字（解释性试验对实用性试验；安慰剂问题），也有处理个机器。

## 数学

```
Acceptance rate  = accepted suggestions / shown suggestions
                   (GitHub telemetry ~30% avg; varies: SQL 45%, Python 35%, JS 28%)
Retention rate   = AI code surviving to merge / accepted AI code (~88% reported)
Speedup          = (t_control − t_AI) / t_control  (from controlled comparison ONLY)
Throughput delta = Δ merged PRs/dev/week (GitHub/Accenture field data: +8.7%)

Value model     = devs × time saved × loaded rate × utilization factor
                  — every term needs local measurement; see the tornado in
                  sensitivity-analysis.md, where time-saved dominates all
                  other parameters combined
```

## 实例

一个500开发者个组织用正经对照试点一个助手（匹配团队、3个月、预注册指标）：

```
Pilot result: PR cycle time −18%; merged PRs +6%; CFR unchanged;
              self-reported time saved 45 min/day; measured task-level ≈ 15 min/day

Value the MEASURED number: 500 × 0.25h × 220d × £60 × 0.6 utilization
                          ≈ £990,000/year capacity (non-cash-releasing)
Cost: 500 × £39/mo × 12 ≈ £234,000/year
Net capacity ratio ≈ 4:1 — fundable, at one-third the self-reported claim.
```

感知搭测量之间3倍差距就是 METR 发现勒现实里起作用；按自评做预算会拿收益项翻三倍。

## 搭软件工程个关系

任何评估 AI 工具个人好用个卫生经济学进口货：做**实用性试验**（侬个代码库、侬个工程师、真工单——勿是供应商演示任务）；拿**采纳率当代理、勿当结局**（伊是从开发者角度看建议个 [PPV](../临床-ai-评价/)——采纳高、保留低就是过度诊断）；每个吞吐增益配一个**稳定性检查**（DORA 2025：AI 提高吞吐、损害稳定——带副作用个干预需要净收益分析，参见 [DORA 指标](../dora-指标/)）；拿收益老实归类为产能（[释放现金与不释放现金](../释放现金与不释放现金个节省/)）。

## 常见个坑

- **移植供应商研究**：拿全新项目 RCT 数字套到遗留代码库工作浪——正是 METR 研究揭出个错误。
- **拿自评当测量**：20个百分点个感知差距是本文献里已知最大个偏倚。
- **活动虚胀**：更多 PR、更多代码是活动，勿是结局（[SPACE](../space-搭-devex/)）；要搭返工搭 CFR 配对。
- **勿管学习曲线**：第2周个测量抓到个是任一方向个新鲜效应；要勒稳态量（[时间范围](../时间范围/)）。

## 来源

- Peng S, et al. "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot." 2023. <https://arxiv.org/abs/2302.06590>
- METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." 2025. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
- DORA 2025 report. <https://dora.dev/dora-report-2025/>
