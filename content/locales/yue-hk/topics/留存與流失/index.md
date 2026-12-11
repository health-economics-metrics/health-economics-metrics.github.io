# 留存與流失

留存量度用戶隊列開始後第 N 日仲活躍嘅比例（D1/D7/D30 曲線）；流失係佢嘅補集。殘酷嘅數碼健康基線：**大約90%健康應用用戶30日內放棄**——數碼健康 D30 留存約3至4%，全部應用平均約6%。

## 點解重要

Eysenbach 喺2005年命名呢個：**流失定律**——高速流失用戶係 eHealth 干預嘅內在結構特性，唔係實作 bug，eHealth 試驗流失成日超過50%。經濟後果係全面：留存界定任何效益可以交付嘅*治療窗口*，亦界定[單位經濟](../健康應用單位經濟學/)——為只留12日嘅用戶俾嘅 CAC 既交付唔到 LTV 亦交付唔到 QALY。任何冇用留存曲線加權效益嘅消費健康產品經濟模型，描述緊一個唔存在嘅產品。

## 數學

```
Retention_Dn = users active on day n / cohort size × 100
Churn rate   = users lost in period / users at period start × 100

Benefit weighting (the health-economics move):
  expected benefit per acquired user = Σ_t retention(t) × benefit rate(t)
  ≈ area under the retention curve × per-time benefit
  — NOT trial benefit × 100% of acquired users

Cost per retained-at-D30 user = CAC / D30 retention
  (at 4% D30, a £5 CAC is really £125 per retained user)
```

## 實例

一個精神健康應用程式：試驗顯示每名完成8星期嘅用戶得0.02個 QALY。部署隊列100,000次下載，留存 D7 25%、D30 8%、第8星期4%：

```
Completers          = 100,000 × 0.04 = 4,000
QALYs delivered     = 4,000 × 0.02 = 80  (not 100,000 × 0.02 = 2,000)
At £20,000/QALY     = £1.6M of health value (not £40M)

Per-download health value = £16 — the number that should set what a
payer will pay per download, and it is 4% of the naive claim.
Retention improvement case: moving week-8 completion 4% → 6% adds
40 QALYs/year ≈ £800k — retention engineering IS health production.
```

## 同軟件工程嘅關係

按上面算術，留存係產品工程最直接製造健康價值嘅指標。郁佢嘅做法好普通：首次價值時間嘅入門、重新投入設計、效能，同關鍵嘅**計劃劑量完成**——有界定終點嘅計劃（8星期，然後畢業）應該量*完成*，唔係永久 DAU，令指標同臨床模型而唔係廣告資助嘅注意力模型對齊。存活分析係啱工具（同[獲得壽命年](../獲得壽命年/)一樣嘅 Kaplan-Meier 數學）；按獲客渠道分段畫曲線，因為渠道組合郁留存多過大部分功能。

## 常見陷阱

- **反向嘅意向治療漂白**：試驗報完成者；部署經濟要計晒獲得嘅每個人（Eysenbach 嘅核心警告）。
- **留存做戲**：通知推動嘅「活躍」用戶從未做治療行動（見[投入度指標](../投入度指標/)）。
- **跨定義比較曲線**：「活躍」定義為打開對有意義行動，D30 差幾倍。
- **忽略邊個流失**：如果最病嘅流失最快，就算健康人留存改善，每用戶效益都下跌——曲線配病例組合（見[覆蓋面與公平](../覆蓋面與公平/)）。

## 資料來源

- Eysenbach G. "The law of attrition." JMIR 2005;7(1):e11. <https://www.jmir.org/2005/1/e11/>
- Mobile app retention benchmarks. <https://uxcam.com/blog/mobile-app-retention-benchmarks/>
- Healthcare product benchmarks. <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
