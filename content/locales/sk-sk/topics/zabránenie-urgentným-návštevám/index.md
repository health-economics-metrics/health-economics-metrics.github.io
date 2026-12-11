# Zabránenie urgentným návštevám

Zabránenie urgentným návštevám počíta návštevy urgentného príjmu (A&amp;E) a urgentné prijatia, ktorým zabránila intervencia „vyššie po prúde“ — triážne aplikácie, diaľkové monitorovanie, virtuálne oddelenia, presmerovanie na neodkladnú starostlivosť. Mení „zachytili sme to skôr“ na vyčíslené tvrdenie.

## Prečo na tom záleží

Urgentná starostlivosť je najdrahšie bežné prostredie v systéme (jednotkové náklady návštevy urgentu v rozmedzí 250–400 £ podľa National Cost Collection / PSSRU; urgentné prijatie stojí tisíce) a preplnený urgent sa prelieva do meškaní sanitiek a rušenia plánovaných operácií. Všetko, čo bezpečne vyrieši dopyt skôr — rada k samoliečbe, primárna starostlivosť v ten istý deň, komunitná odpoveď —, kupuje systému kapacitu v jeho najnamáhanejšom bode. Toto je štandardný riadok prínosov pre kontrolóry príznakov, triážne služby typu 111 a [diaľkové monitorovanie pacientov](../ekonomika-diaľkového-monitorovania-pacientov/).

## Matematika

```
Avoided attendances = population × (baseline rate − intervention rate)
Gross saving        = avoided attendances × unit cost per attendance
                      (+ avoided admissions × admission cost, counted separately)

Net saving          = gross saving − intervention cost − cost of new pathway usage
                      (redirected demand isn't free: a 111 call, a GP slot,
                       a virtual-ward day all have unit costs)
```

Kauzálne tvrdenie potrebuje komparátor: miery návštev majú trendy a sezónne výkyvy, takže samotné pred/po nič nedokazuje.

## Riešený príklad

Služba diaľkového monitorovania CHOCHP pre 3 000 vysoko rizikových pacientov. Hodnotenie so spárovanou kontrolou ukazuje pokles návštev urgentu pre exacerbácie z 0,9 na 0,7 na pacientorok a urgentných prijatí z 0,5 na 0,42.

```
Avoided attendances = 3,000 × 0.2  = 600 × £300   = £180,000
Avoided admissions  = 3,000 × 0.08 = 240 × £3,800 = £912,000
Gross                                              £1,092,000/year

Costs: monitoring service £600,000; extra community-nurse responses £150,000
Net ≈ +£342,000/year — plus the QALY gains of exacerbations treated earlier.
```

Všimnite si, že dominuje riadok prijatí: samotné zabránenie návštevám zriedka zaplatí monitorovaciu službu; peniaze sú v zabránení *prijatiam*.

## Súvislosť so softvérovým inžinierstvom

Ide o **ekonomiku odvracania incidentov**. Hodnota observability, canary nasadení a systémov včasného varovania sú odvrátené „urgentné návštevy“ — pagery, krízové miestnosti, sev-1 —, každá so zaťaženou cenou (hodiny inžinierov × sadzba + dopad na zákazníkov). Platia rovnaké modelovacie pravidlá: odpočítajte náklady novej cesty vyššie po prúde (triáž upozornení nie je zadarmo), dajte si pozor na substitúciu (upozornenia, ktoré vytvárajú prácu bez prevencie incidentov, sú zdravotná úzkosť, nie zdravie) a kontrafakt dokážte kontrolou (miery incidentov tímov majú trend a regresujú k priemeru presne ako návštevy urgentu).

## Úskalia

- **Regresia k priemeru**: vysoko rizikové kohorty vybrané v zlom roku sa zlepšia aj neliečené; spárované kontroly alebo stupňovité dizajny sú nevyhnutné.
- **Dopyt vyvolaný ponukou**: ľahká digitálna triáž môže *zvýšiť* celkový počet kontaktov (nižší prah vyhľadania pomoci) pri znížení podielu urgentu — počítajte celkové náklady systému.
- **Oceňovanie návštev priemernými nákladmi**, keď fixné náklady urgentu neklesnú — pozri [hraničné a priemerné náklady](../hraničné-a-priemerné-náklady/).

## Zdroje

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
