# Preprečevanje urgentnih obiskov

Preprečevanje urgentnih obiskov šteje obiske urgentnega oddelka (A&amp;E) in nujne sprejeme, ki jih prepreči zgodnejša intervencija — aplikacije za triažo, spremljanje na daljavo, virtualni oddelki, preusmeritev v nujno oskrbo. „Ujeli smo prej“ spremeni v ovrednoteno trditev.

## Zakaj je to pomembno

Nujna oskrba je najdražje redno okolje v sistemu (stroški obiska urgence na enoto v razponu 250–400 £ po National Cost Collection / PSSRU; nujni sprejem stane več tisoč), gneča na urgenci pa se prelije v zamude reševalnih vozil in odpovedi elektivnih posegov. Vse, kar povpraševanje varno reši prej — nasvet za samooskrbo, primarna oskrba isti dan, skupnostni odziv —, sistemu kupi zmogljivost na njegovi najbolj obremenjeni točki. To je standardna postavka koristi za preverjevalnike simptomov, triažne storitve v slogu 111 in [spremljanje bolnikov na daljavo](../ekonomika-spremljanja-bolnikov-na-daljavo/).

## Matematika

```
Avoided attendances = population × (baseline rate − intervention rate)
Gross saving        = avoided attendances × unit cost per attendance
                      (+ avoided admissions × admission cost, counted separately)

Net saving          = gross saving − intervention cost − cost of new pathway usage
                      (redirected demand isn't free: a 111 call, a GP slot,
                       a virtual-ward day all have unit costs)
```

Vzročna trditev potrebuje primerjalnik: stopnje obiskov imajo trend in sezonsko nihanje, zato zgolj primerjava prej/potem ne dokaže nič.

## Praktični primer

Storitev spremljanja KOPB na daljavo za 3.000 visoko tveganih bolnikov. Vrednotenje z ujemajočo kontrolno skupino pokaže, da obiski urgence zaradi poslabšanj padejo z 0,9 na 0,7 na bolnika-leto, nujni sprejemi pa z 0,5 na 0,42.

```
Avoided attendances = 3,000 × 0.2  = 600 × £300   = £180,000
Avoided admissions  = 3,000 × 0.08 = 240 × £3,800 = £912,000
Gross                                              £1,092,000/year

Costs: monitoring service £600,000; extra community-nurse responses £150,000
Net ≈ +£342,000/year — plus the QALY gains of exacerbations treated earlier.
```

Opazite, da prevladuje postavka sprejemov: samo preprečevanje obiskov redko plača storitev spremljanja; denar je v preprečevanju *sprejemov*.

## Povezava s programskim inženirstvom

To je **ekonomika preprečevanja incidentov**. Vrednost opazljivosti, kanarčkovih uvedb in sistemov zgodnjega opozarjanja so preprečeni „urgentni obiski“ — pozivi, krizne sobe, incidenti sev-1 —, vsak z obremenjenim stroškom (inženirske ure × postavka + vpliv na stranke). Veljajo ista pravila modeliranja: odštejte strošek nove zgodnejše poti (triaža opozoril ni zastonj), pazite na nadomeščanje (opozorila, ki ustvarjajo delo, ne da bi preprečila incidente, so zdravstvena tesnoba, ne zdravje) in protidejstveno stanje dokažite s kontrolo (stopnje incidentov ekip imajo trend in se vračajo k povprečju, natanko kot obiski urgence).

## Pasti

- **Regresija k povprečju**: visoko tvegane kohorte, izbrane po slabem letu, se izboljšajo tudi brez zdravljenja; ujemajoče kontrole ali zasnova stopničastega klina so nujne.
- **Povpraševanje, ki ga ustvari ponudba**: preprosta digitalna triaža lahko *poveča* skupno število stikov (nižji prag za iskanje pomoči), delež urgence pa zmanjša — štejte skupni strošek sistema.
- **Vrednotenje obiskov po povprečnih stroških**, ko fiksni stroški urgence ne upadejo — glejte [mejne in povprečne stroške](../mejni-in-povprečni-stroški/).

## Viri

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
