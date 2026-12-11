# 投資回報率（ROI）

ROI 係淨增益對投入金錢嘅比率。佢係工程同財務本身共享嘅指標——衞生經濟學加上令 ROI 聲稱經得起審查嘅紀律：聲明角度、對照、時間範圍同效益類別。

## 點解重要

ROI 係預算持有人嘅通用語言，公共衞生亦用：標誌性嘅 Masters 等人綜述發現公共衞生干預嘅**中位 ROI 係14.3:1**（每£1為更廣經濟同衞生系統帶回約£14）——呢個數字廣泛用嚟爭取預防開支。但嗰個14:1係*社會、長範圍*數字；醫院 CFO 嘅 ROI 係付款方角度、1至3年。大部分 ROI 之爭其實係未聲明角度之爭。

## 數學

```
ROI = (Benefits − Costs) / Costs      (often × 100%)

Payback period = Costs / annual net benefit
```

一個 ROI 聲稱冇四項聲明就唔夠明確：

1. **角度**——計邊個嘅效益？（見[分析角度](../分析角度/)）
2. **對照**——同咩替代方案比？（見[機會成本](../機會成本/)）
3. **時間範圍**——幾長期間，有冇[貼現](../貼現與時間偏好/)？
4. **效益類別**——釋放現金、產能定質性？（見[釋放現金與非釋放現金](../釋放現金與非釋放現金節省/)）

## 實例

電子編更系統，3年成本£500,000。

```
Cash-releasing:  agency shift reduction        £450,000
Capacity:        ward-manager admin time freed £600,000 (valued, not banked)
Qualitative:     staff satisfaction, safety    not monetized

Strict financial ROI  = (450,000 − 500,000)/500,000 = −10%
Economic ROI          = (1,050,000 − 500,000)/500,000 = +110%
```

兩個數字都係真。向只入得到£450k嘅 CFO 報「+110% ROI」嘅供應商會失去信任；兩個都列出、標清楚，就贏得信任。兩年後財務審計效益時，同一分拆亦保護內部倡議者。

## 同軟件工程嘅關係

每份工具建議都有一版 ROI；幾乎冇一份聲明四個參數。最常見嘅失敗係混合類別：將產能增益（開發者分鐘）當財務回報呈現。將 AI／平台 ROI 結構成上面實例咁——現金行、產能行、質性行——再對軟數字加[敏感度分析](../敏感度分析/)。AI ROI 嘅 P&amp;L 現實檢查，見 [AI 投資回報](../ai-投資回報/)。

## 常見陷阱

- **角度漂白**：向12個月範圍嘅預算持有人引用十年社會效益。
- **毛當淨**：£200萬開支「回報£3M」係50% ROI，唔係300%。
- **追求比率最大化**：微小分母喺瑣碎投資上產生驚人 ROI；按 NPV 或[淨金錢效益](../淨金錢效益/)排列組合，ROI 只作篩選。
- **冇效益審計**：冇[效益實現](../效益實現/)追蹤嘅預測 ROI 係承諾，唔係結果。

## 資料來源

- Masters R, et al. "Return on investment of public health interventions: a systematic review." J Epidemiol Community Health 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
- HM Treasury Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
