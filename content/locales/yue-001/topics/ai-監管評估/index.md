# AI 監管評估

管治醫療 AI 嘅監管框架——FDA 嘅軟件即醫療器材（SaMD）制度連**預定改動控制計劃（PCCP）**，同 NHS AI in Health and Care Award 之類真實世界評估計劃——同佢哋經濟上花費同令乜可能。

## 點解重要

監管決定**市場准入嘅證據成本**同**之後每次模型更新嘅成本**——對 AI 產品，後者成日更重要。FDA 傳統模式（鎖定模型；改動要重新許可）令持續改善經濟上好殘酷。**PCCP 指引（2024年12月定稿）**改變咗經濟：製造商可以預先授權*指明*嘅未來模型更新——計劃改動描述、改動協定（每項點驗證）同影響評估——認可嘅改善就唔使新提交出貨。超過1,000個 AI 賦能器材有 FDA 授權；FDA 而家亦探查真實世界表現監察（預先指明指標：基線 FP/FN 率、校準漂移、領域轉移指標）。

## 數學

PCCP 就係套用喺受規管模型嘅 [DORA 前置時間](../dora-指標/)經濟：

```
Cost per model update (traditional) = re-submission cost + review delay × CoD
Cost per model update (PCCP-scoped) = protocol-execution cost only

Update economics over a product life:
  N updates × (submission cost + months of review × cost-of-delay per month)
  vs one-time PCCP authoring cost + N × protocol executions
```

NHS AI Award 模式嘅指標集闊過準確度：獨立真實世界評估評臨床表現、工作流／實施效果同經濟影響——將完整嘅[功效 → 效果 → 成本效益](../ai-開發者生產力/)管道制度化。

## 實例

一個放射 AI 供應商計劃3年內每季改善模型（12次更新）：

```
Traditional: 12 × (£80k submission + 4 months × £50k/month delayed-benefit CoD)
           = 12 × £280k = £3.36M
PCCP route:  £250k PCCP authoring + 12 × £30k protocol execution = £610k
Saving ≈ £2.75M — and patients receive each improvement ~4 months sooner:
12 × 4 months × the update's clinical benefit, a QALY line in its own right.
```

PCCP 係監管上承認**部署頻率有臨床價值**——本庫嘅主因果鏈，由監管者背書。

## 同軟件工程嘅關係

做好 PCCP 係軟件問題：預先指明評估套件、版本化數據集、自動驗證管道、漂移監察——持續部署嘅受規管近親，「部署關卡」係已驗證協定而唔係代碼審查。評估基建成熟嘅團隊（[AI 質素指標](../ai-質素指標/)）平價攞到 PCCP；冇嘅團隊發現監管約束其實係工程成熟度約束。進入 NHS 嘅產品，並行疊層係 DTAC（臨床安全、數據保護、互通性）加 [NICE ESF](../nice-證據標準框架/) 證據級別——全部作市場准入 [TCO](../總持有成本/) 預算。

## 常見陷阱

- **PCCP 範圍蔓延幻想**：只有*指明*嘅改動類型預先授權；架構改動或新擬定用途仍要全面審查。
- **冇監察真實世界漂移**：按上線表現授權 + 靜默人口漂移 = 產品喺許可範圍外運作；監察係監管期望亦係自保。
- **混淆許可同價值**：FDA/UKCA 許可 ≠ 有人肯俾錢——嗰個係 [HTA](../衞生科技評估/) 關卡，另外行。

## 資料來源

- FDA, AI-enabled device software / SaMD. <https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-software-medical-device>
- PCCP implementation guidance analysis. <https://intuitionlabs.ai/articles/fda-pccp-implementation-guide-ai-ml-samd>
- NHS England, lessons from AI in Health and Care Award real-world evaluations. <https://www.england.nhs.uk/long-read/planning-and-implementing-real-world-ai-evaluations-lessons-from-the-ai-in-health-and-care-award/>
