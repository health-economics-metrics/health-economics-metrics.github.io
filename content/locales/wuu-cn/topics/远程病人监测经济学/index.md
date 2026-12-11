# 远程病人监测经济学

勒屋里厢监测病人个报销搭成本抵扣经济学：美国是一套界定好个 CPT 编码收入栈；国家卫生服务里是避免入院搭虚拟病房经济学，直到完全个**居家住院（hospital-at-home）**替代。

## 为啥重要

RPM 是设备数据变成好计费医疗个地方。美国 Medicare 结构（2025年全国平均）明确得少见：

```
99453  setup & patient education     ~$19.73  one-time (after 16 days of data)
99454  device supply + transmission  ~$43.03  per 30 days — REQUIRES ≥16 days
                                              of readings in the 30
99457  first 20 min/month management ~$47.87  requires ≥20 logged minutes
99458  each additional 20 min        ~$38.49
```

一个依从个病人月叠起来大约 **$90–130 PMPM**。成本抵扣侧，居家住院项目（CMS 居家急性医院照护豁免：300+家医院）显示每次就诊比住院照护省约 $1,800–$3,000，再入院搭感染更少——是监测加虚拟照护好替代系统里最贵资源（配了人员个床位）最清楚个证明。

## 数学

```
RPM revenue (US)  = enrolled × billing-compliant fraction × code stack PMPM
  — the 16-day rule makes wear-time compliance (wearable-validation.md)
    a revenue variable, and the 20-minute rule makes clinical-time
    logging an engineering requirement

NHS-style value   = admissions avoided × marginal admission cost
                  + bed days substituted × (inpatient − virtual-ward day cost)
                  − service cost (devices, platform, monitoring staff)
  (see emergency-attendance-avoidance.md and bed-days-saved.md for the
   attribution and marginal-cost rules)
```

## 实例

一个美国诊所招募400个高血压病人；典型月份70%达到16天门槛；60%记到管理分钟：

```
Monthly revenue ≈ 400 × [0.70 × 43.03 + 0.60 × 47.87] = 400 × 58.84 ≈ $23,500
Annual ≈ $282,000; service cost (devices $12/mo, staff 0.8 FTE) ≈ $180,000
Margin ≈ $100k/year — and note the levers are engineering levers:
raising the 16-day compliance from 70% → 85% adds ~$31k/year
(device comfort, sync reliability, reminder design).
```

NHS 镜像：一个50床虚拟病房占用率80%，替代住院日净省每天£150 ≈ 50 × 0.8 × 365 × 150 ≈ 毛额**每年£2.19M**——要对照平台、设备搭配人员个社区护理团队。

## 搭软件工程个关系

RPM 平台是少见个产品：**在线时间搭同步可靠性直接换成收入**（一个礼拜同步失败，一批人个16天门槛就破脱），审计级个时间跟踪（20分钟规则）是一等功能，勿是事后补个。要造：每个病人依从看板，趁还来得及挽回就浮出有风险个计费月；带时间戳、防篡改个数据痕迹（付钱方审计是常事）；告警经济学调优——每个告警侪吃监测团队个分钟，分钟既是计费单位又是稀缺资源（阈值选择受[筛查经济学](../筛查经济学/)支配）。

## 常见个坑

- **入组 ≠ 收入**：依从比例才是数字；要建模，勿要假定。
- **美国编码移植到 NHS 案例**——国家卫生服务买个是避免入院，勿是 CPT 栈；跑第二个模型。
- 固定成本还勒个入院**按平均成本做抵扣主张**（参见[边际成本对平均成本](../边际成本对平均成本/)）。
- **监测团队饱和**：告警量随入组伸缩；人员那一行是大多数模型漏脱个硬约束。

## 来源

- RPM CPT codes and 2025 rates. <https://blog.prevounce.com/quick-guide-remote-patient-monitoring-rpm-cpt-codes-to-know>
- CMS hospital-at-home outcomes reporting. <https://www.mcknightshomecare.com/news/hospital-at-home-achieved-cost-savings-among-all-top-diagnosis-groups-cms-reports/>
- Telehealth.HHS.gov, billing for RPM. <https://telehealth.hhs.gov/providers/best-practice-guides/telehealth-and-remote-patient-monitoring/billing-remote-patient>
