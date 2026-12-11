# 完全資訊期望價值（EVPI）

EVPI 係決策者喺決定之前為消除不確定性最多應該俾幾多錢——即係「不如我哋先做個研究」嘅正式價格。

## 點解重要

衞生系統成日面對呢個選擇：而家就憑唔完美嘅證據採用，定係先資助更多研究。EVPI 為第二個選項標上數字。如果 EVPI 係£50,000，而建議嘅試驗要£200萬，就而家採用。如果 EVPI 係£2,000萬，個試驗就抵到爛。同一個問題——「全面推行之前使唔使先試點？」——每個企業工具決定都會出現，但幾乎冇人為佢定價。如果要定價嘅係日後擴展項目嘅選擇權、而唔係先收集資訊嘅選擇權，見[實物期權估值](../實物期權估值/)。

## 數學

EVPI 係「有完美預見下決定」同「而家按期望值決定」之間嘅差距：

```
EVPI = E_θ[ max_j NMB(j, θ) ]  −  max_j E_θ[ NMB(j, θ) ]

θ        = uncertain parameters (with their joint distribution)
NMB(j,θ) = net monetary benefit of option j given θ
```

第一項：每個可能世界入面最佳選擇回報嘅平均（你永遠揀啱）。第二項：平均嚟講最好嘅單一方案嘅回報（你而家就要落實）。EVPI 永遠 ≥ 0。群體 EVPI 再乘以受影響嘅決定數目。直接由 [PSA](../機率敏感度分析/) 抽樣計出嚟。

## 實例

向5,000名臨床人員推行一個 AI 文書助手，定係唔推。兩個世界：

```
World A (p = 0.6): assistant saves 20 min/day → NMB of rollout = +£8M
World B (p = 0.4): assistant saves ~0 (workflow friction) → NMB of rollout = −£3M
NMB of "don't roll out" = £0 in both worlds.
```

而家決定：E[推行嘅 NMB] = 0.6 × 8 − 0.4 × 3 = **+£3.6M** → 推行。

有完美資訊：世界 A 揀推行（+£8M），世界 B 揀乜都唔做（£0）。期望值 = 0.6 × 8 + 0.4 × 0 = **£4.8M**。

```
EVPI = 4.8M − 3.6M = £1.2M
```

一個花£150,000、嚴謹嘅3個月試點，只要大致搞清楚你身處邊個世界，絕對值得——而任何超過£1.2M嘅試點，無論幾周全都唔值。

## 同軟件工程嘅關係

EVPI 就係 spike、試點、A/B 測試同概念驗證嘅經濟學。佢帶出兩條實用規則：

- **只有決定真係有可能改變，試點先值得資助。** 如果無論結果點你都會推行，EVPI = 0，試點只係做戲。
- **試點開支以 EVPI 為上限。** 資訊嘅價值受佢支持嘅決定價值所限。

部分 EVPI（EVPPI）將呢個概念伸延到單一參數：「單單釘實省時數字值幾多？」——話俾你知試點應該量度乜。要為某個*特定*建議研究定價、而唔係消除所有不確定性，見 [EVSI](../樣本資訊期望價值/)。

## 常見陷阱

- **做冇附帶決策規則嘅試點**——改變唔到選擇嘅資訊，按定義就一文不值。
- **忽略收集資訊嘅延誤成本**：6個月試點延遲6個月效益（[延誤成本](../延誤成本/)）；試點淨值 = 解決咗嘅 EVPI − 延誤成本 − 試點成本。
- **當 EVPI 係預測。** 佢係資訊價值嘅上限，唔係某項研究實際會交付幾多嘅估計。

## 資料來源

- Claxton K. "Exploring uncertainty in cost-effectiveness analysis." PharmacoEconomics 2008. <https://pubmed.ncbi.nlm.nih.gov/18279550/>
- York Health Economics Consortium glossary: EVPI. <https://yhec.co.uk/glossary/expected-value-of-perfect-information-evpi/>
