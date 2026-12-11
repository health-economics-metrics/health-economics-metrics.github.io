# 臨床 AI 評估

評估臨床 AI 或診斷模型嘅核心統計量：敏感度、特異度、AUROC、預測值同需篩查人數。核心經濟教訓：**出色嘅 AUROC 唔會令部署符合成本效益**——價值取決於工作點、盛行率，同每個陽性下游發生乜。

## 點解重要

監管者（FDA、MHRA）喺**鎖定嘅工作點**授權臨床 AI——一對特定敏感度／特異度（例如首個 FDA 批准嘅自主糖尿病視網膜病系統：關鍵試驗敏感度87.2%、特異度90.7%）。衞生經濟學家之後問準確度指標答唔到嘅問題：按你部署人口嘅盛行率，每次偵測*成本*幾多，行動值唔值？一項視網膜篩查 AI 嘅經濟評估（npj Digital Medicine 2024）顯示，計埋轉介成本之後，更高準確度本身唔保證成本效益。

## 數學

```
Sensitivity = TP / (TP + FN)        — of the truly positive, share caught
Specificity = TN / (TN + FP)        — of the truly negative, share cleared
AUROC       = P(model ranks a random positive above a random negative)
              0.5 chance … 1.0 perfect; threshold-independent — and therefore
              deployment-decision-insufficient

PPV = TP / (TP + FP)   ← prevalence-dependent (Bayes); collapses when rare
NPV = TN / (TN + FN)

NNS  ≈ 1 / (prevalence × sensitivity)       — screened per true case found
Cost per true case = programme cost / TP      — the economic bottom line
```

## 實例

同一模型、兩個環境——敏感度90%、特異度93%：

```
Specialist clinic (prevalence 20%):
  PPV = (0.9×0.2)/(0.9×0.2 + 0.07×0.8) = 0.18/0.236 ≈ 76%  → 3 in 4 alerts real

Primary care (prevalence 1%):
  PPV = (0.9×0.01)/(0.9×0.01 + 0.07×0.99) = 0.009/0.0783 ≈ 11.5%
  → 8 in 9 alerts false; workup at £350 each:
  cost per true case = (0.009 + 0.0693) × 350 / 0.009 ≈ £3,045 per case found
```

一模一樣嘅模型、截然不同嘅經濟——呢個就係點解按地點評估係監管主題，亦係點解「我哋模型 AUROC 0.95」係經濟個案嘅開始而唔係結束。完整計劃數學見[篩查經濟學](../篩查經濟學/)。

## 同軟件工程嘅關係

對建造或購買臨床 AI 嘅工程師：**按部署盛行率出混淆矩陣**，唔淨係 ROC 曲線；**令門檻係經濟決定**——敏感度／特異度取捨應該令預期成本最小（漏診 × 漏診成本對假警報 × 檢查成本），唔係令基準統計量最大；同認出自己工具嘅同一套數——警報系統、異常偵測同保安掃描器都係喺低盛行事件流上嘅診斷測試，警報疲勞就係 [NNH](../需治療人數/)。移動工作點嘅模型更新重開經濟（同監管許可——見 [AI 監管評估](../ai-監管評估/)）。

## 常見陷阱

- **挑 AUROC**：喺只會行一個門檻時用 AUROC 比較模型——要喺工作點比。
- **為現實部署引試驗盛行率 PPV**——經典；永遠按本地盛行率重計。
- **譜偏差**：喺明顯個案對健康對照驗證嘅模型，喺主導實務嘅模糊中間地帶表現虛高。
- **冇下游路徑計價**：每個陽性觸發檢查；模型係對*成條路徑*經濟嘅干預。

## 資料來源

- Diagnostic accuracy measures reference. <https://www.medcalc.org/en/manual/roc-curves.php>
- Economic evaluation of AI retinopathy screening, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01032-9>
- Laupacis et al., NEJM 1988 (NNT foundations). <https://pubmed.ncbi.nlm.nih.gov/3374545/>
