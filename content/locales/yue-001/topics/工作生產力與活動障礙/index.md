# 工作生產力與活動障礙（WPAI）

WPAI 係一份經驗證嘅自填問卷（Reilly、Zbrozek、Dasbach，1993），量度健康問題對有薪工作同日常活動影響幾多，通常以過去7日計。佢將損失分為*缺勤*——字面上錯過嘅工作時間——同*假性出勤*（presenteeism，人喺公司但生產力下降），而後者通常係較大、較隱藏嘅成本部分。

## 點解重要

簡單數病假日數只睇到缺勤。一個從來唔請假、但因慢性病以60%產能工作嘅臨床人員或知識工作者，喺缺勤紀錄上貢獻係零，但仍然產生大而實在嘅生產力損失——WPAI 就係專門為揭露呢個隱形成本而設計。因為佢係經驗證工具而唔係自製問卷，佢嘅分數可以喺[病人自述結果](../病人自述結果/)證據組合同疾病成本研究使用，審核者唔使重新驗證量度。作為自填工具，佢本身就係一種 PROM，主要分別係焦點喺工作同活動，而唔係症狀或生活質素。

## 數學

```
Absenteeism % = hours_missed_due_to_health / (hours_missed_due_to_health + hours_worked) × 100

Presenteeism %  = self-rated 0–10 impairment while working, × 10
                  (elicited directly via questionnaire, not derived here)

Overall Work Impairment % =
    Absenteeism% + (1 − Absenteeism%/100) × Presenteeism%
    (combines the two so the total can never exceed 100%)

Productivity cost = Overall Work Impairment% / 100 × period_earnings
```

整體障礙公式刻意唔係簡單相加：直接加兩個百分比可能超過100%，所以假性出勤只套用喺*剩低*（非缺勤）嘅工作時間部分。

## 實例

一名偏頭痛僱員報稱原定每週工作40小時，但錯過其中4小時：

```
hours_missed = 4, hours_worked = 36
Absenteeism% = 4 / (4 + 36) × 100 = 10%
```

佢哋另外喺 WPAI 問卷自評工作時生產力受影響程度為10分之3，即 `Presenteeism% = 30%`（呢步係原始問卷答案，唔係由其他數字推出）：

```
Overall Work Impairment% = 10 + (1 − 10/100) × 30
                          = 10 + 0.9 × 30
                          = 10 + 27
                          = 37%
```

喺一個5日工作週賺£800（每日£160）：

```
Productivity cost = 37/100 × 800 = £296
```

留意天真嘅病假計數只會記低錯過嘅4小時（10%）——一計埋假性出勤部分，真正障礙差唔多三倍。

## 同軟件工程嘅關係

呢個直接對應工程團隊健康指標：

- **缺勤**係病假同年假——睇得見、已經追緊，係容易嗰部分。
- **假性出勤**係倦怠或者切換工作超載嘅工程師，每個 stand-up 都喺度但產能打折——通常係較大、較隱藏嘅成本，人手或出勤數據睇唔到。佢反而會表現為 [DORA](../dora-指標/) 同[流動指標](../流動指標/)嘅吞吐量下降，或者令人困擾嘅[技術債](../技術債/)解決得慢，而技術債嘅「利息」又進一步加劇障礙。
- 工程教訓同臨床一樣：淨係量缺勤就叫「生產力損失」，會系統性低估真正成本，因為漏咗所有在場但受損嘅人。

## 常見陷阱

- **自述回憶偏差。** 7日回憶窗口同任何回顧式自述一樣有報告失真。
- **當0至10假性出勤量表係真正物理量度。** 佢係序數、由自評引出，唔係經驗證嘅物理量——將佢上面嘅差距當嚴格線性或等距係建模方便，唔係經驗證嘅物理事實。
- **跨 WPAI 版本合併分數。** WPAI 有幾個針對病況嘅版本——WPAI:GH（一般健康）、WPAI:SHP（特定健康問題）同疾病專用版——未確認係同一工具版本之前，唔好合併或比較唔同版本分數。

## 資料來源

- Reilly MC, Zbrozek AS, Dasbach EJ. "The validity and reproducibility of a work productivity and activity impairment instrument." PharmacoEconomics 1993;4(5):353-65.
- WPAI instrument documentation, Reilly Associates — the official scoring reference. <https://www.reillyassociates.net/>
