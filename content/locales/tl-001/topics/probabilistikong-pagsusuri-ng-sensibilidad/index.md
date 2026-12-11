# Probabilistikong Pagsusuri ng Sensibilidad (PSA)

Nagtatakda ang PSA ng distribusyon ng probabilidad sa bawat di-tiyak na parametro, sabay-sabay na kumukuha ng sample sa lahat nang libu-libong beses (Monte Carlo), at iniuulat ang *probabilidad* na ang isang opsiyon ang pinakamahusay — sa halip na iisang tantya.

## Bakit ito mahalaga

*Hinihingi* ng reference case ng NICE ang PSA. Sinasagot ng deterministikong pagsusuri ang "paano kung mali ang isang input?"; sinasagot ng PSA ang "kung isasaalang-alang ang lahat ng hindi natin alam nang sabay-sabay, gaano kalamang na tama ang pasya natin?" Ang tatak na output nito, ang **cost-effectiveness acceptability curve (CEAC)**, ay nagpaplot ng probabilidad na sulit ang opsiyon laban sa hangganan ng kahandaang magbayad — ginagawang "78% ang tsansang tama ito sa £30,000/QALY" ang "£24,000/QALY ang ICER."

## Ang matematika

```
For each of N draws (N ≈ 10,000):
  sample every parameter θ from its distribution
    (costs ~ Gamma, probabilities ~ Beta, utilities ~ Beta, effects ~ Normal/logNormal)
  compute NMB_j(θ) = λ × Effect_j(θ) − Cost_j(θ) for each option j

CEAC_j(λ) = fraction of draws in which option j has the highest NMB at threshold λ
```

Tingnan ang [netong benepisyong pera](../netong-benepisyong-pera/) para sa NMB at ang [mga hangganan ng kahandaang magbayad](../mga-hangganan-ng-kahandaang-magbayad/) para sa λ.

## Halimbawang kinuwenta

Business case ng paglipat ng platform. Tatlong di-tiyak na input:

```
Migration cost      ~ Gamma,  mean £800k, sd £200k
Annual benefit      ~ Normal, mean £350k, sd £150k
Benefit duration    ~ Uniform, 3–6 years
```

Para sa bawat isa sa 10,000 draw, kuwentahin ang netong benepisyo = tagal × taunan − gastos (inalis ang diskuwento para malinaw). Mga halimbawang resulta:

```
Mean net benefit:      £775k
Probability net > 0:   0.86
5th–95th percentile:  −£180k … +£1.9M
```

Sinabi ng iisang tantya na "halatang oo." Sinasabi ng PSA na "86% oo, may tunay na buntot kung saan lugi tayo ng £180k+" — na siyang kailangan ng may-ari ng portfolio, at pinepresyuhan nito ang katwiran sa pagpapatakbo muna ng discovery spike (tingnan ang [EVPI](../inaasahang-halaga-ng-perpektong-impormasyon/)).

## Kaugnayan sa software engineering

Pinagkakatiwalaan na ng mga inhinyero ang Monte Carlo sa pagtataya ng paghahatid (mas mahusay ang throughput sampling kaysa iisang tantya). Palawigin ang parehong makinarya sa pera: mga distribusyon sa paggamit, natipid na oras, at suweldo, pagkatapos iulat ang "probabilidad na netong positibo ang puhunan sa platform" sa halip na ROI na may huwad na katumpakan. Ang kurbang gaya ng CEAC — probabilidad ng pagiging pinakamahusay na opsiyon bilang function ng pagpapahalaga ng organisasyon sa isang oras ng inhinyero — ay talagang mas mahusay na artepakto para sa komite ng pondo kaysa sa anumang iisang bilang.

## Mga patibong

- **Basurang distribusyon**: ang PSA na may imbentong standard deviation ay deterministikong pagsusuring nakasuot ng lab coat. Ibatay ang pagkalat sa datos o sa istrukturadong pagkuha ng opinyon ng eksperto.
- **Pagbalewala sa korelasyon** ng mga parametro (karaniwang magkaugnay ang mataas na paggamit at malaking natipid na oras); minamaliit ng independiyenteng sampling ang panganib sa buntot.
- **Mean lang ang iniuulat** ng simulasyon — ang buong punto ay ang distribusyon at probabilidad ng pasya.

## Mga sanggunian

- Fenwick E, Claxton K, Sculpher M. "Representing uncertainty: the role of cost-effectiveness acceptability curves." Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11316594/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
