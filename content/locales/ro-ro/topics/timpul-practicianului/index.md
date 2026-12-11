# Timpul practicianului

Timpul practicianului este resursa cea mai rară în majoritatea sistemelor de sănătate. Măsurarea valorii economisirii a câtorva minute pe zi pentru un clinician cere trecerea de la matematica simplă a salariilor la **cost de oportunitate și capacitatea sistemului**: într-un serviciu național de sănătate, timpul practicianului este un blocaj operațional rigid, nu o linie de cost care se flexează.

## De ce contează

Nu puteți produce rapid mai mulți medici de familie, consultanți sau asistenți specialiști — filierele de formare durează 5–15 ani, iar posturile vacante sunt cronice. Deci o oră economisită din timpul unui practician nu este „salariu evitat” (practicianul este plătit în continuare); este *capacitate de blocaj eliberată*, iar capacitatea de blocaj valorează cât produce blocajul. De aceea afirmațiile „economisește 10 minute per consultație” sunt simultan cea mai frecventă și cea mai greșit evaluată linie din sănătatea digitală.

## Matematica

Trei niveluri de evaluare, în ordinea crescătoare a onestității:

```
1. Wage basis:        hours × loaded salary rate (PSSRU unit costs)
                      — what the time costs, not what it produces
2. Output basis:      hours → appointments/procedures enabled × scheme value
                      (see national-tariff-and-unit-costs.md)
3. Bottleneck basis:  if this role gates a whole pathway, hours × value of
                      pathway throughput released (theory of constraints)
```

Reducere pentru fragmentare: timpul economisit în firimituri sub o cuantă utilizabilă (de ex. 3 minute răsfirate într-o clinică) se realocă prost; aplicați un factor de utilizare declarat.

## Exemplu lucrat

Transcrierea ambientală economisește unui medic de familie 2 minute per consultație, la 30 de consultații/zi: 60 de minute/zi, sau **220 de ore/an per medic de familie** pe 220 de zile lucrătoare.

```
Wage basis:   220 × £80 (loaded GP hour, PSSRU-region) ≈ £17,600/GP/year
Output basis: 60 min/day = 5 extra 12-min consultations/day
              = 1,100 extra appointments/GP/year × £42 ≈ £46,200/GP/year
              — or the same appointments absorbed as reduced overtime and
              safer, unhurried consultations (qualitative line)
```

Într-o federație de 50 de medici de familie, capacitatea evaluată pe bază de output valorează ~2,3 mil. £/an — cu condiția ca minutele să fie reale (măsurate, nu pretinse de furnizor), consolidate (consultații întregi, nu fragmente) și realocate (vedeți [numerar eliberat vs neeliberat](../economii-care-eliberează-numerar-față-de-cele-care-nu-eliberează/)).

## Legătura cu ingineria software

Timpul unui inginer senior se comportă identic: este blocajul prin care trec design-uri, revizuiri și incidente, deci evaluați-l după ceea ce condiționează blocajul, nu după salariu. Aceeași evaluare pe trei niveluri se aplică oricărei afirmații „AI economisește fiecărui dezvoltator X minute” — matematica salariilor flatează numerele mici; întrebările oneste sunt dacă minutele se consolidează în blocuri utilizabile și ce produce efectiv capacitatea eliberată. Vedeți [optimizarea resurselor din aval](../optimizarea-resurselor-din-aval/) pentru multiplicatorul când ora economisită aparține persoanei pe care o așteaptă toți ceilalți.

## Capcane

- **Minute × salariu = economii** — umflarea canonică; este capacitate și doar la utilizarea declarată.
- **Ignorarea problemei cuantei**: 12 × economii de 5 minute ≠ o oră liberă.
- **Evaluarea egală a tuturor rolurilor**: o oră din blocajul traseului valorează de multe ori cât o oră dintr-un rol care nu condiționează nimic.

## Surse

- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
