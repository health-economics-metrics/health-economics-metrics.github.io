# NICE 證據標準框架（ESF）

ESF 係 NICE 嘅框架，指明**一項數碼健康科技需要幾多證據、按風險相稱**。佢係「NHS 買我哋個 app 之前我哋要證明乜？」最接近官方答案嘅嘢。

## 點解重要

ESF（2019年首次發布，2022年更新涵蓋 AI 同自適應算法）按臨床功能將數碼健康科技分級，證據標準係**累積**嘅——5組（設計因素、價值、性能／效能、經濟影響、部署）共21項標準：

```
Tier A — system services, no direct patient outcome (e.g., e-rostering)
         → basic standards: credibility, data protection, technical assurance
Tier B — inform, simple monitoring, communication (e.g., symptom diary)
         → + evidence of user benefit, appropriate reliability
Tier C — treat, diagnose, or actively guide clinical management
         → + high-quality comparative effectiveness evidence (ideally RCT)
           and economic analysis
```

經濟證據方面，大部分級別可接受[成本後果分析](../成本後果分析/)；最高風險要[成本效用分析](../成本效用分析/)。ESF 界定你**市場准入嘅證據成本**——好似任何其他建造成本咁預算。

## 數學

冇公式——一張決策表。實際運算係商業嘅：

```
Evidence investment required = f(tier)
  Tier A: documentation + assurance ≈ £10k–50k
  Tier B: observational/comparative user-benefit study ≈ £50k–250k
  Tier C: RCT-grade comparative study + economic model ≈ £250k–£2M+

Position your product's claims deliberately: claiming "supports clinical
decisions" instead of "informs patients" moves you a tier and can 10× the bill.
```

## 實例

一個服藥提醒應用程式製造商考慮加入劑量調整建議功能。

- 作提醒應用程式：**B 級**——一項顯示依從改善嘅隊列研究就夠。
- 有劑量建議：**C 級**——比較效能證據（好可能係對照常規護理嘅 RCT）加經濟分析。

如果 RCT 成本£600k，而劑量功能嘅增量收入係£200k/年，個功能要保持價值3年以上先回得返證據成本——一旦將 ESF 級別計入價，呢個產品決定睇落完全唔同。好多團隊先出 B 級產品，C 級聲稱放喺融資之後。

## 同軟件工程嘅關係

ESF 係本庫最可轉移嘅管治模式：**工具採用嘅按風險分級證據要求**。內部版：代碼格式器需要示範（A 級）；聲稱慳時嘅生產力工具需要量度過嘅試點（B 級）；自動阻擋部署或自動寫臨床代碼嘅 AI 關卡，全機構推行前需要對照試驗級證據（C 級）。相稱證據阻止兩種失敗——官僚勒死瑣碎工具，同感覺良好就出重大工具。「臨時採用附證據期限」嘅補充，見 [DiGA 快速通道](../德國-diga-快速通道/)。

## 常見陷阱

- **一廂情願錯分級**——監管者同買家按產品*做乜*分類，唔係按營銷講乜。
- **產品之後先建證據**：喺冇儀器化或冇平衡嘅已出貨產品上翻裝 RCT 又慢又成日做唔到。
- **達到 ESF 就忘記其他**：ESF 同 DTAC（臨床安全、數據保護、互通性）並列，AI 就加監管許可——見 [AI 監管評估](../ai-監管評估/)。

## 資料來源

- NICE Evidence Standards Framework (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
