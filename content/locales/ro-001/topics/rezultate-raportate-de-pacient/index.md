# Rezultate raportate de pacient (PROM, PREM, MCID)

PROM sunt instrumente standardizate prin care pacienții își raportează propria stare de sănătate (simptome, funcționare, calitatea vieții); PREM surprind *experiența* de îngrijire. **MCID** — diferența minimă importantă clinic — este cea mai mică schimbare de scor pe care pacienții o percep efectiv ca benefică: ștacheta pe care orice îmbunătățire revendicată trebuie să o treacă.

## De ce contează

PROM sunt moneda principală de eficacitate pentru sănătatea digitală: aplicațiile rareori mișcă mortalitatea, dar pot mișca în mod credibil scoruri validate de simptome. Instrumentele care contează sunt puține și standardizate — **PHQ-9** (depresie, 0–27; praguri de severitate la 5/10/15/20), **GAD-7** (anxietate, 0–21; praguri la 5/10/15), **EQ-5D** (utilitate pentru [QALY](../anul-de-viață-ajustat-cu-calitatea/)) —, iar reglementatorii, organismele de evaluare și plătitorii le acceptă tocmai pentru că sunt comparabile între produse și studii. MCID este poarta onestității: MCID pentru PHQ-9 ≈ 5 puncte, GAD-7 ≈ 4, indicele EQ-5D de obicei ~0,03–0,08 — o schimbare PHQ-9 de 1,5 puncte semnificativă statistic pe un eșantion mare este *reală, dar fără semnificație clinică*, iar un evaluator de dovezi o va spune.

## Matematica

```
PROM scoring: instrument-specific sums (e.g., PHQ-9 = Σ 9 items × 0–3)

MCID estimation:
  anchor-based:      score change among patients who report "somewhat better"
  distribution-based: ≈ 0.5 × SD of baseline scores (rough heuristic)

Response rate framing (for trials and dossiers):
  responder = patient improving ≥ MCID (or ≥50% for PHQ-9 convention)
  NNT = 1 / (responder rate_treatment − responder rate_control)
  — see number-needed-to-treat.md
```

## Exemplu lucrat

O aplicație de sprijin pentru depresie, studiu randomizat față de lista de așteptare, 12 săptămâni:

```
PHQ-9 change: app −6.2 points, control −2.1 → adjusted difference −4.1
MCID check: 4.1 < 5 → mean difference below MCID; report responders instead:
  responders (≥5-point drop): app 48%, control 22% → ARR 26%
  NNT = 1/0.26 ≈ 4 — four users treated per additional clinical response

Economic bridge: responders' EQ-5D gain 0.06 sustained 6 months
  = 0.03 QALYs; per 1,000 users: 260 extra responders × 0.03 = 7.8 QALYs
  ≈ £156,000–£234,000 of health value at NICE thresholds
```

Încadrarea responder/NNT rezistă revizuirii, acolo unde diferența medie sub MCID ar fi fost respinsă.

## Legătura cu ingineria software

PROM sunt o problemă de colectare de date pe care software-ul este într-o poziție unică să o rezolve: instrumentele din aplicație obțin rate de finalizare și densitate longitudinală pe care hârtia nu le-a atins niciodată, transformând telemetria de rutină a produsului în dovezi la nivel de evaluare a tehnologiilor ([EQ-5D](../eq-5d/) înseamnă cinci ecrane). Reguli inginerești: folosiți instrumentul validat *cuvânt cu cuvânt* (reformularea îl invalidează — se aplică licențierea); programați măsurătorile după protocol, nu după comoditatea implicării (măsurarea doar a utilizatorilor activi este bias de supraviețuire — vedeți [retenția](../retenția-și-abandonul/)); și blocați versiunea datelor instrumentului ca pe orice schemă — o schimbare de formulare în mijlocul studiului este coruperea datelor. PREM se mapează la instrumente de tip CSAT/NPS și se aplică aceeași lecție: standardizatul bate improvizatul ori de câte ori publicul este un plătitor. Pentru un instrument specific productivității muncii, vedeți [WPAI](../afectarea-productivității-muncii-și-a-activității/).

## Capcane

- **Semnificație statistică sub MCID** prezentată drept beneficiu clinic — cea mai frecventă umflare din domeniu.
- **Regresia spre medie**: utilizatorii se înscriu la vârfurile de simptome; un singur braț înainte/după supraestimează enorm — comparatorii nu sunt negociabili.
- **Cumpărarea instrumentului**: rulați PHQ-9, GAD-7 și WHO-5 și raportați oricare s-a mișcat — preînregistrați obiectivul principal.
- **Presiunea sondajelor de consimțământ digital**: împingerea utilizatorilor spre răspunsuri favorabile corupe instrumentul (iar evaluatorii știu ratele de bază).

## Surse

- MCID estimation review (EQ-5D). <https://pmc.ncbi.nlm.nih.gov/articles/PMC10526144/>
- PROMs vs PREMs primer. <https://www.forcetherapeutics.com/blog/whats-the-difference-between-pros-proms-pro-pms-and-prems>
- Kroenke K, et al. PHQ-9 validation literature. <https://pubmed.ncbi.nlm.nih.gov/11556941/>
