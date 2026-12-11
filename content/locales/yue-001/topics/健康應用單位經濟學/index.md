# 健康應用單位經濟學

消費健康產品嘅商業算術：獲客成本（CAC）、終身價值（LTV）、每用戶平均收入（ARPU）、每會員每月（PMPM）定價，同僱主市場嘅 **ROI 同 VOI**（投資價值）分別。

## 點解重要

健康應用面對結構擠壓：獲客貴（受規管聲稱、信任障礙、合規成本），而留存係任何軟件垂直中最差（30日內約90%放棄——見[留存與流失](../留存與流失/)）。所以標準可行性測試——**LTV:CAC ≥ 3:1**——喺消費健康極難，亦係點解行業向 B2B2C 模式遷移：僱主、保險公司同衞生系統為人口俾 PMPM，買家唔係嗰個流失嘅個人。

## 數學

```
CAC   = sales + marketing spend / new paying customers
ARPU  = revenue / active users (per period)
LTV   = ARPU × average lifetime  =  ARPU / churn rate
Viability: LTV : CAC ≥ 3, payback period ≤ 12–18 months

Effective CAC per retained user = CAC / retention(t)
  — at 4% D30 retention, £5 per install = £125 per 30-day-retained user

PMPM revenue = rate × enrolled members × months
  vendor margin = PMPM − cost-to-serve per member per month
  — engagement flips sign: under B2C subscriptions engagement drives
    revenue; under PMPM, engaged members COST more to serve than
    dormant ones, and outcomes contracts flip it back again
```

## 實例

一個 B2C 睡眠應用：每月£6.99、月流失18%、混合 CAC £38。

```
LTV = 6.99 / 0.18 ≈ £38.8 → LTV:CAC ≈ 1.0 — non-viable

Pivot to employer PMPM: £1.20 PMPM × 40,000 covered lives = £48k/month
Cost-to-serve: infrastructure £0.15 + support £0.10 + content £0.05
  per member ≈ £0.30 → margin ~75%, sales cycle long but churn is
  contract-level (annual), not user-level (daily)

The employer's question shifts the metric: hard-dollar ROI (reduced
claims, absenteeism) is rarely demonstrable for wellness products —
the industry answer is VOI: productivity, recruitment appeal,
engagement — which is honest only when labelled as VOI, not dressed
as ROI (see return-on-investment.md and social-return-on-investment.md).
```

## 同軟件工程嘅關係

工程選擇定比率兩邊：**服務成本**係架構（[雲端單位經濟學](../雲端單位經濟學/)——PMPM 利潤生死取決於每會員基建成本），**LTV** 係留存工程（每個流失點係算術收入——[留存](../留存與流失/)文件嘅 QALY 數學有一模一樣嘅收入雙胞胎）。特別對健康產品，單位經濟儀表板應該喺 LTV 同 CAC 旁邊有第三行：**每名獲得用戶嘅健康價值**（留存加權 QALY × 門檻）——因為付款方同 DiGA 式市場越嚟越按佢定價，亦因為商業同臨床單位經濟分歧嘅產品（賺錢但健康惰性，或者有效但冇得資助）需要知道佢有邊個問題。

## 常見陷阱

- **由早期隊列流失計 LTV**：流失向下穩定；但亦有倖存者偏差——早期採用者留存好過擴大受眾。用隊列成熟數據。
- **跨渠道混合 CAC**：付費社交 CAC 同臨床轉介 CAC 差10倍，留存輪廓相反——分段，否則俾誤導。
- **冇使用上限嘅 PMPM**：異常投入會員可以反轉利潤；建模分佈而唔係平均。
- **向 CFO 將 VOI 當 ROI** 呈現——僱主健康行業花十年掙返嚟嘅公信力失敗。

## 資料來源

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
