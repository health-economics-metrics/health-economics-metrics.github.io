# Markov 隊列模擬

Markov 隊列模型係用喺效果跨多個時間期（週期）展開、而唔係一次性嘅干預嘅標準 HTA 建模技術。一個假想隊列全部由一個健康狀態開始，每個週期一組固定轉移機率將隊列部分喺狀態間移動；成本同 QALY 每週期按佔每個狀態嘅比例累積，再貼現返現值。任何建模多年數碼健康商業個案嘅軟件工程師——用戶或病人隨時間喺「活躍」「流失中」「已流失」之類狀態間移動——都係喺度建緊同一結構。

## 點解重要

大部分真實衞生科技決定唔係單一期間成本同結果嘅一次性比較。慢性病會跨年惡化、復發、對治療有反應或者致死——單期[成本效果分析](../成本效果分析/)表達唔到。經[衞生科技評估](../衞生科技評估/)評估嘅慢性病干預嘅 NICE、ICER 同 CADTH 提交，幾乎永遠建成終身時間範圍嘅 Markov 隊列模型，因為替代方案——為每條可能嘅個別病人路徑建模——大規模下做唔到。隊列層面嘅 Markov 模型以少少個體真實性（好難表達過去狀態嘅記憶，所以叫「Markov」：未來只取決於現在狀態），換嚟一個透明、可審計、快到可以喺[機率敏感度分析](../機率敏感度分析/)跑幾千次嘅模型。

## 數學

```
One cycle's cohort update (row-vector x transition matrix):
  new_state[j] = sum_i state[i] * transition_matrix[i][j]

One cycle's cost:
  cycle_cost = sum_s state[s] * cost_per_cycle[s]

One cycle's QALYs:
  cycle_qalys = sum_s state[s] * utility[s] * cycle_length_years

Full simulation over `cycles` cycles, discounted at `discount_rate`:
  total_discounted_cost  = sum_{t=0}^{cycles-1} cycle_cost(state_t)  / (1 + discount_rate)^t
  total_discounted_qalys = sum_{t=0}^{cycles-1} cycle_qalys(state_t) / (1 + discount_rate)^t
  where state_0 = initial_distribution, state_{t+1} = advance_cohort(state_t, transition_matrix)
```

將每週期貼現返現值用嘅正正係[貼現與時間偏好](../貼現與時間偏好/)公式，只係逐週期而唔係逐年套用。

## 實例

**臨床**：兩狀態模型——`Well` 同 `Dead`——每週期10%隊列死亡，`Dead` 係吸收狀態（自我轉移機率1.0；漏咗呢個自環，隊列質量喺 `Dead` 一個週期後就會消失）。隊列全部由 `Well` 開始，`Well` 時每週期成本£1,000（一旦 `Dead` 就£0），`Well` 時每年得0.8個 QALY。按 NICE 嘅3.5%貼現率模擬3個年週期：

```
Cycle 0: state = [1.00, 0.00] (100% Well)
  cost = £1,000.00, qalys = 0.800, discount factor = 1.000000
  discounted: cost = £1,000.00, qalys = 0.8000

Cycle 1: state = [0.90, 0.10] (90% Well, 10% Dead)
  cost = £900.00, qalys = 0.720, discount factor = 0.966184
  discounted: cost = £869.57, qalys = 0.6957

Cycle 2: state = [0.81, 0.19] (81% Well, 19% Dead)
  cost = £810.00, qalys = 0.648, discount factor = 0.933511
  discounted: cost = £756.14, qalys = 0.6049

Total discounted cost  ≈ £2,625.71
Total discounted QALYs ≈ 2.1006
```

每週期狀態係上週期狀態經轉移矩陣帶落嚟——週期1仍然 `Well` 嘅90%，其中90%喺週期2保持 `Well`（0.9 × 0.9 = 0.81），而另外19%而家已經死亡（0.9 × 0.1 + 0.1 × 1.0 = 0.19）。留意隊列永遠唔會完全清空 `Well`：每週期固定10%死亡率冇重返，`Well` 比例係幾何衰減，任何有限週期數都唔會到零。

## 同軟件工程嘅關係

多週期 HTA 模型喺真實評估點樣用，見[衞生科技評估](../衞生科技評估/)——參考案例管住提交嘅 Markov 模型要用邊個貼現率、效用來源同時間範圍。

Markov 隊列模型結構上係一部帶機率轉移嘅狀態機，行固定步數，每步價值貼現。同一形狀模擬用戶隊列隨時間嘅留存／狀態轉移——見 [DORA 指標](../dora-指標/)嘅營運可靠性版本「呢期系統有幾多比例處於降級狀態、咁值幾多」。具體嚟講：

- **留存／流失建模**就係有「活躍」「有風險」「流失」等狀態嘅 Markov 隊列模型：固定每月轉移矩陣，行12或24個月週期，話俾你知任何未來月份預期活躍用戶數（同收入），正如 `Well`/`Dead` 話俾你知預期倖存者。
- **可靠性同事故經濟學**：系統狀態（健康、降級、停機）可以同樣建模，佔住降級／停機狀態時每週期累積停機傷害成本——將事故頻率爭論變成貼現成本爭論，可以同改變轉移機率嘅可靠性工作成本比。
- **吸收狀態即終止狀態**：臨床模型嘅 `Dead` 正正係軟件模型嘅「已取消訂閱」或「永久離線」——兩者都要明確1.0自我轉移機率，否則模擬靜靜雞流失質量。

## 常見陷阱

- **每行轉移機率加起嚟唔等於1。** 一行加起嚟多過或少過1，會令隊列每週期靜靜雞「漏」或「長」質量——信模型產出之前一定要檢查行和，因為模型結構本身唔會提示。
- **週期長度對疾病真實動態太粗。** 病況幾星期內有意義變化而用年週期，會低估週期中段嘅轉移；週期長度要相對建模過程實際移動速度短。
- **忘記吸收狀態嘅自環。** 吸收狀態（死亡、永久停用）需要準確1.0自我轉移機率。漏咗，該狀態嘅隊列質量一個週期後蒸發，低估累積成本或 QALY 損失。
- **因為行到就當模型已驗證。** 轉移機率睇落合理嘅 Markov 隊列模型，結構上仍可能錯（缺狀態、吸收行為錯）；信產出前要對照已知流行病學基準驗證（例如建模嘅5年存活是否吻合已發表存活曲線）。

## 資料來源

- Sonnenberg FA, Beck JR. "Markov models in medical decision making: a practical guide." Medical Decision Making. 1993;13(4):322-38. <https://pubmed.ncbi.nlm.nih.gov/8246705/>
- Briggs A, Sculpher M. "An introduction to Markov modelling for economic evaluation." PharmacoEconomics. 1998;13(4):397-409. <https://pubmed.ncbi.nlm.nih.gov/10178664/>
