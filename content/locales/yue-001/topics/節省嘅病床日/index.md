# 節省嘅病床日

一個病床日係一名病人佔用一張病床一日。「節省嘅病床日」——透過提早出院、避免入院或者虛擬病房——係 NHS 數碼商業個案嘅主力效益，亦係最常被高估嘅。

## 點解重要

病床係急症護理嘅約束限制：病床爆滿，預約手術取消、救護車排隊、急症室積壓。所以騰出病床日嘅干預帶嚟實在價值——但價值嘅*種類*完全取決於騰出嘅床之後發生咩。財務總監學識咗大幅折扣天真嘅病床日聲稱；呢個算術做啱係可信度考驗。

## 數學

```
Bed days saved = patients affected × Δ length of stay (or admissions avoided × avg LOS)

Value depends on the use of the freed capacity:
  refilled with elective activity → value = activity income or waiting-list benefit
  ward closed / flexed down      → value = staffing + running cost released (cash)
  absorbed as slack              → value ≈ marginal (hotel) cost only, £50–£150/day
```

急症病床日嘅平均全數分攤成本通常引述為£400以上（National Cost Collection 歷史上超額病床日約£350）——但見[邊際成本與平均成本](../邊際成本與平均成本/)：平均幾乎從來唔係節省額。

## 實例

遙距監測「虛擬病房」每年令600名病人早2日返屋企：節省1,200個病床日。

- **天真聲稱**：1,200 × £400 = £480,000。除非關閉病房，否則錯。
- **老實聲稱**：信託機構用預約骨科病人填返啲床。1,200病床日 ÷ 平均住3日 = 400個額外預約住院個案，按活動付款每個收入約£6,000 = **£2.4M額外獲資助活動**（扣返治療嗰啲病人嘅邊際成本），*再加* 400名病人離開輪候名單。虛擬病房嘅運作成本（£350,000）同呢個對沖。

*重新利用*嘅騰出產能往往比天真現金聲稱值錢——但係另一種價值，一定要咁標明（[釋放現金與非釋放現金](../釋放現金與非釋放現金節省/)）。

## 同軟件工程嘅關係

「節省嘅伺服器日」行為一模一樣。停用常開環境只有當實例終止或者預留到期先釋放現金；產能被吸收返入資源池就只值佢嘅邊際成本（承諾開支上約0）。並行紀律：每個聲稱嘅節省都要講明*機制*——終止、用有價值工作回填，定係蒸發。縮短住院時間嘅軟件（出院協調、遙距監測、診斷周轉）應該建模晒三個情景，俾信託機構按病房揀。

## 常見陷阱

- **以平均成本估值**邊際產能——經典錯誤。
- **重複計算**：同一張騰出嘅床同時計節省病床日*同*避免入院*同*輪候名單縮減。
- **假設節省嘅日子係貴嘅日子**：住院尾段節省嘅係最平（低病情）嘅日子。

## 資料來源

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- Economics by Design, NHS cost calculator. <https://economicsbydesign.com/tools/nhs-cost-calculator/>
