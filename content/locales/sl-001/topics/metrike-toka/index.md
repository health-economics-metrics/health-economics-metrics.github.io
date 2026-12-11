# Metrike toka

Metrike toka merijo, kako se delo premika skozi sistem dobave: čas cikla, čas od začetka do konca, prepustnost, delo v teku (WIP) in učinkovitost toka. Ureja jih Littlov zakon — ista matematika vrst, ki vlada bolniškim posteljam in čakalnim seznamom.

## Zakaj je to pomembno

Večina časa dobave ni delo — je čakanje. Študije učinkovitosti toka pri delu z znanjem redno ugotavljajo, da se na postavkah dejavno dela le **5–15 %** pretečenega časa; ostalo so vrste. To pomeni, da je najcenejši pospešek odprava vrst, ne zaposlovanje — natanko spoznanje, do katerega so pri posteljah prišli bolnišnični programi za tok bolnikov. Pri vsem, kar ima [stroške zamude](../stroški-zamude/), metrike toka pokažejo, kje se ti stroški nabirajo.

## Matematika

```
Cycle time      = t(finished) − t(started)
Lead time       = t(delivered) − t(requested)     (includes pre-work queue)
Throughput      = items completed / period
WIP             = items started but unfinished
Flow efficiency = active time / (active + wait time) × 100

Little's Law:  average WIP = throughput × average cycle time
               (equivalently: cycle time = WIP / throughput)
```

Littlov zakon je vzvod: pri stalni prepustnosti zmanjšanje WIP sorazmerno skrajša čas cikla. Poganja tudi bolnišnice: `beds occupied = admissions/day × length of stay`.

## Praktični primer

Ekipa ima 40 postavk v teku in jih dokonča 10/teden: čas cikla = 40/10 = 4 tedni. Uvede omejitve WIP in WIP zniža na 15: čas cikla = 15/10 = **1,5 tedna** — isti ljudje, ista prepustnost, 62 % hitrejša dobava, zgolj z disciplino vrste.

Ovrednoteno s CoD: če postavka v povprečju nosi 3.000 £/teden stroškov zamude, zdaj vsaka preživi 2,5 tedna manj v vrsti: 10 postavk/teden × 2,5 × 3.000 = **75.000 £/teden odpravljenih stroškov zamude** — s spremembo pravila, ki ne stane nič.

Bolnišnično zrcalo: 40 sprejemov/dan × 6,0 dneva LOS = 240 postelj; skrajšajte neklinično čakanje znotraj LOS na 5,6 dneva in sprosti se 16 postelj ([ležalna doba](../ležalna-doba/)) — isti zakon, isti vzvod.

## Povezava s programskim inženirstvom

Metrike toka so skupni jezik inženirstva dobave in zdravstvenih operacij:

- **Merila podfaz PR** (LinearB, ~8 milijonov PR): elitni čas prevzema &lt; 7 h, pregled &lt; 6 h, celoten cikel &lt; ~26 h — čas prevzema je čista vrsta in prvo, kar je treba napasti.
- **[Čakalni seznami](../vpliv-na-čakalni-seznam/)** so zaostanki; **[RTT](../od-napotitve-do-zdravljenja/)** je čas od začetka do konca; **[zasedenost postelj](../prihranjeni-bolniški-dnevi/)** je WIP. Izboljšave se prenašajo v obe smeri: omejitve WIP ↔ glajenje sprejemov; instrumentacija časa v vrsti ↔ sledenje fazam poti.
- Učinkovitost toka pod 15 % je običajna na obeh področjih in obe jo skrivata, ker so *ljudje* zasedeni, medtem ko *delo* čaka — merite uro dela, ne delavcev.

## Pasti

- **Čaščenje izkoriščenosti**: gnanje izkoriščenosti delavcev proti 100 % nelinearno raznese čase v vrstah (M/M/1: čakanje ∝ ρ/(1−ρ)) — zato 95-odstotno zasedene bolnišnice zastanejo in 95-odstotno razporejene ekipe obstanejo.
- **Povprečja pri asimetričnih porazdelitvah**: časi cikla imajo težke repe; napovedujte s percentili (p85), ne s povprečji.
- **Zniževanje WIP z zavračanjem dela na vhodu** in razglašanje tega za izboljšanje toka — povpraševanje ni izginilo, postavilo se je v vrsto zunaj merilne meje (bolnišnična različica: reševalna vozila čakajo pred urgenco).

## Viri

- Little's Law and flow metrics overviews. <https://agility-at-scale.com/safe/lpm/flow-metrics/> ; <https://getdx.com/blog/flow-metrics/>
- LinearB engineering benchmarks. <https://linearb.io/resources/engineering-benchmarks>
- Reinertsen DG, *The Principles of Product Development Flow*.
