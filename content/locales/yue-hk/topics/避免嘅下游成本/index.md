# 避免嘅下游成本

避免嘅下游成本（成本抵銷）係因早啲或更好行動而防止嘅未來治療開支，扣返干預自身成本。抵銷係干預變成*支配*——又平*又*好——嘅機制，亦係衞生經濟學入面最多重複計算、最過度聲稱嘅行。

## 點解重要

幾乎每個數碼健康價值主張都有抵銷聲稱：「我哋個 app 防止入院」「我哋警報防止惡化」「我哋平台避免重複檢查」。當抵銷係真，經濟就大變（見 [ICER](../增量成本效果比/) 實例，£600k抵銷撐起個案）。付款方知道呢點——所以任何評估入面抵銷聲稱受最嚴格審視。下面嘅可信度規則就係可資助模型同營銷嘅分別。

## 數學

```
Net cost = intervention cost − Σ offsets

A valid offset must be:
  Attributable — causally linked to the intervention (comparator evidence)
  Marginal     — the money actually stops being spent, at marginal not
                 average cost (see marginal-vs-average-cost.md)
  Probability- — weighted by P(the downstream event would have occurred)
  weighted
  Discounted   — future avoided costs at present value
  Unique       — counted once, in one benefit line
```

## 實例

「做啱嘅遷移風險聲稱」：一個為5,000名術後病人嘅傷口監察應用程式聲稱避免感染相關再入院。

```
Baseline readmission for infection: 4.0% ; with app (RCT): 3.1%
Attributable events avoided = 5,000 × 0.009 = 45/year
Cost per readmission spell (marginal, this trust): £3,200
Offset = 45 × 3,200 = £144,000/year
App cost = 5,000 × £20 = £100,000/year
Net cost = −£44,000 → genuinely cost-saving, with:
  attribution from an RCT ✓  marginal costing ✓  probability from trial data ✓
```

建喺「再入院平均£5,800，我哋會防好多」上面嘅同一聲稱四個測試全部失敗，應得佢收到嘅拒絕。

## 同軟件工程嘅關係

「呢次遷移避免未來重寫」就係抵銷聲稱，衞生經濟規則令佢老實：

- **反事實成本**：重寫實際會幾多錢，有咩證據？
- **機率**：嗰個未來幾大機會？（唔係100%——產品會被砍、優先次序會變。）
- **貼現**：第4年避免嘅重寫按3.5至10%貼現值遠少過面值。
- **唯一性**：唔好同時喺技術債行同挽留行聲稱同一個避免嘅重寫。

`抵銷價值 = P(未來事件) × 反事實成本 × 貼現因子`——喺建議書寫呢行，睇住個估計變得可以辯論，呢個就係重點。

## 常見陷阱

- **重複計算**——同一次避免入院聲稱做抵銷、病床日同連成本嘅 QALY。
- 為固定成本照樣持續嘅事件做**平均成本抵銷**。
- 對只係可能嘅下游事件**默默當100%機率**。
- **對其他預算嘅抵銷**呈現為俾被要求俾錢嘅付款方嘅節省——見[分析角度](../分析角度/)。

## 資料來源

- York Health Economics Consortium glossary: cost offset. <https://yhec.co.uk/glossary/cost-offset/>
- Cohen JT, Neumann PJ, Weinstein MC. NEJM 2008 (offsets rarely exceed costs). <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
