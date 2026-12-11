# 篩查經濟學

篩查經濟學支配對無症狀人口做測試嘅價值。核心數學事實：**喺疾病盛行率低時，就算出色嘅測試都產生多數假陽性**——追查佢哋嘅下游成本可以淹沒真陽性嘅效益。

## 點解重要

自1968年起，WHO 嘅 Wilson–Jungner 準則為群體篩查定下標準：病況要重要、測試要可接受同準確、要有有效治療、經濟要計得掂。英國國家篩查委員會批准任何全國計劃前做正式成本效益分析——大部分建議都拒絕。每個「AI 會為所有人篩查所有嘢」嘅推銷都撞上呢套機制，通常輸俾下面嘅算術。

## 數學

陽性預測值（PPV）——陽性結果屬實嘅機率——喺低盛行率下崩潰：

```
PPV = (sens × prev) / [sens × prev + (1 − spec) × (1 − prev)]

Example: sensitivity 90%, specificity 95%, prevalence 0.5%:
PPV = (0.9 × 0.005) / (0.9 × 0.005 + 0.05 × 0.995)
    = 0.0045 / (0.0045 + 0.04975) ≈ 8.3%
```

12個陽性有11個係假。完整計劃經濟學：

```
Cost per true case found = (screening cost + workup cost × all positives) / true positives
Then: is finding a case worth that? (earlier-intervention value per case,
      minus overdiagnosis harm — cases found that would never have mattered)
```

## 實例

為一種罕見病做 AI 視網膜篩查，100,000人，盛行率0.5%，敏感度90%，特異度95%，掃描£15，確認檢查£400：

```
True positives:  100,000 × 0.005 × 0.90 = 450
False positives: 100,000 × 0.995 × 0.05 = 4,975
Cost = 100,000 × 15 + (450 + 4,975) × 400 = 1.5M + 2.17M = £3.67M
Cost per true case ≈ £8,156
```

如果早期治療每宗慳£20,000 + 1個 QALY，計劃輕鬆通過。將特異度提到99%（少啲虛驚）：檢查成本降到 (450 + 995) × 400 = £0.58M，總數£2.08M，每宗成本 ≈ **£4,622**——喺低盛行率下，贏篩查經濟學嘅係特異度，唔係敏感度。

## 同軟件工程嘅關係

靜態分析、保安掃描同異常偵測係喺代碼庫同遙測上面嘅篩查計劃，真缺陷盛行率通常每個警報機會遠低過1%。同一套數學解釋警報疲勞：喺低盛行代碼上95%特異嘅掃描器會用假陽性淹死團隊，而每個假陽性消耗注意力同侵蝕信任，直到真警報都冇人理（臨床叫*篩查傷害*；工程叫*傳呼麻木*）。藥方由衞生轉移：先提特異度再提敏感度、篩較高盛行率子群（風險為本瞄準 ↔ 只掃改動代碼）、同將分流成本計入工具經濟——見 [NNT](../需治療人數/) 同[臨床 AI 評估](../臨床-ai-評估/)。要為成個篩查計劃而唔係單一測試定規模，見[需篩查人數](../需篩查人數/)——要幾多人行完整條篩查及治療路徑先防止一個結果。

## 常見陷阱

- **引用敏感度／特異度唔連盛行率**——冇 PPV 嘅準確度係營銷。
- **忽略過度診斷**：發現永遠唔會傷人嘅惰性「疾病」會引發真治療成本同傷害。
- **前置時間偏差**：早啲發現但結果冇變，會誇大表面存活——見[及早介入](../及早介入/)。

## 資料來源

- Wilson JMG, Jungner G. "Principles and practice of screening for disease." WHO 1968. <https://apps.who.int/iris/handle/10665/37650>
- UK National Screening Committee. <https://www.gov.uk/government/groups/uk-national-screening-committee-uk-nsc>
