# 及早介入

如果節省嘅產能令從業員早啲審視診斷積壓，病人就更快由輪候名單進入積極治療——而早治療通常比遲治療平同好，因為唔治嘅病會惡化。

## 點解重要

疾病惡化係醫療嘅複利。帶住未治病況等嘅病人唔係穩定狀態：癌症分期上升、心臟衰竭失代償、輕度抑鬱變嚴重。所以早啲介入帶嚟雙重紅利——**更好結果**（更多 QALY、由較健康基線治療），同通常**更低治療成本**（早期治療冇晚期搶救咁密集）。呢個機制將「更快路徑」由營運嘅小改善提升為臨床同經濟必須——亦係[延誤成本](../延誤成本/)適用於臨床軟件嘅深層原因。

## 數學

```
Value of earlier intervention (per patient) =
    [Cost_late − Cost_early]                       (treatment-cost offset)
  + [QALYs_early − QALYs_late] × λ                 (health gain × threshold)
  × P(progression during the delay)                 (probability weighting)
```

機率加權係必要嘅：唔係每個等緊嘅病人都會惡化。用（自然病史數據嘅）每單位時間轉移機率建模，唔係最壞情況。再貼現：幾年後避免嘅成本今日值少啲（[貼現](../貼現與時間偏好/)）——亦留意大部分早期介入係成本*效益*而唔係成本*節省*（見[預防經濟學](../預防經濟學/)）。

## 實例

糖尿病視網膜病變篩查積壓：4,000名病人、落後6個月。AI 輔助分級令吞吐三倍，8星期清完隊列。自然病史：未審視嘅等候病人每年約2%惡化到威脅視力嘅階段。

```
Progression events avoided by ~4 months' acceleration:
  4,000 × 2% × (4/12) ≈ 27 patients

Per avoided progression:
  treatment offset (intravitreal therapy vs laser) ≈ £4,000
  QALY gain (vision preserved) ≈ 0.8 QALYs × £20,000 = £16,000

Value ≈ 27 × (4,000 + 16,000) ≈ £540,000 — from one backlog cleared once,
before counting the permanent throughput gain.
```

## 同軟件工程嘅關係

兩個轉移。第一，明顯嘅：加快診斷同治療路徑嘅軟件（分流、AI 分級、結果分派）正正按呢個模型變現——模型亦話你知加快邊條路徑：惡化曲線最陡嗰條，唔係最長隊列。第二，工程鏡像：**缺陷都會惡化**。設計時捉到嘅 bug 代價係一次對話；喺生產環境就係一宗事故；「左移」成本曲線（每階段10至100倍）係一個惡化模型，老實版本帶同一警告——早期發現通常成本效益好，唔係免費午餐，因為審查同測試有實在成本，而大部分捉到嘅問題本身永遠唔會惡化。

## 常見陷阱

- **假設人人都係最壞惡化**——機率加權就係分析同倡議嘅分別。
- **前置時間偏差**：早啲發現但冇改變結果睇落似效益但唔係；聲稱係更早嘅*有效介入*，唔淨係早啲發現（見[篩查經濟學](../篩查經濟學/)）。
- 同建立喺同一加速上嘅輪候名單同 RTT 聲稱**重複計算**——一個路徑改善、一套效益、分配一次。

## 資料來源

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- NHS England, diabetic eye screening programme. <https://www.gov.uk/topic/population-screening-programmes/diabetic-eye>
