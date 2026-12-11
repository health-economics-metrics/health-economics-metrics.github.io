# 跨貨幣 ICER 比較

將用一國貨幣計嘅 [ICER](../增量成本效果比/) 同另一國[支付意願門檻](../支付意願門檻/)比較——或者合併跨國試驗收集嘅成本數據——需要一個明確、可審計嘅貨幣換算步驟。換算方法搞錯，同一份底層證據可以反轉採用決定，就算臨床或成本數據完全冇變。

## 點解重要

ISPOR 嘅跨國臨床試驗方法指引（Willke 等，*Health Economics*，1998）建議，跨國比較資源嘅實質經濟價值時，用**購買力平價（PPP）**——唔係市場匯率——換算資源成本，市場外匯匯率只留返俾佢原本嘅用途：模擬實際跨境現金付款流。混淆兩者係最常見嘅跨國 HTA 方法錯誤之一，正因為對冇讀過指引嘅人嚟講兩者都似係「匯率」，而試算表唔會阻止你做錯。

## 數學

```
icer_in_local_currency = convert(icer_in_source_currency, conversion_factor)

conversion_factor should be:
  PPP conversion factor  — for comparing real economic value of resources
                            across countries (ISPOR-recommended for
                            multinational CEA)
  market FX rate         — only for actual cross-border cash payments

adopt if icer_in_local_currency < local_threshold
```

決策規則本身就係普通嘅 [ICER 門檻規則](../支付意願門檻/)——`如果 ICER &lt; λ 就採用`——本主題處理嘅方法學問題完全係*用邊個換算因子*產生規則套用嗰個 `icer_in_local_currency` 數字。

## 實例

一項美國試驗嘅藥物 ICER 係 $45,000/QALY。一個假想進口國定咗自己嘅示例門檻 £34,000/QALY（純屬本例嘅假想國家數字——真實門檻因國而異、會隨時間變，一定要註明來源同日期）。

**用 PPP 換算因子0.72**（僅為本實例示例）：$45,000 × 0.72 = £32,400/QALY。£32,400 &lt; £34,000 → **採用**。

**改用市場匯率0.79**（示例）：$45,000 × 0.79 = £35,550/QALY。£35,550 &gt; £34,000 → **拒絕**。

同一個 $45,000/QALY ICER，喺 PPP 換算下係採用決定，市場匯率換算下係拒絕決定。呢個具體示例說明點解 ISPOR 指引視換算因子嘅選擇為有方法學後果嘅事——唔係四捨五入細節，亦唔可以收埋喺冇人覆核嘅試算表公式入面。

## 同軟件工程嘅關係

呢個係一個著名工程領域嘅衞生經濟學鏡像：商業軟件嘅 i18n/l10n 多貨幣定價正確性，SaaS 定價頁絕對唔可以靜靜雞比較 `$` 金額同 `£` 價格。一個建得好嘅 `Money` 型別提供嘅型別層面保證——拒絕比較唔同貨幣嘅比較方法，逼你先做明確換算——直接對應呢度嘅衞生經濟方法學重點：唔好跨貨幣比較未換算嘅數字，亦唔好令換算步驟隱含或冇紀錄。

## 常見陷阱

- **靜靜雞比較唔同貨幣嘅金額**：臨時試算表 HTA 工作入面，未換算就減或比較美元同英鎊數字——真正識貨幣嘅 `Money` 型別按構造就捉到呢類 bug，而唔係留低做靜默錯誤。
- **混淆市場匯率同 PPP**：按 ISPOR 指引係最常見嘅單一跨國 HTA 方法錯誤——兩個數字可以差好多，答嘅問題亦唔同（實質經濟價值對實際現金流）。
- **唔標明所用匯率或 PPP 指數嘅日期**：兩者都隨時間郁，所以引用嘅換算因子一定要同本庫其他基準數字（Green Book 碳價值、防止死亡價值等）一樣標日期。

## 資料來源

- Willke RJ, Glick HA, Polsky D, Schulman K. "Estimating country-specific cost-effectiveness from multinational clinical trials." *Health Economics*. 1998;7(6):481-93.
- OECD, Purchasing Power Parities (PPP) data. <https://www.oecd.org/en/data/indicators/purchasing-power-parities-ppp.html>
