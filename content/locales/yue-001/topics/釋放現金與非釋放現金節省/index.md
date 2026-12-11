# 釋放現金與非釋放現金節省

釋放現金嘅節省係減少實際開支——某條預算項目縮細咗。非釋放現金嘅節省係騰出時間或者產能，攞去*重新利用*而唔係存起。衞生系統嘅財務總監當佢哋係兩種唔同嘅嘢，你都應該咁做。

## 點解重要

呢個係國家衞生服務入面任何數碼商業個案要過嘅最鋒利嘅誠實考驗。NHS 效益框架明確要求每一項聲稱嘅效益都要分類為釋放現金、非釋放現金，或者質性。大部分數碼健康「節省」——每個病人慳到嘅臨床人員分鐘、更快嘅紀錄——都唔釋放現金：有價值，但唔會減少赤字。面對資金缺口嘅信託機構財務總監只能夠使現金。另見[硬性釋放現金節省](../硬性釋放現金節省/)。

## 數學

```
Cash-releasing saving   = budget line before − budget line after
                          (must be extractable: a cancelled contract, closed ward,
                           reduced agency spend, avoided purchase)

Non-cash-releasing value = time released × unit cost of that time
                          (valued at opportunity cost; the money is NOT extractable)
```

同一件事（慳咗一個鐘）落喺邊一類，睇下一步發生乜：

```
hour saved → overtime/agency shift cancelled        → cash-releasing
hour saved → clinician sees one more waiting patient → non-cash-releasing (capacity)
hour saved → absorbed into slack, nothing changes    → no benefit at all
```

## 實例

軟件令100名護士每人每更慳30分鐘。即係 100 × 0.5 × 每週5更 × 46週 ≈ 每年11,500小時。按 Band 5 僱主成本約每小時£25計，好吸引嘅標題數字係每年£287,500。

老實嘅拆分：

- 20%時間落喺病房本來要俾銀行／中介溢價嚟應付紀錄超時嘅地方：2,300小時 × 中介價£35 = **£80,500釋放現金**（啲更真係唔使訂）。
- 60%重新用喺直接病人護理：6,900小時 × £25 = **£172,500非釋放現金產能**——係真實價值，分開報告，永遠唔好叫「節省」。
- 20%散失喺小休同干擾入面：**£0**。聲稱佢就係虛構。

一個列明£80.5k現金加£172.5k產能嘅商業個案係可信嘅。一個寫£287.5k「節省」嘅，第一個睇到嘅會計師就會打回頭。

## 同軟件工程嘅關係

AI 編程助手嘅 ROI 邏輯完全一樣：「每個開發者每日30分鐘」係非釋放現金產能，除非人手、外判開支或者雲端成本真係下跌。分類報告：

- 釋放現金：取消咗嘅外判合約、停用咗嘅工具授權、減少咗嘅雲端開支。
- 產能：功能早啲推出（價值睇[延誤成本](../延誤成本/)）、積壓清咗。
- 乜都冇：碎到切換工作時蒸發咗嘅分鐘。

仲要追蹤*釋放嘅時間實際去咗邊*——效益實現（[benefits-realization.md](../效益實現/)）之所以存在，就係因為聲稱嘅產能增益好多時一審計就蒸發。

## 常見陷阱

- **分鐘乘人工當節省**——頭號大罪。
- **按平均全成本為釋放嘅時間估值**，而嗰啲時間嘅邊際用途價值好低——見[邊際成本與平均成本](../邊際成本與平均成本/)。
- **同一個鐘計兩次**：當現金（省咗一更）又當產能（睇多咗病人）。

## 資料來源

- NHS Digital connectivity business case guidance, economic case (benefit categories). <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
