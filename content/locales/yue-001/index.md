# 衞生經濟學指標

一本全面介紹衞生經濟學數學、實例同推理方法嘅入門書。每個檔案講一個指標或概念：定義、點解重要、數學、實例、同軟件工程嘅關係、常見陷阱，同資料來源。

第一次嚟？由[機會成本](locales/en-gb-oxendict/topics/opportunity-cost/)、[質素調整生命年（QALY）](locales/en-gb-oxendict/topics/quality-adjusted-life-year/)同[延誤成本（CoD）](locales/en-gb-oxendict/topics/cost-of-delay/)開始——其他所有嘢都係建立喺呢三個概念上面。

## 經濟推理基礎

- [機會成本](locales/en-gb-oxendict/topics/opportunity-cost/) — 放棄咗嘅最佳替代方案嘅價值；點解固定預算令每個選擇都係一種置換
- [貼現與時間偏好](locales/en-gb-oxendict/topics/discounting-and-time-preference/) — 現值，Green Book/NICE 嘅3.5%比率
- [分析角度](locales/en-gb-oxendict/topics/analysis-perspective/) — 付款方、服務提供者定社會：計邊個嘅成本
- [時間範圍](locales/en-gb-oxendict/topics/time-horizon/) — 成本同效果要計幾耐，同時間範圍出古惑
- [邊際成本與平均成本](locales/en-gb-oxendict/topics/marginal-vs-average-cost/) — 點解騰出一張床慳唔到佢嘅平均成本
- [釋放現金與非釋放現金節省](locales/en-gb-oxendict/topics/cash-releasing-vs-non-cash-releasing/) — 對每個「慳到時間」聲稱嘅誠實考驗
- [敏感度分析](locales/en-gb-oxendict/topics/sensitivity-analysis/) — 龍捲風圖；邊個假設撐住你嘅個案
- [機率敏感度分析（PSA）](locales/en-gb-oxendict/topics/probabilistic-sensitivity-analysis/) — 蒙地卡羅、CEAC、揀啱嘅機率
- [完全資訊期望價值（EVPI）](locales/en-gb-oxendict/topics/expected-value-of-perfect-information/) — 試點未開始就先為佢定價
- [樣本資訊期望價值（EVSI）](locales/en-gb-oxendict/topics/expected-value-of-sample-information/) — 為一項*特定*建議研究定價，而唔係消除所有不確定性
- [實物期權估值](locales/en-gb-oxendict/topics/real-options-valuation/) — 為日後擴展分階段項目嘅選擇權定價，而唔係先收集資訊嘅選擇權
- [人力資本法與摩擦成本法](locales/en-gb-oxendict/topics/human-capital-and-friction-cost/) — 為損失生產力估值嘅兩種方法，報告成本相差兩倍以上
- [優勢支配與效率前沿](locales/en-gb-oxendict/topics/dominance-and-efficiency-frontier/) — 剔除任何人都唔應該揀嘅方案

## 結果量度

- [質素調整生命年（QALY）](locales/en-gb-oxendict/topics/quality-adjusted-life-year/) — 健康價值嘅通用貨幣
- [傷殘調整生命年（DALY）](locales/en-gb-oxendict/topics/disability-adjusted-life-year/) — 負擔一面嘅鏡像；全球衞生嘅指標
- [EQ-5D](locales/en-gb-oxendict/topics/eq-5d/) — 大部分 QALY 效用權重背後嘅工具
- [時間權衡法（TTO）效用引出](locales/en-gb-oxendict/topics/time-trade-off-utility/) — 效用權重實際上點樣由受訪者引出
- [增量成本效果比（ICER）](locales/en-gb-oxendict/topics/incremental-cost-effectiveness-ratio/) — 每多一個單位健康嘅額外成本
- [支付意願門檻](locales/en-gb-oxendict/topics/willingness-to-pay-thresholds/) — NICE 嘅 £20–30k/QALY 同世界其他界線
- [統計生命價值（VSL）](locales/en-gb-oxendict/topics/value-of-a-statistical-life/) — 以門檻為本估值以外嘅勞動市場替代方法
- [淨金錢效益（NMB）](locales/en-gb-oxendict/topics/net-monetary-benefit/) — 價值減成本，做得規矩
- [獲得壽命年（LYG）](locales/en-gb-oxendict/topics/life-years-gained/) — 存活數學，同 evLYG 公平版本
- [健康調整預期壽命（HALE）](locales/en-gb-oxendict/topics/health-adjusted-life-expectancy/) — 人口層面嘅健康年數核算
- [QALY 缺口與嚴重度修正](locales/en-gb-oxendict/topics/qaly-shortfall-and-severity-modifiers/) — 點解病情越重人群嘅 QALY 計得越多
- [工作生產力與活動障礙（WPAI）](locales/en-gb-oxendict/topics/work-productivity-and-activity-impairment/) — 缺勤對假性出勤，成本隱藏嘅另一半

