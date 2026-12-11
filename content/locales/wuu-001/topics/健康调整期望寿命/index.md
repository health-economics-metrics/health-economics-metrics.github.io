# 健康调整期望寿命（HALE）

HALE 是人群层面个汇总：一个人预期*以完全健康*活个年数，扣脱患病或残疾个年份。全球出生 HALE 大约61.9岁，而期望寿命是73.3（WHO，2019数据）——平均来讲，人类最后十年侪勿是完全健康。

## 为啥重要

HALE 是国家搭全球卫生政策个北极星指标——“健康老龄化”目标个分子，伊暴露个差距（期望寿命减 HALE）就是预防、早期干预、慢病管理要补个负担。部委层面个数字健康战略用 HALE 来论证；应用、筛查服务、监测项目个组合最后侪汇到搿搭。

## 数学

标准算法是 **Sullivan 法**：

```
HALE_age_x = Σ (life-table person-years at each age ≥ x × proportion in full health)
             / survivors at age x

"proportion in full health" = 1 − Σ (prevalence_condition × disability weight)
```

输入：标准生命表，加健康状态个患病率搭伤残权重（来自全球疾病负担数据）。HALE 搭 [DALY](../伤残调整生命年/) 相关——人群 DALY 负担搭 HALE 差距是同一份丧失健康个两种看法。

## 实例

一个全国数字高血压项目：50万人入组，平均血压控制改善到卒中发病率每年降低0.2个百分点。按队列终身建模，避免个卒中省下15,000个伤残加权年（权重0.32个 YLD 加致死卒中个 YLL）。

```
HALE contribution ≈ 15,000 healthy years / 500,000 people
                  ≈ 0.03 years (≈ 11 days) of HALE per enrolled person
```

11天听上去很小——但勒人群规模浪，国家指标就是搿能动个：部委买个是成百万个小小人均增益。搿笔算术也说明为啥**覆盖面占主导**：效果高一倍、入组只有十分之一个干预，对 HALE 个推动少五倍。参见[覆盖与公平](../覆盖与公平/)。

## 搭软件工程个关系

HALE 是一种机队健康指标模式：**预期服务寿命 × 其中健康度过个比例**。平台团队好对整个资产算“健康服务期望寿命”——服务预期运行个年数，扣脱处于降级、弃用或事故状态个辰光（权重来自 SLO 缺口）。伊拿可靠性从点可用性改成终身健康，把修复指向拖低资产 HALE 个系统。

## 常见个坑

- **HALE 动得慢、原因多**——呒没任何单项干预能可测地“推动 HALE”；要主张建模贡献，勿是国家统计数。
- **患病率数据滞后**好多年；最近个进步勿会出现勒官方 HALE 里。
- **跨国比 HALE**，健康状态测量方法勿同，非常危险；勒一个体系内做纵向用。

## 来源

- WHO indicator registry: HALE. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/66>
- Global Burden of Disease study (IHME). <https://www.healthdata.org/research-analysis/gbd>
