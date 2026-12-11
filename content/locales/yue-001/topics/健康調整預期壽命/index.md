# 健康調整預期壽命（HALE）

HALE 係群體層面嘅總結：一個人預期可以*以完全健康*生活幾多年，扣除患病或殘疾嘅年份。全球出生時 HALE 約61.9歲，而預期壽命係73.3歲（WHO，2019年數據）——人類平均最後十年係喺唔完全健康中度過。

## 點解重要

HALE 係國家同全球衞生政策嘅北極星指標——「健康老齡化」目標嘅分子，而佢揭示嘅差距（預期壽命減 HALE）就係預防、早期介入同慢性病管理要收窄嘅負擔。部長級嘅數碼健康策略用 HALE 嚟論證；一組應用程式、篩查服務同監察計劃最終都匯總到呢度。

## 數學

標準計算係 **Sullivan 法**：

```
HALE_age_x = Σ (life-table person-years at each age ≥ x × proportion in full health)
             / survivors at age x

"proportion in full health" = 1 − Σ (prevalence_condition × disability weight)
```

輸入：標準生命表加健康狀態嘅患病率同傷殘權重（來自全球疾病負擔數據）。HALE 同 [DALY](../傷殘調整生命年/) 相關——群體 DALY 負擔同 HALE 差距係同一份失去健康嘅兩個角度。

## 實例

一個全國數碼高血壓計劃：50萬人參加，平均血壓控制改善到足以令中風發生率每年減0.2個百分點。按隊列終生建模，避免嘅中風慳到15,000個傷殘加權年（權重0.32嘅 YLD 加致命中風嘅 YLL）。

```
HALE contribution ≈ 15,000 healthy years / 500,000 people
                  ≈ 0.03 years (≈ 11 days) of HALE per enrolled person
```

11日聽落好少——但喺群體規模，呢個就係國家指標實際點樣郁：部門買嘅係以百萬計嘅微小人均增益。呢個算術亦顯示點解**覆蓋面主導一切**：效果大兩倍但參加人數得十分一嘅干預，令 HALE 移動少五倍。見[覆蓋面與公平](../覆蓋面與公平/)。

## 同軟件工程嘅關係

HALE 係一個機隊健康指標模式：**預期服務壽命 × 其中健康度過嘅比例**。平台團隊可以喺成個資產組合計「健康服務預期壽命」——服務預期運行幾多年，扣除喺降級、棄用或事故狀態嘅時間（權重來自 SLO 缺口）。佢將可靠性由單點可用性重新框架為終生健康，並將修復指向拖低資產 HALE 嘅系統。

## 常見陷阱

- **HALE 移動緩慢、多重成因**——冇單一干預可以量到咁「移動 HALE」；聲稱建模貢獻，唔係全國統計。
- **患病率數據滯後**幾年；近期增益唔會喺官方 HALE 顯示。
- 用唔同健康狀態量度**跨國比較 HALE** 好危險；喺同一制度內做縱向使用。

## 資料來源

- WHO indicator registry: HALE. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/66>
- Global Burden of Disease study (IHME). <https://www.healthdata.org/research-analysis/gbd>
