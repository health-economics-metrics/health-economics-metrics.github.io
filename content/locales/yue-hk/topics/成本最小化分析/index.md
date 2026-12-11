# 成本最小化分析（CMA）

CMA 只比較成本，揀最平嘅方案——*只有*當替代方案嘅結果已被證明等效時先合理。

## 點解重要

CMA 係最簡單亦最常被濫用嘅分析。等效聲稱承擔晒所有重量：如果結果真係冇分別（生物類似藥對原廠藥；兩個供應商提供達到同一規格嘅同一服務），咁成本就係唯一問題，CMA 正確。嚴謹性在於*先證明*等效——通常經預設界限嘅非劣效研究——而呢步正正係買家通常跳過嘅。

## 數學

```
Given evidence that Effect_A ≈ Effect_B (within a pre-specified margin δ):
Choose min(Cost_A, Cost_B)

Costs measured from the same perspective, over the same horizon,
including switching/transition costs.
```

如果拎唔出等效證據，CMA 就無效——改用 [CEA](../成本效果分析/)/[CUA](../成本效用分析/)。

## 實例

一間信託機構喺兩個視像診症平台之間揀。3個月平行試點顯示完成率94.1%對93.8%，病人滿意度4.4對4.4——差異喺預先同意嘅 δ 2個百分點之內。結果：等效。3年成本：

```
                     Platform A     Platform B
Licences             £360,000       £210,000
Integration          £80,000        £150,000
Training/support     £60,000        £90,000
Total                £500,000       £450,000
```

平台 B 贏£50,000——*包括*佢較高嘅整合成本。冇試點，等效聲稱就只靠供應商小冊子，而1個百分點嘅完成率差距（≈ 每年幾千次失敗診症）會令£50,000相形見絀。

## 同軟件工程嘅關係

CMA 係商品化採購嘅正式形狀：兩個 CI 供應商達到相同 SLO、兩個耐久度規格一樣嘅物件儲存。衞生經濟學教訓係*次序*：先證明等效（按你嘅工作負載做基準測試、按 SLO 試點，界限預先同意），再比較包括遷移嘅總成本。冇第一步就話「佢哋差唔多，B 平啲」，就係機構點樣買咗平10%、差40%嘅工具。推論：當供應商講價錢，要佢哋確認等效——另一方向亦有約束力。

## 常見陷阱

- **假設等效**——定義性罪過；冇差異證據唔係等效證據（統計力不足嘅試點可以免費「顯示」等效）。
- **漏咗轉換成本**——遷移、再培訓同並行運作應該計入成本面。
- **喺錯誤結果上等效**：喺量到嘅指標等效，喺重要嘅指標（無障礙、尾延遲、數據出口費）唔同。

## 資料來源

- York Health Economics Consortium glossary: cost-minimization analysis. <https://yhec.co.uk/glossary/cost-minimisation-analysis/>
- Briggs AH, O'Brien BJ. "The death of cost-minimization analysis?" Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11288052/>
