# Ekonomiya ng Yunit sa Cloud (FinOps)

Isinasalin ng ekonomiya ng yunit sa cloud ang hilaw na gastos sa cloud tungo sa **gastos bawat yunit ng output** — bawat customer, transaksiyon, nalutas na kaso, token. Ito ang kakayahang FinOps na ginagawang "£0.83 ang paglilingkod sa isang pasyente" ang "£400k/buwan ang bayarin sa AWS."

## Bakit ito mahalaga

Hindi masasagot ng kabuuang gastos ang mahahalagang tanong: humuhusay ba o humihina ang kahusayan ng produkto? Pinabubuti o sinisira ba ng paglago ang margin? Magkano ang dapat singilin? Sinasagot lahat ng gastos bawat yunit. Para sa digital health, ang "gastos bawat nalutas na kaso" *ay* gastos bawat yunit ng serbisyong pangkalusugan — tuwirang maihahambing sa mga bilang ng [National Cost Collection](../pambansang-taripa-at-gastos-bawat-yunit/) na ginagamit ng commissioner sa bawat ibang serbisyo, kaya likas na wika ito sa pagpepresyo ng digital na daanan laban sa tradisyonal.

## Ang matematika

```
Unit cost = total allocated cost (incl. shared/platform costs) / units delivered

Two families:
  resource-efficiency units: cost/GB stored, cost/vCPU-hour, cost/token,
                             cost/build-minute
  business units:            cost/customer, cost/transaction, cost/consultation,
                             cost/case-resolved

Marginal vs average discipline applies (marginal-vs-average-cost.md):
committed/reserved spend makes marginal unit cost ≈ 0 until the next
commitment step — price expansion decisions at marginal, efficiency
trends at average.
```

## Halimbawang kinuwenta

Serbisyo ng digital triage: gastos sa cloud £62,000/buwan (compute £30k, datos £18k, bahagi ng pinagsasaluhang platform £14k), humahawak ng 380,000 episodyo ng triage/buwan:

```
Average cost per episode = 62,000 / 380,000 ≈ £0.163

Commissioner comparison: telephone triage ≈ £8–12/call, GP consultation ≈ £42
→ digital episode runs at ~2% of the cheapest human alternative — the
channel-shift economics of gds-service-metrics.md, from the cost side.

Trend check: last year £0.21/episode at 240k episodes → improving scale
economics (fixed platform costs amortizing), worth a headline in the QBR.
```

## Kaugnayan sa software engineering

Sa ekonomiya ng yunit nababasa ng pananalapi ang mga pili sa inhinyeriya: kalamangan sa presyo ang arkitekturang nagpapahati ng gastos bawat episodyo; bombang may orasan na dito lang nakikita ang lumalaki nang super-linear. Mga gawing nalilipat mula sa pagkuwenta sa kalusugan: **ilathala ang mga tuntunin ng paglalaan** (binaluktot ng pinagsasaluhang gastos ang bilang bawat yunit hanggang sapamantayan ng PLICS ang pagkuwenta sa antas ng pasyente — kailangan ng paglalaan mo ng gastos ng platform ang parehong higpit); **pumili ng yunit na iniisip ng mamimili** (episodyo ang binibili ng commissioner, hindi vCPU); at ipakain ang gastos bawat yunit sa bawat modelo ng [ICER](../incremental-cost-effectiveness-ratio/) at [epekto sa badyet](../pagsusuri-ng-epekto-sa-badyet/) bilang awtoritatibong denominator. Sa mga feature ng AI, token ang yunit — tingnan ang [ekonomiya ng yunit ng inference](../ekonomiya-ng-yunit-ng-inference/).

## Mga patibong

- **Pagbalewala sa pinagsasaluhang gastos**: minamaliit nang 30–50% ang gastos bawat yunit na walang platform/seguridad/on-call, at guguho sa audit.
- **Palamuting denominator**: nagpapabango ang "gastos bawat API call"; nagbibigay-alam ang "gastos bawat natapos na episodyo ng pasyente."
- **Presyong average sa marginal na pasya**: ang pagsingil sa koponan ng average na gastos bawat yunit para sa paggamit na halos libre sa gilid ay nagbubunga ng palabas ng pag-iwas sa aksaya (tingnan ang [pambansang taripa](../pambansang-taripa-at-gastos-bawat-yunit/) para sa bersiyon ng NHS ng bug na ito sa insentibo).

## Mga sanggunian

- FinOps Foundation, unit economics. <https://www.finops.org/framework/capabilities/unit-economics/>
- FinOps Foundation, introduction to cloud unit economics. <https://www.finops.org/wg/introduction-cloud-unit-economics/>
