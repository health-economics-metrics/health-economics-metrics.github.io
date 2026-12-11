# 穿戴裝置驗證

驗證指標量化穿戴裝置量度同臨床金標準（心率用 ECG、睡眠用多導睡眠圖）幾吻合：**MAPE**、一致性相關、Bland–Altman 一致性——加把關現實數據質素嘅營運指標：**佩戴時間依從**同**數據完整度**。

## 點解重要

驗證係下游所有嘢嘅先決條件：證明唔到同參考量度一致嘅器材，錨唔到[數碼終點](../數碼終點與生物標記/)、支撐唔到 [RPM 收費](../遙距病人監測經濟學/)，亦帶唔到臨床聲稱。領域公認嘅心率門檻：對 ECG **MAPE ≤5%**（嚴格）或 **≤10%**（寬鬆）。文獻參考點：Oura Gen 3 靜息心率 MAPE 1.67%（CCC 0.97）；Fitbit Charge 6 MAPE 約5.5%——消費器材而家橫跨臨床級界線，正正係點解按器材按情況量度重要。

## 數學

```
MAPE = (1/n) Σ |measured_i − reference_i| / reference_i × 100

CCC (concordance correlation) = agreement including both correlation
      and systematic bias (Pearson r penalized by location/scale shift)

Bland–Altman: mean bias ± 1.96 SD limits of agreement — shows whether
      error depends on the value's magnitude

Operational gates:
Wear-time compliance = time worn / protocol time × 100
Data completeness    = observed data points / expected × 100
```

驗證一定要**按活動狀態**（休息、運動、睡眠）同人群分開報告——PPG 光學感應喺運動偽影、接觸差同深膚色下退化，係一個有紀錄、同公平相關嘅失效模式。

## 實例

一個虛擬病房計劃揀監察穿戴裝置。候選 A：靜息 MAPE 2.1%、運動 MAPE 11.4%。候選 B：靜息3.8%、運動6.9%。

```
Use case: deteriorating-patient detection at home — alerts trigger on
sustained elevated HR, often during activity.
Candidate A's headline (2.1%) wins the brochure; candidate B wins the
use case: at the alert-relevant condition (motion), A's 11.4% error
at HR 100 = ±11 bpm — spanning the entire alert threshold band,
generating false escalations (each a nurse callout, ~£40) or misses.

False-alert economics: 500 patients × 2 extra false alerts/week × £40
= £2.08M/year of error cost from choosing the wrong validation number.
```

## 同軟件工程嘅關係

工程師揀感應器時消費驗證數據，建量度功能時*生產*驗證數據——兩個角色要同一紀律：喺部署條件而唔係示範條件下測試（軟件類比：喺你嘅生產工作負載基準測試，唔係供應商嘅）。佩戴時間同完整度係產品工程結果——舒適度、電池壽命、充電習慣設計同同步可靠度，決定30日16日嘅 RPM 收費關卡過唔過（[遙距病人監測經濟學](../遙距病人監測經濟學/)）同試驗數據集分唔分析得到。當缺失係設計嘅訊號：由第一日喺 schema 分清「冇戴」「有戴但冇訊號」同「同步失敗」——塌做 null 就毒晒所有下游分析。

## 常見陷阱

- **匯總 MAPE 收埋特定情況失效**——實例嘅陷阱。
- **驗證人群 ≠ 部署人群**：年齡、膚色、震顫、肥胖全部移動光學感應誤差；檢查研究人口特徵。
- **需要一致性嘅地方報相關**：高 Pearson r 帶系統偏差仍然喺絕對門檻上錯分——堅持 CCC/Bland–Altman。
- **插補通脹完整度**：填咗嘅缺口當觀察數據報。

## 資料來源

- Consumer wearable HR validation (Oura Gen 3/4). <https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/>
- Wearable validity thresholds (MAPE standards). <https://formative.jmir.org/2025/1/e70835>
- Multi-device validation studies. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6431828/>
