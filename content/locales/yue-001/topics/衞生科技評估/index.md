# 衞生科技評估（HTA）

HTA 係衞生系統決定一項科技——藥物、器材或軟件——值唔值得俾錢嘅正式、制度化程序。佢將臨床效能證據同經濟評估結合，按已公布、強制嘅方法學。

## 點解重要

如果你賣嘢入國家衞生服務，一個 HTA 機構可能字面上決定你嘅市場准入。知道本地程序就知道你真正嘅價值監管者：

- **NICE（英格蘭）**：按界定嘅*參考案例*做法定評估——[EQ-5D](../eq-5d/) 嘅 QALY、NHS+PSS [角度](../分析角度/)、3.5% [貼現](../貼現與時間偏好/)、要求 [PSA](../機率敏感度分析/)——按£20k至£30k/QALY連[嚴重度修正](../qaly-缺口與嚴重度修正/)評判；高度專門科技加權可達£100k以上。
- **ICER（美國，非政府）**：附*健康效益價格基準*嘅證據報告——產品喺每 QALY/evLYG $100k至$150k下符合成本效益嘅價格——用作談判籌碼；再加預算影響「負擔能力警報」。
- **加拿大（CADTH → CDA-AMC）**：按約CAD$50k/QALY做報銷審查；歷史上約95%提交都被要求減價。

## 數學

HTA 嘅力量唔係公式而係**強制方法**：每份提交按同一參考案例規則計同一 [ICER](../增量成本效果比/)，令結果跨產品跨年可比。參考案例指明結果量度、效用工具、角度、對照揀選、貼現率、時間範圍同不確定性分析——移除贊助者可以耍花樣嘅每一個自由度。

## 實例

一個數碼治療提交 NICE 式評估：

```
Model: ΔC = +£450/patient, ΔE = +0.03 QALYs → ICER = £15,000/QALY ✓ under £20k
Reference-case checks:
  utilities from EQ-5D-5L with UK value set              ✓
  comparator = current care pathway (not "no treatment") ✓
  PSA: 71% probability cost-effective at £20k            ✓ (reported)
  severity modifier: shortfall below ×1.2 bounds         — none claimed
Recommendation: routine commissioning, with real-world data collection.
```

贊助者自己偏好嘅分析顯示£9,000/QALY；參考案例強制老實對照，推到£15,000。呢個差距就係參考案例*存在嘅原因*。

## 同軟件工程嘅關係

可轉移嘅產物就係**內部參考案例**：所有工具／平台商業個案用一個強制方法——聲明對照、標準單位成本（模式見[全國收費表與單位成本](../全國收費表與單位成本/)）、固定貼現率、要求敏感度分析、標準範本。向平台委員會提交「工具版 AMCP 檔案」令建議可比、耍花樣睇得見，正如 HTA 對藥物所做。由細過 NICE 開始：兩版範本加一本公開價目簿，好過完全冇標準。

多週期 HTA 模型實際點樣逐週期隊列模擬，見 [Markov 隊列模擬](../markov-隊列模擬/)。

## 常見陷阱

- **當 HTA 係監管許可後嘅例行公事**——CE/UKCA/FDA 許可話產品安全；HTA 決定*值唔值得買*。唔同關卡、唔同證據。
- **試驗後先建經濟模型**——證據生成應該由參考案例要求倒推設計。
- **忽略司法管轄區差異**：喺美國$120k/QALY可資助嘅 ICER 喺 NICE £30k 過唔到；按市場規劃證據同定價。

## 資料來源

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER 2023 Value Assessment Framework. <https://icer.org/our-approach/methods-process/value-assessment-framework/>
- Canada's Drug Agency (CDA-AMC). <https://www.cda-amc.ca/>
