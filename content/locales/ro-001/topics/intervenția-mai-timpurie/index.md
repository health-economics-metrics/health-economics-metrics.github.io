# Intervenția mai timpurie

Dacă capacitatea eliberată îi permite unui practician să revizuiască mai devreme restanțele de diagnostic, pacienții trec mai repede de la lista de așteptare la tratament activ — iar tratarea mai devreme este de obicei mai ieftină și mai bună decât tratarea mai târziu, deoarece afecțiunile netratate progresează.

## De ce contează

Progresia bolii este dobânda compusă a sănătății. Un pacient care așteaptă cu o afecțiune netratată nu se află într-o stare staționară: cancerele avansează în stadiu, insuficiența cardiacă se decompensează, depresia ușoară devine severă. Intervenția mai timpurie aduce deci un dividend dublu — **rezultate mai bune** (mai multe QALY, tratat de la o bază mai sănătoasă) și adesea **costuri de tratament mai mici** (tratamentul în stadiu incipient este mai puțin intensiv decât salvarea în stadiu avansat). Acest mecanism ridică „traseele mai rapide” de la un lucru operațional plăcut la un imperativ clinic și economic — și este motivul profund pentru care [costul întârzierii](../costul-întârzierii/) se aplică software-ului clinic.

## Matematica

```
Value of earlier intervention (per patient) =
    [Cost_late − Cost_early]                       (treatment-cost offset)
  + [QALYs_early − QALYs_late] × λ                 (health gain × threshold)
  × P(progression during the delay)                 (probability weighting)
```

Ponderarea cu probabilitatea este esențială: nu fiecare pacient în așteptare progresează. Modelați probabilitatea de tranziție pe unitate de timp (din date de istorie naturală), nu cazul cel mai rău. Apoi actualizați: costurile evitate peste ani valorează mai puțin astăzi ([actualizarea](../actualizarea-și-preferința-temporală/)) — și rețineți că majoritatea intervențiilor timpurii sunt cost-*eficiente*, nu *economisitoare* de costuri (vedeți [economia prevenției](../economia-prevenției/)).

## Exemplu lucrat

Restanță în screeningul retinopatiei diabetice: 4.000 de pacienți, 6 luni în urmă. Notarea asistată de AI triplează debitul și golește coada în 8 săptămâni. Istorie naturală: ~2% dintre pacienții în așteptare/an progresează spre stadii care amenință vederea cât timp nu sunt revizuiți.

```
Progression events avoided by ~4 months' acceleration:
  4,000 × 2% × (4/12) ≈ 27 patients

Per avoided progression:
  treatment offset (intravitreal therapy vs laser) ≈ £4,000
  QALY gain (vision preserved) ≈ 0.8 QALYs × £20,000 = £16,000

Value ≈ 27 × (4,000 + 16,000) ≈ £540,000 — from one backlog cleared once,
before counting the permanent throughput gain.
```

## Legătura cu ingineria software

Două transferuri. Întâi, cel evident: software-ul care accelerează traseele de diagnostic și tratament (triaj, notare AI, direcționarea rezultatelor) se monetizează prin exact acest model — iar modelul vă spune ce traseu să accelerați: cel cu cea mai abruptă curbă de progresie, nu cea mai lungă coadă. Al doilea, oglinda din inginerie: **și defectele progresează**. Un bug prins la proiectare costă o conversație; în producție costă un incident; curba de cost „shift-left” (10–100× pe etapă) este un model de progresie, iar versiunea onestă poartă aceeași rezervă — detectarea timpurie este de obicei cost-eficientă, nu bani gratis, pentru că revizuirile și testele au costuri reale, iar cele mai multe probleme prinse nu ar fi progresat niciodată.

## Capcane

- **Progresia în cel mai rău caz presupusă pentru toți** — ponderarea cu probabilitatea face diferența dintre analiză și pledoarie.
- **Bias de avans**: a găsi boala mai devreme fără a schimba rezultatele pare beneficiu, dar nu este; afirmația este despre *intervenție eficientă* mai timpurie, nu doar despre detectare mai timpurie (vedeți [economia screeningului](../economia-screeningului/)).
- **Dubla numărare** cu afirmații despre lista de așteptare și RTT construite pe aceeași accelerare — o îmbunătățire de traseu, un set de beneficii, alocat o singură dată.

## Surse

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- NHS England, diabetic eye screening programme. <https://www.gov.uk/topic/population-screening-programmes/diabetic-eye>
