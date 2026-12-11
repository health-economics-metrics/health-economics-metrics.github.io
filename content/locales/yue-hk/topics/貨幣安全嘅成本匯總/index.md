# 貨幣安全嘅成本匯總

用普通二進制浮點（`f64`）加好多金錢行項目——每月發票、各地點成本、多年預算影響數字——會累積細小表示誤差，因為大部分十進制小數（例如 $1,234.56）喺二進制浮點表示唔準確。每個誤差好細，但一個跨幾年加幾百幾千行項目嘅大模型可以漂移零點幾仙——而漂移取決於相加*次序*，所以唔可重現。用精確十進制（或整數最小單位）算術做貨幣匯總就精確相加，符合會計系統同複式帳簿要對到仙嘅方式。

## 點解重要

呢個係有充分紀錄、基礎嘅軟件 bug 類別：Goldberg 1991年 ACM Computing Surveys 論文「What Every Computer Scientist Should Know About Floating-Point Arithmetic」係標準參考，解釋點解二進制浮點無法精確表示大部分十進制金錢值，同點解大量加總令誤差複合。衞生經濟同 NHS 財務模型成日加總好多年同好多成本類別——[總持有成本](../總持有成本/)同[預算影響分析](../預算影響分析/)兩者都喺多年範圍上匯總大量 `f64` 成本行項目。當模型要對到仙——審計員手計總額一定要得到*完全一樣*嘅數字——算術本身就要係精確十進制，唔係浮點。

## 數學

```
Naive rollup:              total = Σ f64(line_item_i)         — order-dependent drift
Currency-safe rollup:      total = Σ Decimal(line_item_i)      — exact, reproducible

Applying a percentage adjustment (e.g. a contingency buffer):
  adjusted = total × multiplier                — exact Decimal result, may carry
                                                  more decimal places than the
                                                  currency's minor-unit exponent
  rounded  = round(adjusted, currency_exponent, rounding_rule)  — the rounding rule
                                                  (half-up vs half-even/banker's
                                                  rounding) must be stated explicitly
```

留意兩步紀律：將精確 `Decimal` 金額乘一個乘數，可以產生比貨幣實際用多嘅小數位（例如兩位小數金額乘兩位小數乘數得三位小數）——嗰個中間精度*唔會*自動捨去；只有一個明確、講明捨入規則嘅捨入步驟先將佢降到貨幣真正嘅最小單位指數。

## 實例

12張一樣、每張 $1,234.56 嘅每月發票，用精確十進制算術加總：$1,234.56 × 12 = **$14,814.72**，完全精確。對比用 IEEE-754 雙精度將 `f64` 常值 `1234.56` 加12次，可以視乎加總次序漂移零點幾仙——係真實、有紀錄嘅 bug 類別，唔係建喺精確十進制 `Money` 算術上嘅模型嘅問題。

而家喺嗰個 $14,814.72 總額上套標準5%預算影響應急緩衝（1.05×乘數）：$14,814.72 × 1.05 = $15,555.456——三位小數，因為乘法係精確嘅、唔自動捨到貨幣兩位小數。用銀行家捨入（half-even）明確捨到2位小數，得精確 **$15,555.46**。

## 同軟件工程嘅關係

呢個就係「金融軟件用 `Decimal`，唔用 `float`」背後直接、基礎嘅教訓——明確連到本庫嘅[總持有成本](../總持有成本/)同[預算影響分析](../預算影響分析/)模組，兩者而家都加普通浮點成本；呢度嘅正確性論證唔要求即刻遷移呢啲模型，但確實講明系統*幾時*一定要對到仙、因此唔可以用二進制浮點做金錢算術。分拆（而唔係加總）總額而唔漏仙嘅配套問題，亦見[精確到分嘅成本分攤](../精確到分嘅成本分攤/)。

## 常見陷阱

- **中途轉做 `float`**：喺計算中途將金錢值抽做浮點數（有啲 `Money` 庫甚至將呢個轉換方法叫做類似「lossy」作明確警告），會靜靜雞丟棄該點之後所有計算嘅精確性保證。
- **「十進制太慢唔值得」**：當重要嘅係正確同可審計——唔係原始吞吐——就將精確十進制當不必要負擔。
- **套應急百分比唔講明捨入規則**：四捨五入對銀行家捨入可以改最後一仙；捨入慣例本身要係講明、可審計嘅選擇——HM Treasury Green Book 對應急同樂觀偏差調整嘅指引見[成本效益分析](../成本效益分析/)，正正就係套呢個捨入步驟嘅數字。

## 資料來源

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` pattern.
- Goldberg D. "What Every Computer Scientist Should Know About Floating-Point Arithmetic." ACM Computing Surveys, 1991.
- HM Treasury, The Green Book — optimism-bias and contingency guidance for budget-impact modelling. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
