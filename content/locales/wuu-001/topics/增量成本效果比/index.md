# 增量成本效果比（ICER）

ICER 是选一个方案而勿是次优方案辰光，每多一个单位健康效果要多花个成本。伊是卫生技术评估个标题数字。（效果单位是 QALY 辰光，也叫增量成本效用比，ICUR。）

## 为啥重要

卫生系统从来勿单独评价一项技术——总归是*增量*个，搭本来要做个事体比。NICE 拿技术个 ICER 搭**每个 QALY £20,000–£30,000**个阈值比；美国 ICER 研究所报告 $50,000–$200,000/QALY 个区间；加拿大大约按 CAD$50,000/QALY。侬个产品对国家卫生服务来讲“值勿值”，正式讲就是伊个 ICER 阿过得了本地阈值。参见[支付意愿阈值](../支付意愿阈值/)。

## 数学

```
ICER = (Cost_new − Cost_comparator) / (Effect_new − Effect_comparator)
     = ΔC / ΔE
```

解读规则：

- ΔC &lt; 0、ΔE &gt; 0：新方案**占优**——更便宜又更好；勿用算比值。
- ΔC &gt; 0、ΔE &gt; 0：算 ICER，搭阈值 λ 比；ICER &lt; λ 就采用。
- ΔC &gt; 0、ΔE &lt; 0：新方案被占优——拒绝。
- ΔE 接近0辰光比值表现很差——排序宁可用[净货币收益](../净货币收益/)。

对照必须是*次优个非占优方案*，勿是“啥也勿做”——参见[占优与效率前沿](../占优与效率前沿/)。

## 实例

给心衰病人个远程监测服务，每年每1,000个病人，搭常规照护比：

```
Costs:   service £900,000; admissions avoided save £600,000
         ΔC = 900,000 − 600,000 = £300,000
Effects: earlier intervention gains 25 QALYs
         ΔE = 25

ICER = 300,000 / 25 = £12,000 per QALY
```

£12,000/QALY 舒舒服服低于 NICE 个£20,000阈值——案子很硬。注意*净*成本几化要紧：呒没£600,000抵扣，ICER 就是£36,000/QALY，案子多半过勿了。成本抵扣搭伊个证据质量，就是搿类分析输赢个地方（参见[避免个下游成本](../避免个下游成本/)）。

## 搭软件工程个关系

ICER 个规矩好整套搬到工程决策浪：

```
(cost of option B − cost of option A) / (outcome B − outcome A)
```

——每多一次部署、每省一个工程师小时、每避免一次事故个增量成本——总归搭次优方案比，勿是搭啥也勿做比。两个值得偷个习惯：（1）*明明白白点名对照*；大多数工具 ROI 主张暗地里是搭稻草人比；（2）*先算净成本*——一个花£100k但挤脱£80k现有开支个工具，ΔC = £20k。

## 常见个坑

- **呒没明确换算步骤就跨币种比 ICER**：用一国货币算出个 ICER，要用写明个方法换算之后，才好搭别国阈值比——参见[跨币种 ICER 比较](../跨币种-icer-比较/)，为啥换算因子个选择（购买力平价对市场汇率）本身就能翻转采用决定。
- **对照做手脚**：搭过时或者故意做差个基线比，虚增 ΔE、美化 ICER。
- **用平均代替增量**：整个项目个每 QALY 成本，勿是扩张或者采用伊个 ICER。
- **崇拜点估计**：ICER 是两个勿确定差值个比；要用 [PSA 搭 CEAC](../概率敏感性分析/) 报告勿确定性。
- **负 ICER 含义含糊**（更便宜更好搭更贵更差符号一样）——勿讲清爽是阿里个象限，绝勿要报负 ICER。

## 来源

- NICE: cost-effectiveness thresholds FAQ. <https://www.nice.org.uk/what-nice-does/faqs/changes-to-nice-s-cost-effectiveness-thresholds>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
- York Health Economics Consortium glossary: ICER. <https://yhec.co.uk/glossary/incremental-cost-effectiveness-ratio-icer/>
