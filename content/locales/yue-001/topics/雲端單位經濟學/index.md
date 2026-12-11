# 雲端單位經濟學（FinOps）

雲端單位經濟學將原始雲端開支轉成**每單位產出成本**——每客戶、每交易、每宗解決個案、每 token。佢係 FinOps 能力，將「我哋 AWS 單每月£400k」變成「服務一名病人成本£0.83」。

## 點解重要

總開支數字答唔到重要問題：產品效率越嚟越高定越低？增長改善定摧毀利潤？應該收幾多錢？單位成本三個都答到。特別對數碼健康，「每宗解決個案成本」*就係*衞生服務單位成本——可以直接同委託機構為其他服務用嘅 [National Cost Collection](../全國收費表與單位成本/) 數字比較，令佢成為為數碼路徑對比傳統路徑定價嘅自然語言。

## 數學

```
Unit cost = total allocated cost (incl. shared/platform costs) / units delivered

Two families:
  resource-efficiency units: cost/GB stored, cost/vCPU-hour, cost/token,
                             cost/build-minute
  business units:            cost/customer, cost/transaction, cost/consultation,
                             cost/case-resolved

Marginal vs average discipline applies (marginal-vs-average-cost.md):
committed/reserved spend makes marginal unit cost ≈ 0 until the next
commitment step — price expansion decisions at marginal, efficiency
trends at average.
```

## 實例

一個數碼分流服務：雲端開支每月£62,000（運算£30k、數據£18k、共享平台分攤£14k），每月處理380,000宗分流：

```
Average cost per episode = 62,000 / 380,000 ≈ £0.163

Commissioner comparison: telephone triage ≈ £8–12/call, GP consultation ≈ £42
→ digital episode runs at ~2% of the cheapest human alternative — the
channel-shift economics of gds-service-metrics.md, from the cost side.

Trend check: last year £0.21/episode at 240k episodes → improving scale
economics (fixed platform costs amortizing), worth a headline in the QBR.
```

## 同軟件工程嘅關係

單位經濟學係工程選擇變得財務可讀嘅地方：令每宗成本減半嘅架構係定價優勢；超線性擴展嘅係只喺呢個指標睇到嘅定時炸彈。由衞生成本核算轉移嘅做法：**公布分攤規則**（PLICS 標準化病人層面成本核算之前，共享成本扭曲咗單位數字——你嘅平台成本分攤要同樣嚴謹）；**揀買家用嚟思考嘅單位**（委託機構買宗數，唔買 vCPU）；同將單位成本作為權威成本分母餵入每個 [ICER](../增量成本效果比/) 同[預算影響](../預算影響分析/)模型。AI 功能嘅單位係 token——見[推理單位經濟學](../推理單位經濟學/)。

## 常見陷阱

- **忽略共享成本**：唔計平台／保安／on-call 分攤嘅單位成本低估30至50%，一審計就塌。
- **虛榮分母**：「每次 API 呼叫成本」好睇；「每宗完成病人個案成本」有資訊。
- **用平均成本為邊際決定定價**：向團隊收平均單位成本做邊際上免費嘅用量，推動避免浪費嘅做戲（呢個激勵 bug 嘅 NHS 版本見[全國收費表](../全國收費表與單位成本/)）。

## 資料來源

- FinOps Foundation, unit economics. <https://www.finops.org/framework/capabilities/unit-economics/>
- FinOps Foundation, introduction to cloud unit economics. <https://www.finops.org/wg/introduction-cloud-unit-economics/>
