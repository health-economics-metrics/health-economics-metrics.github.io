# WSJF 同 CD3

CD3（延誤成本除以期間）同 WSJF（加權最短工作優先）係按**價值密度**排工作嘅優先規則：每單位稀缺產能消耗可以移除幾多延誤成本。喺共享固定產能下，最高 CD3 優先係令總延誤成本最小嘅數學最優次序。

## 點解重要

每個積壓清單都係配給問題：好多值得做嘅項目、一條管道。衞生經濟學為衞生預算解決同一問題，用成本效益排名表——按每鎊獲得嘅健康排列干預，順住名單資助到預算用晒。CD3 係交付產能嘅同一邏輯：每單位*受約束資源*嘅效益，按排名資助。排啱次序係免費嘅錢——同樣工作、同樣產能、總延誤成本更少。

## 數學

```
CD3  = Cost of Delay (£/week) / Duration (weeks)      — real units (Black Swan Farming)

WSJF = (user-business value + time criticality + risk reduction/opportunity
        enablement) / job size                         — SAFe's relative-scale proxy,
                                                        modified-Fibonacci scores
```

用真實貨幣（[延誤成本](../延誤成本/)）嘅 CD3 嚴格強過 WSJF 嘅無單位分數——WSJF 對 CD3 就好似多準則評分對完整[成本效用分析](../成本效用分析/)：貨幣化唔切實際時可用，分數冇錨定時可以出古惑。

## 實例

三個功能、一個團隊：

```
Feature   CoD (£/wk)   Duration   CD3
A         30,000       10 wks     3,000
B         12,000       2 wks      6,000
C         5,000        1 wk       5,000
```

CD3 次序：B、C、A。將總延誤成本同「最大 CoD 先」（A、B、C）比：

```
CD3 order  (B,C,A): A waits 3 wks, C waits 2 → 30k×3 + 5k×2  = £100k delay cost
CoD order  (A,B,C): B waits 10, C waits 12   → 12k×10 + 5k×12 = £180k
```

同樣功能、同樣團隊——淨係排次序就慳£80,000。直覺：細而緊急嘅先做，因為佢哋平價釋放延誤成本；大項等一陣損失好少。

## 同軟件工程嘅關係

對醫療軟件組合，用本庫教嘅單位為 CoD 計價：QALY／星期 × 門檻 + 營運£／星期，積壓就可以同衞生系統排列所買一切嘅方式直接通約。兩個實務提示：（1）期間指*佔用約束位嘅日曆時間*，唔係工作量——一個2星期經過時間但只需瓶頸團隊2日嘅項目比睇落平（見[下游資源優化](../下游資源優化/)）；（2）醫院按緊急加權吞吐排手術名單時隱含行同一規則——臨床優先類別就係嚴重度加權嘅 CD3（見 [QALY 缺口與嚴重度修正](../qaly-缺口與嚴重度修正/)）。

## 常見陷阱

- **WSJF 分數戲**：無單位嘅 Fibonacci 爭論收斂喺邊個最大聲；至少用真實 CoD 錨定積壓頂部項目。
- **期間出古惑**：拆項目抬高 CD3 排名——拆出嚟可以獨立交付價值就OK，唔得就係欺詐。
- **忽略緊迫性輪廓**：限期形 CoD（規管日期）打破穩定速率假設；呢啲按日期可行性排程，再對其餘做 CD3。
- **反覆重排**：CD3 係承諾時嘅排序決定，唔係用嚟日日洗牌進行中嘅工作（WIP 見[流動指標](../流動指標/)）。

## 資料來源

- Black Swan Farming, CD3 and WSJF. <https://blackswanfarming.com/wsjf-weighted-shortest-job-first/>
- SAFe, WSJF. <https://framework.scaledagile.com/wsjf>
- Reinertsen DG, *The Principles of Product Development Flow*.
