# Počet potrebných skrínovaných (NNS)

NNS je počet ľudí, ktorí musia byť preskrínovaní — nie iba liečení —, aby sa za určené obdobie sledovania zabránilo **jednému** nepriaznivému výsledku, pri danom východiskovom riziku populácie a relatívnom znížení rizika, ktoré včasné zistenie a liečba dosahujú. Je to obdoba NNT na úrovni skríningového programu: NNT sa pýta, koľkí musia byť *liečení*, aby sa zabránilo jednému výsledku; NNS sa pýta, koľkí musia prejsť celou cestou *skrínuj a potom lieč*, aby sa tam došlo.

## Prečo na tom záleží

Rembold zaviedol NNS v roku 1998 práve preto, aby sa skríningové programy dali porovnávať na rovnakom základe ako liečby, lebo hlavné číslo relatívneho zníženia rizika skríningového testu skrýva dve veci, ktoré pri liečbe skryté nie sú: východiskové riziko populácie skutočne pozvanej na skríning a skutočnosť, že náklady testu a záťaž falošných pozitivít znášajú všetci skrínovaní, nielen menšina, ktorá z neho napokon profituje. Brána nákladovej efektívnosti Národného skríningového výboru Spojeného kráľovstva (pozri [ekonomiku skríningu](../ekonomika-skríningu/)) stojí presne na tomto rozlíšení — skríningový program s pôsobivým relatívnym znížením rizika v populácii s nízkym východiskovým rizikom môže mať stále NNS v tisícoch, a vtedy sa skutočnou otázkou stávajú programové náklady na jeden odvrátený výsledok.

## Matematika

```
NNS = 1 / (baseline_risk × relative_risk_reduction)

baseline_risk           = probability of the outcome in the screened
                           population over the follow-up period (0–1)
relative_risk_reduction = proportional risk reduction achieved by
                           screening-enabled early treatment (0–1)

Program cost per outcome prevented = NNS × cost_per_screen
```

Porovnajte priamo s [NNT](../počet-potrebných-liečených/): NNS stláča účinnosť celého lievika skríning → diagnóza → liečba do jedného čísla, kým NNT už predpokladá, že pacient je diagnostikovaný a začína liečbu.

## Riešený príklad

Cieľová populácia skríningového programu má počas sledovaného obdobia štúdie 2 % východiskové riziko udalosti (`baseline_risk = 0.02`) a včasné zistenie dosahuje 25 % relatívne zníženie rizika (`relative_risk_reduction = 0.25`):

```
NNS = 1 / (0.02 × 0.25) = 1 / 0.005 = 200

200 people must be screened to prevent one outcome.

At £50 per screen:
Programme cost per outcome prevented = 200 × £50 = £10,000
```

Práve toto číslo 10 000 £ treba vážiť oproti nákladom samotného výsledku a QALY, ktoré by stál — to isté porovnanie, aké pre preventívne programy vo všeobecnosti robí [ekonomika prevencie](../ekonomika-prevencie/).

## Súvislosť so softvérovým inžinierstvom

NNS je „koľko používateľov, udalostí alebo požiadaviek musí prejsť detekčným či triážnym tokom, aby sa zachytil jeden skutočný pozitívny prípad, na ktorý sa oplatí reagovať“ — priamo relevantné pre monitorovacie a triážne systémy založené na upozorneniach, kde cieľový stav s nízkou prevalenciou nafukuje NNS tak, ako rúca pozitívnu prediktívnu hodnotu (pozri [ekonomiku skríningu](../ekonomika-skríningu/) a [klinické hodnotenie AI](../klinické-hodnotenie-ai/)). Monitorovacie pravidlo, ktoré musí spracovať 200 udalostí na jeden skutočný záchyt, sa oplatí prevádzkovať len vtedy, ak má záchyt hodnotu aspoň 200-násobku nákladov triáže jednej udalosti — rovnaká aritmetika ako v zdravotníckom riešenom príklade vyššie.

## Úskalia

- **Ignorovanie závislosti od východiskového rizika**: ten istý skríningový test či program má veľmi odlišné NNS — a nákladovú efektívnosť — vo vysokorizikovej a v nízkorizikovej populácii. Nikdy necitujte NNS bez uvedenia populácie, pre ktorú bolo vypočítané.
- **Počítanie nesprávneho menovateľa**: NNS počíta ľudí *skrínovaných*, nie tých s pozitívnym testom či začínajúcich liečbu — už v sebe zahŕňa účinnosť celého lievika, preto sa nikdy nemá porovnávať s metrikou počítanou len na pozitívnych.
- **Porovnávanie medzi obdobiami sledovania**: kratšie sledovanie vo všeobecnosti NNS nafukuje, lebo v okne sa pozoruje menej udalostí. Čísla NNS sú porovnateľné len vtedy, keď sú vypočítané za rovnako dlhé sledovanie.

## Zdroje

- Rembold CM. "Number needed to screen: development of a statistic for disease screening." BMJ. 1998;317(7154):307-12.
