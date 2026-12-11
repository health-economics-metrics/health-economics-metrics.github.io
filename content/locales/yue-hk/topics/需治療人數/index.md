# 需治療人數（NNT）

NNT 係喺指明時間框架內，要接受干預令**多一個**病人受益嘅病人數。佢將誤導人嘅百分比風險下降，轉化成人人都識推理嘅「每得益所費功夫」單位。

## 點解重要

「減少心臟病25%！」聽落好決定性。如果5年基線風險係4%，絕對減幅係1個百分點，所以**100人要服藥5年先有1人受益**——而全部100人俾成本同副作用。NNT 係相對風險營銷嘅解藥，所以實證醫學以佢打頭。一級預防嘅 Statins：每避免一次心臟病 NNT ≈ 50至100（5年）。佢嘅鏡像 **NNH**（需傷害人數）數每傷害一人要治療幾多人。

## 數學

```
ARR = control event rate − treatment event rate   (absolute risk reduction)
NNT = 1 / ARR

NNH = 1 / (harm rate_treatment − harm rate_control)

Economic bridge:
cost per event prevented = NNT × cost per treatment course
```

一定要講時間框架同基線人口——冇兩者 NNT 冇意義。

## 實例

醫院一個跌倒預測系統標記高風險病人作干預（床感應器、審視、監督）。試驗：受傷跌倒由入院3.2%降到2.4%。

```
ARR = 0.8 percentage points → NNT = 1/0.008 = 125
   (125 patients must get the intervention bundle to prevent 1 injurious fall)

Intervention cost ≈ £40/patient → cost per fall prevented = 125 × 40 = £5,000
Cost of an injurious inpatient fall (extra stay, imaging, litigation) ≈ £12,000
Net: prevention pays ~2.4:1 — and the QALY gain is on top.
```

留意 NNT 點樣令聲稱老實：「跌倒減25%」同「每治療125名病人防止一次跌倒」係同一結果，但說服力唔同。

## 同軟件工程嘅關係

NNT 係任何對好多項目行動、捉少量嘅關卡或檢查嘅啱單位：**「要幾多個 PR 通過 AI 審查關卡先捉到一個要上生產嘅缺陷」**。如果關卡每捉到一個真嘅要審400個 PR（NNT = 400），每個4分鐘開發者注意力，捉一個要約27個開發者小時——而家同佢防止嘅事故成本比。NNH 對應假陽性：幾多個 PR 出一個*假*旗，每個消耗幾多注意力同信任？篩查式工具（linter、保安掃描器、異常偵測）出貨時應該附 NNT/NNH 算術——低盛行率點解令啲數好殘酷，見[篩查經濟學](../篩查經濟學/)。[需篩查人數](../需篩查人數/)係高一層嘅類似數字，對應成個篩查後治療計劃而唔只治療。

## 常見陷阱

- **冇時間框架**：「NNT = 50」冇意思；「5年內 NNT = 50」先係聲稱。
- **移植基線風險**：高風險試驗人口算出嘅 NNT 喺低風險部署人口會崩潰。
- **忽略 NNH**——NNT 400、NNH 3 嘅關卡係滋擾產生器，唔係安全系統。

## 資料來源

- Laupacis A, Sackett DL, Roberts RS. "An assessment of clinically useful measures of the consequences of treatment." NEJM 1988. <https://pubmed.ncbi.nlm.nih.gov/3374545/>
- TheNNT explained. <https://www.thennt.com/thennt-explained/>
