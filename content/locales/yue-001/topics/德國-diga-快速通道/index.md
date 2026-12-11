# 德國 DiGA 快速通道

DiGA（Digitale Gesundheitsanwendungen）係德國法定嘅「處方應用程式」途徑——世界首個醫生處方認可健康應用程式、法定保險必須報銷嘅全國系統。佢係全國規模為數碼治療付費嘅領先實驗。

## 點解重要

DiGA 以立法（DVG，2019）回答咗每間數碼健康公司嘅問題——「到底邊個俾錢？」。設計好出色：

- **快速決定**：BfArM（監管機構）必須喺3個月內決定。
- **臨時列名**：應用程式可以*一邊生成證據*一邊列名12個月——喺樞紐研究期間賺收入。
- **證據期限**：透過比較研究——通常係 RCT——證明「正面醫療效果」（醫療效益，或者病人相關嘅結構／程序改善），否則除名。約一半臨時條目未能轉正。
- **定價**：製造商自由定第一年價格；之後同保險聯會商談。初始3個月價格中位約€500；2026年起引入績效定價元素。

市場現實檢查（研究至2024年底）：約68個應用程式列名、累計處方&gt;100萬張、約81%處方啟用、保險累計開支約€234M——係真實市場，但相比炒作算小，而啟用後依從仍係弱點。

## 數學

每個 DiGA 創辦人跑嘅商業模型：

```
Revenue = prescriptions × activation rate × price per prescription period
Evidence cost = pivotal RCT (typically €1M–3M) within the 12-month window
Expected value = P(evidence succeeds) × steady-state revenue − evidence cost

With ~50% conversion failure, P must be honestly assessed — half the field
spends the RCT money and loses the listing.
```

## 實例

一個抑鬱管理應用程式以每季€450臨時列名：

```
Year 1: 20,000 prescriptions × 81% activation × €450 ≈ €7.3M revenue
RCT cost: €2M, running concurrently
Outcome A (evidence positive): permanent listing, negotiated price ~€380,
  steady state 60,000 scripts/yr ≈ €18.5M/yr
Outcome B (evidence fails): delisted at month 12; revenue stops.
```

臨時年為證據生成供款——係呢條途徑嘅核心創新。對比傳統次序（先證據、幾年後先有收入），咁樣啱啱好餓死 DiGA 想存在嘅產品。

## 同軟件工程嘅關係

DiGA 嘅模式——**附預先登記成功指標同自動日落嘅臨時採用**——可以直接抄去工程工具管治：工具出俾生產用戶12個月，預先登記指標（量到嘅慳時、事故減少），除非證據到，否則自動過期。佢解決試點悖論（要規模先證明價值嘅工具永遠攞唔到規模），又唔俾未經證明嘅科技永久任期。81%啟用／低依從數據亦帶產品教訓：處方（或者管理層指令）帶嚟安裝；只有產品質素帶嚟持續使用——見[依從與持續](../依從與持續/)。

## 常見陷阱

- **當列名係終點**——處方需要處方者信任；好多列名 DiGA 量微乎其微。
- 為喺收入年慳錢而**樞紐研究統計力不足**——解釋大部分50%失敗率嘅假節省。
- **冇付款方就移植模型**：DiGA 行得通因為報銷係法定；冇強制付款嘅複製品只係一個試點計劃。

## 資料來源

- Analysis of the DiGA market, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- DiGA pricing trends, npj Digital Medicine 2025. <https://www.nature.com/articles/s41746-025-01879-6>
- BfArM, Digital Health Applications. <https://www.bfarm.de/EN/Medical-devices/Tasks/DiGA-and-DiPA/Digital-Health-Applications/_node.html>
