# 數碼終點與生物標記

數碼生物標記係經感應器收集嘅客觀生理或行為量度（手機量步速、穿戴裝置量睡眠、加速度計量震顫）。數碼終點係將呢類量度提升做**試驗結果**——用嚟證明治療效果。由「器材發出嘅數據」升做「監管者接受嘅證據」要行一條界定嘅驗證階梯。

## 點解重要

傳統試驗終點係間歇（每3個月診所訪視）同昂貴；數碼終點係連續、生態化（現實生活而唔係診所表現），每次觀察平——可以縮細試驗、早啲偵測效果，同令分散式研究可行。難位係驗證：公認框架（同 FDA 對齊，三支柱）要求**核證／分析驗證**（感應器準確量物理量）、**臨床驗證**（量度反映佢聲稱嘅臨床狀態），同證明**有意義嘅健康面向**（病人在乎佢捕捉嘅嘢）。缺晒三樣嘅終點係遙測，唔係證據。

## 數學

```
Analytical validation: agreement with reference (see wearable-validation.md —
                       MAPE, CCC, Bland-Altman)
Clinical validation:   correlation/discrimination against clinical anchors
                       (known-groups validity, responsiveness to change)
Endpoint economics:
  events detected per patient-year (continuous) vs per-visit sampling
  trial power: continuous measures cut sample size when between-visit
  variance dominates — N ∝ σ²/Δ², and σ² falls with dense sampling
```

## 實例

一項帕金遜病試驗考慮用手腕感應器嘅步速對比每季診所評分：

```
Clinic endpoint:  4 measurements/patient/year, high day-to-day noise
Digital endpoint: ~200 passive measurements/patient/year

Variance of the annual-change estimate falls ~5× with dense sampling →
detectable effect size at fixed power improves ~√5 ≈ 2.2×, or
equivalently sample size shrinks ~40–60% for the same hypothesis.
At £25,000 per enrolled patient, cutting 200 patients ≈ £5M saved
per trial — the commercial case for the validation investment
(itself perhaps £1–2M) across a sponsor's pipeline.
```

## 同軟件工程嘅關係

數碼終點係着臨床衫嘅數據工程紀律：**出處同版本控制**（研究中途算法更新威脅可比性——試驗版嘅 [PCCP](../ai-監管評估/) 問題；版本鎖定同橋接驗證）；**缺失數據設計**（佩戴時間缺口有資訊、唔係隨機——見[穿戴裝置驗證](../穿戴裝置驗證/)；插補選擇係科學聲稱）；同改變之後可以恢復乜原始訊號嘅**邊緣／雲分拆決定**。由第一日當量度管道係受規管軟件嘅團隊——有測試、版本、文件——平價買到終點可信度；喺快手快腳嘅管道上翻裝驗證，就係數碼終點計劃死嘅地方。

## 常見陷阱

- **當同診所相關係完整驗證**：配合有缺陷嘅診所量度證明繼承、唔係真相；要對住有意義健康面向驗證。
- **新終點監管風險**：前所未有嘅終點可能科學上更好但仍令提交沉沒——早啲接觸監管者（有資格認定計劃）。
- **感應器人群錯配**：喺年輕健康手腕驗證，部署喺有震顫同 PPG 從未見過嘅膚色差異嘅長者病人。
- **特徵漂移**：喺新數據重訓步態算法，研究中途靜靜雞重新定義終點。

## 資料來源

- Coravos A, Khozin S, Mandl KD. "Developing and adopting safe and effective digital biomarkers to improve patient outcomes." npj Digital Medicine 2019. <https://www.nature.com/articles/s41746-019-0090-4>
- Digital Medicine Society (DiMe), digital endpoints resources. <https://dimesociety.org/>
