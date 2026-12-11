# Gumawa o Bumili

Ang build-vs-buy ay istrukturadong paghahambing ng sariling pagbuo laban sa komersiyal na pagbili, sa nadiskuwentong [TCO](../kabuuang-gastos-ng-pagmamay-ari/), oras ng paghahatid, at panganib. Isang panig ang empirikal na batayan: **karaniwang lumalampas nang 30–40% sa proyeksiyon ang aktuwal na gastos ng pagbuo**, 40–60% na mas mabilis i-deploy ang biniling solusyon, at natuklasan ng pananaliksik ng MIT sa GenAI noong 2025 na nagtagumpay nang ~67% ng pagkakataon ang biniling AI tool habang mga ikatlo lang noon ang sariling gawa.

## Bakit ito mahalaga

Palaging humaharap sa pasyang ito ang mga sistemang pangkalusugan ("make vs commission" sa wika ng NHS), at sistematikong nagkakamali sa direksiyong pagbuo ang mga organisasyon ng inhinyeriya — dahil pagbuo ang tinatantya ng bumubuo, hindi ang [TCO](../kabuuang-gastos-ng-pagmamay-ari/), at dahil mas masaya bumuo. Pinipilit ng balangkas pang-ekonomiya ang tapat na paghahambing: parehong opsiyon na pinresyuhan sa iisang saklaw, parehong inayos sa panganib, at ang *pagkakaiba ng oras na pinresyuhan bilang [gastos ng pagkaantala](../gastos-ng-pagkaantala/)* — ang terminong pinakamadalas nagpapasya at pinakamadalas nakakaligtaan.

## Ang matematika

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

## Halimbawang kinuwenta

Kailangan ng trust ng sistema ng e-consent. Bumili: £150k/taon na SaaS, tumatakbo sa 3 buwan. Bumuo: tantyang £600k + £120k/taon sa pagpapanatili, tumatakbo sa 12 buwan.

```
Risk-adjusted build: 600k × 1.35 = £810k; time-to-value ≈ 18 months
5-yr TCO:  buy = 150k × 5 = £750k
           build = 810k + 120k × 5 = £1,410k
Delay term: consent digitization saves £25k/month; build arrives 15 months
            later → CoD = 15 × 25k = £375k

Effective comparison: £750k vs £1,785k — buy wins by ~£1M, and the largest
single term after the build itself is the delay cost nobody had priced.
```

Tama pa rin ang pagbuo kapag nagpapaiba ang kakayahan (pangunahing algoritmo ng produkto mo), kapag walang vendor na nakatutugon sa mahigpit na limitasyon (klinikal na kaligtasan, tirahan ng datos), o kapag malubha at napresyuhan ang panganib ng vendor lock-in.

## Kaugnayan sa software engineering

Tatlo ang nalilipat na disiplina ng ekonomiyang pangkalusugan: **pagsasaayos ng panganib batay sa naunang datos** (ang 30–40% na dagdag sa paglampas ang optimism bias ng Green Book para sa software — ilapat nang mekanikal, ipagtanggol ang eksepsiyon sa halip na magsimula rito); **katapatan sa pinaghahambingan** (hindi "wala" ang alternatibo sa pagbuo kundi ang pinakamahusay na mabibili — tingnan ang [gastos sa pagkakataong nawala](../gastos-sa-pagkakataong-nawala/)); at **pagsubok ng pagkakatumbas bago paghahambing ng gastos** (kung talagang tumutugon sa iisang espesipikasyon ang bili at buo, [pagpapaliit ng gastos](../pagsusuri-ng-pagpapaliit-ng-gastos/) ito at panalo ang mura; kung hindi, dapat pahalagahan ang pagkakaiba ng kinalabasan, hindi lang igiit).

## Mga patibong

- **Paghahambing ng list price ng vendor sa tantya ng pagbuo na di-inayos sa panganib** — dobleng pagpabor sa pagbuo.
- **Seronpresyo ng panloob na paggawa** ("nandito na ang koponan").
- **Di-napresyuhang lock-in sa magkabilang direksiyon**: gastos ng pag-alis sa vendor, pati bus factor at tagal ng pagpapanatili ng sariling gawa.
- **Pagbuo na dulot ng pagkakakilanlan**: "pangunahin ito sa amin" na inaangkin para sa tubo — subukin ang pagpapaiba sa kung mapapansin ba ng customer.

## Mga sanggunian

- Build-vs-buy TCO analyses. <https://neontri.com/blog/build-vs-buy-software/>
- MIT GenAI divide findings (buy-vs-build success rates). <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- HM Treasury Green Book (optimism bias). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
