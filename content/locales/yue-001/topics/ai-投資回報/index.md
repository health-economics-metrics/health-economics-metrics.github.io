# AI 投資回報

AI ROI 係可歸因於 AI 措施嘅可量度 P&amp;L 回報。清醒基準：MIT 2025年「GenAI Divide」研究發現，儘管企業投放$30至40B喺 GenAI，**約95%試點冇顯示可量度 P&amp;L 回報**——而成功嘅5%有可識別嘅共同習慣。

## 點解重要

衞生系統對 AI 試點模式有個名：**pilotitis（試點病）**——NHS 嘅有前途應用程式墳場，永遠試點、永遠唔擴展。MIT 發現乾淨咁對應衞生科技評估早已知道嘅嘢：價值聲稱要預先指明終點、歸因要對照，「人人覺得有幫手」唔係效益行。MIT 數據入面成功嘅少數集中喺有可追蹤成本基線嘅後勤自動化，而**購買工具成功率約67%，內部自建約三分之一**——應該放入每個 AI 投資個案嘅先驗（見[自建定外購](../自建定外購/)）。

## 數學

```
AI ROI = (attributable benefit − total AI cost) / total AI cost

Total AI cost = licences/inference (see inference-unit-economics.md)
              + integration + data readiness + evaluation
              + workflow redesign + governance/assurance
              (the licence is typically the minority of the denominator)

Attributable benefit: measured against a baseline or control, classed
cash / capacity / quality per cash-releasing-vs-non-cash-releasing.md
```

## 實例

一個醫院集團為兩個用例部署 AI：

```
Use case A — clinical-letter drafting (back office, trackable):
  baseline: outsourced transcription £380k/yr
  after:    transcription contract cancelled; clinician review time +£60k
  AI cost:  £120k/yr all-in
  ROI = (380k − 60k − 120k) / 120k ≈ 167% — cash-releasing, auditable ✓

Use case B — "AI copilot for clinicians" (broad, untracked):
  benefit claim: "saves time across 4,000 staff" — no baseline captured
  measured P&L effect: none demonstrable
  → the 95% bucket, regardless of whether it actually helps
```

分別唔在 AI 質素——在效益有冇**基線、負責人同預算行**（[效益實現](../效益實現/)）。

## 同軟件工程嘅關係

AI 投資嘅 HTA 形狀劇本：**好似 [NICE ESF 分級](../nice-證據標準框架/)咁分階段取證**——低風險工具用示範級證據、全機構開支前做對照試點，推行關卡預先登記（[DiGA](../德國-diga-快速通道/) 臨時列名附期限模式）；**好似衞生經濟學計需求避免咁計成本避免**——只有特定預算行郁先係真；同**用 [EVPI](../完全資訊期望價值/) 為試點本身定價**——改變唔到推行決定嘅試點值£0。開發者工具部分，見 [AI 開發者生產力](../ai-開發者生產力/)。

## 常見陷阱

- **效益擴散**：薄薄攤喺幾千用戶嘅價值按構造量唔到；揀有集中、可追蹤基線嘅用例。
- **淨計授權成本**：整合、評估同工作流重設通常主導真分母。
- **歸因偷竊**：同流程重設一齊部署嘅 AI 聲稱晒成個差額。
- **沉沒試點升級**：因為停就係認輸而延長失敗試點——日落日期一定要預先同意。

## 資料來源

- MIT Project NANDA "GenAI Divide" coverage. <https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/>
- MIT GenAI ROI findings summary. <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- MIT Technology Review, finding ROI on AI. <https://www.technologyreview.com/2025/10/28/1126693/finding-return-on-ai-investments-across-industries/>
