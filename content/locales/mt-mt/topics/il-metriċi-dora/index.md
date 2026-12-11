# Il-Metriċi DORA

Il-metriċi DORA (DevOps Research and Assessment) huma erba' miżuri tal-prestazzjoni tal-kunsinna tas-softwer — il-frekwenza tad-deployment, il-lead time għall-bidliet, ir-rata ta' falliment tal-bidliet, u l-ħin ta' rkupru minn deployment falluta — flimkien mal-affidabbiltà bħala l-ħames waħda. Huma l-aktar punti ta' referenza vvalidati tal-kunsinna fil-qasam, u kull waħda għandha qari dirett tal-ekonomija tas-saħħa.

## Għaliex huwa importanti

L-għaxar snin ta' riċerka tad-DORA jorbtu dawn il-metriċi mal-prestazzjoni organizzazzjonali. Il-gruppi tar-rapport tal-2024: it-timijiet **elite** jimplimentaw fuq talba (bosta drabi kuljum), jieħdu inqas minn jum mill-commit sal-produzzjoni, ifallu ~5% tal-bidliet, u jirkupraw f'inqas minn siegħa; il-prestaturi **baxxi** jimplimentaw kull xahar jew inqas, jieħdu xhur, ifallu ~40% tal-bidliet, u jirkupraw f'ġimgħat. Għal sistema tas-saħħa, dawn mhumiex numri tal-vanità tal-IT: jiddeterminaw kemm il-valur kliniku jasal malajr għand il-pazjenti u kemm riskju ġġorr kull bidla.

## Il-matematika

```
Deployment frequency    = production deployments / time
Lead time for changes   = t(deploy) − t(commit), median
Change failure rate     = failed changes / total changes × 100
Recovery time (MTTR)    = t(restored) − t(failure), median
Reliability             = SLO attainment (availability, latency, correctness)
```

Traduzzjonijiet għall-ekonomija tas-saħħa:

```
Lead time     → cost-of-delay.md: weeks in the pipeline × CoD (£ or QALYs/week)
Failure rate  → adverse-event rate of software change: CFR × cost per incident
Recovery time → downtime harm: MTTR × (lost clinical activity + safety exposure)/hr
Reliability   → benefit discount: a service at 99% availability delivers ≈ 0.99
                of its modelled benefit — the software analogue of adherence
```

## Eżempju maħdum

It-tim tas-softwer tal-fluss tal-pazjent ta' trust, qabel/wara investiment fl-inġinerija tal-kunsinna:

```
                    Before      After
Deploys             monthly     weekly
Lead time           6 weeks     4 days
CFR                 25%         8%
MTTR                2 days      2 hours
```

It-tim jibgħat ~30 titjib fis-sena b'valur medju għal kull titjib ta' £4,000 fil-ġimgħa ([CoD](../il-kost-tad-dewmien/)). It-tnaqqis tal-lead time ta' ~5.4 ġimgħat jiġbed 'il quddiem il-fluss ta' benefiċċji ta' kull titjib: 30 × 5.4 × 4,000 ≈ **£648,000 fis-sena** ta' valur ikkunsinnat aktar kmieni. Titjib tas-CFR: 30 × (0.25 − 0.08) = ~5 inqas bidliet falluti fis-sena × £15,000 kost medju tal-inċident (waqfien tas-sistema klinika, rimedjazzjoni) = **£76,500 fis-sena**. L-investiment fil-kunsinna jiġi vvalutat fl-istess munita bħal kwalunkwe intervent kliniku.

## Rabta mal-inġinerija tas-softwer

Din *hija* n-naħa tas-softwer — ir-rabta li jistħoqq tiġi ddikjarata hija l-immappjar bil-maqlub: il-metriċi DORA huma l-metriċi operazzjonali tal-isptar libsin ħwejjeġ differenti. Lead time ↔ [mir-riferiment sat-trattament](../mir-riferiment-sat-trattament/); rata ta' falliment tal-bidliet ↔ [rata tar-rikoveru ripetut](../ir-rata-tar-rikoveru-ripetut/) (xogħol li reġa' lura); MTTR ↔ rispons ta' emerġenza; frekwenza tad-deployment ↔ fluss tal-kliniċi. Il-metodi ta' titjib jitrasferixxu fiż-żewġ direzzjonijiet għax it-tnejn huma sistemi ta' kjuwijiet taħt limitazzjonijiet tas-sigurtà. Innota wkoll is-sejba tal-AI tad-DORA 2025: l-adozzjoni tal-AI issa tikkorrela ma' fluss ogħla iżda stabbiltà *agħar* — intervent b'effikaċja u effetti sekondarji, li jitlob eżattament l-analiżi tal-benefiċċju nett li jgħallem dan ir-repożitorju (ara [il-produttività tal-iżviluppatur bl-AI](../il-produttività-tal-iżviluppatur-bl-ai/)).

## Nases komuni

- **Manipulazzjoni tal-metriċi**: għadd ta' deployments minfuħ b'rilaxxi vojta; CFR imnaqqas billi ma jgħoddux hotfixes bħala fallimenti. Iddefinixxi l-avvenimenti b'preċiżjoni, bħalma l-HTA tiddefinixxi l-endpoints.
- **Tabelli tal-klassifika bejn timijiet**: il-gruppi DORA jqabblu prattiki, mhux timijiet bi profili ta' riskju differenti; tim ta' sistemi kliniċi f'"għoli" jista' jkun ottimali fejn "elite" ikun bla ħsieb.
- **Ottimizzazzjoni ta' metrika waħda**: veloċità mingħajr CFR/affidabbiltà hija l-kompromess bejn fluss u instabbiltà — dejjem irrapporta l-erbgħa flimkien (huma [tabella tal-kost-konsegwenza](../l-analiżi-tal-kost-konsegwenza/), mhux punteġġ).

## Sorsi

- DORA research and reports. <https://dora.dev/>
- 2024 DORA benchmarks summary. <https://octopus.com/devops/metrics/dora-metrics/>
- DORA 2025 State of AI-assisted Software Development. <https://dora.dev/dora-report-2025/>
