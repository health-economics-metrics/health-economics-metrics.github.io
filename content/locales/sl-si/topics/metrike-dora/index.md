# Metrike DORA

Metrike DORA (DevOps Research and Assessment) so štiri mere uspešnosti dobave programske opreme — pogostost uvedb, čas od spremembe do uvedbe, delež neuspelih sprememb in čas okrevanja po neuspeli uvedbi —, z zanesljivostjo kot peto. So najbolje preverjena merila dobave na tem področju in vsako ima neposredno zdravstvenoekonomsko branje.

## Zakaj je to pomembno

Desetletje raziskav DORA te metrike povezuje z uspešnostjo organizacij. Skupine iz poročila 2024: **elitne** ekipe uvajajo na zahtevo (večkrat na dan), od potrditve kode do produkcije potrebujejo manj kot dan, ~5 % sprememb spodleti in okrevajo v manj kot uri; **nizko uspešne** uvajajo mesečno ali redkeje, potrebujejo mesece, spodleti ~40 % sprememb in okrevajo tedne. Za zdravstveni sistem to niso številke za informacijsko nečimrnost: določajo, kako hitro klinična vrednost doseže bolnike in koliko tveganja nosi vsaka sprememba.

## Matematika

```
Deployment frequency    = production deployments / time
Lead time for changes   = t(deploy) − t(commit), median
Change failure rate     = failed changes / total changes × 100
Recovery time (MTTR)    = t(restored) − t(failure), median
Reliability             = SLO attainment (availability, latency, correctness)
```

Zdravstvenoekonomski prevodi:

```
Lead time     → cost-of-delay.md: weeks in the pipeline × CoD (£ or QALYs/week)
Failure rate  → adverse-event rate of software change: CFR × cost per incident
Recovery time → downtime harm: MTTR × (lost clinical activity + safety exposure)/hr
Reliability   → benefit discount: a service at 99% availability delivers ≈ 0.99
                of its modelled benefit — the software analogue of adherence
```

## Praktični primer

Ekipa za programsko opremo toka bolnikov v zavodu, pred naložbo v inženirstvo dobave in po njej:

```
                    Before      After
Deploys             monthly     weekly
Lead time           6 weeks     4 days
CFR                 25%         8%
MTTR                2 days      2 hours
```

Ekipa dobavi ~30 izboljšav/leto s povprečno vrednostjo 4.000 £/teden na izboljšavo ([CoD](../stroški-zamude/)). Skrajšanje časa dobave za ~5,4 tedna tok koristi vsake izboljšave pomakne naprej: 30 × 5,4 × 4.000 ≈ **648.000 £/leto** prej dobavljene vrednosti. Izboljšava CFR: 30 × (0,25 − 0,08) = ~5 manj neuspelih sprememb/leto × 15.000 £ povprečnega stroška incidenta (izpad kliničnega sistema, sanacija) = **76.500 £/leto**. Naložba v dobavo je ovrednotena v isti valuti kot vsaka klinična intervencija.

## Povezava s programskim inženirstvom

To *je* programska stran — omeniti velja povratno preslikavo: metrike DORA so operativne metrike bolnišnice v drugih oblačilih. Čas dobave ↔ [od napotitve do zdravljenja](../od-napotitve-do-zdravljenja/); delež neuspelih sprememb ↔ [stopnja ponovnih sprejemov](../stopnja-ponovnih-sprejemov/) (delo, ki se je vrnilo); MTTR ↔ nujni odziv; pogostost uvedb ↔ prepustnost ambulant. Metode izboljševanja se prenašajo v obe smeri, ker sta oboje čakalni sistemi pod varnostnimi omejitvami. Upoštevajte tudi ugotovitev DORA 2025 o UI: uvajanje UI je zdaj povezano z večjo prepustnostjo, a *slabšo* stabilnostjo — intervencija z učinkovitostjo in stranskimi učinki, ki zahteva prav analizo neto koristi, ki jo uči ta repozitorij (glejte [produktivnost razvijalcev z UI](../produktivnost-razvijalcev-z-ui/)).

## Pasti

- **Prirejanje metrik**: število uvedb, napihnjeno s praznimi izdajami; CFR, znižan s tem, da popravki v naglici ne štejejo kot neuspehi. Dogodke opredelite natančno, kot HTA opredeli končne točke.
- **Lestvice med ekipami**: skupine DORA primerjajo prakse, ne ekip z različnimi profili tveganja; ekipa kliničnih sistemov na ravni „visoko“ je lahko optimalna tam, kjer bi bilo „elitno“ nepremišljeno.
- **Optimizacija ene metrike**: hitrost brez CFR in zanesljivosti je kompromis prepustnost–nestabilnost — vedno poročajte vse štiri skupaj (so [tabela stroškov in posledic](../analiza-stroškov-in-posledic/), ne ocena).

## Viri

- DORA research and reports. <https://dora.dev/>
- 2024 DORA benchmarks summary. <https://octopus.com/devops/metrics/dora-metrics/>
- DORA 2025 State of AI-assisted Software Development. <https://dora.dev/dora-report-2025/>