## 經濟分析類型

- [成本效果分析（CEA）](locales/en-gb-oxendict/topics/cost-effectiveness-analysis/) — 每自然結果單位成本
- [成本效用分析（CUA）](locales/en-gb-oxendict/topics/cost-utility-analysis/) — 每 QALY 成本；比較唔同類嘅干預
- [成本效益分析（CBA）](locales/en-gb-oxendict/topics/cost-benefit-analysis/) — 所有嘢換成錢；Green Book NPV
- [成本最小化分析（CMA）](locales/en-gb-oxendict/topics/cost-minimization-analysis/) — 證明等效之後揀最平嘅方案
- [成本後果分析（CCA）](locales/en-gb-oxendict/topics/cost-consequence-analysis/) — 分項列出嘅表；NICE 對數碼健康嘅偏好
- [預算影響分析（BIA）](locales/en-gb-oxendict/topics/budget-impact-analysis/) — 負唔負擔得起，同值唔值係兩回事
- [投資回報率（ROI）](locales/en-gb-oxendict/topics/return-on-investment/) — 共享嘅指標，參數要聲明
- [社會投資回報（SROI）](locales/en-gb-oxendict/topics/social-return-on-investment/) — 為市場唔定價嘅嘢貨幣化
- [跨貨幣 ICER 比較](locales/en-gb-oxendict/topics/cross-currency-icer-comparison/) — PPP 對市場匯率；可以反轉採用決定嘅換算選擇

## 衞生系統營運經濟學

- [節省嘅病床日](locales/en-gb-oxendict/topics/bed-days-saved/) — 主力效益，同佢嘅估值陷阱
- [住院時間（LOS）](locales/en-gb-oxendict/topics/length-of-stay/) — 醫院嘅週期時間
- [再入院率](locales/en-gb-oxendict/topics/readmission-rate/) — 衞生系統嘅改動失敗率
- [爽約（DNA）率](locales/en-gb-oxendict/topics/did-not-attend-rate/) — 漏咗嘅預約；最純粹嘅浪費指標
- [避免急症求診](locales/en-gb-oxendict/topics/emergency-attendance-avoidance/) — 上游干預經濟學
- [全國收費表與單位成本](locales/en-gb-oxendict/topics/national-tariff-and-unit-costs/) — NHS 價目簿同成本核算基建
- [轉介至治療（RTT）](locales/en-gb-oxendict/topics/referral-to-treatment/) — 18星期標準作為前置時間指標
- [輪候名單影響](locales/en-gb-oxendict/topics/waiting-list-impact/) — 將慳到嘅鐘數轉做睇到嘅病人
- [從業員時間](locales/en-gb-oxendict/topics/practitioner-time/) — 為瓶頸產能估值，唔係工資
- [員工挽留](locales/en-gb-oxendict/topics/workforce-retention/) — 流失成本同倦怠經濟學
- [可避免嘅外判成本](locales/en-gb-oxendict/topics/avoidable-outsourcing-costs/) — 將溢價工作收返嚟做
- [下游資源優化](locales/en-gb-oxendict/topics/downstream-resource-optimization/) — 解開人人都等緊嘅角色
- [及早介入](locales/en-gb-oxendict/topics/earlier-intervention/) — 惡化之前治療嘅經濟學
- [創造價值嘅產能（營運扭轉）](locales/en-gb-oxendict/topics/value-generating-capacity-operational-turnaround/) — 唔請人都鑄造到產能
- [硬性釋放現金節省（赤字防守）](locales/en-gb-oxendict/topics/hard-cash-releasing-savings-deficit-defence/) — 刪走預算行；CFO 嘅指標

