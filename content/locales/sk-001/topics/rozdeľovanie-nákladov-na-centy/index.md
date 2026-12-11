# Rozdeľovanie nákladov na centy

Rozdelenie celkovej sumy peňazí — zdieľaného grantu, účtu za infraštruktúru, čísla dopadu na rozpočet — medzi viacerých príjemcov naivnou percentuálnou aritmetikou bežne vytvára časti, ktoré nedávajú pôvodný súčet. Riešením je rozdeľovanie na centy: celočíselná či desatinná metóda pracujúca v najmenších menových jednotkách (centoch), ktorá zaručuje, že časti dajú *presne* celok, nech sa delí akokoľvek nerovnomerne. Každý softvérový inžinier, ktorý musí rozdelený súčet zladiť na cent — mzdy, vyplácanie grantov, preúčtovanie zdieľaných služieb —, potrebuje tento vzor, nie percentá v pohyblivej rádovej čiarke.

## Prečo na tom záleží

Ide o pomenovaný, základný vzor podnikového softvérového inžinierstva: *Patterns of Enterprise Application Architecture* Martina Fowlera (2002) dokumentuje `Money` a `Allocate` práve preto, že „rozdeľ 100 $ na tri časti“ je úloha, ktorú naivný kód robí zle neustále, a robí ju zle potichu — chyba vyjde najavo, až keď niekto zlaďuje účtovníctvo a zistí, že časti sú o cent pod (alebo nad) súčtom. V zdravotníckej ekonómii a financiách NHS to nie je akademické: súčty dopadu na rozpočet sa delia medzi lokality, roky či riaditeľstvá; zdieľané náklady infraštruktúry a licencií sa rozpočítavajú medzi oddelenia podľa počtu ľudí či podielu na činnosti. Každé z týchto delení musí sedieť presne, lebo finančný riaditeľ, ktorému podajú časti nedávajúce súčet, prestane dôverovať celému modelu.

## Matematika

```
Naive (broken) method:
  part_i = round(total × share_i / Σ shares)     — rounds each part independently

Exact method (largest remainder / "largest remainder allocation"):
  1. base_i = floor(total_minor_units × share_i / Σ shares)   — whole minor units (cents) only
  2. remainder = total_minor_units − Σ base_i                  — leftover cents, always < number of recipients
  3. distribute 1 extra minor unit each to the `remainder` recipients with the
     largest fractional remainder from step 1, until the leftover is exhausted

Result: Σ part_i == total, always, by construction.
```

Presná metóda nikdy nezaokrúhľuje časť izolovane — zaokrúhľuje *celé rozdelenie* ako jednu operáciu, a práve to zaručuje invariant súčtu.

## Riešený príklad

Rozdeľte 100,00 $ na tri rovnaké časti (`shares = [1, 1, 1]`).

Naivná metóda: 100,00 $ ÷ 3 = 33,333… $, samostatné zaokrúhlenie na najbližší cent dá každému príjemcovi 33,33 $. Súčet: 33,33 $ × 3 = 99,99 $ — jeden cent zmizol a žiadny riadok nie je dosť „chybný“, aby sa to dalo zbadať okom.

Presná metóda: `base` = 33,33 $ pre všetkých troch (spolu 9 999 najmenších jednotiek z `floor(10,000 / 3) = 3,333` centov na každého), zostáva zvyšok 1 cent (10 000 − 9 999). Ten jediný zvyšný cent dostane príjemca s najväčším zlomkovým zvyškom z delenia — ktorý konkrétne, je vnútorný detail rozhodovania remízy, na ktorý sa volajúci nemá spoliehať. Dvaja príjemcovia skončia s 33,33 $ a jeden s 33,34 $ a tri časti dajú presne 100,00 $.

Presne túto aritmetiku potrebuje [analýza dopadu na rozpočet](../analýza-dopadu-na-rozpočet/) vždy, keď treba celkové číslo dopadu rozdeliť medzi lokality, kohorty či finančné roky a zladiť ho so zverejneným súčtom — pre sprievodný problém sčítania mnohých takých položiek bez odchýlky pozri [menovo bezpečné zrátavanie nákladov](../menovo-bezpečné-zrátavanie-nákladov/).

## Súvislosť so softvérovým inžinierstvom

Je to doslova „vzor Money“ z architektúry podnikového softvéru — základný, pomenovaný vzor presne pre túto triedu chýb, nie jednorazový trik. Práve z tejto triedy chýb vzišli skutočné zlyhania finančného zlaďovania: percentuálne delenia počítané v `f64`, zaokrúhlené po príjemcoch a nikdy neskontrolované oproti pôvodnému súčtu. Priamo súvisí s modulom [celkových nákladov vlastníctva](../celkové-náklady-vlastníctva/) v tomto repozitári, ktorý dnes sčítava obyčajné náklady v pohyblivej rádovej čiarke naprieč rokmi a možnosťami — rovnaká disciplína presnosti platí vždy, keď treba súčet TCO či dopadu na rozpočet rozpočítať, nie iba zrátať.

## Úskalia

- **Najprv percentá, potom zaokrúhlenie namiesto metódy najväčšieho zvyšku**: rozdeľovanie percentami v pohyblivej rádovej čiarke a samostatné zaokrúhľovanie po príjemcoch, ktoré kumuluje chybu a zriedka dá pôvodný súčet, najmä pri mnohých príjemcoch.
- **Ignorovanie počtu desatinných miest meny**: predpoklad, že každá mena má 2 desatinné miesta — japonský jen má 0, niektoré meny 3 —, ručne písané percentuálne delenie obvykle natvrdo kóduje 2 a pri iných menách potichu zlyhá; rutina presného rozdeľovania číta počet miest z samotnej meny (ISO 4217).
- **Opätovné rozdeľovanie už rozdeleného zvyšku**: spustenie rozdeľovacej rutiny znova na tom, čo zostalo z predošlého rozdelenia, bez kontroly idempotencie, čo môže ten istý cent pripísať tomu istému príjemcovi dvakrát.

## Zdroje

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` and `Allocate` patterns.
- ISO 4217 — currency and funds code standard, which defines each currency's minor-unit exponent.
