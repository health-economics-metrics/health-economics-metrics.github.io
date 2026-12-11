# Il-Metriċi tal-Fluss

Il-metriċi tal-fluss ikejlu kif ix-xogħol jiċċaqlaq minn sistema ta' kunsinna: iċ-ċiklu taż-żmien, il-lead time, il-fluss, ix-xogħol li għaddej (WIP), u l-effiċjenza tal-fluss. Huma rregolati mil-Liġi ta' Little — l-istess matematika tal-kjuwijiet li tiggverna s-sodod tal-isptar u l-listi ta' stennija.

## Għaliex huwa importanti

Il-biċċa l-kbira tal-ħin tal-kunsinna mhux xogħol — huwa stennija. Studji tal-effiċjenza tal-fluss ta' xogħol tal-għarfien rutinarjament isibu oġġetti li jinħadmu b'mod attiv biss **5–15%** tal-ħin li għadda; il-bqija huma kjuwijiet. Dan ifisser li l-aktar aċċelerazzjoni rħisa hija t-tneħħija tal-kju, mhux l-impjieg — preċiżament l-għarfien li programmi tal-fluss tal-pazjent fl-isptar skoprew dwar is-sodod. Għal kwalunkwe ħaġa b'[kost tad-dewmien](../il-kost-tad-dewmien/), il-metriċi tal-fluss isibu fejn jakkumula l-kost tad-dewmien.

## Il-matematika

```
Cycle time      = t(finished) − t(started)
Lead time       = t(delivered) − t(requested)     (includes pre-work queue)
Throughput      = items completed / period
WIP             = items started but unfinished
Flow efficiency = active time / (active + wait time) × 100

Little's Law:  average WIP = throughput × average cycle time
               (equivalently: cycle time = WIP / throughput)
```

Il-Liġi ta' Little hija l-liva: bi fluss fiss, li tnaqqas il-WIP tnaqqas iċ-ċiklu taż-żmien proporzjonalment. Tħaddem ukoll l-isptarijiet: `beds occupied = admissions/day × length of stay`.

## Eżempju maħdum

Tim għandu 40 oġġett li għaddejjin u jlesti 10 fil-ġimgħa: ċiklu taż-żmien = 40/10 = 4 ġimgħat. Jimponu limiti tal-WIP, u jaqtgħu l-WIP għal 15: ċiklu taż-żmien = 15/10 = **1.5 ġimgħa** — l-istess persuni, l-istess fluss, kunsinna 62% aktar mgħaġġla, purament minn dixxiplina tal-kju.

Bi prezz tas-CoD: jekk l-oġġetti jiswew medja ta' £3,000 fil-ġimgħa ta' kost tad-dewmien, kull oġġett issa jqatta' 2.5 ġimgħat anqas fil-kju: 10 oġġetti fil-ġimgħa × 2.5 × 3,000 = **£75,000 fil-ġimgħa ta' kost tad-dewmien eliminat** — minn bidla fil-politika li ma tiswa xejn.

Mera tal-isptar: 40 rikoveru kuljum × 6.0 ijiem LOS = 240 sodda; aqta' l-istennija mhux klinika fi ħdan il-LOS għal 5.6 ijiem u 16-il sodda jinħelsu ([it-tul tar-residenza](../it-tul-tar-residenza/)) — l-istess liġi, l-istess liva.

## Rabta mal-inġinerija tas-softwer

Il-metriċi tal-fluss huma l-lingwa kondiviża bejn l-inġinerija tal-kunsinna u l-operazzjonijiet tas-saħħa:

- **Punti ta' referenza tas-sottostadji tal-PR** (LinearB, ~8M PR): ħin elite ta' pickup &lt; 7s, reviżjoni &lt; 6s, ċiklu totali &lt; ~26s — il-ħin ta' pickup huwa kju pur, l-ewwel ħaġa li tattakka.
- **[Il-listi ta' stennija](../l-impatt-fuq-il-lista-ta-stennija/)** huma backlogs; **[l-RTT](../mir-riferiment-sat-trattament/)** huwa lead time; **[l-okkupazzjoni tas-sodod](../jiem-sodda-ffrankati/)** hija WIP. It-titjib jitrasferixxi fiż-żewġ direzzjonijiet: limiti tal-WIP ↔ twittija tar-rikoveri; instrumentazzjoni tal-ħin fil-kju ↔ segwitu tal-istadji tal-mogħdija.
- Effiċjenza tal-fluss taħt il-15% hija normali fiż-żewġ oqsma, u t-tnejn jaħbuha għax *in-nies* ikunu impenjati waqt li *x-xogħol* jistenna — kejjel l-arloġġ tax-xogħol, mhux tal-ħaddiema.

## Nases komuni

- **Adorazzjoni tal-użu**: li timbotta l-użu tal-ħaddiema lejn 100% jisplodi l-ħinijiet tal-kju b'mod mhux lineari (M/M/1: stennija ∝ ρ/(1−ρ)) — ir-raġuni li sptarijiet okkupati b'95% jinqafdu u timijiet allokati b'95% jieqfu.
- **Medji fuq distribuzzjonijiet imxandra**: iċ-ċikli taż-żmien għandhom denb tqil; bassar bil-perċentili (p85), mhux bil-medji.
- **Tnaqqis tal-WIP billi tirrifjuta x-xogħol aktar kmieni** u ssejjaħlu titjib tal-fluss — id-domanda ma sparietx, ingabret barra mill-konfini tal-kejl (il-verżjoni tal-isptar: ambulanzi jistennew barra l-ED).

## Sorsi

- Little's Law and flow metrics overviews. <https://agility-at-scale.com/safe/lpm/flow-metrics/> ; <https://getdx.com/blog/flow-metrics/>
- LinearB engineering benchmarks. <https://linearb.io/resources/engineering-benchmarks>
- Reinertsen DG, *The Principles of Product Development Flow*.
