# 啟用與採用

啟用率係註冊者中達到首次有意義價值（「啊哈」行動——首次記錄讀數、完成首堂）嘅比例。採用係人口版：*合資格*人口中實際採用嘅比例。合起嚟係價值漏斗嘅前門：獲客 → 採用 → 啟用 → [留存](../留存與流失/) → 結果。

## 點解重要

未啟用嘅用戶純粹係成本：獲客開支、開戶、支援面——零臨床價值。基準顯示醫療軟件啟用*低過*跨行業平均（一組 SaaS 基準中新用戶啟用約24%對約37%；入門清單完成約20%），反映較重嘅入門（身分、同意、臨床安全）。採用帶住人口利害：喺 [RE-AIM 框架](../覆蓋面與公平/)下，公共衞生影響 ≈ 覆蓋 × 效能——一個被3%合資格人口採用嘅超好應用程式，只郁到3%份量嘅人口指針。對處方數碼治療，採用關卡喺全國數據可見：**德國 DiGA 處方約81%啟用**——每五個處方同俾咗錢嘅治療有一個從未開始（見 [DiGA 快速通道](../德國-diga-快速通道/)）。

## 數學

```
Activation rate = users completing key action within window / sign-ups × 100
Uptake rate     = adopters / eligible population × 100
DTx fill rate   = activated prescription codes / issued prescriptions × 100

Funnel value model:
  eligible × uptake × activation × retention-weighted benefit = population value
  — four multiplications; improving the smallest factor usually
  dominates (theory-of-constraints for funnels)
```

## 實例

一個委託機構向80,000名合資格居民提供糖尿病預防應用程式：

```
Invited → registered:  80,000 → 12,000  (uptake 15%)
Registered → activated (first session + goal set, 7 days): 12,000 → 5,400 (45%)
Activated → completed 6-month programme: 5,400 → 1,600 (30%)

Programme effect (trial, completers): 0.03 QALYs + £180 avoided costs
Population value = 1,600 × (0.03 × £20,000 + £180) ≈ £1.25M
Per-eligible-person value = £15.6 — versus £780 if every eligible person completed.

Where to invest? Doubling uptake (15→30%) doubles value; raising
activation 45→65% adds ~44%; both beat further polishing the programme
content the 1,600 already complete.
```

## 同軟件工程嘅關係

啟用係漏斗中工程最易處理嘅階段：身分驗證摩擦、同意流程、空白狀態設計同首次價值時間係代碼，唔係政策（基準數據醫療首次價值時間中位約1日7小時——每個鐘都係流失暴露）。採用係分發系統問題：整合入轉介路徑（處方時刻）、家庭醫生背書嘅邀請（信任轉移），同無障礙（語言、數碼技能——見[覆蓋面與公平](../覆蓋面與公平/)）。上面漏斗價值模型係兩者嘅商業個案產生器：乘晒因子、搵出約束、按佢釋放嘅人口價值為修復定價。

## 常見陷阱

- **啟用定義做方便嘅嘢**（電郵驗證）而唔係臨床意義（首個治療行動）——指標通脹、斷開價值鏈。
- **採用分母遊戲**：「到訪網站者中」對真正合資格人口——委託機構在乎後者。
- **選擇效應**：易啟用用戶係病最輕、最唔貧困嘅；漏斗改善可以喺改善平均值時擴闊公平差距。

## 資料來源

- Activation benchmarks (healthcare SaaS). <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
- DiGA activation data, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- RE-AIM framework. <https://re-aim.org/>
