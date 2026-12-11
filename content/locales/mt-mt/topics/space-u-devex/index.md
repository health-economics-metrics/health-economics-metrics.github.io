# SPACE u DevEx

SPACE (Sodisfazzjon u benessri, Prestazzjoni, Attività, Komunikazzjoni u kollaborazzjoni, Effiċjenza u fluss) u DevEx (ċikli ta' feedback, piż konjittiv, stat ta' fluss) huma oqfsa biex titkejjel il-produttività tal-iżviluppatur **f'ħafna dimensjonijiet** — it-tweġiba tal-qasam għall-iskoperta li l-ebda metrika waħda ma tissopravivi l-kuntatt mar-realtà.

## Għaliex huwa importanti

Iż-żewġ oqfsa jikkodifikaw l-istess lezzjoni miksuba bit-tbatija li r-riċerka tar-riżultati tas-saħħa tgħallmet għexieren ta' snin qabel: numru wieħed (linji ta' kodiċi; pressjoni tad-demm) jirrappreżenta ħażin realtà b'ħafna dimensjonijiet, u li tottimizzah jipproduċi manipulazzjoni, mhux titjib. SPACE jippreskrivi li tgħaqqad metriċi minn tal-anqas tliet dimensjonijiet, billi tħallat it-telemetrija mar-rapportar proprju — strutturalment identiku għal kif [EQ-5D](../eq-5d/) jagħti profil ta' ħames dimensjonijiet qabel jiġi kkalkulat xi indiċi, u r-raġuni li jeżistu [PROMs](../ir-riżultati-rrappurtati-mill-pazjent/) flimkien mal-miżuri kliniċi. Is-sodisfazzjon/il-benessri mhux sempliċiment tiżjin artab: jitma' l-ekonomija taż-[żamma tal-forza tax-xogħol](../iż-żamma-tal-forza-tax-xogħol/), fejn l-attrizzjoni tingħata prezz f'xhur ta' salarju mgħobbi.

## Il-matematika

L-ebda qafas mhu formula; it-tnejn huma disinni ta' kejl:

```
SPACE rule: ≥ 3 dimensions, ≥ 1 perceptual (survey) + ≥ 1 system (telemetry) metric

DevEx dimensions and example pairings:
  feedback loops  → CI duration (telemetry) + "waiting feels slow" (survey)
  cognitive load  → docs findability, onboarding time + perceived effort
  flow state      → meeting/interrupt density + self-reported focus

Derived indices (e.g., DX's DXI) map survey composites to time:
vendor claim ≈ 13 min/dev/week per index point — treat as a vendor
benchmark to validate locally, not a constant of nature.
```

## Eżempju maħdum

Tim ta' pjattaforma jiġġustifika investiment fid-DevEx (aċċellerazzjoni tas-CI + revisjoni tad-dokumentazzjoni) għal 300 żviluppatur:

```
Baseline: CI p75 = 28 min; survey "I lose focus waiting for builds": 62% agree
After:    CI p75 = 9 min;  agreement 24%

Time reclaimed (telemetry): 6 builds/day × 19 min × 0.4 usable = ~45 min/day/dev
Capacity value: 300 × 0.75h × 220d × £60/h ≈ £2.97M/year (non-cash-releasing —
see cash-releasing-vs-non-cash-releasing.md; the 0.4 usability factor is the
fragmentation discount from practitioner-time.md)
Perceptual corroboration is what makes the telemetry claim credible — either
alone is gameable; together they triangulate.
```

## Rabta mal-inġinerija tas-softwer

Din it-tema *hija* n-naħa tas-softwer; it-trasferiment imur lejn l-ekonomija tas-saħħa. "Sena ta' inġinier aġġustata skont il-kwalità" — ħin peżat b'indiċi standardizzat tal-esperjenza — hija l-kostruzzjoni tal-[QALY](../is-sena-ta-ħajja-aġġustata-skont-il-kwalità/) applikata għall-kapaċità tal-inġinerija, u tiret ir-regoli tal-QALY: piżijiet minn strument ivvalidat (stħarriġ konsistenti, punteġġ ippubblikat), miksuba *qabel* it-tqabbil, qatt irranġati biex ifaħħru għodda preferuta. Il-lezzjoni ta' [SF-6D kontra EQ-5D](../eq-5d/) tapplika wkoll: strumenti differenti jagħtu numri sistematikament differenti, għalhekk qatt tqabbel indiċijiet DevEx bejn strumenti ta' bejjiegħa differenti.

## Nases komuni

- **Kollass f'metrika waħda**: dashboards li jnaqqsu SPACE għal punteġġ wieħed jerġgħu joħolqu l-problema li l-qafas jeżisti biex jipprevjeni.
- **Metriċi ta' attività bħala riżultati**: commits, PRs u story points huma Attività — id-dimensjoni li SPACE twissi b'mod espliċitu li hija l-aktar li tista' tiġi manipulata (analoġija tas-saħħa: għadd ta' proċeduri, mhux ta' rkupru).
- **Għejja mill-istħarriġ u effetti Hawthorne**: strumenti ħfief ta' kull kwart jegħlbu interrogazzjoni ta' kull ġimgħa.
- **Tqabbil ta' timijiet**: bħal tabelli tal-klassifika tal-isptarijiet mingħajr aġġustament tat-taħlita tal-każijiet — id-differenzi tal-kuntest (qasam, piż ta' wirt, on-call) jiddominaw.

## Sorsi

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
