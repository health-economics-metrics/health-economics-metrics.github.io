# 再入院率

30日再入院率係出院病人中30日內以急症返嚟嘅百分比。佢係衞生系統嘅典型*出院質素*指標——而且帶直接財務懲罰。

## 點解重要

再入院代表第一次出院冇黏住：過早出院、藥物交接失敗、冇跟進、缺少社會支援。付款方明確懲罰佢——美國 Hospital Readmissions Reduction Program 扣減醫院 Medicare 付款最多3%；NHS 歷史上唔為可避免嘅30日急症再入院付款。所以避免再入院係少數對服務提供者*直接*同現金相關（而唔淨係產能）嘅效益類別。

## 數學

```
Readmission rate = emergency readmissions within 30 days / index discharges × 100

Risk-standardized comparisons adjust for case mix; penalty programmes
compare observed vs expected for like hospitals.

Value of avoidance = avoided readmissions × (cost per readmission spell
                     + penalty exposure per readmission)
```

## 實例

一個心臟衰竭出院支援應用程式（症狀追蹤、體重警示、服藥提醒、護士升級處理）：每年2,000次出院，基線再入院率18%，試驗顯示用應用程式後14%。

```
Avoided readmissions = 2,000 × (0.18 − 0.14) = 80/year
Cost per readmission spell ≈ £3,500 → £280,000/year avoided treatment cost
Plus penalty/non-payment exposure on those spells.
App cost: 2,000 × £60 = £120,000/year

Net ≈ +£160,000/year, before any QALY claim for avoided deterioration.
```

要捍衛嘅數字係4個百分點嘅效果：一定要來自有對照嘅比較，因為再入院率隨病例組合同季節擺動。

## 同軟件工程嘅關係

再入院係衞生系統嘅**變更失敗率**（見 [DORA 指標](../dora-指標/)）：「出咗貨」但30日內彈返嚟嘅工作。類比好深——重開嘅 ticket 同回歸事故顯示「出院質素」差（驗證弱、過早結案、缺交接文件）；懲罰式會計（修嘅團隊俾錢而唔係接收團隊）改變行為；兩個領域都學到同一教訓：推高原始吞吐（快啲出院、快啲出貨）而唔投資交接，只係將睇得見嘅隊列變成睇唔見嘅重做。任何慶祝週期時間嘅團隊儀表板都應該有「30日重開率」。

## 常見陷阱

- **靠改標籤出古惑**：再入院被編碼做觀察住院或者新病況；要審計定義。
- **全因對相關原因**：30日全因包括真正無關嘅事件；懲罰通常用全因，正正因為「相關」可以鑽空子。
- **病例組合盲點**：服務病情較重、較窮人群嘅醫院再入院較多，原因唔係任何應用程式可以解決——比較前要風險調整。

## 資料來源

- CMS, Hospital Readmissions Reduction Program. <https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/hospital-readmissions-reduction-program-hrrp>
- NHS Digital, emergency readmissions statistics. <https://digital.nhs.uk/data-and-information/publications/statistical/compendium-emergency-readmissions>
