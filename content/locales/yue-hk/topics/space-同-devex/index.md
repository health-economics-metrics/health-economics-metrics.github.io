# SPACE 同 DevEx

SPACE（Satisfaction &amp; well-being 滿意與身心健康、Performance 表現、Activity 活動、Communication &amp; collaboration 溝通協作、Efficiency &amp; flow 效率與流動）同 DevEx（回饋迴路、認知負荷、心流狀態）係**多維度**量度開發者生產力嘅框架——業界對「冇單一指標捱得過現實」嘅發現嘅回應。

## 點解重要

兩個框架都編碼咗衞生結果研究幾十年前學到嘅同一個硬教訓：單一數字（代碼行數；血壓）歪曲多維現實，優化佢只會出古惑，唔會改善。SPACE 指明要合併至少三個維度嘅指標，混合遙測同自述——結構上同 [EQ-5D](../eq-5d/) 喺計任何指數之前先剖析五個維度一樣，亦係點解 [PROMs](../病人自述結果/) 同臨床量度並存。滿意／身心健康亦唔係軟裝飾：佢餵入[員工挽留](../員工挽留/)經濟，流失以幾個月全成本人工定價。

## 數學

兩個框架都唔係公式；兩個都係量度設計：

```
SPACE rule: ≥ 3 dimensions, ≥ 1 perceptual (survey) + ≥ 1 system (telemetry) metric

DevEx dimensions and example pairings:
  feedback loops  → CI duration (telemetry) + "waiting feels slow" (survey)
  cognitive load  → docs findability, onboarding time + perceived effort
  flow state      → meeting/interrupt density + self-reported focus

Derived indices (e.g., DX's DXI) map survey composites to time:
vendor claim ≈ 13 min/dev/week per index point — treat as a vendor
benchmark to validate locally, not a constant of nature.
```

## 實例

平台團隊為300名開發者論證一項 DevEx 投資（CI 加速 + 文件翻新）：

```
Baseline: CI p75 = 28 min; survey "I lose focus waiting for builds": 62% agree
After:    CI p75 = 9 min;  agreement 24%

Time reclaimed (telemetry): 6 builds/day × 19 min × 0.4 usable = ~45 min/day/dev
Capacity value: 300 × 0.75h × 220d × £60/h ≈ £2.97M/year (non-cash-releasing —
see cash-releasing-vs-non-cash-releasing.md; the 0.4 usability factor is the
fragmentation discount from practitioner-time.md)
Perceptual corroboration is what makes the telemetry claim credible — either
alone is gameable; together they triangulate.
```

## 同軟件工程嘅關係

本文*就係*軟件一方；轉移係向衞生經濟學。「質素調整工程師年」——用標準化體驗指數加權嘅時間——就係 [QALY](../質素調整生命年/) 構造套用喺工程產能，亦繼承 QALY 嘅規則：權重來自經驗證工具（一致問卷、公開計分），喺比較*之前*引出，永遠唔好為討好屬意工具而調。[SF-6D 對 EQ-5D](../eq-5d/) 嘅教訓亦適用：唔同工具俾系統性唔同嘅數字，所以永遠唔好跨供應商工具比較 DevEx 指數。

## 常見陷阱

- **塌做單一指標**：將 SPACE 縮成一個分數嘅儀表板重現框架想防止嘅問題。
- **將活動指標當結果**：commit、PR 同 story point 係 Activity——SPACE 明確警告最易出古惑嘅維度（衞生類比：數手術，唔數康復）。
- **問卷疲勞同霍桑效應**：每季輕觸工具好過每週盤問。
- **比較團隊**：好似冇病例組合調整嘅醫院排名榜——脈絡差異（領域、舊系統負擔、on-call）主導。

## 資料來源

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
