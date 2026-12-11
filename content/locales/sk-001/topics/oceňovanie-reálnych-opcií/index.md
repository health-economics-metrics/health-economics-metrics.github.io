# Oceňovanie reálnych opcií

Oceňovanie reálnych opcií uplatňuje logiku oceňovania finančných opcií na reálne (nefinančné) investičné rozhodnutia — konkrétne na *možnosť neskôr rozšíriť* projekt, ak uspeje, bez povinnosti to urobiť. Zjednodušený jednoperiodový binomický model (Cox, Ross, Rubinstein, 1979) túto flexibilitu oceňuje priamo a mení „spustíme niečo malé a uvidíme“ z tušenia na číslo zahrnuté v cene.

## Prečo na tom záleží

Statický výpočet NPV oceňuje projekt ako stávku všetko-alebo-nič: financujte ho alebo nie, v dnešnom rozsahu, navždy. Skutočné projekty — najmä postupné zavádzanie digitálneho zdravotníctva — sa tak sázajú zriedka: zdravotný systém môže financovať malý pilot, sledovať, čo sa stane, a viac peňazí vložiť len vtedy, keď to funguje. Táto flexibilita má reálnu hodnotu a jej ignorovanie systematicky podhodnocuje postupné investície v porovnaní s jednorazovými, čo je presne naopak pre obstarávanie, ktoré odmeňuje bezpečnejšie vyzerajúci postupný návrh. Oceňovanie reálnych opcií oceňuje samotnú flexibilitu, takže postupný návrh možno porovnať férovo s alternatívou plného záväzku namiesto toho, aby bol trestaný za to, že na naivnom riadku NPV vyzerá menší.

## Matematika

```
Risk-neutral probability of the "up" state:
  p = ((1 + risk_free_rate) − down_factor) / (up_factor − down_factor)

Expansion payoff in each state (floored at zero — expanding is optional):
  payoff_up   = max(project_value × up_factor   − expansion_cost, 0)
  payoff_down = max(project_value × down_factor − expansion_cost, 0)

Option value (discounted expected payoff):
  option_value = (p × payoff_up + (1 − p) × payoff_down) / (1 + risk_free_rate)

Expanded NPV = static_npv + option_value
```

Hodnota projektu do ďalšieho bodu rozhodnutia buď stúpne (`up_factor`), alebo klesne (`down_factor`). Rozšírenie sa uplatní len vtedy, keď je v danom stave ziskové — spodná hranica výnosu na nule je to, čo z toho robí skutočnú *opciu*, a nie povinnosť. Pre ocenenie možnosti najprv zbierať informácie namiesto možnosti neskôr rozšíriť pozri [očakávanú hodnotu dokonalej informácie](../očakávaná-hodnota-dokonalej-informácie/). Pre náklady čakania na toto rozhodnutie pozri [náklady oneskorenia](../náklady-oneskorenia/).

## Riešený príklad

Pilot digitálnej služby s `project_value = £1,000,000`, s možným rastom na 1,5-násobok alebo poklesom na 0,5-násobok do ďalšieho bodu rozhodnutia, bezrizikovou sadzbou 8 % a nákladmi na rozšírenie 600 000 £:

```
p = (1.08 − 0.5) / (1.5 − 0.5) = 0.58

payoff_up   = max(1,000,000 × 1.5 − 600,000, 0) =  900,000
payoff_down = max(1,000,000 × 0.5 − 600,000, 0) = max(−100,000, 0) = 0

The floor matters: the option would NOT be exercised if the market
disappoints — the £600,000 expansion cost exceeds the £500,000 the
project would be worth in the down state.

option_value = (0.58 × 900,000 + 0.42 × 0) / 1.08
             = 522,000 / 1.08
             ≈ £483,333.33
```

Pripočítaním hodnoty opcie k statickej NPV 200 000 £ vychádza rozšírená NPV = 200 000 + 483 333,33 ≈ **683 333,33 £**. Vykázať iba statickú NPV 200 000 £ bez hodnoty opcie by podhodnotilo skutočnú hodnotu postupného projektu viac než dvojnásobne.

## Súvislosť so softvérovým inžinierstvom

Toto je formálna verzia „vydajte teraz minimálnu verziu a nechajte si možnosť investovať viac, ak sa chytí“ — priamo relevantné pre postupné zavádzanie digitálneho zdravotníckeho produktu, štrukturálne paralelné s [nákladmi oneskorenia](../náklady-oneskorenia/) a so zoraďovaním pri neistote v [WSJF/CD3](../wsjf-a-cd3/) a doplnkové k [očakávanej hodnote dokonalej informácie](../očakávaná-hodnota-dokonalej-informácie/) a [očakávanej hodnote výberovej informácie](../očakávaná-hodnota-výberovej-informácie/) — všetky tri oceňujú flexibilitu alebo informáciu pri neistote z rôznych uhlov.

## Úskalia

- **Preberanie rizikovo neutrálneho oceňovania bez predpokladu obchodovateľného aktíva, o ktorý sa opiera**: modely reálnych opcií preberajú rizikovo neutrálnu pravdepodobnosť z oceňovania finančných opcií, ktoré predpokladá, že podkladová hodnota je *obchodované* aktívum — pri skutočne neobchodovanom reálnom projekte je to modelovacia pohodlnosť, nie doslovný trhový fakt.
- **Považovanie `up_factor`/`down_factor` za voľné parametre**: binomické vstupy rastu a poklesu sú samy predpoklady vyžadujúce zdôvodnenie, nie voľné parametre vybrané na dosiahnutie želanej odpovede.
- **Vykazovanie iba hodnoty opcie**: hodnota reálnej opcie sa *pripočítava* k statickej NPV samostatného projektu — častou chybou je vykázať len hodnotu opcie a vynechať základný prípad, čo prípad nadhodnotí, ak je statická NPV záporná, a podhodnotí (ako v príklade vyššie), keď sa statická NPV vynechá úplne.

## Zdroje

- Cox JC, Ross SA, Rubinstein M. "Option pricing: a simplified approach." J Financ Econ. 1979;7(3):229-63.
- Trigeorgis L. *Real Options: Managerial Flexibility and Strategy in Resource Allocation*. MIT Press. 1996.
- Driffield T, Smith PC. "A real options approach to watchful waiting: theory and an illustration." Med Decis Making. 2007;27(2):178-88 — ties real options directly to a health-economics decision context. <https://pubmed.ncbi.nlm.nih.gov/17395932/>
