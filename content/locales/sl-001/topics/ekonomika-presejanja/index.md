# Ekonomika presejanja

Ekonomika presejanja ureja vrednost testiranja populacij brez simptomov. Temeljno matematično dejstvo: **pri nizki prevalenci bolezni tudi odlični testi dajo večinoma lažno pozitivne rezultate** — strošek njihovega preverjanja v nadaljevanju pa lahko preplavi korist pravih odkritij.

## Zakaj je to pomembno

Od leta 1968 letvico za populacijsko presejanje postavljajo merila WHO po Wilsonu in Jungnerju: stanje mora biti pomembno, test sprejemljiv in točen, obstajati mora učinkovito zdravljenje in ekonomika se mora iziti. Britanski nacionalni odbor za presejanje pred odobritvijo vsakega nacionalnega programa opravi formalno analizo stroškovne učinkovitosti — in večino predlogov zavrne. Vsaka ponudba „UI bo vsakogar presejala za vse“ trči ob ta stroj in običajno izgubi proti spodnji aritmetiki.

## Matematika

Pozitivna napovedna vrednost (PPV) — verjetnost, da je pozitiven rezultat resničen — se pri nizki prevalenci sesuje:

```
PPV = (sens × prev) / [sens × prev + (1 − spec) × (1 − prev)]

Example: sensitivity 90%, specificity 95%, prevalence 0.5%:
PPV = (0.9 × 0.005) / (0.9 × 0.005 + 0.05 × 0.995)
    = 0.0045 / (0.0045 + 0.04975) ≈ 8.3%
```

Enajst od dvanajstih pozitivnih je lažnih. Celotna ekonomika programa:

```
Cost per true case found = (screening cost + workup cost × all positives) / true positives
Then: is finding a case worth that? (earlier-intervention value per case,
      minus overdiagnosis harm — cases found that would never have mattered)
```

## Praktični primer

Presejanje mrežnice z UI za redko stanje, 100.000 ljudi, prevalenca 0,5 %, občutljivost 90 %, specifičnost 95 %, slikanje 15 £, potrditvena obravnava 400 £:

```
True positives:  100,000 × 0.005 × 0.90 = 450
False positives: 100,000 × 0.995 × 0.05 = 4,975
Cost = 100,000 × 15 + (450 + 4,975) × 400 = 1.5M + 2.17M = £3.67M
Cost per true case ≈ £8,156
```

Če zgodnje zdravljenje prihrani 20.000 £ + 1 QALY na primer, program zlahka prestane preizkus. Zvišajte specifičnost na 99 % (manj lažnih alarmov): strošek obravnave pade na (450 + 995) × 400 = 0,58 milijona £, skupaj 2,08 milijona £, strošek na primer ≈ **4.622 £** — ekonomika presejanja pri nizki prevalenci se dobi s specifičnostjo, ne z občutljivostjo.

## Povezava s programskim inženirstvom

Statična analiza, varnostno pregledovanje in zaznavanje anomalij so presejalni programi nad kodo in telemetrijo, kjer je prevalenca resničnih napak pogosto precej pod 1 % na priložnost za opozorilo. Enaka matematika pojasni utrujenost od opozoril: 95-odstotno specifičen pregledovalnik na kodi z nizko prevalenco ekipe utopi v lažnih pozitivih, vsak pa stane pozornost in razjeda zaupanje, dokler prava opozorila niso prezrta (klinični izraz je *škoda zaradi presejanja*, inženirski *otopelost na pozivnik*). Zdravila se prenesejo iz zdravstva: specifičnost dvignite pred občutljivostjo, presejajte podpopulacije z višjo prevalenco (ciljanje po tveganju ↔ pregledovanje le spremenjene kode) in v ekonomiko orodja vštejte strošek triaže — glejte [NNT](../število-potrebnih-za-zdravljenje/) in [klinično vrednotenje UI](../klinično-vrednotenje-ui/). Za določanje obsega celotnega presejalnega programa namesto enega testa glejte [število potrebnih za presejanje](../število-potrebnih-za-presejanje/) — koliko ljudi mora skozi celotno pot „presej in zdravi“, da se prepreči en izid.

## Pasti

- **Navajanje občutljivosti in specifičnosti brez prevalence** — točnost brez PPV je trženje.
- **Prezrtje prekomerne diagnostike**: odkritje mirujoče „bolezni“, ki ne bi nikoli škodila, sproži resnične stroške in škodo zdravljenja.
- **Pristranskost zaradi vodilnega časa**: zgodnejše odkritje brez spremembe izidov napihne navidezno preživetje — glejte [zgodnejšo intervencijo](../zgodnejša-intervencija/).

## Viri

- Wilson JMG, Jungner G. "Principles and practice of screening for disease." WHO 1968. <https://apps.who.int/iris/handle/10665/37650>
- UK National Screening Committee. <https://www.gov.uk/government/groups/uk-national-screening-committee-uk-nsc>
