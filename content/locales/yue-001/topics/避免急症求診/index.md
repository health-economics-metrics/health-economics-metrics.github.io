# 避免急症求診

避免急症求診計算上游干預——分流應用程式、遙距監測、虛擬病房、緊急護理改道——防止嘅急症室（A&amp;E）求診同急症入院。佢將「我哋早啲捉到」變成有成本嘅聲稱。

## 點解重要

急症護理係系統入面最昂貴嘅常規場景（急症室求診單位成本按 National Cost Collection／PSSRU 數字喺£250至£400；一次急症入院就幾千蚊），急症室擠迫又會連鎖到救護車延誤同預約手術取消。任何安全地喺上游解決需求嘅嘢——自我護理建議、即日基層醫療、社區回應——都喺系統最緊張嘅位買到產能。呢個係症狀檢查器、111式分流服務同[遙距病人監測](../遙距病人監測經濟學/)嘅標準效益行。

## 數學

```
Avoided attendances = population × (baseline rate − intervention rate)
Gross saving        = avoided attendances × unit cost per attendance
                      (+ avoided admissions × admission cost, counted separately)

Net saving          = gross saving − intervention cost − cost of new pathway usage
                      (redirected demand isn't free: a 111 call, a GP slot,
                       a virtual-ward day all have unit costs)
```

因果聲稱需要對照：求診率有趨勢同季節變化，所以淨係前後比較證明唔到任何嘢。

## 實例

為3,000名高風險病人而設嘅 COPD 遙距監測服務。配對對照評估顯示，急性惡化相關急症室求診由每病人年0.9降到0.7，急症入院由0.5降到0.42。

```
Avoided attendances = 3,000 × 0.2  = 600 × £300   = £180,000
Avoided admissions  = 3,000 × 0.08 = 240 × £3,800 = £912,000
Gross                                              £1,092,000/year

Costs: monitoring service £600,000; extra community-nurse responses £150,000
Net ≈ +£342,000/year — plus the QALY gains of exacerbations treated earlier.
```

留意入院行佔主導：淨係避免求診好少回得返監測服務嘅本；避免*入院*先係錢所在。

## 同軟件工程嘅關係

呢個係**避免事故經濟學**。可觀測性、canary 部署同早期預警系統嘅價值就係避免嘅「急症求診」——傳呼、作戰室、sev-1——每個都有全成本（工程師小時 × 費率 + 客戶影響）。同樣嘅建模規則適用：扣除新上游途徑嘅成本（警報分流唔係免費）、小心替代（製造工作但冇防止事故嘅警報係健康焦慮唔係健康），同用對照證明反事實（團隊事故率有趨勢同均值回歸，同急症室求診一樣）。

## 常見陷阱

- **均值回歸**：喺差嘅一年挑出嚟嘅高風險隊列唔治都會改善；配對對照或者階梯楔形設計必不可少。
- **供應誘導需求**：容易嘅數碼分流可能*增加*總接觸（求助門檻降低）而減少急症室佔比——要計系統總成本。
- **以平均成本為求診估值**而急症室固定成本冇跌——見[邊際成本與平均成本](../邊際成本與平均成本/)。

## 資料來源

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
