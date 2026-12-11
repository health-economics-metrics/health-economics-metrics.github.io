# Družbena donosnost naložbe (SROI)

SROI razširi [ROI](../donosnost-naložbe/) na izide, ki jih trgi ne vrednotijo — dobro počutje, družbeno povezanost, okoljski vpliv —, tako da jih za *vse* prizadete deležnike denarno ovrednoti s finančnimi približki.

## Zakaj je to pomembno

Velik del tega, kar ustvarijo zdravstvene in skupnostne intervencije, se nikoli ne dotakne proračunske postavke: manj osamljenosti, razbremenitev oskrbovalcev, večja zaposlenost, dostojanstvo. SROI, ki ga urejajo sedmera načela Social Value International (vključite deležnike, vrednotite, kar šteje, ne pretiravajte, bodite pregledni, preverjajte …), daje trditve, kot je „3,20 £ družbene vrednosti na vsak vloženi 1 £“. Zahteve glede družbene vrednosti pri britanskem javnem naročanju dajejo dokazom v slogu SROI komercialni pomen: ponudbe za javne pogodbe (tudi NHS) dobivajo točke za dokazano družbeno vrednost.

## Matematika

```
SROI ratio = PV(monetized social outcomes) / PV(investment)

For each outcome:
  value = quantity × financial proxy × attribution × (1 − deadweight) × (1 − displacement)

deadweight   = would have happened anyway
attribution  = share caused by others
displacement = benefit moved from elsewhere rather than created
drop-off     = decay of the outcome over years
```

Prilagoditveni faktorji so poštenost metode: brez njih je SROI izmišljotina z valutnim znakom.

## Praktični primer

Aplikacija za druženje, ki osamljene starejše povezuje s prostovoljci; strošek programa 200.000 £/leto; 1.500 dejavnih parov.

```
Outcome: reduced loneliness for 1,500 people
  proxy: wellbeing valuation of "relief from loneliness" ≈ £1,800/person/yr
  deadweight 25% (some would have found connection anyway)
  attribution 80% (some credit to other services)

Value = 1,500 × 1,800 × 0.80 × 0.75 = £1,620,000

Outcome: reduced GP visits, 1,500 × 1.2 visits × £42 = £75,600 (payer-real)

SROI = (1,620,000 + 75,600) / 200,000 ≈ 8.5 : 1
```

Opazite, da je razmerje v 96 % dobro počutje, ovrednoteno s približki, in v 4 % trda gotovina. To je upravičen SROI — a mora biti predstavljen kot družbena vrednost in nikoli ne sme dajati vtisa, da je 1,7 milijona £ mogoče vknjižiti.

## Povezava s programskim inženirstvom

SROI je pošten okvir za inženirsko delo, katerega upravičenci so zunaj plačujoče ekipe: vzdrževanje odprte kode, izboljšave dostopnosti, platformsko delo, ki ga uporabljajo druge ekipe, naložbe v razvijalsko skupnost. Prenosljiva mehanika: določite vse deležnike, denarno ovrednotite z navedenimi približki in uporabite odbitke za mrtvo izgubo in pripisljivost (bi se tisti popravek v odprti kodi zgodil tako ali tako? koliko pridobitve je vaše delo in koliko delo ekosistema?). Disciplina *odbijanja od lastnih trditev o vplivu* je tisto, kar SROI loči od trženjske številke.

## Pasti

- **Nakupovanje približkov**: izbira najbolj radodarnega razpoložljivega vrednotenja dobrega počutja.
- **Preskok mrtve izgube in pripisljivosti** — najpogostejše napihovanje, ki razmerje pogosto podvoji.
- **Primerjava razmerij med študijami**: razmerja SROI so občutljiva na metodo; primerjajte le znotraj skladnega okvira.
- **Predstavljanje družbene vrednosti kot prihrankov, ki jih je mogoče vknjižiti**, nosilcu proračuna.

## Viri

- Social Value International, Guide to SROI. <https://www.socialvalueint.org/guide-to-sroi>
- UK Government guide to SROI. <https://www.gov.uk/government/publications/a-guide-to-social-return-on-investment>
