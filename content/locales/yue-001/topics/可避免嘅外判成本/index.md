# 可避免嘅外判成本

當信託機構內部產能唔夠達標，就以溢價買產能：自己員工週末超時，或者將手術外判俾私營提供者。釋放產能嘅軟件嘅經濟價值包括呢啲**溢價工作嘅可避免成本**。

## 點解重要

喺預約復康壓力下，信託機構經常俾私營部門現貨價（通常係 NHS 計劃價嘅1.2至1.5倍），或者俾自己顧問醫生溢價嘅輪候名單計劃費率做週末名單。有別於普通產能聲稱，避免外判係**釋放現金**：私營提供者嗰張單真係唔會開出。所以佢係增加內部吞吐嘅軟件可以拎到嘅最強效益行之一——亦最易取證，因為外判開支本身已經係可見嘅預算行。

## 數學

```
Avoidable outsourcing cost = activity moved in-house × (outsourced unit price
                             − internal marginal cost per case)

Internal marginal cost: consumables + variable staffing for the extra activity
— the fixed estate is already paid for (see marginal-vs-average-cost.md).
```

聲稱需要釋放嘅內部產能實際吸收到活動：手術室時段、病床同員工都要齊（約束限制主導——又係約束理論）。

## 實例

一間信託機構每年外判800宗白內障手術，每宗£900：每年£720,000外部開支，而計劃價約£750。

手術室排程軟件（名單優化、由取消回填空檔、追蹤周轉時間）令內部手術室使用率提高到足以收返500宗：

```
Internal marginal cost per case ≈ £350 (consumables + sessional staffing)
Saving = 500 × (900 − 350) = £275,000/year — cash-releasing
Remaining outsourcing: 300 × £900 = £270,000 (was £720,000)
```

軟件成本每年£90,000 → 淨 ≈ **每年+£185,000可入帳現金**，再加工作留喺內部嘅質素同培訓效益。

## 同軟件工程嘅關係

直接類比就係**承辦商同顧問溢價**：當內部工程產能滿足唔到承諾，機構以內部全成本費率1.5至3倍買外部產能。增加內部吞吐嘅平台同生產力投資應該正如上面咁聲稱避免嘅承辦商開支——外部日薪減內部邊際成本，乘收返嘅工作量——因為佢係開發者生產力商業個案少數真正釋放現金嘅行。同一警告適用：內部產能一定要實際存在並排入收返嘅工作，否則聲稱係虛構。

## 常見陷阱

- **冇完整產能鏈就聲稱收返**——外科醫生空咗但冇手術室時段（或者工程師空咗但冇產品管理頻寬）收唔返任何嘢。
- **用外判價同內部平均成本比**而唔係邊際成本——奇怪咁，咁係低估節省；固定成本兩邊都要俾。
- **質素／複雜度不對稱**：外判個案通常係簡單嗰啲；收返會改變內部病例組合同單位成本。

## 資料來源

- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
