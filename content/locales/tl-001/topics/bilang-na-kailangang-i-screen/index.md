# Bilang na Kailangang I-screen (NNS)

Ang NNS ay bilang ng taong dapat i-screen — hindi lang gamutin — para mapigilan ang **isang** masamang kinalabasan sa tinukoy na panahon ng follow-up, batay sa baseline na panganib ng populasyon at sa relatibong pagbawas ng panganib na nakakamit ng maagang pagtuklas at paggamot. Katumbas ito ng NNT sa antas ng programang screening: itinatanong ng NNT kung ilan ang dapat *gamutin* para mapigilan ang isang kinalabasan; itinatanong ng NNS kung ilan ang dapat dumaan sa buong daanang *screen-saka-gamot*.

## Bakit ito mahalaga

Ipinakilala ni Rembold ang NNS noong 1998 partikular para maikumpara ang mga programang screening sa parehong batayan ng mga gamutan, dahil itinatago ng pambungad na relatibong pagbawas ng panganib ng screening ang dalawang bagay na hindi itinatago ng sa gamutan: ang baseline na panganib ng populasyong talagang inanyayahang magpa-screen, at ang katotohanang pasan ng lahat ng na-screen ang gastos at bigat ng false positive, hindi lang ng iilang makikinabang. Nakatayo mismo sa pagkakaibang ito ang tarangkahan ng pagiging sulit ng UK National Screening Committee (tingnan ang [ekonomiya ng screening](../ekonomiya-ng-screening/)) — ang programang kahanga-hanga ang relatibong pagbawas sa populasyong mababa ang baseline ay maaari pa ring libo-libo ang NNS, at doon nagiging tunay na tanong ang gastos ng programa bawat napigilang kinalabasan.

## Ang matematika

```
NNS = 1 / (baseline_risk × relative_risk_reduction)

baseline_risk           = probability of the outcome in the screened
                           population over the follow-up period (0–1)
relative_risk_reduction = proportional risk reduction achieved by
                           screening-enabled early treatment (0–1)

Program cost per outcome prevented = NNS × cost_per_screen
```

Ihambing nang tuwiran sa [NNT](../bilang-na-kailangang-gamutin/): isinasama ng NNS sa iisang bilang ang bisa ng buong funnel na screen → diagnosis → gamot, samantalang ipinagpapalagay na ng NNT na na-diagnose na at nagsisimula nang gamutin ang pasyente.

## Halimbawang kinuwenta

May 2% baseline na panganib ng pangyayari sa panahon ng pag-aaral ang target na populasyon ng programang screening (`baseline_risk = 0.02`), at 25% relatibong pagbawas ng panganib ang nakakamit ng maagang pagtuklas (`relative_risk_reduction = 0.25`):

```
NNS = 1 / (0.02 × 0.25) = 1 / 0.005 = 200

200 people must be screened to prevent one outcome.

At £50 per screen:
Programme cost per outcome prevented = 200 × £50 = £10,000
```

Ang bilang na £10,000 na iyon ang dapat timbangin laban sa gastos ng mismong kinalabasan at sa QALY na mawawala sana — parehong paghahambing ng [ekonomiya ng pag-iwas](../ekonomiya-ng-pag-iwas/) para sa mga programa sa pag-iwas sa pangkalahatan.

## Kaugnayan sa software engineering

NNS ang "ilang user, event, o kahilingan ang dapat dumaan sa daloy ng pagtuklas o triage para makahuli ng isang tunay na positibong sulit aksiyunan" — tuwirang kaugnay ng pagsubaybay at triage na batay sa alerto, kung saan pinalalaki ng mababang pagkalaganap ang NNS gaya ng pagbagsak nito sa positive predictive value (tingnan ang [ekonomiya ng screening](../ekonomiya-ng-screening/) at [ebalwasyon ng klinikal na AI](../ebalwasyon-ng-klinikal-na-ai/)). Sulit lang patakbuhin ang tuntunin ng pagsubaybay na kailangang magproseso ng 200 event bawat tunay na huli kung ang huli ay may halagang hindi bababa sa 200 beses ng gastos ng triage bawat event — magkaparehong aritmetika ng halimbawa sa kalusugan sa itaas.

## Mga patibong

- **Pagbalewala sa pagdepende sa baseline na panganib**: lubhang magkaiba ang NNS — at pagiging sulit — ng parehong test sa populasyong mataas at mababa ang panganib. Huwag bumanggit ng NNS nang hindi sinasabi ang populasyong pinagkuwentahan.
- **Maling denominator**: binibilang ng NNS ang mga *na-screen*, hindi ang nagpositibo o nagsimulang gamutin — nakapaloob na ang bisa ng buong funnel, kaya huwag ihambing sa sukatang binilang sa positibo lang.
- **Paghahambing sa magkaibang follow-up**: karaniwang pinalalaki ng mas maikling follow-up ang NNS dahil mas kaunting pangyayari ang naoobserbahan. Maihahambing lang ang NNS kapag iisa ang haba ng follow-up.

## Mga sanggunian

- Rembold CM. "Number needed to screen: development of a statistic for disease screening." BMJ. 1998;317(7154):307-12.
