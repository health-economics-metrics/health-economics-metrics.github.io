# Bilang na Kailangang Gamutin (NNT)

Ang NNT ay bilang ng pasyenteng dapat tumanggap ng interbensiyon para **isang** dagdag na pasyente ang makinabang, sa isinasaad na panahon. Ginagawa nitong yunit ng pagsisikap-bawat-benepisyo ang porsiyentong pagbawas ng panganib — na nakalilinlang — na maiintindihan ng sinuman.

## Bakit ito mahalaga

Mukhang mapagpasya ang "binabawasan ang atake sa puso nang 25%!" Kung 4% sa 5 taon ang baseline na panganib, 1 porsiyentong punto ang absolutong pagbawas, kaya **100 tao ang dapat uminom ng gamot nang 5 taon para 1 ang makinabang** — at lahat ng 100 ang nagbabayad ng gastos at side effect. NNT ang lunas sa marketing ng relatibong panganib, kaya ito ang pinangungunahan ng evidence-based medicine. Statin para sa pangunahing pag-iwas: NNT ≈ 50–100 sa 5 taon bawat naiwasang atake. Binibilang ng salamin nito, **NNH** (number needed to harm), kung ilan ang nagamot bawat taong napinsala.

## Ang matematika

```
ARR = control event rate − treatment event rate   (absolute risk reduction)
NNT = 1 / ARR

NNH = 1 / (harm rate_treatment − harm rate_control)

Economic bridge:
cost per event prevented = NNT × cost per treatment course
```

Laging isaad ang panahon at baseline na populasyon — walang saysay ang NNT kung wala ang dalawa.

## Halimbawang kinuwenta

Minamarkahan ng sistema ng paghula ng pagkahulog sa ospital ang mga pasyenteng mataas ang panganib para sa interbensiyon (sensor sa kama, pagsusuri, pagbabantay). Pagsubok: bumaba ang pagkahulog na may pinsala mula 3.2% tungo 2.4% ng pagpasok.

```
ARR = 0.8 percentage points → NNT = 1/0.008 = 125
   (125 patients must get the intervention bundle to prevent 1 injurious fall)

Intervention cost ≈ £40/patient → cost per fall prevented = 125 × 40 = £5,000
Cost of an injurious inpatient fall (extra stay, imaging, litigation) ≈ £12,000
Net: prevention pays ~2.4:1 — and the QALY gain is on top.
```

Pansinin kung paano pinatatapat ng NNT ang pahayag: iisang resulta ang "binabawasan ang pagkahulog nang 25%" at "pumipigil ng isang pagkahulog bawat 125 ginamot," magkaiba lang ang lakas ng paghikayat.

## Kaugnayan sa software engineering

NNT ang tamang yunit para sa anumang gate o tsek na kumikilos sa marami para makahuli ng kaunti: **"bilang ng PR na dapat dumaan sa AI review gate para makahuli ng isang depektong patungong production."** Kung 400 PR ang sinusuri bawat tunay na huli (NNT = 400) sa tig-4 na minuto ng atensiyon ng developer, ~27 oras ng developer ang isang huli — ihambing iyon sa gastos ng insidenteng napipigilan. Tumutugma ang NNH sa false positive: ilang PR bawat *maling* marka, at magkano ang bawat isa sa atensiyon at tiwala? Dapat may kasamang aritmetika ng NNT/NNH ang mga tool na estilong screening (linter, security scanner, anomaly detection) — tingnan ang [ekonomiya ng screening](../ekonomiya-ng-screening/) kung bakit pinalulupit ng mababang pagkalaganap ang mga bilang na ito. Ang [bilang na kailangang i-screen](../bilang-na-kailangang-i-screen/) ang katumbas na bilang isang antas pataas, para sa buong programang screen-saka-gamot sa halip na gamutan lang.

## Mga patibong

- **Walang panahon**: walang kahulugan ang "NNT = 50"; pahayag ang "NNT = 50 sa 5 taon."
- **Paglipat ng baseline na panganib**: bumabagsak sa populasyong mababa ang panganib ang NNT na kinuwenta sa mataas-na-panganib na populasyon ng pagsubok.
- **Pagbalewala sa NNH** — tagalikha ng istorbo, hindi sistema ng kaligtasan, ang gate na may NNT 400 at NNH 3.

## Mga sanggunian

- Laupacis A, Sackett DL, Roberts RS. "An assessment of clinically useful measures of the consequences of treatment." NEJM 1988. <https://pubmed.ncbi.nlm.nih.gov/3374545/>
- TheNNT explained. <https://www.thennt.com/thennt-explained/>
