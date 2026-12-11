# 預算影響分析（BIA）

BIA 估算採用干預喺未來1至5年對特定付款方**預算**嘅影響。佢答*負唔負擔得起*；成本效益答*值唔值*。一項科技可以好抵但負擔唔起——或者負擔得起但唔抵。認真嘅評估兩樣都要。

## 點解重要

財務總監嘅問題從來唔係「ICER 係幾多？」——係「呢樣嘢對明年預算有咩影響？」ISPOR 良好實務指引（業界標準）指明：付款方自己嘅角度、1至5年範圍、*未貼現*嘅年度現金流、現實嘅採用曲線，同情景（唔係機率）不確定性。NICE 要求連同成本效益提供預算影響資料；喺英格蘭全國預算影響高過約£2,000萬／年嘅產品，無論 ICER 如何都會觸發商業談判。

## 數學

```
BI_year_t = Cost_scenario_with_new(t) − Cost_scenario_current(t)

Cost_scenario(t) = Σ over patient groups:
   eligible population(t) × uptake(t) × net cost per patient(t)

net cost per patient = intervention cost − displaced care cost + induced care cost
```

主要建模選擇：合資格人口增長、採用曲線（採用從來唔係即時）、新方案置換咩，同佢*誘發*嘅需求（更易取用 → 更多用戶）。

## 實例

一個覆蓋200萬人嘅付款方考慮每病人每年£300嘅數碼治療；1.5%成員合資格（30,000）；3年採用率20% → 40% → 60%；每名用戶置換每年£120其他護理。

```
Net cost per user = 300 − 120 = £180

Year 1: 30,000 × 0.20 × 180 = £1.08M
Year 2: 30,000 × 0.40 × 180 = £2.16M
Year 3: 30,000 × 0.60 × 180 = £3.24M
```

就算產品 ICER 係出色嘅£8,000/QALY，付款方第3年都要搵£3.24M嘅*新錢*——置換嘅£120攤薄喺其他預算項目，唔會以現金釋放（見[釋放現金與非釋放現金](../釋放現金與非釋放現金節省/)）。呢個就係點解單位價值同負擔能力係兩個分開嘅關卡。

## 同軟件工程嘅關係

BIA 正正係面向 CFO、補充按席位 ROI 聲稱嘅嘢：「每名開發者符合成本效益，但我哋今個財政年度負唔負擔得起全機構推行？」要建模授權級別、採用 S 曲線、舊合約真正終止先釋放現金嘅置換工具開支，同誘發使用（CI 平咗 → 更多 CI）。喺 ROI 旁邊呈上3年預算影響表，先令企業工具建議喺財務面前可信。將公布嘅預算影響總額按地點、隊列或財政年度分拆——並令各部分同公布數字精確對得上——正正就係[精確到分嘅成本分攤](../精確到分嘅成本分攤/)；一開始將餵入總額嘅眾多行項目加起嚟，就係[貨幣安全嘅成本匯總](../貨幣安全嘅成本匯總/)。

## 常見陷阱

- **即時採用幻想**：第1年影響按穩態採用計。
- **當分散嘅置換成本係現金**，其實係產能。
- **忽略誘發需求**——取用改善會增加合資格人口嘅使用量。
- **混淆 BIA 同 CEA 嘅範圍／貼現**：BIA 按設計係短期、唔貼現、針對付款方。

## 資料來源

- Sullivan SD, et al. ISPOR BIA Good Practice II Task Force. Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
- ISPOR good practices: budget impact analysis. <https://www.ispor.org/heor-resources/good-practices/article/principles-of-good-practice-for-budget-impact-analysis-ii>
