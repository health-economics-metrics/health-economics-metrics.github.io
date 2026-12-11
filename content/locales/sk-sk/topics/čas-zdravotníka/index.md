# Čas zdravotníka

Čas zdravotníka je vo väčšine zdravotných systémov najvzácnejším zdrojom. Meranie hodnoty ušetrených minút klinika za deň vyžaduje prejsť od jednoduchej mzdovej matematiky k **nákladom príležitosti a kapacite systému**: v národnej zdravotnej službe je čas zdravotníka tuhým prevádzkovým úzkym hrdlom, nie pružným nákladovým riadkom.

## Prečo na tom záleží

Nemôžete rýchlo vyrobiť viac všeobecných lekárov, konziliárov či špecializovaných sestier — vzdelávacie cesty trvajú 5–15 rokov a neobsadené miesta sú chronické. Hodina ušetreného času zdravotníka teda nie je „ušetrená mzda“ (zdravotník je platený naďalej); je to *uvoľnená kapacita úzkeho hrdla* a kapacita úzkeho hrdla má hodnotu toho, čo úzke hrdlo produkuje. Preto sú tvrdenia „ušetrí 10 minút na konzultáciu“ zároveň najčastejším aj najčastejšie nesprávne oceneným riadkom digitálneho zdravotníctva.

## Matematika

Tri úrovne ocenenia v poradí rastúcej poctivosti:

```
1. Wage basis:        hours × loaded salary rate (PSSRU unit costs)
                      — what the time costs, not what it produces
2. Output basis:      hours → appointments/procedures enabled × scheme value
                      (see national-tariff-and-unit-costs.md)
3. Bottleneck basis:  if this role gates a whole pathway, hours × value of
                      pathway throughput released (theory of constraints)
```

Zrážka za rozdrobenie: čas ušetrený v útržkoch menších než použiteľné kvantum (napr. 3 minúty roztrúsené po ambulancii) sa zle presúva; uplatnite priznaný koeficient využitia.

## Riešený príklad

Ambientný zápis ušetrí všeobecnému lekárovi 2 minúty na konzultáciu pri 30 konzultáciách/deň: 60 minút/deň, teda **220 hodín/rok na VL** za 220 pracovných dní.

```
Wage basis:   220 × £80 (loaded GP hour, PSSRU-region) ≈ £17,600/GP/year
Output basis: 60 min/day = 5 extra 12-min consultations/day
              = 1,100 extra appointments/GP/year × £42 ≈ £46,200/GP/year
              — or the same appointments absorbed as reduced overtime and
              safer, unhurried consultations (qualitative line)
```

V federácii 50 všeobecných lekárov má kapacita ocenená podľa výstupu hodnotu ~2,3 mil. £/rok — ak sú minúty skutočné (odmerané, nie deklarované dodávateľom), sústredené (celé konzultácie, nie zlomky) a presunuté (pozri [hotovosť uvoľnenú a neuvoľnenú](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/)).

## Súvislosť so softvérovým inžinierstvom

Čas seniorného inžiniera sa správa rovnako: je to úzke hrdlo, cez ktoré tečú návrhy, revízie a incidenty, preto ho oceňujte podľa toho, čo hrdlo podmieňuje, nie podľa platu. Rovnaké trojúrovňové ocenenie platí pre každé tvrdenie „AI ušetrí každému vývojárovi X minút“ — mzdová matematika lichotí malým číslam; poctivé otázky sú, či sa minúty spoja do použiteľných blokov a čo uvoľnená kapacita naozaj vyprodukuje. Pozri [optimalizáciu následných zdrojov](../optimalizácia-následných-zdrojov/) pre násobiteľ, keď ušetrená hodina patrí človeku, na ktorého čakajú všetci ostatní.

## Úskalia

- **Minúty × plat = úspora** — kanonické nafúknutie; je to kapacita, a to len pri priznanom využití.
- **Ignorovanie problému kvanta**: 12 × 5-minútových úspor ≠ jedna voľná hodina.
- **Rovnaké oceňovanie všetkých rolí**: hodina úzkeho hrdla trasy má násobne väčšiu hodnotu než hodina roly, ktorá nič nepodmieňuje.

## Zdroje

- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
