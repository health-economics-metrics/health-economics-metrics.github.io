# Paghahambing ng ICER sa Magkaibang Pera

Ang paghahambing ng [ICER](../incremental-cost-effectiveness-ratio/) na kinuwenta sa pera ng isang bansa laban sa [hangganan ng kahandaang magbayad](../mga-hangganan-ng-kahandaang-magbayad/) ng iba — o pagsasama ng datos ng gastos mula sa pagsubok sa maraming bansa — ay nangangailangan ng hayag at masusuri na hakbang ng conversion ng pera. Kapag mali ang paraan, maaaring baligtarin ng parehong ebidensiya ang pasya, kahit walang nagbago sa datos na klinikal o gastos.

## Bakit ito mahalaga

Inirerekomenda ng gabay sa paraan ng ISPOR para sa mga klinikal na pagsubok sa maraming bansa (Willke et al., *Health Economics*, 1998) ang pag-convert ng gastos ng rekurso gamit ang **purchasing power parity (PPP)** — hindi palitan sa pamilihan — kapag inihahambing ang tunay na pang-ekonomiyang halaga ng rekurso sa mga bansa, at ireserba ang palitang foreign exchange sa talagang gamit nito: pagmomodelo ng tunay na daloy ng bayad sa pagitan ng mga bansa. Ang pagkalito sa dalawa ay isa sa pinakakaraniwang pagkakamali sa metodolohiya ng HTA sa maraming bansa, dahil parehong mukhang "ang exchange rate" sa hindi nakabasa ng gabay, at hindi ka pinipigilan ng spreadsheet na gawin itong mali.

## Ang matematika

```
icer_in_local_currency = convert(icer_in_source_currency, conversion_factor)

conversion_factor should be:
  PPP conversion factor  — for comparing real economic value of resources
                            across countries (ISPOR-recommended for
                            multinational CEA)
  market FX rate         — only for actual cross-border cash payments

adopt if icer_in_local_currency < local_threshold
```

Ang mismong tuntunin ng pasya ay ang karaniwang [tuntunin ng hangganan ng ICER](../mga-hangganan-ng-kahandaang-magbayad/) — `adopt if ICER &lt; λ` — ang tanong sa metodolohiya na tinatalakay ng paksang ito ay tungkol lang sa *aling salik ng conversion* ang gagawa ng bilang na `icer_in_local_currency` na pinaglalapatan ng tuntunin.

## Halimbawang kinuwenta

$45,000/QALY ang ICER ng gamot mula sa pagsubok sa US. Nagtakda ang isang hipotetikal na bansang umaangkat ng sariling halimbawang hangganan na £34,000/QALY (hipotetikal na bilang para sa halimbawang ito lang — magkakaiba ang tunay na hangganan sa bawat bansa at nagbabago sa panahon, at dapat laging may pinagkunan at petsa).

**Gamit ang salik na PPP na 0.72** (halimbawa lang): $45,000 × 0.72 = £32,400/QALY. £32,400 &lt; £34,000 → **gamitin**.

**Gamit ang palitan sa pamilihan na 0.79** (halimbawa): $45,000 × 0.79 = £35,550/QALY. £35,550 &gt; £34,000 → **tanggihan**.

Iisang ICER na $45,000/QALY ang nagbubunga ng pasyang gamitin sa conversion na PPP at tanggihan sa palitang FX. Ito ang kongkretong paglalarawan kung bakit itinuturing ng gabay ng ISPOR na mahalaga sa metodolohiya ang pagpili ng salik — hindi detalye ng pag-round, at hindi dapat iwang pahiwatig sa pormula ng spreadsheet na walang nagsusuri.

## Kaugnayan sa software engineering

Salamin ito sa ekonomiyang pangkalusugan ng kilalang larangan sa inhinyeriya: ang kawastuhan ng pagpepresyo sa maraming pera sa i18n/l10n ng komersiyal na software, kung saan hindi dapat tahimik na ikumpara ng pahina ng presyo ng SaaS ang halagang `$` sa presyong `£`. Ang garantiyang antas-ng-type ng mahusay na `Money` — mga paraan ng paghahambing na tumatangging maghambing ng magkaibang pera at pinipilit ang hayag na conversion muna — ay tuwirang kahanay ng puntong metodolohikal dito: huwag ihambing ang di-pa-kinonvert na bilang sa magkaibang pera, at huwag hayaang pahiwatig o walang dokumento ang hakbang.

## Mga patibong

- **Tahimik na paghahambing ng halaga sa magkaibang pera**: gawaing HTA sa spreadsheet na nagbabawas o naghahambing ng dolyar at libra nang walang conversion muna — uri ng bug na nahuhuli ng tunay na `Money` na may kamalayan sa pera mismo sa pagkakabuo sa halip na iwang tahimik na mali.
- **Pagkalito sa palitan sa pamilihan at PPP**: ang pinakakaraniwang pagkakamali sa HTA sa maraming bansa ayon sa ISPOR — malaki ang maaaring agwat ng dalawang bilang at magkaibang tanong ang sinasagot (tunay na pang-ekonomiyang halaga laban sa aktuwal na daloy ng pera).
- **Hindi paglalagay ng petsa sa ginamit na palitan o indeks ng PPP**: parehong gumagalaw ang mga ito, kaya dapat may petsa ang anumang binanggit na salik, gaya ng pagpetsa ng repo na ito sa iba nitong batayang bilang (halaga ng carbon ng Green Book, halaga ng naiwasang pagkamatay, atbp.).

## Mga sanggunian

- Willke RJ, Glick HA, Polsky D, Schulman K. "Estimating country-specific cost-effectiveness from multinational clinical trials." *Health Economics*. 1998;7(6):481-93.
- OECD, Purchasing Power Parities (PPP) data. <https://www.oecd.org/en/data/indicators/purchasing-power-parities-ppp.html>
