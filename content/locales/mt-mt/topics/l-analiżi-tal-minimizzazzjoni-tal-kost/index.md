# L-Analiżi tal-Minimizzazzjoni tal-Kost (CMA)

Is-CMA tqabbel il-kostijiet biss, u tagħżel l-irħas għażla — leġittima *biss* meta r-riżultati tal-alternattivi jkunu ntwerew li huma ekwivalenti.

## Għaliex huwa importanti

Is-CMA hija l-analiżi l-aktar sempliċi u l-aktar abbużata. Il-pretensjoni ta' ekwivalenza tagħmel ix-xogħol kollu: jekk ir-riżultati verament ma jvarjawx (bijosimili kontra l-oriġinatur tiegħu; żewġ fornituri tal-istess servizz li jissodisfaw l-istess speċifikazzjoni), il-kost huwa l-mistoqsija waħdanija u s-CMA hija korretta. Ir-rigorożità tinsab fil-*prova* tal-ekwivalenza l-ewwel — normalment permezz ta' studju ta' non-inferjorità b'marġni speċifikat minn qabel — li huwa eżattament il-pass li x-xerrejja normalment jaqbżu.

## Il-matematika

```
Given evidence that Effect_A ≈ Effect_B (within a pre-specified margin δ):
Choose min(Cost_A, Cost_B)

Costs measured from the same perspective, over the same horizon,
including switching/transition costs.
```

Jekk l-ekwivalenza ma tistax tiġi ppruvata, is-CMA hija invalida — uża [CEA](../l-analiżi-tal-kosteffettività/)/[CUA](../l-analiżi-tal-kost-utilità/) minflok.

## Eżempju maħdum

Trust jagħżel bejn żewġ pjattaformi ta' konsultazzjoni bil-vidjo. Pilot parallel ta' 3 xhur juri rati ta' tlestija 94.1% kontra 93.8%, sodisfazzjon tal-pazjent 4.4 kontra 4.4 — differenzi fi ħdan id-δ miftiehem minn qabel ta' 2 punti perċentwali. Riżultati: ekwivalenti. Kostijiet fuq 3 snin:

```
                     Platform A     Platform B
Licences             £360,000       £210,000
Integration          £80,000        £150,000
Training/support     £60,000        £90,000
Total                £500,000       £450,000
```

Il-pjattaforma B tirbaħ b'£50,000 — *inkluż* il-kost ogħla ta' integrazzjoni tagħha. Mingħajr il-pilot, il-pretensjoni ta' ekwivalenza kienet tistrieħ fuq il-brochures tal-bejjiegħa, u differenza ta' punt wieħed fir-rata ta' tlestija (≈ eluf ta' konsultazzjonijiet falluti fis-sena) kienet tegħleb il-£50,000.

## Rabta mal-inġinerija tas-softwer

Is-CMA hija l-forma formali tal-akkwist ta' commodity: żewġ fornituri CI li jilħqu SLOs identiċi, żewġ ħażniet ta' oġġetti bl-istess speċifikazzjoni ta' durabbiltà. Il-lezzjoni tal-ekonomija tas-saħħa hija l-*ordni tal-operazzjonijiet*: l-ewwel ipprova l-ekwivalenza (benchmark kontra x-xogħol tiegħek, pilot kontra l-SLOs tiegħek, bil-marġni miftiehem minn qabel), imbagħad qabbel il-kostijiet totali inkluża l-migrazzjoni. "Bażikament huma l-istess, B irħas" mingħajr l-ewwel pass huwa kif organizzazzjonijiet jixtru l-għodda li hija 10% irħas u 40% agħar. Korollarju: meta bejjiegħ jargumenta fuq il-prezz, ġiegħlu jikkonferma l-ekwivalenza — dak jorbot fid-direzzjoni l-oħra wkoll.

## Nases komuni

- **Ekwivalenza preżunta** — id-dnub definenti; in-nuqqas ta' evidenza ta' differenza mhux evidenza ta' ekwivalenza (pilots b'qawwa baxxa "juru" ekwivalenza b'xejn).
- **Tħalli barra l-kostijiet tal-bidla** — il-migrazzjoni, it-taħriġ mill-ġdid u t-tħaddim parallel jappartjenu fin-naħa tal-kost.
- **Ekwivalenza fuq ir-riżultati ħżiena**: ekwivalenti fuq il-metrika mkejla, differenti fuq waħda li tgħodd (aċċessibbiltà, latenza tad-denb, ħruġ tad-data).

## Sorsi

- York Health Economics Consortium glossary: cost-minimization analysis. <https://yhec.co.uk/glossary/cost-minimisation-analysis/>
- Briggs AH, O'Brien BJ. "The death of cost-minimization analysis?" Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11288052/>
