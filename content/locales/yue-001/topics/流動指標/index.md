# 流動指標

流動指標量度工作點樣穿過交付系統：週期時間、前置時間、吞吐量、在製品（WIP）同流動效率。佢哋由 Little 定律支配——同管醫院病床同輪候名單嘅排隊數學一樣。

## 點解重要

大部分交付時間唔係做嘢——係等。知識工作嘅流動效率研究經常發現，項目喺經過時間入面只有**5至15%**係有人積極處理；其餘係隊列。即係最平嘅加速係移除隊列，唔係請人——正正係醫院病人流計劃對病床發現嘅洞見。對任何有[延誤成本](../延誤成本/)嘅嘢，流動指標定位延誤成本喺邊累積。

## 數學

```
Cycle time      = t(finished) − t(started)
Lead time       = t(delivered) − t(requested)     (includes pre-work queue)
Throughput      = items completed / period
WIP             = items started but unfinished
Flow efficiency = active time / (active + wait time) × 100

Little's Law:  average WIP = throughput × average cycle time
               (equivalently: cycle time = WIP / throughput)
```

Little 定律就係槓桿：吞吐固定下，削 WIP 按比例削週期時間。佢亦管醫院：`佔用病床 = 每日入院 × 住院時間`。

## 實例

一個團隊有40項進行中、每星期完成10項：週期時間 = 40/10 = 4星期。佢哋設 WIP 上限，削到15：週期時間 = 15/10 = **1.5星期**——同樣人、同樣吞吐、快62%交付，純靠隊列紀律。

用 CoD 定價：如果項目平均每週延誤成本£3,000，每項而家少排2.5星期：每週10項 × 2.5 × 3,000 = **每週消除£75,000延誤成本**——靠一個唔使錢嘅政策改動。

醫院鏡像：每日40宗入院 × 6.0日 LOS = 240張床；將 LOS 入面非臨床等候削到5.6日，就空出16張床（[住院時間](../住院時間/)）——同一定律、同一槓桿。

## 同軟件工程嘅關係

流動指標係交付工程同衞生營運嘅共同語言：

- **PR 子階段基準**（LinearB，約800萬個 PR）：精英接手時間 &lt; 7小時、審查 &lt; 6小時、總週期 &lt; 約26小時——接手時間係純隊列，第一樣要攻。
- **[輪候名單](../輪候名單影響/)**係積壓；**[RTT](../轉介至治療/)** 係前置時間；**[病床佔用](../節省嘅病床日/)**係 WIP。改善雙向轉移：WIP 上限 ↔ 入院平滑；隊列時間埋點 ↔ 路徑階段追蹤。
- 流動效率低過15%喺兩個領域都正常，兩者都收埋佢，因為*人*忙但*工作*喺度等——量工作嘅鐘，唔係工人嘅鐘。

## 常見陷阱

- **崇拜使用率**：將工人使用率推向100%會非線性爆炸隊列時間（M/M/1：等候 ∝ ρ/(1−ρ)）——係95%佔用醫院塞死、95%分配團隊停滯嘅原因。
- **偏態分佈取平均**：週期時間係重尾；用百分位（p85）預測，唔係平均。
- 喺上游**拒收工作削 WIP** 然後叫佢流動改善——需求冇消失，只係喺量度邊界外排隊（醫院版：救護車喺急症室外等）。

## 資料來源

- Little's Law and flow metrics overviews. <https://agility-at-scale.com/safe/lpm/flow-metrics/> ; <https://getdx.com/blog/flow-metrics/>
- LinearB engineering benchmarks. <https://linearb.io/resources/engineering-benchmarks>
- Reinertsen DG, *The Principles of Product Development Flow*.
