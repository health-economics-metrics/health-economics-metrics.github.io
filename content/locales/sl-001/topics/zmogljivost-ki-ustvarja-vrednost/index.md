# Zmogljivost, ki ustvarja vrednost (operativni preobrat)

Zmogljivost, ki ustvarja vrednost, je „korist priložnosti“ sproščenega časa: kaj lahko bolnišnica zdaj *doseže* z urami, ki jih sprosti vaša programska oprema. To je metrika, ki operativnim in medicinskim direktorjem pomeni največ, saj govori v valuti, po kateri so upravljani — dejavnost, cilji in hitrost obravnave.

## Zakaj je to pomembno

NHS se spopada z ogromnimi zaostanki od napotitve do zdravljenja in zavodi, ki ne dosegajo nacionalnih standardov čakalnih dob, so deležni regulativnega nadzora in posegov (glejte [od napotitve do zdravljenja](../od-napotitve-do-zdravljenja/)). Zaposlovanje je počasno in omejeno; prostori so dani. Edina hitra ročica je iz obstoječega osebja in prostorov dobiti več dejavnosti, ki ustvarja vrednost. Programska oprema, ki specialistom vrne čas, ne „prihrani le denarja“ — *kuje zmogljivost*: ambulante, ki jih ne bi moglo biti, ocene, ki jih ne bi bilo mogoče razporediti, brez zaposlovanja in gradnje.

## Matematika

```
Hidden capacity created = time released → activity units enabled × scheme value

Activity units: outpatient attendances, pre-op assessments, monitoring reviews
Scheme value:   national tariff / NHS Payment Scheme prices
                (see national-tariff-and-unit-costs.md)
```

To je vrednotenje [časa zdravstvenega delavca](../čas-zdravstvenega-delavca/) po učinku, razširjeno na linijo storitev in izraženo v enotah dejavnosti, v katerih operativna ekipa že načrtuje.

## Praktični primer

Specializirane sestre razreda Band 6 vodijo ambulante za predoperativno oceno. Avtomatizacija dokumentacije vsaki od 25 sester vrne 1 uro/dan; v vsako uro gresta 2 oceni.

```
Extra assessments = 25 nurses × 2/day × 250 days = 12,500/year
At ~£120 scheme value per pre-op assessment:
  12,500 × £120 = £1.5M/year of care capacity created
```

— brez ene same nove sestre in brez ene same nove sobe. (Pogosto navajani model, ki ga je ta zapis prvotno povzemal, je za manjšo kohorto dal 766.920 £/leto; aritmetični vzorec je enak — številka raste s sestrami × termini × tarifa.) Operativni okvir za direktorja: predoperativna ocena preneha omejevati operacijske programe — odpovedi na dan operacije upadejo, izkoriščenost dvoran naraste in tam se začne *naslednja* postavka koristi (glejte [optimizacijo virov v nadaljevanju verige](../optimizacija-virov-v-nadaljevanju-verige/)).

## Povezava s programskim inženirstvom

Isto preokvirjenje reši trditve o produktivnosti razvijalcev pred plačno matematiko: sproščeni inženirski čas, izražen kot *dobavljena zmožnost, ki si je organizacija sicer ne bi mogla privoščiti* — funkcije, migracije, delo na zanesljivosti —, vrednoten po tem, kar organizacija za tako zmožnost na robu plača (postavke pogodbenikov ali ustreznik odloženih zaposlitev). Okvir za operativnega direktorja nauči tudi nekaj o predstavljanju platformskega dela: korist izrazite v enotah, po katerih je občinstvo upravljano. Operativni vodje razmišljajo v dejavnosti in ciljih, ne v abstraktnih urah; inženirski vodje v postavkah načrta razvoja in številu ljudi, ne v prihranjenih minutah.

## Pasti

- **Trditve o zmogljivosti brez povpraševanja**: 12.500 dodatnih terminov za oceno šteje le, če jih kirurški tok zapolni — preverite omejitev v nadaljevanju.
- **Tarifna vrednost brez plačilnega mehanizma**: pri mešanem plačilu dodatna dejavnost morda ne prinese dodatnega prihodka; vrednost je lahko namesto tega krajši čakalni seznam (glejte [vpliv na čakalni seznam](../vpliv-na-čakalni-seznam/)).
- **Predstavljanje zmogljivosti kot gotovine** — to je paradna korist, ki denarja ne sprošča; tako jo označite (glejte [prihranke, ki sproščajo in ki ne sproščajo denarja](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/)).

## Viri

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
