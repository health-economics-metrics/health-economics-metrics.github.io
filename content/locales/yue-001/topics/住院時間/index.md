# 住院時間（LOS）

住院時間係由入院到出院嘅日數——住院護理嘅核心流動效率指標。英國急症平均約4至5日；每多一日都消耗一張稀缺病床，亦令病人暴露喺醫院感染風險。

## 點解重要

LOS 推動急症醫院經濟學幾乎所有嘢：病床產能、預約手術吞吐、急症流動、人手。大規模下平均 LOS 就算減零點幾日都釋放巨大產能（見[節省嘅病床日](../節省嘅病床日/)）。LOS 亦係雙向嘅質素訊號——太長暗示流程失效（診斷延誤、出院文件、社會照顧等候）；太短可能代表過早出院，之後以[再入院](../再入院率/)出現。

## 數學

```
LOS (per spell)  = discharge date − admission date
Average LOS      = occupied bed days / discharges (report mean AND median;
                   LOS is heavily right-skewed by long-stay outliers)

Comparisons require case-mix adjustment (age, diagnosis, acuity),
or you are measuring who the hospital admits, not how it performs.
```

Little 定律連接流動變數：`佔用病床 = 入院率 × 平均 LOS`——同一條定律亦管軟件隊列（見[流動指標](../流動指標/)）。

## 實例

一間信託機構每日收40名急症內科病人，平均 LOS 6.0日：長期佔用240張床（40 × 6）。出院協調軟件（任務追蹤、藥房出院帶藥自動化、交通預約）將住院嘅非臨床尾段平均縮短0.4日。

```
Beds needed = 40 × 5.6 = 224 → 16 beds freed continuously
            = 16 × 365 = 5,840 bed days/year
```

按[節省嘅病床日](../節省嘅病床日/)嘅機制（回填／關閉／閒置）為5,840個病床日估值。留意郁咗嘅嘢：唔係醫學，係*等候*——病人醫學上已經適合出院；系統仲喺度做文件。呢個係排隊問題，而軟件擅長排隊問題。

## 同軟件工程嘅關係

LOS 係醫院嘅週期時間，改善劇本同交付流動工作一樣：為每個階段埋點（入院 → 治療 → 醫學上適合 → 實際出院），搵出時間積聚喺邊（係交接位），移除等候狀態而唔係加產能。「醫學上適合出院但仍佔住床」嘅群體就係醫院版嘅「已批准但未合併嘅 PR」。直接嘅軟件機會：出院任務編排、診斷周轉、出院藥物電子處方、社會照顧轉介整合。

## 常見陷阱

- **淨係報平均值**——離群值主導；平均下跌可以掩蓋長住尾部增長。
- 前後聲稱**冇病例組合調整**：入院門檻有季節同長期變化。
- **以再入院形式重現嘅 LOS 縮短**——LOS 聲稱一定要配30日再入院數據。

## 資料來源

- OECD, length of hospital stay indicator. <https://www.oecd.org/en/data/indicators/length-of-hospital-stay.html>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
