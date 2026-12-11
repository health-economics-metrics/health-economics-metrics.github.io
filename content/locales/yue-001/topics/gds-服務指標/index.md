# GDS 服務指標

英國政府數碼服務（GDS）服務手冊要求每個政府數碼服務有四個 KPI：**每交易成本、用戶滿意度、完成率同數碼使用率**。合起嚟係公共數碼服務嘅最小經濟——亦係 NHS 數碼服務繼承嘅範本。

## 點解重要

GDS 指標編碼咗資助十年政府數碼化嘅渠道轉移商業個案：Digital Efficiency Report 發現數碼交易比電話平約20倍、比面對面平約50倍（地方政府數字：網上£0.15、電話£2.83、面對面£8.62）。但節省只有當人*完成*數碼旅程（完成率）、*取代*昂貴渠道（使用率）先兌現——四個 KPI 係一個經濟模型，唔係四個儀表板。

## 數學

```
Cost per transaction = total service cost / completed transactions
Completion rate      = completed / started transactions × 100
Digital take-up      = digital transactions / all-channel transactions × 100
User satisfaction    = % satisfied+very satisfied (5-point, in-service survey)

Channel-shift saving = volume × take-up shift × (cost_old_channel − cost_digital)
… minus failure demand: (1 − completion rate) × fallback channel cost
```

## 實例

一個 NHS 預約管理服務：每年200萬宗交易，而家70%電話（每通£3.20）/ 30%數碼（£0.25）。重新設計將數碼使用率提到55%、完成率由84%到93%：

```
Take-up shift saving = 2M × 0.25 × (3.20 − 0.25) = £1,475,000/year

Failure-demand saving: failed digital journeys fall back to phone
  before: 2M × 0.30 × 0.16 × £3.20 = £307,200
  after:  2M × 0.55 × 0.07 × £3.20 = £246,400
  net £60,800/year — completion improvements protect the take-up gains

Satisfaction is the leading indicator: dissatisfied users revert to phone,
so a satisfaction drop forecasts take-up decay before it appears.
```

## 同軟件工程嘅關係

呢四個 KPI 係[成本後果表](../成本後果分析/)嘅生產級例子：一個成本指標、三個結果指標，永遠唔壓成一個分數。對產品工程師嘅營運教訓：**完成率係漏斗埋點問題**（每個放棄點都搵得到修得到）；**每交易成本係[雲端單位經濟學](../雲端單位經濟學/)**加人手協助渠道成本；**使用率係扮咗嘅公平指標**——唔能夠或者唔願意轉渠道嘅用戶不成比例係長者、殘疾人士同貧困者，所以進取地關閉渠道會將「節省」變成取用傷害（見[覆蓋面與公平](../覆蓋面與公平/)）。公布 KPI（GOV.UK 逐個服務公布）本身係機制：透明紀律預測，同[效益實現](../效益實現/)審計一樣。

## 常見陷阱

- **靠強迫提升使用率**：關電話線提升使用率，將失敗需求倒俾前線員工；要量全系統成本。
- **由第2頁量完成率**：喺流失點之後開始漏斗，令比率好睇。
- **每交易成本忽略協助數碼支援**同失敗需求處理。
- **只喺成功完成時做滿意度問卷**——唔滿意嘅大多到唔到問卷。

## 資料來源

- GOV.UK Service Manual, measuring success / mandatory KPIs. <https://www.gov.uk/service-manual/measuring-success/data-you-must-publish>
- Digital Efficiency Report. <https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report>
