# Anii de viață câștigați (LYG)

Anii de viață câștigați reprezintă supraviețuirea suplimentară atribuibilă unei intervenții, fără ajustare a calității: aria dintre curbele de supraviețuire cu și fără ea. Anul de viață câștigat cu valoare egală (evLYG) este o variantă modernă care acordă același credit oricărei prelungiri a vieții.

## De ce contează

LYG este cel mai brut rezultat de sănătate: cu cât mai mult trăiesc oamenii? Contează când lipsesc datele de calitate, când comparați în fața unor audiențe sceptice față de QALY și în oncologie, unde curbele de supraviețuire sunt rezultatul principal al studiilor. **evLYG** (folosit de institutul american ICER alături de cost/QALY) există din motiv etic: QALY evaluează un an de viață prelungită prin utilitatea pacientului, deci prelungirea vieții cuiva cu dizabilitate „contează mai puțin” — evLYG evaluează fiecare an adăugat la o utilitate fixă, eliminând acea discriminare.

## Matematica

```
LYG = mean survival_new − mean survival_comparator
    = area between survival curves (restricted to the time horizon)

QALY view of life extension:  extension × patient utility
evLYG view of life extension: extension × fixed utility (ICER uses ~0.851,
                              the average US population utility)
```

Ambele sunt [actualizate](../actualizarea-și-preferința-temporală/) în modelele economice.

## Exemplu lucrat

Un algoritm de alertă timpurie pentru sepsis într-un spital: modelarea arată că antibioticele administrate mai devreme previn 12 decese/an; vârsta medie a acestor pacienți dă 8 ani de viață rămași fiecăruia, la utilitate 0,7.

```
LYG   = 12 × 8            = 96 life-years/year
QALYs = 96 × 0.7          = 67.2
evLYG = 96 × 0.851        = 81.7
```

La 20.000 £ per QALY, încadrarea QALY evaluează supraviețuirea la 1,34 mil. £/an; încadrarea evLYG la 1,63 mil. £. Diferența este exact judecata etică privind dacă un an de viață la utilitate 0,7 valorează 70% dintr-unul „întreg”. Dosarele serioase le raportează pe ambele.

## Legătura cu ingineria software

- Analiza supraviețuirii este setul comun de instrumente: curbele Kaplan-Meier pentru pacienți și pentru *servicii* (timp până la defectare, timp până la abandon) sunt aceeași matematică. „Anii de serviciu câștigați” dintr-o investiție în fiabilitate = aria dintre curbele de supraviețuire cu/fără a sistemului — o încadrare mai onestă decât afirmațiile punctuale despre MTTF.
- evLYG poartă un avertisment de proiectare a metricilor și pentru inginerie: orice metrică de productivitate care ponderează producția printr-un factor de „calitate a echipei” va subevalua sistematic îmbunătățirile pentru echipele constrânse sau în dificultate — uneori vreți intenționat varianta cu valoare egală.

## Capcane

- **Supraviețuire mediană față de medie**: modelele economice au nevoie de medie (aria de sub curbă); studiile dau adesea ca titlu mediana. Diferă mult în distribuțiile asimetrice.
- **Extrapolarea dincolo de urmărirea din studiu** domină LYG modelat în bolile cronice — precizați modelul de extrapolare și testați-l în [analiza de sensibilitate](../analiza-de-sensibilitate/).
- **Afirmarea deceselor prevenite din date observaționale înainte/după** fără ajustare pentru structura cazurilor și tendințele de lungă durată.

## Surse

- York Health Economics Consortium glossary: life-years gained. <https://yhec.co.uk/glossary/life-years-gained/>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
