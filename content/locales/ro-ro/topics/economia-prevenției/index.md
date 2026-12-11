# Economia prevenției

Economia intervenției înainte ca boala să apară sau să progreseze. Constatarea principală este contraintuitivă: **cea mai mare parte a prevenției nu economisește bani** — cumpără sănătate la un preț bun. Analiza de referință din NEJM a lui Cohen, Neumann și Weinstein a găsit că mai puțin de 20% dintre intervențiile preventive economisesc net costuri; restul sunt în cel mai bun caz cost-eficiente.

## De ce contează

„Prevenția economisește bani” este cea mai repetată afirmație falsă din politica de sănătate, iar studiile de caz construite pe ea sunt demolate de economiștii sănătății. Structura onestă: prevenția costă bani acum (screeningul unor populații întregi, tratarea factorilor de risc la oameni care nu s-ar fi îmbolnăvit niciodată) și returnează sănătate mai târziu — de obicei la un cost *bun* per QALY, uneori cu economii, alteori la un preț groaznic. A ști în ce regim vă aflați este analiza. Distincția contează comercial: un produs de prevenție vândut ca „economisește bani NHS” invită un audit pe care îl va pica; vândut ca „cumpără QALY la 4.000 £” poate câștiga pe aceleași fapte. Vedeți [intervenția mai timpurie](../intervenția-mai-timpurie/) pentru versiunea din interiorul traseului. Înainte de a calcula costul unui program de prevenție, [fracțiunea atribuibilă în populație](../fracțiunea-atribuibilă-în-populație/) răspunde mai întâi la întrebarea de dimensionare — cât din povara vizată a bolii ar putea elimina plauzibil factorul de risc pe care îl abordează programul.

## Matematica

```
Net cost of prevention (per person) =
    intervention cost × everyone treated
  − downstream costs avoided × the few who would have progressed
  (both discounted — the avoided costs are years away; see
   discounting-and-time-preference.md)

Cost-saving requires: intervention cost < P(progression) × avoided cost × discount factor
Cost-effective requires only: net cost / QALYs gained < threshold
```

Paradoxul prevenției: costul intervenției se înmulțește peste întreaga populație; beneficiile revin doar celor puțini din scenariul contrafactual.

## Exemplu lucrat

O aplicație de management al hipertensiunii oferită la 100.000 de adulți cu risc, 25 £/persoană/an. În 10 ani previne 400 de accidente vasculare cerebrale (fiecare costând 45.000 £ actualizat și 3 QALY pierduți).

```
Cost:    100,000 × £25 × 10 yrs (discounted ≈ ×8.3) ≈ £20.8M
Offsets: 400 × £45,000 = £18.0M
Net cost ≈ £2.8M — NOT cost-saving

QALYs gained = 400 × 3 = 1,200
Cost per QALY = 2.8M / 1,200 ≈ £2,300/QALY — outstandingly cost-effective
```

Același program, ambele adevăruri: pierde 2,8 mil. £ în numerar și cumpără sănătate la o zecime din pragul NICE. Finanțați-l pe al doilea număr; nu promiteți niciodată primul.

## Legătura cu ingineria software

Calitatea mutată spre stânga (shift-left) este economia prevenției, cu rezerva inclusă. Revizuirile, testele și analiza statică aplică un cost *fiecărei* modificări pentru a prinde problemele din puținele care ar fi progresat spre incidente în producție. Curba costului defectelor (10–100× pe etapă) joacă rolul costurilor accidentului vascular — iar concluzia onestă oglindește sănătatea: shift-left este de obicei cost-*eficient*, nu automat *economisitor* de costuri, deoarece majoritatea problemelor semnalate nu ar fi devenit niciodată incidente (problema puținilor din scenariul contrafactual). Calculați: costul total al filtrului pe perioadă față de incidentele efectiv evitate × costul incidentului — aceeași structură ca exemplul lucrat, cu [NNT](../numărul-necesar-de-tratat/) ca unitate pe fiecare prindere.

## Capcane

- **Revendicarea economiilor când dovezile susțin cost-eficacitatea** — eroarea definitorie a pledoariei pentru prevenție în ambele domenii.
- **Compensări viitoare neactualizate**: beneficii de peste 15 ani la valoare nominală.
- **Ignorarea costurilor supradiagnosticului/supratratamentului**: prevenția găsește și pseudo-boală — vedeți [economia screeningului](../economia-screeningului/).

## Surse

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- Masters R, et al. "Return on investment of public health interventions." JECH 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
