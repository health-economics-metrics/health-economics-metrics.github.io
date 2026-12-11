# 跨币种 ICER 比较

拿一国货币算出个 [ICER](../增量成本效果比/) 搭另一国个[支付意愿阈值](../支付意愿阈值/)比——或者合并跨国试验收集个成本数据——需要一个明确、可审计个货币换算步骤。换算方法弄错，同一份证据就能翻转采用决定，哪怕临床搭成本数据啥也呒没变。

## 为啥重要

ISPOR 跨国临床试验方法指南（Willke 等，*Health Economics*，1998）建议：跨国比较资源个真实经济价值辰光，用**购买力平价（PPP）**——勿是市场汇率——换算资源成本；市场外汇汇率留给伊本来个用途：模拟真实个跨境现金支付流。两样混淆是跨国 HTA 方法学里最常见个错误之一，正是因为对呒没读过指南个人，两个看上去侪是“汇率”，而电子表格勿会拦侬做错。

## 数学

```
icer_in_local_currency = convert(icer_in_source_currency, conversion_factor)

conversion_factor should be:
  PPP conversion factor  — for comparing real economic value of resources
                            across countries (ISPOR-recommended for
                            multinational CEA)
  market FX rate         — only for actual cross-border cash payments

adopt if icer_in_local_currency < local_threshold
```

决策规则本身是普通个 [ICER 阈值规则](../支付意愿阈值/)——`假使 ICER &lt; λ 就采用`——本主题处理个方法学问题完全是关于*用阿个换算因子*来得出规则所套个 `icer_in_local_currency` 数字。

## 实例

一项美国试验个药物 ICER 是 $45,000/QALY。一个假想进口国设定自家个示例阈值 £34,000/QALY（仅本例个假想国别数字——真实阈值因国而异、随时间变化，总归要注明来源搭日期）。

**用 PPP 换算因子0.72**（仅本实例示意）：$45,000 × 0.72 = £32,400/QALY。£32,400 &lt; £34,000 → **采用**。

**改用市场汇率0.79**（示意）：$45,000 × 0.79 = £35,550/QALY。£35,550 &gt; £34,000 → **拒绝**。

同一个 $45,000/QALY 个 ICER，PPP 换算得出采用决定，市场汇率换算得出拒绝决定。搿就是具体说明为啥 ISPOR 指南把换算因子个选择当作方法学浪有分量个事体——勿是四舍五入个细节，也勿应该藏勒一个呒没人复核个电子表格公式里。

## 搭软件工程个关系

搿是一个熟知工程领域个卫生经济学镜像：商业软件里 i18n/l10n 多币种定价正确性——SaaS 定价页绝勿能悄悄拿 `$` 金额搭 `£` 价格比。构造良好个 `Money` 类型提供个类型级保证——比较方法拒绝比较币种勿匹配个值，强制先做明确换算——跟搿搭卫生经济学个方法学要点直接平行：勿要跨币种比未换算个数字，也勿要让换算步骤隐含或者呒没记录。

## 常见个坑

- **悄悄比较勿同货币个金额**：临时电子表格 HTA 工作里，呒没换算就拿美元数字减或者比英镑数字——真正识别货币个 `Money` 类型从构造浪就抓得住搿类 bug，勿会让伊静静错下去。
- **混淆市场汇率搭 PPP**：按 ISPOR 指南，跨国 HTA 方法最常见个单一错误——两个数字好差得蛮远，回答个问题也勿同（真实经济价值对实际现金流）。
- **勿给用个汇率或 PPP 指数注日期**：两样侪随时间动，所以引用个任何换算因子侪要像本仓库给别个基准数字（Green Book 碳价值、避免一例死亡价值等）那样注日期。

## 来源

- Willke RJ, Glick HA, Polsky D, Schulman K. "Estimating country-specific cost-effectiveness from multinational clinical trials." *Health Economics*. 1998;7(6):481-93.
- OECD, Purchasing Power Parities (PPP) data. <https://www.oecd.org/en/data/indicators/purchasing-power-parities-ppp.html>
