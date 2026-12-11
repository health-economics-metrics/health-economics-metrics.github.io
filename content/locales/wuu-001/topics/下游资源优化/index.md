# 下游资源优化

给资深从业人员——全科医生、高年资住院医、顾问医生——省一小时，常常避免整个多学科团队（MDT）个护士、行政文员、治疗师因为等临床签字而卡住。解开瓶颈个价值是伊下游所有人个吞吐。

## 为啥重要

医疗靠授权链运转：出院等顾问签字，治疗计划等 MDT 评审，转诊等分诊。把关角色一耽搁，成本勿是一个人个一小时——是每个依赖角色个闲置或阻塞时间，加上病人悬而未决个辰光（多出[床日](../节省床日/)、更长[RTT 等候](../转诊到治疗/)）。搿是约束理论用到临床路径浪：*勒约束点*省个一小时值整个系统个边际吞吐；别处省个一小时值得少得多。

## 数学

```
Value of unblocking = Σ over downstream roles (blocked hours released × unit cost)
                    + pathway throughput gain × value per pathway completion

Contrast: value of the same hour saved at a non-gating role ≈ that role's
capacity value alone (see practitioner-time.md).
```

用经验识别约束：工作勒阿里排得最长？延误追溯到啥人个收件箱？

## 实例

一个病区个出院每天早浪要顾问审查。顾问每天花90分钟拼凑散勒各系统个信息；审查14:00结束，每天有6个出院太晚当天办勿完——每个多一个可避免个床日。

一个出院摘要看板（化验、用药、标记一屏看全）拿拼凑时间减到20分钟；审查11:30结束：

```
Bed days avoided     = 4 of the 6 late discharges × 365 ≈ 1,460 bed days/year
Downstream unblocking: 2 discharge coordinators + pharmacy + transport
                       previously idle-then-crunched each afternoon —
                       ~3 staff-hours/day of blocked time released ≈ 1,100 hrs/yr
```

顾问自家个70分钟是价值里*最小*个部分——搿正是本指标个要点。床日按机制估价（参见[节省床日](../节省床日/)），员工小时算产能。

## 搭软件工程个关系

搿就是代码评审、架构签字，还有主任工程师个收件箱。五个工程师为唯一能批设计个人等一天，成本是五个工程师日加工作本身一天个[延误成本](../延误成本/)——勿是一个评审者小时。压缩把关角色任务个工具（更好个评审上下文、自动化预检、汇齐审批人所需个看板）买到个是系统吞吐，勿是个人方便。量约束点个接手/等候时间（参见[流动指标](../流动指标/)）——就是软件版个14:00出院悬崖。

## 常见个坑

- **优化非约束**：给呒没人排队勒后头个角色做漂亮工具，系统价值几乎为零。
- **约束迁移**：解开顾问以后约束就挪脱（到药房、到交通）——声称全部吞吐增益之前先给*下一个*约束建模。
- **拿下游小时算现金**：阻塞时间释放是产能，要过惯常个[重新部署考验](../释放现金与不释放现金个节省/)。

## 来源

- Goldratt EM, *The Goal* (theory of constraints).
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
