# 成本效果分析（CEA）

CEA 比較唔同干預相對單一以**自然單位**量度嘅結果——壽命年、發現個案、避免入院、血壓降低 mmHg——嘅成本。產出係每單位結果嘅成本。

## 點解重要

當所有方案都針對同一結果，CEA 就係主力比較方法。佢答「達到 X 嘅呢啲方法邊個最物有所值？」——但*唔*答「X 本身值唔值得做？」（要用[成本效益分析](../成本效益分析/)），亦*唔*答「X 同唔相關嘅優先事項比點樣？」（要用[成本效用分析](../成本效用分析/)同 QALY 呢類通用結果）。

## 數學

比較統計量係以自然單位表示嘅 [ICER](../增量成本效果比/)：

```
ICER = (Cost_A − Cost_B) / (Effect_A − Effect_B)
     = £ per additional case detected / admission avoided / etc.
```

步驟：界定結果單位；由同一[角度](../分析角度/)、同一[時間範圍](../時間範圍/)計每個方案成本；剔除被支配方案（[效率前沿](../優勢支配與效率前沿/)）；沿前沿計增量比率。

## 實例

喺10萬人口中搵出未確診心房顫動嘅三種方法：

```
Option                    Cost        Cases found
Opportunistic pulse checks £150,000       300
Pharmacy screening events  £400,000       520
Wearable-based screening   £900,000       610

ICER pharmacy vs pulse:  (400k−150k)/(520−300) = £1,136 per additional case
ICER wearable vs pharmacy:(900k−400k)/(610−520) = £5,556 per additional case
```

每多一個個案£5,556「值唔值」要睇搵到一個個案嘅價值（下游預防中風）——CEA 排到方案次序，但採用決定需要呢個外部估值。留意穿戴裝置方案嘅*平均*每個案成本（900k/610 = £1,475）睇落OK；對擴展決定嚟講，*增量*£5,556先係老實數字。

## 同軟件工程嘅關係

當方案共享一個結果，CEA 就係啱用嘅範本：三種修補方法每消除一個唔穩定測試嘅成本；唔同可觀測性供應商每避免一宗事故嘅成本；唔同 CI 架構每次成功部署嘅成本。佢強制嘅紀律——一個聲明嘅結果單位、增量（唔係平均）比率、先剔除被支配方案——喺價格討論開始之前就踢走大部分差劣嘅供應商比較。

## 常見陷阱

- **喺一個 CEA 入面比較唔同結果嘅方案**（「發現個案」對「滿意度」）——要用[成本後果分析](../成本後果分析/)或者通用結果。
- 喺需要增量比率嘅地方俾出**平均成本效果比率**（上面穿戴裝置例子）。
- **為好睇而揀嘅結果單位**：「產生嘅警報」係產出唔係結果；堅持用有價值嘅單位。

## 資料來源

- CDC POLARIS: cost-effectiveness analysis. <https://www.cdc.gov/policy/polaris/economics/cost-effectiveness/index.html>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/cost-effectiveness-analysis/>
