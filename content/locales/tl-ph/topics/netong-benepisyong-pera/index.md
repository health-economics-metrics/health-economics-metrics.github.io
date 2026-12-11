# Netong Benepisyong Pera (NMB)

Ginagawang iisang halagang pera ng NMB ang resulta ng pagiging sulit: dagdag-kalusugan na pinresyuhan sa hangganan ng kahandaang magbayad, bawas ang gastos. Ang kambal nito, ang Net Health Benefit (NHB), ay nagpapahayag ng parehong tuntunin sa yunit ng kalusugan.

## Bakit ito mahalaga

Asiwa ang mga ratio ([ICER](../incremental-cost-effectiveness-ratio/)): sumasabog malapit sa serong epekto, hindi ma-average sa mga draw ng kawalang-katiyakan, at hindi malinis na makapagraranggo ng tatlo o higit pang opsiyon. Inaayos lahat iyon ng NMB — linear ito, kaya mairaranggo ang mga opsiyon, ma-average ang mga draw ng Monte Carlo, at mahihiwalay ang mga ambag. Ito rin ang anyo ng matematikang pang-ekonomiyang pangkalusugan na alam na ng bawat inhinyero: *halaga bawas gastos*.

## Ang matematika

```
NMB = (ΔE × λ) − ΔC
NHB = ΔE − (ΔC / λ)

ΔE = incremental effect (e.g., QALYs)
ΔC = incremental cost
λ  = willingness-to-pay threshold (see willingness-to-pay-thresholds.md)

Decision rule: adopt if NMB > 0 (equivalently NHB > 0).
Among alternatives: choose the highest NMB.
```

NMB &gt; 0 ⇔ ICER &lt; λ (kapag ΔE &gt; 0), kaya magkasundo ang dalawang tuntunin — mas maayos lang kumilos ang NMB.

## Halimbawang kinuwenta

Tatlong opsiyon para sa serbisyo sa diabetes, bawat 1,000 pasyente, λ = £20,000/QALY:

```
Option           ΔC          ΔE (QALYs)   NMB = 20,000×ΔE − ΔC
App + coaching   £400,000    30           600,000 − 400,000 = £200,000
App only         £150,000    12           240,000 − 150,000 = £90,000
Extra clinics    £700,000    32           640,000 − 700,000 = −£60,000
```

Pinakamaraming QALY ang dagdag ng karagdagang klinika pero sumisira ng halaga sa hangganang ito (NMB &lt; 0). Panalo ang app + coaching. Pansining pinahihintulutan ng NMB na *iranggo ang tatlo nang sabay-sabay* — kailangan ng pairwise ICER ang pamamaraan ng hangganan sa [dominasyon at ang hangganan ng kahusayan](../dominasyon-at-ang-hangganan-ng-kahusayan/), at iisang sagot ang kalalabasan.

Tanaw na NHB sa nanalo: 30 − 400,000/20,000 = 30 − 20 = **10 netong QALY** — ang kalusugang nadagdag na higit sa malilikha sana ng parehong pera sa iba.

## Kaugnayan sa software engineering

Ang `(hours saved × loaded hourly rate) − tool cost` — ang pang-araw-araw na business case ng tool — ay literal na kuwenta ng NMB na ang λ = buong gastos ng inhinyero. Dalawang pagpapahusay ang dagdag ng ekonomiyang pangkalusugan:

- **Gawing variable ang λ, hindi constant.** Iplot ang NMB laban sa λ ("halaga ng isang oras ng inhinyero") at ipakita kung saan bumabaligtad ang pasya; mailalapat ng iba't ibang stakeholder ang sariling pagpapahalaga nang hindi inuulit ang kuwenta mo.
- **Pag-iisip na NHB**: "nakatitipid ang platform ng 5,000 oras ng inhinyero pero kumakain ng badyet na makabibili sana ng 3,000 oras ng kontratista — netong 2,000 oras" ay pinipilit ang paghahambing ng opportunity cost sa yunit ng kapasidad. Tingnan ang [gastos sa pagkakataong nawala](../gastos-sa-pagkakataong-nawala/).

## Mga patibong

- **Pagtatago ng hangganan**: walang saysay ang NMB kung hindi sinasabi ang λ; iulat ang NMB sa £20k at £30k, o iplot ang kurba.
- **Paggamit ng NMB para linisin ang maliliit na epekto**: ang napakalaking populasyon na pinarami sa napakaliit na epekto bawat tao ay maaaring magbunga ng malaking NMB — iulat din ang epekto bawat tao.
- **Pagkalimot na minamana ng NMB ang bawat kawalang-katiyakan** ng ΔC at ΔE — ipares sa [probabilistikong pagsusuri ng sensibilidad](../probabilistikong-pagsusuri-ng-sensibilidad/).

## Mga sanggunian

- York Health Economics Consortium glossary: net monetary benefit. <https://yhec.co.uk/glossary/net-monetary-benefit/>
- Stinnett AA, Mullahy J. "Net health benefits: a new framework for the analysis of uncertainty in cost-effectiveness analysis." <https://pmc.ncbi.nlm.nih.gov/articles/PMC2528971/>
