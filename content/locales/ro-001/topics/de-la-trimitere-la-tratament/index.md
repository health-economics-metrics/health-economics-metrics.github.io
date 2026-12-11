# De la trimitere la tratament (RTT)

De la trimitere la tratament este timpul scurs de la trimiterea de către medicul de familie până la începerea tratamentului condus de un consultant. Constituția NHS stabilește standardul: **92% dintre pacienți ar trebui să înceapă tratamentul în 18 săptămâni**. RTT este cea mai vizibilă politic metrică operațională din NHS englez.

## De ce contează

Trusturile care nu îndeplinesc țintele RTT se confruntă cu control de reglementare, intervenție și daune de reputație; lista națională de așteptare este o cifră de prima pagină. Fiecare săptămână de așteptare a unui pacient este sănătate pierdută (așteptare într-o stare de sănătate mai proastă — vedeți matematica QALY de mai jos) și adesea cost câștigat (afecțiunile se agravează; vedeți [intervenția mai timpurie](../intervenția-mai-timpurie/)). Software-ul care economisește timp oriunde pe traseul de la trimitere la tratament — triaj, timpul de răspuns al diagnosticelor, capacitatea clinicilor, programare — atenuează direct consecințele operaționale și financiare ale nerespectării standardului, motiv pentru care impactul RTT este o linie de beneficiu de primă mărime în studiile de caz digitale NHS.

## Matematica

```
RTT performance = patients treated within 18 weeks / total treated × 100
Waiting-time health cost per patient = wait duration × (utility_treated − utility_waiting)

Pathway view: RTT = Σ stage durations (referral triage → first appointment →
diagnostics → decision → treatment) — improve the longest queue, not the
busiest stage (see flow-metrics.md).
```

## Exemplu lucrat

O specialitate tratează 5.000 de pacienți pe traseu/an; așteptarea medie 24 de săptămâni; utilitatea în așteptare 0,68 față de 0,80 după tratament.

Triajul digital plus protocoalele direct-la-investigații elimină 5 săptămâni de pură coadă:

```
QALY gain = 5,000 × (5/52) × (0.80 − 0.68) = 57.7 QALYs/year
Monetized at £20,000–£30,000/QALY (see willingness-to-pay-thresholds.md):
  ≈ £1.15M–£1.73M/year of health value
```

— plus trustul trece de la încălcarea la respectarea standardului de 18 săptămâni, ceea ce are o valoare de guvernanță pe care nicio foaie de calcul nu o surprinde complet.

## Legătura cu ingineria software

RTT este o **metrică de timp de livrare peste o coadă cu mai multe etape** — versiunea spitalicească a timpului de la commit la producție (vedeți [metricile DORA](../metricile-dora/)). Metoda de îmbunătățire este identică: instrumentați fiecare etapă, găsiți unde se adună timpul calendaristic (aproape mereu predările și cozile, nu munca clinică) și eliminați stările de așteptare. Câștiguri tipice de software: triaj electronic care direcționează trimiterile în ore, nu în loturi săptămânale, transmiterea automată a rezultatelor în loc de consultații de control și criterii automate direct-la-investigații. Evaluați îmbunătățirea cu [costul întârzierii](../costul-întârzierii/) exprimat în QALY/săptămână.

## Capcane

- **Îmbunătățirea unei etape care nu este constrângerea** — reducerea așteptării la prima consultație în timp ce cozile de diagnostic cresc doar mută aglomerarea.
- **Manipulare**: resetările traseului și pauzele de cronometru pot îmbunătăți RTT raportat fără a trata pe nimeni mai devreme; auditați distribuția de bază.
- **Revendicarea întregii îmbunătățiri a traseului** pentru un singur instrument când au intrat mai multe schimbări deodată — atribuirea are nevoie de un comparator.

## Surse

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
