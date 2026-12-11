# 全國收費表與單位成本

NHS 按規則化嘅全國價目表為活動付款俾服務提供者——歷史上係 National Tariff／Payment by Results，2023年4月1日起由 **NHS Payment Scheme（NHSPS）**取代。價格背後係一套全國單位成本基建：**National Cost Collection（NCC）**同 **PSSRU Unit Costs of Health and Social Care** 彙編。

## 點解重要

呢啲係每個可信 NHS 商業個案嘅分母。當聲稱話「一次門診值£160」或者「一個 Band 6 護士小時成本£31」，啲數字就來自呢套基建——用官方數字而唔係自己作嘅，先令獨立評估可以比較、財務團隊願意合作。對供應商嚟講，收費表亦界定*收入*一面：你軟件促成嘅活動（額外診所、回填病床）按計劃價格估值。

## 數學

```
Tariff price per unit of activity (HRG-coded spell, outpatient attendance)
  = national average unit cost (from NCC) × Market Forces Factor (local adjustment)
  under NHSPS: blended fixed + variable ("aligned payment and incentive") elements

NCC unit cost = trust-reported total cost of an activity type / activity volume
                (built on Patient-Level Information and Costing Systems, PLICS)

PSSRU compendium: ~80 standard unit costs (GP consultation, nurse-hour by band,
ED attendance…) — the default source in UK economic evaluations.
```

## 實例

你嘅軟件喺250個工作日嘅一年入面，每日為一名 Band 6 護士慳返1小時：

```
PSSRU-based Band 6 cost incl. overheads ≈ £31/hour (check current edition)
Capacity value = 250 × £31 = £7,750/nurse/year (non-cash-releasing)
```

或者個護士每日多做2個門診跟進預約，按約£160計劃價值：500 × £160 = **每年£80,000嘅獲資助活動**——視乎重新部署方式，聲稱價值相差十倍，全部來自官方單位成本。兩個聲稱都可審計，因為分母係公開嘅；重點就喺呢度。

## 同軟件工程嘅關係

呢個係**內部價目簿**模式。英國衞生經濟學行得通，因為每個評估用同一套公開單位成本；工程機構大多冇，所以每個商業個案自己發明工程師小時、事故、部署嘅成本。平台團隊可以公布正正咁嘅一本簿——按職級每工程師小時全成本、按嚴重度每宗事故、每建置分鐘——並要求所有建議使用。成本分攤／展示系統亦重現收費表已知嘅失效模式：平均成本定價推動刷量，固定付款推動供應不足。NHSPS 由純活動付款演變到固定加變動混合，係內部平台定價激勵設計二十年嘅教訓。

## 常見陷阱

- **過時數字**：NCC、PSSRU 同 NHSPS 價格每年更新——每個數字註明日期。
- **收費價格 ≠ 成本**：價格係經調整嘅全國平均；你本地邊際成本唔同（見[邊際成本與平均成本](../邊際成本與平均成本/)）。
- **冇機制實際交付並收取額外活動款項就按收費表為產能估值**。

## 資料來源

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
