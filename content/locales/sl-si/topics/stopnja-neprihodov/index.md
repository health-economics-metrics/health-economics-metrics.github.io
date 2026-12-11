# Stopnja neprihodov (DNA)

Stopnja neprihodov je odstotek naročenih terminov, na katere bolnik niti ne pride niti jih ne odpove. Klinik, prostor in termin so plačani; nič se ne zgodi. To je najčistejša metrika zapravljanja v zdravstvu — in ena najbolje popravljivih s programsko opremo.

## Zakaj je to pomembno

Podatki NHS England (2019): zamujeni termini pri družinskem zdravniku presegajo 15 milijonov/leto po ~30 £ — več kot **216 milijonov £/leto** — neprihodov v bolnišničnih ambulantah pa je ~8 milijonov/leto (~6,4 % terminov) s povprečno ~**160 £** na zamujen termin. Ker je mejni strošek opomnika nekaj penijev, povrnjena vrednost pa polno zaseden klinični termin, ima zmanjševanje neprihodov eno najboljših aritmetik donosnosti v digitalnem zdravju; zato so bili opomniki SMS, preprosto prenaročanje in napovedno prekomerno naročanje med prvimi dokazanimi zmagami digitalnega zdravja.

## Matematika

```
DNA rate = DNAs / booked appointments × 100

Value of reduction = appointments × ΔDNA rate × value per recovered slot

value per recovered slot: the slot is refilled (activity value / waiting-list
reduction) or it is not (staff time partially reusable) — mechanism matters,
as with bed-days-saved.md.
```

## Praktični primer

Ambulantni oddelek: 200.000 terminov/leto, stopnja neprihodov 8 %. Storitev opomnikov in prenaročanja (SMS s prenaročanjem z enim dotikom, podatki o prevozu, dostopne oblike) neprihode zniža na 5,5 %.

```
Recovered slots = 200,000 × 0.025 = 5,000/year
Refilled from the waiting list at ~£160 average outpatient value:
  5,000 × £160 = £800,000/year of recovered activity
Service cost: 200,000 × £0.40 = £80,000/year

Return ≈ 10:1, plus 5,000 waiting-list patients seen sooner
(see waiting-list-impact.md and referral-to-treatment.md).
```

Velikost učinka (2,5 točke) je realistična: randomizirane študije opomnikov dosledno kažejo 25–40-odstotno relativno zmanjšanje neprihodov.

## Povezava s programskim inženirstvom

- **To je problem sistemov za razporejanje**: opomniki, samopostrežno prenaročanje, samodejno zapolnjevanje z lestvice čakajočih ob odpovedih in modeli napovedi neprihodov, ki usmerjajo ciljno dvojno naročanje. Vse to je običajno programsko inženirstvo z nenavadno jasno ekonomsko utemeljitvijo.
- **Inženirska analogija**: neprihodi za rezervirano zmogljivost — rezervirani, a neizkoriščeni termini CI, rezervirana zmogljivost v oblaku, sejne sobe, paneli za razgovore. Ekonomika se prenese: poceni samodejni dregljaj (ali samodejna sprostitev neuporabljenih rezervacij) povrne drago zavezano zmogljivost.
- **Opozorilo o etiki napovedovanja**: modeli neprihodov, naučeni na podatkih o udeležbi, vgradijo prikrajšanost in ovire pri dostopu; če jih uporabite za *odrivanje* verjetnih neprihajajočih, neenakost povečate, če za *podporo* udeležbi (pomoč pri prevozu, telefonske alternative), jo zmanjšate. Glejte [doseg in enakost](../doseg-in-enakost/).

## Pasti

- **Dvojno štetje odpovedanih in prenaročenih kot povrnjene vrednosti.**
- **Vrednotenje povrnjenih terminov, ki se ne zapolnijo** — prazen termin s poslanim opomnikom je še vedno prazen.
- **Lov na ničelne neprihode**: zadnje točke neprihodov so bolniki z resničnimi ovirami; kaznovalni pristopi (odpust po N neprihodih) metriko znižajo tako, da bolnike zapustijo.

## Viri

- NHS England, "Missed GP appointments costing NHS millions" (2019). <https://www.england.nhs.uk/2019/01/missed-gp-appointments-costing-nhs-millions/>
- DNA cost summaries. <https://www.deep-medical.ai/cost-of-missed-nhs-appointments/>
