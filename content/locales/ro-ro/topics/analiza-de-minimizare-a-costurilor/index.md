# Analiza de minimizare a costurilor (CMA)

CMA compară doar costurile și alege opțiunea cea mai ieftină — legitimă *doar* când s-a demonstrat că rezultatele alternativelor sunt echivalente.

## De ce contează

CMA este cea mai simplă analiză și cea mai abuzată. Afirmația de echivalență face toată treaba: dacă rezultatele chiar nu diferă (un biosimilar față de originatorul lui; doi furnizori ai aceluiași serviciu care respectă aceeași specificație), atunci costul este singura întrebare, iar CMA este corectă. Rigoarea stă în *demonstrarea* echivalenței mai întâi — de obicei printr-un studiu de non-inferioritate cu o marjă stabilită în prealabil — exact pasul pe care cumpărătorii îl omit de obicei.

## Matematica

```
Given evidence that Effect_A ≈ Effect_B (within a pre-specified margin δ):
Choose min(Cost_A, Cost_B)

Costs measured from the same perspective, over the same horizon,
including switching/transition costs.
```

Dacă echivalența nu poate fi dovedită, CMA nu este validă — folosiți în schimb [CEA](../analiza-cost-eficacitate/)/[CUA](../analiza-cost-utilitate/).

## Exemplu lucrat

Un trust alege între două platforme de consultații video. Un pilot paralel de 3 luni arată rate de finalizare de 94,1% față de 93,8%, satisfacția pacienților 4,4 față de 4,4 — diferențe în interiorul δ prestabilit de 2 puncte procentuale. Rezultate: echivalente. Costuri pe 3 ani:

```
                     Platform A     Platform B
Licences             £360,000       £210,000
Integration          £80,000        £150,000
Training/support     £60,000        £90,000
Total                £500,000       £450,000
```

Platforma B câștigă cu 50.000 £ — *inclusiv* costul ei mai mare de integrare. Fără pilot, afirmația de echivalență s-ar fi sprijinit pe broșurile furnizorilor, iar o diferență de 1 punct în rata de finalizare (≈ mii de consultații eșuate/an) ar eclipsa 50.000 £.

## Legătura cu ingineria software

CMA este forma formală a achiziției de produse standard: doi furnizori CI care îndeplinesc SLO identice, două depozite de obiecte cu aceeași specificație de durabilitate. Lecția din economia sănătății este *ordinea operațiunilor*: mai întâi dovediți echivalența (benchmark pe sarcina voastră, pilot față de SLO-urile voastre, cu marja convenită dinainte), apoi comparați costurile totale, inclusiv migrarea. „Sunt practic la fel, B e mai ieftin” fără primul pas este modul în care organizațiile cumpără instrumentul cu 10% mai ieftin și cu 40% mai slab. Corolar: când un furnizor argumentează pe preț, puneți-l să stipuleze echivalența — obligația funcționează și în cealaltă direcție.

## Capcane

- **Echivalență presupusă** — păcatul definitoriu; absența dovezii de diferență nu este dovadă de echivalență (piloturile cu putere statistică prea mică „arată” echivalență gratis).
- **Omiterea costurilor de schimbare** — migrarea, reinstruirea și rularea în paralel aparțin părții de cost.
- **Echivalență pe rezultate greșite**: echivalent pe metrica măsurată, diferit pe una care contează (accesibilitate, latență extremă, costuri de ieșire a datelor).

## Surse

- York Health Economics Consortium glossary: cost-minimization analysis. <https://yhec.co.uk/glossary/cost-minimisation-analysis/>
- Briggs AH, O'Brien BJ. "The death of cost-minimization analysis?" Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11288052/>
