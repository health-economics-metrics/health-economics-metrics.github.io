# 精確到分嘅成本分攤

將一筆總金額——共享撥款、基建帳單、預算影響數字——用天真百分比算術分俾幾個受款方，成日產生加返唔等於原總額嘅部分。精確到分嘅分攤就係解法：一個整數／十進制方法，以貨幣最小單位（仙）運作，保證各部分*精確*加返等於整體，無論除得幾唔平均。任何要將分拆總額對到仙嘅軟件工程師——薪酬、撥款發放、共享服務分攤——都需要呢個模式，唔係浮點百分比。

## 點解重要

呢個係企業軟件工程入面有名、基礎嘅模式：Martin Fowler 嘅 *Patterns of Enterprise Application Architecture*（2002）記錄 `Money` 同 `Allocate`，正正因為「$100分三份」係天真代碼不斷做錯、而且靜靜雞做錯嘅問題——錯誤只喺有人對帳、發現各部分比總額少（或多）一仙時先浮現。喺衞生經濟同 NHS 財務工作呢啲唔係學術嘢：預算影響總額按地點、年度或部門分拆；共享基建同授權成本按人數或活動比例分攤到部門。每一次分拆都要精確對得上，因為財務總監一收到加返唔等於總額嘅部分，就唔再信成個模型。

## 數學

```
Naive (broken) method:
  part_i = round(total × share_i / Σ shares)     — rounds each part independently

Exact method (largest remainder / "largest remainder allocation"):
  1. base_i = floor(total_minor_units × share_i / Σ shares)   — whole minor units (cents) only
  2. remainder = total_minor_units − Σ base_i                  — leftover cents, always < number of recipients
  3. distribute 1 extra minor unit each to the `remainder` recipients with the
     largest fractional remainder from step 1, until the leftover is exhausted

Result: Σ part_i == total, always, by construction.
```

精確方法永遠唔孤立咁為一部分四捨五入——佢將*成個分攤*當一個操作四捨五入，呢個先令總和不變式成立。

## 實例

將 $100.00 分三份相等（`shares = [1, 1, 1]`）。

天真方法：$100.00 ÷ 3 = $33.333…，每個受款方獨立四捨五入到仙得 $33.33。加埋：$33.33 × 3 = $99.99——一仙唔見咗，而且冇一行「錯」到肉眼睇得出。

精確方法：三個嘅 `base` 都係 $33.33（由 `floor(10,000 / 3) = 3,333` 仙得總共9,999最小單位），剩1仙（10,000 − 9,999）。嗰一仙俾除法中小數餘數最大嗰個受款方——邊個受款方係內部打和細節，呼叫者唔應該依賴。兩個受款方得 $33.33、一個得 $33.34，三份加埋精確 $100.00。

呢個正正係[預算影響分析](../預算影響分析/)需要嘅算術：當預算影響總額要按地點、隊列或財政年度分拆並同公布總額對返——將好多呢類行項目加總而唔漂移嘅配套問題，見[貨幣安全嘅成本匯總](../貨幣安全嘅成本匯總/)。

## 同軟件工程嘅關係

呢個字面上就係企業軟件架構嘅「Money 模式」——針對正正呢類 bug 嘅基礎命名模式，唔係一次性技巧。真實財務對帳失敗就係由呢類 bug 出貨：百分比分拆用 `f64` 計、逐個受款方四捨五入、從來冇同原總額核對。佢直接連到本庫嘅[總持有成本](../總持有成本/)模組，後者而家跨年度同選項加普通浮點成本——當 TCO 或預算影響總額要分攤而唔只加總時，同樣嘅精確紀律適用。

## 常見陷阱

- **百分比後四捨五入而唔用最大餘數法**：用浮點百分比分攤、每個受款方獨立四捨五入，累積捨入誤差，好少加返到總額，特別係受款方多時。
- **忽略貨幣最小單位指數**：假設每種貨幣都有2位小數——日圓係0、有啲係3——手寫百分比分拆通常硬編碼2，對其他貨幣靜靜雞壞；精確分攤常式由貨幣本身（ISO 4217）讀指數。
- **重新分攤已分攤嘅餘數**：喺之前分攤剩低嘅嘢上冇冪等檢查就再跑分攤常式，可以同一仙俾同一受款方兩次。

## 資料來源

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` and `Allocate` patterns.
- ISO 4217 — currency and funds code standard, which defines each currency's minor-unit exponent.
