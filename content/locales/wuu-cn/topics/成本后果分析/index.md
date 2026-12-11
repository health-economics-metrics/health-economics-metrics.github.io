# 成本后果分析（CCA）

CCA 拿成本搭一张**分项列出所有结局个表**并排摆出来——临床、运营、体验——勿压成单一比值或分数。决策者明明白白权衡取舍。

## 为啥重要

CCA 是 NICE 证据标准框架下对**大多数数字健康技术首选个经济格式**。数字产品产生个效果五花八门（省时、满意度、DNA 减少、小幅临床增益），难以老实汇总成一个 QALY 数字。与其硬造脆弱个复合值，CCA 摊开整本账。对大多数软件商业论证，伊既是最老实、也是最有说服力个格式，因为每个利益相关者侪寻得到自家决策相关个一行。

## 数学

有意呒没汇总公式。产出是一张表：

```
                          Intervention   Comparator   Difference
Costs (annual)            £X             £Y           ΔC
Outcome 1 (natural units) …              …            Δ1
Outcome 2                 …              …            Δ2
Qualitative outcomes      described, not scored
```

每一行保留自家单位。规则：每项后果预先指定（结果出来后勿挑拣）；自始至终同一[视角](../分析视角/)搭[时间范围](../时间范围/)；逐行给勿确定性。

## 实例

数字术前评估平台对电话流程，每年、一家信托：

```
                              Digital      Phone       Difference
Running cost                  £180,000     £95,000     +£85,000
Nurse hours on assessments    6,200        11,800      −5,600 hrs
On-day surgery cancellations  92           174         −82
Patient satisfaction (CSAT)   4.5/5        3.9/5       +0.6
Assessments lost/incomplete   1.2%         4.8%        −3.6 pp
```

呒没单一分数——但决定很好推理：£85,000买到5,600个护士小时（≈ 每小时£15，远低于任何人员成本）、避免82次取消（每次浪费一个价值约£1,200个手术台时段），外加更好个体验。委员会也看得清爽自家*勿*会得到啥：呒没声称 QALY 或死亡率效果。

## 搭软件工程个关系

CCA 是好个平台提案本来就勒用个平衡计分卡个正式版：成本旁边摆 DORA 指标、DevEx 分数、事故数——勿汇总。卫生经济学要加个规矩：**预先指定行**（试点之前决定啥算数，勿好悄悄丢脱变差个指标），并**展示勿利个行**——只有好消息个 CCA 是营销。当呒没站得住个复合值辰光用 CCA，对开发者工具来讲几乎总是如此。

## 常见个坑

- **挑拣后果**——格式个诚信全靠预先指定。
- **偷运汇总**：颜色标记或“总分”重新引入 CCA 本来要避免个随意权重。
- **决策瘫痪**：CCA 需要愿意权衡个决策者；要配上建议搭理由。

## 来源

- NICE Evidence Standards Framework for digital health technologies (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
