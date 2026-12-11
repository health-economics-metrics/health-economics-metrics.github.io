# Paraang Human Capital laban sa Friction Cost Method

Ito ang dalawang nagtatagisang paraan ng pagpapahalaga sa nawalang produktibidad — dahil sa sakit, kapansanan, o kamatayan — sa mga pag-aaral ng gastos ng sakit at cost-benefit. Pinahahalagahan ng Human Capital Approach (HCA) ang lahat ng nawalang output sa buong tagal ng pagliban sa antas ng sahod; pinahahalagahan lang ito ng Friction Cost Method (FCM) sa mas maikling panahong talagang kailangan ng amo para maibalik ang produksiyon. Ang pagpili ay nagbabago sa tantya ng di-tuwirang gastos nang dalawang beses o higit pa.

## Bakit ito mahalaga

Isa sa pinakapinagtatalunang aytem sa ekonomiyang pangkalusugan ang di-tuwirang (produktibidad) gastos mismo dahil napakalayo ng sagot ng dalawang paraan. Itinuturing ng HCA ang bawat araw ng pagliban bilang araw ng output na talagang nawala sa ekonomiya, sa buong sahod sa buong tagal — o, sa kamatayan o permanenteng kapansanan, sa natitirang buhay-paggawa. Ikinakatwiran ng FCM na sa ekonomiyang may kawalan ng trabaho at maluwag na pamilihan ng paggawa, hindi talaga nababawasan ang pambansang output ng karamihan ng mahabang pagliban kapag nakapagsanay na ng kapalit o naipamahagi ang trabaho; ang "friction period" lang — panahon para maibalik ang produksiyon sa dating antas — ang tunay na kawalan. Kaya sistematikong mas mababa at mas konserbatibo ang tantya ng FCM kaysa HCA, at hindi ito mga talababang mapagpapalit: magkaibang teoriyang pang-ekonomiya ito tungkol sa kahulugan ng "nawalang produktibidad." Ito rin ang dahilan kung bakit inaalis ng [reference case ng NICE](../pagtatasa-ng-teknolohiyang-pangkalusugan/) ang gastos sa produktibidad bilang default, na iniuulat, kung iniuulat, bilang hiwalay na pagsusuri ng sensibilidad sa pananaw ng lipunan sa halip na ihalo sa ICER ng reference case — tingnan ang [pananaw ng pagsusuri](../pananaw-ng-pagsusuri/).

## Ang matematika

```
Human Capital Approach:
HCA_cost = daily_wage × days_lost

Friction Cost Method (simplified, capped-at-friction-period form):
FCM_cost = daily_wage × min(days_lost, friction_period_days)

friction_period_days = country/sector-specific estimate of time-to-restore
                        production (historically ~85 days in Dutch iMTA
                        costing guidance; varies by country and is
                        periodically re-estimated)
```

Nasa `min()` ang buong di-pagkakasundo: hindi kailanman nilalagyan ng HCA ng takip ang `days_lost`, kaya tumataas ang gastos sa buong pagliban, samantalang nililimitahan ng FCM ang binibilang na araw sa friction period, gaano man katagal ang aktuwal na pagliban.

## Halimbawang kinuwenta

Lumiban ang empleyado nang `days_lost = 180` araw, na may `daily_wage = £150`.

**Human Capital Approach**:

```
HCA_cost = 150 × 180 = £27,000
```

**Friction Cost Method**, gamit ang friction period na `friction_period_days = 85` (ang makasaysayang batayan ng Dutch iMTA, ayon sa pana-panahong muling pagtantya ng gabay):

```
FCM_cost = 150 × min(180, 85) = 150 × 85 = £12,750
```

Wala pang kalahati ng £27,000 ng HCA ang £12,750 ng FCM para sa *iisang* pagliban — ang pagpili pa lang ng paraan ay malaki nang binabago ang kaso ng gastos ng sakit, bago pa galawin ang anumang ibang palagay.

## Kaugnayan sa software engineering

Tuwirang tumutugma ito sa kung paano pinahahalagahan ng koponan ang pag-alis ng inhinyero:

- **Pagkuwenta ng attrition sa estilong HCA**: pinahahalagahan ang kawalan bilang buong suweldo ng umalis na inhinyero habang bakante ang puwesto. Ito ang payak na bersiyon ng karamihan ng modelo ng attrition, at pinalalaki nito ang kawalan sa parehong dahilan kung bakit pinalalaki ng HCA ang kawalan ng produktibidad — ipinagpapalagay na lubos na produktibo ang bakanteng kapasidad sa buong panahon at walang ibang sumalo. Tingnan ang [pagpapanatili ng manggagawa](../pagpapanatili-ng-manggagawa/), na kinukuwenta ang tanikala ng pagre-recruit, onboarding, at pagtakip sa bakante na pinagkukunan ng paraang ito.
- **Pagkuwenta sa estilong FCM**: pinahahalagahan ang kawalan sa aktuwal na oras lang ng pagpuno at pagpapahusay ng kapalit — ang "friction period" ng inhinyeriya. Ito ang mas maipagtatanggol na bilang sa business case, gaya ng FCM bilang mas konserbatibong pili sa pag-aaral ng gastos ng sakit.
- Ang pinagbabatayang disiplina ay kapareho ng sa [gastos sa pagkakataong nawala](../gastos-sa-pagkakataong-nawala/): pahalagahan ang napalitang rekurso sa tunay na nawala, hindi sa pambungad na tagal na pinarami sa rate.

## Mga patibong

- **Paghahalo ng HCA at FCM sa iisang pagsusuri, o pag-uulat ng isa lang nang hindi ibinubunyag ang pili.** Ang parehong datos ng pagliban ay maaaring magbunga ng 2x+ na pagkakaiba ayon sa paraan; dapat sabihin ang pili, hindi ibaon.
- **Paggamit ng HCA sa kasong pananaw ng lipunan nang hindi tinutukoy bilang pagsusuri ng sensibilidad.** Hayagang inaalis ng reference case ng NICE ang gastos sa produktibidad; ang tantyang HCA ay nararapat sa pagsusuri ng senaryo, hindi sa pambungad na ICER.
- **Paglalapat ng alinman sa walang bayad o di-pampamilihang trabaho (hal. pag-aalaga) nang walang pag-aayos.** Parehong gumagamit ang mga paraan ng sahod bilang kapalit ng halaga, na hindi malinis na nalilipat sa trabahong walang sahod sa pamilihan.

## Mga sanggunian

- Koopmanschap MA, Rutten FFH, van Ineveld BM, van Roijen L. "The friction cost method for measuring indirect costs of disease." Journal of Health Economics 1995;14(2):171-89.
- Drummond MF, Sculpher MJ, Claxton K, Stoddart GL, Torrance GW. "Methods for the Economic Evaluation of Health Care Programmes." 4th ed. Oxford University Press — topic on productivity costs.
- NICE health technology evaluations manual (PMG36) — reference-case perspective and optional societal-perspective guidance. <https://www.nice.org.uk/process/pmg36>
