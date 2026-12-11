# Menovo bezpečné zrátavanie nákladov

Sčítavanie mnohých peňažných položiek — mesačných faktúr, nákladov po lokalitách, viacročných čísel dopadu na rozpočet — obyčajnými binárnymi číslami s pohyblivou rádovou čiarkou (`f64`) kumuluje drobné chyby reprezentácie, lebo väčšina desatinných zlomkov (napríklad 1 234,56 $) sa v binárnej pohyblivej čiarke nedá vyjadriť presne. Každá jednotlivá chyba je nepatrná, ale veľký model sčítavajúci stovky či tisíce položiek za viac rokov sa môže odchýliť o zlomky centa — a odchýlka závisí od *poradia* sčítaní, takže nie je reprodukovateľná. Menové zrátanie v presnej desatinnej (alebo celočíselnej v najmenších jednotkách) aritmetike sčítava presne, tak ako musia sedieť na cent účtovné systémy a podvojné účtovníctvo.

## Prečo na tom záleží

Ide o dobre zdokumentovanú, základnú triedu softvérových chýb: Goldbergov článok z roku 1991 v ACM Computing Surveys „What Every Computer Scientist Should Know About Floating-Point Arithmetic“ je štandardnou referenciou na to, prečo binárna pohyblivá čiarka nedokáže väčšinu desatinných peňažných hodnôt vyjadriť presne a prečo ich sčítavanie chybu kumuluje. Modely zdravotníckej ekonómie a financií NHS bežne sčítavajú mnoho rokov a nákladových kategórií — [celkové náklady vlastníctva](../celkové-náklady-vlastníctva/) aj [analýza dopadu na rozpočet](../analýza-dopadu-na-rozpočet/) agregujú veľké počty nákladových položiek `f64` za viacročné horizonty. Keď model musí sedieť na cent — audit, ktorý súčet prepočíta ručne, musí dostať *identické* číslo —, samotná aritmetika musí byť presná desatinná, nie s pohyblivou čiarkou.

## Matematika

```
Naive rollup:              total = Σ f64(line_item_i)         — order-dependent drift
Currency-safe rollup:      total = Σ Decimal(line_item_i)      — exact, reproducible

Applying a percentage adjustment (e.g. a contingency buffer):
  adjusted = total × multiplier                — exact Decimal result, may carry
                                                  more decimal places than the
                                                  currency's minor-unit exponent
  rounded  = round(adjusted, currency_exponent, rounding_rule)  — the rounding rule
                                                  (half-up vs half-even/banker's
                                                  rounding) must be stated explicitly
```

Všimnite si dvojkrokovú disciplínu: násobenie presnej sumy `Decimal` násobiteľom môže dať viac desatinných miest, než mena naozaj používa (napríklad tri desatinné miesta zo sumy na dve miesta krát násobiteľ na dve miesta) — táto medzipresnosť sa *nezaokrúhli* sama; až výslovný krok zaokrúhlenia s uvedeným pravidlom ju zníži na skutočný počet miest meny.

## Riešený príklad

Dvanásť rovnakých mesačných faktúr po 1 234,56 $, sčítaných v presnej desatinnej aritmetike: 1 234,56 $ × 12 = **14 814,72 $**, presne. Porovnajte s dvanásťnásobným sčítaním literálu `f64` `1234.56` v dvojitej presnosti IEEE-754, ktoré sa môže odchýliť o zlomky centa v závislosti od poradia sčítania — skutočná, zdokumentovaná trieda chýb, nie problém modelu postaveného na presnej desatinnej aritmetike `Money`.

Teraz na súčet 14 814,72 $ uplatnite štandardnú rozpočtovú rezervu 5 % (násobiteľ 1,05×): 14 814,72 $ × 1,05 = 15 555,456 $ — tri desatinné miesta, lebo násobenie je presné a na dve miesta meny sa samo nezaokrúhli. Výslovné zaokrúhlenie na 2 miesta bankovým zaokrúhľovaním (na párne) dá presne **15 555,46 $**.

## Súvislosť so softvérovým inžinierstvom

Toto je priame, základné poučenie za vetou „finančný softvér používa `Decimal`, nie `float`“ — výslovne súvisí s modulmi [celkových nákladov vlastníctva](../celkové-náklady-vlastníctva/) a [analýzy dopadu na rozpočet](../analýza-dopadu-na-rozpočet/) v tomto repozitári, ktoré dnes oba sčítavajú obyčajné náklady v pohyblivej čiarke; argument správnosti tu nevyžaduje tie modely okamžite migrovať, ale presne hovorí, *kedy* systém musí sedieť na cent, a preto nesmie pre peňažnú aritmetiku používať binárnu pohyblivú čiarku. Pozri aj [rozdeľovanie nákladov na centy](../rozdeľovanie-nákladov-na-centy/) pre sprievodný problém delenia (nie sčítania) súčtov bez straty centov.

## Úskalia

- **Prevod na `float` uprostred reťazca**: vytiahnutie peňažnej hodnoty do čísla s pohyblivou čiarkou v polovici výpočtu (niektoré knižnice `Money` túto prevodnú metódu dokonca nazývajú slovom ako „lossy“ na výslovné varovanie) potichu zahodí záruku presnosti pre všetky ďalšie výpočty.
- **„Presná desatinná aritmetika je príliš pomalá“**: jej odmietnutie ako zbytočnej réžie, keď pri finančnom výkazníctve záleží na správnosti a auditovateľnosti, nie na surovej priepustnosti.
- **Uplatnenie percenta rezervy bez uvedenia pravidla zaokrúhľovania**: zaokrúhľovanie polovice nahor oproti na párne (bankové) môže zmeniť posledný cent; samotná konvencia zaokrúhľovania musí byť uvedená a auditovateľná voľba — pozri [analýzu nákladov a prínosov](../analýza-nákladov-a-prínosov/) pre pokyny Green Book britského ministerstva financií o rezervách a úpravách o optimistické skreslenie, teda presne ten druh čísel, na ktoré sa tento krok zaokrúhlenia uplatňuje.

## Zdroje

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` pattern.
- Goldberg D. "What Every Computer Scientist Should Know About Floating-Point Arithmetic." ACM Computing Surveys, 1991.
- HM Treasury, The Green Book — optimism-bias and contingency guidance for budget-impact modelling. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