## HTA 框架與預防經濟學

- [衞生科技評估（HTA）](locales/en-gb-oxendict/topics/health-technology-assessment/) — NICE、ICER（美國）、CADTH：邊個決定乜值得買
- [Markov 隊列模擬](locales/en-gb-oxendict/topics/markov-cohort-simulation/) — 多週期 HTA 模型實際上點樣逐週期隊列模擬
- [NICE 證據標準框架（ESF）](locales/en-gb-oxendict/topics/nice-evidence-standards-framework/) — 數碼健康按風險分級嘅證據要求
- [德國 DiGA 快速通道](locales/en-gb-oxendict/topics/diga-fast-track/) — 處方應用程式；附證據期限嘅臨時列名
- [需治療人數（NNT）](locales/en-gb-oxendict/topics/number-needed-to-treat/) — 令聲稱老實嘅「每得益所費功夫」單位
- [人口歸因分數（PAF）](locales/en-gb-oxendict/topics/population-attributable-fraction/) — 一個風險因素實際值得追幾多疾病負擔
- [預防經濟學](locales/en-gb-oxendict/topics/prevention-economics/) — 點解預防符合成本效益但好少慳錢
- [篩查經濟學](locales/en-gb-oxendict/topics/screening-economics/) — Wilson–Jungner、低盛行率下 PPV 崩潰、警報疲勞
- [需篩查人數（NNS）](locales/en-gb-oxendict/topics/number-needed-to-screen/) — NNT 喺篩查計劃層面嘅類比
- [避免嘅下游成本](locales/en-gb-oxendict/topics/avoided-downstream-costs/) — 成本抵銷，同令佢可信嘅規則
- [多準則決策分析（MCDA）](locales/en-gb-oxendict/topics/multi-criteria-decision-analysis/) — 單一門檻唔夠時嘅加權評分
- [每 QALY 碳足跡](locales/en-gb-oxendict/topics/carbon-footprint-per-qaly/) — NHS 淨零承諾遇上每 QALY 成本

## 軟件工程與數碼交付

