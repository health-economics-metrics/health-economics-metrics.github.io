# Mga Sukatan ng Daloy

Sinusukat ng mga sukatan ng daloy kung paano gumagalaw ang trabaho sa sistema ng paghahatid: cycle time, lead time, throughput, trabahong isinasagawa (WIP), at kahusayan ng daloy. Pinamamahalaan sila ng Little's Law — parehong matematika ng pila na namamahala sa mga kama at listahan ng paghihintay ng ospital.

## Bakit ito mahalaga

Hindi trabaho ang karamihan ng oras ng paghahatid — paghihintay ito. Palaging natutuklasan ng mga pag-aaral sa gawaing kaalaman na **5–15%** lang ng lumipas na oras aktibong ginagawa ang aytem; pila ang iba. Kaya ang pinakamurang pagpapabilis ay pag-alis ng pila, hindi pagkuha ng tao — mismong kabatirang natuklasan ng mga programa sa daloy ng pasyente tungkol sa kama. Sa anumang may [gastos ng pagkaantala](../gastos-ng-pagkaantala/), tinutukoy ng mga sukatan ng daloy kung saan naiipon ang gastos.

## Ang matematika

```
Cycle time      = t(finished) − t(started)
Lead time       = t(delivered) − t(requested)     (includes pre-work queue)
Throughput      = items completed / period
WIP             = items started but unfinished
Flow efficiency = active time / (active + wait time) × 100

Little's Law:  average WIP = throughput × average cycle time
               (equivalently: cycle time = WIP / throughput)
```

Little's Law ang pingga: sa takdang throughput, proporsiyonal na pinaiikli ng pagbawas ng WIP ang cycle time. Pinatatakbo rin nito ang ospital: `beds occupied = admissions/day × length of stay`.

## Halimbawang kinuwenta

May 40 aytem na isinasagawa ang koponan at nakatatapos ng 10/linggo: cycle time = 40/10 = 4 linggo. Naglagay sila ng limitasyon sa WIP, ibinaba sa 15: cycle time = 15/10 = **1.5 linggo** — parehong tao, parehong throughput, 62% mas mabilis, purong disiplina sa pila.

Pinresyuhan ng CoD: kung £3,000/linggo ang gastos ng pagkaantala ng bawat aytem, 2.5 linggong mas kaunti na ngayong nakapila ang bawat isa: 10 aytem/linggo × 2.5 × 3,000 = **£75,000/linggong gastos ng pagkaantala ang naalis** — mula sa pagbabago ng patakarang walang bayad.

Salamin sa ospital: 40 pagpasok/araw × 6.0 araw LOS = 240 kama; bawasan ang di-klinikal na paghihintay sa loob ng LOS tungo 5.6 araw at 16 kama ang lumuluwag ([haba ng pananatili](../haba-ng-pananatili/)) — parehong batas, parehong pingga.

## Kaugnayan sa software engineering

Ang mga sukatan ng daloy ang pinagsasaluhang wika ng delivery engineering at operasyong pangkalusugan:

- **Mga batayan sa sub-yugto ng PR** (LinearB, ~8M PR): pickup time ng elite &lt; 7h, review &lt; 6h, kabuuang cycle &lt; ~26h — purong pila ang pickup time, ang unang dapat atakehin.
- Ang **[mga listahan ng paghihintay](../epekto-sa-listahan-ng-paghihintay/)** ay backlog; ang **[RTT](../mula-pagsangguni-hanggang-gamutan/)** ay lead time; ang **[okupasyon ng kama](../natipid-na-araw-kama/)** ay WIP. Nalilipat sa magkabilang direksiyon ang pagpapahusay: limitasyon sa WIP ↔ pagpapakinis ng pagpasok; instrumentasyon ng oras sa pila ↔ pagsubaybay ng yugto ng daanan.
- Normal sa dalawang larangan ang kahusayan ng daloy na wala pang 15%, at parehong natatago dahil abala ang *tao* habang naghihintay ang *trabaho* — sukatin ang orasan ng trabaho, hindi ng manggagawa.

## Mga patibong

- **Pagsamba sa paggamit**: pinasasabog nang di-linear ang oras sa pila kapag itinulak ang paggamit ng manggagawa tungo 100% (M/M/1: hintay ∝ ρ/(1−ρ)) — kaya nababara ang ospital na 95% okupado at humihinto ang koponang 95% nakatalaga.
- **Average sa baluktot na distribusyon**: mabigat ang buntot ng cycle time; magtaya gamit ang percentile (p85), hindi mean.
- **Pagbawas ng WIP sa pagtanggi ng trabaho sa unahan** at pagtawag dito na pagbuti ng daloy — hindi naglaho ang demand, pumila lang sa labas ng sinusukat (bersiyon ng ospital: mga ambulansiyang naghihintay sa labas ng ED).

## Mga sanggunian

- Little's Law and flow metrics overviews. <https://agility-at-scale.com/safe/lpm/flow-metrics/> ; <https://getdx.com/blog/flow-metrics/>
- LinearB engineering benchmarks. <https://linearb.io/resources/engineering-benchmarks>
- Reinertsen DG, *The Principles of Product Development Flow*.
