# 效益實現

效益實現管理（BRM）係識別、定基線、追蹤同*證明*商業個案承諾嘅效益喺交付後真係兌現嘅紀律。喺英國公共投資，佢喺財政部 Green Book 嘅**五案模型（Five Case Model）**入面；喺醫學，佢嘅近親係上市後監察。

## 點解重要

商業個案係承諾；效益實現係審計。對 NHS 大型數碼計劃嘅評估不斷發現預測效益從未兌現——而當效益唔係釋放現金，佢哋對信託機構嘅盈虧乜都冇做。Green Book 嘅回應：每個開支個案都要過**五個案**（策略、經濟、商業、財務、管理），效益實現喺*批准之前*已喺管理案入面規劃——指明負責人、記低基線、定量度日期。冇呢啲，「個軟件每名護士慳30分鐘」永遠係供應商虛構。

## 數學

```
Realization rate = benefits realized / benefits forecast   (per benefit, per period)

Mechanics that make it computable:
  baseline captured BEFORE go-live (else the delta is unmeasurable)
  each benefit: owner, metric, data source, measurement schedule
  forecast adjusted for optimism bias at appraisal (Green Book mandate)
  benefits classed cash / non-cash / qualitative and tracked separately
  (see cash-releasing-vs-non-cash-releasing.md)
```

## 實例

一個電子編更商業個案承諾每年：中介開支減£450k（現金）、病房經理8,000小時（產能）、更次填補率合規改善（質性）。上線十二個月後：

```
Benefit           Forecast    Realized    Rate   Evidence
Agency spend      £450,000    £287,000    64%    ledger vs baseline year
Manager hours     8,000       5,100       64%    time-motion sample
Fill compliance   +10pp       +12pp       120%   rostering system data

Actions from the review (the point of BRM):
agency shortfall traced to two wards never onboarded → onboard them;
forecast model's 30%-optimism error logged → applied to the next case.
```

64%實現率唔係失敗——係*知識*。冇量度嘅個案永遠聲稱100%。

## 同軟件工程嘅關係

工程機構憑預測效益批准平台投資，幾乎從不審計——正正係 BRM 修復嘅病理。輕量移植：每個超過門檻嘅建議指明效益負責人、基線指標同 T+6 個月檢討日期；實現率回饋到機構對嗰個團隊（或供應商）下次預測打幾多折。呢個亦係對 AI 工具懷疑嘅答案：[MIT 發現約95%嘅 GenAI 試點冇可量度 P&amp;L 回報](../ai-投資回報/)係一個效益實現結果——有回報嘅試點都有可追蹤、有人負責嘅效益行。預測 → 量度 → 再校準，同用 [EVPI](../完全資訊期望價值/) 定價嘅試點係同一循環，只係喺組合規模行。

## 常見陷阱

- **冇上線前基線**——致命、補唔返嘅遺漏。
- **效益孤兒**：冇指名負責人即係冇人收數據，每次檢討都話「大致上軌道」。
- 跨計劃聲稱同一釋放產能嘅**重複計算效益**——喺整個組合保留效益登記冊。
- **實現做戲**：量度容易嘅質性勝利，現金行靜靜雞冇人睇。

## 資料來源

- HM Treasury, Green Book and Five Case Model guidance. <https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents>
- Global Digital Exemplar programme evaluation (NHS digital benefits lessons). <https://pmc.ncbi.nlm.nih.gov/articles/PMC8685936/>
