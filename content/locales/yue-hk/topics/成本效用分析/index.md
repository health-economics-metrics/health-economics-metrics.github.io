# 成本效用分析（CUA）

CUA 係用**通用、按偏好加權結果**嘅成本效果分析——幾乎一定係 [QALY](../質素調整生命年/)（或者避免嘅 [DALY](../傷殘調整生命年/)）。因為結果單位通用，CUA 可以跨完全唔同疾病比較干預。

## 點解重要

國家衞生服務要喺一個預算入面揀抗癌藥、精神健康應用程式同手術機械臂。自然單位比唔到；QALY 比到。所以 CUA 係 NICE 同大部分 HTA 機構嘅參考案例方法：佢嘅產出——每 QALY 成本，對住[門檻](../支付意願門檻/)評判——係衞生政策最接近通用匯率嘅嘢。如果你想你嘅軟件獲資助*取代其他嘢*，CUA 就係競技場。

## 數學

```
ICUR = ΔCost / ΔQALYs      (the ICER with QALYs as the effect unit)

ΔQALYs = Σ (duration_i × utility_i)_new − Σ (duration_i × utility_i)_old
```

效用值來自經驗證工具（[EQ-5D](../eq-5d/)）；成本同 QALY 都以3.5%[貼現](../貼現與時間偏好/)（NICE 參考案例）；不確定性用 [PSA](../機率敏感度分析/)。

## 實例

為中度焦慮嘅 CBT 應用程式對比面談治療輪候名單，每名病人：

```
Costs:  app licence + support        £250
        therapy displaced            −£680   (40% of users no longer need it)
        ΔC = 250 − 680 = −£430 (saves money)

QALYs:  6 months at utility 0.76 instead of 0.68 while waiting
        ΔE = 0.5 × (0.76 − 0.68) = +0.04 QALYs
```

ΔC &lt; 0 同 ΔE &gt; 0：應用程式**支配**——又好又平，唔使計比率。如果治療置換假設只有10%，ΔC = 250 − 170 = +£80，ICUR = 80 / 0.04 = **£2,000/QALY**——仍然遠低過£20,000。就算關鍵假設大幅削減，個案依然企得住：呢個就係穩健嘅 CUA（[龍捲風圖](../敏感度分析/)可以證明）。

## 同軟件工程嘅關係

CUA 嘅深層概念——*用一個複合、按偏好加權嘅單位比較唔同類嘅嘢*——係比較唔同類工程投資（保安、開發者體驗、可靠性）嘅模式。老實嘅選項係一個站得住腳嘅複合單位（少見），或者明確嘅[成本後果表](../成本後果分析/)（常見）。CUA 警告嘅係假複合：事後調權重、令屬意方案勝出嘅加權「影響分數」。衞生經濟學花幾十年將效用引出標準化，正正為咗令權重先於比較。

## 常見陷阱

- **低過工具敏感度嘅效用增益**（見[病人自述結果](../病人自述結果/)嘅最小臨床重要差異）——微小 ΔE 乘大人口係經典漂白手法。
- **漏咗對照護理置換**——數碼產品最大成本項通常係佢取代嘅嘢。
- 用未經驗證嘅對照表**將非偏好分數映射做效用**。

## 資料來源

- York Health Economics Consortium glossary: cost-utility analysis. <https://yhec.co.uk/glossary/cost-utility-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
