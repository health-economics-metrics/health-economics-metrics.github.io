# Tvrdé úspory uvoľňujúce hotovosť (obrana pred deficitom)

Tvrdé úspory uvoľňujúce hotovosť sú položky, ktoré nemocnica môže vďaka vášmu softvéru naozaj **vymazať z rozpočtu budúceho mesiaca**. Pre prísneho účtovníka — a pre trust v deficite — je to jediná trieda prínosov, ktorá sa počíta naplno.

## Prečo na tom záleží

Mnohé trusty NHS fungujú pod plánmi ozdravenia deficitu s prísnou kontrolou každého výdavkového riadku. V takom prostredí kapacitné prínosy a zlepšenia kvality — nech sú akokoľvek skutočné — medzeru neuzavrú; uzavrie ju len hotovosť. Softvér, ktorý dokáže, že maže rozpočtové riadky, sa *z pohľadu finančného riaditeľa financuje sám*, a to mení obstarávanie: rozhovor sa prestáva pýtať „dovolíme si to?“ a pýta sa „dovolíme si to neurobiť?“. Tento dokument je deficitom orientovaný ostrý koniec témy [úspory uvoľňujúce a neuvoľňujúce hotovosť](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/).

## Matematika

Najspoľahlivejším cieľom tvrdej hotovosti v NHS je **dočasný personál za prémiové sadzby**. Trusty zaplátavajú diery vnútornými pracovníkmi „Bank“ (platenými približne štandardnými sadzbami) a externými „agentúrnymi“ pracovníkmi (často 2–3-násobok sadzieb Agenda for Change, so stropom, ktorý sa pri vzácnych rolách často prekračuje).

```
Hard saving = premium shifts avoided × (premium rate − substantive rate)
            + overtime hours avoided × overtime premium
            + external contracts cancelled × contract value

Mechanism requirement: name the specific budget line and the manager who
will confirm its reduction. If no one can point to the line, it isn't hard cash.
```

## Riešený príklad

Sestra Band 6 stráca ~1 hodinu za zmenu administratívou; dokumentácia pravidelne presahuje koniec zmeny do nadčasov a oddelenia objednávajú ďalšie bankové krytie na dobiehanie dokumentácie.

Softvér vráti tú hodinu do plánovanej zmeny 300 sestrám:

```
Overtime avoided:   300 nurses × 2.5 paid overtime hrs/week × £8 premium × 46 wks
                    ≈ £276,000/year
Bank/agency shifts: 15 catch-up shifts/week × £180 premium × 52
                    ≈ £140,400/year
Hard cash total     ≈ £416,000/year against a licence cost of ~£150,000
```

Každá libra je auditovateľná oproti systémom elektronických rozpisov a miezd — a presne tak by sa mal prínos dokladať, mesačne, prostredníctvom [realizácie prínosov](../realizácia-prínosov/). (Zverejnené modely pracovnej sily NHS tvrdili pomery až vyše 11 £ ušetrených na 1 £ vynaloženej na tento mechanizmus; každý takýto pomer berte ako hypotézu pre rozpisové údaje *vášho* trustu, nie ako prenosný fakt.)

## Súvislosť so softvérovým inžinierstvom

Inžinierskymi obdobami agentúrnej prirážky sú núdzové nákupy organizácie: denné sadzby dodávateľov na pokrytie medzier v dodávkach, nadčasy vyvolané incidentmi, zmluvy o urýchlenej podpore a panika zo spotových cien cloudu. Produktivitný softvér, ktorý si nárokuje tvrdú hotovosť, by mal cieliť na tieto riadky s rovnakou disciplínou — pomenujte rozpočtový riadok, vlastníka a mesiac, v ktorom sa zmenší. Všetko ostatné, čo prináša, je kapacita ([kapacita tvoriaca hodnotu](../kapacita-tvoriaca-hodnotu/)) alebo kvalita: skutočná, cenná a iná.

## Úskalia

- **Nazývanie kapacity „úsporami“** — okamžitý zabijak dôveryhodnosti pred financiami; pozri taxonómiu v [hotovosť uvoľnená a neuvoľnená](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/).
- **Pomery z modelu dodávateľa prezentované ako miestny fakt** (problém 11 £:1 £) — model postavte nanovo na vlastných rozpisových údajoch trustu.
- **Zámena jednorazového a opakovaného**: zrušená zmluva ušetrí svoju hodnotu raz za rok, nie raz; zrušené miesto šetrí plat len kým zostáva zrušené.

## Zdroje

- NHS England, reducing agency spend in the NHS. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Digital business case guidance, economic case. <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
