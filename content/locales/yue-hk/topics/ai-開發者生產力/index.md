# AI 開發者生產力

量度 AI 編程輔助實際對工程產出做咩嘅指標：建議接受率、對照研究加速、PR 吞吐同代碼保留。證據基礎真係矛盾——令佢成為衞生經濟學建嚟處理嘅功效對效果分別嘅完美案例研究。

## 點解重要

兩個最多引用嘅對照研究指相反方向：

- **Peng 等 2023（GitHub Copilot RCT）**：開發者用 Copilot 完成一個全新 HTTP 伺服器任務**快55.8%**（1小時11分對2小時41分，n=95）。
- **METR 2025 RCT**：有經驗嘅開源開發者喺*自己嘅成熟代碼庫*用2025年初 AI 工具**慢19%**（16名開發者、246個任務）——同時*相信*自己快20%。

兩個都係好研究。矛盾就係發現：全新任務功效唔轉移到成熟代碼庫效果，而*感知*效益唔可以代替量度效益。醫學對兩個現象都有名（解釋性對實用性試驗；安慰劑問題）亦有處理佢哋嘅機制。

## 數學

```
Acceptance rate  = accepted suggestions / shown suggestions
                   (GitHub telemetry ~30% avg; varies: SQL 45%, Python 35%, JS 28%)
Retention rate   = AI code surviving to merge / accepted AI code (~88% reported)
Speedup          = (t_control − t_AI) / t_control  (from controlled comparison ONLY)
Throughput delta = Δ merged PRs/dev/week (GitHub/Accenture field data: +8.7%)

Value model     = devs × time saved × loaded rate × utilization factor
                  — every term needs local measurement; see the tornado in
                  sensitivity-analysis.md, where time-saved dominates all
                  other parameters combined
```

## 實例

一個500名開發者嘅機構用適當對照試點助手（匹配團隊、3個月、預先登記指標）：

```
Pilot result: PR cycle time −18%; merged PRs +6%; CFR unchanged;
              self-reported time saved 45 min/day; measured task-level ≈ 15 min/day

Value the MEASURED number: 500 × 0.25h × 220d × £60 × 0.6 utilization
                          ≈ £990,000/year capacity (non-cash-releasing)
Cost: 500 × £39/mo × 12 ≈ £234,000/year
Net capacity ratio ≈ 4:1 — fundable, at one-third the self-reported claim.
```

感知對量度嘅3倍差距就係 METR 發現喺現實運作；按自述預算會令效益行三倍。

## 同軟件工程嘅關係

任何評估 AI 工具嘅人嘅衞生經濟進口：做**實用性試驗**（你嘅代碼庫、你嘅工程師、真 ticket——唔係供應商示範任務）；當**接受率係代理、唔係結果**（佢係由開發者角度建議嘅 [PPV](../臨床-ai-評估/)——高接受低保留就係過度診斷）；每個吞吐增益配一個**穩定性檢查**（DORA 2025：AI 提升吞吐、損害穩定——有副作用嘅干預需要淨效益分析，按 [DORA 指標](../dora-指標/)）；老實將效益分類為產能（[釋放現金與非釋放現金](../釋放現金與非釋放現金節省/)）。

## 常見陷阱

- **移植供應商研究**：將全新 RCT 數字套喺舊代碼庫工作——正正係 METR 研究揭穿嘅錯誤。
- **自述當量度**：20個百分點嘅感知差距係呢個文獻已知最大偏差。
- **活動通脹**：多啲 PR 同代碼係 Activity，唔係結果（[SPACE](../space-同-devex/)）；配返工同 CFR。
- **忽略學習曲線**：第2星期量度捉到任一方向嘅新鮮效應；喺穩定狀態量（[時間範圍](../時間範圍/)）。

## 資料來源

- Peng S, et al. "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot." 2023. <https://arxiv.org/abs/2302.06590>
- METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." 2025. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
- DORA 2025 report. <https://dora.dev/dora-report-2025/>
