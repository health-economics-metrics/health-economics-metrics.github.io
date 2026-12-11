# 硬性釋放現金節省（赤字防守）

硬性釋放現金節省係因為你嘅軟件，醫院可以實際**由下個月預算刪走**嘅項目。對嚴格嘅財務會計師——同對運行緊赤字嘅信託機構——嚟講，呢個係唯一完全算數嘅效益類別。

## 點解重要

好多 NHS 信託機構喺赤字復原計劃下運作，每條開支行都受嚴密審視。喺呢種環境，產能效益同質素改善——幾實在都好——收唔到個缺口；只有現金得。一個可以證明佢刪走預算行嘅軟件產品，*由 CFO 角度係自負盈虧*，令採購大變：對話唔再係「我哋負唔負擔得起？」而係「我哋唔買負唔負擔得起？」。本文係[釋放現金與非釋放現金節省](../釋放現金與非釋放現金節省/)面向赤字嘅鋒利一端。

## 數學

NHS 最可靠嘅硬現金目標係**溢價臨時人手**。信託機構用內部「Bank」員工（按大致標準費率）同外部「Agency」員工（通常係 Agenda for Change 費率嘅2至3倍，有上限但稀缺崗位成日超過）填缺口。

```
Hard saving = premium shifts avoided × (premium rate − substantive rate)
            + overtime hours avoided × overtime premium
            + external contracts cancelled × contract value

Mechanism requirement: name the specific budget line and the manager who
will confirm its reduction. If no one can point to the line, it isn't hard cash.
```

## 實例

一名 Band 6 護士每更因行政負擔損失約1小時；紀錄成日拖過收工變超時，病房要額外訂 Bank 人手追紀錄。

軟件喺300名護士身上將呢個鐘交返俾原定更次：

```
Overtime avoided:   300 nurses × 2.5 paid overtime hrs/week × £8 premium × 46 wks
                    ≈ £276,000/year
Bank/agency shifts: 15 catch-up shifts/week × £180 premium × 52
                    ≈ £140,400/year
Hard cash total     ≈ £416,000/year against a licence cost of ~£150,000
```

每一鎊都可以對照電子編更同薪酬系統審計——效益應該正正咁每月經[效益實現](../效益實現/)取證。（已發表嘅 NHS 人手模型聲稱呢個機制每£1花費可以慳到高達£11以上；當任何呢類比率係*你*信託機構編更數據嘅假設，唔係可搬用嘅事實。）

## 同軟件工程嘅關係

中介溢價嘅工程對應就係機構自己嘅急購：填交付缺口嘅承辦商日薪、事故推動嘅超時、加急支援合約，同雲端現貨價恐慌。聲稱硬現金嘅生產力軟件應該以同樣紀律瞄準呢啲行——講明預算行、負責人同佢縮細嘅月份。佢交付嘅其他嘢係產能（[創造價值嘅產能](../創造價值嘅產能/)）或者質素：真實、有價值，但唔同。

## 常見陷阱

- **叫產能做「節省」**——喺財務面前即刻死嘅公信力殺手；見[釋放現金與非釋放現金](../釋放現金與非釋放現金節省/)嘅分類。
- **將供應商模型比率當本地事實呈現**（£11:£1問題）——用信託機構自己嘅編更數據重建模型。
- **一次性定經常性混淆**：取消合約每年慳一次價值，唔係一次；刪咗嘅職位只喺保持刪除時先慳到人工。

## 資料來源

- NHS England, reducing agency spend in the NHS. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Digital business case guidance, economic case. <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
