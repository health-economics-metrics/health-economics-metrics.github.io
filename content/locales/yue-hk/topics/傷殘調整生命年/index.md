# 傷殘調整生命年（DALY）

一個 DALY 係損失咗一年健康生命——係 [QALY](../質素調整生命年/) 喺負擔一面嘅鏡像。QALY 計*得到*嘅健康，DALY 計因病*失去*嘅健康；干預以**避免**嘅 DALY 估值。

## 點解重要

DALY 係全球衞生嘅標準（WHO、全球疾病負擔研究，同大部分低中收入國家嘅衞生部都用 DALY 做規劃）。如果你嘅軟件面向國際衞生系統、捐助者或者同 WHO 對接嘅計劃，價值語言就係避免嘅 DALY，唔係得到嘅 QALY。WHO-CHOICE 嘅歷史基準：避免一個 DALY 嘅成本低過人均 GDP 1倍係「高度符合成本效益」，1至3倍係「符合成本效益」（WHO 而家唔鼓勵死板使用呢啲區間，但實務上仍然好普遍）。

## 數學

```
DALY = YLL + YLD

YLL (years of life lost)         = deaths × standard life expectancy at age of death
YLD (years lived with disability) = prevalence × disability weight

disability weight ∈ [0, 1], 0 = full health, 1 = equivalent to death
(weights published by the Global Burden of Disease study)
```

## 實例

一個地區嘅篩查提醒平台提升咗某疾病嘅早期發現。每年防止10宗過早死亡（每宗按標準預期壽命損失20年），亦令200人少活一年帶住傷殘權重0.2嘅病況。

```
YLL averted = 10 × 20        = 200
YLD averted = 200 × 0.2      = 40
DALYs averted               = 240 per year
```

如果平台每年運作成本$600,000，每避免一個 DALY 嘅成本係 600,000 / 240 = **$2,500**。喺人均 GDP $8,000嘅國家，遠低過1倍 GDP 基準——按 WHO-CHOICE 講法係「高度符合成本效益」。

## 同軟件工程嘅關係

- 目標係全球衞生資助者（Gavi、全球基金、國家計劃）嘅數碼健康，應該用**每避免一個 DALY 嘅成本**表達影響——資助審核者本身就用呢個指標思考。
- DALY 亦係工程嘅一個有用*負擔會計*範本：事故、唔穩定嘅 build、舊系統摩擦，就係代碼庫嘅「帶住傷殘嘅年數」——一份按苦工加權嘅負擔清單會話你知喺邊度補救可以買到最多「健康工程年」，正如 GBD 負擔表指導衞生開支。

## 常見陷阱

- **得到嘅 QALY ≠ 避免嘅 DALY（數值上）**——權重唔同、生命表唔同、慣例唔同（DALY 歷史上喺指標入面用過年齡加權同貼現）。唔好隨便換算。
- **用 GDP 倍數門檻當橡皮圖章**——WHO 自己都提醒佢哋忽略預算同機會成本；見[支付意願門檻](../支付意願門檻/)。
- **由單一用戶功效聲稱群體規模嘅 DALY**，而冇乘埋採用率同依從度——見[覆蓋面與公平](../覆蓋面與公平/)。

## 資料來源

- WHO indicator registry: DALYs. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/158>
- Bertram MY, et al. "Cost-effectiveness thresholds: pros and cons." (WHO) <https://pmc.ncbi.nlm.nih.gov/articles/PMC4339959/>
- Marseille E, et al. on GDP-based thresholds, Health Policy and Planning. <https://academic.oup.com/heapol/article/32/1/141/2555408>
