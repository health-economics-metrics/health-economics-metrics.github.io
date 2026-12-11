# 成本後果分析（CCA）

CCA 將成本同**分項列出嘅所有結果表**——臨床、營運、體驗——並列，唔壓成單一比率或分數。決策者明確咁權衡取捨。

## 點解重要

CCA 係 NICE 喺證據標準框架下對**大部分數碼健康科技首選嘅經濟格式**。數碼產品產生多樣化效果（省時、滿意度、減少爽約、少量臨床增益），好難老實咁合併成一個 QALY 數字。與其硬砌一個脆弱嘅複合指標，CCA 展示完整帳簿。對大部分軟件商業個案嚟講，佢係最老實亦最有說服力嘅格式，因為每個持份者都搵到同自己決定有關嘅一行。

## 數學

刻意冇彙總公式。產出係一張表：

```
                          Intervention   Comparator   Difference
Costs (annual)            £X             £Y           ΔC
Outcome 1 (natural units) …              …            Δ1
Outcome 2                 …              …            Δ2
Qualitative outcomes      described, not scored
```

每行保留自己嘅單位。規則：每項後果預先指明（唔可以事後揀櫻桃）；全程同一[角度](../分析角度/)同[時間範圍](../時間範圍/)；每行有不確定性。

## 實例

數碼術前評估平台對比電話流程，每年，一間信託機構：

```
                              Digital      Phone       Difference
Running cost                  £180,000     £95,000     +£85,000
Nurse hours on assessments    6,200        11,800      −5,600 hrs
On-day surgery cancellations  92           174         −82
Patient satisfaction (CSAT)   4.5/5        3.9/5       +0.6
Assessments lost/incomplete   1.2%         4.8%        −3.6 pp
```

冇單一分數——但決定好易推理：£85,000買到5,600個護士小時（≈ 每小時£15，遠低過任何人手成本）、避免82次取消（每次浪費一個值約£1,200嘅手術室時段），同更好嘅體驗。委員會亦可以確切睇到佢*唔*會得到咩：冇聲稱 QALY 或死亡率效果。

## 同軟件工程嘅關係

CCA 係好平台建議已經在用嘅平衡計分卡嘅正式版：成本旁邊係 DORA 指標、DevEx 分數、事故宗數——唔彙總。要加嘅衞生經濟學紀律：**預先指明行**（試點之前決定咩算數，咁就唔可以靜靜雞丟走變差嘅指標），同**展示不利嘅行**——只有好消息嘅 CCA 係廣告。冇可辯護複合指標時用 CCA，對開發者工具嚟講幾乎永遠如此。

## 常見陷阱

- **揀櫻桃嘅後果**——格式嘅誠信靠預先指明。
- **偷運彙總**：顏色編碼或者「總分」重新引入 CCA 本身要避免嘅任意權重。
- **決策癱瘓**：CCA 需要願意權衡取捨嘅決策者；配上建議同理由。

## 資料來源

- NICE Evidence Standards Framework for digital health technologies (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
