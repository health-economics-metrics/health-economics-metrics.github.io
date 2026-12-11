# Activation at Uptake

Ang activation rate ay bahagi ng nag-sign up na umaabot sa unang makahulugang halaga (ang "aha" na aksiyon — unang basang na-log, unang aralin). Ang uptake ang bersiyong pampopulasyon: bahagi ng *kuwalipikadong* populasyon na gumagamit man lang. Magkasama, sila ang harapang tarangkahan ng funnel ng halaga: pagkuha → uptake → activation → [retention](../pagpapanatili-at-pag-alis/) → kinalabasan.

## Bakit ito mahalaga

Purong gastos ang di-na-activate na user: gastos sa pagkuha, paglalaan, suporta — serong klinikal na halaga. Inilalagay ng mga batayan ang activation ng software sa kalusugan *sa ibaba* ng average ng lahat ng industriya (≈24% laban sa ≈37% sa bagong user sa isang hanay ng batayan ng SaaS; ~20% ang pagkumpleto ng onboarding checklist), dahil sa mas mabigat na onboarding (pagkakakilanlan, pahintulot, klinikal na kaligtasan). Dala ng uptake ang nakataya sa populasyon: sa [balangkas na RE-AIM](../abot-at-pagkakapantay/), epekto sa kalusugang pampubliko ≈ abot × bisa — ang napakahusay na app na ginamit ng 3% ng kuwalipikado ay gumagalaw sa populasyon nang katumbas ng 3%. Sa mga iniresetang digital therapeutic, nakikita sa pambansang datos ang tarangkahan ng uptake: **~81% ng reseta ng DiGA ng Germany ang na-activate** — isa sa limang inireseta at binayarang gamutan ang hindi kailanman nagsimula (tingnan ang [DiGA fast-track](../ang-diga-fast-track-ng-germany/)).

## Ang matematika

```
Activation rate = users completing key action within window / sign-ups × 100
Uptake rate     = adopters / eligible population × 100
DTx fill rate   = activated prescription codes / issued prescriptions × 100

Funnel value model:
  eligible × uptake × activation × retention-weighted benefit = population value
  — four multiplications; improving the smallest factor usually
  dominates (theory-of-constraints for funnels)
```

## Halimbawang kinuwenta

Nag-aalok ang commissioner ng app sa pag-iwas sa diabetes sa 80,000 kuwalipikadong residente:

```
Invited → registered:  80,000 → 12,000  (uptake 15%)
Registered → activated (first session + goal set, 7 days): 12,000 → 5,400 (45%)
Activated → completed 6-month programme: 5,400 → 1,600 (30%)

Programme effect (trial, completers): 0.03 QALYs + £180 avoided costs
Population value = 1,600 × (0.03 × £20,000 + £180) ≈ £1.25M
Per-eligible-person value = £15.6 — versus £780 if every eligible person completed.

Where to invest? Doubling uptake (15→30%) doubles value; raising
activation 45→65% adds ~44%; both beat further polishing the programme
content the 1,600 already complete.
```

## Kaugnayan sa software engineering

Activation ang pinakanagagawan ng inhinyeriya sa funnel: code ang sagabal ng beripikasyon ng pagkakakilanlan, daloy ng pahintulot, disenyo ng walang-lamang screen, at oras sa unang halaga, hindi patakaran (median na time-to-value sa kalusugan ≈ 1 araw 7 oras sa datos ng batayan — bawat oras nito ay pagkalantad sa pag-alis). Problema sa sistema ng pamamahagi ang uptake: integrasyon sa mga daanan ng referral (sandali ng reseta), imbitasyong inendorso ng GP (nalilipat ang tiwala), at accessibility (wika, kasanayang digital — tingnan ang [abot at pagkakapantay](../abot-at-pagkakapantay/)). Ang modelo ng halaga ng funnel sa itaas ang tagabuo ng business case para sa dalawa: paramihin ang mga salik, hanapin ang limitasyon, presyuhan ang pag-aayos laban sa halagang pampopulasyong pinakakawalan nito.

## Mga patibong

- **Activation na tinukoy ayon sa kaginhawahan** (na-verify ang email) sa halip na klinikal na kahulugan (unang aksiyong panterapiya) — pinalolobo ang sukatan, pinuputol ang tanikala ng halaga.
- **Laro sa denominator ng uptake**: "sa mga bumisita sa site" laban sa tunay na kuwalipikado — ang huli ang mahalaga sa commissioner.
- **Epekto ng pagpili**: pinakakaunting sakit at pinakakaunting kahirapan ang mga madaling ma-activate; maaaring lumawak ang agwat ng pagkakapantay habang bumubuti ang average.

## Mga sanggunian

- Activation benchmarks (healthcare SaaS). <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
- DiGA activation data, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- RE-AIM framework. <https://re-aim.org/>
