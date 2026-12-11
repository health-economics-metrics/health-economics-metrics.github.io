# Mga Sukatan ng Serbisyo ng GDS

Iniuutos ng Service Manual ng UK Government Digital Service (GDS) ang apat na KPI sa bawat digital na serbisyo ng pamahalaan: **gastos bawat transaksiyon, kasiyahan ng user, rate ng pagkumpleto, at digital take-up**. Magkakasama, sila ang pinakamaliit na ekonomiya ng pampublikong digital na serbisyo — at ang template na minamana ng mga digital na serbisyo ng NHS.

## Bakit ito mahalaga

Nakapaloob sa mga sukatang GDS ang business case ng paglipat ng channel na nagpondo sa isang dekada ng pag-digitize ng pamahalaan: natuklasan ng Digital Efficiency Report na ~20× na mas mura ang digital na transaksiyon kaysa telepono at ~50× kaysa harapan (bilang sa lokal na pamahalaan: web £0.15, telepono £2.83, harapan £8.62). Pero lumalabas lang ang tipid kapag *natatapos* ng tao ang digital na paglalakbay (rate ng pagkumpleto) *sa halip na* gumamit ng mahal na channel (take-up) — iisang modelong pang-ekonomiya ang apat na KPI, hindi apat na dashboard.

## Ang matematika

```
Cost per transaction = total service cost / completed transactions
Completion rate      = completed / started transactions × 100
Digital take-up      = digital transactions / all-channel transactions × 100
User satisfaction    = % satisfied+very satisfied (5-point, in-service survey)

Channel-shift saving = volume × take-up shift × (cost_old_channel − cost_digital)
… minus failure demand: (1 − completion rate) × fallback channel cost
```

## Halimbawang kinuwenta

Serbisyo ng pamamahala ng appointment sa NHS: 2M transaksiyon/taon, kasalukuyang 70% telepono (£3.20/tawag) / 30% digital (£0.25). Itinaas ng muling disenyo ang digital take-up sa 55% at pagkumpleto mula 84% tungo 93%:

```
Take-up shift saving = 2M × 0.25 × (3.20 − 0.25) = £1,475,000/year

Failure-demand saving: failed digital journeys fall back to phone
  before: 2M × 0.30 × 0.16 × £3.20 = £307,200
  after:  2M × 0.55 × 0.07 × £3.20 = £246,400
  net £60,800/year — completion improvements protect the take-up gains

Satisfaction is the leading indicator: dissatisfied users revert to phone,
so a satisfaction drop forecasts take-up decay before it appears.
```

## Kaugnayan sa software engineering

Halimbawang antas-production ng [talahanayang cost-consequence](../cost-consequence-analysis/) ang apat na KPI na ito: isang sukatan ng gastos, tatlong sukatan ng kinalabasan, hindi kailanman pinagsasama sa isang marka. Mga aral sa operasyon para sa inhinyero ng produkto: **problema sa instrumentasyon ng funnel ang rate ng pagkumpleto** (nahahanap at naaayos ang bawat punto ng pag-abandona); **[ekonomiya ng yunit sa cloud](../ekonomiya-ng-yunit-sa-cloud/) ang gastos bawat transaksiyon** dagdag ang gastos ng channel na may tulong ng tauhan; **nakabalatkayong sukatan ng pagkakapantay ang take-up** — di-proporsiyonal na matatanda, may kapansanan, at mahirap ang mga user na hindi makalipat o ayaw, kaya ang agresibong pagsasara ng channel ay ginagawang pinsala sa akses ang "tipid" (tingnan ang [abot at pagkakapantay](../abot-at-pagkakapantay/)). Mekanismo rin mismo ang paglalathala ng KPI (ginagawa ng GOV.UK, bawat serbisyo): dinidisiplina ng pagiging bukas ang mga tantya gaya ng audit ng [pagsasakatuparan ng benepisyo](../pagsasakatuparan-ng-benepisyo/).

## Mga patibong

- **Take-up sa pamimilit**: itinataas ng pagsasara ng linya ng telepono ang take-up at itinatapon ang failure demand sa mga tauhan sa harap; sukatin ang gastos ng buong sistema.
- **Pagkumpletong sinukat mula sa ikalawang pahina**: pinabubango ang rate kapag sinimulan ang funnel pagkatapos ng punto ng pag-alis.
- **Gastos bawat transaksiyon na binabalewala ang assisted-digital na suporta** at paghawak ng failure demand.
- **Survey ng kasiyahan sa matagumpay na pagkumpleto lang** — karaniwang hindi umaabot sa survey ang di-nasiyahan.

## Mga sanggunian

- GOV.UK Service Manual, measuring success / mandatory KPIs. <https://www.gov.uk/service-manual/measuring-success/data-you-must-publish>
- Digital Efficiency Report. <https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report>
