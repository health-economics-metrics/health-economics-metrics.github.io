# SPACE at DevEx

Ang SPACE (Satisfaction &amp; well-being, Performance, Activity, Communication &amp; collaboration, Efficiency &amp; flow) at DevEx (feedback loop, cognitive load, flow state) ay mga balangkas sa pagsukat ng produktibidad ng developer sa **maraming dimensiyon** — sagot ng larangan sa pagkatuklas na walang iisang sukatang nabubuhay kapag tumama sa realidad.

## Bakit ito mahalaga

Nakapaloob sa dalawang balangkas ang parehong mahirap-natutunang aral na natutunan ng pananaliksik sa kinalabasan sa kalusugan ilang dekada na ang nakalipas: binabaluktot ng iisang bilang (linya ng code; presyon ng dugo) ang realidad na maraming dimensiyon, at nagbubunga ng pandaraya, hindi pagbuti, ang pag-optimize dito. Iniuutos ng SPACE na pagsamahin ang mga sukatan mula sa hindi bababa sa tatlong dimensiyon, hinahalo ang telemetry sa sariling ulat — magkapareho sa istruktura sa paraan ng [EQ-5D](../eq-5d/) na pagpoprofile ng limang dimensiyon bago kuwentahin ang anumang index, at kung bakit umiiral ang [PROM](../mga-kinalabasang-iniulat-ng-pasyente/) katabi ng klinikal na sukat. Hindi rin malambot na palamuti ang kasiyahan/kagalingan: pinakakain nito ang ekonomiya ng [pagpapanatili ng manggagawa](../pagpapanatili-ng-manggagawa/), kung saan pinepresyuhan ang attrition sa mga buwan ng buong suweldo.

## Ang matematika

Walang pormula sa dalawang balangkas; parehong disenyo ng pagsukat:

```
SPACE rule: ≥ 3 dimensions, ≥ 1 perceptual (survey) + ≥ 1 system (telemetry) metric

DevEx dimensions and example pairings:
  feedback loops  → CI duration (telemetry) + "waiting feels slow" (survey)
  cognitive load  → docs findability, onboarding time + perceived effort
  flow state      → meeting/interrupt density + self-reported focus

Derived indices (e.g., DX's DXI) map survey composites to time:
vendor claim ≈ 13 min/dev/week per index point — treat as a vendor
benchmark to validate locally, not a constant of nature.
```

## Halimbawang kinuwenta

Binibigyang-katwiran ng platform team ang puhunang DevEx (pagpapabilis ng CI + pagbabago ng dokumentasyon) para sa 300 developer:

```
Baseline: CI p75 = 28 min; survey "I lose focus waiting for builds": 62% agree
After:    CI p75 = 9 min;  agreement 24%

Time reclaimed (telemetry): 6 builds/day × 19 min × 0.4 usable = ~45 min/day/dev
Capacity value: 300 × 0.75h × 220d × £60/h ≈ £2.97M/year (non-cash-releasing —
see cash-releasing-vs-non-cash-releasing.md; the 0.4 usability factor is the
fragmentation discount from practitioner-time.md)
Perceptual corroboration is what makes the telemetry claim credible — either
alone is gameable; together they triangulate.
```

## Kaugnayan sa software engineering

Ang dokumentong ito *na* ang panig ng software; tumatakbo ang paglilipat tungo sa ekonomiyang pangkalusugan. Ang "taon ng inhinyero na inayos sa kalidad" — oras na tinimbang ng pamantayang index ng karanasan — ay pagkakabuo ng [QALY](../taon-ng-buhay-na-inayos-sa-kalidad/) na inilapat sa kapasidad ng inhinyeriya, at minamana ang mga tuntunin ng QALY: timbang mula sa napatunayang instrumento (pare-parehong survey, nailathalang pagmamarka), kinuha *bago* ang paghahambing, hindi kailanman inayos para pabanguhin ang paboritong tool. Lumalapat din ang aral ng [SF-6D laban sa EQ-5D](../eq-5d/): sistematikong magkaibang bilang ang ibinibigay ng magkaibang instrumento, kaya huwag ihambing ang mga index ng DevEx sa magkaibang instrumento ng vendor.

## Mga patibong

- **Pagguho sa iisang sukatan**: muling nililikha ng mga dashboard na pinaliliit ang SPACE sa iisang marka ang problemang pinipigilan ng balangkas.
- **Sukatan ng aktibidad bilang kinalabasan**: Activity ang commit, PR, at story point — ang dimensiyong hayagang binabalaan ng SPACE na pinakamadaling dayain (kahanay sa kalusugan: pagbilang ng pamamaraan, hindi ng paggaling).
- **Pagod sa survey at epektong Hawthorne**: mas mabuti ang magaang na quarterly na instrumento kaysa lingguhang pag-uusisa.
- **Paghahambing ng mga koponan**: gaya ng league table ng ospital na walang pagsasaayos sa case mix — nangingibabaw ang pagkakaiba ng konteksto (domain, bigat ng legacy, on-call).

## Mga sanggunian

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
