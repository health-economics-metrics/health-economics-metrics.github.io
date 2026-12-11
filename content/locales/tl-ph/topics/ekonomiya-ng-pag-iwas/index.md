# Ekonomiya ng Pag-iwas

Ang ekonomiya ng pagkilos bago mangyari o lumala ang sakit. Taliwas sa inaasahan ang pangunahing natuklasan: **hindi nakatitipid ng pera ang karamihan ng pag-iwas** — bumibili ito ng kalusugan sa magandang presyo. Natuklasan ng tanyag na pagsusuri nina Cohen, Neumann at Weinstein sa NEJM na wala pang 20% ng mga interbensiyong pang-iwas ang netong nakatitipid; ang iba ay sulit lang sa pinakamainam.

## Bakit ito mahalaga

"Nakatitipid ng pera ang pag-iwas" ang pinakamadalas ulitin na maling pahayag sa patakarang pangkalusugan, at winawasak ng mga ekonomista sa kalusugan ang business case na nakatayo rito. Ang tapat na istruktura: nagkakahalaga ang pag-iwas ngayon (pag-screen sa buong populasyon, paggamot sa salik ng panganib ng mga taong hindi sana magkakasakit) at nagbabalik ng kalusugan kalaunan — karaniwan sa *magandang* gastos bawat QALY, paminsan may tipid, minsan sa napakasamang presyo. Ang pag-alam kung nasaang rehimen ka ang pagsusuri. Mahalaga ito sa komersiyo: ang produktong pang-iwas na ibinentang "nakatitipid sa NHS" ay nag-aanyaya ng audit na babagsakan nito; ang ibinentang "bumibili ng QALY sa £4,000" ay maaaring manalo sa parehong datos. Tingnan ang [mas maagang interbensiyon](../mas-maagang-interbensiyon/) para sa bersiyong nasa loob ng daanan. Bago gastusan ang programa sa pag-iwas, sinasagot muna ng [bahaging maiuugnay sa populasyon](../bahaging-maiuugnay-sa-populasyon/) ang tanong ng laki — gaano sa target na pasanin ng sakit ang maaaring maalis ng salik ng panganib na tinutugunan.

## Ang matematika

```
Net cost of prevention (per person) =
    intervention cost × everyone treated
  − downstream costs avoided × the few who would have progressed
  (both discounted — the avoided costs are years away; see
   discounting-and-time-preference.md)

Cost-saving requires: intervention cost < P(progression) × avoided cost × discount factor
Cost-effective requires only: net cost / QALYs gained < threshold
```

Ang kabalintunaan ng pag-iwas: pinararami sa buong populasyon ang gastos ng interbensiyon; naiipon lang ang benepisyo sa iilang counterfactual.

## Halimbawang kinuwenta

App sa pamamahala ng altapresyon na inaalok sa 100,000 nasa panganib na matatanda, £25/tao/taon. Sa 10 taon, pumipigil ng 400 stroke (bawat isa ay £45,000 nadiskuwento, at 3 QALY na nawala).

```
Cost:    100,000 × £25 × 10 yrs (discounted ≈ ×8.3) ≈ £20.8M
Offsets: 400 × £45,000 = £18.0M
Net cost ≈ £2.8M — NOT cost-saving

QALYs gained = 400 × 3 = 1,200
Cost per QALY = 2.8M / 1,200 ≈ £2,300/QALY — outstandingly cost-effective
```

Iisang programa, parehong totoo: nalulugi ng £2.8M na pera at bumibili ng kalusugan sa ikasampu ng hangganan ng NICE. Pondohan sa ikalawang bilang; huwag ipangako ang una.

## Kaugnayan sa software engineering

Ang shift-left na kalidad ay ekonomiya ng pag-iwas, kasama ang paalala. Naglalagay ng gastos ang review, test, at static analysis sa *bawat* pagbabago para mahuli ang isyu sa iilang sana'y naging insidente sa production. Ginagampanan ng kurba ng gastos ng depekto (10–100× bawat yugto) ang papel ng gastos ng stroke — at salamin ng kalusugan ang tapat na konklusyon: karaniwang *sulit* ang shift-left, hindi kusang *nakatitipid*, dahil karamihan ng minarkahang isyu ay hindi sana naging insidente (problema ng iilang counterfactual). Kuwentahin: kabuuang gastos ng gate bawat panahon laban sa talagang naiwasang insidente × gastos ng insidente — parehong istruktura ng halimbawa, na [NNT](../bilang-na-kailangang-gamutin/) ang yunit bawat huli.

## Mga patibong

- **Pag-angkin ng tipid gayong pagiging sulit ang sinusuportahan ng ebidensiya** — ang pangunahing pagkakamali ng pagtataguyod ng pag-iwas sa dalawang larangan.
- **Walang diskuwentong bawas sa hinaharap**: benepisyong 15 taon pa sa buong halaga.
- **Pagbalewala sa gastos ng labis na pagtuklas/paggamot**: nakakahanap din ng huwad na sakit ang pag-iwas — tingnan ang [ekonomiya ng screening](../ekonomiya-ng-screening/).

## Mga sanggunian

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- Masters R, et al. "Return on investment of public health interventions." JECH 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
