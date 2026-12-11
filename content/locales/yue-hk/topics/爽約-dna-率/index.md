# 爽約（DNA）率

DNA 率係病人冇出席亦冇取消嘅預約百分比。臨床人員、房間同時段都俾咗錢；乜都冇發生。佢係醫療入面最純粹嘅浪費指標——亦係最容易用軟件解決嘅之一。

## 點解重要

NHS England 數字（2019）：每年超過1,500萬次家庭醫生爽約，每次約£30——超過**每年£216M**——醫院門診爽約約每年800萬次（約6.4%預約），每個漏咗嘅時段平均約**£160**。因為提醒嘅邊際成本係幾便士，而追返嘅價值係一個人手齊全嘅臨床時段，減少爽約喺數碼健康有最好嘅 ROI 算術之一，所以 SMS 提醒、簡易改期同預測式超額預約係最早證實嘅數碼健康成果。

## 數學

```
DNA rate = DNAs / booked appointments × 100

Value of reduction = appointments × ΔDNA rate × value per recovered slot

value per recovered slot: the slot is refilled (activity value / waiting-list
reduction) or it is not (staff time partially reusable) — mechanism matters,
as with bed-days-saved.md.
```

## 實例

一個門診部：每年200,000個預約，DNA 率8%。一個提醒加改期服務（一撳改期嘅 SMS、交通資訊、無障礙格式）將 DNA 減到5.5%。

```
Recovered slots = 200,000 × 0.025 = 5,000/year
Refilled from the waiting list at ~£160 average outpatient value:
  5,000 × £160 = £800,000/year of recovered activity
Service cost: 200,000 × £0.40 = £80,000/year

Return ≈ 10:1, plus 5,000 waiting-list patients seen sooner
(see waiting-list-impact.md and referral-to-treatment.md).
```

效果大小（2.5個百分點）係現實嘅：提醒 RCT 一致顯示 DNA 相對減少25至40%。

## 同軟件工程嘅關係

- **呢個係排程系統問題**：提醒、自助改期、由取消自動回填輪候名單，同推動針對性雙重預約嘅爽約預測模型。每個都係普通軟件工程，但有特別清晰嘅經濟理據。
- **工程類比**：預留產能嘅爽約——訂咗但閒置嘅 CI 時段、預留雲端產能、會議室、面試小組。經濟學可以轉移：平嘅自動推送（或者自動釋放未用預留）追返昂貴嘅承諾產能。
- **預測倫理預覽**：用出席數據訓練嘅爽約模型編碼咗貧困同就醫障礙；用嚟*降低*可能唔出席者嘅優先次序會放大不公，用嚟*支援*出席（交通協助、電話替代）就減少不公。見[覆蓋面與公平](../覆蓋面與公平/)。

## 常見陷阱

- **將取消並改期當追返價值兩次計。**
- **為冇回填嘅追返時段估值**——發咗提醒嘅空時段仍然係空。
- **將 DNA 追到零**：最後幾個百分點係面對真實障礙嘅病人；懲罰式做法（N 次 DNA 後除名）靠放棄病人嚟壓低指標。

## 資料來源

- NHS England, "Missed GP appointments costing NHS millions" (2019). <https://www.england.nhs.uk/2019/01/missed-gp-appointments-costing-nhs-millions/>
- DNA cost summaries. <https://www.deep-medical.ai/cost-of-missed-nhs-appointments/>
