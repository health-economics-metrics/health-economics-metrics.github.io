# Acoperire și echitate

RE-AIM — Reach, Effectiveness, Adoption, Implementation, Maintenance (acoperire, eficacitate, adoptare, implementare, menținere) — este cadrul standard pentru judecarea impactului *populațional* al unei intervenții. Aritmetica lui centrală: **impactul asupra sănătății publice ≈ acoperire × eficacitate**. Instrumentele digitale adaugă o dimensiune de echitate: decalajul digital înseamnă că acoperirea este sistematic inegală, iar livrarea prioritar digitală poate lărgi decalajele de sănătate pe care vrea să le închidă.

## De ce contează

Recenziile sistematice care aplică RE-AIM la mHealth găsesc o semnătură constantă: Reach și Adoption puternice, **Effectiveness și Maintenance slabe** — aplicațiile se răspândesc ușor și se sting repede. Pentru un serviciu național de sănătate, aceasta înseamnă că un produs impresionant per utilizator poate fi o investiție populațională slabă și invers: un instrument modest eficace care ajunge la milioane poate produce mai mult decât unul strălucit care ajunge la mii (vedeți aritmetica [HALE](../speranța-de-viață-ajustată-cu-sănătatea/)). Echitatea nu este o constrângere secundară, ci un factor de valoare: excluziunea digitală urmează vârsta, privarea, dizabilitatea și limba — exact populațiile care poartă cea mai mare povară tratabilă —, deci utilizatorul marginal exclus are adesea un beneficiu potențial *peste medie*. Pentru o măsură statistică formală a inegalității de sănătate legate de statutul socioeconomic, vedeți [indicele de concentrare](../indicele-de-concentrare/).

## Matematica

```
Population impact ≈ reach × effectiveness
  reach         = participants / eligible population (see activation-and-uptake.md)
  effectiveness = real-world effect among participants (retention-weighted —
                  see retention-and-churn.md)

Equity-stratified version:
  impact_group_g = reach_g × effectiveness_g, reported per deprivation
  quintile / age band / language group
  equity gap = impact_top quintile − impact_bottom quintile

Distributional cost-effectiveness: apply equity weights to QALYs by
recipient group — a QALY to the worst-off counts more (an increasingly
mainstream HTA extension).
```

## Exemplu lucrat

Un program digital de prevenire a diabetului, raportat în două feluri:

```
Aggregate: reach 12%, effect 0.02 QALYs/participant → 0.0024 QALYs/eligible person

Stratified (deprivation quintiles):
  Q1 (least deprived): reach 22%, effect 0.02 → 0.0044
  Q5 (most deprived):  reach 4%,  effect 0.025 → 0.0010

The programme delivers 4.4× more health to the least deprived —
while Q5's per-participant effect is HIGHER (more headroom). An
assisted-digital arm (phone coaching + community access) costing 20%
more per Q5 participant that lifts Q5 reach to 12% triples Q5 impact
and improves the aggregate — the equity investment IS the efficiency
investment here.
```

## Legătura cu ingineria software

Acoperirea este în mare măsură un artefact ingineresc: cerințele minime de dispozitiv și sistem de operare, presupunerile despre lățimea de bandă, sprijinul lingvistic, conformitatea cu accesibilitatea (WCAG), obstacolele de verificare a identității și distribuția doar prin magazine de aplicații scot fiecare populații din numitor — de obicei invizibil, deoarece utilizatorii excluși nu apar niciodată în analytics. Practici inginerești care mișcă echitatea: măsurați *numitorul* (instrumentați populația eligibilă, nu doar utilizatorii); alocați un buget de performanță pentru dispozitive vechi și conectivitate slabă; livrați trasee digitale asistate (telefon, SMS, chioșc) ca fluxuri de primă mărime, nu canale de rușine; și stratificați fiecare metrică de tablou de bord pe dimensiunile echității — o medie nestratificată este locul unde se ascunde inechitatea ([adoptarea GDS](../metricile-de-serviciu-gds/) poartă același avertisment).

## Capcane

- **Eficacitate raportată la cei care finalizează, impact revendicat asupra populațiilor** — termenii de acoperire eliminați în tăcere.
- **Echitatea ca audit ulterior**, nu ca intrare de design; adăugarea ulterioară a acoperirii este mult mai scumpă decât proiectarea pentru ea.
- **Amnezia menținerii**: cea mai slabă dimensiune RE-AIM în mHealth — afirmații de impact dincolo de orizontul de timp al dovezilor.
- **Economii de canal doar digital** care mută costurile asupra utilizatorilor excluși și a personalului din prima linie (vedeți [metricile de serviciu GDS](../metricile-de-serviciu-gds/)).

## Surse

- RE-AIM framework. <https://re-aim.org/>
- RE-AIM systematic reviews of mHealth. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12358350/>
- CDC, PRISM/RE-AIM for equity planning. <https://www.cdc.gov/pcd/issues/2018/17_0271.htm>
