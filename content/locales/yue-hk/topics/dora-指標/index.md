# DORA 指標

DORA（DevOps Research and Assessment）指標係四個軟件交付表現量度——部署頻率、改動前置時間、改動失敗率、失敗部署復原時間——加可靠性作第五個。佢哋係業界最經驗證嘅交付基準，每個都有直接嘅衞生經濟讀法。

## 點解重要

DORA 十年研究將呢啲指標同機構表現掛鈎。2024年報告嘅群組：**精英**團隊按需部署（每日多次）、由提交到上線唔使一日、約5%改動失敗、一個鐘內復原；**低**表現者每月或更少部署、要幾個月、約40%改動失敗、幾星期先復原。對衞生系統，呢啲唔係 IT 虛榮數字：佢哋決定臨床價值幾快到病人，同每次改動帶幾大風險。

## 數學

```
Deployment frequency    = production deployments / time
Lead time for changes   = t(deploy) − t(commit), median
Change failure rate     = failed changes / total changes × 100
Recovery time (MTTR)    = t(restored) − t(failure), median
Reliability             = SLO attainment (availability, latency, correctness)
```

衞生經濟轉譯：

```
Lead time     → cost-of-delay.md: weeks in the pipeline × CoD (£ or QALYs/week)
Failure rate  → adverse-event rate of software change: CFR × cost per incident
Recovery time → downtime harm: MTTR × (lost clinical activity + safety exposure)/hr
Reliability   → benefit discount: a service at 99% availability delivers ≈ 0.99
                of its modelled benefit — the software analogue of adherence
```

## 實例

一間信託機構嘅病人流軟件團隊，交付工程投資前後：

```
                    Before      After
Deploys             monthly     weekly
Lead time           6 weeks     4 days
CFR                 25%         8%
MTTR                2 days      2 hours
```

團隊每年出約30項改善，每項平均價值每週£4,000（[CoD](../延誤成本/)）。前置時間削減約5.4星期，令每項改善嘅效益流提前：30 × 5.4 × 4,000 ≈ **每年£648,000**價值早啲交付。CFR 改善：30 × (0.25 − 0.08) = 每年少約5次失敗改動 × 平均事故成本£15,000（臨床系統停機、補救）= **每年£76,500**。交付投資以同任何臨床干預一樣嘅貨幣估值。

## 同軟件工程嘅關係

呢個*就係*軟件一方——值得講嘅連繫係反向映射：DORA 指標就係醫院營運指標着唔同衫。前置時間 ↔ [轉介至治療](../轉介至治療/)；改動失敗率 ↔ [再入院率](../再入院率/)（彈返嚟嘅工作）；MTTR ↔ 緊急回應；部署頻率 ↔ 診所吞吐。改善方法雙向轉移，因為兩者都係安全約束下嘅排隊系統。亦留意 DORA 2025嘅 AI 發現：AI 採用而家同更高吞吐但*更差*穩定性相關——一個有效能又有副作用嘅干預，正正需要本庫教嘅淨效益分析（見 [AI 開發者生產力](../ai-開發者生產力/)）。

## 常見陷阱

- **指標出古惑**：空發布誇大部署次數；唔將熱修當失敗壓低 CFR。要好似 HTA 定義終點咁精確定義事件。
- **跨團隊排名榜**：DORA 群組比較嘅係做法，唔係風險輪廓唔同嘅團隊；臨床系統團隊喺「高」可能係最佳，「精英」就魯莽。
- **優化一個指標**：冇 CFR／可靠性嘅速度就係吞吐不穩定取捨——一定要四個一齊報（佢哋係[成本後果表](../成本後果分析/)，唔係一個分數）。

## 資料來源

- DORA research and reports. <https://dora.dev/>
- 2024 DORA benchmarks summary. <https://octopus.com/devops/metrics/dora-metrics/>
- DORA 2025 State of AI-assisted Software Development. <https://dora.dev/dora-report-2025/>
