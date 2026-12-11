# Costurile evitate în aval

Costurile evitate în aval (compensări de cost) sunt cheltuielile viitoare de tratament prevenite prin acțiune mai devreme sau mai bună, scăzute din costul propriu al intervenției. Compensările sunt mecanismul prin care o intervenție poate deveni *dominantă* — mai ieftină **și** mai bună — și sunt și linia cea mai numărată dublu și cea mai supraestimată din economia sănătății.

## De ce contează

Aproape fiecare propunere de valoare din sănătatea digitală conține o afirmație de compensare: „aplicația noastră previne internările”, „alertele noastre previn deteriorarea”, „platforma noastră evită testele duplicate”. Când compensările sunt reale, transformă economia (vedeți exemplul [ICER](../raportul-incremental-cost-eficacitate/), unde o compensare de 600 mii £ face cazul). Plătitorii știu asta — deci afirmațiile de compensare atrag cea mai dură examinare în orice evaluare. Regulile de credibilitate de mai jos separă un model finanțabil de marketing.

## Matematica

```
Net cost = intervention cost − Σ offsets

A valid offset must be:
  Attributable — causally linked to the intervention (comparator evidence)
  Marginal     — the money actually stops being spent, at marginal not
                 average cost (see marginal-vs-average-cost.md)
  Probability- — weighted by P(the downstream event would have occurred)
  weighted
  Discounted   — future avoided costs at present value
  Unique       — counted once, in one benefit line
```

## Exemplu lucrat

„Această afirmație privind riscul de migrare, făcută corect”: o aplicație de monitorizare a plăgilor pentru 5.000 de pacienți postoperatori pretinde că evită reinternările legate de infecții.

```
Baseline readmission for infection: 4.0% ; with app (RCT): 3.1%
Attributable events avoided = 5,000 × 0.009 = 45/year
Cost per readmission spell (marginal, this trust): £3,200
Offset = 45 × 3,200 = £144,000/year
App cost = 5,000 × £20 = £100,000/year
Net cost = −£44,000 → genuinely cost-saving, with:
  attribution from an RCT ✓  marginal costing ✓  probability from trial data ✓
```

Aceeași afirmație construită pe „reinternările costă în medie 5.800 £, vom preveni o mulțime” pică toate cele patru teste și merită respingerea pe care o primește.

## Legătura cu ingineria software

„Această migrare evită rescrierea viitoare” este o afirmație de compensare, iar regulile din economia sănătății o fac onestă:

- **Cost contrafactual**: cât ar costa de fapt rescrierea, dovedit cum?
- **Probabilitate**: cât de probabil este acel viitor? (Nu 100% — produsele sunt omorâte, prioritățile se schimbă.)
- **Actualizare**: o rescriere evitată în anul 4 la actualizare de 3,5–10% valorează mult mai puțin decât valoarea nominală.
- **Unicitate**: nu revendicați aceeași rescriere evitată și în linia de datorie tehnică, și în linia de retenție.

`Offset value = P(future event) × counterfactual cost × discount factor` — scrieți acea linie în propunere și priviți cum estimarea devine discutabilă, ceea ce este chiar scopul.

## Capcane

- **Dubla numărare** — aceeași internare evitată revendicată ca compensare, zile-pat și QALY cu cost atașat.
- **Compensări la cost mediu** pentru evenimente ale căror costuri fixe continuă oricum.
- **Probabilitate tacită de 100%** pentru evenimente din aval care erau doar posibile.
- **Compensări în alte bugete** prezentate drept economii pentru plătitorul căruia i se cere să plătească — vedeți [perspectiva analizei](../perspectiva-analizei/).

## Surse

- York Health Economics Consortium glossary: cost offset. <https://yhec.co.uk/glossary/cost-offset/>
- Cohen JT, Neumann PJ, Weinstein MC. NEJM 2008 (offsets rarely exceed costs). <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
