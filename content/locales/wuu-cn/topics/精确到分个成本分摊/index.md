# 精确到分个成本分摊

拿一笔总金额——共享拨款、基础设施账单、预算影响数字——按天真个百分比算术分给几个接收方，经常得出加起来勿等于原总额个部分。精确到分个分摊是解法：用整数/十进制方法、以最小货币单位（分）计算，保证各部分*恰好*加成整体，勿管除起来几勿整。任何要拿拆分总额对账到分个软件工程师——薪资、拨款发放、共享服务内部结算——侪需要搿个模式，勿是浮点百分比。

## 为啥重要

搿是企业软件工程里一个有名有姓个基础模式：Martin Fowler 个《*Patterns of Enterprise Application Architecture*》（2002）记录 `Money` 搭 `Allocate`，正是因为“把$100分三份”是天真代码经常弄错、而且错得无声无息个问题——要到有人对账发现各部分比总额少（或多）一分才暴露。勒卫生经济学搭 NHS 财务工作里搿勿是学术问题：预算影响总额按地点、年份或部门拆分；共享基础设施搭许可成本按人头或活动份额分摊到各部门。每一趟拆分侪必须精确对账，因为财务总监拿到加起来勿等于总额个部分，就勿再相信整个模型。

## 数学

```
Naive (broken) method:
  part_i = round(total × share_i / Σ shares)     — rounds each part independently

Exact method (largest remainder / "largest remainder allocation"):
  1. base_i = floor(total_minor_units × share_i / Σ shares)   — whole minor units (cents) only
  2. remainder = total_minor_units − Σ base_i                  — leftover cents, always < number of recipients
  3. distribute 1 extra minor unit each to the `remainder` recipients with the
     largest fractional remainder from step 1, until the leftover is exhausted

Result: Σ part_i == total, always, by construction.
```

精确方法从来勿单独给某一部分舍入——伊拿*整个分摊*当一次操作来舍入，搿就是总和不变量成立个道理。

## 实例

拿 $100.00 平分三份（`shares = [1, 1, 1]`）。

天真方法：$100.00 ÷ 3 = $33.333…，各自独立舍入到分，每个接收方 $33.33。相加：$33.33 × 3 = $99.99——一分钿呒没脱，而且呒没哪一条明细“错”到肉眼看得出。

精确方法：三份个 `base` 侪是 $33.33（`floor(10,000 / 3) = 3,333` 分每份，共9,999最小单位），余数1分（10,000 − 9,999）。搿一分余钿给除法里小数余数最大个接收方——具体给啥人是内部打破平局个细节，调用方勿应该依赖。两个接收方拿 $33.33、一个拿 $33.34，三部分加起来恰好 $100.00。

搿正是[预算影响分析](../预算影响分析/)辰光需要个算术：预算影响总额要按地点、队列或财年拆分并对账回公布总额——拿好多这类明细项相加又勿漂移个配套问题，参见[货币安全个成本汇总](../货币安全个成本汇总/)。

## 搭软件工程个关系

搿字面浪就是企业软件架构里个“Money 模式”——专门针对搿类 bug 个基础命名模式，勿是一次性小技巧。真实财务对账事故正是从搿类 bug 发布出去个：百分比拆分用 `f64` 算、按接收方舍入、从来勿搭原总额核对。伊直接连到本仓库个[总拥有成本](../总拥有成本/)模块，后者目前跨年份搭选项相加普通浮点成本——当 TCO 或预算影响总额要分摊而勿只是相加辰光，适用同样个精确规矩。

## 常见个坑

- **先百分比后舍入，勿用最大余数法**：用浮点百分比分摊、每个接收方独立舍入，舍入误差叠加，难得加回总额，接收方多辰光尤其如此。
- **勿管货币最小单位指数**：假定每种货币侪有2位小数——日元是0位，有些货币是3位——手写个百分比拆分通常硬编码2，换别种货币悄悄出错；精确分摊例程从货币本身（ISO 4217）读指数。
- **拿已经分摊个余数再分摊**：呒没幂等检查就对上回分摊剩下个再跑一遍例程，好拿同一分钿给同一接收方记两趟。

## 来源

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` and `Allocate` patterns.
- ISO 4217 — currency and funds code standard, which defines each currency's minor-unit exponent.
