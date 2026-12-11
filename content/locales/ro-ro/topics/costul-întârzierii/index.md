# Costul întârzierii (CoD)

Costul întârzierii este valoarea economică pierdută pe unitatea de timp în care o funcționalitate, un produs sau un serviciu *nu* este livrat. Este cea mai solidă punte dintre metricile de livrare software și economia sănătății: transformă „am livrat târziu” în bani — sau în QALY.

## De ce contează

Regula lui Reinertsen: „Dacă cuantificați un singur lucru, cuantificați costul întârzierii.” Majoritatea organizațiilor știu cât costă un proiect, dar nu cât costă o lună de întârziere, așa că optimizează bugetele în timp ce pierd masiv valoare de timp. Pentru software-ul din sănătate miza este literală: fiecare săptămână de întârziere a unei îmbunătățiri de traseu, pacienții așteaptă mai mult în stări de sănătate mai rele. CoD este cel mai puternic cadru matematic de prezentat părților interesate NHS, pentru că atribuie un preț *absenței* software-ului vostru.

## Matematica

```
CoD = benefit per unit time forgone while undelivered   (£/week or QALYs/week)

Total delay loss = CoD × delay duration

For prioritization, see wsjf-and-cd3.md: CD3 = CoD / duration.
```

Pentru software clinic, exprimați atât în sănătate, cât și în bani:

```
CoD_health = patients affected per week × QALY gain per patient
CoD_money  = CoD_health × λ (willingness-to-pay threshold, £20k–30k/QALY)
             + operational savings per week forgone
```

## Exemplu lucrat

**Operațional**: software-ul economisește 200 £ per pacient pe un traseu; un trust procesează 50 de astfel de pacienți/săptămână.

```
CoD = 200 × 50 = £10,000/week
A 10-week procurement delay costs 200 × 50 × 10 = £100,000 in avoidable waste.
```

**Clinic**: o îmbunătățire a triajului elimină 5 săptămâni de așteptare (utilitate 0,68 → 0,80 mai devreme) pentru 100 de pacienți/săptămână:

```
QALY gain per patient = (5/52) × 0.12 ≈ 0.0115
CoD_health = 100 × 0.0115 = 1.15 QALYs/week
CoD_money  = 1.15 × £20,000 ≈ £23,000/week of health value
```

O întârziere de 6 luni la implementare „costă” ~30 QALY — argumentul care reîncadrează o alunecare a termenului de lansare IT ca eveniment clinic. (Reper de scară: faimoasa analiză Black Swan Farming la Maersk a găsit funcționalități individuale cu CoD ≈ 200 mii $/săptămână care așteptaseră 38 de săptămâni.)

## Legătura cu ingineria software

CoD este metrica ce face [timpul de livrare DORA](../metricile-dora/) și [eficiența fluxului](../metricile-de-flux/) inteligibile financiar: timp de livrare × CoD = bani (sau sănătate) arși în cozi. Utilizări:

- **Prioritizare**: ordonați lucrările după CoD/durată ([WSJF/CD3](../wsjf-și-cd3/)), nu după cel mai zgomotos interesat.
- **Economia procesului**: o cadență de lansare de 2 săptămâni are un cost de întârziere așteptat de ~1 săptămână × CoD per funcționalitate față de livrarea continuă — atribuiți un preț lotului.
- **Achiziții**: ciclurile de achiziție NHS de 6–18 luni au un CoD; arătarea lui schimbă conversațiile despre urgență (vedeți [analiza impactului bugetar](../analiza-impactului-bugetar/) pentru partea de accesibilitate).

## Capcane

- **Presupunerea unui CoD liniar**: unele lucrări au valoare cu formă de termen limită (date de reglementare — CoD infinit după dată, zero înainte) sau valoare care scade (ferestre pentru primii veniți). Clasificați profilul de urgență înainte de a înmulți.
- **CoD pentru rezultate pe care nimeni nu le vrea**: întârzierea costă doar dacă lucrul are valoare; gunoiul întârziat este gratis.
- **Dubla numărare a întârzierii și actualizării**: [actualizarea](../actualizarea-și-preferința-temporală/) atribuie deja un preț timpului pe orizonturi multianuale; CoD este versiunea operațională în interiorul orizontului. Folosiți CoD pentru săptămâni/luni, deplasarea NPV pentru ani.

## Surse

- Reinertsen DG, *The Principles of Product Development Flow*.
- Black Swan Farming, Cost of Delay. <https://blackswanfarming.com/cost-of-delay/>
- Cost of delay overview. <https://en.wikipedia.org/wiki/Cost_of_delay>
