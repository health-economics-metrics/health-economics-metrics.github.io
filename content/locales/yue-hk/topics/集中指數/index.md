# 集中指數

集中指數（Wagstaff、Paci、van Doorslaer，1991）係社經相關健康變數不平等嘅標準統計量度，範圍由-1到1。負值即係健康變數集中喺社經弱勢，正值即係集中喺較富裕，零即係冇一致社經梯度——佢將對分佈不均嘅懷疑變成一個單一、可比較嘅數字。

## 點解重要

一個計劃可以整體睇落有效，但效益幾乎全部交俾本來已經較好嘅人。呢類分配關注正正係[覆蓋面與公平](../覆蓋面與公平/)描述性追蹤嘅——按貧困五分位分層嘅覆蓋、頂底組之間嘅公平差距——但分層表唔會壓縮成一條趨勢線，亦唔易跨兩個用唔同尺度量嘅完全唔同干預比較。集中指數解決兩個問題：任何健康變數對任何社經排名都用同一方法計，所以國家衞生服務可以逐版追蹤某數碼服務嘅不平等擴闊定收窄，亦可以喺同一標準化尺度比較應用推行同例如篩查計劃嘅分配公平。

## 數學

```
CI = (2 / mean(health_values)) × Cov(health_values, socioeconomic_ranks)

Cov(X, Y) = mean(X × Y) − mean(X) × mean(Y)   (population covariance)

socioeconomic_ranks: each person's fractional rank in the socioeconomic
distribution, in [0, 1] (0 = most disadvantaged, 1 = most advantaged;
for grouped/banded data, conventionally the midpoint rank of each group)
```

呢個係「方便協方差公式」（O'Donnell、van Doorslaer、Wagstaff、Lindelow，世界銀行2008）——直接由配對觀察計集中指數、唔使先畫同積分集中曲線嘅標準實務捷徑。

## 實例

一個自述良好健康分數（1 = 最差，4 = 最好）喺四個同樣大小嘅社經四分位觀察，每個以四分位中點排名代表：

```
health_values        = [1.0, 2.0, 3.0, 4.0]
socioeconomic_ranks  = [0.125, 0.375, 0.625, 0.875]

mean(health_values)        = 2.5
mean(health × rank)        = mean([0.125, 0.75, 1.875, 3.5]) = 1.5625
mean(socioeconomic_ranks)  = 0.5

Cov = 1.5625 − 2.5 × 0.5 = 0.3125

CI = 2 × 0.3125 / 2.5 = 0.25
```

正值 `0.25` 即係呢個健康分數集中喺社經優勢群組——分數較高嘅受訪者偏向排名較富裕嗰端。

## 同軟件工程嘅關係

呢個係經濟學一般用嘅同一協方差為本不平等量度（Gini 係數嘅表親），對應量度軟件產品效益係咪集中喺本來已優勢嘅用戶群而唔係公平分佈——將[覆蓋面與公平](../覆蓋面與公平/)（RE-AIM 嘅「覆蓋」維度）直接伸延做正式統計量度而唔係描述嘅差距。覆蓋面與公平按層報影響，集中指數將整個分佈壓成一個帶符號數字，適合跨版本追蹤嘅單一 KPI——對儀表板實用，因為放唔落完整分層明細。

## 常見陷阱

- **符號慣例漂移**：符號取決於健康變數同排名點定義——任何一個翻轉符號就翻轉，所以任何報告值旁邊一定要明講所用慣例。
- **用邊界排名而唔係中點排名**：分組或分帶社經數據（例如五分位）要用每組*中點*嘅分數排名，唔係邊界，否則指數有偏差。
- **將「接近零」讀做「冇不平等」**：集中指數接近零意思係「冇一致社經梯度」，唔係絕對意義上「冇不平等」——唔同方向嘅抵銷不平等可以互相抵消。

## 資料來源

- Wagstaff A, Paci P, van Doorslaer E. "On the measurement of inequalities in health." Soc Sci Med. 1991;33(5):545-57.
- O'Donnell O, van Doorslaer E, Wagstaff A, Lindelow M. "Analyzing Health Equity Using Household Survey Data." World Bank. 2008 — the standard practitioner handbook, source of the convenient covariance formula used here. <https://openknowledge.worldbank.org/entities/publication/98380884-0d1d-53d2-b95f-ec6be2019414>
