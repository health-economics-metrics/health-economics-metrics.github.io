# 統計生命價值（VSL）

統計生命價值（VSL）——英國叫「防止死亡價值」（VPF）——係一個*群體*為減低一宗統計死亡風險集體願意俾嘅金額，由工資風險權衡研究（工人做風險較高嘅工要多幾多人工）同陳述偏好調查得出。佢唔係任何特定個人生命嘅價格；佢係群體風險構念，而建造減低風險系統——分流算法、救護車調度、安全監察——嘅軟件工程師需要知道佢來自同[支付意願門檻](../支付意願門檻/)唔同嘅理論傳統。

## 點解重要

VSL/VPF 係規管成本效益分析入面將死亡風險減低貨幣化嘅標準工具：交通安全、環境規管同部分公共衞生干預都用佢做商業個案。英國財政部 Green Book 公布由英國勞動市場同調查證據得出嘅 VPF 數字，運輸部直接喺道路安全評估使用。呢個同 QALY × 支付意願門檻方法係真正唔同嘅估值傳統：門檻法用衞生*預算*而家喺邊際上產出嘅嘢為健康增益估值，而 VSL/VPF 用勞動市場或調查入面人顯示願意俾嘅嘢為風險減低估值。兩個框架唔一定可以調和，同一個案用晒兩個而唔承認呢點，係常見嘅分析錯誤。

## 數學

```
Deaths averted = population × risk_reduction_per_person
  (risk_reduction_per_person is a probability, e.g. 0.000001 = 1-in-a-million
   reduction in annual mortality risk)

Monetized mortality benefit = deaths_averted × value_of_prevented_fatality
```

## 實例

一個80萬人嘅地區受益於一項道路安全數碼調度／分流干預，每人每年死亡風險減低百萬分之一（0.000001）：

```
Deaths averted = 800,000 × 0.000001 = 0.8
```

用英國嘅防止死亡價值£2,180,000（財政部／運輸部數字，2023/24價格——Green Book 每年更新，喺實際分析引用前要重新核實）：

```
Monetized mortality benefit = 0.8 × £2,180,000 = £1,744,000/year
```

每年接近£175萬嘅貨幣化死亡效益，而風險減低幅度係大部分受影響人口個別永遠唔會察覺到嘅。

## 同軟件工程嘅關係

安全關鍵嘅軟件團隊——醫療器材韌體、自動駕駛軟件、工業控制系統——喺為安全投資建成本效益個案時面對一模一樣嘅定價問題：失效罕見、嚴重、分散喺大量用戶身上時，點為「防止一次災難性失效」定價？VSL/VPF 係一個幾十年歷史、公開記錄嘅現實先例，為罕見、嚴重、群體層面嘅風險減低標上數字——同為對抗罕見災難性中斷嘅 SRE 投資定價係同一形狀嘅論證，只係結果係死亡而唔係停機。

## 常見陷阱

- **當 VSL 係「一個特定生命嘅價格」**：唔係。VSL/VPF 係由好多人嘅風險減低權衡推出嘅群體統計構念，唔係任何特定人嘅生死估值。
- **同以 QALY 為本嘅淨金錢效益計算重複計**：同一個案同時用 VSL/VPF 數字同另一個 QALY × 門檻計算而冇調和，會靜靜雞重複計算同一批避免死亡嘅價值。每個個案揀一個框架。
- **唔作調整就跨情境移植 VSL 估計**：由一國勞動市場或者在職年齡工資風險數據得出嘅 VSL，不加調整套用到唔同收入情境或者唔同群體（兒童、退休人士），係長期存在、確實有爭議嘅方法學問題——唔係已經解決嘅問題。

## 資料來源

- HM Treasury, The Green Book: Central Government Guidance on Appraisal and Evaluation — Value of a Prevented Fatality supplementary guidance (2023/24 prices; Green Book values are updated annually). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- US EPA, "Mortality Risk Valuation" (for the US VSL tradition, cited for contrast with the UK VPF figure above). <https://www.epa.gov/environmental-economics/mortality-risk-valuation>
- Viscusi WK, Aldy JE. "The Value of a Statistical Life: A Critical Review of Market Estimates Throughout the World." J Risk Uncertain. 2003;27(1):5-76.
