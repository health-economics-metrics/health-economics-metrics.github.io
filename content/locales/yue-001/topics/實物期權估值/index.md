# 實物期權估值

實物期權估值將金融期權定價嘅邏輯套用到實物（非金融市場）投資決定——具體嚟講，即係項目成功後*擴展嘅選擇權*，而冇義務咁做。一個簡化嘅單期二項式模型（Cox、Ross、Rubinstein，1979）直接為呢種彈性估值，將「我哋細細地推出睇下先」由直覺變成一個定咗價嘅數字。

## 點解重要

靜態 NPV 計算當項目係全有或全無嘅賭注：按今日規模，一係資助一係唔資助，永遠如是。現實項目——尤其係分階段嘅數碼健康推行——好少係咁賭：衞生系統可以資助一個細型試點，睇下發生乜事，只有成功先再投錢。呢種彈性有實在價值，忽略佢會系統性低估分階段投資相對一次過投資嘅價值，對一個獎勵「睇落更穩陣」嘅分階段建議嘅採購程序嚟講，啱啱好掉轉晒。實物期權估值為彈性本身定價，令分階段建議可以同全面承諾方案公平比較，唔會因為喺天真嘅 NPV 一行上睇落細而蝕底。

## 數學

```
Risk-neutral probability of the "up" state:
  p = ((1 + risk_free_rate) − down_factor) / (up_factor − down_factor)

Expansion payoff in each state (floored at zero — expanding is optional):
  payoff_up   = max(project_value × up_factor   − expansion_cost, 0)
  payoff_down = max(project_value × down_factor − expansion_cost, 0)

Option value (discounted expected payoff):
  option_value = (p × payoff_up + (1 − p) × payoff_down) / (1 + risk_free_rate)

Expanded NPV = static_npv + option_value
```

項目價值到下一個決策點要麼上升（`up_factor`）要麼下跌（`down_factor`）。只有喺該狀態有利可圖先會行使擴展——回報下限為零，呢點先令佢成為真正嘅*選擇權*而唔係義務。要為先收集資訊嘅選擇權（而唔係日後擴展）定價，見[完全資訊期望價值](../完全資訊期望價值/)。等待作出決定嘅成本，見[延誤成本](../延誤成本/)。

## 實例

一個數碼服務試點，`project_value = £1,000,000`，到下一個決策點可能升到1.5倍或者跌到0.5倍，無風險利率8%，擴展成本£600,000：

```
p = (1.08 − 0.5) / (1.5 − 0.5) = 0.58

payoff_up   = max(1,000,000 × 1.5 − 600,000, 0) =  900,000
payoff_down = max(1,000,000 × 0.5 − 600,000, 0) = max(−100,000, 0) = 0

The floor matters: the option would NOT be exercised if the market
disappoints — the £600,000 expansion cost exceeds the £500,000 the
project would be worth in the down state.

option_value = (0.58 × 900,000 + 0.42 × 0) / 1.08
             = 522,000 / 1.08
             ≈ £483,333.33
```

將期權價值加到£200,000嘅靜態 NPV 基準上：擴展後 NPV = 200,000 + 483,333.33 ≈ **£683,333.33**。淨係報£200,000靜態 NPV 而唔計期權價值，會將分階段項目嘅真正價值低估超過一半。

## 同軟件工程嘅關係

呢個係「而家推出最小版本，保留做大咗再投資嘅選擇權」嘅正式版——直接適用於分階段推行嘅數碼健康產品，結構上同[延誤成本](../延誤成本/)及 [WSJF/CD3](../wsjf-同-cd3/) 喺不確定性下排序嘅框架平行，亦同[完全資訊期望價值](../完全資訊期望價值/)和[樣本資訊期望價值](../樣本資訊期望價值/)互補——三者都係喺不確定性下為彈性或資訊定價，只係角度唔同。

## 常見陷阱

- **借用風險中性定價但冇佢依賴嘅可交易資產假設**：實物期權模型由金融期權定價借嚟風險中性機率，佢假設相關價值係一項*可交易*資產——對真正唔可交易嘅實物項目，呢個只係建模方便，唔係字面上嘅市場事實。
- **當 `up_factor`／`down_factor` 係自由參數**：二項式嘅上落輸入本身係需要論證嘅假設，唔係為咗砌出想要答案而揀嘅自由參數。
- **淨係報期權價值**：實物期權價值係*疊加*喺項目靜態 NPV 之上——常見錯誤係淨係報期權價值而漏咗基準情況；靜態 NPV 係負數時會誇大，靜態 NPV 成個漏咗（如上例）就會低估。

## 資料來源

- Cox JC, Ross SA, Rubinstein M. "Option pricing: a simplified approach." J Financ Econ. 1979;7(3):229-63.
- Trigeorgis L. *Real Options: Managerial Flexibility and Strategy in Resource Allocation*. MIT Press. 1996.
- Driffield T, Smith PC. "A real options approach to watchful waiting: theory and an illustration." Med Decis Making. 2007;27(2):178-88 — ties real options directly to a health-economics decision context. <https://pubmed.ncbi.nlm.nih.gov/17395932/>
