# 技術債

技術債係代碼庫入面過去權宜決定隱含嘅未來成本：欠嘅補救工作（**本金**）同佢對交付持續嘅拖慢（**利息**）。SQALE 之類量化方法將佢由比喻變成有價負債。

## 點解重要

未量化，技術債係怨言；量化咗，就係商業個案。業界基準（CAST Appmarq，1,400個應用 / 5.5億 LOC）：歷史上 ≈ **每行代碼 $3.61 技術債本金**，典型代碼庫債務比率為重建成本15至20%，而常用健康線係≤5%（SonarQube 嘅「A」級）。衞生經濟框架啱到恰恰好：債係*慢性病*——唔治就惡化，「利息」以更慢交付同更高缺陷率複利增長，補救同功能工作爭產能，正如預防同治療爭。

## 數學

```
SQALE principal   = Σ over violations (remediation time) × developer cost rate
Technical debt ratio (TDR) = remediation cost / redevelopment cost × 100
                    (SonarQube grades: A ≤ 5%, B ≤ 10%, C ≤ 20%, D ≤ 50%)

Interest (the number that justifies paydown):
  interest/year = Δ delivery velocity × value per unit velocity
                + Δ defect rate × cost per defect
Paydown case  = PV(interest avoided over horizon) − remediation cost
                (discounted — see discounting-and-time-preference.md)
```

本金講負債；**利息**做投資理據。俾£500k本金嚟避免每年£40k利息係差交易；避免每年£400k就極好。

## 實例

一個40萬 LOC 臨床紀錄整合層：SQALE 本金3,800小時 × £75 = **£285k**；TDR ≈ 12%（C 級）。量到嘅利息：掂呢層嘅團隊週期時間比資產基線長40%、改動失敗率兩倍。呢層每年吸6,000開發小時：

```
Interest ≈ 6,000 × 0.40 × £75      = £180,000/year (velocity drag)
         + 12 extra failures × £8,000 = £96,000/year (rework/incidents)
         ≈ £276,000/year

Remediate the worst 30% of principal (£85k) targeting hotspots → modelled
interest reduction 60%: saves ~£166k/year. Payback ≈ 6 months.
```

熱點瞄準好重要：債息集中喺改動頻率 × 債密度最高嘅地方——補救好少掂嘅債乜都買唔到，好似治一個永遠唔會惡化嘅病況（[預防經濟學](../預防經濟學/)）。

## 同軟件工程嘅關係

升級技術債論證嘅衞生經濟進口：將資產組合表達成**負擔清單**（[DALY](../傷殘調整生命年/) 式——失去嘅健康工程年喺邊？）；老實用惡化數學論證還債（通常成本效益好，唔係慳成本）；按[嚴重度缺口](../qaly-缺口與嚴重度修正/)加權最差系統嘅補救；大型補救建議附上通過[避免嘅下游成本](../避免嘅下游成本/)規則嘅抵銷分析——機率加權、貼現、只計一次。

## 常見陷阱

- **淨報本金**：一個嚇人大數字冇利息估計，乜都證明唔到。
- **照字面信工具產生嘅債數字**：SQALE 數規則違反；漏咗架構債（貴嗰種）又數瑣事。
- **零債烏托邦**：最佳債務水平唔係零——債係槓桿；問題係利率。
- **「重寫可以全部避免」**：重寫建議要過同一抵銷規則——反事實成本、機率、貼現。

## 資料來源

- CAST, technical debt estimation. <https://www.castsoftware.com/glossary/technical-debt-estimation>
- Letouzey J-L, "The SQALE method for evaluating Technical Debt." <https://www.researchgate.net/publication/239763591_The_SQALE_method_for_evaluating_Technical_Debt>
