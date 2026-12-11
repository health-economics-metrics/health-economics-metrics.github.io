# Deficitul de QALY și modificatorii de severitate

Deficitul de QALY măsoară câtă sănătate viitoare le ia o boală pacienților în comparație cu populația generală. NICE îl folosește pentru a aplica **modificatori de severitate**: cu cât populația este mai bolnavă, cu atât valorează mai mult fiecare QALY câștigat — până la 1,7× pragul standard.

## De ce contează

De la manualul NICE din 2022, severitatea este un multiplicator explicit al valorii câștigurilor de sănătate, înlocuind vechea primă pentru sfârșitul vieții. O tehnologie pentru o afecțiune gravă este judecată față de un prag efectiv de până la ~51.000 £/QALY în loc de 30.000 £. Dacă software-ul vostru deservește o populație grav afectată (insuficiență cardiacă avansată, boală mintală severă), modificatorul de severitate poate fi diferența dintre un caz economic finanțabil și unul nefinanțabil — și aveți nevoie de matematica deficitului pentru a-l revendica.

## Matematica

Două măsuri, calculate pe durata de viață rămasă cu standardul actual de îngrijire:

```
Absolute shortfall     = QALYs_general_population − QALYs_with_condition
Proportional shortfall = Absolute shortfall / QALYs_general_population
```

Ponderile NICE 2022 (se aplică măsura care dă ponderea mai mare):

```
Weight ×1.0: absolute < 12 and proportional < 0.85
Weight ×1.2: absolute ≥ 12 or proportional ≥ 0.85
Weight ×1.7: absolute ≥ 18 or proportional ≥ 0.95
```

Ponderea înmulțește ΔE (sau, echivalent, pragul): λ efectiv devine 24–36 mii £ la ×1,2 și 34–51 mii £ la ×1,7.

## Exemplu lucrat

Pacienți cu o afecțiune agresivă, vârstă medie 60 de ani. Populația generală la 60 de ani așteaptă 14,2 QALY actualizați; cu afecțiunea, sub îngrijirea actuală, 2,1.

```
Absolute shortfall     = 14.2 − 2.1 = 12.1  (≥ 12 → qualifies for ×1.2)
Proportional shortfall = 12.1 / 14.2 = 0.852 (≥ 0.85 → also ×1.2)
```

ICER-ul platformei voastre de monitorizare este de 26.000 £/QALY — peste mijlocul obișnuit al pragului de 20–30 mii £, la limită. Cu ponderea ×1,2: ICER efectiv = 26.000 / 1,2 ≈ **21.700 £/QALY** — confortabil finanțabil. Calculul deficitului tocmai a schimbat decizia.

## Legătura cu ingineria software

Ponderarea severității este o versiune formală a ceea ce organizațiile de inginerie fac instinctiv: cheltuiesc mai mult pe unitate de îmbunătățire pentru sistemele cele mai defavorizate. Tiparul transferabil — calculați „deficitul de SLO” al fiecărui serviciu (cât de mult sub nivelul de bază sănătos așteptat funcționează, absolut și proporțional) și ponderați valoarea remedierii în consecință. Aceasta justifică, prin aritmetică în loc de argumente, de ce sistemul vechi în flăcări primește mai multă investiție pe oră economisită decât unul sănătos. Poartă și aceeași lecție de guvernanță: publicați ponderile *înaintea* ședinței de prioritizare, altfel fiecare echipă revendică severitate.

## Capcane

- **Calcularea deficitului față de o bază greșită**: se măsoară sub *standardul actual de îngrijire*, nu sub evoluția naturală netratată.
- **Sensibilitatea la vârstă**: deficitul depinde mult de vârsta populației (pacienții tineri au mai mulți QALY de pierdut → deficit absolut mai mare); folosiți distribuția de vârstă a populației efectiv tratate.
- **Presupunerea că modificatorul se aplică în altă parte** — este un mecanism NICE (Anglia); alte organisme de evaluare tratează severitatea diferit (sau deloc).

## Surse

- Analysis of NICE severity modifier decisions, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Mtech Access, NICE HTA decision modifiers explainer. <https://mtechaccess.co.uk/nice-hta-decision-modifier/>
