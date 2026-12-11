# 創造價值嘅產能（營運扭轉）

創造價值嘅產能係騰出時間嘅「機會效益」：用你軟件釋放嘅鐘數，醫院而家可以*做到*咩。呢個係首席營運官同醫務總監最緊要嘅指標，因為佢用佢哋被考核嘅貨幣講嘢——活動量、目標同周轉。

## 點解重要

NHS 面對龐大嘅轉介至治療積壓，未達全國輪候時間標準嘅信託機構面對規管審查同介入（見[轉介至治療](../轉介至治療/)）。請人又慢又受限；物業固定。唯一快嘅槓桿係由現有員工同空間榨出更多創造價值嘅活動。收返專科人手時間嘅軟件唔只係「慳錢」——佢*鑄造產能*：本來唔存在嘅診所、本來排唔到嘅評估，唔使請人或起樓。

## 數學

```
Hidden capacity created = time released → activity units enabled × scheme value

Activity units: outpatient attendances, pre-op assessments, monitoring reviews
Scheme value:   national tariff / NHS Payment Scheme prices
                (see national-tariff-and-unit-costs.md)
```

呢個係[從業員時間](../從業員時間/)嘅產出基準估值，擴展到一條服務線，用營運團隊本身規劃嘅活動單位表達。

## 實例

Band 6 專科護士主持術前評估診所。文書自動化為25名護士每人每日收返1小時；每小時裝到2次評估。

```
Extra assessments = 25 nurses × 2/day × 250 days = 12,500/year
At ~£120 scheme value per pre-op assessment:
  12,500 × £120 = £1.5M/year of care capacity created
```

——冇請一個護士、冇起一間房。（本詞條最初引述嘅廣為引用模型，就較細隊列得出每年£766,920；算術模式一樣——數字按護士 × 節次 × 收費表放大。）對 COO 嘅營運框架：術前評估唔再係手術名單嘅約束——當日取消手術減少、手術室使用率上升，而下一條效益行就由呢度開始（見[下游資源優化](../下游資源優化/)）。

## 同軟件工程嘅關係

同一重新框架亦可以由工資算術拯救開發者生產力聲稱：釋放嘅工程時間，表達為*機構本來負擔唔起嘅已出貨能力*——功能、遷移、可靠性工作——按機構喺邊際上為呢類能力俾嘅價估值（承辦商費率，或者延遲招聘等值）。COO 框架亦教識點推銷平台工作：用聽眾被考核嘅單位表達效益。營運領導以活動量同目標思考，唔係抽象鐘數；工程領導以路線圖項目同人手思考，唔係慳咗嘅分鐘。

## 常見陷阱

- **冇需求嘅產能聲稱**：12,500個額外評估時段只喺手術管道填得滿先重要——檢查下游約束。
- **冇付款機制嘅收費價值**：混合付款下額外活動未必帶來額外收入；價值可能係輪候名單縮減（見[輪候名單影響](../輪候名單影響/)）。
- **將產能當現金呈現**——呢個係旗艦非釋放現金效益；要標明（見[釋放現金與非釋放現金](../釋放現金與非釋放現金節省/)）。

## 資料來源

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
