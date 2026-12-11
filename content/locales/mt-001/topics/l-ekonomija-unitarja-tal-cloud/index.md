# L-Ekonomija Unitarja tal-Cloud (FinOps)

L-ekonomija unitarja tal-cloud tittraduċi l-infiq mhux ipproċessat tal-cloud f'**kost għal kull unità ta' output** — għal kull klijent, għal kull tranżazzjoni, għal kull każ solvut, għal kull token. Hija l-kapaċità FinOps li tittrasforma "il-fattura tal-AWS tagħna hija £400k fix-xahar" f'"li taqdi pazjent wieħed tiswa £0.83".

## Għaliex huwa importanti

In-numri tal-infiq totali ma jistgħux iwieġbu l-mistoqsijiet li jimportaw: il-prodott qed isir aktar jew anqas effiċjenti? It-tkabbir ittejjeb jew jeqred il-marġni? X'għandna nitolbu? Il-kostijiet unitarji jwieġbu t-tlieta. Għas-saħħa diġitali speċifikament, "kost għal kull każ solvut" *huwa* kost unitarju tas-servizz tas-saħħa — komparabbli direttament maċ-ċifri tan-[National Cost Collection](../it-tariffa-nazzjonali-u-l-kostijiet-unitarji/) li kummissjonarju juża għal kull servizz ieħor, li jagħmilha l-lingwa naturali biex tagħti prezz lill-mogħdijiet diġitali kontra dawk tradizzjonali.

## Il-matematika

```
Unit cost = total allocated cost (incl. shared/platform costs) / units delivered

Two families:
  resource-efficiency units: cost/GB stored, cost/vCPU-hour, cost/token,
                             cost/build-minute
  business units:            cost/customer, cost/transaction, cost/consultation,
                             cost/case-resolved

Marginal vs average discipline applies (marginal-vs-average-cost.md):
committed/reserved spend makes marginal unit cost ≈ 0 until the next
commitment step — price expansion decisions at marginal, efficiency
trends at average.
```

## Eżempju maħdum

Servizz diġitali ta' triaġġ: infiq tal-cloud £62,000 fix-xahar (komputazzjoni £30k, data £18k, allokazzjoni tal-pjattaforma kondiviża £14k), li jittratta 380,000 episodju ta' triaġġ fix-xahar:

```
Average cost per episode = 62,000 / 380,000 ≈ £0.163

Commissioner comparison: telephone triage ≈ £8–12/call, GP consultation ≈ £42
→ digital episode runs at ~2% of the cheapest human alternative — the
channel-shift economics of gds-service-metrics.md, from the cost side.

Trend check: last year £0.21/episode at 240k episodes → improving scale
economics (fixed platform costs amortizing), worth a headline in the QBR.
```

## Rabta mal-inġinerija tas-softwer

L-ekonomija unitarja hija fejn l-għażliet tal-inġinerija jsiru leġibbli finanzjarjament: arkitettura li tnaqqas bin-nofs il-kost għal kull episodju hija vantaġġ tal-prezzar; waħda li tiskala b'mod superlineari hija bomba tal-ħin viżibbli biss f'din il-metrika. Prattiki li jitrasferixxu mill-kostar tas-saħħa: **ippubblika r-regoli ta' allokazzjoni** (il-kostijiet kondiviżi kienu jgħawġu ċ-ċifri għal kull unità sakemm PLICS standardizzat il-kostar fil-livell tal-pazjent — l-allokazzjoni tal-kost tal-pjattaforma tiegħek teħtieġ l-istess rigorożità); **agħżel unitajiet li x-xerrej jaħseb fihom** (il-kummissjonarji jixtru episodji, mhux vCPUs); u itma' l-kostijiet unitarji f'kull mudell tal-[ICER](../il-proporzjon-inkrementali-tal-kosteffettività/) u tal-[impatt fuq il-baġit](../l-analiżi-tal-impatt-fuq-il-baġit/) bħala d-denominatur awtorevoli tal-kost. Għall-funzjonijiet tal-AI, l-unità hija t-token — ara [l-ekonomija unitarja tal-inferenza](../l-ekonomija-unitarja-tal-inferenza/).

## Nases komuni

- **Tinjora l-kostijiet kondiviżi**: kostijiet unitarji li jeskludu l-allokazzjonijiet tal-pjattaforma/sigurtà/on-call jissottovalutaw bi 30–50% u jikkollassaw fl-awditu.
- **Denominaturi tal-vanità**: "kost għal kull sejħa tal-API" tfaħħar; "kost għal kull episodju ta' pazjent komplut" tinforma.
- **Prezzar b'kost medju ta' deċiżjonijiet marġinali**: li tiffattura lit-timijiet kost unitarju medju għal użu li marġinalment huwa b'xejn jixpruna teatru ta' evitar tal-ħela (ara [it-tariffa nazzjonali](../it-tariffa-nazzjonali-u-l-kostijiet-unitarji/) għall-verżjoni tan-NHS ta' dan id-difett tal-inċentiv).

## Sorsi

- FinOps Foundation, unit economics. <https://www.finops.org/framework/capabilities/unit-economics/>
- FinOps Foundation, introduction to cloud unit economics. <https://www.finops.org/wg/introduction-cloud-unit-economics/>
