# Nadagdag na Taon ng Buhay (LYG)

Ang nadagdag na taon ng buhay ay ang dagdag na kaligtasan sa kamatayan na maiuugnay sa interbensiyon, nang walang pag-aayos sa kalidad: ang lawak sa pagitan ng mga kurba ng kaligtasan na mayroon at wala nito. Ang equal-value life year gained (evLYG) ay makabagong baryante na nagbibigay ng pantay na kredito sa lahat ng pagpapahaba ng buhay.

## Bakit ito mahalaga

LYG ang pinakahilaw na kinalabasan sa kalusugan: gaano katagal pa nabubuhay ang tao? Mahalaga ito kapag kulang ang datos ng kalidad, kapag nakikipag-usap sa mga duda sa QALY, at sa oncology kung saan ang kurba ng kaligtasan ang pangunahing output ng pagsubok. Umiiral ang **evLYG** (ginagamit ng US ICER institute kasabay ng gastos/QALY) dahil sa etikal na dahilan: pinahahalagahan ng QALY ang dagdag na taon ayon sa utility ng pasyente, kaya ang pagpapahaba ng buhay ng may kapansanan ay "mas maliit ang bilang" — pinahahalagahan ng evLYG ang bawat dagdag na taon sa takdang utility, inaalis ang diskriminasyong iyon.

## Ang matematika

```
LYG = mean survival_new − mean survival_comparator
    = area between survival curves (restricted to the time horizon)

QALY view of life extension:  extension × patient utility
evLYG view of life extension: extension × fixed utility (ICER uses ~0.851,
                              the average US population utility)
```

Parehong [idinidiskuwento](../pagdidiskuwento-at-pagpili-sa-panahon/) ang mga ito sa mga modelong pang-ekonomiya.

## Halimbawang kinuwenta

Algoritmo ng maagang babala sa sepsis sa ospital: ipinakikita ng modelo na napipigilan ng mas maagang antibiotic ang 12 pagkamatay/taon; ang average na edad ng mga pasyente ay nagbibigay ng 8 natitirang taon ng buhay bawat isa sa utility na 0.7.

```
LYG   = 12 × 8            = 96 life-years/year
QALYs = 96 × 0.7          = 67.2
evLYG = 96 × 0.851        = 81.7
```

Sa £20,000 bawat QALY, pinahahalagahan ng balangkas ng QALY ang kaligtasan sa £1.34M/taon; ng balangkas ng evLYG sa £1.63M. Ang agwat ay mismong etikal na paghuhusga kung 70% ba ng "buong" taon ang halaga ng taon ng buhay sa utility na 0.7. Parehong iniuulat ng seryosong dossier.

## Kaugnayan sa software engineering

- Pinagsasaluhang kasangkapan ang survival analysis: iisang matematika ang kurbang Kaplan-Meier ng pasyente at ng *serbisyo* (oras hanggang pagkabigo, oras hanggang pag-alis). Ang "nadagdag na taon ng serbisyo" mula sa puhunan sa pagiging maaasahan = lawak sa pagitan ng kurba ng sistema na mayroon at wala — mas tapat kaysa sa mga pahayag na iisang MTTF.
- May babala rin sa disenyo ng sukatan ang evLYG para sa inhinyeriya: anumang sukatan ng produktibidad na tumitimbang sa output ayon sa "kalidad ng koponan" ay sistematikong magpapababa sa halaga ng pagpapahusay ng mga hirap na koponan — minsan gusto mong sadyang gamitin ang baryanteng pantay-halaga.

## Mga patibong

- **Median laban sa mean na kaligtasan**: kailangan ng modelong pang-ekonomiya ang mean (lawak sa ilalim ng kurba); madalas median ang ipinagmamalaki ng pagsubok. Malayo ang agwat sa mga baluktot na distribusyon.
- **Extrapolation lampas sa follow-up ng pagsubok** ang nangingibabaw sa modeladong LYG sa mga talamak na sakit — sabihin ang modelo ng extrapolation at subukin sa [pagsusuri ng sensibilidad](../pagsusuri-ng-sensibilidad/).
- **Pag-angkin ng naiwasang pagkamatay mula sa obserbasyonal na bago/pagkatapos** nang hindi inaayos ang halo ng kaso at pangmatagalang takbo.

## Mga sanggunian

- York Health Economics Consortium glossary: life-years gained. <https://yhec.co.uk/glossary/life-years-gained/>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
