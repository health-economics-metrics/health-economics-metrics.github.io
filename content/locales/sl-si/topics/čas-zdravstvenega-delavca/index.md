# Čas zdravstvenega delavca

Čas zdravstvenega delavca je v večini zdravstvenih sistemov najredkejši vir. Merjenje vrednosti, če kliniku prihranite minute na dan, zahteva prehod od preproste plačne matematike k **oportunitetnim stroškom in zmogljivosti sistema**: v nacionalni zdravstveni službi je čas delavca togo operativno ozko grlo, ne prožna stroškovna postavka.

## Zakaj je to pomembno

Družinskih zdravnikov, specialistov ali specializiranih sester ni mogoče hitro „narediti“ — izobraževanje traja 5–15 let, prosta delovna mesta pa so stalnica. Zato prihranjena ura delavca ni „prihranjena plača“ (delavec je še vedno plačan); je *sproščena zmogljivost ozkega grla*, ta pa je vredna toliko, kolikor ozko grlo ustvari. Zato so trditve „prihrani 10 minut na posvet“ hkrati najpogostejša in najpogosteje napačno ovrednotena vrstica digitalnega zdravja.

## Matematika

Tri ravni vrednotenja, po naraščajoči poštenosti:

```
1. Wage basis:        hours × loaded salary rate (PSSRU unit costs)
                      — what the time costs, not what it produces
2. Output basis:      hours → appointments/procedures enabled × scheme value
                      (see national-tariff-and-unit-costs.md)
3. Bottleneck basis:  if this role gates a whole pathway, hours × value of
                      pathway throughput released (theory of constraints)
```

Odbitek za razdrobljenost: čas, prihranjen v drobcih pod uporabno enoto (npr. 3 minute, razpršene po ambulanti), se slabo prerazporeja; uporabite naveden faktor izkoriščenosti.

## Praktični primer

Samodejno zapisovanje pogovorov družinskemu zdravniku prihrani 2 minuti na posvet, 30 posvetov/dan: 60 minut/dan oziroma **220 ur/leto na zdravnika** v 220 delovnih dneh.

```
Wage basis:   220 × £80 (loaded GP hour, PSSRU-region) ≈ £17,600/GP/year
Output basis: 60 min/day = 5 extra 12-min consultations/day
              = 1,100 extra appointments/GP/year × £42 ≈ £46,200/GP/year
              — or the same appointments absorbed as reduced overtime and
              safer, unhurried consultations (qualitative line)
```

V federaciji 50 družinskih zdravnikov je zmogljivost po vrednotenju učinka vredna ~2,3 milijona £/leto — pod pogojem, da so minute resnične (izmerjene, ne dobaviteljeve trditve), strnjene (celi posveti, ne drobci) in prerazporejene (glejte [prihranke, ki sproščajo in ki ne sproščajo denarja](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/)).

## Povezava s programskim inženirstvom

Čas izkušenega inženirja se obnaša enako: je ozko grlo, skozi katero tečejo zasnove, pregledi in incidenti, zato ga vrednotite po tem, kar ozko grlo omejuje, ne po plači. Enako tristopenjsko vrednotenje velja za vsako trditev „UI vsakemu razvijalcu prihrani X minut“ — plačna matematika majhnim številkam laska; pošteni vprašanji sta, ali se minute strnejo v uporabne bloke in kaj sproščena zmogljivost dejansko ustvari. Za multiplikator, ko prihranjena ura pripada osebi, na katero čakajo vsi drugi, glejte [optimizacijo virov v nadaljevanju verige](../optimizacija-virov-v-nadaljevanju-verige/).

## Pasti

- **Minute × plača = prihranek** — kanonično napihovanje; gre za zmogljivost, in to le pri navedeni izkoriščenosti.
- **Prezrtje problema enote**: 12 × 5-minutnih prihrankov ≠ ena prosta ura.
- **Enako vrednotenje vseh vlog**: ura ozkega grla na poti je vredna večkratnik ure vloge, ki ničesar ne omejuje.

## Viri

- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
