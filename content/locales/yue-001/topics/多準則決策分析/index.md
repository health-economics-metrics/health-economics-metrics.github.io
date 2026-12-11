# 多準則決策分析（MCDA）

多準則決策分析（MCDA）係衞生科技評估用嘅加權總分模型，當單一 ICER／支付意願門檻捕捉唔到決策者在乎嘅所有嘢——公平、未滿足需要、創新、預算影響、疾病嚴重度。每個準則按重要性俾權重（由持份者引出，權重和為1），每個方案每個準則得一個標準化分數（通常0至1），總分係加權和——同軟件供應商揀選記分卡一樣嘅數學形狀。

## 點解重要

MCDA 用喺 EVIDEM 之類框架，亦有啲 HTA 機構用喺孤兒／罕見病評估，嗰度嚴格每 QALY 成本門檻方法被認為太窄、捕捉唔到決定重要嘅所有嘢。ISPOR MCDA 新興良好實務工作組將可辯護地引出權重同分數嘅良好實務指引正式化，正正因為非正式加權嘅決定好容易建造亦好容易出古惑。當一項衞生科技真係有單一[支付意願門檻](../支付意願門檻/)表達唔到嘅價值維度——嚴重度、創新、公平——MCDA 俾決策者一個明確、可審計嘅結構嚟合併，而唔係一個冇講明嘅判斷。

## 數學

```
MCDA score = Σ_i (weight_i × score_i)

weights should sum to 1 (elicited via stakeholder methods such as swing
weighting or the Analytic Hierarchy Process)
```

## 實例

一個 HTA 委員會喺四個準則上為一個數碼治療評分：

```
Criterion                          Weight   Score   Weight × Score
Clinical benefit                   0.4      0.8     0.32
Cost impact                        0.3      0.5     0.15
Disease severity / unmet need      0.2      0.9     0.18
Innovation                         0.1      0.6     0.06
                                    ─────                ─────
                                    1.0                  0.71
```

權重和為1.0（0.4 + 0.3 + 0.2 + 0.1），MCDA 分數0.71（0.32 + 0.15 + 0.18 + 0.06）。委員會將0.71同預先同意嘅門檻比，或者同按同樣方法評分嘅競爭科技排名。

## 同軟件工程嘅關係

呢個同加權供應商揀選記分卡、RFP 評估矩陣或功能優先次序評分模型係同一套數——見[自建定外購](../自建定外購/)，軟件採購嘅經典加權記分卡用例。亦值得同 [WSJF 同 CD3](../wsjf-同-cd3/) 對比：WSJF/CD3 係*比率*式排序方法（延誤成本除工作大小或期間），MCDA 係加權*和*。MCDA 同 WSJF/CD3 係「點排競爭方案」嘅兩個結構唔同答案，知道一個決定實際需要邊個——跨獨立準則嘅加性價值，定係每單位稀缺產能嘅價值密度——重要過邊條公式睇落更嚴謹。

## 常見陷阱

- **權重引出偏差**：邊個定權重實際上預先決定排名，所以「公式」可以將政治或商業決定漂白成客觀計算。要紀錄邊個定權重、點定。
- **重複計算已喺別處捕捉嘅準則**：將「成本效益」作一個準則評分，同時*又*獨立評「成本影響」，會無人本意咁令金錢相對其他準則過重。
- **假精確**：兩位小數加權分（0.71）暗示嘅嚴謹超過底層0至10持份者評分實際支持嘅，而啲評分者間變異往往完全冇報。

## 資料來源

- Thokala P, Devlin N, Marsh K, et al. "Multiple Criteria Decision Analysis for Health Care Decision Making — An Introduction: Report 1 of the ISPOR MCDA Emerging Good Practices Task Force." Value Health. 2016;19(1):1-13.
- Goetghebeur MM, Wagner M, Khoury H, et al. "Evidence and Value: Impact on DEcisionMaking — the EVIDEM framework and potential applications." BMC Health Serv Res. 2008;8:270.
