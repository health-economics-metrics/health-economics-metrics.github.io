# Miera nedostavenia sa (DNA)

Miera DNA je percento objednaných termínov, na ktoré pacient ani nepríde, ani ich nezruší. Klinik, miestnosť a slot sú zaplatené; nič sa nestane. Je to najčistejšia metrika plytvania v zdravotníctve — a jedna z najlepšie opraviteľných softvérom.

## Prečo na tom záleží

Údaje NHS England (2019): zmeškané termíny u všeobecného lekára presahujú 15 miliónov/rok po ~30 £ — vyše **216 mil. £/rok** — a ambulantné nedostavenia sa v nemocniciach sú ~8 miliónov/rok (~6,4 % termínov) pri priemernej cene ~**160 £** za zmeškaný slot. Keďže hraničné náklady pripomienky sú haliere a získanou hodnotou je plne personálne obsadený klinický slot, znižovanie DNA má jednu z najlepších aritmetík návratnosti v digitálnom zdravotníctve, preto boli SMS pripomienky, jednoduché preobjednanie a prediktívne preobsadzovanie medzi prvými overenými úspechmi digitálneho zdravotníctva.

## Matematika

```
DNA rate = DNAs / booked appointments × 100

Value of reduction = appointments × ΔDNA rate × value per recovered slot

value per recovered slot: the slot is refilled (activity value / waiting-list
reduction) or it is not (staff time partially reusable) — mechanism matters,
as with bed-days-saved.md.
```

## Riešený príklad

Ambulantné oddelenie: 200 000 termínov/rok, miera DNA 8 %. Služba pripomienok s preobjednaním (SMS s preobjednaním jedným ťuknutím, informácie o doprave, prístupné formáty) zníži DNA na 5,5 %.

```
Recovered slots = 200,000 × 0.025 = 5,000/year
Refilled from the waiting list at ~£160 average outpatient value:
  5,000 × £160 = £800,000/year of recovered activity
Service cost: 200,000 × £0.40 = £80,000/year

Return ≈ 10:1, plus 5,000 waiting-list patients seen sooner
(see waiting-list-impact.md and referral-to-treatment.md).
```

Veľkosť účinku (2,5 bodu) je realistická: randomizované štúdie pripomienok konzistentne ukazujú relatívne zníženie DNA o 25–40 %.

## Súvislosť so softvérovým inžinierstvom

- **Je to problém plánovacích systémov**: pripomienky, samoobslužné preobjednanie, automatické dopĺňanie čakacej listiny po zrušeniach a modely predikcie nedostavenia sa, ktoré riadia cielené preobsadzovanie. Každé z toho je obyčajné softvérové inžinierstvo s nezvyčajne jasným ekonomickým argumentom.
- **Inžinierska obdoba**: nedostavenie sa na rezervovanú kapacitu — rezervované, ale nevyužité sloty CI, rezervovaná cloudová kapacita, zasadačky, panely pohovorov. Ekonomika sa prenáša: lacné automatické pošťuchnutie (alebo automatické uvoľnenie nevyužitých rezervácií) získa späť drahú viazanú kapacitu.
- **Predzvesť etiky predikcie**: modely nedostavenia sa trénované na dochádzke zakódujú depriváciu a bariéry prístupu; použiť ich na *odsúvanie* pravdepodobných neprišlých zosilňuje nerovnosť, použiť ich na *podporu* účasti (pomoc s dopravou, telefonické alternatívy) ju zmierňuje. Pozri [dosah a rovnosť](../dosah-a-rovnosť/).

## Úskalia

- **Dvojité počítanie zrušených a preobjednaných ako získanej hodnoty.**
- **Oceňovanie získaných slotov, ktoré sa neobsadia** — prázdny slot s odoslanou pripomienkou je stále prázdny.
- **Naháňanie DNA na nulu**: posledné body DNA sú pacienti so skutočnými prekážkami; represívne prístupy (vyradenie po N nedostaveniach) znižujú metriku tým, že pacientov opustia.

## Zdroje

- NHS England, "Missed GP appointments costing NHS millions" (2019). <https://www.england.nhs.uk/2019/01/missed-gp-appointments-costing-nhs-millions/>
- DNA cost summaries. <https://www.deep-medical.ai/cost-of-missed-nhs-appointments/>
