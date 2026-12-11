# Cadrul NICE de standarde de dovezi (ESF)

ESF este cadrul NICE care specifică **de câte dovezi are nevoie o tehnologie de sănătate digitală, proporțional cu riscul ei**. Este cel mai apropiat lucru de un răspuns oficial la „ce trebuie să demonstrăm înainte ca NHS să ne cumpere aplicația?”.

## De ce contează

ESF (publicat prima dată în 2019, actualizat în 2022 pentru AI și algoritmi adaptivi) clasifică tehnologiile de sănătate digitală pe niveluri în funcție de funcția clinică, cu standarde de dovezi **cumulative** — 21 de standarde în 5 grupe (factori de design, valoare, performanță/eficacitate, impact economic, implementare):

```
Tier A — system services, no direct patient outcome (e.g., e-rostering)
         → basic standards: credibility, data protection, technical assurance
Tier B — inform, simple monitoring, communication (e.g., symptom diary)
         → + evidence of user benefit, appropriate reliability
Tier C — treat, diagnose, or actively guide clinical management
         → + high-quality comparative effectiveness evidence (ideally RCT)
           and economic analysis
```

Pentru dovezi economice, [analiza cost-consecințe](../analiza-cost-consecințe/) este acceptabilă pentru majoritatea nivelurilor; [analiza cost-utilitate](../analiza-cost-utilitate/) este așteptată la riscul cel mai înalt. ESF definește **costul în dovezi al intrării pe piață** — bugetați-l ca pe orice alt cost de construcție.

## Matematica

Fără formule — un tabel de decizie. Calculul operativ este comercial:

```
Evidence investment required = f(tier)
  Tier A: documentation + assurance ≈ £10k–50k
  Tier B: observational/comparative user-benefit study ≈ £50k–250k
  Tier C: RCT-grade comparative study + economic model ≈ £250k–£2M+

Position your product's claims deliberately: claiming "supports clinical
decisions" instead of "informs patients" moves you a tier and can 10× the bill.
```

## Exemplu lucrat

Un producător de aplicație de memento pentru medicație se gândește să adauge o funcție de recomandare a ajustării dozei.

- Ca aplicație de memento: **nivelul B** — un studiu de cohortă care arată îmbunătățirea aderenței este suficient.
- Cu recomandări de dozare: **nivelul C** — dovezi comparative de eficacitate (probabil un studiu randomizat față de îngrijirea obișnuită) plus analiză economică.

Dacă studiul randomizat costă 600 mii £ și venitul incremental al funcției de dozare este de 200 mii £/an, funcția trebuie să își păstreze valoarea peste 3 ani înainte ca costurile dovezilor să se amortizeze — o decizie de produs care arată complet diferit odată ce nivelul ESF este inclus în preț. Multe echipe lansează produsul de nivel B și amână afirmația de nivel C până la obținerea finanțării.

## Legătura cu ingineria software

ESF este cel mai transferabil tipar de guvernanță din acest depozit: **cerințe de dovezi pe niveluri de risc pentru adoptarea instrumentelor**. Versiunea internă: un formatator de cod are nevoie de o demonstrație (nivelul A); un instrument de productivitate care pretinde ore economisite are nevoie de un pilot măsurat (nivelul B); un filtru AI care blochează automat lansări sau scrie automat cod clinic are nevoie de dovezi la nivel de studiu controlat înainte de lansarea în toată organizația (nivelul C). Dovezile proporționale opresc ambele moduri de eșec — birocrația care sufocă instrumentele mărunte și intuițiile care lansează instrumente cu consecințe. Vedeți și [calea rapidă DiGA](../calea-rapidă-diga-din-germania/) pentru complementul „adoptare provizorie cu termen pentru dovezi”.

## Capcane

- **Încadrare greșită pe nivel din speranță** — reglementatorii și cumpărătorii clasifică după ce *face* produsul, nu după ce spune marketingul.
- **Dovezi construite după produs**: adăugarea unui studiu randomizat la un produs deja lansat, fără instrumentare sau echilibru clinic, este lentă și adesea imposibilă.
- **Îndeplinirea ESF și uitarea restului**: ESF stă alături de DTAC (siguranță clinică, protecția datelor, interoperabilitate) și, pentru AI, de autorizarea de reglementare — vedeți [evaluarea reglementară a AI](../evaluarea-reglementară-a-ai/).

## Surse

- NICE Evidence Standards Framework (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
