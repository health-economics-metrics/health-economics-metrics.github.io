# Valutno varno seštevanje stroškov

Seštevanje številnih denarnih postavk — mesečnih računov, stroškov po lokacijah, večletnih številk vpliva na proračun — z navadnimi binarnimi števili v plavajoči vejici (`f64`) nabira majhne napake predstavitve, ker večine decimalnih ulomkov (npr. 1.234,56 $) ni mogoče natančno predstaviti v binarni plavajoči vejici. Vsaka posamezna napaka je drobna, a velik model, ki skozi več let sešteva stotine ali tisoče postavk, se lahko odmakne za delce centa — odmik pa je odvisen od *vrstnega reda* seštevanja, zato ni ponovljiv. Valutno seštevanje v točni decimalni (ali celoštevilski v najmanjših enotah) aritmetiki sešteva natančno, tako kot se morajo na cent usklajevati računovodski sistemi in dvostavne knjige.

## Zakaj je to pomembno

To je dobro dokumentiran, temeljni razred programskih napak: Goldbergov članek „What Every Computer Scientist Should Know About Floating-Point Arithmetic“ (ACM Computing Surveys, 1991) je standardna referenca za to, zakaj binarna plavajoča vejica večine decimalnih denarnih vrednosti ne more predstaviti natančno in zakaj seštevanje mnogih napako kopiči. Modeli zdravstvene ekonomike in financ NHS redno seštevajo veliko let in stroškovnih kategorij — [skupni strošek lastništva](../skupni-strošek-lastništva/) in [analiza vpliva na proračun](../analiza-vpliva-na-proračun/) združujeta veliko postavk v `f64` na večletnih horizontih. Kadar se mora model ujemati do centa — revizija, ki vsoto preračuna na roke, mora dobiti *enako* številko —, mora biti sama aritmetika točna decimalna, ne plavajoča.

## Matematika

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

Opazite dvostopenjsko disciplino: množenje natančnega zneska `Decimal` z množiteljem lahko da več decimalnih mest, kot jih valuta dejansko uporablja (tri iz zneska z dvema in množitelja z dvema mestoma) — ta vmesna natančnost se *ne* zaokroži samodejno; šele izrecen korak zaokroževanja z navedenim pravilom jo spravi na dejanski eksponent najmanjše enote valute.

## Praktični primer

Dvanajst enakih mesečnih računov po 1.234,56 $, seštetih v točni decimalni aritmetiki: 1.234,56 $ × 12 = **14.814,72 $**, natanko. Primerjajte to s seštevanjem literala `1234.56` v `f64` dvanajstkrat v dvojni natančnosti IEEE-754, ki se lahko odmakne za delce centa glede na vrstni red seštevanja — resničen, dokumentiran razred napak, ki ga model na točni decimalni aritmetiki `Money` nima.

Zdaj na to vsoto 14.814,72 $ uporabite standardno 5-odstotno rezervo za nepredvidene stroške pri vplivu na proračun (množitelj 1,05×): 14.814,72 $ × 1,05 = 15.555,456 $ — tri decimalna mesta, ker je množenje natančno in se ne zaokroži samodejno na dve mesti valute. Izrecno zaokroževanje na 2 mesti z bančnim zaokroževanjem (na sodo) da natanko **15.555,46 $**.

## Povezava s programskim inženirstvom

To je neposreden, temeljni nauk za pravilom „finančna programska oprema uporablja `Decimal`, ne `float`“ — izrecno se povezuje z moduloma tega repozitorija o [skupnem strošku lastništva](../skupni-strošek-lastništva/) in [analizi vpliva na proračun](../analiza-vpliva-na-proračun/), ki oba trenutno seštevata navadne stroške v plavajoči vejici; argument pravilnosti ne zahteva takojšnje selitve teh modelov, natančno pa pove, *kdaj* se mora sistem ujemati do centa in zato za denarno aritmetiko ne sme uporabljati binarne plavajoče vejice. Za spremljevalni problem delitve (namesto seštevanja) zneskov brez izgube centov glejte tudi [razporeditev stroškov na cent natančno](../razporeditev-stroškov-na-cent-natančno/).

## Pasti

- **Pretvorba v `float` sredi verige**: če denarno vrednost sredi izračuna izvlečete v plavajočo vejico (nekatere knjižnice `Money` to pretvorbo v opozorilo celo poimenujejo „z izgubo“), tiho zavržete jamstvo natančnosti za vse nadaljnje izračune.
- **„Decimal je prepočasen, da bi se trudili“**: odpisovanje točne decimalne aritmetike kot nepotrebne režije, ko sta pri finančnem poročanju pomembni pravilnost in preverljivost, ne surova hitrost.
- **Uporaba odstotka rezerve brez navedbe pravila zaokroževanja**: zaokroževanje navzgor proti bančnemu (na sodo) lahko spremeni zadnji cent; dogovor o zaokroževanju mora biti naveden in preverljiv — glede napotkov Zelene knjige ministrstva za finance o rezervah in prilagoditvah za optimistično pristranskost, torej natanko takih številk, na katere se uporabi ta korak, glejte [analizo stroškov in koristi](../analiza-stroškov-in-koristi/).

## Viri

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` pattern.
- Goldberg D. "What Every Computer Scientist Should Know About Floating-Point Arithmetic." ACM Computing Surveys, 1991.
- HM Treasury, The Green Book — optimism-bias and contingency guidance for budget-impact modelling. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
