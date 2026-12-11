# 投入度指標

投入度指標量度用戶實際用健康應用程式幾多：DAU/MAU 黏性、節次頻率同時長、功能使用。喺數碼健康，投入度唔係虛榮——係**劑量**：任何臨床效果都要經佢流過嘅暴露。

## 點解重要

留喺樽入面嘅藥醫唔到任何人；未安裝或未打開嘅應用程式係同一失效模式。消費健康產品嘅每個衞生經濟聲稱都乘住投入度——試驗顯示嘅功效係喺某使用水平量嘅，現實價值按部署使用幾接近嗰個水平縮放。標準產品基準：流動應用一般 DAU/MAU 約**20%算健康**，&gt;25%出色；健康應用往往更低。

## 數學

```
Stickiness (DAU/MAU) = daily active users / monthly active users × 100
Session metrics      = sessions/user/period; avg duration = total time / sessions
Feature engagement   = users performing key action / active users

Dose-response framing (the health-economics upgrade):
  realized effect ≈ trial effect × f(actual usage / trial usage)
  where f comes from dose-response analysis — see the "effective
  engagement" concept in adherence-and-persistence.md: enough usage
  to achieve the intended outcome, which may be modest and finite
```

## 實例

一個血壓應用程式嘅樞紐研究顯示每星期記錄≥4次讀數嘅用戶收縮壓降6 mmHg。喺50,000名註冊用戶部署：

```
MAU 20,000 (40%); of those, logging ≥4×/week: 7,000
Effective-dose users = 7,000 / 50,000 = 14% of the registered base

Population-level effect ≈ trial effect delivered to 14%, not 100%:
any economic model quoting "50,000 users × 6 mmHg" overstates ~7×.
Honest model: 7,000 × full effect + partial credit (from dose-response
data, if any) for the 13,000 sub-threshold users.
```

呢個乘法——經投入漏斗到有效劑量——係數碼健康經濟最常膨脹嘅位。

## 同軟件工程嘅關係

工程師擁有投入漏斗，即係擁有一個*臨床*變數：入門摩擦、通知策略、載入時間同離線韌性全部郁交付嘅劑量。兩個設計含意：埋點**臨床有意義行動**（記錄讀數、完成課堂），唔係打開次數——建喺通知彈跳節次嘅 DAU 係劑量詐騙；同將投入目標當*足夠*目標而唔係最大化——一個每星期5分鐘就達成結果然後讓開嘅應用程式，臨床理想而指標「差」（有效投入見[依從與持續](../依從與持續/)）。投入工作本身用上面人口效果模型估值：有效劑量佔比加2點就係可量化嘅 QALY 行。

## 常見陷阱

- **當投入係結果**：使用係手段；結果係 [PROM](../病人自述結果/) 或臨床終點。
- **雙峰使用取平均**：健康應用人口分成忠實用戶同幽靈；平均描述唔到任何人——分隊列。
- **黑暗模式劑量通脹**：連勝同內疚通知抬高指標，可以傷害健康應用服務嘅焦慮人群；臨床產品帶臨床倫理。
- **供應商基準出處**：大部分公開投入基準嚟自分析供應商，唔係同行評審；對住自己試驗校準。

## 資料來源

- App engagement benchmarks. <https://getstream.io/blog/app-retention-guide/>
- Health app KPI guides. <https://www.darly.solutions/blog/key-metrics-for-health-apps-success-a-guide-to-kpis-and-outcomes>
- Yardley L, et al. on effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
