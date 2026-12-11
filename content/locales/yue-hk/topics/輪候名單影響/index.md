# 輪候名單影響

輪候名單影響將節省嘅臨床產能轉化為由輪候名單移走（或者更快通過）嘅病人。將節省嘅小時轉做額外診所時段，直接縮減信託機構嘅輪候名單——係向衞生系統展示騰出產能*用嚟做咩*最具體嘅方式。

## 點解重要

預約治療輪候名單係 NHS 疫後最具代表性嘅挑戰（佢嘅規模係全國政治指標），每間信託機構都有針對佢嘅預約復康計劃。話「慳2,000個護士小時」嘅商業個案好抽象；話「創造4,000個額外預約時段、見到3,800名輪候病人、將專科名單減9%」就係首席營運官可以帶上董事會嘅故事。輪候名單影響係[非釋放現金產能](../釋放現金與非釋放現金節省/)嘅自然*記帳單位*。

## 數學

```
Extra slots        = hours released / slot duration × utilization
Patients seen      = extra slots × (1 − DNA rate)
List reduction     = patients seen − induced new demand
Waiting-time gain  = queueing improvement from higher service rate
                     (for stable queues, cutting the backlog N by ΔN at
                     service rate μ pulls everyone forward ~ΔN/μ)
```

較短等候嘅健康價值：病人喺較低嘅治療前效用狀態少過幾星期——[轉介至治療](../轉介至治療/)嘅 QALY 算術。

## 實例

環境式文書軟件為20名診所護士每人每日慳45分鐘。250日：20 × 0.75 × 250 = 每年3,750小時。

```
Slots (30 min, 85% usable) = 3,750 / 0.5 × 0.85 = 6,375 slots
Patients seen (7% DNA)     = 6,375 × 0.93       ≈ 5,929/year
```

對一個12,000名病人名單、每年24,000個匹配需求預約產能嘅專科，約5,900個額外預約令平均等候減約四分之一——唔使請人就令信託機構實質邁向18星期標準。按每次約£160計劃價值，活動值約每年£949,000（見[全國收費表與單位成本](../全國收費表與單位成本/)）——但要先呈現*輪候名單*框架；系統就係按佢管理。

## 同軟件工程嘅關係

輪候名單就係積壓，積壓消化經濟學雙向可轉移。由衞生到軟件：積壓減少按*用戶*等價值幾耐估值，唔係按結咗幾多項（每個排隊項嘅[延誤成本](../延誤成本/)）。由軟件到衞生：Little 定律話只有服務率超過到達率名單先會縮——產能增益被轉介上升吸收就等候不變，所以到達量亦要建模。兩個領域都應該按嚴重度加權價值排序（臨床緊急類別 ↔ [嚴重度修正](../qaly-缺口與嚴重度修正/)），唔係先到先得。

## 常見陷阱

- **時段 ≠ 病人**：忘記爽約率同釋放時間入面用唔到嘅碎片。
- **誘發需求**：看得見嘅額外產能吸引轉介；淨名單影響細過毛影響。
- **聲稱現金**：輪候名單影響係產能價值；現金聲稱（避免外判積壓工作）係另一行——見[可避免嘅外判成本](../可避免嘅外判成本/)。

## 資料來源

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
