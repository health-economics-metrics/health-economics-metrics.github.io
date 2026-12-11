# In-Numru Meħtieġ biex Jiġu Ttrattati (NNT)

L-NNT huwa n-numru ta' pazjenti li jridu jirċievu intervent biex pazjent addizzjonali **wieħed** jibbenefika, fuq perjodu ta' żmien iddikjarat. Jikkonverti tnaqqis perċentwali tar-riskju — li jqarraq — f'unitajiet ta' sforz-għal-kull-benefiċċju li kulħadd jista' jirraġuna dwarhom.

## Għaliex huwa importanti

"Inaqqas l-attakki tal-qalb b'25%!" jinstema' deċiżiv. Jekk ir-riskju bażi huwa 4% fuq 5 snin, it-tnaqqis assolut huwa punt perċentwali wieħed, għalhekk **100 persuna jridu jieħdu l-mediċina għal 5 snin biex waħda tibbenefika** — u l-100 kollha jħallsu l-kostijiet u l-effetti sekondarji. L-NNT huwa l-antidotu għall-marketing tar-riskju relattiv, li hija r-raġuni li l-mediċina bbażata fuq l-evidenza tmexxi bih. Statins għall-prevenzjoni primarja: NNT ≈ 50–100 fuq 5 snin għal kull attakk tal-qalb evitat. Il-mera tiegħu, **NNH** (in-numru meħtieġ biex issir ħsara), tgħodd kemm jiġu ttrattati għal kull persuna li ssirilha ħsara.

## Il-matematika

```
ARR = control event rate − treatment event rate   (absolute risk reduction)
NNT = 1 / ARR

NNH = 1 / (harm rate_treatment − harm rate_control)

Economic bridge:
cost per event prevented = NNT × cost per treatment course
```

Dejjem iddikjara l-perjodu u l-popolazzjoni bażi — l-NNT huwa bla tifsira mingħajr it-tnejn.

## Eżempju maħdum

Sistema ta' tbassir tal-waqgħat fi sptar timmarka pazjenti b'riskju għoli għal intervent (sensuri fis-sodda, reviżjoni, superviżjoni). Prova: waqgħat bi ħsara jinżlu minn 3.2% għal 2.4% tar-rikoveri.

```
ARR = 0.8 percentage points → NNT = 1/0.008 = 125
   (125 patients must get the intervention bundle to prevent 1 injurious fall)

Intervention cost ≈ £40/patient → cost per fall prevented = 125 × 40 = £5,000
Cost of an injurious inpatient fall (extra stay, imaging, litigation) ≈ £12,000
Net: prevention pays ~2.4:1 — and the QALY gain is on top.
```

Innota kif l-NNT iżomm il-pretensjoni onesta: "inaqqas il-waqgħat b'25%" u "tipprevjeni waqgħa waħda għal kull 125 pazjent ittrattati" huma l-istess riżultat, persważivi b'mod differenti.

## Rabta mal-inġinerija tas-softwer

L-NNT hija l-unità t-tajba għal kwalunkwe gate jew kontroll li jaġixxi fuq ħafna oġġetti biex jaqbad ftit: **"in-numru ta' PRs li jridu jgħaddu mill-gate tar-reviżjoni tal-AI biex jinqabad difett wieħed li kien se jasal fil-produzzjoni."** Jekk il-gate jirrevedi 400 PR għal kull qabda reali (NNT = 400) b'4 minuti ta' attenzjoni tal-iżviluppatur kull wieħed, qabda waħda tiswa ~27 siegħa ta' żviluppatur — issa qabbel dak mal-kost tal-inċident li tipprevjeni. L-NNH jikkorrispondi għal pożittivi foloz: kemm PRs għal kull bandiera *falza*, u kemm tiswa kull waħda f'attenzjoni u fiduċja? Għodod stil screening (linters, scanners tas-sigurtà, sejbien ta' anomaliji) għandhom jiġu mal-aritmetika NNT/NNH — ara [l-ekonomija tal-iscreening](../l-ekonomija-tal-iscreening/) għaliex il-prevalenza baxxa tagħmel dawn in-numri brutali. [In-numru meħtieġ biex jiġu skrinjati](../in-numru-meħtieġ-biex-jiġu-skrinjati/) hija ċ-ċifra analoga livell 'il fuq, għal programm sħiħ ta' screening u trattament minflok trattament waħdu.

## Nases komuni

- **L-ebda perjodu**: "NNT = 50" ma tfisser xejn; "NNT = 50 fuq 5 snin" hija pretensjoni.
- **Trapjant tar-riskju bażi**: NNT ikkalkulat f'popolazzjoni tal-prova b'riskju għoli jikkrolla f'popolazzjoni ta' implimentazzjoni b'riskju baxx.
- **Tinjora l-NNH** — gate b'NNT 400 u NNH 3 huwa ġeneratur ta' xkiel, mhux sistema tas-sigurtà.

## Sorsi

- Laupacis A, Sackett DL, Roberts RS. "An assessment of clinically useful measures of the consequences of treatment." NEJM 1988. <https://pubmed.ncbi.nlm.nih.gov/3374545/>
- TheNNT explained. <https://www.thennt.com/thennt-explained/>
