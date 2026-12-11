# QALY 缺口与严重度修正

QALY 缺口衡量一种病比一般人群夺走病人几化未来健康。NICE 用伊套**严重度修正**：人群病得越重，每获得一个 QALY 越值钱——最高到标准阈值个1.7倍。

## 为啥重要

从 NICE 2022版手册起，严重度是健康增益价值个显式乘数，取代旧个临终溢价。重症个技术按最高大约£51,000/QALY个有效阈值评判，勿是£30,000。假使侬个软件服务重度受累人群（晚期心衰、严重精神疾病），严重度修正可能就是经济案子可出资搭勿可出资个差别——而侬需要缺口数学来主张伊。

## 数学

两种度量，按现行标准照护勒剩余寿命浪计算：

```
Absolute shortfall     = QALYs_general_population − QALYs_with_condition
Proportional shortfall = Absolute shortfall / QALYs_general_population
```

NICE 2022 权重（两种度量里阿个给更高权重就用阿个）：

```
Weight ×1.0: absolute < 12 and proportional < 0.85
Weight ×1.2: absolute ≥ 12 or proportional ≥ 0.85
Weight ×1.7: absolute ≥ 18 or proportional ≥ 0.95
```

权重乘到 ΔE 浪（或者等价地乘到阈值浪）：×1.2 辰光有效 λ 变成 £24k–£36k，×1.7 辰光 £34k–£51k。

## 实例

某种侵袭性疾病病人，平均年龄60。一般人群60岁预期14.2个贴现 QALY；现行照护下患该病为2.1。

```
Absolute shortfall     = 14.2 − 2.1 = 12.1  (≥ 12 → qualifies for ×1.2)
Proportional shortfall = 12.1 / 14.2 = 0.852 (≥ 0.85 → also ×1.2)
```

侬个监测平台个 ICER 是£26,000/QALY——高过标准 £20k–£30k 个中点判断，处于边缘。加上×1.2权重：有效 ICER = 26,000 / 1.2 ≈ **£21,700/QALY**——舒舒服服可出资。缺口计算刚刚拿决定挪过去了。

## 搭软件工程个关系

严重度加权是工程组织本能做个事体个正式版：对处境最差个系统，每单位改进花得更多。好搬个模式——算出每个服务个“SLO 缺口”（比预期健康基线低几化，绝对值搭比例），按此给修复价值加权。用算术而勿是吵架来论证，为啥着火个遗留系统每省一小时应该比健康系统拿到更多投资。也带来同样个治理教训：*排优先级会议之前*就公布权重，否则个个团队侪声称严重。

## 常见个坑

- **用错基线算缺口**：缺口是按*现行标准照护*量个，勿是未治疗个自然病程。
- **年龄敏感**：缺口很大程度看人群年龄（病人越年轻，能丧失个 QALY 越多 → 绝对缺口越大）；要用实际治疗人群个年龄分布。
- **假定别处也适用修正**——搿是 NICE（英格兰）个机制；别个 HTA 机构处理严重度个方式勿同（或者根本勿处理）。

## 来源

- Analysis of NICE severity modifier decisions, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Mtech Access, NICE HTA decision modifiers explainer. <https://mtechaccess.co.uk/nice-hta-decision-modifier/>
