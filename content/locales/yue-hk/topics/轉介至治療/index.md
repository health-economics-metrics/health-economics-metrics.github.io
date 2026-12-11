# 轉介至治療（RTT）

轉介至治療係由家庭醫生轉介到開始顧問醫生主導治療所經過嘅時間。《NHS 憲章》定下標準：**92%病人應該喺18星期內開始治療**。RTT 係英格蘭 NHS 政治上最受注目嘅單一營運指標。

## 點解重要

未達 RTT 目標嘅信託機構面對規管審查、介入同聲譽損害；全國輪候名單係頭版數字。病人每多等一星期就係失去健康（喺較差健康狀態下等——見下面 QALY 數學），通常亦增加成本（病情惡化；見[及早介入](../及早介入/)）。喺轉介至治療路徑任何位慳時間嘅軟件——分流、診斷周轉、診所產能、排期——都直接減輕未達標嘅營運同財務後果，所以 RTT 影響喺 NHS 數碼商業個案係一等效益行。

## 數學

```
RTT performance = patients treated within 18 weeks / total treated × 100
Waiting-time health cost per patient = wait duration × (utility_treated − utility_waiting)

Pathway view: RTT = Σ stage durations (referral triage → first appointment →
diagnostics → decision → treatment) — improve the longest queue, not the
busiest stage (see flow-metrics.md).
```

## 實例

一個專科每年治療5,000名路徑病人；平均等候24星期；等候效用0.68對治療後0.80。

數碼分流加直接送檢程序移除5星期純排隊：

```
QALY gain = 5,000 × (5/52) × (0.80 − 0.68) = 57.7 QALYs/year
Monetized at £20,000–£30,000/QALY (see willingness-to-pay-thresholds.md):
  ≈ £1.15M–£1.73M/year of health value
```

——再加信託機構由違反轉為達到18星期標準，呢個管治價值冇任何試算表可以完全捕捉。

## 同軟件工程嘅關係

RTT 係**多階段隊列上嘅前置時間指標**——醫院版嘅由提交到上線前置時間（見 [DORA 指標](../dora-指標/)）。改善方法一樣：為每個階段埋點，搵出日曆時間積聚喺邊（幾乎永遠係交接同隊列，唔係臨床工作），移除等候狀態。典型軟件勝利：將轉介喺幾個鐘內分流（而唔係每週批次）嘅電子分流、以推送診斷結果代替跟進預約、自動化直接送檢準則。用以 QALY／星期為單位嘅[延誤成本](../延誤成本/)為改善估值。

## 常見陷阱

- **改善唔係約束嘅階段**——削減首次預約等候但診斷隊列增長，只係搬個池。
- **出古惑**：重置路徑同暫停時鐘可以改善報告 RTT 而冇早啲治療任何人；要審計底層分佈。
- 幾個改變同時落地時**為一個工具聲稱成個路徑改善**——歸因需要對照。

## 資料來源

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
