# 質素調整生命年（QALY）

一個 QALY 係喺完全健康狀態下生活一年。佢將人活*幾耐*同活得*幾好*合埋，令健康差嘅一年計少過一個 QALY——令完全唔同嘅健康干預可以喺同一把尺上比較。

## 點解重要

QALY 係衞生科技評估嘅通用貨幣。NICE（英格蘭）以**每 QALY £20,000至£30,000**為健康增益估值：用平過門檻嘅價錢買到 QALY 嘅干預通常獲推薦；貴過嘅通常被拒。呢一個數字就係國家衞生服務點樣喺同一條軸上比較抗癌藥、換髖手術同分流應用程式。如果你嘅軟件可以可信咁聲稱帶嚟 QALY——透過防止惡化、加快治療或者改善安全——你就可以用同醫藥一樣嘅貨幣為佢嘅健康價值定價。

## 數學

```
QALYs = Σ_i (duration_i × utility_i)

duration_i = years spent in health state i
utility_i  = quality weight of state i, anchored at 1 = perfect health, 0 = dead
             (negative values allowed for states worse than death)
```

效用權重來自經驗證嘅工具，最常見係 [EQ-5D](../eq-5d/)。干預帶嚟嘅 QALY *增益*係有同冇干預兩條 QALY 流之間嘅差額，喺 NICE 參考案例以每年3.5%[貼現](../貼現與時間偏好/)。

## 實例

一名病人喺效用0.6嘅狀態下等緊心臟治療。治療將佢哋恢復到效用0.85。

- **而家治療**：1年 × 0.85 = 今年0.85個 QALY。
- **延誤6個月先治療**：0.5 × 0.6 + 0.5 × 0.85 = 0.725個 QALY。
- **每名病人因延誤損失嘅 QALY**：0.85 − 0.725 = **0.125個 QALY**。

按 NICE 門檻換算金錢：0.125 × £20,000至£30,000 = **每名病人每延誤6個月損失£2,500至£3,750健康價值**。如果加快流程嘅軟件每年為400名病人消除呢段延誤，健康價值係50個 QALY ≈ **每年£1.0至£1.5百萬**——仲未計任何營運節省。

## 同軟件工程嘅關係

- **流程越快 = 越早攞到 QALY。** 任何縮短[轉介至治療](../轉介至治療/)時間嘅嘢，都將等候期嘅負效用轉化為健康增益，估值如上。
- **安全 = 保住 QALY。** 防止到嘅用藥錯誤同漏診，就係避免咗嘅 QALY 損失。
- **QALY 亦係指標設計嘅範本**：數量 × 質素嘅複合指標，質素權重由標準化工具引出。「質素調整工程師年」（時間 × DevEx 問卷權重）係同一個構造——見 [SPACE 同 DevEx](../space-同-devex/)。
- 要將 QALY 變成商業個案嘅錢，用[淨金錢效益](../淨金錢效益/)；要將佢變成決定，用[支付意願門檻](../支付意願門檻/)。

## 常見陷阱

- **自己作效用權重。** 權重一定要來自經驗證工具（EQ-5D）同公布嘅價值集，唔係靠直覺。
- **冇因果路徑就聲稱 QALY。** 「我哋個 app 改善身心健康」唔係 QALY 聲稱；「消除喺效用0.6狀態下等 X 個星期」先係。
- **重複計算**：同一次避免惡化同時聲稱 QALY 增益同成本節省，要小心確保兩者真係分開。
- **公平盲點**：QALY 按基線效用為延長嘅一年壽命估值，可能對殘疾人士不利——所以 ICER（美國）亦報告 evLYG（見[獲得壽命年](../獲得壽命年/)）。

## 資料來源

- NICE glossary: QALY. <https://www.nice.org.uk/glossary?letter=q>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
