# Abot at Pagkakapantay

Ang RE-AIM — Reach, Effectiveness, Adoption, Implementation, Maintenance — ang pamantayang balangkas sa paghatol ng epekto ng interbensiyon sa *populasyon*. Ang sentral na aritmetika nito: **epekto sa kalusugang pampubliko ≈ abot × bisa**. Nagdaragdag ng dimensiyong pagkakapantay ang mga digital na tool: nangangahulugan ang digital divide na sistematikong di-pantay ang abot, at maaaring palawakin ng digital-first na paghahatid ang mga agwat sa kalusugan na nilalayong isara.

## Bakit ito mahalaga

Nakahahanap ang mga sistematikong pagsusuring naglalapat ng RE-AIM sa mHealth ng pare-parehong tatak: malakas ang Reach at Adoption, **mahina ang Effectiveness at Maintenance** — madaling kumalat at mabilis maglaho ang app. Para sa pambansang serbisyong pangkalusugan, nangangahulugan itong maaaring mahinang puhunan sa populasyon ang kahanga-hangang produkto bawat user, at kabaligtaran: ang katamtamang mabisang tool na umaabot sa milyon ay maaaring humigit sa napakahusay na umaabot sa libo (tingnan ang aritmetika ng [HALE](../pag-asa-sa-buhay-na-inayos-sa-kalusugan/)). Hindi panggilid na limitasyon ang pagkakapantay kundi nagtutulak ng halaga: sumusunod sa edad, kahirapan, kapansanan, at wika ang digital na pagkakabukod — mismong mga populasyong may pinakamalaking pasaning magagamot — kaya madalas *higit sa average* ang potensiyal na benepisyo ng marginal na naiwang user. Para sa pormal na estadistikal na sukat ng di-pagkakapantay sa kalusugan na kaugnay ng sosyo-ekonomiya, tingnan ang [Indeks ng Konsentrasyon](../indeks-ng-konsentrasyon/).

## Ang matematika

```
Population impact ≈ reach × effectiveness
  reach         = participants / eligible population (see activation-and-uptake.md)
  effectiveness = real-world effect among participants (retention-weighted —
                  see retention-and-churn.md)

Equity-stratified version:
  impact_group_g = reach_g × effectiveness_g, reported per deprivation
  quintile / age band / language group
  equity gap = impact_top quintile − impact_bottom quintile

Distributional cost-effectiveness: apply equity weights to QALYs by
recipient group — a QALY to the worst-off counts more (an increasingly
mainstream HTA extension).
```

## Halimbawang kinuwenta

Digital na programa sa pag-iwas sa diabetes, iniulat sa dalawang paraan:

```
Aggregate: reach 12%, effect 0.02 QALYs/participant → 0.0024 QALYs/eligible person

Stratified (deprivation quintiles):
  Q1 (least deprived): reach 22%, effect 0.02 → 0.0044
  Q5 (most deprived):  reach 4%,  effect 0.025 → 0.0010

The programme delivers 4.4× more health to the least deprived —
while Q5's per-participant effect is HIGHER (more headroom). An
assisted-digital arm (phone coaching + community access) costing 20%
more per Q5 participant that lifts Q5 reach to 12% triples Q5 impact
and improves the aggregate — the equity investment IS the efficiency
investment here.
```

## Kaugnayan sa software engineering

Malaking bahagi ng abot ay artepakto ng inhinyeriya: ang pinakamababang kinakailangang aparato at OS, palagay sa bandwidth, suporta sa wika, pagsunod sa accessibility (WCAG), hadlang sa beripikasyon ng pagkakakilanlan, at pamamahagi sa app store lang ay bawat isang nag-aalis ng mga populasyon sa denominator — karaniwang di-nakikita, dahil hindi lumilitaw sa analytics ang mga naiwang user. Mga gawi sa inhinyeriya na nagpapagalaw ng pagkakapantay: sukatin ang *denominator* (instrumentuhan ang kuwalipikadong populasyon, hindi lang ang user); badyetan ang pagganap para sa lumang aparato at mahinang koneksiyon; magpadala ng assisted-digital na daan (telepono, SMS, kiosk) bilang pangunahing daloy at hindi channel ng kahihiyan; at hatiin ang bawat sukatan sa dashboard ayon sa dimensiyon ng pagkakapantay — sa di-hinating average nagtatago ang di-pagkakapantay (parehong babala ang dala ng [take-up ng GDS](../mga-sukatan-ng-serbisyo-ng-gds/)).

## Mga patibong

- **Bisang iniulat sa mga nakatapos, epektong inaangkin sa mga populasyon** — tahimik na inalis ang mga termino ng abot.
- **Pagkakapantay bilang pahabol na audit** sa halip na input sa disenyo; malayong mas mahal ang idikit ang abot kaysa idisenyo ito.
- **Pagkalimot sa maintenance**: ang pinakamahinang dimensiyon ng RE-AIM sa mHealth — mga pahayag ng epekto na lampas sa saklaw ng panahon ng ebidensiya.
- **Tipid sa channel na digital lang** na naglilipat ng gastos sa naiwang user at sa mga tauhan sa harap (tingnan ang [mga sukatan ng serbisyo ng GDS](../mga-sukatan-ng-serbisyo-ng-gds/)).

## Mga sanggunian

- RE-AIM framework. <https://re-aim.org/>
- RE-AIM systematic reviews of mHealth. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12358350/>
- CDC, PRISM/RE-AIM for equity planning. <https://www.cdc.gov/pcd/issues/2018/17_0271.htm>
