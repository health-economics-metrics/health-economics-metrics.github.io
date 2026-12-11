# 遙距病人監測經濟學

喺屋企監測病人嘅報銷同成本抵銷經濟：美國有界定嘅 CPT 代碼收入疊層；國家衞生服務就係避免入院同虛擬病房經濟，直至完全**居家住院（hospital-at-home）**替代。

## 點解重要

RPM 係器材數據變成可收費醫療嘅地方。美國 Medicare 結構（2025全國平均）異常明確：

```
99453  setup & patient education     ~$19.73  one-time (after 16 days of data)
99454  device supply + transmission  ~$43.03  per 30 days — REQUIRES ≥16 days
                                              of readings in the 30
99457  first 20 min/month management ~$47.87  requires ≥20 logged minutes
99458  each additional 20 min        ~$38.49
```

一個依從病人月疊起嚟約 **$90至130 PMPM**。成本抵銷面，居家住院計劃（CMS Acute Hospital Care at Home 豁免：300+間醫院）顯示每次診治比住院省約$1,800至$3,000，再入院同感染更少——係監察加虛擬護理可以替代系統最昂貴資源（配員病床）嘅最清晰示範。

## 數學

```
RPM revenue (US)  = enrolled × billing-compliant fraction × code stack PMPM
  — the 16-day rule makes wear-time compliance (wearable-validation.md)
    a revenue variable, and the 20-minute rule makes clinical-time
    logging an engineering requirement

NHS-style value   = admissions avoided × marginal admission cost
                  + bed days substituted × (inpatient − virtual-ward day cost)
                  − service cost (devices, platform, monitoring staff)
  (see emergency-attendance-avoidance.md and bed-days-saved.md for the
   attribution and marginal-cost rules)
```

## 實例

一間美國診所招募400名高血壓病人；典型月份70%達到16日門檻；60%記錄到管理分鐘：

```
Monthly revenue ≈ 400 × [0.70 × 43.03 + 0.60 × 47.87] = 400 × 58.84 ≈ $23,500
Annual ≈ $282,000; service cost (devices $12/mo, staff 0.8 FTE) ≈ $180,000
Margin ≈ $100k/year — and note the levers are engineering levers:
raising the 16-day compliance from 70% → 85% adds ~$31k/year
(device comfort, sync reliability, reminder design).
```

NHS 鏡像：一個50床、80%使用率嘅虛擬病房以每日淨省£150替代住院日 ≈ 50 × 0.8 × 365 × 150 ≈ **每年£2.19M** 毛——對住平台、器材同社區護理團隊。

## 同軟件工程嘅關係

RPM 平台係少見嘅產品：**運行時間同同步可靠度直接轉做收入**（一星期同步失敗就令一批人過唔到16日關），審計級時間追蹤（20分鐘規則）係一等功能而唔係事後補。要建：每病人依從儀表板喺仲可以挽回時顯示有風險嘅收費月份；加時間戳、防竄改嘅數據軌跡（付款方審計係常規）；同警報經濟調校——每個警報食監察團隊分鐘，分鐘既係收費單位亦係稀缺資源（[篩查經濟學](../篩查經濟學/)管門檻選擇）。

## 常見陷阱

- **招募 ≠ 收入**：依從比例先係數字；建模佢，唔好假設。
- **將美國代碼移植入 NHS 個案**——國家衞生服務買避免入院，唔買 CPT 疊層；行第二個模型。
- 固定成本仍在時以**平均成本聲稱**入院抵銷（見[邊際成本與平均成本](../邊際成本與平均成本/)）。
- **監察團隊飽和**：警報量隨招募擴大；人手行係大部分模型漏咗嘅約束。

## 資料來源

- RPM CPT codes and 2025 rates. <https://blog.prevounce.com/quick-guide-remote-patient-monitoring-rpm-cpt-codes-to-know>
- CMS hospital-at-home outcomes reporting. <https://www.mcknightshomecare.com/news/hospital-at-home-achieved-cost-savings-among-all-top-diagnosis-groups-cms-reports/>
- Telehealth.HHS.gov, billing for RPM. <https://telehealth.hhs.gov/providers/best-practice-guides/telehealth-and-remote-patient-monitoring/billing-remote-patient>
