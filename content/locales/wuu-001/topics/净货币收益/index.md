# 净货币收益（NMB）

NMB 拿成本效果结果换成一个单一钞票值：按支付意愿阈值给健康增益定价，扣脱成本。伊个双胞胎净健康收益（NHB）用健康单位表达同一条规则。

## 为啥重要

比值（[ICER](../增量成本效果比/)）蛮别扭：效果接近零就爆炸，勿好跨勿确定性抽样取平均，也勿好干净地给三个或更多方案排序。NMB 一下子解决——伊是线性个，所以好给方案排序、对蒙特卡罗抽样取平均、分解贡献。伊也是每个工程师早就晓得个卫生经济数学形式：*价值减成本*。

## 数学

```
NMB = (ΔE × λ) − ΔC
NHB = ΔE − (ΔC / λ)

ΔE = incremental effect (e.g., QALYs)
ΔC = incremental cost
λ  = willingness-to-pay threshold (see willingness-to-pay-thresholds.md)

Decision rule: adopt if NMB > 0 (equivalently NHB > 0).
Among alternatives: choose the highest NMB.
```

NMB &gt; 0 ⇔ ICER &lt; λ（ΔE &gt; 0 辰光），两条规则一致——只是 NMB 脾气更好。

## 实例

一个糖尿病服务个三个方案，每1,000个病人，λ = £20,000/QALY：

```
Option           ΔC          ΔE (QALYs)   NMB = 20,000×ΔE − ΔC
App + coaching   £400,000    30           600,000 − 400,000 = £200,000
App only         £150,000    12           240,000 − 150,000 = £90,000
Extra clinics    £700,000    32           640,000 − 700,000 = −£60,000
```

增开门诊得到个 QALY 最多，但勒搿个阈值下毁脱价值（NMB &lt; 0）。应用 + 辅导胜出。注意 NMB 让侬*一次排三个*——两两 ICER 要用[占优与效率前沿](../占优与效率前沿/)里个前沿步骤，得出个答案一样。

胜出者个 NHB 视角：30 − 400,000/20,000 = 30 − 20 = **净10个 QALY**——超出同样钞票勒别处本来好产出个健康增益。

## 搭软件工程个关系

`(节省小时 × 满载时薪) − 工具成本`——日常工具商业论证——字面浪就是 λ = 满载工程师成本个 NMB 计算。卫生经济学加两个升级：

- **让 λ 做变量，勿是常数。** 把 NMB 对 λ（“一个工程师小时个价值”）画出来，标出决定翻转个地方；勿同利益相关者就好套自家估值，勿用重做侬个数学。
- **NHB 思维**：“搿个平台省5,000个工程师小时，但是吃脱个预算本来好买3,000个小时外包产能——净2,000小时”，逼出用产能单位做机会成本比较。参见[机会成本](../机会成本/)。

## 常见个坑

- **藏起阈值**：勿讲 λ，NMB 就呒没意义；要报 £20k 搭 £30k 下个 NMB，或者画曲线。
- **用 NMB 洗白微小效果**：巨大人群乘上微乎其微个人均效果也能得出大 NMB——要同时报人均效果。
- **忘脱 NMB 继承 ΔC 搭 ΔE 个一切勿确定性**——搭[概率敏感性分析](../概率敏感性分析/)配合用。

## 来源

- York Health Economics Consortium glossary: net monetary benefit. <https://yhec.co.uk/glossary/net-monetary-benefit/>
- Stinnett AA, Mullahy J. "Net health benefits: a new framework for the analysis of uncertainty in cost-effectiveness analysis." <https://pmc.ncbi.nlm.nih.gov/articles/PMC2528971/>
