# 时间权衡法（TTO）效用提取

TTO 是一种标准方法，直接向应答者提取健康状态个效用值，勿是自家编一个。伊搭标准博弈、离散选择实验一样，是产出 [EQ-5D](../eq-5d/) 等工具背后价值集个提取方法之一，所以也在下游大多数 [QALY](../质量调整生命年/) 计算个背后。

## 为啥重要

喂进 QALY 计算个每一个效用权重侪总归有个来处。TTO 就是办法：对一种被认为好过死个状态，问应答者几年 `X` 个完全健康等同于受损状态下个 `T` 年（`X &lt; T`）；效用就是 `X / T`。对有些应答者认为比死还勿好个状态，标准公式就失效（伊勿好干净地表示低于零个效用），要改用扩展 TTO。软件工程师或者分析师假使拿效用权重当现成输入，勿晓得伊需要经过验证个提取方案才产得出，就离一个被追问辰光答勿上来个数字只差一步。

## 数学

```
Standard TTO (state better than death):
  utility = time_in_full_health / time_in_impaired_state

Extended TTO (state worse than death):
  utility = -time_traded_for_death / (total_duration - time_traded_for_death)
```

`time_in_full_health` / `time_in_impaired_state`——被判定等同于受损状态 `T` 年个完全健康年数 `X`。`time_traded_for_death` / `total_duration`——比死还勿好个公式里，应答者勒 `T` 年剩余生命中愿意拿 `a` 年换立即死亡，宁可要 `T − a` 年完全健康然后死亡，也勿要 `T` 年比死还勿好个状态。结果是负个，锚定为死亡 = 0。

## 实例

**标准**：应答者处于受损状态10年，认为搭完全健康7年无差别：效用 = 7 / 10 = **0.7**。

**比死还勿好**：勒10年剩余生命里，应答者愿意拿2年换立即死亡——宁可要8年完全健康然后死亡，也勿要比死还勿好个状态10年：效用 = −2 / (10 − 2) = −2 / 8 = **−0.25**。

## 搭软件工程个关系

DevEx 或者参与度调查让人勒未经检验个0–10量表浪打分辰光碰到个问题，反过来也适用：TTO 之所以存在，正是因为“让人打个分”本身并勿是经过验证个提取方法。勒自评分数浪搭复合指数——DevEx 得分、参与度指数、倦怠量表——之前，先问是啥提取出来个、伊个方法阿经过验证，搭卫生经济学家勒效用权重进 QALY 之前问个问题一样。

## 常见个坑

- **拿个体值泛化**：TTO 值是从公众（或病人）*样本*里提取个，勿是从正在决定照护个那个人——拿一个应答者个 TTO 值当普遍适用，是抽样错误。
- **对状态用错公式**：标准 TTO 公式假定状态明确好过死；对有些人认为比死还勿好个状态勿换扩展公式，会悄悄得出错误个（正）效用。
- **时长勿可比**：用勿同剩余寿命 `T` 提取个比死还勿好个比较值，勿检查研究设计阿保持 `T` 勿变，就勿好直接比。

## 来源

- Torrance GW. "Social preferences for health states: an empirical evaluation of three measurement techniques." Socioecon Plan Sci. 1976;10(3):129-36.
- Patrick DL, Starks HE, Cain KC, Uhlmann RF, Pearlman RA. "Measuring preferences for health states worse than death." Med Decis Making. 1994;14(1):9-18.
