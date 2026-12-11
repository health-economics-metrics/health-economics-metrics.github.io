# Inaasahang Halaga ng Perpektong Impormasyon (EVPI)

Ang EVPI ang pinakamalaking halagang dapat bayaran ng nagpapasya para alisin ang kawalang-katiyakan bago magpasya — ang pormal na presyo ng "mag-aral muna tayo."

## Bakit ito mahalaga

Laging humaharap sa pagpili ang mga sistemang pangkalusugan: gamitin na ngayon batay sa di-ganap na ebidensiya, o pondohan muna ang dagdag na pananaliksik. Binibigyan ng EVPI ng bilang ang ikalawang opsiyon. Kung £50,000 ang EVPI at £2 milyon ang iminumungkahing pagsubok, gamitin na ngayon. Kung £20 milyon ang EVPI, mura ang pagsubok. Ang parehong tanong — "dapat ba nating i-pilot ito bago ipakalat?" — ay lumilitaw sa bawat pasya tungkol sa enterprise tool, at halos walang nagpepresyo rito. Para sa pagpepresyo ng opsiyong palawakin ang proyekto sa kalaunan, sa halip na opsiyong mangalap muna ng impormasyon, tingnan ang [Pagpapahalaga sa Totoong Opsiyon](../pagpapahalaga-sa-totoong-opsiyon/).

## Ang matematika

Ang EVPI ang agwat ng pagpapasya nang may perpektong pananaw sa hinaharap at ng pagpapasya ngayon batay sa inaasahan:

```
EVPI = E_θ[ max_j NMB(j, θ) ]  −  max_j E_θ[ NMB(j, θ) ]

θ        = uncertain parameters (with their joint distribution)
NMB(j,θ) = net monetary benefit of option j given θ
```

Unang termino: average ng pinakamahusay na bayad sa bawat posibleng mundo (laging tama ang pili mo). Ikalawang termino: bayad ng iisang opsiyong pinakamahusay sa average (kailangan mong pumili na ngayon). Laging EVPI ≥ 0. Ang EVPI sa populasyon ay pinararami sa bilang ng apektadong pasya. Tuwirang kinukuwenta mula sa mga draw ng [PSA](../probabilistikong-pagsusuri-ng-sensibilidad/).

## Halimbawang kinuwenta

Ipakalat o hindi ang AI documentation assistant sa 5,000 klinisyan. Dalawang mundo:

```
World A (p = 0.6): assistant saves 20 min/day → NMB of rollout = +£8M
World B (p = 0.4): assistant saves ~0 (workflow friction) → NMB of rollout = −£3M
NMB of "don't roll out" = £0 in both worlds.
```

Magpasya ngayon: E[NMB ng pagpapakalat] = 0.6 × 8 − 0.4 × 3 = **+£3.6M** → ipakalat.

Sa perpektong impormasyon: sa mundo A piliin ang pagpapakalat (+£8M), sa mundo B wala (£0). Inaasahang halaga = 0.6 × 8 + 0.4 × 0 = **£4.8M**.

```
EVPI = 4.8M − 3.6M = £1.2M
```

Siguradong sulit ang mahigpit na 3-buwang pilot na £150,000 na malaki ang nalulutas kung aling mundo ang kinalalagyan mo — at hindi sulit ang anumang pilot na higit sa £1.2M, gaano man kaingat.

## Kaugnayan sa software engineering

Ang EVPI ang ekonomiya ng spike, pilot, A/B test, at proof-of-concept. Dalawang praktikal na tuntunin ang bunga nito:

- **Sulit pondohan ang pilot kung maaaring talagang magbago ang pasya.** Kung ipakakalat mo anuman ang resulta, EVPI = 0 at palabas lang ang pilot.
- **Limitahan ang gastos sa pilot sa EVPI.** Ang halaga ng impormasyon ay nililimitahan ng halaga ng pasyang sinusuportahan nito.

Pinalalawak ito ng partial EVPI (EVPPI) sa iisang parametro: "magkano ang halaga ng pagtiyak sa bilang ng natipid na oras?" — na nagsasabi kung ano ang dapat sukatin ng pilot. Para sa pagpepresyo ng *tiyak* na iminumungkahing pag-aaral sa halip na pag-alis ng lahat ng kawalang-katiyakan, tingnan ang [EVSI](../inaasahang-halaga-ng-impormasyon-mula-sa-sample/).

## Mga patibong

- **Pagpapatakbo ng pilot na walang nakakabit na tuntunin sa pagpapasya** — walang halaga, ayon sa kahulugan, ang impormasyong hindi makapagbabago sa pili.
- **Pagbalewala sa gastos ng pagkaantala sa pangangalap ng impormasyon**: ipinagpapaliban ng 6 na buwang pilot ang 6 na buwang benepisyo ([gastos ng pagkaantala](../gastos-ng-pagkaantala/)); netong halaga ng pilot = nalutas na EVPI − gastos ng pagkaantala − gastos ng pilot.
- **Pagtrato sa EVPI bilang pagtataya.** Itaas na hangganan ito ng halaga ng impormasyon, hindi tantya ng maihahatid ng isang tiyak na pag-aaral.

## Mga sanggunian

- Claxton K. "Exploring uncertainty in cost-effectiveness analysis." PharmacoEconomics 2008. <https://pubmed.ncbi.nlm.nih.gov/18279550/>
- York Health Economics Consortium glossary: EVPI. <https://yhec.co.uk/glossary/expected-value-of-perfect-information-evpi/>
