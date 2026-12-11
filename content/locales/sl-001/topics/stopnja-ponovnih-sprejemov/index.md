# Stopnja ponovnih sprejemov

Stopnja ponovnih sprejemov v 30 dneh je odstotek odpuščenih bolnikov, ki se v 30 dneh vrnejo kot nujni primeri. Je kanonična metrika *kakovosti odpusta* v zdravstvenem sistemu — in prinaša neposredne finančne kazni.

## Zakaj je to pomembno

Ponovni sprejem pomeni, da prvi odpust ni obstal: prezgodnji odpust, spodletela predaja zdravil, brez spremljanja ali manjkajoča socialna podpora. Plačniki ga izrecno kaznujejo — ameriški program za zmanjševanje ponovnih hospitalizacij odtegne do 3 % plačil Medicare bolnišnici; NHS za preprečljive nujne ponovne sprejeme v 30 dneh zgodovinsko ni plačeval. Preprečevanje ponovnih sprejemov je torej ena redkih kategorij koristi, ki je za izvajalca *neposredno* pomembna za gotovino, ne le za zmogljivost.

## Matematika

```
Readmission rate = emergency readmissions within 30 days / index discharges × 100

Risk-standardized comparisons adjust for case mix; penalty programmes
compare observed vs expected for like hospitals.

Value of avoidance = avoided readmissions × (cost per readmission spell
                     + penalty exposure per readmission)
```

## Praktični primer

Aplikacija za podporo po odpustu pri srčnem popuščanju (spremljanje simptomov, opozorila o telesni teži, opomniki za zdravila, eskalacija k sestri): 2.000 odpustov/leto, izhodiščna stopnja ponovnih sprejemov 18 %, študija z aplikacijo pokaže 14 %.

```
Avoided readmissions = 2,000 × (0.18 − 0.14) = 80/year
Cost per readmission spell ≈ £3,500 → £280,000/year avoided treatment cost
Plus penalty/non-payment exposure on those spells.
App cost: 2,000 × £60 = £120,000/year

Net ≈ +£160,000/year, before any QALY claim for avoided deterioration.
```

Številka, ki jo je treba zagovarjati, je učinek 4 odstotnih točk: izhajati mora iz nadzorovane primerjave, ker stopnje ponovnih sprejemov nihajo z mešanico primerov in letnim časom.

## Povezava s programskim inženirstvom

Ponovni sprejem je **stopnja neuspelih sprememb** zdravstvenega sistema (glejte [metrike DORA](../metrike-dora/)): delo, ki je bilo „dobavljeno“ in se je v 30 dneh vrnilo. Analogije segajo globoko — znova odprti zahtevki in regresijski incidenti kažejo slabo „kakovost odpusta“ (šibko preverjanje, prezgodnje zaprtje, manjkajoča dokumentacija za predajo); obračunavanje v slogu kazni (plača ekipa, ki popravlja, ne tista, ki prejme) spremeni vedenje; in obe področji sta se naučili istega: pritiskanje na golo prepustnost (hitrejši odpust, hitrejša dobava) brez vlaganja v predajo le spremeni vidne vrste v nevidno predelavo. „Stopnja ponovnega odpiranja v 30 dneh“ sodi na vsako nadzorno ploščo ekipe, ki slavi čas cikla.

## Pasti

- **Prirejanje s preimenovanjem**: ponovni sprejemi, kodirani kot opazovalna bivanja ali nova stanja; revidirajte definicijo.
- **Vsi vzroki proti povezanim vzrokom**: vsi vzroki v 30 dneh vključujejo resnično nepovezane dogodke; kazni običajno uporabljajo vse vzroke prav zato, ker je „povezanost“ mogoče prirejati.
- **Slepota za mešanico primerov**: bolnišnica, ki služi bolj bolnim in revnejšim prebivalcem, ima več ponovnih sprejemov iz razlogov, ki jih nobena aplikacija ne odpravi — pred primerjavo prilagodite za tveganje.

## Viri

- CMS, Hospital Readmissions Reduction Program. <https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/hospital-readmissions-reduction-program-hrrp>
- NHS Digital, emergency readmissions statistics. <https://digital.nhs.uk/data-and-information/publications/statistical/compendium-emergency-readmissions>
