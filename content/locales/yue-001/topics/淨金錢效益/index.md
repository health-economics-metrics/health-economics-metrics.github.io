# 淨金錢效益（NMB）

NMB 將成本效果結果轉做單一金錢值：按支付意願門檻定價嘅健康增益，減去成本。佢嘅孿生指標淨健康效益（NHB）以健康單位表達同一條規則。

## 點解重要

比率（[ICER](../增量成本效果比/)）好麻煩：接近零效果時爆晒、唔可以跨不確定性抽樣取平均、亦唔可以乾淨咁為三個或以上方案排名。NMB 全部解決——佢係線性，所以可以排名方案、平均蒙地卡羅抽樣、分解貢獻。佢亦係每個工程師早就識嘅衞生經濟數學形式：*價值減成本*。

## 數學

```
NMB = (ΔE × λ) − ΔC
NHB = ΔE − (ΔC / λ)

ΔE = incremental effect (e.g., QALYs)
ΔC = incremental cost
λ  = willingness-to-pay threshold (see willingness-to-pay-thresholds.md)

Decision rule: adopt if NMB > 0 (equivalently NHB > 0).
Among alternatives: choose the highest NMB.
```

NMB &gt; 0 ⇔ ICER &lt; λ（當 ΔE &gt; 0），所以兩條規則一致——NMB 只係乖啲。

## 實例

糖尿病服務三個方案，每1,000名病人，λ = £20,000/QALY：

```
Option           ΔC          ΔE (QALYs)   NMB = 20,000×ΔE − ΔC
App + coaching   £400,000    30           600,000 − 400,000 = £200,000
App only         £150,000    12           240,000 − 150,000 = £90,000
Extra clinics    £700,000    32           640,000 − 700,000 = −£60,000
```

加開診所得到最多 QALY，但喺呢個門檻下摧毀價值（NMB &lt; 0）。應用程式 + 教練勝出。注意 NMB 俾你*一次過排三個*——兩兩 ICER 要做[優勢支配與效率前沿](../優勢支配與效率前沿/)入面嘅前沿程序，而且得出同一答案。

勝出者嘅 NHB 角度：30 − 400,000/20,000 = 30 − 20 = **淨10個 QALY**——超過同一筆錢喺其他地方會產出嘅健康增益。

## 同軟件工程嘅關係

`(慳到嘅鐘 × 全成本時薪) − 工具成本`——日常工具商業個案——字面上就係 λ = 工程師全成本嘅 NMB 計算。衞生經濟學加兩個升級：

- **令 λ 做變數，唔係常數。** 畫 NMB 對 λ（「一個工程師小時嘅價值」）嘅圖，顯示決定喺邊度反轉；唔同持份者就可以套自己嘅估值而唔使重做你嘅數。
- **NHB 思維**：「呢個平台慳5,000個工程師小時，但消耗嘅預算本來可以買到3,000個外判工程師小時——淨2,000小時」，迫你用產能單位做機會成本比較。見[機會成本](../機會成本/)。

## 常見陷阱

- **收埋門檻**：唔講 λ 嘅 NMB 冇意義；報 £20k 同 £30k 下嘅 NMB，或者畫曲線。
- **用 NMB 漂白微小效果**：龐大人口乘微不足道嘅人均效果可以產生大 NMB——要同時報人均效果。
- **忘記 NMB 繼承 ΔC 同 ΔE 嘅所有不確定性**——配合[機率敏感度分析](../機率敏感度分析/)。

## 資料來源

- York Health Economics Consortium glossary: net monetary benefit. <https://yhec.co.uk/glossary/net-monetary-benefit/>
- Stinnett AA, Mullahy J. "Net health benefits: a new framework for the analysis of uncertainty in cost-effectiveness analysis." <https://pmc.ncbi.nlm.nih.gov/articles/PMC2528971/>