- [延誤成本（CoD）](locales/en-gb-oxendict/topics/cost-of-delay/) — 唔交付嘅每週英鎊或每週 QALY；總橋樑指標
- [DORA 指標](locales/en-gb-oxendict/topics/dora-metrics/) — 交付表現，轉譯成衞生經濟學詞彙
- [流動指標](locales/en-gb-oxendict/topics/flow-metrics/) — Little 定律、WIP、流動效率；醫院同流水線共享嘅排隊數學
- [WSJF 同 CD3](locales/en-gb-oxendict/topics/wsjf-and-cd3/) — 按價值密度排優先；將積壓清單當 QALY 排名表
- [SPACE 同 DevEx](locales/en-gb-oxendict/topics/space-and-devex/) — 多維度生產力；EQ-5D 俾工程指標嘅教訓
- [技術債](locales/en-gb-oxendict/topics/technical-debt/) — 代碼庫嘅本金、利息同慢性病經濟學
- [總持有成本（TCO）](locales/en-gb-oxendict/topics/total-cost-of-ownership/) — 維護佔50至80%；軟件版嘅天真藥價錯誤
- [雲端單位經濟學（FinOps）](locales/en-gb-oxendict/topics/cloud-unit-economics/) — 每單位產出成本；數碼服務嘅參考成本
- [精確到分嘅成本分攤](locales/en-gb-oxendict/topics/exact-cents-cost-allocation/) — 最大餘數法；分拆總額而各部分精確加得返
- [貨幣安全嘅成本匯總](locales/en-gb-oxendict/topics/currency-safe-cost-rollup/) — 要對到仙嘅總額，用精確十進制 \`Money\`，唔用 \`f64\`
- [自建定外購](locales/en-gb-oxendict/topics/build-vs-buy/) — 風險調整嘅比較，延誤項要定價
- [效益實現](locales/en-gb-oxendict/topics/benefits-realization/) — 審計預測效益係咪真係發生
- [GDS 服務指標](locales/en-gb-oxendict/topics/gds-service-metrics/) — 每交易成本、滿意度、完成率、使用率

## AI 加速

- [AI 開發者生產力](locales/en-gb-oxendict/topics/ai-developer-productivity/) — Copilot RCT 對 METR RCT；功效對效果
- [AI 投資回報](locales/en-gb-oxendict/topics/ai-return-on-investment/) — 95%冇回報嘅發現，同嗰5%做咗乜唔同嘅嘢
- [推理單位經濟學](locales/en-gb-oxendict/topics/inference-unit-economics/) — 每 token 成本，同建模不斷嘅減價
- [AI 質素指標](locales/en-gb-oxendict/topics/ai-quality-metrics/) — 幻覺率就係有價嘅傷害率
- [臨床 AI 評估](locales/en-gb-oxendict/topics/clinical-ai-evaluation/) — 敏感度、特異度、AUROC，同點解盛行率主宰經濟
- [AI 監管評估](locales/en-gb-oxendict/topics/ai-regulatory-evaluation/) — FDA SaMD、PCCP，同模型更新經濟學

## 消費健康應用與裝置

- [投入度指標](locales/en-gb-oxendict/topics/engagement-metrics/) — 投入度即臨床劑量
- [留存與流失](locales/en-gb-oxendict/topics/retention-and-churn/) — 流失定律；留存曲線即治療窗口
- [啟用與採用](locales/en-gb-oxendict/topics/activation-and-uptake/) — 價值漏斗嘅前門
- [依從與持續](locales/en-gb-oxendict/topics/adherence-and-persistence/) — MPR、PDC、有效投入、最小有效劑量
- [病人自述結果（PROMs、PREMs、MCID）](locales/en-gb-oxendict/topics/patient-reported-outcomes/) — PROMs、PREMs，同 MCID 誠實門檻
- [數碼終點與生物標記](locales/en-gb-oxendict/topics/digital-endpoints-and-biomarkers/) — 由感應器遙測到監管級證據
- [穿戴裝置驗證](locales/en-gb-oxendict/topics/wearable-validation/) — MAPE、一致性統計、佩戴時間、完整度
- [遙距病人監測經濟學](locales/en-gb-oxendict/topics/remote-patient-monitoring-economics/) — CPT 代碼疊層同居家住院替代
- [健康應用單位經濟學](locales/en-gb-oxendict/topics/health-app-unit-economics/) — CAC、LTV、PMPM，同 ROI 對 VOI
- [覆蓋面與公平](locales/en-gb-oxendict/topics/reach-and-equity/) — RE-AIM；人口影響 = 覆蓋 × 效能
- [集中指數](locales/en-gb-oxendict/topics/concentration-index/) — 社經相關健康不平等嘅正式統計量度

## 基準數字嘅時效

好多引用嘅數字每年更新（NHS 單位成本、支付計劃價格、DORA 群組、DiGA 數目、LLM 價格）。每份文件喺內文為基準數字註明日期；用喺實際商業個案之前要重新核實。

## Claude 技能

本庫附有兩個 [Claude Skills](https://code.claude.com/docs/en/skills)——將任何一個放入項目嘅 `.claude/skills/`（或者叫 Claude 指向本庫嘅 `skills/`），就可以喺代理編程節次入面直接用呢本書：

- [health-economics-metrics-skill](https://github.com/health-economics-metrics/health-economics-metrics/blob/main/skills/health-economics-metrics-skill/SKILL.md) — 一般用途：解釋一個概念、用你自己嘅數字計一個指標，或者砌一個多指標商業個案——以本書嘅公式、實例同常見陷阱為根據，而唔係靠一般記憶。
- [health-economics-metrics-maintainer-skill](https://github.com/health-economics-metrics/health-economics-metrics/blob/main/skills/health-economics-metrics-maintainer-skill/SKILL.md) — 俾本庫維護者：每個主題嘅範本、README 索引慣例，同新增或修改主題時嘅連結／同步核對清單。
