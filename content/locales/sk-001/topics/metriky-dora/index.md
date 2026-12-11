# Metriky DORA

Metriky DORA (DevOps Research and Assessment) sú štyri miery výkonnosti dodávky softvéru — frekvencia nasadzovania, čas dodania zmien, miera zlyhania zmien a čas obnovy po zlyhanom nasadení — a spoľahlivosť ako piata. Sú to najlepšie overené dodávkové benchmarky v odbore a každý má priamy zdravotnícko-ekonomický výklad.

## Prečo na tom záleží

Desaťročie výskumu DORA spája tieto metriky s výkonnosťou organizácií. Zhluky zo správy 2024: **elitné** tímy nasadzujú na požiadanie (viackrát denne), od commitu po produkciu im to trvá menej než deň, zlyhá ~5 % zmien a obnovia sa do hodiny; **slabé** tímy nasadzujú raz za mesiac či menej, trvá im to mesiace, zlyhá ~40 % zmien a obnova trvá týždne. Pre zdravotný systém to nie sú IT čísla na ozdobu: určujú, ako rýchlo sa klinická hodnota dostane k pacientom a koľko rizika nesie každá zmena.

## Matematika

```
Deployment frequency    = production deployments / time
Lead time for changes   = t(deploy) − t(commit), median
Change failure rate     = failed changes / total changes × 100
Recovery time (MTTR)    = t(restored) − t(failure), median
Reliability             = SLO attainment (availability, latency, correctness)
```

Zdravotnícko-ekonomické preklady:

```
Lead time     → cost-of-delay.md: weeks in the pipeline × CoD (£ or QALYs/week)
Failure rate  → adverse-event rate of software change: CFR × cost per incident
Recovery time → downtime harm: MTTR × (lost clinical activity + safety exposure)/hr
Reliability   → benefit discount: a service at 99% availability delivers ≈ 0.99
                of its modelled benefit — the software analogue of adherence
```

## Riešený príklad

Tím softvéru na tok pacientov v truste pred a po investícii do dodávkového inžinierstva:

```
                    Before      After
Deploys             monthly     weekly
Lead time           6 weeks     4 days
CFR                 25%         8%
MTTR                2 days      2 hours
```

Tím dodá ~30 zlepšení/rok s priemernou hodnotou 4 000 £/týždeň na zlepšenie ([CoD](../náklady-oneskorenia/)). Skrátenie času dodania o ~5,4 týždňa posunie tok prínosov každého zlepšenia dopredu: 30 × 5,4 × 4 000 ≈ **648 000 £/rok** hodnoty dodanej skôr. Zlepšenie CFR: 30 × (0,25 − 0,08) = ~5 zlyhaných zmien menej/rok × 15 000 £ priemerných nákladov incidentu (výpadok klinických systémov, náprava) = **76 500 £/rok**. Investícia do dodávky je ocenená v rovnakej mene ako akákoľvek klinická intervencia.

## Súvislosť so softvérovým inžinierstvom

Toto *je* softvérová strana — súvislosť, ktorú sa oplatí vysloviť, je opačné priradenie: metriky DORA sú prevádzkové metriky nemocnice v inom oblečení. Čas dodania ↔ [od odporučenia po liečbu](../od-odporučenia-po-liečbu/); miera zlyhania zmien ↔ [miera opakovaných prijatí](../miera-opakovaných-prijatí/) (práca, ktorá sa vrátila); MTTR ↔ reakcia na urgentné stavy; frekvencia nasadzovania ↔ priepustnosť ambulancií. Metódy zlepšovania sa prenášajú oboma smermi, lebo oboje sú systémy radov pod bezpečnostnými obmedzeniami. Všimnite si aj zistenie DORA 2025 o AI: prijatie AI dnes koreluje s vyššou priepustnosťou, ale *horšou* stabilitou — intervencia s účinnosťou aj vedľajšími účinkami, ktorá si žiada presne tú analýzu čistého prínosu, ktorú tento repozitár učí (pozri [produktivitu vývojárov s AI](../produktivita-vývojárov-s-ai/)).

## Úskalia

- **Manipulácia s metrikami**: počty nasadení nafúknuté prázdnymi vydaniami; CFR stlačená tým, že sa hotfixy nepočítajú ako zlyhania. Udalosti definujte presne, tak ako HTA definuje koncové ukazovatele.
- **Ligové tabuľky medzi tímami**: zhluky DORA porovnávajú postupy, nie tímy s rôznymi rizikovými profilmi; tím klinických systémov na úrovni „vysoká“ môže byť optimálny tam, kde by „elitná“ bola nezodpovedná.
- **Optimalizácia jednej metriky**: rýchlosť bez CFR a spoľahlivosti je kompromis priepustnosti a nestability — štyri metriky vykazujte vždy spolu (sú to [tabuľka nákladov a dôsledkov](../analýza-nákladov-a-dôsledkov/), nie skóre).

## Zdroje

- DORA research and reports. <https://dora.dev/>
- 2024 DORA benchmarks summary. <https://octopus.com/devops/metrics/dora-metrics/>
- DORA 2025 State of AI-assisted Software Development. <https://dora.dev/dora-report-2025/>
