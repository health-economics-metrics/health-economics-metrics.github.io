# 社會投資回報（SROI）

SROI 將 [ROI](../投資回報率/) 伸延到市場唔定價嘅結果——身心健康、社會連繫、環境影響——用金融代理值為*所有*受影響持份者貨幣化。

## 點解重要

好多衞生同社區干預產生嘅嘢從來唔掂到預算項目：孤獨感減少、照顧者喘息、就業增益、尊嚴。SROI 由 Social Value International 嘅七項原則管治（讓持份者參與、重視重要嘅嘢、唔好過度聲稱、保持透明、核實……），產生「每投入£1有£3.20社會價值」呢類陳述。英國公共採購嘅社會價值要求令 SROI 式證據有商業意義：公共合約（包括 NHS）投標按展示嘅社會價值得分。

## 數學

```
SROI ratio = PV(monetized social outcomes) / PV(investment)

For each outcome:
  value = quantity × financial proxy × attribution × (1 − deadweight) × (1 − displacement)

deadweight   = would have happened anyway
attribution  = share caused by others
displacement = benefit moved from elsewhere rather than created
drop-off     = decay of the outcome over years
```

調整因子就係呢個方法嘅誠信：冇咗佢哋，SROI 就係加咗貨幣符號嘅虛構。

## 實例

一個連繫孤立長者同義工嘅陪伴應用程式；計劃成本每年£200,000；1,500對活躍配對。

```
Outcome: reduced loneliness for 1,500 people
  proxy: wellbeing valuation of "relief from loneliness" ≈ £1,800/person/yr
  deadweight 25% (some would have found connection anyway)
  attribution 80% (some credit to other services)

Value = 1,500 × 1,800 × 0.80 × 0.75 = £1,620,000

Outcome: reduced GP visits, 1,500 × 1.2 visits × £42 = £75,600 (payer-real)

SROI = (1,620,000 + 75,600) / 200,000 ≈ 8.5 : 1
```

留意比率有96%係代理估值嘅身心健康、4%係硬現金。咁係合法嘅 SROI——但一定要呈現為社會價值，絕對唔可以令人以為£1.7M可以入帳。

## 同軟件工程嘅關係

當工程工作嘅受益人喺付錢團隊之外：開源維護、無障礙改善、被其他團隊使用嘅平台工作、開發者社群投資，SROI 就係老實框架。可轉移嘅機制：識別所有持份者、用講明嘅代理值貨幣化、套用無效益損耗／歸因折扣（嗰個開源修正本身會唔會發生？增益有幾多係你嘅工作、幾多係生態系統嘅？）。*為自己嘅影響聲稱打折*嘅紀律，就係 SROI 同營銷數字嘅分別。

## 常見陷阱

- **揀代理值**：揀最慷慨嘅身心健康估值。
- **跳過無效益損耗／歸因**——最常見嘅誇大，通常令比率加倍。
- **跨研究比較比率**：SROI 比率對方法敏感；只喺一致框架內比較。
- **向預算持有人將社會價值當可兌現節省**呈現。

## 資料來源

- Social Value International, Guide to SROI. <https://www.socialvalueint.org/guide-to-sroi>
- UK Government guide to SROI. <https://www.gov.uk/government/publications/a-guide-to-social-return-on-investment>
