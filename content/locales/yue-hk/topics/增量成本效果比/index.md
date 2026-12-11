# 增量成本效果比（ICER）

ICER 係揀一個方案而唔揀次佳替代時，每多一個單位健康效果所多付嘅成本。佢係衞生科技評估嘅標題數字。（當效果單位係 QALY，亦叫增量成本效用比，ICUR。）

## 點解重要

衞生系統從來唔會孤立評估一項科技——永遠係*增量*咁同本來會做嘅嘢比。NICE 將科技嘅 ICER 同佢嘅**每 QALY £20,000至£30,000**門檻比；美國 ICER 研究所跨 $50,000至$200,000/QALY 報告；加拿大大約以 CAD$50,000/QALY 行事。你嘅產品對國家衞生服務「值唔值」，正式嚟講就係佢嘅 ICER 過唔過到當地門檻。見[支付意願門檻](../支付意願門檻/)。

## 數學

```
ICER = (Cost_new − Cost_comparator) / (Effect_new − Effect_comparator)
     = ΔC / ΔE
```

詮釋規則：

- ΔC &lt; 0、ΔE &gt; 0：新方案**支配**——又平又好；唔使計比率。
- ΔC &gt; 0、ΔE &gt; 0：計 ICER，同門檻 λ 比；ICER &lt; λ 就採用。
- ΔC &gt; 0、ΔE &lt; 0：新方案被支配——拒絕。
- ΔE 接近 0 時比率好唔穩定——排名宜用[淨金錢效益](../淨金錢效益/)。

對照一定要係*次佳嘅非支配方案*，唔係「乜都唔做」——見[優勢支配與效率前沿](../優勢支配與效率前沿/)。

## 實例

為心臟衰竭病人提供嘅遙距監測服務，每年每1,000名病人，對比一般護理：

```
Costs:   service £900,000; admissions avoided save £600,000
         ΔC = 900,000 − 600,000 = £300,000
Effects: earlier intervention gains 25 QALYs
         ΔE = 25

ICER = 300,000 / 25 = £12,000 per QALY
```

£12,000/QALY 輕鬆低過 NICE 嘅£20,000門檻——好強嘅個案。注意*淨*成本幾咁重要：冇嗰£600,000抵銷，ICER 就係£36,000/QALY，個案好大機會失敗。成本抵銷同佢嘅證據質素，就係呢類分析分勝負嘅地方（見[避免嘅下游成本](../避免嘅下游成本/)）。

## 同軟件工程嘅關係

ICER 嘅紀律可以原封不動搬去工程決定：

```
(cost of option B − cost of option A) / (outcome B − outcome A)
```

——每多一次部署、每慳一個工程師小時、每避免一宗事故嘅增量成本——永遠同次佳替代比，唔係同乜都唔做比。值得偷師嘅兩個習慣：（1）*清楚講明對照*；大部分工具 ROI 聲稱暗地裏係同稻草人比；（2）*先淨化成本*——一件花£100k但置換咗£80k現有開支嘅工具，ΔC = £20k。

## 常見陷阱

- **冇明確換算步驟就跨貨幣比 ICER**：用一國貨幣計嘅 ICER，要先用講明嘅方法換算，先可以同另一國門檻比——見[跨貨幣 ICER 比較](../跨貨幣-icer-比較/)，了解換算因子（購買力平價定市場匯率）嘅選擇本身點樣可以反轉採用決定。
- **對照出古惑**：同過時或者人為差嘅基線比，會誇大 ΔE、令 ICER 好睇。
- **用平均代替增量**：成個計劃嘅每 QALY 成本，唔係擴展或採用佢嘅 ICER。
- **崇拜點估計**：ICER 係兩個不確定差額嘅比率；要用 [PSA 同 CEAC](../機率敏感度分析/) 報告不確定性。
- **負 ICER 含義模糊**（又平又好同又貴又差符號一樣）——唔講明係邊個象限，就唔好報負 ICER。

## 資料來源

- NICE: cost-effectiveness thresholds FAQ. <https://www.nice.org.uk/what-nice-does/faqs/changes-to-nice-s-cost-effectiveness-thresholds>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
- York Health Economics Consortium glossary: ICER. <https://yhec.co.uk/glossary/incremental-cost-effectiveness-ratio-icer/>
