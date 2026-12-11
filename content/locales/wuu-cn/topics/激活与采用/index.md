# 激活与采用

激活率是注册用户里达到首次有意义价值（“啊哈”动作——记录第一个读数、完成第一课）个比例。采用是人群版：*合格*人群里到底采用个比例。两个合起来是价值漏斗个前门：获客 → 采用 → 激活 → [留存](../留存与流失/) → 结局。

## 为啥重要

呒没激活个用户是纯成本：获客开支、开通、支持负担——临床价值为零。基准显示医疗软件个激活*低于*跨行业平均（某 SaaS 基准里新用户激活约24%对约37%；入门清单完成约20%），反映出入门更重（身份、同意、临床安全）。采用担着人群层面个利害：按 [RE-AIM 框架](../覆盖与公平/)，公共卫生影响 ≈ 覆盖 × 有效性——一个出色个应用被3%合格人群采用，人群指针就只挪3%个分量。处方数字疗法个采用关口勒全国数据里看得见：**约81%个德国 DiGA 处方被激活**——五个开了方、付了钞票个治疗里有一个从来呒没开始（参见 [DiGA 快速通道](../德国-diga-快速通道/)）。

## 数学

```
Activation rate = users completing key action within window / sign-ups × 100
Uptake rate     = adopters / eligible population × 100
DTx fill rate   = activated prescription codes / issued prescriptions × 100

Funnel value model:
  eligible × uptake × activation × retention-weighted benefit = population value
  — four multiplications; improving the smallest factor usually
  dominates (theory-of-constraints for funnels)
```

## 实例

一个委托方向80,000个合格居民提供糖尿病预防应用：

```
Invited → registered:  80,000 → 12,000  (uptake 15%)
Registered → activated (first session + goal set, 7 days): 12,000 → 5,400 (45%)
Activated → completed 6-month programme: 5,400 → 1,600 (30%)

Programme effect (trial, completers): 0.03 QALYs + £180 avoided costs
Population value = 1,600 × (0.03 × £20,000 + £180) ≈ £1.25M
Per-eligible-person value = £15.6 — versus £780 if every eligible person completed.

Where to invest? Doubling uptake (15→30%) doubles value; raising
activation 45→65% adds ~44%; both beat further polishing the programme
content the 1,600 already complete.
```

## 搭软件工程个关系

激活是漏斗里工程最好下手个阶段：身份验证摩擦、同意流程、空状态设计、首次价值时间侪是代码，勿是政策（基准数据里医疗首次价值时间中位数约1天7小时——每一小时侪是流失暴露）。采用是分发系统问题：嵌入转诊路径（处方时刻）、全科医生背书个邀请（信任传递）搭无障碍（语言、数字技能——参见[覆盖与公平](../覆盖与公平/)）。上头个漏斗价值模型是两者个商业论证生成器：因子相乘，寻出约束，拿修复价钿搭伊释放个人群价值比。

## 常见个坑

- **图方便定义激活**（邮箱验证）而勿是临床意义（首个治疗动作）——虚增指标、打断价值链。
- **采用分母做手脚**：“访问过网站个人里”对真正合格人群——委托方关心后者。
- **选择效应**：好激活个用户病最轻、最勿贫困；漏斗改进可能改善平均数个同时扩大公平差距。

## 来源

- Activation benchmarks (healthcare SaaS). <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
- DiGA activation data, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- RE-AIM framework. <https://re-aim.org/>
