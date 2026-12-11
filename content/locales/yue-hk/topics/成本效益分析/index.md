# 成本效益分析（CBA）

CBA 將成本*同*結果都用金錢估值。佢係唯一可以答「呢樣嘢到底值唔值得做？」——而唔只係「邊個方案最好？」——嘅分析類型，因為貨幣化效益可以直接同成本比。

## 點解重要

CBA 係英國財政部 **Green Book** 所有公共開支評估嘅標準，結果可以貨幣化時衞生亦包括在內。[CEA](../成本效果分析/)/[CUA](../成本效用分析/) 停喺「每單位健康成本」，CBA 就為健康本身定價（QALY × 門檻價值）以及其他一切——時間、交通、碳——再報一個淨數字。每個完整嘅 NHS 數碼商業個案都有一個 CBA 形狀嘅經濟個案。

## 數學

```
NPV (net present social value) = Σ_t [ (Benefits_t − Costs_t) / (1 + r)^t ]
BCR (benefit-cost ratio)       = PV(benefits) / PV(costs)

Adopt if NPV > 0 (equivalently BCR > 1); rank by NPV, not BCR.
r = 3.5% (Green Book social time preference rate)
```

健康效果可以以 QALY × λ 貨幣化放入（見[支付意願門檻](../支付意願門檻/)）。Green Book 亦要求**樂觀偏差調整**——按實證百分比上調成本估計、削減效益，因為評估系統性地偏向樂觀。

## 實例

一個電子轉介系統，5年範圍，3.5%貼現：

```
Costs:    build £1.2M (year 0), run £300k/yr (years 1–5)
Benefits: admin savings £250k/yr, avoided duplicate diagnostics £280k/yr,
          patient time saved 40,000 hrs/yr × £15 = £600k/yr → £1,130k/yr

PV costs    = 1,200k + 300k × 4.515 (annuity factor) = £2,555k
PV benefits = 1,130k × 4.515                          = £5,102k

NPV = 5,102 − 2,555 = +£2,547k     BCR = 2.0
```

套用 Green Book 樂觀偏差（例如建造成本+40%、效益−20%）：PV 成本 ≈ £3,035k，PV 效益 ≈ £4,082k，NPV ≈ **+£1,047k**——仍然係正數，呢個就係調整嘅意義：個案應該捱得過自己嘅樂觀。

## 同軟件工程嘅關係

工程商業個案係非正式嘅 CBA。值得偷師嘅 Green Book 升級：

- **以樂觀偏差作標準上調**——工程師低估遷移成本，同部門低估基建成本一樣可靠；用一個講明嘅上調，唔好扮今次唔同。
- **老實貨幣化主要效益，否則唔好貨幣化**——病人／用戶時間可以用可辯護嘅費率貨幣化；「品牌價值」唔得。
- **NPV 排名，BCR 唔排**：BCR 5 嘅細項目可以不及 BCR 1.6 嘅大項目重要。

## 常見陷阱

- **為咗誇大效益而貨幣化唔可以貨幣化嘅嘢**（士氣、「策略一致性」）——按[成本後果分析](../成本後果分析/)保持質性。
- **將轉移支付當效益**：喺公共機構之間搬錢，喺社會[角度](../分析角度/)淨值係零。
- **冇反事實**：效益係對住最低限度方案量度，唔係對住零。

## 資料來源

- HM Treasury, The Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
- Green Book discounting guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
