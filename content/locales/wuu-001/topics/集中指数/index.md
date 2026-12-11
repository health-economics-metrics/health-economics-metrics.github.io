# 集中指数

集中指数（Wagstaff、Paci、van Doorslaer，1991）是测量健康变量里社会经济相关不平等个标准统计量，范围从 -1 到 1。负值表示健康变量集中勒社会经济弱势群体，正值表示集中勒条件好个人，零表示呒没一致个社会经济梯度——伊拿对分布勿均个怀疑变成一个单一、可比个数字。

## 为啥重要

一个项目总体看有效，照样可能拿收益几乎全送给本来就过得好个人。搿种分配关切正是[覆盖与公平](../覆盖与公平/)描述性跟踪个——按贫困五分位分层个覆盖、最高与最低组个公平差距——但分层表压勿成一条趋势线，也勿好轻易跨两个用勿同尺度量个完全勿同个干预比较。集中指数两个问题侪解决：任何健康变量对任何社会经济排序算法侪一样，所以国家卫生服务好跟踪某项数字服务个不平等一版一版是扩大还是缩小，也好勒同一归一化尺度浪比较应用推广搭（譬如）筛查项目个分配公平性。

## 数学

```
CI = (2 / mean(health_values)) × Cov(health_values, socioeconomic_ranks)

Cov(X, Y) = mean(X × Y) − mean(X) × mean(Y)   (population covariance)

socioeconomic_ranks: each person's fractional rank in the socioeconomic
distribution, in [0, 1] (0 = most disadvantaged, 1 = most advantaged;
for grouped/banded data, conventionally the midpoint rank of each group)
```

搿是“便捷协方差公式”（O'Donnell、van Doorslaer、Wagstaff、Lindelow，世界银行2008）——直接从成对观测算集中指数个标准实务捷径，勿用先画集中曲线再积分。

## 实例

一个自评健康良好分数（1 = 最差，4 = 最好），勒四个等大个社会经济四分位里观测，每组用四分位中点秩代表：

```
health_values        = [1.0, 2.0, 3.0, 4.0]
socioeconomic_ranks  = [0.125, 0.375, 0.625, 0.875]

mean(health_values)        = 2.5
mean(health × rank)        = mean([0.125, 0.75, 1.875, 3.5]) = 1.5625
mean(socioeconomic_ranks)  = 0.5

Cov = 1.5625 − 2.5 × 0.5 = 0.3125

CI = 2 × 0.3125 / 2.5 = 0.25
```

正个 `0.25` 表示搿个健康分数集中勒社会经济优势群体——分数高个应答者偏向排序里条件好个一端。

## 搭软件工程个关系

搿是经济学里普遍用个基于协方差个不平等测量（基尼系数个表亲），对应到衡量软件产品个收益阿集中勒本来就占优个用户群而勿是公平铺开——是[覆盖与公平](../覆盖与公平/)（RE-AIM 个“覆盖”维度）从描述差距直接扩展成正式统计量。覆盖与公平按层报影响，集中指数拿整个分布压成一个带符号个数字，适合做跨版本跟踪个单一 KPI——对放勿下完整分层明细个看板很实用。

## 常见个坑

- **符号约定漂移**：符号取决于健康变量搭秩哪能定义——翻任何一个就翻符号，所以用个约定总归要搭报告个任何数值一道明讲。
- **用边界秩而勿是中点秩**：分组或分档个社会经济数据（例如五分位）要用每组*中点*个分数秩，勿是边界，否则指数有偏。
- **拿“接近零”读成“呒没不平等”**：集中指数接近零意思是“呒没一致个社会经济梯度”，勿是绝对意义浪“呒没不平等”——方向勿同个不平等会相互抵消。

## 来源

- Wagstaff A, Paci P, van Doorslaer E. "On the measurement of inequalities in health." Soc Sci Med. 1991;33(5):545-57.
- O'Donnell O, van Doorslaer E, Wagstaff A, Lindelow M. "Analyzing Health Equity Using Household Survey Data." World Bank. 2008 — the standard practitioner handbook, source of the convenient covariance formula used here. <https://openknowledge.worldbank.org/entities/publication/98380884-0d1d-53d2-b95f-ec6be2019414>
