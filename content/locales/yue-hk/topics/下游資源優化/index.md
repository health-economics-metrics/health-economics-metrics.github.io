# 下游資源優化

為一名資深從業員——家庭醫生、高級專科培訓醫生、顧問醫生——慳返一個鐘，往往可以防止成個多專業團隊（MDT）嘅護士、行政文員同治療師等臨床簽核而出現嘅瓶頸延誤。解開瓶頸嘅價值就係佢下游所有人嘅吞吐量。

## 點解重要

醫療靠授權鏈運作：出院等顧問醫生簽核、治療計劃等 MDT 審視、轉介等分流。當卡口角色延誤，成本唔係一個人一個鐘——係每個依賴角色閒置或受阻時間，加病人懸住嘅時間（額外[病床日](../節省嘅病床日/)、更長[RTT 等候](../轉介至治療/)）。呢個係套用喺臨床路徑嘅約束理論：*喺約束位*慳一個鐘值成個系統嘅邊際吞吐；喺其他位慳一個鐘值少好多。

## 數學

```
Value of unblocking = Σ over downstream roles (blocked hours released × unit cost)
                    + pathway throughput gain × value per pathway completion

Contrast: value of the same hour saved at a non-gating role ≈ that role's
capacity value alone (see practitioner-time.md).
```

用實證搵約束：工作喺邊排得最耐？延誤追溯到邊個收件匣？

## 實例

一個病房嘅出院每朝要顧問醫生審視。顧問醫生每日花90分鐘由分散喺唔同系統嘅資料砌起嚟；審視到14:00先完，每日有6宗出院太遲完成——每宗代價一個可避免病床日。

出院摘要儀表板（化驗、藥物、警示喺同一畫面）將砌資料時間減到20分鐘；審視11:30完成：

```
Bed days avoided     = 4 of the 6 late discharges × 365 ≈ 1,460 bed days/year
Downstream unblocking: 2 discharge coordinators + pharmacy + transport
                       previously idle-then-crunched each afternoon —
                       ~3 staff-hours/day of blocked time released ≈ 1,100 hrs/yr
```

顧問醫生自己嘅70分鐘係價值入面*最細*嗰部分——正正係呢個指標嘅重點。按機制為病床日估值（見[節省嘅病床日](../節省嘅病床日/)），員工小時作產能。

## 同軟件工程嘅關係

呢個就係代碼審查、架構簽核同 staff engineer 嘅收件匣。當五個工程師等一日嘅設計批核人，成本係五個工程師日加工作本身一日[延誤成本](../延誤成本/)——唔係一個審查者小時。壓縮卡口角色任務嘅工具（更好嘅審查脈絡、自動預檢查、砌好批核人需要嘅儀表板）買到系統吞吐，唔係個人方便。量度約束位嘅接手／等候時間（見[流動指標](../流動指標/)）——佢係軟件版嘅14:00出院懸崖。

## 常見陷阱

- **優化非約束**：為冇嘢排喺後面嘅角色造靚工具，系統價值接近零。
- **約束遷移**：解開咗顧問醫生，約束就搬（去藥房、去交通）——聲稱全部吞吐增益之前要建模*下一個*約束。
- **將下游小時當現金**：受阻時間釋放係產能，要經[重新部署測試](../釋放現金與非釋放現金節省/)。

## 資料來源

- Goldratt EM, *The Goal* (theory of constraints).
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
