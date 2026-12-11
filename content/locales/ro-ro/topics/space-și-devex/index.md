# SPACE și DevEx

SPACE (Satisfaction &amp; well-being, Performance, Activity, Communication &amp; collaboration, Efficiency &amp; flow — satisfacție și stare de bine, performanță, activitate, comunicare și colaborare, eficiență și flux) și DevEx (bucle de feedback, încărcare cognitivă, stare de flux) sunt cadre pentru măsurarea **multidimensională** a productivității dezvoltatorilor — răspunsul domeniului la descoperirea că nicio metrică singulară nu supraviețuiește contactului cu realitatea.

## De ce contează

Ambele cadre codifică aceeași lecție câștigată cu greu pe care cercetarea rezultatelor de sănătate a învățat-o cu decenii înainte: un singur număr (linii de cod; tensiunea arterială) denaturează o realitate multidimensională, iar optimizarea lui produce manipulare, nu îmbunătățire. SPACE prescrie combinarea metricilor din cel puțin trei dimensiuni, amestecând telemetria cu autoraportarea — structural identic cu modul în care [EQ-5D](../eq-5d/) profilează cinci dimensiuni înainte de a calcula vreun indice și cu motivul pentru care [PROM-urile](../rezultate-raportate-de-pacient/) există alături de măsurile clinice. Satisfacția/starea de bine nici ea nu este o garnitură moale: alimentează economia [retenției forței de muncă](../retenția-forței-de-muncă/), unde plecările sunt evaluate în luni de salariu încărcat.

## Matematica

Niciunul dintre cadre nu este o formulă; ambele sunt designuri de măsurare:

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

## Exemplu lucrat

O echipă de platformă justifică o investiție DevEx (accelerarea CI + refacerea documentației) pentru 300 de dezvoltatori:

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

## Legătura cu ingineria software

Acest document *este* partea de software; transferul merge spre economia sănătății. Un „an de inginer ajustat cu calitatea” — timp ponderat cu un indice standardizat de experiență — este construcția [QALY](../anul-de-viață-ajustat-cu-calitatea/) aplicată capacității de inginerie și îi moștenește regulile: ponderi dintr-un instrument validat (sondaj consecvent, scorare publicată), obținute *înaintea* comparației, niciodată ajustate pentru a flata un instrument favorit. Se aplică și lecția [SF-6D vs EQ-5D](../eq-5d/): instrumente diferite dau numere sistematic diferite, deci nu comparați niciodată indicii DevEx între instrumentele diferiților furnizori.

## Capcane

- **Prăbușirea într-o singură metrică**: tablourile de bord care reduc SPACE la un scor recreează problema pe care cadrul există ca s-o prevină.
- **Metrici de activitate ca rezultate**: commit-urile, PR-urile și punctele de poveste sunt Activitate — dimensiunea despre care SPACE avertizează explicit că este cea mai manipulabilă (analogul din sănătate: numărarea procedurilor, nu a recuperărilor).
- **Oboseala de sondaje și efectele Hawthorne**: instrumentele trimestriale ușoare bat interogarea săptămânală.
- **Compararea echipelor**: ca clasamentele de spitale fără ajustare pentru structura cazurilor — diferențele de context (domeniu, povara sistemelor vechi, serviciul de gardă) domină.

## Surse

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
