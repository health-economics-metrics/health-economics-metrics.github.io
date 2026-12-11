# 優勢支配與效率前沿

如果另一個方案成本更低*而且*產出更多，一個方案就係**被支配**。**效率前沿**係剔除被支配方案後剩低嘅嘢：要攞更多就要俾更多嘅選擇集合。

## 點解重要

喺任何門檻或預算嘅辯論之前，衞生科技評估會先剔除任何人都唔應該揀嘅方案。將每個方案畫喺成本對效果平面上、畫出前沿，係五分鐘嘅功夫，但經常可以劃走一半候選名單。增量比較（[ICER](../增量成本效果比/)）之後只*沿住前沿*計，每個方案同下一個最平嘅非支配方案比——有更好嘅中間方案時，絕對唔好同「乜都唔做」比。

## 數學

```
Strict dominance:   A dominates B if Cost_A ≤ Cost_B and Effect_A ≥ Effect_B
                    (with at least one strict inequality)

Extended dominance: B is ruled out if a mix of A and C achieves more effect
                    per pound — detected when ICERs decrease as you move up
                    the frontier. Valid frontier ICERs must be increasing.
```

步驟：按效果排序方案；剔除嚴格被支配嘅；計相鄰方案兩兩 ICER；剔除 ICER 高過下一個更有效方案嘅（延伸支配）；重複直到 ICER 單調遞增。

## 實例

減少爽約預約嘅四個方案（效果 = 每年挽回嘅預約數）：

```
Option          Cost/yr    Recovered
Do nothing      £0         0
SMS reminders   £20,000    2,000
Phone calls     £120,000   2,200
SMS + AI triage £90,000    3,500
```

電話被短訊 + AI 分流**嚴格支配**（成本更高、挽回更少）。前沿：乜都唔做 → 短訊 → 短訊 + AI。

```
ICER(SMS vs nothing)   = 20,000 / 2,000  = £10 per appointment recovered
ICER(SMS+AI vs SMS)    = (90,000 − 20,000) / (3,500 − 2,000) = £46.67 per appointment
```

ICER 遞增 → 前沿有效。每挽回一個醫院預約大約慳£160（見[爽約率](../爽約-dna-率/)），前沿兩步都值得行；電話中心建議根本唔應該上到委員會。

## 同軟件工程嘅關係

任何工具決定都畫同一幅圖：一條軸係每年成本，另一條係量到嘅結果（慳到嘅鐘數、避免嘅事故、可以做到嘅部署）。喺大家爭預算之前，喺前沿左上方嘅點就剔走。呢個將供應商揀選由功能清單辯論變成「你被支配咗；散會」。亦揭穿常見嘅企業做法：為咗少少邊際得益買最貴嘅方案——只有當每個增量單位嘅增量價格係機構明知都願意俾，先至合理。

## 常見陷阱

- **乜都同基線比**而唔係同前沿上下一個方案比——咁做收埋平啲嘅近似替代，令貴方案好睇。
- **單一維度嘅效果分數**收埋重要嘅嘢；如果兩個結果都算，要麼有根據咁合併（見[成本效用分析](../成本效用分析/)），要麼畫兩條前沿。
- **忘記不確定性**：接近前沿嘅方案喺[敏感度分析](../敏感度分析/)下可能互換位置。

## 資料來源

- York Health Economics Consortium glossary: dominance. <https://yhec.co.uk/glossary/dominance/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
