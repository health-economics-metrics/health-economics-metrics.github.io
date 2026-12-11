# Metricile DORA

Metricile DORA (DevOps Research and Assessment) sunt patru măsuri ale performanței de livrare software — frecvența lansărilor, timpul de livrare a modificărilor, rata de eșec a modificărilor și timpul de recuperare după o lansare eșuată —, plus fiabilitatea ca a cincea. Sunt cele mai validate repere de livrare din domeniu și fiecare are o lectură directă în economia sănătății.

## De ce contează

Un deceniu de cercetare DORA leagă aceste metrici de performanța organizațională. Grupele din raportul 2024: echipele **de elită** lansează la cerere (de mai multe ori pe zi), au sub o zi de la commit la producție, eșuează ~5% dintre modificări și se recuperează în sub o oră; cele **slabe** lansează lunar sau mai rar, au nevoie de luni, eșuează ~40% dintre modificări și se recuperează în săptămâni. Pentru un sistem de sănătate, acestea nu sunt cifre de vanitate IT: determină cât de repede ajunge valoarea clinică la pacienți și cât risc poartă fiecare modificare.

## Matematica

```
Deployment frequency    = production deployments / time
Lead time for changes   = t(deploy) − t(commit), median
Change failure rate     = failed changes / total changes × 100
Recovery time (MTTR)    = t(restored) − t(failure), median
Reliability             = SLO attainment (availability, latency, correctness)
```

Traduceri în economia sănătății:

```
Lead time     → cost-of-delay.md: weeks in the pipeline × CoD (£ or QALYs/week)
Failure rate  → adverse-event rate of software change: CFR × cost per incident
Recovery time → downtime harm: MTTR × (lost clinical activity + safety exposure)/hr
Reliability   → benefit discount: a service at 99% availability delivers ≈ 0.99
                of its modelled benefit — the software analogue of adherence
```

## Exemplu lucrat

Echipa de software pentru fluxul pacienților a unui trust, înainte/după o investiție în ingineria livrării:

```
                    Before      After
Deploys             monthly     weekly
Lead time           6 weeks     4 days
CFR                 25%         8%
MTTR                2 days      2 hours
```

Echipa livrează ~30 de îmbunătățiri/an cu o valoare medie per îmbunătățire de 4.000 £/săptămână ([CoD](../costul-întârzierii/)). Reducerea timpului de livrare cu ~5,4 săptămâni aduce mai devreme fluxul de beneficii al fiecărei îmbunătățiri: 30 × 5,4 × 4.000 ≈ **648.000 £/an** de valoare livrată mai repede. Îmbunătățirea ratei de eșec: 30 × (0,25 − 0,08) = ~5 modificări eșuate mai puțin/an × 15.000 £ cost mediu per incident (indisponibilitatea sistemelor clinice, remediere) = **76.500 £/an**. Investiția în livrare se evaluează în aceeași monedă ca orice intervenție clinică.

## Legătura cu ingineria software

Aceasta *este* partea de software — legătura care merită enunțată este maparea inversă: metricile DORA sunt metricile operaționale ale spitalului în haine diferite. Timp de livrare ↔ [de la trimitere la tratament](../de-la-trimitere-la-tratament/); rata de eșec a modificărilor ↔ [rata reinternărilor](../rata-reinternărilor/) (muncă ce s-a întors); MTTR ↔ răspunsul la urgențe; frecvența lansărilor ↔ debitul clinicii. Metodele de îmbunătățire se transferă în ambele sensuri, pentru că ambele sunt sisteme de cozi sub constrângeri de siguranță. Rețineți și constatarea DORA 2025 privind AI: adoptarea AI se corelează acum cu debit mai mare, dar cu stabilitate *mai slabă* — o intervenție cu eficacitate și efecte adverse, care cere exact analiza de beneficiu net pe care o predă acest depozit (vedeți [productivitatea dezvoltatorilor cu AI](../productivitatea-dezvoltatorilor-cu-ai/)).

## Capcane

- **Manipularea metricilor**: numărul lansărilor umflat cu lansări fără efect; rata de eșec micșorată prin nenumărarea corecțiilor urgente ca eșecuri. Definiți evenimentele precis, cum definește HTA obiectivele studiului.
- **Clasamente între echipe**: grupele DORA compară practici, nu echipe cu profiluri de risc diferite; o echipă de sisteme clinice „înaltă” poate fi optimă acolo unde „elită” ar fi iresponsabilă.
- **Optimizarea unei singure metrici**: viteza fără rata de eșec/fiabilitate este compromisul debit-instabilitate — raportați întotdeauna cele patru împreună (sunt un [tabel cost-consecințe](../analiza-cost-consecințe/), nu un scor).

## Surse

- DORA research and reports. <https://dora.dev/>
- 2024 DORA benchmarks summary. <https://octopus.com/devops/metrics/dora-metrics/>
- DORA 2025 State of AI-assisted Software Development. <https://dora.dev/dora-report-2025/>
