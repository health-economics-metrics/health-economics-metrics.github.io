# L-Għadd Sikur tal-Munita tal-Kostijiet

L-għadd ta' ħafna linji ta' flus — fatturi ta' kull xahar, kostijiet għal kull sit, ċifri tal-impatt fuq il-baġit ta' bosta snin — b'numri binarji ordinarji bil-punt li jvarja (`f64`) jakkumula żbalji ta' rappreżentazzjoni żgħar, għax il-biċċa l-kbira tal-frazzjonijiet deċimali ($1,234.56, pereżempju) mhumiex rappreżentabbli eżattament fil-punt li jvarja binarju. Kull żball individwali huwa ċkejken, iżda mudell kbir li jgħodd mijiet jew eluf ta' linji fuq bosta snin jista' jiddevja b'frazzjonijiet ta' ċenteżmu — u d-devjazzjoni tiddependi mill-*ordni* li fih iseħħu ż-żidiet, li tagħmilha mhux riproduċibbli. Għadd tal-munita magħmul b'aritmetika deċimali eżatta (jew unità minuri bi numri sħaħ) jingħadd eżattament, b'mod li jaqbel ma' kif is-sistemi tal-kontabbiltà u l-kotba ta' entrata doppja jridu jirrikonċiljaw sa ċenteżmu.

## Għaliex huwa importanti

Din hija klassi ewlenija u dokumentata sew ta' bugs tas-softwer: l-artiklu ta' Goldberg fl-ACM Computing Surveys tal-1991 "What Every Computer Scientist Should Know About Floating-Point Arithmetic" huwa r-referenza standard għal eżattament għaliex il-punt li jvarja binarju ma jistax jirrappreżenta l-biċċa l-kbira tal-valuri deċimali tal-flus eżattament, u għaliex l-għadd ta' ħafna minnhom jikkompunda l-iżball. Il-mudelli tal-ekonomija tas-saħħa u l-finanzi tan-NHS rutinarjament jgħoddu ħafna snin u ħafna kategoriji ta' kost — [il-kost totali tas-sjieda](../il-kost-totali-tas-sjieda/) u [l-analiżi tal-impatt fuq il-baġit](../l-analiżi-tal-impatt-fuq-il-baġit/) it-tnejn jiġbru numri kbar ta' linji ta' kost `f64` fuq orizzonti ta' bosta snin. Meta mudell irid jirrikonċilja sa ċenteżmu — awditu li jerġa' jikkalkula t-total bl-idejn irid jikseb iċ-ċifra *identika* — l-aritmetika nnifisha trid tkun deċimali eżatta, mhux punt li jvarja.

## Il-matematika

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

Innota d-dixxiplina f'żewġ passi: il-multiplikazzjoni ta' ammont eżatt `Decimal` b'multiplikatur tista' tipproduċi aktar postijiet deċimali milli tuża verament il-munita (tliet postijiet deċimali minn ammont b'żewġ postijiet deċimali multiplikat b'multiplikatur b'żewġ postijiet deċimali, pereżempju) — dik il-preċiżjoni intermedja *ma* tiġix arrotondata awtomatikament; pass ta' arrotondament espliċitu biss, b'regola ta' arrotondament iddikjarata, iniżżilha għall-esponent reali tal-unità minuri tal-munita.

## Eżempju maħdum

Tnax-il fattura ta' kull xahar identiċi ta' $1,234.56 kull waħda, magħduda b'aritmetika deċimali eżatta: $1,234.56 × 12 = **$14,814.72**, eżattament. Qabbel dan mal-għadd tal-literal `f64` `1234.56` tnax-il darba fil-preċiżjoni doppja IEEE-754, li jista' jiddevja b'frazzjonijiet ta' ċenteżmu skont l-ordni tas-somma — klassi reali u dokumentata ta' bugs, mhux problema għal mudell mibni fuq aritmetika `Money` deċimali eżatta.

Issa applika buffer standard ta' kontinġenza tal-impatt fuq il-baġit ta' 5% (multiplikatur ta' 1.05×) għal dak it-total ta' $14,814.72: $14,814.72 × 1.05 = $15,555.456 — tliet postijiet deċimali, għax il-multiplikazzjoni hija eżatta u ma tiġix arrotondata awtomatikament għaż-żewġ postijiet deċimali tal-munita. Meta tarrotondah b'mod espliċitu għal 2 postijiet deċimali bl-użu tal-arrotondament tal-bankier (nofs-lejn-il-pari) tagħti eżattament **$15,555.46**.

## Rabta mal-inġinerija tas-softwer

Din hija l-lezzjoni diretta u ewlenija wara "s-softwer finanzjarju juża `Decimal`, mhux `float`" — tingħaqad b'mod espliċitu mal-moduli tal-[kost totali tas-sjieda](../il-kost-totali-tas-sjieda/) u tal-[analiżi tal-impatt fuq il-baġit](../l-analiżi-tal-impatt-fuq-il-baġit/) ta' dan ir-repożitorju, li t-tnejn bħalissa jgħoddu kostijiet bil-punt li jvarja sempliċi; l-argument ta' korrettezza hawn ma jitlobx migrazzjoni immedjata ta' dawk il-mudelli, iżda jgħid eżattament *meta* sistema trid tirrikonċilja sa ċenteżmu u għalhekk ma tistax tuża punt li jvarja binarju għall-aritmetika tal-flus tagħha. Ara wkoll [it-tqassim tal-kost bil-ċenteżmi eżatti](../it-tqassim-tal-kost-bil-ċenteżmi-eżatti/) għall-problema komplementari ta' qsim (minflok għadd) ta' totali mingħajr ma jintilfu ċenteżmi.

## Nases komuni

- **Konverżjoni għal `float` f'nofs il-katina**: li toħroġ valur ta' flus għal numru bil-punt li jvarja f'nofs kalkolu (xi libreriji `Money` jsemmu din il-metodu ta' konverżjoni xi ħaġa bħal "lossy" bħala twissija espliċita) tħassar bil-kwiet il-garanzija ta' eżattezza għal kull kalkolu aktar 'l isfel minn dak il-punt.
- **"Id-Decimal huwa bil-mod wisq biex jistħoqq"**: li twarrab l-aritmetika deċimali eżatta bħala spiża żejda bla bżonn meta l-korrettezza u l-awditjabbiltà — mhux il-fluss mhux ipproċessat — huma dak li jimporta għar-rapportar finanzjarju.
- **Applikazzjoni ta' perċentwal ta' kontinġenza mingħajr ma tiddikjara r-regola ta' arrotondament**: arrotondament nofs-'il fuq kontra nofs-lejn-il-pari (arrotondament tal-bankier) jista' jbiddel iċ-ċenteżmu finali; il-konvenzjoni tal-arrotondament innifisha trid tkun għażla ddikjarata u awditjabbli — ara [l-analiżi tal-kost-benefiċċju](../l-analiżi-tal-kost-benefiċċju/) għall-gwida tal-Green Book tat-Teżor dwar aġġustamenti ta' kontinġenza u preġudizzju tal-ottimiżmu, li huwa eżattament it-tip ta' ċifra li dan il-pass ta' arrotondament jiġi applikat għaliha.

## Sorsi

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` pattern.
- Goldberg D. "What Every Computer Scientist Should Know About Floating-Point Arithmetic." ACM Computing Surveys, 1991.
- HM Treasury, The Green Book — optimism-bias and contingency guidance for budget-impact modelling. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
