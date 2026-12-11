# In-Numru Meħtieġ biex Jiġu Skrinjati (NNS)

L-NNS huwa n-numru ta' persuni li jridu jiġu skrinjati — mhux sempliċiment ittrattati — biex jiġi evitat **wieħed** riżultat ħażin fuq perjodu ta' segwitu definit, mogħtija r-riskju bażi tal-popolazzjoni u t-tnaqqis relattiv tar-riskju li jiksbu s-sejbien bikri u t-trattament. Huwa l-analogu tal-NNT fil-livell tal-programm ta' screening: l-NNT jistaqsi kemm iridu jiġu *ttrattati* biex jiġi evitat riżultat wieħed; l-NNS jistaqsi kemm iridu jgħaddu mill-mogħdija sħiħa *screen-u-mbagħad-ittratta* biex jaslu hemm.

## Għaliex huwa importanti

Rembold introduċa l-NNS fl-1998 speċifikament biex il-programmi ta' screening ikunu jistgħu jitqabblu fuq l-istess bażi bħat-trattamenti, għax it-tnaqqis relattiv tar-riskju ewlieni ta' test ta' screening jaħbi żewġ affarijiet li dak ta' trattament ma jaħbix: ir-riskju bażi tal-popolazzjoni verament mistiedna tiskrinja, u l-fatt li kull persuna skrinjata ġġorr il-kost tat-test u l-piż tal-pożittivi foloz, mhux biss il-minoranza li tibbenefika. Il-bieb tal-kosteffettività tal-UK National Screening Committee (ara [l-ekonomija tal-iscreening](../l-ekonomija-tal-iscreening/)) huwa mibni fuq din id-distinzjoni — programm ta' screening b'tnaqqis relattiv tar-riskju impressjonanti f'popolazzjoni b'riskju bażi baxx xorta jista' jkollu NNS fl-eluf, f'liema punt il-kost tal-programm għal kull riżultat evitat isir il-mistoqsija reali.

## Il-matematika

```
NNS = 1 / (baseline_risk × relative_risk_reduction)

baseline_risk           = probability of the outcome in the screened
                           population over the follow-up period (0–1)
relative_risk_reduction = proportional risk reduction achieved by
                           screening-enabled early treatment (0–1)

Program cost per outcome prevented = NNS × cost_per_screen
```

Qabbel direttament mal-[NNT](../in-numru-meħtieġ-biex-jiġu-ttrattati/): l-NNS jiġbor l-effettività tal-lembut kollu screen → dijanjosi → trattament f'numru wieħed, filwaqt li l-NNT diġà jassumi li l-pazjent huwa dijanjostikat u beda t-trattament.

## Eżempju maħdum

Il-popolazzjoni mmirata ta' programm ta' screening għandha riskju bażi ta' avveniment ta' 2% fil-perjodu tal-istudju (`baseline_risk = 0.02`), u s-sejbien bikri jikseb tnaqqis relattiv tar-riskju ta' 25% (`relative_risk_reduction = 0.25`):

```
NNS = 1 / (0.02 × 0.25) = 1 / 0.005 = 200

200 people must be screened to prevent one outcome.

At £50 per screen:
Programme cost per outcome prevented = 200 × £50 = £10,000
```

Dik iċ-ċifra ta' £10,000 hija dik li għandha tiġi miżuna kontra l-kost tar-riżultat innifsu u l-QALYs li kien se jiswa — l-istess tqabbil li [l-ekonomija tal-prevenzjoni](../l-ekonomija-tal-prevenzjoni/) tagħmel għal programmi ta' prevenzjoni b'mod ġenerali.

## Rabta mal-inġinerija tas-softwer

L-NNS huwa "kemm utenti, avvenimenti jew talbiet iridu jgħaddu minn fluss ta' sejbien jew triaġġ biex jinqabad pożittiv veru wieħed li jistħoqq azzjoni" — rilevanti direttament għas-sistemi ta' monitoraġġ u triaġġ ibbażati fuq allarmi, fejn kundizzjoni mmirata bi prevalenza baxxa tgħolli l-NNS bl-istess mod li tikkrolla l-valur predittiv pożittiv (ara [l-ekonomija tal-iscreening](../l-ekonomija-tal-iscreening/) u [l-evalwazzjoni tal-AI klinika](../l-evalwazzjoni-tal-ai-klinika/)). Regola ta' monitoraġġ li trid tipproċessa 200 avveniment għal kull qabda reali tistħoqq titħaddem biss jekk il-qabda tiswa mill-inqas 200 darba l-kost tat-triaġġ għal kull avveniment — l-istess aritmetika bħall-eżempju maħdum tal-kura tas-saħħa hawn fuq.

## Nases komuni

- **Tinjora d-dipendenza fuq ir-riskju bażi**: l-istess test jew programm ta' screening għandu NNS — u kosteffettività — differenti ħafna f'popolazzjoni b'riskju għoli meta mqabbel ma' waħda b'riskju baxx. Qatt tikkwota NNS mingħajr ma tiddikjara l-popolazzjoni li għaliha ġie kkalkulat.
- **Tgħodd id-denominatur żbaljat**: l-NNS jgħodd persuni *skrinjati*, mhux persuni li jkunu pożittivi jew jibdew trattament — diġà jinkorpora l-effettività tal-lembut kollu, għalhekk qatt m'għandu jitqabbel ma' metrika magħduda fuq il-pożittivi biss.
- **Tqabbil bejn perjodi ta' segwitu**: perjodu ta' segwitu aqsar ġeneralment jonfoħ l-NNS, għax jiġu osservati inqas avvenimenti fit-tieqa. Iċ-ċifri tal-NNS huma komparabbli biss meta jiġu kkalkulati fuq l-istess tul ta' segwitu.

## Sorsi

- Rembold CM. "Number needed to screen: development of a statistic for disease screening." BMJ. 1998;317(7154):307-12.
