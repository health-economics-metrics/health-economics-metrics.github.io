# 覆蓋面與公平

RE-AIM——覆蓋（Reach）、效能（Effectiveness）、採用（Adoption）、實施（Implementation）、維持（Maintenance）——係判斷干預*人口*影響嘅標準框架。佢嘅核心算術：**公共衞生影響 ≈ 覆蓋 × 效能**。數碼工具加一個公平維度：數碼鴻溝意味覆蓋系統性唔平均，而數碼優先交付可以擴闊佢想收窄嘅健康差距。

## 點解重要

將 RE-AIM 套用喺 mHealth 嘅系統性綜述搵到一致特徵：覆蓋同採用強、**效能同維持弱**——應用傳得易、退得快。對國家衞生服務，即係一個每用戶令人印象深刻嘅產品可以係差嘅人口投資，反之亦然：一個適度有效嘅工具接觸數百萬人可以超過一個出色但只接觸數千嘅（見 [HALE](../健康調整預期壽命/) 算術）。公平唔係副約束而係價值驅動：數碼排斥跟年齡、貧困、殘疾同語言——正正係帶住最多可治療負擔嘅人群——所以邊際被排斥嘅用戶往往有*高過平均*嘅潛在得益。社經相關健康不平等嘅正式統計量度，見[集中指數](../集中指數/)。

## 數學

```
Population impact ≈ reach × effectiveness
  reach         = participants / eligible population (see activation-and-uptake.md)
  effectiveness = real-world effect among participants (retention-weighted —
                  see retention-and-churn.md)

Equity-stratified version:
  impact_group_g = reach_g × effectiveness_g, reported per deprivation
  quintile / age band / language group
  equity gap = impact_top quintile − impact_bottom quintile

Distributional cost-effectiveness: apply equity weights to QALYs by
recipient group — a QALY to the worst-off counts more (an increasingly
mainstream HTA extension).
```

## 實例

一個數碼糖尿病預防計劃，兩種報法：

```
Aggregate: reach 12%, effect 0.02 QALYs/participant → 0.0024 QALYs/eligible person

Stratified (deprivation quintiles):
  Q1 (least deprived): reach 22%, effect 0.02 → 0.0044
  Q5 (most deprived):  reach 4%,  effect 0.025 → 0.0010

The programme delivers 4.4× more health to the least deprived —
while Q5's per-participant effect is HIGHER (more headroom). An
assisted-digital arm (phone coaching + community access) costing 20%
more per Q5 participant that lifts Q5 reach to 12% triples Q5 impact
and improves the aggregate — the equity investment IS the efficiency
investment here.
```

## 同軟件工程嘅關係

覆蓋好大程度係工程產物：器材同作業系統最低要求、頻寬假設、語言支援、無障礙合規（WCAG）、身分驗證障礙同只限 app store 分發，每個都由分母劃走人群——通常睇唔到，因為被排斥用戶永遠唔出現喺分析。推動公平嘅工程做法：量*分母*（埋點合資格人口，唔只用戶）；為舊器材同差連接預算效能；將協助數碼路徑（電話、SMS、自助機）當一等流程而唔係羞恥渠道出貨；同按公平維度分層每個儀表板指標——不分層嘅平均就係不公收埋嘅地方（[GDS 使用率](../gds-服務指標/)帶同一警告）。

## 常見陷阱

- **效能按完成者報、影響聲稱按人口**——覆蓋項靜靜雞丟棄。
- **當公平係事後審計**而唔係設計輸入；翻裝覆蓋遠貴過一開始設計。
- **維持失憶**：RE-AIM 最弱嘅 mHealth 維度——超出證據時間範圍嘅影響聲稱。
- **只限數碼嘅渠道節省**將成本轉嫁俾被排斥用戶同前線員工（見 [GDS 服務指標](../gds-服務指標/)）。

## 資料來源

- RE-AIM framework. <https://re-aim.org/>
- RE-AIM systematic reviews of mHealth. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12358350/>
- CDC, PRISM/RE-AIM for equity planning. <https://www.cdc.gov/pcd/issues/2018/17_0271.htm>
