# 自建定外購

自建定外購係喺貼現 [TCO](../總持有成本/)、交付時間同風險上，結構化比較自訂開發同商業購置。實證先驗好一面倒：**實際建造成本通常超出預測30至40%**，買返嚟嘅方案部署快40至60%，而 MIT 2025年 GenAI 研究發現購買嘅 AI 工具成功率約67%，內部自建成功率約三分之一。

## 點解重要

衞生系統不斷面對呢個決定（NHS 講法係「make vs commission」），工程機構系統性咁錯向自建方向——因為建造者估建造、唔估 [TCO](../總持有成本/)，亦因為建嘢好玩啲。經濟框架逼出老實比較：兩個選項喺同一範圍定價、兩者都風險調整、*時間差以[延誤成本](../延誤成本/)定價*——呢項最常決定答案亦最常漏。

## 數學

```
Compare over the same 3–5 year horizon, discounted:

NPV_option = PV(benefits, shifted by time-to-value) − PV(TCO)

Risk adjustments (Green Book "optimism bias" pattern):
  build cost × 1.3–1.4        (overrun prior)
  build time-to-value + 40–60% (deployment delay prior)
  buy: add integration reality-check and exit costs instead

Decision drivers, in the order they usually decide:
  1. differentiation — is this capability your product, or plumbing?
  2. time-to-value × CoD
  3. risk-adjusted TCO
```

## 實例

一間信託機構需要電子同意系統。外購：SaaS 每年£150k，3個月上線。自建：估£600k + 每年£120k維護，12個月上線。

```
Risk-adjusted build: 600k × 1.35 = £810k; time-to-value ≈ 18 months
5-yr TCO:  buy = 150k × 5 = £750k
           build = 810k + 120k × 5 = £1,410k
Delay term: consent digitization saves £25k/month; build arrives 15 months
            later → CoD = 15 × 25k = £375k

Effective comparison: £750k vs £1,785k — buy wins by ~£1M, and the largest
single term after the build itself is the delay cost nobody had priced.
```

當能力係差異化（你產品嘅核心算法）、冇供應商滿足一個硬約束（臨床安全、數據駐留），或者供應商鎖定風險嚴重而且已定價，自建仍然啱。

## 同軟件工程嘅關係

可轉移嘅衞生經濟紀律有三樣：**先驗為本嘅風險調整**（30至40%超支上調就係軟件版 Green Book 樂觀偏差——機械咁套，為例外辯護，唔好由例外出發）；**對照老實**（建造嘅替代唔係「乜都冇」，係最好嘅可買方案——見[機會成本](../機會成本/)）；同**成本比較前先做等效測試**（如果買同建真係滿足同一規格，就係[成本最小化分析](../成本最小化分析/)，平嗰個贏；唔係嘅話，結果差異要估值，唔係斷言）。

## 常見陷阱

- **供應商牌價同未風險調整嘅自建估計比**——雙重偏幫自建。
- **內部勞力零定價**（「團隊本身喺度」）。
- **兩邊嘅鎖定冇定價**：供應商離場成本，亦包括自建嘅巴士因子同維護年期。
- **身分驅動嘅自建**：為水喉工程聲稱「呢個係我哋核心」——用客戶會唔會察覺嚟測試差異化。

## 資料來源

- Build-vs-buy TCO analyses. <https://neontri.com/blog/build-vs-buy-software/>
- MIT GenAI divide findings (buy-vs-build success rates). <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- HM Treasury Green Book (optimism bias). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
