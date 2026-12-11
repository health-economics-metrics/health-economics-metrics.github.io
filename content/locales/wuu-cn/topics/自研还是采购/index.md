# 自研还是采购

自研对采购是定制开发搭商业购置个结构化比较，比贴现 [TCO](../总拥有成本/)、交付时间搭风险。经验先验一边倒：**实际建设成本通常超出预测30–40%**，买来个方案部署快40–60%，MIT 2025年生成式 AI 研究发现购买个 AI 工具成功率约67%，而内部自建个成功率大约只有三分之一。

## 为啥重要

卫生系统经常面对搿个决定（NHS 讲法是“自制还是委托”），工程组织系统性地朝自研方向弄错——因为建设者估个是建设勿是 [TCO](../总拥有成本/)，也因为造物事更有劲。经济框架逼出老实比较：两个选项按同一时间范围定价、两个侪做风险调整，*时间差按[延误成本](../延误成本/)定价*——搿一项最常决定答案、也最常漏脱。

## 数学

```
Compare over the same 3–5 year horizon, discounted:

NPV_option = PV(benefits, shifted by time-to-value) − PV(TCO)

Risk adjustments (Green Book "optimism bias" pattern):
  build cost × 1.3–1.4        (overrun prior)
  build time-to-value + 40–60% (deployment delay prior)
  buy: add integration reality-check and exit costs instead

Decision drivers, in the order they usually decide:
  1. differentiation — is this capability your product, or plumbing?
  2. time-to-value × CoD
  3. risk-adjusted TCO
```

## 实例

一家信托需要电子知情同意系统。采购：SaaS 每年£150k，3个月上线。自研：估计£600k + 每年£120k维护，12个月上线。

```
Risk-adjusted build: 600k × 1.35 = £810k; time-to-value ≈ 18 months
5-yr TCO:  buy = 150k × 5 = £750k
           build = 810k + 120k × 5 = £1,410k
Delay term: consent digitization saves £25k/month; build arrives 15 months
            later → CoD = 15 × 25k = £375k

Effective comparison: £750k vs £1,785k — buy wins by ~£1M, and the largest
single term after the build itself is the delay cost nobody had priced.
```

当能力是差异化个（侬产品个核心算法）、呒没供应商满足硬约束（临床安全、数据驻留），或者供应商锁定风险严重且已定价辰光，自研仍然是对个。

## 搭软件工程个关系

好搬个卫生经济学规矩有三条：**基于先验个风险调整**（30–40%超支上调就是软件版 Green Book 乐观偏差——机械地套，要例外就论证，勿是从例外出发）；**对照老实**（自研个替代勿是“啥也呒没”，是能买到个最好个物事——参见[机会成本](../机会成本/)）；**比成本之前先做等效性检验**（假使买搭造真个满足同一规格，就是[成本最小化分析](../成本最小化分析/)，便宜个赢；假使勿是，结局差异要估价，勿是嘴浪讲讲）。

## 常见个坑

- **拿供应商标价搭未做风险调整个自研估计比**——双重美化自研。
- **内部人工按零价**（“团队本来就勒”）。
- **双向锁定呒没定价**：供应商退出成本，但也有自研个“巴士系数”搭维护期限。
- **身份驱动个自研**：为管道活声称“搿是阿拉个核心”——用客户阿会注意到来检验差异化。

## 来源

- Build-vs-buy TCO analyses. <https://neontri.com/blog/build-vs-buy-software/>
- MIT GenAI divide findings (buy-vs-build success rates). <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- HM Treasury Green Book (optimism bias). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
