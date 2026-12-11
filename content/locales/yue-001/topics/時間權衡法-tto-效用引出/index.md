# 時間權衡法（TTO）效用引出

TTO 係直接由受訪者引出健康狀態效用值嘅標準方法，而唔係自己作一個。佢同標準博弈、離散選擇實驗一樣，係產生 [EQ-5D](../eq-5d/) 呢類工具背後價值集嘅引出方法之一，所以亦係下游大部分 [QALY](../質素調整生命年/) 計算背後嘅根基。

## 點解重要

每一個餵入 QALY 計算嘅效用權重都一定有來源。TTO 就係來源之一：對於一個被視為好過死亡嘅狀態，問受訪者覺得完全健康嘅幾多年 `X` 等同喺受損狀態嘅 `T` 年（`X &lt; T`）；效用就係 `X / T`。對於有啲受訪者認為差過死嘅狀態，標準公式會失效（佢表達唔到低過零嘅效用），所以要用延伸版 TTO。軟件工程師或者分析員如果將效用權重當做現成輸入，而唔知佢要經驗證嘅引出程序先產生到，就離一個被質疑時辯護唔到嘅數字只差一步。

## 數學

```
Standard TTO (state better than death):
  utility = time_in_full_health / time_in_impaired_state

Extended TTO (state worse than death):
  utility = -time_traded_for_death / (total_duration - time_traded_for_death)
```

`time_in_full_health`／`time_in_impaired_state`——被判斷為等同受損狀態 `T` 年嘅完全健康年數 `X`。`time_traded_for_death`／`total_duration`——喺差過死嘅公式入面，受訪者喺 `T` 年餘下生命中願意用幾多年 `a` 換即時死亡，寧願要 `T − a` 年完全健康然後死亡，都唔要 `T` 年嘅差過死狀態。結果係負數，以死亡 = 0 為錨點。

## 實例

**標準**：受訪者處於受損狀態10年，覺得同7年完全健康冇分別：效用 = 7 / 10 = **0.7**。

**差過死**：喺10年餘下生命中，受訪者願意用2年換即時死亡——寧願8年完全健康然後死亡，都唔要10年差過死狀態：效用 = −2 / (10 − 2) = −2 / 8 = **−0.25**。

## 同軟件工程嘅關係

DevEx 或者投入度問卷叫人喺未經檢視嘅0至10量表上評分時撞到嘅問題，喺呢度反過嚟適用：TTO 之所以存在，正正因為「叫人評分就得」本身唔係經驗證嘅引出方法。喺自評數字上面起複合指數——DevEx 分數、投入度指數、倦怠量表——之前，問下佢係點引出、方法有冇經驗證，同衞生經濟學家喺效用權重放入 QALY 之前問嘅問題一樣。

## 常見陷阱

- **個人值泛化**：TTO 值係由公眾（或病人）嘅*樣本*引出，唔係由正在決定照護嘅嗰個人——將一個受訪者嘅 TTO 值當可泛化，係抽樣錯誤。
- **狀態用錯公式**：標準 TTO 公式假設狀態明確好過死亡；套用喺部分受訪者認為差過死嘅狀態而唔轉用延伸公式，會靜靜雞得出錯誤（正）效用。
- **年期唔可比**：用唔同餘下壽命 `T` 引出嘅差過死比較值，未檢查研究設計有冇將 `T` 固定，就唔可以直接比較。

## 資料來源

- Torrance GW. "Social preferences for health states: an empirical evaluation of three measurement techniques." Socioecon Plan Sci. 1976;10(3):129-36.
- Patrick DL, Starks HE, Cain KC, Uhlmann RF, Pearlman RA. "Measuring preferences for health states worse than death." Med Decis Making. 1994;14(1):9-18.
