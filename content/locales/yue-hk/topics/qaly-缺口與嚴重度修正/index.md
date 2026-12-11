# QALY 缺口與嚴重度修正

QALY 缺口量度一種病相對一般人口從病人身上攞走幾多未來健康。NICE 用佢套用**嚴重度修正**：人群病得越重，每個得到嘅 QALY 越值錢——最高到標準門檻嘅1.7倍。

## 點解重要

由 NICE 2022年手冊起，嚴重度係健康增益價值嘅明確乘數，取代咗舊嘅臨終溢價。嚴重病況嘅科技以高達約£51,000/QALY嘅有效門檻評判，而唔係£30,000。如果你嘅軟件服務嚴重受影響人群（晚期心臟衰竭、嚴重精神病），嚴重度修正可以係可資助同唔可資助經濟個案之間嘅分別——而你要用缺口數學先可以聲稱佢。

## 數學

兩個量度，按現行標準護理喺餘下壽命計：

```
Absolute shortfall     = QALYs_general_population − QALYs_with_condition
Proportional shortfall = Absolute shortfall / QALYs_general_population
```

NICE 2022權重（邊個量度俾到較高權重就用邊個）：

```
Weight ×1.0: absolute < 12 and proportional < 0.85
Weight ×1.2: absolute ≥ 12 or proportional ≥ 0.85
Weight ×1.7: absolute ≥ 18 or proportional ≥ 0.95
```

權重乘 ΔE（或者等價地乘門檻）：×1.2時有效 λ 變成£24k至£36k，×1.7時£34k至£51k。

## 實例

一種侵略性病況嘅病人，平均年齡60。60歲嘅一般人口預期14.2個貼現 QALY；喺現行護理下患病嘅得2.1。

```
Absolute shortfall     = 14.2 − 2.1 = 12.1  (≥ 12 → qualifies for ×1.2)
Proportional shortfall = 12.1 / 14.2 = 0.852 (≥ 0.85 → also ×1.2)
```

你監察平台嘅 ICER 係£26,000/QALY——高過標準£20k至£30k中點判斷，邊緣。加埋×1.2權重：有效 ICER = 26,000 / 1.2 ≈ **£21,700/QALY**——穩陣可資助。缺口計算啱啱推郁咗個決定。

## 同軟件工程嘅關係

嚴重度加權係工程機構憑直覺做嘅嘢嘅正式版：喺最差嘅系統上，每單位改善花多啲。可轉移嘅模式——計每個服務嘅「SLO 缺口」（比預期健康基線低幾多，絕對同比例），按此加權修復價值。呢個用算術而唔係爭拗，解釋點解着緊火嘅舊系統每慳一個鐘應該攞到比健康系統更多投資。同時帶嚟同一個治理教訓：喺優先排序會議*之前*公布權重，否則人人都聲稱嚴重。

## 常見陷阱

- **對住錯基線計缺口**：係按*現行標準護理*量度，唔係未治療嘅自然病程。
- **年齡敏感**：缺口好大程度取決於人口年齡（年輕病人可以損失更多 QALY → 絕對缺口更高）；用實際治療人群嘅年齡分佈。
- **假設修正喺其他地方適用**——佢係 NICE（英格蘭）機制；其他 HTA 機構處理嚴重度方法唔同（或者完全唔處理）。

## 資料來源

- Analysis of NICE severity modifier decisions, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Mtech Access, NICE HTA decision modifiers explainer. <https://mtechaccess.co.uk/nice-hta-decision-modifier/>
