# 需篩查人數（NNS）

NNS 係喺界定隨訪期內，要有幾多人接受篩查（唔只治療）先防止**一個**不良結果，按人群基線風險同早期發現及治療達到嘅相對風險下降計。佢係 NNT 嘅篩查計劃層面類比：NNT 問要*治療*幾多人先防止一個結果；NNS 問要幾多人行完成條*先篩查後治療*路徑先到。

## 點解重要

Rembold 喺1998年引入 NNS，專登令篩查計劃可以同治療喺同一基礎上比較，因為篩查測試嘅標題相對風險下降收埋咗治療冇收埋嘅兩樣嘢：實際獲邀篩查人群嘅基線風險，同每個被篩查嘅人都承受測試成本同假陽性負擔，唔只係之後受益嘅少數。英國國家篩查委員會嘅成本效益關卡（見[篩查經濟學](../篩查經濟學/)）正正建喺呢個分別上——喺低基線風險人群中相對風險下降好驚人嘅篩查計劃，NNS 仍然可以過千，到時每防止一個結果嘅計劃成本先係真問題。

## 數學

```
NNS = 1 / (baseline_risk × relative_risk_reduction)

baseline_risk           = probability of the outcome in the screened
                           population over the follow-up period (0–1)
relative_risk_reduction = proportional risk reduction achieved by
                           screening-enabled early treatment (0–1)

Program cost per outcome prevented = NNS × cost_per_screen
```

直接同 [NNT](../需治療人數/) 比：NNS 將成個篩查 → 診斷 → 治療漏斗嘅效能摺入一個數字，而 NNT 已經假設病人已確診並開始治療。

## 實例

一個篩查計劃目標人群喺研究期嘅基線事件風險2%（`baseline_risk = 0.02`），早期發現達到25%相對風險下降（`relative_risk_reduction = 0.25`）：

```
NNS = 1 / (0.02 × 0.25) = 1 / 0.005 = 200

200 people must be screened to prevent one outcome.

At £50 per screen:
Programme cost per outcome prevented = 200 × £50 = £10,000
```

呢個£10,000數字先應該同結果本身嘅成本同佢會損失嘅 QALY 衡量——同[預防經濟學](../預防經濟學/)對預防計劃一般做嘅比較一樣。

## 同軟件工程嘅關係

NNS 就係「要幾多用戶、事件或請求行過偵測或分流流程，先捉到一個值得行動嘅真陽性」——直接適用於警報式監察同分流系統，目標狀況盛行率低會令 NNS 膨脹，同佢令陽性預測值崩潰一樣（見[篩查經濟學](../篩查經濟學/)同[臨床 AI 評估](../臨床-ai-評估/)）。一條要處理200個事件先捉到一個真嘅監察規則，只有當捕捉價值至少係每事件分流成本嘅200倍先值得行——同上面醫療實例一模一樣嘅算術。

## 常見陷阱

- **忽略基線風險依賴**：同一篩查測試或計劃喺高風險對低風險人群有好唔同嘅 NNS——同成本效益。永遠唔好引 NNS 而唔講明佢係為邊個人群計。
- **數錯分母**：NNS 數嘅係*被篩查*嘅人，唔係陽性或開始治療嘅人——佢已經包含成個漏斗效能，所以唔應該同只喺陽性者上數嘅指標比。
- **跨隨訪期比較**：隨訪期短通常令 NNS 膨脹，因為窗口內觀察到嘅事件較少。NNS 數字只有喺同一隨訪期下計先可比。

## 資料來源

- Rembold CM. "Number needed to screen: development of a statistic for disease screening." BMJ. 1998;317(7154):307-12.
