# Dopad na čakaciu listinu

Dopad na čakaciu listinu mení ušetrenú klinickú kapacitu na pacientov odstránených z čakacej listiny (alebo ňou prechádzajúcich rýchlejšie). Premena ušetrených hodín na ďalšie ambulantné sloty priamo zmenšuje čakaciu listinu trustu — najhmatateľnejší spôsob, ako zdravotnému systému ukázať, *na čo* je uvoľnená kapacita.

## Prečo na tom záleží

Čakacia listina plánovaných výkonov je určujúcou výzvou NHS po pandémii (jej veľkosť je národná politická metrika) a každý trust proti nej vedie program obnovy plánovanej starostlivosti. Obchodný prípad, ktorý hovorí „ušetrí 2 000 hodín sestier“, je abstraktný; prípad „vytvorí 4 000 ďalších termínov, ošetrí 3 800 čakajúcich pacientov a skráti listinu špecializácie o 9 %“ je príbeh, ktorý môže prevádzkový riaditeľ priniesť predstavenstvu. Dopad na čakaciu listinu je prirodzená *zúčtovacia jednotka* pre [kapacitu neuvoľňujúcu hotovosť](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/).

## Matematika

```
Extra slots        = hours released / slot duration × utilization
Patients seen      = extra slots × (1 − DNA rate)
List reduction     = patients seen − induced new demand
Waiting-time gain  = queueing improvement from higher service rate
                     (for stable queues, cutting the backlog N by ΔN at
                     service rate μ pulls everyone forward ~ΔN/μ)
```

Zdravotná hodnota kratšieho čakania: pacienti strávia menej týždňov v stave s nižším úžitkom pred liečbou — aritmetika QALY v [od odporučenia po liečbu](../od-odporučenia-po-liečbu/).

## Riešený príklad

Softvér ambientnej dokumentácie ušetrí každej z 20 sestier v ambulancii 45 min/deň. Za 250 dní: 20 × 0,75 × 250 = 3 750 hodín/rok.

```
Slots (30 min, 85% usable) = 3,750 / 0.5 × 0.85 = 6,375 slots
Patients seen (7% DNA)     = 6,375 × 0.93       ≈ 5,929/year
```

Pre špecializáciu s 12 000 pacientmi na listine a 24 000 termínmi/rok kapacity zodpovedajúcej dopytu skráti ~5 900 ďalších termínov priemerné čakanie zhruba o štvrtinu — a trust sa bez náboru výrazne priblíži k 18-týždňovému štandardu. Pri hodnote ~160 £ za návštevu v schéme má táto činnosť hodnotu ~949 000 £/rok (pozri [národný sadzobník a jednotkové náklady](../národný-sadzobník-a-jednotkové-náklady/)) — no najprv predložte rámovanie cez *čakaciu listinu*; podľa neho sa systém riadi.

## Súvislosť so softvérovým inžinierstvom

Čakacia listina je backlog a ekonomika jeho znižovania sa prenáša oboma smermi. Zo zdravia do softvéru: zníženie backlogu oceňujte podľa toho, ako dlho čakajú na hodnotu *používatelia*, nie podľa počtu uzavretých položiek ([náklady oneskorenia](../náklady-oneskorenia/) na položku v rade). Zo softvéru do zdravia: Littlov zákon hovorí, že listina sa zmenší len vtedy, keď rýchlosť obsluhy prevýši rýchlosť príchodov — kapacitné zisky pohltené rastúcimi odporúčaniami nechávajú čakanie bez zmeny, preto modelujte aj príchody. A v oboch oblastiach prioritizujte podľa hodnoty váženej závažnosťou (klinické kategórie naliehavosti ↔ [modifikátory závažnosti](../deficit-qaly-a-modifikátory-závažnosti/)), nie podľa poradia príchodu.

## Úskalia

- **Sloty ≠ pacienti**: zabudnutie na mieru DNA a nepoužiteľné zlomky uvoľneného času.
- **Vyvolaný dopyt**: viditeľná dodatočná kapacita priťahuje odporúčania; čistý dopad na listinu je menší než hrubý.
- **Nárokovanie hotovosti**: dopad na čakaciu listinu je kapacitná hodnota; hotovostné tvrdenie (odvrátené zadávanie práce z backlogu von) je iný riadok — pozri [odvrátiteľné náklady outsourcingu](../odvrátiteľné-náklady-outsourcingu/).

## Zdroje

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
