# Pag-roll Up ng Gastos na Ligtas sa Pera

Ang pagsuma ng maraming linya ng pera — buwanang invoice, gastos bawat site, maraming-taong epekto sa badyet — gamit ang karaniwang binary floating point (`f64`) ay nag-iipon ng maliliit na pagkakamali sa representasyon, dahil karamihan ng decimal na praksiyon ($1,234.56, halimbawa) ay hindi eksaktong maipakikita sa binary floating point. Maliit ang bawat isa, pero ang malaking modelong nagsusuma ng daan-daan o libo-libong linya sa ilang taon ay maaaring lumihis nang bahagi ng sentimo — at nakasalalay ang paglihis sa *pagkakasunod* ng pagdaragdag, kaya hindi nauulit. Eksaktong sumusuma ang pag-roll up sa eksaktong decimal (o integer na maliit na yunit), gaya ng dapat na pagtutugma hanggang sentimo ng mga sistema ng accounting at double-entry na ledger.

## Bakit ito mahalaga

Dokumentado at pundamental na uri ng bug sa software ito: ang papel ni Goldberg noong 1991 sa ACM Computing Surveys na "What Every Computer Scientist Should Know About Floating-Point Arithmetic" ang pamantayang sanggunian kung bakit hindi eksaktong maipakikita ng binary floating point ang karamihan ng decimal na halaga ng pera, at kung bakit lumalala ang pagkakamali sa pagsuma ng marami. Karaniwang nagsusuma ng maraming taon at uri ng gastos ang mga modelo ng ekonomiyang pangkalusugan at pananalapi ng NHS — parehong nag-iipon ng maraming `f64` na linya sa maraming-taong saklaw ang [kabuuang gastos ng pagmamay-ari](../kabuuang-gastos-ng-pagmamay-ari/) at [pagsusuri ng epekto sa badyet](../pagsusuri-ng-epekto-sa-badyet/). Kapag kailangang magtugma hanggang sentimo ang modelo — dapat makuha ng audit na muling kumukuwenta nang mano-mano ang *magkaparehong* bilang — dapat eksaktong decimal ang mismong aritmetika, hindi floating point.

## Ang matematika

```
Naive rollup:              total = Σ f64(line_item_i)         — order-dependent drift
Currency-safe rollup:      total = Σ Decimal(line_item_i)      — exact, reproducible

Applying a percentage adjustment (e.g. a contingency buffer):
  adjusted = total × multiplier                — exact Decimal result, may carry
                                                  more decimal places than the
                                                  currency's minor-unit exponent
  rounded  = round(adjusted, currency_exponent, rounding_rule)  — the rounding rule
                                                  (half-up vs half-even/banker's
                                                  rounding) must be stated explicitly
```

Pansinin ang dalawang-hakbang na disiplina: maaaring maglabas ng mas maraming decimal place kaysa ginagamit ng pera ang pagpaparami ng eksaktong `Decimal` sa multiplier (tatlong decimal place mula sa halagang dalawang decimal na pinarami sa multiplier na dalawang decimal, halimbawa) — *hindi* kusang nira-round ang panggitnang katumpakan; hayag na hakbang ng pag-round lang, na may isinasaad na tuntunin, ang nagbababa nito sa tunay na exponent ng maliit na yunit ng pera.

## Halimbawang kinuwenta

Labindalawang magkaparehong buwanang invoice na $1,234.56, sinuma sa eksaktong decimal: $1,234.56 × 12 = **$14,814.72**, eksakto. Ikumpara sa pagsuma ng literal na `f64` na `1234.56` nang labindalawang beses sa IEEE-754 double precision, na maaaring lumihis nang bahagi ng sentimo depende sa pagkakasunod — tunay at dokumentadong uri ng bug, hindi problema ng modelong itinayo sa eksaktong decimal na `Money`.

Ngayon, maglapat ng pamantayang contingency buffer na 5% (multiplier na 1.05×) sa kabuuang $14,814.72: $14,814.72 × 1.05 = $15,555.456 — tatlong decimal place, dahil eksakto ang pagpaparami at hindi kusang nira-round sa dalawang decimal ng pera. Ang hayag na pag-round sa 2 decimal gamit ang banker's rounding (half-even) ay eksaktong **$15,555.46**.

## Kaugnayan sa software engineering

Ito ang tuwiran at pundamental na aral sa likod ng "gumagamit ng `Decimal`, hindi `float`, ang software sa pananalapi" — hayagang kaugnay ito ng mga modyul na [kabuuang gastos ng pagmamay-ari](../kabuuang-gastos-ng-pagmamay-ari/) at [pagsusuri ng epekto sa badyet](../pagsusuri-ng-epekto-sa-badyet/) ng repo na ito, na parehong kasalukuyang nagsusuma ng payak na floating-point; hindi hinihingi ng argumento ng kawastuhan ang agarang paglipat ng mga modelong iyon, pero eksakto nitong isinasaad *kung kailan* dapat magtugma hanggang sentimo ang sistema at samakatuwid hindi dapat gumamit ng binary floating point sa aritmetika ng pera. Tingnan din ang [eksaktong paglalaan ng gastos hanggang sentimo](../eksaktong-paglalaan-ng-gastos-hanggang-sentimo/) para sa kapares na problema ng paghahati (sa halip na pagsuma) nang walang nawawalang sentimo.

## Mga patibong

- **Pag-convert sa `float` sa gitna ng tanikala**: tahimik na itinatapon ang garantiya ng pagiging eksakto para sa bawat kuwenta pagkatapos nito kapag inilabas ang halaga ng pera tungo floating point sa kalagitnaan (may mga `Money` library na pinangangalanan pa ang paraang ito na "lossy" bilang hayag na babala).
- **"Masyadong mabagal ang decimal para pag-aksayahan"**: pagbalewala sa eksaktong decimal bilang di-kailangang dagdag gayong kawastuhan at kakayahang ma-audit — hindi hilaw na bilis — ang mahalaga sa pag-uulat na pampinansiya.
- **Paglalapat ng porsiyento ng contingency nang hindi isinasaad ang tuntunin ng round**: maaaring baguhin ng half-up laban sa half-even ang huling sentimo; dapat isinasaad at masusuri ang kombensiyon — tingnan ang [cost-benefit analysis](../cost-benefit-analysis/) para sa gabay ng HM Treasury Green Book sa contingency at optimism bias, na siyang uri ng bilang na pinaglalapatan ng hakbang na ito.

## Mga sanggunian

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` pattern.
- Goldberg D. "What Every Computer Scientist Should Know About Floating-Point Arithmetic." ACM Computing Surveys, 1991.
- HM Treasury, The Green Book — optimism-bias and contingency guidance for budget-impact modelling. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
