# 每 QALY 碳足跡

每 QALY 碳係一個效率比率——干預嘅碳排放（或避免嘅排放）除以佢交付嘅 QALY——直接類比每 QALY 成本，令干預嘅碳效率可以同成本效率一齊評估。「碳調整淨金錢效益」再行一步，用英國 Green Book 官方非交易碳價值將碳影響貨幣化，同標準[淨金錢效益](../淨金錢效益/)相抵。

## 點解重要

NICE 同 NHS England 而家期望環境影響同成本及 QALY 一齊考慮。NHS 有公開淨零承諾：直接排放2040年淨零、完整供應鏈足跡2045年淨零。NICE 嘅衞生科技評估手冊（PMG36）將環境可持續性列為科技評估嘅新興考慮。對數碼健康產品，即係碳正喺度成為價值個案嘅第四根支柱，同成本、QALY 同[效率前沿嘅支配](../優勢支配與效率前沿/)並列——唔係取代任何一個，而係一個建得好嘅商業個案越嚟越要報告嘅維度。

## 數學

```
Carbon per QALY = total_emissions_tonnes_co2e / total_qalys
  (a negative value means net emissions AVOIDED per QALY gained — a
  double win: better health and lower carbon)

Monetized carbon impact = emissions_tonnes_co2e × carbon_value_per_tonne
  (negative emissions × positive value = a negative cost, i.e. a benefit)

Carbon-adjusted NMB = net_monetary_benefit − monetized_carbon_impact
```

呢個將成本／QALY 效率前沿概念伸延出第二條軸——每 QALY 碳——同[優勢支配與效率前沿](../優勢支配與效率前沿/)一樣嘅「畫晒所有方案睇邊個被支配」邏輯，套喺碳而唔係成本。

## 實例

一個遙距醫療服務取代面診，每年避免5,000程車、每程約8kg CO2e——避免40噸 CO2e，以負排放數字表示（−40.0噸），交付25個 QALY／年：

```
Carbon per QALY = −40.0 / 25.0 = −1.6 tonnes CO2e avoided per QALY gained
```

用 Green Book 非交易碳價值（示例數字，2023非交易中心值 ≈ £269／噸 CO2e——Green Book 每年更新碳價值，喺實際分析引用前要重新核實）：

```
Monetized carbon impact = −40.0 × £269 = −£10,760
```

−£10,760「成本」就係£10,760效益。如果干預嘅獨立淨金錢效益係£500,000：

```
Carbon-adjusted NMB = £500,000 − (−£10,760) = £510,760
```

碳節省為個案加分而唔係減分——負排放框架想呈現嘅就係呢個雙贏。

## 同軟件工程嘅關係

呢個係同 AI／雲端經濟嘅現行交匯：訓練同運行 AI 模型嘅運算碳足跡而家係 NHS 採購嘅真實行，因為超過某啲門檻嘅 NHS 供應商合約需要碳減排計劃。[雲端單位經濟學](../雲端單位經濟學/)已經追蹤每單位運算產出成本；每 QALY 碳係未來「每次推理碳成本」指標嘅自然範本，將該模組同推理單位經濟伸延到環境維度，雖然呢個指標仲未存在。

## 常見陷阱

- **範圍界線出古惑**：只計直接（Scope 1）排放而排除供應鏈（Scope 3）排放，而後者通常係數碼健康產品實際足跡嘅大部分。
- **用過時碳價值**：Green Book 每年更新非交易碳價值，所以任何引用嘅£／噸數字都要註日期，唔好當固定常數引用。
- **當「碳效率高」可以代替「符合成本效益」**：低碳低價值嘅干預仍然係 NHS 資源嘅差劣用途。碳係同成本及 QALY 並列嘅第四根支柱，唔係取代兩者。

## 資料來源

- NHS England, "Delivering a Net Zero National Health Service" (2020, updated 2022). <https://www.england.nhs.uk/greenernhs/publication/delivering-a-net-zero-national-health-service/>
- HM Treasury, The Green Book: Carbon Values supplementary guidance (updated annually; non-traded central value ≈ £269/tCO2e, 2023 — date any citation). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
