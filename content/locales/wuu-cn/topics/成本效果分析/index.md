# 成本效果分析（CEA）

CEA 针对用**自然单位**量个单一结局——生命年、查出病例、避免入院、血压降几化 mmHg——比较替代干预个成本。产出是每单位结局个成本。

## 为啥重要

当所有方案目标是同一个结局辰光，CEA 是主力比较法。伊回答“达到 X 个搿些办法里，阿里个钞票用得最好？”——但*勿*回答“X 到底值勿值得做？”（要[成本效益分析](../成本效益分析/)），也*勿*回答“X 搭勿相干个优先事项比哪能？”（要[成本效用分析](../成本效用分析/)搭 QALY 这样个通用结局）。

## 数学

比较统计量是自然单位下个 [ICER](../增量成本效果比/)：

```
ICER = (Cost_A − Cost_B) / (Effect_A − Effect_B)
     = £ per additional case detected / admission avoided / etc.
```

步骤：定义结局单位；按同一[视角](../分析视角/)、同一[时间范围](../时间范围/)给每个方案算成本；剔除被占优方案（[效率前沿](../占优与效率前沿/)）；沿前沿算增量比。

## 实例

勒10万人口里寻出未诊断房颤个三种办法：

```
Option                    Cost        Cases found
Opportunistic pulse checks £150,000       300
Pharmacy screening events  £400,000       520
Wearable-based screening   £900,000       610

ICER pharmacy vs pulse:  (400k−150k)/(520−300) = £1,136 per additional case
ICER wearable vs pharmacy:(900k−400k)/(610−520) = £5,556 per additional case
```

每多查出一例£5,556“值勿值”，要看寻出一例个价值（下游卒中预防）——CEA 排得出方案顺序，但采用决定需要搿个外部估值。注意可穿戴方案个*平均*每例成本（900k/610 = £1,475）看上去蛮好；扩张决定个老实数字是*增量*£5,556。

## 搭软件工程个关系

只要方案共享一个结局，CEA 就是对头个模板：三种修复办法里每消除一个不稳定测试个成本；勿同可观测性供应商每避免一次事故个成本；勿同 CI 架构每次成功部署个成本。伊强制个规矩——一个声明个结局单位、增量（勿是平均）比值、先剔除被占优方案——勒价格讨论开始之前就干脱大部分差个供应商比较。

## 常见个坑

- **勒一个 CEA 里比较结局勿同个方案**（“查出病例”对“满意度”）——要用[成本后果分析](../成本后果分析/)或者通用结局。
- 需要增量比值个地方拿出**平均成本效果比**（上头可穿戴例子）。
- **为了好看挑结局单位**：“产生告警数”是产出，勿是结局；要坚持用承载价值个单位。

## 来源

- CDC POLARIS: cost-effectiveness analysis. <https://www.cdc.gov/policy/polaris/economics/cost-effectiveness/index.html>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/cost-effectiveness-analysis/>
