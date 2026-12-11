# Rate ng Muling Pagpapaospital

Ang 30-araw na rate ng muling pagpapaospital ay porsiyento ng pinalabas na pasyenteng bumalik bilang emergency sa loob ng 30 araw. Ito ang kanonikal na sukatan ng *kalidad ng paglabas* ng sistemang pangkalusugan — at may tuwirang parusang pinansiyal.

## Bakit ito mahalaga

Ang muling pagpapaospital ay nangangahulugang hindi kumapit ang unang paglabas: maagang paglabas, bigong handoff ng gamot, walang follow-up, o kulang na suportang panlipunan. Hayagang pinarurusahan ito ng mga nagbabayad — binabawasan ng US Hospital Readmissions Reduction Program ang hanggang 3% ng bayad ng Medicare sa ospital; noon, hindi binabayaran ng NHS ang naiiwasang 30-araw na emergency na muling pagpasok. Kaya isa ang pag-iwas sa muling pagpasok sa iilang uri ng benepisyong *tuwirang* may kaugnayan sa pera ng tagapagbigay, hindi lang kapasidad.

## Ang matematika

```
Readmission rate = emergency readmissions within 30 days / index discharges × 100

Risk-standardized comparisons adjust for case mix; penalty programmes
compare observed vs expected for like hospitals.

Value of avoidance = avoided readmissions × (cost per readmission spell
                     + penalty exposure per readmission)
```

## Halimbawang kinuwenta

App ng suporta sa paglabas para sa heart failure (pagsubaybay sa sintomas, alerto sa timbang, paalala sa gamot, pag-akyat sa nars): 2,000 paglabas/taon, baseline na rate ng muling pagpasok 18%, 14% ang ipinakita ng pagsubok kapag may app.

```
Avoided readmissions = 2,000 × (0.18 − 0.14) = 80/year
Cost per readmission spell ≈ £3,500 → £280,000/year avoided treatment cost
Plus penalty/non-payment exposure on those spells.
App cost: 2,000 × £60 = £120,000/year

Net ≈ +£160,000/year, before any QALY claim for avoided deterioration.
```

Ang bilang na dapat ipagtanggol ay ang 4 na porsiyentong puntong epekto: dapat mula ito sa kontroladong paghahambing, dahil umuugoy ang rate ng muling pagpasok ayon sa case mix at panahon.

## Kaugnayan sa software engineering

Muling pagpapaospital ang **change failure rate** ng sistemang pangkalusugan (tingnan ang [mga sukatang DORA](../mga-sukatang-dora/)): trabahong "naipadala" at bumalik sa loob ng 30 araw. Malalim ang pagkakahawig — ang muling binuksang ticket at regression na insidente ay palatandaan ng mahinang "kalidad ng paglabas" (mahinang beripikasyon, maagang pagsara, kulang na dokumentong handoff); binabago ng pagtutuos na estilong parusa (ang nag-ayos ang nagbabayad, hindi ang tumatanggap) ang asal; at parehong natutunan ng dalawang larangan na ang pagtulak ng hilaw na throughput (mas mabilis na paglabas, mas mabilis na pagpapadala) nang hindi namumuhunan sa handoff ay ginagawa lang di-nakikitang paggawa-muli ang nakikitang pila. Nararapat ang "30-araw na rate ng muling pagbubukas" sa anumang dashboard ng koponang nagdiriwang ng cycle time.

## Mga patibong

- **Pandaraya sa muling pag-label**: muling pagpasok na nakakodigo bilang observation stay o bagong kondisyon; i-audit ang depinisyon.
- **Lahat ng sanhi laban sa kaugnay na sanhi**: kasama sa 30-araw na lahat-ng-sanhi ang talagang walang kaugnayan; karaniwang lahat-ng-sanhi ang gamit ng parusa dahil madaling dayain ang "kaugnay."
- **Pagkabulag sa case mix**: mas maraming muling pagpasok ang ospital na naglilingkod sa mas may sakit at mas mahirap na populasyon dahil sa mga bagay na hindi maaayos ng app — mag-risk adjust bago maghambing.

## Mga sanggunian

- CMS, Hospital Readmissions Reduction Program. <https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/hospital-readmissions-reduction-program-hrrp>
- NHS Digital, emergency readmissions statistics. <https://digital.nhs.uk/data-and-information/publications/statistical/compendium-emergency-readmissions>
