# 員工挽留

員工挽留經濟學量化人手流失對衞生系統嘅成本——招聘、入職、空缺頂替——因此亦量化減少行政倦怠嘅軟件值幾多。重複行政數據工作造成嘅倦怠係 NHS 人手流失同病假嘅主要推手。

## 點解重要

當一名臨床人員離職，信託機構俾三次錢：招聘替代者（廣告、中介費、面試）、入職培訓（幾個月生產力降低、督導），同期間頂替空缺——通常用中介或臨時人手，成本係 Agenda for Change 正職費率嘅2至3倍（見[可避免嘅外判成本](../可避免嘅外判成本/)同[硬性釋放現金節省](../硬性釋放現金節省/)）。因為流失成本係真金白銀，挽留改善係少數財務總監可以入帳嘅人手效益。行政摩擦一直係臨床倦怠最常引述嘅推手之一，令佢成為軟件可以解決嘅成本。

## 數學

```
Cost per leaver = recruitment cost + onboarding/productivity-ramp cost
                + vacancy cover premium × vacancy duration

Annual turnover cost = headcount × turnover rate × cost per leaver

Value of software  = headcount × Δturnover rate × cost per leaver
                   + sickness-absence reduction × cover cost/day
```

因果鏈有兩個估計環節——軟件 → 倦怠／摩擦，同倦怠 → 流失——所以兩個都要有證據（前後員工問卷；已發表嘅倦怠流失關聯），聲稱嘅 Δ 要保守。

## 實例

一間信託機構僱用1,200名護士；每年流失率11%。每名離職者成本：

```
Recruitment ≈ £4,500;  onboarding/ramp ≈ £6,000
Vacancy cover: 4 months × 0.6 WTE covered by agency premium ≈ £8,000
Total ≈ £18,500 per leaver
Baseline turnover cost = 1,200 × 0.11 × 18,500 ≈ £2.44M/year
```

紀錄負擔軟件（自動填寫評估、單一登入、口述）合理地將流失率減1個百分點：

```
Value = 1,200 × 0.01 × 18,500 = £222,000/year cash-relevant
```

有員工問卷摩擦分數支持嘅1點聲稱可信；4點就唔可信。對流失變化跑[龍捲風圖](../敏感度分析/)：佢主導模型入面所有嘢。

## 同軟件工程嘅關係

工程挽留數學一樣，但紀錄更差：替換一名資深工程師成本係6至12個月全成本人工（招聘、上手、流失嘅脈絡），所以一個200人機構15%流失率每年喺人手更替燒幾百萬。開發者體驗投資（[SPACE 同 DevEx](../space-同-devex/)）就係護士紀錄負擔紓緩嘅直接類比——亦應該同樣論證：量度過嘅摩擦分數、對流失嘅適度效果聲稱、用自己財務數據嘅每名離職者成本。衞生經濟學值得抄嘅紀律係*老實計離職者成本*，而唔係爭拗人哋係咪「真係」因工具而走。

## 常見陷阱

- **將所有流失變動歸因於你嘅干預**——勞動市場令流失郁得遠多過軟件；用對照組或者至少做行業趨勢調整。
- **重複計算**：挽留節省同中介開支節省重疊（空缺頂替*就係*中介開支）；要對帳。
- **忽略滯後**：倦怠推動嘅流失對摩擦改變嘅反應係1至2年，唔係下一季。

## 資料來源

- NHS England, reducing agency spend. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Staff Survey (burnout and intention-to-leave data). <https://www.nhsstaffsurveys.com/>
