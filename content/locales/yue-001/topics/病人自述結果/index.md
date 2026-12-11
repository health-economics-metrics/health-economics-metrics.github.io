# 病人自述結果（PROMs、PREMs、MCID）

PROMs 係病人自行報告健康狀況（症狀、功能、生活質素）嘅標準化工具；PREMs 捕捉護理*體驗*。**MCID**——最小臨床重要差異——係病人實際覺得有益嘅最細分數改變：任何聲稱改善都要跨過嘅杆。

## 點解重要

PROMs 係數碼健康嘅主要功效貨幣：應用程式好少郁死亡率，但可以可信咁郁經驗證症狀分數。重要工具少而標準化——**PHQ-9**（抑鬱，0至27；嚴重程度帶喺5/10/15/20）、**GAD-7**（焦慮，0至21；帶喺5/10/15）、**EQ-5D**（[QALY](../質素調整生命年/) 嘅效用）——監管者、HTA 機構同付款方接受佢哋，正因為跨產品同試驗可比。MCID 係誠實關卡：PHQ-9 MCID ≈ 5分、GAD-7 ≈ 4、EQ-5D 指數通常約0.03至0.08——大樣本上統計顯著嘅1.5分 PHQ-9 改變係*真但臨床冇意義*，證據審核者會直講。

## 數學

```
PROM scoring: instrument-specific sums (e.g., PHQ-9 = Σ 9 items × 0–3)

MCID estimation:
  anchor-based:      score change among patients who report "somewhat better"
  distribution-based: ≈ 0.5 × SD of baseline scores (rough heuristic)

Response rate framing (for trials and dossiers):
  responder = patient improving ≥ MCID (or ≥50% for PHQ-9 convention)
  NNT = 1 / (responder rate_treatment − responder rate_control)
  — see number-needed-to-treat.md
```

## 實例

一個抑鬱支援應用程式，RCT 對輪候名單，12星期：

```
PHQ-9 change: app −6.2 points, control −2.1 → adjusted difference −4.1
MCID check: 4.1 < 5 → mean difference below MCID; report responders instead:
  responders (≥5-point drop): app 48%, control 22% → ARR 26%
  NNT = 1/0.26 ≈ 4 — four users treated per additional clinical response

Economic bridge: responders' EQ-5D gain 0.06 sustained 6 months
  = 0.03 QALYs; per 1,000 users: 260 extra responders × 0.03 = 7.8 QALYs
  ≈ £156,000–£234,000 of health value at NICE thresholds
```

回應者／NNT 框架通過審查，而低過 MCID 嘅平均差本來會俾打回。

## 同軟件工程嘅關係

PROMs 係軟件有獨特位置解決嘅數據收集問題：應用內工具攞到紙本從未達到嘅完成率同縱向密度，將常規產品遙測變成 HTA 級證據（[EQ-5D](../eq-5d/) 係五版介面）。工程規則：*逐字*用經驗證工具（改字眼即失效——要授權）；按程序排量度，唔係按投入方便（只量活躍用戶係倖存者偏差——見[留存](../留存與流失/)）；同好似任何 schema 咁版本鎖定工具數據——研究中途改字眼係數據損壞。PREMs 映射到 CSAT/NPS 式工具，同一教訓：只要受眾係付款方，標準化就勝過自製。工作生產力專用工具，見 [WPAI](../工作生產力與活動障礙/)。

## 常見陷阱

- **低過 MCID 嘅統計顯著**當臨床效益呈現——領域最常見嘅通脹。
- **均值回歸**：用戶喺症狀高峰加入；單臂前後比較大幅誇大——對照唔可以讓步。
- **揀工具**：跑 PHQ-9、GAD-7 同 WHO-5，然後報郁咗嗰個——預先登記主要指標。
- **數碼同意問卷壓力**：推動用戶俾有利答案會污染工具（審核者知道基準率）。

## 資料來源

- MCID estimation review (EQ-5D). <https://pmc.ncbi.nlm.nih.gov/articles/PMC10526144/>
- PROMs vs PREMs primer. <https://www.forcetherapeutics.com/blog/whats-the-difference-between-pros-proms-pro-pms-and-prems>
- Kroenke K, et al. PHQ-9 validation literature. <https://pubmed.ncbi.nlm.nih.gov/11556941/>
