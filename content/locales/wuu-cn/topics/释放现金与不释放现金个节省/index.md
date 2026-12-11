# 释放现金与不释放现金个节省

释放现金个节省是减少实际支出——某一条预算科目变小。勿释放现金个节省是腾出辰光或者产能，拿去*重新利用*，而勿是存进账里。卫生系统个财务总监当伊拉是两种勿同个物事，侬也应该搿能。

## 为啥重要

搿是国家卫生服务里任何数字化商业论证要过个最锋利个诚实考验。NHS 收益框架明确规定每一项声称个收益侪要分类成释放现金、勿释放现金，或者定性。数字健康大部分“节省”——每个病人省脱个临床医生分钟、更快个记录——侪勿释放现金：有价值，但是勿减少赤字。面对资金缺口个信托财务总监只好花现金。另见[硬性现金释放节省](../硬性现金释放节省/)。

## 数学

```
Cash-releasing saving   = budget line before − budget line after
                          (must be extractable: a cancelled contract, closed ward,
                           reduced agency spend, avoided purchase)

Non-cash-releasing value = time released × unit cost of that time
                          (valued at opportunity cost; the money is NOT extractable)
```

同一件事体（省脱一个小时）落到阿里一类，要看接下来发生啥：

```
hour saved → overtime/agency shift cancelled        → cash-releasing
hour saved → clinician sees one more waiting patient → non-cash-releasing (capacity)
hour saved → absorbed into slack, nothing changes    → no benefit at all
```

## 实例

软件让100个护士每人每班省30分钟。就是100 × 0.5 × 每周5班 × 46周 ≈ 每年11,500小时。按 Band 5 雇主成本约每小时£25算，诱人个标题数字是每年£287,500。

老实个拆分：

- 20%个辰光落勒病区本来要付银行/中介溢价来补记录超时个地方：2,300小时 × 中介价£35 = **£80,500释放现金**（班次真个勿订了）。
- 60%重新用到直接照护病人浪：6,900小时 × £25 = **£172,500勿释放现金个产能**——是真价值，单独报告，永远勿叫“节省”。
- 20%散脱勒休息搭打断里：**£0**。要声称就是虚构。

一份讲£80.5k现金加£172.5k产能个商业论证是可信个。讲£287.5k“节省”个，头一个看到个会计就会退回。

## 搭软件工程个关系

AI 编程助手个 ROI 也是同样逻辑：“每个开发者每天30分钟”是勿释放现金个产能，除非人头、外包开支或者云成本真个下降。分类报告：

- 释放现金：取消个外包合同、停用个工具许可、减少个云开支。
- 产能：功能更早上线（价值看[延误成本](../延误成本/)）、积压减少。
- 呒没：零零碎碎、被切换上下文吃脱个分钟。

还要追踪*腾出来个辰光实际去了阿里*——收益实现（[benefits-realization.md](../收益实现/)）之所以存在，就是因为声称个产能提升常常一审计就蒸发脱。

## 常见个坑

- **分钟乘薪水叫节省**——头号大错。
- **按平均满载成本给腾出个辰光估价**，而伊个边际用途价值蛮低——参见[边际成本对平均成本](../边际成本对平均成本/)。
- **同一个小时算两遍**：算现金（省脱个班）又算产能（多看个病人）。

## 来源

- NHS Digital connectivity business case guidance, economic case (benefit categories). <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
