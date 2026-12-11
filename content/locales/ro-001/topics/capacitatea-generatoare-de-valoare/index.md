# Capacitatea generatoare de valoare (redresare operațională)

Capacitatea generatoare de valoare este „beneficiul de oportunitate” al timpului eliberat: ce poate acum *realiza* spitalul cu orele eliberate de software-ul vostru. Este metrica ce contează cel mai mult pentru directorii operaționali și directorii medicali, pentru că vorbește în moneda în care sunt conduși — activitate, ținte și timp de răspuns.

## De ce contează

NHS se confruntă cu restanțe masive de la trimitere la tratament, iar trusturile care nu respectă standardele naționale de timp de așteptare se confruntă cu control de reglementare și intervenție (vedeți [de la trimitere la tratament](../de-la-trimitere-la-tratament/)). Angajarea este lentă și limitată; clădirile sunt fixe. Singura pârghie rapidă este obținerea de mai multă activitate generatoare de valoare din personalul și spațiul existente. Software-ul care recuperează timp de specialist nu doar „economisește bani” — *creează capacitate*: clinici care nu puteau exista, evaluări care nu puteau fi programate, fără angajări sau construcții.

## Matematica

```
Hidden capacity created = time released → activity units enabled × scheme value

Activity units: outpatient attendances, pre-op assessments, monitoring reviews
Scheme value:   national tariff / NHS Payment Scheme prices
                (see national-tariff-and-unit-costs.md)
```

Aceasta este evaluarea pe bază de output a [timpului practicianului](../timpul-practicianului/), scalată la o linie de servicii și exprimată în unitățile de activitate în care echipa operațională planifică deja.

## Exemplu lucrat

Asistenții specialiști Band 6 conduc clinici de evaluare preoperatorie. Automatizarea documentării recuperează 1 oră/zi pentru fiecare dintre 25 de asistenți; fiecare oră încape 2 evaluări.

```
Extra assessments = 25 nurses × 2/day × 250 days = 12,500/year
At ~£120 scheme value per pre-op assessment:
  12,500 × £120 = £1.5M/year of care capacity created
```

— fără a angaja niciun asistent și fără a construi nicio încăpere. (Modelul larg citat de la care pornea inițial acest articol dădea cifra de 766.920 £/an pentru o cohortă mai mică; tiparul aritmetic este același — numărul crește cu asistenți × sesiuni × tarif.) Încadrarea operațională pentru directorul operațional: evaluarea preoperatorie încetează să fie constrângerea listelor de operații — operațiile anulate în ziua respectivă scad, utilizarea blocului operator crește, iar de aici începe *următoarea* linie de beneficiu (vedeți [optimizarea resurselor din aval](../optimizarea-resurselor-din-aval/)).

## Legătura cu ingineria software

Aceeași reîncadrare salvează afirmațiile de productivitate a dezvoltatorilor de matematica salariilor: timpul de inginerie eliberat, exprimat ca *capabilitate livrată pe care organizația altfel nu și-ar fi permis-o* — funcționalități, migrări, muncă de fiabilitate —, evaluat la cât plătește organizația la marjă pentru o astfel de capabilitate (tarife de contractori sau echivalentul angajărilor amânate). Încadrarea pentru directorul operațional învață și ceva despre prezentarea muncii de platformă: exprimați beneficiul în unitățile în care este condus publicul. Liderii operaționali gândesc în activitate și ținte, nu în ore abstracte; liderii de inginerie gândesc în elemente din foaia de parcurs și număr de oameni, nu în minute economisite.

## Capcane

- **Afirmații de capacitate fără cerere**: 12.500 de intervale de evaluare suplimentare contează doar dacă fluxul chirurgical le umple — verificați constrângerea din aval.
- **Valoare de tarif fără mecanism de plată**: la plata mixtă, activitatea suplimentară poate să nu aducă venit în plus; valoarea poate fi în schimb reducerea listei de așteptare (vedeți [impactul asupra listei de așteptare](../impactul-asupra-listei-de-așteptare/)).
- **Prezentarea capacității drept numerar** — acesta este beneficiul emblematic care nu eliberează numerar; etichetați-l (vedeți [numerar eliberat vs neeliberat](../economii-care-eliberează-numerar-față-de-cele-care-nu-eliberează/)).

## Surse

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
