# Optimalizácia následných zdrojov

Ušetrenie hodiny seniornému zdravotníkovi — všeobecnému lekárovi, staršiemu rezidentovi, konziliárovi — často zabráni oneskoreniam na úzkom hrdle celému multidisciplinárnemu tímu (MDT) sestier, administratívnych pracovníkov a terapeutov, ktorí čakajú na klinické schválenia. Hodnota odblokovania úzkeho hrdla je priepustnosť všetkých, ktorí sú za ním.

## Prečo na tom záleží

Zdravotná starostlivosť beží na reťazcoch schvaľovania: prepustenia čakajú na podpis konziliára, liečebné plány na posúdenie MDT, odporúčania na triáž. Keď sa schvaľujúca rola omešká, nákladom nie je hodina jedného človeka — ale nečinný alebo zablokovaný čas všetkých závislých rolí plus čas pacienta v neistote (ďalšie [lôžkodni](../ušetrené-lôžkodni/), dlhšie [čakania RTT](../od-odporučenia-po-liečbu/)). Toto je teória obmedzení uplatnená na klinické trasy: hodina ušetrená *na obmedzení* má hodnotu hraničnej priepustnosti celého systému; hodina ušetrená inde má hodnotu oveľa menšiu.

## Matematika

```
Value of unblocking = Σ over downstream roles (blocked hours released × unit cost)
                    + pathway throughput gain × value per pathway completion

Contrast: value of the same hour saved at a non-gating role ≈ that role's
capacity value alone (see practitioner-time.md).
```

Obmedzenie nájdite empiricky: kde práca stojí v rade najdlhšie? Do koho schránky sa vracajú príčiny meškaní?

## Riešený príklad

Prepustenia na oddelení vyžadujú každé ráno posúdenie konziliára. Ten strávi 90 min/deň zbieraním informácií roztrúsených po systémoch; posúdenia sa končia o 14:00 a 6 prepustení/deň sa dokončí na ten deň príliš neskoro — každé stojí odvrátiteľný lôžkodeň.

Prehľadový panel prepúšťacej správy (laboratóriá, lieky, príznaky v jednom pohľade) skráti zostavovanie na 20 minút; posúdenia sa končia o 11:30:

```
Bed days avoided     = 4 of the 6 late discharges × 365 ≈ 1,460 bed days/year
Downstream unblocking: 2 discharge coordinators + pharmacy + transport
                       previously idle-then-crunched each afternoon —
                       ~3 staff-hours/day of blocked time released ≈ 1,100 hrs/yr
```

Vlastných 70 minút konziliára je *najmenšou* časťou hodnoty — v tom je zmysel metriky. Lôžkodni oceňte podľa mechanizmu (pozri [ušetrené lôžkodni](../ušetrené-lôžkodni/)) a hodiny personálu ako kapacitu.

## Súvislosť so softvérovým inžinierstvom

Toto je code review, schvaľovanie architektúry a schránka staff inžiniera. Keď päť inžinierov deň čaká na jediného človeka, ktorý môže schváliť návrh, nákladom je päť inžinierskych dní plus deň [nákladov oneskorenia](../náklady-oneskorenia/) samotnej práce — nie jedna hodina recenzenta. Nástroje, ktoré stláčajú úlohu schvaľujúcej roly (lepší kontext revízie, automatické predbežné kontroly, panely zostavujúce, čo schvaľovateľ potrebuje), kupujú priepustnosť systému, nie individuálne pohodlie. Merajte čas prevzatia a čakania na obmedzení (pozri [metriky toku](../metriky-toku/)) — to je softvérový ekvivalent nemocničného zrázu o 14:00.

## Úskalia

- **Optimalizácia neobmedzenia**: krásne nástroje pre rolu, za ktorou nič nestojí v rade, prinášajú takmer nulovú hodnotu pre systém.
- **Presun obmedzenia**: odblokujte konziliára a obmedzenie sa presunie (do lekárne, na prepravu) — modelujte *nasledujúce* obmedzenie skôr, než si nárokujete plný zisk priepustnosti.
- **Počítanie následných hodín ako hotovosti**: uvoľnený zablokovaný čas je kapacita, na ktorú sa vzťahuje obvyklý [test presunu](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/).

## Zdroje

- Goldratt EM, *The Goal* (theory of constraints).
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
