# 預防經濟學

喺疾病發生或惡化之前介入嘅經濟學。標題發現反直覺：**大部分預防唔會慳錢**——係以好價錢買健康。Cohen、Neumann 同 Weinstein 喺 NEJM 嘅標誌性分析發現，少過20%嘅預防干預係淨慳成本；其餘最多係符合成本效益。

## 點解重要

「預防慳錢」係衞生政策入面重複最多嘅錯誤聲稱，建喺佢上面嘅商業個案會俾衞生經濟學家拆爛。老實結構係：預防而家俾錢（篩查成個人口、治療本來永遠唔會病嘅人嘅風險因素），遲啲返健康——通常以*好*嘅每 QALY 成本，間中慳錢，有時價錢好差。知道你喺邊個區間就係分析本身。呢個分別有商業意義：一個以「幫 NHS 慳錢」出售嘅預防產品會招致佢過唔到嘅審計；以「以£4,000買 QALY」出售，用同一事實就可以贏。路徑內版本見[及早介入](../及早介入/)。為預防計劃定成本之前，[人口歸因分數](../人口歸因分數/)先答定規模問題——計劃針對嘅風險因素可以合理消除目標疾病負擔嘅幾多。

## 數學

```
Net cost of prevention (per person) =
    intervention cost × everyone treated
  − downstream costs avoided × the few who would have progressed
  (both discounted — the avoided costs are years away; see
   discounting-and-time-preference.md)

Cost-saving requires: intervention cost < P(progression) × avoided cost × discount factor
Cost-effective requires only: net cost / QALYs gained < threshold
```

預防悖論：干預成本乘以成個人口；效益只落喺反事實嘅少數人。

## 實例

一個俾100,000名有風險成年人嘅高血壓管理應用程式，每人每年£25。10年間防止400宗中風（每宗貼現成本£45,000，損失3個 QALY）。

```
Cost:    100,000 × £25 × 10 yrs (discounted ≈ ×8.3) ≈ £20.8M
Offsets: 400 × £45,000 = £18.0M
Net cost ≈ £2.8M — NOT cost-saving

QALYs gained = 400 × 3 = 1,200
Cost per QALY = 2.8M / 1,200 ≈ £2,300/QALY — outstandingly cost-effective
```

同一計劃兩個事實：蝕£2.8M現金，以 NICE 門檻十分一嘅價錢買健康。用第二個數字資助；永遠唔好承諾第一個。

## 同軟件工程嘅關係

左移質素就係預防經濟學，附帶警告。審查、測試同靜態分析將成本套喺*每個*改動上，捉少數本來會惡化成生產事故嘅問題。缺陷成本曲線（每階段10至100倍）扮演中風成本嘅角色——老實結論同衞生一樣：左移通常成本*效益*好，唔係自動成本*節省*，因為大部分標記問題本身永遠唔會變成事故（反事實少數問題）。計佢：每期總關卡成本對實際避免事故 × 事故成本——同一實例結構，以 [NNT](../需治療人數/) 作每次捕捉單位。

## 常見陷阱

- **證據支持成本效益時聲稱成本節省**——兩個領域預防倡議嘅定義性錯誤。
- **未貼現嘅未來抵銷**：15年後嘅效益照面值。
- **忽略過度診斷／過度治療成本**：預防亦會發現假疾病——見[篩查經濟學](../篩查經濟學/)。

## 資料來源

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- Masters R, et al. "Return on investment of public health interventions." JECH 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
