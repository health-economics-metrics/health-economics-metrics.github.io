# Inaasahang Halaga ng Impormasyon mula sa Sample (EVSI)

Ang EVSI ang halaga ng isang *tiyak na iminumungkahing pag-aaral* — ibinigay na disenyo, ibinigay na laki ng sample — bago ito patakbuhin, kabaligtaran ng [EVPI](../inaasahang-halaga-ng-perpektong-impormasyon/), na nagpepresyo sa tuwirang pag-alis ng lahat ng kawalang-katiyakan. Sinasagot ng EVSI ang tanong na talagang kinakaharap ng nagpopondo ng pananaliksik: "sulit ba *ang* pagsubok na *ito*, sa *ganitong* laki, sa gastos nito?"

## Bakit ito mahalaga

Sinasabi ng EVPI ang kisame ng maaaring halaga ng anumang pananaliksik; hindi nito kailanman sinasabi kung lumalampas ang pagsubok na nasa harap mo. Ang pambansang tagapondo ng pananaliksik na pumipili sa pagitan ng pilot na 50 pasyente at tiyak na pagsubok na 500 pasyente ay kailangang malaman ang halaga ng *bawat tiyak na disenyo*, hindi lang ang halaga ng pagiging marunong sa lahat. Ibinibigay ng EVSI ang bilang na iyon, at dahil lumalaki ito kasabay ng sample, nahahanap ng tagapondo ang laki ng sample na nagpapalaki sa inaasahang netong benepisyo sa halip na manghula.

Ito rin ang dahilan kung bakit laging mas mababa o kapantay ng EVPI ang EVSI: bahagya lang malulutas ng may-hangganang sample ang kawalang-katiyakan, at ang pag-aaral na mukhang mas mahalaga pa sa perpektong impormasyon ay palatandaang mali ang kuwenta, hindi tunay na resulta.

## Ang matematika

```
General:
EVSI(n) = E_data[ max_d E_θ|data[NB(d,θ)] ]  −  max_d E_θ[NB(d,θ)]
  (nested expectation: outer over possible study results, inner over the
  posterior belief about θ after seeing that result — usually estimated by
  nested Monte Carlo / Bayesian updating over probabilistic sensitivity
  analysis draws)

Closed-form normal approximation (single uncertain parameter, conjugate
normal-normal model — a standard shortcut, not exact for every model):
EVSI(n) = EVPI × n / (n + n0)

n  = proposed study's sample size
n0 = "prior-equivalent sample size" — the size of an imaginary sample that
     would carry the same information as the current prior, derived from
     the ratio of data variance to prior variance
ENBS(n) = EVSI(n) − Cost(n)
Population EVSI = per-decision EVSI × decisions affected
```

Nakasalansang inaasahan ang pangkalahatang anyo dahil di-tiyak din ang magiging resulta ng pag-aaral: kailangan mong mag-average sa bawat posibleng datasetang maaaring lumabas, at sa bawat isa kuwentahin muli ang pinakamahusay na pasya batay sa na-update na (posterior) paniniwala. Ipinagpapalit ng closed-form na normal approximation ang gastos sa pagkuwentang iyon sa iisang ratio, na balido kapag ang di-tiyak na parametro at datos ay (halos) normal ang distribusyon at conjugate — kaginhawahan, hindi unibersal na batas. Ang buong nakasalansang Monte Carlo ang pangkalahatang paraan kapag hindi natutupad ang palagay. Tingnan ang [probabilistikong pagsusuri ng sensibilidad](../probabilistikong-pagsusuri-ng-sensibilidad/) para sa mga draw ng PSA na karaniwang pinagbabatayan ng tantya ng EVSI.

## Halimbawang kinuwenta

Batay sa halimbawa ng [EVPI](../inaasahang-halaga-ng-perpektong-impormasyon/) — pagpapakalat ng AI documentation assistant sa 5,000 klinisyan, kung saan £1.2M ang EVPI — isulat ang parehong EVPI sa buong libra: **EVPI = £1,200,000**.

May iminumungkahing pilot na 50 klinisyan. Mula sa ratio ng variance ng naunang paniniwala at katumpakan ng sukat ng pilot, lumalabas na ang katumbas na laki ng sample ng naunang paniniwala ay `n0 = 75`:

```
EVSI(50) = 1,200,000 × 50 / (50 + 75)
         = 1,200,000 × 50 / 125
         = 1,200,000 × 0.4
         = £480,000
```

£120,000 ang gastos ng pilot:

```
ENBS = EVSI − Cost = 480,000 − 120,000 = £360,000
```

Malinaw na positibong ENBS: pondohan ang pilot. Kung mauulit ang parehong pasya sa pagbili sa 3 katulad na rehiyonal na trust, lumalaki ang halaga ng pilot:

```
Population EVSI = 480,000 × 3 = £1,440,000
```

## Kaugnayan sa software engineering

Ang EVSI ang ekonomiya ng pagpili kung *gaano kalaki* ang pilot o A/B test, hindi lang kung patatakbuhin ba:

- **Pasya ng laki ng sample bilang puhunan.** Magkaibang "pag-aaral" ang 50-user na beta at 5,000-user na yugtong pagpapakalat na may magkaibang EVSI at gastos — pinahihintulutan ng EVSI na ihambing ang mga ito sa iisang batayan sa halip na laging ipagpalagay na "mas mabuti ang mas maraming datos."
- **ENBS, hindi EVSI lang, ang pagsubok sa pagkomisyon.** Mahinang panukala ang pag-aaral na mataas ang EVSI pero kinakain ng gastos ang karamihan nito; ang tuntunin ay inaasahang netong benepisyo ng sampling, gaya ng business case na ibinabawas ang gastos sa benepisyo sa halip na iulat ang benepisyo lang.
- **Hayag ang lumiliit na balik.** Dahil tumataas ang EVSI(n) kasabay ng `n/(n+n0)`, hindi kailanman nadodoble ang halaga kapag dinoble ang laki ng pilot — pormal na bersiyon ng kutob ng inhinyero na lumiliit ang marginal na halaga ng impormasyon sa mas malaking eksperimento.

## Mga patibong

- **Paglalapat ng normal approximation sa labas ng mga palagay nito.** Balido lang ito sa halos-conjugate, iisang-parametrong kawalang-katiyakan; ang tunay na di-linear o maraming-parametrong modelo ng pasya ay nangangailangan ng buong nakasalansang Monte Carlo, hindi ng pintasang ito.
- **Paghahambing ng EVSI sa gastos na pera lang.** Dapat timbangin ang EVSI laban sa *buong* gastos ng pag-aaral, kasama ang sariling gastos ng pagkaantala ng pasya — tingnan ang [gastos ng pagkaantala](../gastos-ng-pagkaantala/) — hindi lang ang invoice.
- **Pagtrato sa EVSI &gt; EVPI bilang tunay na natuklasan.** Hindi kailanman lalampas ang EVSI sa EVPI ayon sa pagkakabuo; ang kuwentang naglalabas nito ay bug sa modelo, hindi tuklas.

## Mga sanggunian

- Ades AE, Lu G, Claxton K. "Expected value of sample information calculations in medical decision modeling." Medical Decision Making 2004;24(2):207-27.
- Willan AR, Pinto EM. "The value of information and optimal clinical trial design." Statistics in Medicine 2005;24(12):1791-806.
- Strong M, Oakley JE. "When is a model-based value of information analysis feasible?" Medical Decision Making 2014.
