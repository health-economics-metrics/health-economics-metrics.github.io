# Stroški zamude (CoD)

Stroški zamude so ekonomska vrednost, izgubljena na časovno enoto, ko funkcija, izdelek ali storitev *ni* dobavljena. So najmočnejši posamični most med metrikami dobave programske opreme in zdravstveno ekonomiko: „zamudili smo“ pretvorijo v denar — ali v QALY.

## Zakaj je to pomembno

Reinertsenovo pravilo: „Če kvantificirate le eno stvar, kvantificirajte stroške zamude.“ Večina organizacij ve, koliko stane projekt, ne pa, koliko stane mesec zamude, zato optimizirajo proračune, medtem ko jim odteka časovna vrednost. Pri zdravstveni programski opremi so zastavki dobesedni: vsak teden zamude izboljšave poti pomeni, da bolniki dlje čakajo v slabšem zdravstvenem stanju. CoD je najmočnejši matematični okvir, ki ga lahko predstavite deležnikom NHS, ker ovrednoti *odsotnost* vaše programske opreme.

## Matematika

```
CoD = benefit per unit time forgone while undelivered   (£/week or QALYs/week)

Total delay loss = CoD × delay duration

For prioritization, see wsjf-and-cd3.md: CD3 = CoD / duration.
```

Pri klinični programski opremi jih izrazite v zdravju in denarju:

```
CoD_health = patients affected per week × QALY gain per patient
CoD_money  = CoD_health × λ (willingness-to-pay threshold, £20k–30k/QALY)
             + operational savings per week forgone
```

## Praktični primer

**Operativni**: programska oprema na poti prihrani 200 £ na bolnika; zavod takih bolnikov obravnava 50/teden.

```
CoD = 200 × 50 = £10,000/week
A 10-week procurement delay costs 200 × 50 × 10 = £100,000 in avoidable waste.
```

**Klinični**: izboljšava triaže odpravi 5 tednov čakanja (koristnost 0,68 → 0,80 prej) za 100 bolnikov/teden:

```
QALY gain per patient = (5/52) × 0.12 ≈ 0.0115
CoD_health = 100 × 0.0115 = 1.15 QALYs/week
CoD_money  = 1.15 × £20,000 ≈ £23,000/week of health value
```

6-mesečna zamuda uvedbe „stane“ ~30 QALY — argument, ki zamik zagona informacijskega sistema preokviri v klinični dogodek. (Merilo za velikost: slavna analiza Maerska podjetja Black Swan Farming je našla posamezne funkcije s CoD ≈ 200 tisoč $/teden, ki so čakale 38 tednov.)

## Povezava s programskim inženirstvom

CoD je metrika, ki [čas od začetka do dobave po DORA](../metrike-dora/) in [učinkovitost toka](../metrike-toka/) naredi finančno berljiva: čas dobave × CoD = denar (ali zdravje), zgorel v vrstah. Uporaba:

- **Določanje prioritet**: delo razvrščajte po CoD/trajanje ([WSJF/CD3](../wsjf-in-cd3/)) namesto po najglasnejšem deležniku.
- **Ekonomika procesa**: dvotedenski ritem izdaj ima pričakovani strošek zamude ~1 teden × CoD na funkcijo v primerjavi z neprekinjeno dobavo — ovrednotite paket.
- **Javno naročanje**: naročniški cikli NHS od 6 do 18 mesecev imajo svoj CoD; ko ga pokažete, se pogovor o nujnosti spremeni (za ustreznico glede cenovne dostopnosti glejte [analizo vpliva na proračun](../analiza-vpliva-na-proračun/)).

## Pasti

- **Predpostavka linearnega CoD**: pri nekaterem delu ima vrednost obliko roka (regulativni datumi — po datumu neskončen CoD, prej ničen) ali upada (okno prvega na trgu). Preden množite, določite profil nujnosti.
- **CoD pri rezultatih, ki jih nihče noče**: zamuda stane le, če ima stvar vrednost; zamujena ničvredna stvar je zastonj.
- **Dvojno štetje zamude in diskontiranja**: [diskontiranje](../diskontiranje-in-časovna-preferenca/) čas na večletnih horizontih že ovrednoti; CoD je operativna različica znotraj horizonta. CoD uporabljajte za tedne in mesece, premik NPV za leta.

## Viri

- Reinertsen DG, *The Principles of Product Development Flow*.
- Black Swan Farming, Cost of Delay. <https://blackswanfarming.com/cost-of-delay/>
- Cost of delay overview. <https://en.wikipedia.org/wiki/Cost_of_delay>
