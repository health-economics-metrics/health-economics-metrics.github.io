# 依從與持續

依從係實際使用同處方使用幾吻合（強度）；持續係停用前用咗幾耐（期間）。藥房有標準量度——**MPR** 同 **PDC**，≥80% 係慣常「依從」門檻——數碼治療繼承呢兩個概念同問題：依從係功效同實現價值之間嘅乘數。

## 點解重要

付款方已經靠呢啲數字運作：PDC ≥80% 餵入美國 Medicare Star Ratings，郁真實付款方收入——依從係財務上承重嘅基建，唔係軟指標。數碼治療重複呢個模式：DiGA 數據顯示處方量強但持續依從弱，而結果為本嘅 DTx 定價（德國2026年起引入）會按依從把關嘅結果付款。數碼健康研究嘅概念升級：**有效投入**——*足夠*達成預期結果嘅投入——同佢嘅推論**最小有效劑量**，按每個干預實證確立，唔係假設「越多越好」。

## 數學

```
MPR = Σ days' supply dispensed / days in period × 100   (can exceed 100%;
      overestimates via early refills)
PDC = days covered by supply / days in period × 100     (capped at 100%;
      the conservative, CMS-preferred estimator)
Digital adherence = actual usage events / prescribed usage events × 100
Persistence       = days from initiation to discontinuation
                    (report % persistent at N months; survival methods)

Value gating: realized outcome ≈ efficacy × g(adherence)
  where g is the dose-response function; below the minimum effective
  dose, g ≈ 0 — cost incurred, benefit forfeited
```

## 實例

一個數碼失眠 CBT 產品，處方6星期6個單元；完成≥4個單元者（實證確立嘅最小有效劑量）試驗功效0.025個 QALY：

```
1,000 prescriptions at £250 → £250,000 payer spend
Module completion: ≥4 modules 38%; 1–3 modules 34%; zero modules 28%

QALYs realized = 1,000 × 0.38 × 0.025 = 9.5
Cost per QALY  = 250,000 / 9.5 ≈ £26,300 — marginal at NICE thresholds

Adherence engineering (reminders redesign, session shortening) lifts
≥4-module completion to 50%: 12.5 QALYs → £20,000/QALY. The product
crossed the funding threshold without touching the therapy content.
```

喺2026式績效定價下，同一轉移直接郁*收入*——依從工程變成商業路線圖。

## 同軟件工程嘅關係

兩套詞彙匯合成一個概念：軟件分析（[啟用](../啟用與採用/)、[黏性](../投入度指標/)、[留存](../留存與流失/)）同臨床藥學（MPR、PDC、持續）都係量緊對干預嘅暴露——將你嘅產品事件映射到臨床詞彙，付款方就讀到你嘅儀表板。工程擁有依從槓桿：提醒邏輯（傻瓜式每日 ping 訓練人忽略；自適應時機唔會）、節次成本（20分鐘單元完成率低過3×7分鐘），同定位用戶喺程序*邊度*跌走嘅摩擦遙測。由第一日埋點劑量反應——把關整個經濟模型嘅最小有效劑量分析需要只有產品收集到嘅使用連結結果數據。

## 常見陷阱

- **MPR/PDC 混淆**：MPR 通脹；講明估計量，面向付款方嘅嘢用 PDC。
- **依從指標而唔係治療**：打開次數計做劑量（見[投入度指標](../投入度指標/)）。
- 干預劑量有限時仍然**以「越多越好」為投入目標**——畢業係成功，永久使用唔係。
- **以倖存者為本嘅功效聲稱**：依從者中嘅結果包括選擇效應（依從嘅人唔同）；老實因果估計需要隨機化或仔細調整。

## 資料來源

- MPR vs PDC. <https://phslrx.com/medication-adherence-metrics/>
- Yardley L, et al., effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
- DiGA adherence findings, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
