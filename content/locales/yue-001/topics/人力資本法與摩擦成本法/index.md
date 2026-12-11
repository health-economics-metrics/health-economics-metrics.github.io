# 人力資本法與摩擦成本法

呢兩個係喺疾病成本同成本效益研究入面為損失生產力——因病、殘疾或死亡——估值嘅兩種競爭方法。人力資本法（HCA）按工資率為缺勤全期所有損失產出估值；摩擦成本法（FCM）只按僱主實際恢復生產所需嘅較短期間估值。揀邊個，間接成本估計可以相差兩倍或以上。

## 點解重要

間接（生產力）成本係衞生經濟學最具爭議嘅項目之一，正正因為兩個標準方法分歧咁大。HCA 當缺勤嘅每一日都係經濟真正損失嘅一日產出，以全薪按全期計算——死亡或永久殘疾就計餘下工作年期。FCM 認為喺有失業同勞動市場閒置嘅經濟入面，一旦僱主培訓咗替工或者重新分配工作，長期缺勤大部分並唔會真係減少全國產出；只有「摩擦期」——恢復到原有生產水平所需嘅時間——先係真正損失。所以 FCM 產生嘅間接成本估計系統性地低過、保守過 HCA，兩者唔係可以互換嘅註腳：佢哋係關於「損失生產力」意思係乜嘅兩套經濟理論。呢個亦係點解 [NICE 參考案例](../衞生科技評估/)默認排除生產力成本，如果要報，就作為獨立嘅社會角度敏感度分析，而唔混入參考案例 ICER——見[分析角度](../分析角度/)。

## 數學

```
Human Capital Approach:
HCA_cost = daily_wage × days_lost

Friction Cost Method (simplified, capped-at-friction-period form):
FCM_cost = daily_wage × min(days_lost, friction_period_days)

friction_period_days = country/sector-specific estimate of time-to-restore
                        production (historically ~85 days in Dutch iMTA
                        costing guidance; varies by country and is
                        periodically re-estimated)
```

兩個方法嘅全部分歧都喺 `min()` 度：HCA 從來唔封頂 `days_lost`，成本隨整個缺勤期一直增加；FCM 就將計算日數封頂喺摩擦期，無論實際缺勤幾長。

## 實例

一名僱員缺勤 `days_lost = 180` 日，`daily_wage = £150`。

**人力資本法**：

```
HCA_cost = 150 × 180 = £27,000
```

**摩擦成本法**，摩擦期 `friction_period_days = 85`（荷蘭 iMTA 歷史基準，按指引定期重估）：

```
FCM_cost = 150 × min(180, 85) = 150 × 85 = £12,750
```

*同一段*缺勤，FCM 嘅£12,750唔夠 HCA £27,000嘅一半——單係方法選擇就大幅改變疾病成本個案，其他假設都未掂。

## 同軟件工程嘅關係

呢個直接對應團隊點樣為工程師離職估值：

- **HCA 式流失成本**：將損失計做離職工程師嘅全薪，直到職位填補為止。呢個係大部分流失成本模型嘅天真版，高估損失嘅原因同 HCA 高估生產力損失一樣——假設空缺嘅產能一直完全有生產力，而冇其他嘢吸收到。見[員工挽留](../員工挽留/)，佢量化呢個方法輸入嘅招聘／入職／補缺鏈條。
- **FCM 式流失成本**：只按實際補人同上手所需時間計損失——工程版嘅「摩擦期」。作為商業個案數字更站得住，正如 FCM 喺疾病成本研究入面係較保守嘅選擇。
- 底層紀律同[機會成本](../機會成本/)一樣：按真正損失嘅嘢為被置換資源估值，唔係標題期間乘費率。

## 常見陷阱

- **同一分析混用 HCA 同 FCM，或者淨係報一個而唔披露選擇。** 同一份缺勤數據，按方法唔同，報告成本可以差2倍以上；選擇一定要講明，唔好收埋。
- **社會角度個案用 HCA 而唔標明係敏感度分析。** NICE 參考案例明確排除生產力成本；社會角度嘅 HCA 估計應該放喺情景分析，唔係標題 ICER。
- **將任何一個方法唔作調整套用喺無薪或非市場工作（例如照顧）。** 兩者都假設工資率可以代表價值，對冇市場工資嘅工作唔可以直接搬用。

## 資料來源

- Koopmanschap MA, Rutten FFH, van Ineveld BM, van Roijen L. "The friction cost method for measuring indirect costs of disease." Journal of Health Economics 1995;14(2):171-89.
- Drummond MF, Sculpher MJ, Claxton K, Stoddart GL, Torrance GW. "Methods for the Economic Evaluation of Health Care Programmes." 4th ed. Oxford University Press — topic on productivity costs.
- NICE health technology evaluations manual (PMG36) — reference-case perspective and optional societal-perspective guidance. <https://www.nice.org.uk/process/pmg36>
