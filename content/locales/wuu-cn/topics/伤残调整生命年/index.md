# 伤残调整生命年（DALY）

一个 DALY 是损失一年健康生命——[QALY](../质量调整生命年/) 勒负担一侧个镜像。QALY 数*获得*个健康，DALY 数因病*损失*个健康；干预按**避免**个 DALY 估价。

## 为啥重要

DALY 是全球卫生个标准（WHO、全球疾病负担研究，以及大多数中低收入国家个卫生部侪用 DALY 做规划）。假使侬个软件面向国际卫生系统、捐助方或者对接 WHO 个项目，价值语言是避免 DALY，勿是获得 QALY。WHO-CHOICE 个历史基准：避免一个 DALY 花费勿到1倍人均 GDP 为“高度划算”，1–3倍人均 GDP 为“划算”（WHO 现在勿鼓励死套搿些区间，但实践中仍然到处侪是）。

## 数学

```
DALY = YLL + YLD

YLL (years of life lost)         = deaths × standard life expectancy at age of death
YLD (years lived with disability) = prevalence × disability weight

disability weight ∈ [0, 1], 0 = full health, 1 = equivalent to death
(weights published by the Global Burden of Disease study)
```

## 实例

某地区一个筛查提醒平台提高了某种病个早期发现。每年防止10例过早死亡（每例相对标准期望寿命损失20年），并让200个人少带病生活一年，该病伤残权重0.2。

```
YLL averted = 10 × 20        = 200
YLD averted = 200 × 0.2      = 40
DALYs averted               = 240 per year
```

假使平台每年运行$600,000，每避免一个 DALY 个成本是 600,000 / 240 = **$2,500**。勒人均 GDP $8,000个国家，远低于1倍 GDP 基准——按 WHO-CHOICE 讲法“高度划算”。

## 搭软件工程个关系

- 面向全球卫生出资方（Gavi、全球基金、国家项目）个数字健康，应该用**每避免一个 DALY 个成本**表达影响——资助评审本来就用搿个指标思考。
- DALY 也是工程里有用个*负担核算*模板：事故、勿稳定构建、遗留系统摩擦就是代码库个“带残生存年”——按苦活加权个负担清单告诉侬阿里个修复买到最多“健康工程年”，就像 GBD 负担表指导卫生支出。

## 常见个坑

- **获得 QALY ≠ 数值浪避免个 DALY**——权重勿同、生命表勿同、惯例勿同（DALY 历史浪勒指标里面用过年龄加权搭贴现）。勿要随便换算。
- **拿 GDP 倍数阈值当橡皮图章**——WHO 自家也提醒伊拉勿考虑预算搭机会成本；参见[支付意愿阈值](../支付意愿阈值/)。
- **呒没乘上采用率搭依从性，就从单个用户效果声称人群规模 DALY**——参见[覆盖与公平](../覆盖与公平/)。

## 来源

- WHO indicator registry: DALYs. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/158>
- Bertram MY, et al. "Cost-effectiveness thresholds: pros and cons." (WHO) <https://pmc.ncbi.nlm.nih.gov/articles/PMC4339959/>
- Marseille E, et al. on GDP-based thresholds, Health Policy and Planning. <https://academic.oup.com/heapol/article/32/1/141/2555408>
