# Valoarea așteptată a informației perfecte (EVPI)

EVPI este suma maximă pe care un decident ar trebui să o plătească pentru a elimina incertitudinea înainte de a decide — prețul formal al lui „să facem mai întâi un studiu”.

## De ce contează

Sistemele de sănătate se confruntă constant cu alegerea: adoptați acum pe baza unor dovezi imperfecte sau finanțați mai întâi mai multă cercetare. EVPI pune un număr pe a doua opțiune. Dacă EVPI este 50.000 £ și studiul propus costă 2 milioane £, adoptați acum. Dacă EVPI este 20 de milioane £, studiul este un chilipir. Aceeași întrebare — „ar trebui să facem un pilot înainte de lansare?” — apare la orice decizie privind un instrument de întreprindere și aproape nimeni nu îi atribuie un preț. Pentru evaluarea opțiunii de a extinde un proiect mai târziu, în loc de opțiunea de a aduna mai întâi informații, vedeți [evaluarea opțiunilor reale](../evaluarea-opțiunilor-reale/).

## Matematica

EVPI este diferența dintre a decide cu previziune perfectă și a decide acum pe baza așteptărilor:

```
EVPI = E_θ[ max_j NMB(j, θ) ]  −  max_j E_θ[ NMB(j, θ) ]

θ        = uncertain parameters (with their joint distribution)
NMB(j,θ) = net monetary benefit of option j given θ
```

Primul termen: media câștigului celei mai bune alegeri în fiecare lume posibilă (alegeți întotdeauna corect). Al doilea termen: câștigul singurei opțiuni care este cea mai bună în medie (trebuie să vă angajați acum). EVPI ≥ 0 întotdeauna. EVPI populațional se înmulțește cu numărul de decizii afectate. Se calculează direct din extragerile [PSA](../analiza-de-sensibilitate-probabilistică/).

## Exemplu lucrat

Lansați un asistent AI de documentare pentru 5.000 de clinicieni sau nu. Două lumi:

```
World A (p = 0.6): assistant saves 20 min/day → NMB of rollout = +£8M
World B (p = 0.4): assistant saves ~0 (workflow friction) → NMB of rollout = −£3M
NMB of "don't roll out" = £0 in both worlds.
```

Decizie acum: E[NMB lansare] = 0,6 × 8 − 0,4 × 3 = **+3,6 mil. £** → lansați.

Cu informație perfectă: în lumea A alegeți lansarea (+8 mil. £), în lumea B nu alegeți nimic (0 £). Valoare așteptată = 0,6 × 8 + 0,4 × 0 = **4,8 mil. £**.

```
EVPI = 4.8M − 3.6M = £1.2M
```

Un pilot riguros de 3 luni care costă 150.000 £ și lămurește în mare măsură în ce lume vă aflați merită categoric — iar orice pilot care costă peste 1,2 mil. £ nu merită, oricât de amănunțit ar fi.

## Legătura cu ingineria software

EVPI este economia investigației exploratorii, a pilotului, a testului A/B și a dovezii de concept. Oferă două reguli practice:

- **Un pilot merită finanțat doar dacă decizia se poate schimba cu adevărat.** Dacă ați lansa indiferent de rezultatul pilotului, EVPI = 0 și pilotul este teatru.
- **Plafonați cheltuiala pentru pilot la EVPI.** Valoarea informației este limitată de valoarea deciziei pe care o informează.

EVPI parțial (EVPPI) extinde aceasta la parametri individuali: „cât valorează să stabilim exact cifra timpului economisit?” — ceea ce vă spune ce ar trebui să măsoare pilotul. Pentru evaluarea unui studiu propus *specific*, în loc de eliminarea întregii incertitudini, vedeți [EVSI](../valoarea-așteptată-a-informației-din-eșantion/).

## Capcane

- **Rularea de piloturi fără o regulă de decizie asociată** — informația care nu poate schimba alegerea este, prin definiție, fără valoare.
- **Ignorarea costului întârzierii pentru strângerea informației**: un pilot de 6 luni întârzie 6 luni de beneficii ([costul întârzierii](../costul-întârzierii/)); valoarea netă a pilotului = EVPI rezolvat − costul întârzierii − costul pilotului.
- **Tratarea EVPI drept prognoză.** Este o limită superioară a valorii informației, nu o estimare a ceea ce va oferi un anumit studiu.

## Surse

- Claxton K. "Exploring uncertainty in cost-effectiveness analysis." PharmacoEconomics 2008. <https://pubmed.ncbi.nlm.nih.gov/18279550/>
- York Health Economics Consortium glossary: EVPI. <https://yhec.co.uk/glossary/expected-value-of-perfect-information-evpi/>
