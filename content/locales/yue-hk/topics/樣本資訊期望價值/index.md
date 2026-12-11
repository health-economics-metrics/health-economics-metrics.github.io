# 樣本資訊期望價值（EVSI）

EVSI 係一項*特定建議研究*——指定設計、指定樣本量——喺進行之前嘅價值，有別於 [EVPI](../完全資訊期望價值/)，後者定價嘅係徹底消除所有不確定性。EVSI 答研究資助者實際面對嘅問題：「*呢個*試驗、做到*呢個*規模，值唔值得佢嘅成本？」

## 點解重要

EVPI 話你知任何研究最多值幾多；但佢永遠唔會話你知眼前呢個試驗過唔過到關。一個國家研究資助者要喺50名病人嘅試點同500名病人嘅確證試驗之間揀，就要知道*每個特定設計*值幾多，唔係淨係全知嘅價值。EVSI 提供呢個數字，而且因為佢隨樣本量遞增，資助者可以搵出令期望淨效益最大嘅樣本量，唔使靠估。

呢個亦係點解 EVSI 永遠細過或者等於 EVPI：有限樣本只能部分解決不確定性；一項睇落比完美資訊更值錢嘅研究，代表計錯咗，唔係真結果。

## 數學

```
General:
EVSI(n) = E_data[ max_d E_θ|data[NB(d,θ)] ]  −  max_d E_θ[NB(d,θ)]
  (nested expectation: outer over possible study results, inner over the
  posterior belief about θ after seeing that result — usually estimated by
  nested Monte Carlo / Bayesian updating over probabilistic sensitivity
  analysis draws)

Closed-form normal approximation (single uncertain parameter, conjugate
normal-normal model — a standard shortcut, not exact for every model):
EVSI(n) = EVPI × n / (n + n0)

n  = proposed study's sample size
n0 = "prior-equivalent sample size" — the size of an imaginary sample that
     would carry the same information as the current prior, derived from
     the ratio of data variance to prior variance
ENBS(n) = EVSI(n) − Cost(n)
Population EVSI = per-decision EVSI × decisions affected
```

一般形式係嵌套期望值，因為研究未來嘅結果本身亦不確定：要對研究可能產生嘅每個數據集取平均，每一個再按更新後（後驗）信念重新計最佳決定。閉式正態近似用一個比率取代呢個計算成本，喺不確定參數同數據（大致）呈正態分佈且共軛時成立——係方便做法，唔係普遍定律。假設唔成立時，通用方法係完整嵌套蒙地卡羅。EVSI 通常由 PSA 抽樣估算，見[機率敏感度分析](../機率敏感度分析/)。

## 實例

沿用 [EVPI](../完全資訊期望價值/) 實例——向5,000名臨床人員推行 AI 文書助手，EVPI 計出嚟係£1.2M——呢度用整數英鎊表示同一個 EVPI：**EVPI = £1,200,000**。

而家枱面有一項50名臨床人員嘅試點研究。由先驗信念方差同試點量度精度嘅比率，先驗等效樣本量計出嚟係 `n0 = 75`：

```
EVSI(50) = 1,200,000 × 50 / (50 + 75)
         = 1,200,000 × 50 / 125
         = 1,200,000 × 0.4
         = £480,000
```

試點成本£120,000：

```
ENBS = EVSI − Cost = 480,000 − 120,000 = £360,000
```

ENBS 明顯係正數：資助試點。如果同一個採購決定喺3個類似地區信託機構重複出現，試點價值按比例放大：

```
Population EVSI = 480,000 × 3 = £1,440,000
```

## 同軟件工程嘅關係

EVSI 係揀試點或者 A/B 測試*做幾大*嘅經濟學，唔止係做唔做：

- **樣本量即投資決定。** 50個用戶嘅 beta 版同5,000個用戶嘅分階段推行，係 EVSI 同成本都唔同嘅兩個「研究」——EVSI 俾你喺同一基礎上比較，唔係默認「數據越多越好」。
- **委託嘅準則係 ENBS，唔係淨係 EVSI。** EVSI 高但成本食晒大部分嘅研究係弱建議；決策規則係抽樣嘅期望淨效益，正如商業個案用效益扣成本，而唔係淨係報效益。
- **回報遞減係明擺住嘅。** 因為 EVSI(n) 隨 `n/(n+n0)` 上升，試點規模加倍從來唔會令價值加倍——即係工程直覺「實驗越大，邊際資訊價值越細」嘅正式版。

## 常見陷阱

- **喺假設以外套用正態近似。** 佢只適用於大致共軛、單參數嘅不確定性；真正非線性或者多參數嘅決策模型要用完整嵌套蒙地卡羅，唔係呢條捷徑。
- **淨係同現金成本比 EVSI。** EVSI 要同研究嘅*全部*成本衡量，包括佢自己造成嘅決策延誤成本——見[延誤成本](../延誤成本/)——唔止係研究張單。
- **當 EVSI &gt; EVPI 係真實發現。** 按構造 EVSI 永遠唔可以超過 EVPI；計出咁嘅結果係建模 bug，唔係新發現。

## 資料來源

- Ades AE, Lu G, Claxton K. "Expected value of sample information calculations in medical decision modeling." Medical Decision Making 2004;24(2):207-27.
- Willan AR, Pinto EM. "The value of information and optimal clinical trial design." Statistics in Medicine 2005;24(12):1791-806.
- Strong M, Oakley JE. "When is a model-based value of information analysis feasible?" Medical Decision Making 2014.
