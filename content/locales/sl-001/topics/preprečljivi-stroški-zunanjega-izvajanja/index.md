# Preprečljivi stroški zunanjega izvajanja

Kadar zavod z lastno zmogljivostjo ne more doseči ciljev, jo kupi po dražjih postavkah: vikend nadure lastnega osebja ali oddaja posegov zasebnim izvajalcem. Ekonomska vrednost programske opreme, ki sprošča zmogljivost, vključuje **preprečljivi strošek tega dražjega dela**.

## Zakaj je to pomembno

Pod pritiskom okrevanja elektivne oskrbe zavodi redno plačujejo promptne cene zasebnega sektorja (pogosto 1,2–1,5-kratnik cene sheme NHS) ali višje postavke pobud za skrajševanje čakalnih vrst lastnim specialistom za vikend programe. Za razliko od običajnih trditev o zmogljivosti preprečeno zunanje izvajanje **sprošča denar**: račun zasebnemu izvajalcu se res ne izstavi. Zato je ena najmočnejših postavk koristi, ki jih ima na voljo programska oprema, ki poveča notranjo prepustnost — in ena najlažje dokazljivih, ker je poraba za zunanje izvajanje že vidna proračunska postavka.

## Matematika

```
Avoidable outsourcing cost = activity moved in-house × (outsourced unit price
                             − internal marginal cost per case)

Internal marginal cost: consumables + variable staffing for the extra activity
— the fixed estate is already paid for (see marginal-vs-average-cost.md).
```

Trditev zahteva, da sproščena notranja zmogljivost dejavnost dejansko prevzame: operacijske ure, postelje in osebje morajo biti vsi na voljo (odloča zavezujoča omejitev — spet teorija omejitev).

## Praktični primer

Zavod odda 800 operacij sive mrene/leto po 900 £: 720.000 £/leto zunanje porabe, cena sheme pa je ~750 £.

Programska oprema za razporejanje operacijskih dvoran (optimizacija programov, zapolnjevanje vrzeli ob odpovedih, sledenje času menjave) dovolj poveča izkoriščenost notranjih dvoran, da se 500 posegov vrne v hišo:

```
Internal marginal cost per case ≈ £350 (consumables + sessional staffing)
Saving = 500 × (900 − 350) = £275,000/year — cash-releasing
Remaining outsourcing: 300 × £900 = £270,000 (was £720,000)
```

Strošek programske opreme 90.000 £/leto → neto ≈ **+185.000 £/leto gotovine, ki jo je mogoče vknjižiti**, poleg koristi za notranjo kakovost in usposabljanje, ker delo ostane v hiši.

## Povezava s programskim inženirstvom

Neposredna analogija je **pribitek za pogodbenike in svetovalce**: kadar notranja inženirska zmogljivost obveznosti ne zmore, organizacije kupijo zunanjo po 1,5–3-kratniku obremenjenih notranjih postavk. Naložbe v platformo in produktivnost, ki povečajo notranjo prepustnost, naj preprečeno porabo za pogodbenike uveljavljajo natanko kot zgoraj — zunanja dnevna postavka minus notranji mejni strošek, krat vrnjeno delo —, ker je to ena redkih postavk v utemeljitvi produktivnosti razvijalcev, ki res sprošča denar. Velja isti pridržek: notranja zmogljivost mora res obstajati in biti razporejena na vrnjeno delo, sicer je trditev izmišljotina.

## Pasti

- **Uveljavljanje vrnitve brez celotne verige zmogljivosti** — sproščeni kirurgi brez operacijskih ur (ali sproščeni inženirji brez zmogljivosti produktnega vodenja) ne vrnejo ničesar.
- **Primerjava zunanje cene z notranjim povprečnim** namesto mejnim stroškom — nenavadno prihranek podceni; fiksni stroški tečejo tako ali tako.
- **Asimetrija kakovosti in zapletenosti**: oddani primeri so pogosto preprosti; njihova vrnitev spremeni notranjo mešanico primerov in stroške na enoto.

## Viri

- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
