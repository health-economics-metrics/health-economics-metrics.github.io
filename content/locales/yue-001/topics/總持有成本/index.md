# 總持有成本（TCO）

TCO 係系統整個壽命嘅全部成本：購置或建造、整合、運作、維護、支援、培訓同停用。令人唔舒服嘅基線：**維護佔軟件 TCO 嘅50至80%**——終身成本約四分三喺上線*之後*先嚟。

## 點解重要

衞生科技評估好耐之前學到藥價唔係藥嘅成本——給藥、監察同處理副作用全部屬於模型。淨計建造／授權成本嘅軟件商業個案重犯天真藥價錯誤，系統性低估佢餵入嘅每個 [ICER](../增量成本效果比/) 同[預算影響](../預算影響分析/)嘅成本面。對 NHS 採購，TCO 紀律令數碼產品嘅成本效益聲稱老實——亦係平相嘅選項落敗嘅地方。

## 數學

```
TCO = initial cost (build/licence + integration + data migration + training)
    + Σ_t [operations + maintenance + support + infrastructure + upgrades
           + compliance/assurance]_t / (1 + r)^t
    + decommissioning cost (exit, data extraction, parallel running)

Horizon: 3–5 years commercial, system-lifetime for clinical infrastructure
r: 3.5% public sector (Green Book), 8–12% commercial
Benchmarks: annual maintenance ≈ 15–20% of build cost; ~78% of lifetime
TCO post-launch; ignore decommissioning and vendor lock-in prices itself.
```

## 實例

電子觀察系統兩個選項，5年範圍：

```
                        Vendor SaaS     In-house build
Year 0 (licence/build)  £250,000        £900,000
Integration + training  £180,000        £150,000
Annual run (yrs 1–5)    £120,000/yr     £190,000/yr  (hosting + 1.5 FTE maint.)
Exit/decommission       £60,000         £30,000

Undiscounted TCO        £1,090,000      £2,030,000
```

自建選項嘅工程估計（£900k）只係佢真 TCO 嘅44%——而建造估計本身通常超支30至40%（見[自建定外購](../自建定外購/)）。除非內部方案交付實質唔同嘅*結果*，否則適用[成本最小化](../成本最小化分析/)邏輯，SaaS 贏約£940k。

## 同軟件工程嘅關係

工程師喺主張自建時低估自己行業嘅維護數據：每年建造成本15至20%嘅維護規則，即係每個£1M系統靜靜雞承諾每年£150k至£200k嘅未來產能——呢筆負債應該同[技術債](../技術債/)放喺同一張心理資產負債表。TCO 亦係本庫每個指標嘅成本一半：每部署成本、[雲端單位經濟學](../雲端單位經濟學/)，同 HTA 對藥物贊助者強制嘅分母紀律。當你產品價格受質疑，包括現任方真實運作成本嘅 TCO 比較通常係最強嘅重新框架。上面咁嘅多年 TCO 數字係好多成本行項目隨時間嘅總和——當模型要精確到仙對得上，點解嗰個總和要用精確十進制而唔係浮點，見[貨幣安全嘅成本匯總](../貨幣安全嘅成本匯總/)；將 TCO 總額分去成本中心而唔漏仙，見[精確到分嘅成本分攤](../精確到分嘅成本分攤/)。

## 常見陷阱

- **上線成本錨定**：按第0年成本比較，而第3年排名反轉。
- **免費內部勞力謬誤**：內部維護當零成本因為「團隊本身已經出糧」——見[機會成本](../機會成本/)。
- **忽略離場成本**：數據出口費、合約終止同並行運作，就係「平」SaaS 變貴嘅地方。
- **範圍唔一致**：3年 SaaS TCO 同10年建造攤銷比（見[時間範圍](../時間範圍/)）。

## 資料來源

- IBM, total cost of ownership. <https://www.ibm.com/think/topics/total-cost-of-ownership>
- Software maintenance cost benchmarks. <https://pegotec.net/software-maintenance-cost-percentage-2026-industry-benchmarks/>
