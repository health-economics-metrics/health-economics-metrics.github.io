# 獲得壽命年（LYG）

獲得壽命年係歸因於干預嘅額外存活時間，冇質素調整：即係有同冇干預兩條存活曲線之間嘅面積。等值獲得壽命年（evLYG）係現代變體，對所有延壽一視同仁。

## 點解重要

LYG 係最原始嘅健康結果：人可以活多幾耐？當質素數據缺失、當聽眾對 QALY 存疑，同喺存活曲線係主要試驗產出嘅腫瘤學，佢就重要。**evLYG**（美國 ICER 研究所同每 QALY 成本一齊用）出於倫理原因存在：QALY 按病人效用為延長嘅一年生命估值，所以延長殘疾人士嘅生命「計少啲」——evLYG 對每個延長年都用固定效用估值，消除呢種歧視。

## 數學

```
LYG = mean survival_new − mean survival_comparator
    = area between survival curves (restricted to the time horizon)

QALY view of life extension:  extension × patient utility
evLYG view of life extension: extension × fixed utility (ICER uses ~0.851,
                              the average US population utility)
```

經濟模型入面兩者都要[貼現](../貼現與時間偏好/)。

## 實例

醫院嘅敗血症早期預警算法：建模顯示早啲用抗生素每年防止12宗死亡；呢啲病人嘅平均年齡俾每人8個餘下壽命年，效用0.7。

```
LYG   = 12 × 8            = 96 life-years/year
QALYs = 96 × 0.7          = 67.2
evLYG = 96 × 0.851        = 81.7
```

按每 QALY £20,000，QALY 框架將存活估值每年£1.34M；evLYG 框架£1.63M。差距正正就係效用0.7嘅壽命年係咪值「完整」年嘅70%呢個倫理判斷。認真嘅檔案兩個都報。

## 同軟件工程嘅關係

- 存活分析係共享工具：病人嘅 Kaplan-Meier 曲線同*服務*嘅（故障時間、流失時間）係同一套數。可靠性投資「獲得嘅服務年」= 系統有同冇投資兩條存活曲線之間嘅面積——比單點 MTTF 聲稱老實。
- evLYG 對工程亦有指標設計警示：任何用「團隊質素」因子加權產出嘅生產力指標，都會系統性低估受限或掙扎團隊嘅改善——有時你就刻意想要等值版本。

## 常見陷阱

- **中位存活定平均存活**：經濟模型要平均（曲線下面積）；試驗成日用中位做標題。喺偏態分佈兩者差好遠。
- 超出試驗隨訪期嘅**外推**主導慢性病嘅建模 LYG——要講明外推模型並喺[敏感度分析](../敏感度分析/)測試。
- **由觀察性前後數據聲稱防止死亡**而唔調整病例組合同長期趨勢。

## 資料來源

- York Health Economics Consortium glossary: life-years gained. <https://yhec.co.uk/glossary/life-years-gained/>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
