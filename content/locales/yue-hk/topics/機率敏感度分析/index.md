# 機率敏感度分析（PSA）

PSA 為每個不確定參數指定一個機率分佈，同時抽樣幾千次（蒙地卡羅），報告某個方案係最佳選擇嘅*機率*——而唔係單一點估計。

## 點解重要

NICE 參考案例*要求*做 PSA。確定性分析答「如果一個輸入錯咗點算？」；PSA 答「考慮晒所有唔知道嘅嘢，我哋決定啱嘅機會有幾大？」佢嘅招牌產出係**成本效益可接受曲線（CEAC）**，畫出方案喺唔同支付意願門檻下符合成本效益嘅機率——將「ICER 係£24,000/QALY」變成「喺£30,000/QALY 下，呢個係正確選擇嘅機率有78%」。

## 數學

```
For each of N draws (N ≈ 10,000):
  sample every parameter θ from its distribution
    (costs ~ Gamma, probabilities ~ Beta, utilities ~ Beta, effects ~ Normal/logNormal)
  compute NMB_j(θ) = λ × Effect_j(θ) − Cost_j(θ) for each option j

CEAC_j(λ) = fraction of draws in which option j has the highest NMB at threshold λ
```

NMB 見[淨金錢效益](../淨金錢效益/)，λ 見[支付意願門檻](../支付意願門檻/)。

## 實例

平台遷移商業個案。三個不確定輸入：

```
Migration cost      ~ Gamma,  mean £800k, sd £200k
Annual benefit      ~ Normal, mean £350k, sd £150k
Benefit duration    ~ Uniform, 3–6 years
```

對10,000次抽樣每一次，計算淨效益 = 持續年期 × 每年值 − 成本（為清楚起見略去貼現）。示例結果：

```
Mean net benefit:      £775k
Probability net > 0:   0.86
5th–95th percentile:  −£180k … +£1.9M
```

點估計話「梗係做啦」。PSA 話「86%機會應該做，但有真實嘅尾部會蝕£180k以上」——呢個先係項目組合負責人需要嘅嘢，仲為先做一個探索 spike 定咗價（見 [EVPI](../完全資訊期望價值/)）。

## 同軟件工程嘅關係

工程師已經信得過用蒙地卡羅做交付預測（吞吐量抽樣好過點估計）。將同一套機器伸延到錢：為採用率、省時同人工設分佈，然後報告「呢項平台投資淨值為正嘅機率」，而唔係假精確嘅 ROI。一條 CEAC 式曲線——按機構點樣為一個工程師小時估值，畫出成為最佳方案嘅機率——對撥款委員會嚟講，確實好過任何單一數字。

## 常見陷阱

- **垃圾分佈**：用亂作嘅標準差做 PSA，只係着咗白袍嘅確定性分析。離散度要根據數據或者結構化專家意見。
- **忽略參數之間嘅相關性**（高採用率通常同高省時相關）；獨立抽樣會低估尾部風險。
- **只報模擬嘅平均值**——重點就係分佈同決策機率。

## 資料來源

- Fenwick E, Claxton K, Sculpher M. "Representing uncertainty: the role of cost-effectiveness acceptability curves." Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11316594/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
