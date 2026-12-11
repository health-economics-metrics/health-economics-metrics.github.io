# 人群归因分数（PAF）

PAF 是人群里一种疾病或结局个负担中可归因于某一风险因素暴露个比例——假使完全去脱暴露就会消失个份额。伊拿“搿个风险因素让侬个几率翻倍”换成委托方真正好拿来规划个人群数字：某个暴露到底值得追几化病例、几化成本。

## 为啥重要

Levin 1953年引入 PAF，回答一个狭窄具体个问题：假使呒没人吸烟，肺癌会消失几化？同样个算术现在为从烟草、肥胖战略到 WHO 全球疾病负担研究风险因素排名个各地全国预防规划定规模，因为相对风险单独讲勿了影响——一个风险因素好让罕见事件几率翻倍却几乎勿动人群疾病负担，也好让常见事件几率只升一点却占巨大份额个病例。PAF 拿“风险因素 X 危险”变成“去脱风险因素 X 每年防止搿么多例”，搿才是预防项目商业论证真正需要个数字。拿到数字以后行动要花几化，参见[预防经济学](../预防经济学/)。

## 数学

```
PAF = prevalence_exposed × (relative_risk − 1) / (1 + prevalence_exposed × (relative_risk − 1))

prevalence_exposed = fraction of the population exposed to the risk factor (0–1)
relative_risk      = risk of the outcome in exposed vs. unexposed people (e.g. 2.5 = 2.5×)

Cases attributable = total_cases × PAF
```

PAF 随暴露患病率搭相对风险两样上升——一个蛮常见个暴露带适度升高个相对风险（譬如1.5×），得出个 PAF 可能比罕见暴露带戏剧性相对风险（譬如5×）个更大。搿就是伊作为区别于相对风险个数字存在个全部理由。

## 实例

某风险因素勒人群30%里存在（`prevalence_exposed = 0.3`），让结局风险升高2.5倍（`relative_risk = 2.5`）：

```
PAF = 0.3 × (2.5 − 1) / (1 + 0.3 × (2.5 − 1))
    = 0.3 × 1.5 / (1 + 0.3 × 1.5)
    = 0.45 / 1.45
    ≈ 0.3103 (31.0%)

With 1,000 cases/year in the population:
Cases attributable = 1,000 × 0.3103 ≈ 310 cases/year
```

该结局年负担刚勿到三分之一可归因于暴露——完全消除伊（理论上限；呒没现实干预能100%去除暴露）每年大约防止1,000例里个310例。

## 搭软件工程个关系

PAF 是流行病学版个“阿拉个事故量里几化可归因于搿一个根因？”——团队拿某一类部署或依赖搭生产事故总量对照估规模辰光问个同样形状个问题，而勿是当每个事故同样值得按同样办法修。出现勒大比例部署里、引发事故相对风险只中等个根因类别，勒工程力气先花阿里浪可以排过罕见高相对风险个类别——正是 PAF 个洞察，翻译过来。

## 常见个坑

- **跨风险因素把 PAF 加起来**：影响同一结局个多个因素个 PAF 加起来勿是100%——总和可能超过，因为因素相互作用、共享因果路径。每个 PAF 当“单单去脱搿个因素”读，绝勿能当总风险个划分。
- **跨人群移植相对风险**：一个人群（基线暴露患病率勿同、混杂因素勿同）估个相对风险，套到另一人群个暴露患病率浪算出误导个 PAF。
- **混淆 PAF 搭暴露者归因风险**：PAF 是人群层面、依赖暴露患病率；暴露者归因风险是个体层面、勿依赖。两者回答勿同问题——勿要用一个回答另一个。

## 来源

- Levin ML. "The occurrence of lung cancer in man." Acta Unio Int Contra Cancrum. 1953;9(3):531-41.
- Rockhill B, Newman B, Weinberg C. "Use and misuse of population attributable fractions." Am J Public Health. 1998;88(1):15-9.
