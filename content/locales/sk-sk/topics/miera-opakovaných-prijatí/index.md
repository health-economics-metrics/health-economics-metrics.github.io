# Miera opakovaných prijatí

Miera opakovaných prijatí do 30 dní je percento prepustených pacientov, ktorí sa do 30 dní vrátia ako urgentní. Je to kanonická metrika *kvality prepustenia* v zdravotnom systéme — a nesie priame finančné sankcie.

## Prečo na tom záleží

Opakované prijatie znamená, že prvé prepustenie neudržalo: predčasné prepustenie, zlyhané odovzdanie liečby, žiadne sledovanie alebo chýbajúca sociálna podpora. Platitelia ho sankcionujú výslovne — americký program na znižovanie opakovaných hospitalizácií strháva až 3 % platieb Medicare nemocnice; NHS historicky neplatila za odvrátiteľné urgentné opakované prijatia do 30 dní. Zabránenie opakovanému prijatiu je teda jednou z mála kategórií prínosov, ktorá je pre poskytovateľa *priamo* hotovostne dôležitá, nielen kapacitne.

## Matematika

```
Readmission rate = emergency readmissions within 30 days / index discharges × 100

Risk-standardized comparisons adjust for case mix; penalty programmes
compare observed vs expected for like hospitals.

Value of avoidance = avoided readmissions × (cost per readmission spell
                     + penalty exposure per readmission)
```

## Riešený príklad

Aplikácia na podporu po prepustení pri srdcovom zlyhávaní (sledovanie príznakov, upozornenia na hmotnosť, pripomienky liekov, eskalácia sestre): 2 000 prepustení/rok, východisková miera opakovaných prijatí 18 %, štúdia s aplikáciou ukazuje 14 %.

```
Avoided readmissions = 2,000 × (0.18 − 0.14) = 80/year
Cost per readmission spell ≈ £3,500 → £280,000/year avoided treatment cost
Plus penalty/non-payment exposure on those spells.
App cost: 2,000 × £60 = £120,000/year

Net ≈ +£160,000/year, before any QALY claim for avoided deterioration.
```

Obhajovať treba efekt 4 percentuálnych bodov: musí pochádzať z kontrolovaného porovnania, lebo miery opakovaných prijatí kolíšu so zložením prípadov a sezónou.

## Súvislosť so softvérovým inžinierstvom

Opakované prijatie je **miera zlyhania zmien** zdravotného systému (pozri [metriky DORA](../metriky-dora/)): práca, ktorá sa „dodala“ a do 30 dní sa vrátila. Analógie siahajú hlboko — znovu otvorené tikety a regresné incidenty svedčia o slabej „kvalite prepustenia“ (slabé overovanie, predčasné uzavretie, chýbajúca dokumentácia na odovzdanie); účtovníctvo v štýle sankcií (platí tím, ktorý opravuje, nie ten, ktorý prijíma) mení správanie; a obe oblasti sa naučili to isté: tlačiť na hrubú priepustnosť (rýchlejšie prepúšťať, rýchlejšie dodávať) bez investície do odovzdávky len mení viditeľné rady na neviditeľné prerábanie. „30-dňová miera znovuotvorenia“ patrí na každú tímovú nástenku, ktorá oslavuje cyklový čas.

## Úskalia

- **Hra s preznačovaním**: opakované prijatia kódované ako pozorovacie pobyty alebo nové diagnózy; auditujte definíciu.
- **Všetky príčiny oproti súvisiacim**: všetky príčiny do 30 dní zahŕňajú aj naozaj nesúvisiace udalosti; sankcie zvyčajne používajú všetky príčiny práve preto, že „súvisiace“ sa dá zmanipulovať.
- **Slepota voči zloženiu prípadov**: nemocnica obsluhujúca chorejšie a chudobnejšie obyvateľstvo má viac opakovaných prijatí z dôvodov, ktoré žiadna aplikácia neopraví — pred porovnávaním upravte o riziko.

## Zdroje

- CMS, Hospital Readmissions Reduction Program. <https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/hospital-readmissions-reduction-program-hrrp>
- NHS Digital, emergency readmissions statistics. <https://digital.nhs.uk/data-and-information/publications/statistical/compendium-emergency-readmissions>
