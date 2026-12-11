# EQ-5D

EQ-5D 係 EuroQol 組織量度健康相關生活質素嘅標準化問卷。大部分 [QALY](../質素調整生命年/) 計算入面嘅效用權重就係佢產生嘅——NICE 參考案例指明佢係成人嘅首選量度。

## 點解重要

任何想聲稱帶嚟 QALY 嘅數碼健康產品都需要經驗證工具嘅效用值，而 EQ-5D 喺英國同大部分歐洲係默認選擇。佢短到可以嵌入應用程式（5條問題 + 一個視覺量尺），即係軟件產品可以喺正常使用中順手收集到 HTA 級嘅結果數據——相比需要專門研究嘅藥物，係結構上嘅優勢。

## 數學

EQ-5D-5L 喺**5個維度**——行動能力、自我照顧、日常活動、痛楚／不適、焦慮／抑鬱——每個問一條問題，各以**5個級別**作答（冇問題……極嚴重問題），再加一個0至100嘅視覺模擬量表（EQ VAS）。

```
Health state = 5-digit profile, e.g. "21221"
Utility index = value_set(profile)

The value set is country-specific, derived from time-trade-off /
discrete-choice surveys of the general public. Anchors: 1 = full health,
0 = dead; states worse than death are negative (UK 3L set floor: −0.594).
```

之後 QALY 計算就係 `持續時間 × 效用`。

## 實例

一個肌肉骨骼復康應用程式喺1,000名完成課程嘅用戶入門時同6個月後量度 EQ-5D-5L。

```
Mean utility at baseline:  0.62
Mean utility at 6 months:  0.71
Gain sustained (assume) 1 year: (0.71 − 0.62) × 1.0 = 0.09 QALYs per user
```

對比對照組0.03嘅變化（自然康復），可歸因增益係每用戶0.06個 QALY。按每 QALY £20,000至£30,000換算：**每名完成用戶£1,200至£1,800嘅健康價值**——呢個數字就係應用程式同付款方議價嘅錨。（EQ-5D 指數嘅最小臨床重要差異通常喺0.03至0.08範圍，所以0.06係合理，但要過到對照比較；見[病人自述結果](../病人自述結果/)。）

## 同軟件工程嘅關係

- **埋入產品度量。** 註冊時同隨訪時做 EQ-5D 只係幾版介面；回報係 HTA 級證據。向 EuroQol 攞授權（必須，部分用途免費）。
- **用部署國家正確嘅價值集**——同樣答案喺英國、德國、日本得分唔同。
- **設計啟示**：EQ-5D 展示一份好細嘅標準化問卷加公開計分函數，就產生到可比較嘅單一指數。任何可信嘅開發者體驗指數都應該係咁——標準化工具、公開權重，唔係隨意感覺。見 [SPACE 同 DevEx](../space-同-devex/)。

## 常見陷阱

- **冇對照嘅前後比較**——均值回歸同自然康復會誇大天真增益。
- **倖存者偏差**：淨係量度留低嘅用戶（見[留存與流失](../留存與流失/)）。
- 跨研究**混用 3L 同 5L 版本或價值集**——數字有系統性差異。
- 輕度受影響群體嘅**天花板效應**：好多用戶基線已經接近1.0，冇空間顯示增益。
- **當價值集不言自明**：價值集俾出嘅效用數字本身係透過時間權衡法（或相關嘅選擇式調查）向公眾引出嚟——見[時間權衡法（TTO）效用引出](../時間權衡法-tto-效用引出/)。

## 資料來源

- EuroQol: EQ-5D-5L. <https://euroqol.org/information-and-support/euroqol-instruments/eq-5d-5l/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
