# 從業員時間

從業員時間係大部分衞生系統最稀缺嘅資源。量度為臨床人員每日慳幾分鐘嘅價值，需要由簡單工資算術轉到**機會成本同系統產能**：喺國家衞生服務入面，從業員時間係硬性營運瓶頸，唔係會伸縮嘅成本行。

## 點解重要

你唔可以快速變多啲家庭醫生、顧問醫生或者專科護士——培訓管道要5至15年，空缺長期存在。所以慳返一個鐘從業員時間唔係「避免咗嘅工資」（佢仍然出糧）；係*釋放咗嘅瓶頸產能*，而瓶頸產能值瓶頸產出嘅嘢。所以「每次診症慳10分鐘」係數碼健康最常見亦最常定錯價嘅行。

## 數學

三個估值層次，誠實度遞增：

```
1. Wage basis:        hours × loaded salary rate (PSSRU unit costs)
                      — what the time costs, not what it produces
2. Output basis:      hours → appointments/procedures enabled × scheme value
                      (see national-tariff-and-unit-costs.md)
3. Bottleneck basis:  if this role gates a whole pathway, hours × value of
                      pathway throughput released (theory of constraints)
```

碎片折扣：低過可用量子嘅零碎慳時（例如分散喺診所嘅3分鐘）好難重新部署；要用講明嘅使用率因子。

## 實例

環境式紀錄為一名家庭醫生每次診症慳2分鐘，每日30次診症：每日60分鐘，或者按220個工作日計**每名家庭醫生每年220小時**。

```
Wage basis:   220 × £80 (loaded GP hour, PSSRU-region) ≈ £17,600/GP/year
Output basis: 60 min/day = 5 extra 12-min consultations/day
              = 1,100 extra appointments/GP/year × £42 ≈ £46,200/GP/year
              — or the same appointments absorbed as reduced overtime and
              safer, unhurried consultations (qualitative line)
```

一個50名家庭醫生嘅聯盟，產出基準產能值約每年£2.3M——前提係啲分鐘係真（量度過，唔係供應商聲稱）、整合（完整診症而唔係碎片），同重新部署（見[釋放現金與非釋放現金](../釋放現金與非釋放現金節省/)）。

## 同軟件工程嘅關係

資深工程師時間行為一樣：佢係設計、審查同事故流經嘅瓶頸，所以按瓶頸卡住嘅嘢估值，唔係按人工。任何「AI 每名開發者慳 X 分鐘」嘅聲稱同樣適用三層估值——工資算術令細數字好睇；老實嘅問題係分鐘能唔能夠整合成可用時段，同釋放嘅產能實際產出咩。見[下游資源優化](../下游資源優化/)，了解當慳返嘅鐘屬於人人都等緊嘅人時嘅乘數。

## 常見陷阱

- **分鐘 × 人工 = 節省**——經典通脹；係產能，而且只喺講明嘅使用率下。
- **忽略量子問題**：12個5分鐘慳時 ≠ 一個空閒鐘。
- **將所有角色一視同仁估值**：路徑瓶頸嘅一個鐘值非卡口角色嘅一個鐘好多倍。

## 資料來源

- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
