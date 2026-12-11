# Orizontul de timp

Orizontul de timp este perioada pe care o analiză numără costurile și efectele. Trebuie să fie suficient de lung pentru a surprinde toate diferențele semnificative dintre opțiunile comparate.

## De ce contează

Alegeți un orizont scurt și veți rata beneficiile târzii (prevenția) și costurile târzii (întreținerea). Alegeți un orizont prea lung și totul se îneacă în incertitudine. Evaluarea tehnologiilor medicale folosește adesea un orizont **pe toată durata vieții** pentru tratamente cu efecte asupra mortalității; [analiza impactului bugetar](../analiza-impactului-bugetar/) folosește în mod deliberat un orizont scurt de **1–5 ani**, deoarece întrebarea ei este accesibilitatea financiară, nu valoarea. Orizontul este o alegere de modelare declarată, iar orizonturile nepotrivite sunt o metodă clasică de a manipula o comparație.

## Matematica

Orizontul este limita superioară a însumării în orice evaluare:

```
Net present value = Σ (t = 0 … T) [ (Benefits_t − Costs_t) / (1 + r)^t ]

T = time horizon (years)
r = discount rate (see discounting-and-time-preference.md)
```

Rezultatele trebuie raportate cu orizontul declarat și, ideal, prezentate pe mai multe orizonturi.

## Exemplu lucrat

Un sistem de prescripție electronică costă 2 milioane £ la implementare și 200.000 £/an la operare. Previne erori de medicație în valoare de 600.000 £/an (costul tratamentului daunei evitate).

Beneficiul net în funcție de orizont (neactualizat, pentru claritate):

```
Horizon 1 year:  −2,000,000 − 200,000 + 600,000  = −£1,600,000
Horizon 3 years: −2,000,000 + 3 × 400,000        = −£800,000
Horizon 5 years: −2,000,000 + 5 × 400,000        =  £0
Horizon 10 years:−2,000,000 + 10 × 400,000       = +£2,000,000
```

Sistemul „eșuează” la orice orizont sub 5 ani și „reușește” la 10. Niciunul nu este răspunsul adevărat; raportul onest precizează punctul de echilibru și justifică orizontul prin durata de viață a sistemului (cât timp până la înlocuire?).

## Legătura cu ingineria software

- **Evaluările de instrumente măsurate pe un singur sprint** ratează sistematic declinul curbei de învățare (costuri la început) și întreținerea pe termen lung (costuri la sfârșit). Proiectele-pilot cu asistenți de programare AI măsurate în săptămâna 2 surprind entuziasmul maxim, nu regimul stabil.
- **Durata contractului ≠ orizontul beneficiilor.** Un contract SaaS de 1 an poate fi totuși evaluat pe 5 ani dacă vă așteptați realist la reînnoire — dar spuneți acest lucru.
- **Studiile de înlocuire a sistemelor vechi** trebuie să meargă până la sfârșitul credibil al vieții sistemului vechi, nu până la un număr rotund arbitrar.

## Capcane

- **Alegerea convenabilă a orizontului**: alegerea oricărui orizont care face opțiunea voastră să câștige. Fixați orizontul înainte de calcularea rezultatelor.
- **Orizonturi diferite pentru opțiuni diferite** în aceeași comparație.
- **Orizonturi pe toată viața fără actualizare sau analiză de incertitudine** — beneficiile din anul 30 la valoare nominală sunt ficțiune. Asociați orizonturile lungi cu [analiza de sensibilitate](../analiza-de-sensibilitate/).

## Surse

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Sullivan SD, et al. "Budget Impact Analysis — Principles of Good Practice: Report of the ISPOR 2012 Budget Impact Analysis Good Practice II Task Force." Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
