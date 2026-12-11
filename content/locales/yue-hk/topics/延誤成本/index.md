# 延誤成本（CoD）

延誤成本係一個功能、產品或服務每單位時間*冇*交付所損失嘅經濟價值。佢係軟件交付指標同衞生經濟學之間最強嘅橋樑：將「我哋遲出貨」轉做錢——或者 QALY。

## 點解重要

Reinertsen 嘅規則：「如果你只量化一樣嘢，就量化延誤成本。」大部分機構知道一個項目成本幾多，但唔知延誤一個月成本幾多，所以佢哋優化預算同時流晒時間價值。對醫療軟件，利害係字面嘅：路徑改善每遲一星期，病人就喺較差健康狀態下多等一星期。CoD 係向 NHS 持份者呈示最強嘅數學框架，因為佢為你軟件嘅*缺席*定價。

## 數學

```
CoD = benefit per unit time forgone while undelivered   (£/week or QALYs/week)

Total delay loss = CoD × delay duration

For prioritization, see wsjf-and-cd3.md: CD3 = CoD / duration.
```

臨床軟件就要同時以健康同金錢計價：

```
CoD_health = patients affected per week × QALY gain per patient
CoD_money  = CoD_health × λ (willingness-to-pay threshold, £20k–30k/QALY)
             + operational savings per week forgone
```

## 實例

**營運**：軟件喺路徑上每名病人慳£200；一間信託機構每週處理50名呢類病人。

```
CoD = 200 × 50 = £10,000/week
A 10-week procurement delay costs 200 × 50 × 10 = £100,000 in avoidable waste.
```

**臨床**：一項分流改善為每週100名病人移除5星期等候（效用0.68 → 0.80早啲到）：

```
QALY gain per patient = (5/52) × 0.12 ≈ 0.0115
CoD_health = 100 × 0.0115 = 1.15 QALYs/week
CoD_money  = 1.15 × £20,000 ≈ £23,000/week of health value
```

部署延誤6個月「花」約30個 QALY——呢個論證將 IT 上線滑期重新框架為臨床事件。（規模基準：Black Swan Farming 著名嘅 Maersk 分析發現單一功能 CoD ≈ 每週$200k，而佢哋已經等咗38星期。）

## 同軟件工程嘅關係

CoD 係令 [DORA 前置時間](../dora-指標/)同[流動效率](../流動指標/)喺財務上睇得明嘅指標：前置時間 × CoD = 喺隊列燒掉嘅錢（或健康）。用途：

- **排優先**：按 CoD／期間（[WSJF/CD3](../wsjf-同-cd3/)）排工作，唔係最大聲嘅持份者。
- **流程經濟**：每2星期發布節奏，相比持續交付，每個功能預期延誤成本約1星期 × CoD——為批次定價。
- **採購**：NHS 6至18個月嘅採購週期有 CoD；展示出嚟改變緊迫性對話（負擔能力對應面見[預算影響分析](../預算影響分析/)）。

## 常見陷阱

- **假設線性 CoD**：有啲工作價值係限期形（規管日期——日期後 CoD 無限，之前零）或者遞減價值（先行者窗口）。乘之前先分類緊迫性輪廓。
- 冇人要嘅產出做 **CoD**：只有嘢有價值延誤先花錢；垃圾延誤係免費。
- **重複計延誤同貼現**：[貼現](../貼現與時間偏好/)已經喺多年範圍為時間定價；CoD 係範圍內嘅營運版。星期／月用 CoD，年用 NPV 平移。

## 資料來源

- Reinertsen DG, *The Principles of Product Development Flow*.
- Black Swan Farming, Cost of Delay. <https://blackswanfarming.com/cost-of-delay/>
- Cost of delay overview. <https://en.wikipedia.org/wiki/Cost_of_delay>
