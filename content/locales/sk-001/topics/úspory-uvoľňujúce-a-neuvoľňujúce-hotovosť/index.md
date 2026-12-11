# Úspory uvoľňujúce a neuvoľňujúce hotovosť

Úspory uvoľňujúce hotovosť znižujú skutočné výdavky — rozpočtová položka sa zmenší. Úspory neuvoľňujúce hotovosť uvoľnia čas alebo kapacitu, ktorá sa *znova použije*, nie odloží do banky. Finanční riaditelia zdravotných systémov ich pokladajú za dva odlišné druhy a mali by ste aj vy.

## Prečo na tom záleží

Je to najostrejší test poctivosti, akým prechádza každý digitálny obchodný prípad v národnej zdravotnej službe. Rámce prínosov NHS výslovne zaraďujú každý deklarovaný prínos medzi uvoľňujúce hotovosť, neuvoľňujúce hotovosť alebo kvalitatívne. Väčšina „úspor“ digitálneho zdravotníctva — minúty lekárov ušetrené na pacienta, rýchlejšia dokumentácia — hotovosť neuvoľňuje: sú cenné, ale neznižujú deficit. Finančný riaditeľ trustu s medzerou vo financovaní môže míňať iba hotovosť. Pozri aj [tvrdé úspory uvoľňujúce hotovosť](../tvrdé-úspory-uvoľňujúce-hotovosť/).

## Matematika

```
Cash-releasing saving   = budget line before − budget line after
                          (must be extractable: a cancelled contract, closed ward,
                           reduced agency spend, avoided purchase)

Non-cash-releasing value = time released × unit cost of that time
                          (valued at opportunity cost; the money is NOT extractable)
```

Tá istá fyzická udalosť (ušetrená hodina) spadne do jednej či druhej kategórie podľa toho, čo sa stane potom:

```
hour saved → overtime/agency shift cancelled        → cash-releasing
hour saved → clinician sees one more waiting patient → non-cash-releasing (capacity)
hour saved → absorbed into slack, nothing changes    → no benefit at all
```

## Riešený príklad

Softvér ušetrí každej zo 100 sestier 30 minút za zmenu. To je 100 × 0,5 × 5 zmien/týždeň × 46 týždňov ≈ 11 500 hodín/rok. Pri nákladoch zamestnávateľa Band 5 asi 25 £/hodinu je lákavý nadpisový údaj 287 500 £/rok.

Poctivé rozdelenie:

- 20 % času padne tam, kde oddelenia dnes platia prémie bankových či agentúrnych pracovníkov za pokrytie presahov dokumentácie: 2 300 hodín × 35 £ agentúrna sadzba = **80 500 £ uvoľnenej hotovosti** (zmeny, ktoré sa naozaj neobjednajú).
- 60 % sa presunie k priamej starostlivosti o pacientov: 6 900 hodín × 25 £ = **172 500 £ kapacity neuvoľňujúcej hotovosť** — skutočná hodnota, vykazovaná osobitne, nikdy nie nazývaná „úspory“.
- 20 % sa rozplynie v prestávkach a prerušeniach: **0 £**. Nárokovať si ich by bola fikcia.

Obchodný prípad, ktorý predkladá 80,5 tis. £ hotovosti + 172,5 tis. £ kapacity, je dôveryhodný. Ten, ktorý predkladá 287,5 tis. £ „úspor“, odmietne prvý účtovník, ktorý ho prečíta.

## Súvislosť so softvérovým inžinierstvom

Rovnaká logika riadi návratnosť AI asistentov programovania: „30 minút na vývojára denne“ je kapacita neuvoľňujúca hotovosť, pokiaľ sa skutočne neznížia počty ľudí, výdavky na dodávateľov alebo náklady na cloud. Kategórie vykazujte osobitne:

- Uvoľňujúce hotovosť: zrušené zmluvy s externistami, vyradené licencie nástrojov, nižšie výdavky na cloud.
- Kapacita: funkcie dodané skôr (hodnota cez [náklady oneskorenia](../náklady-oneskorenia/)), zmenšený backlog.
- Nič: ušetrené minúty, ktoré sa rozdrobia na prepínanie kontextu.

Sledujte aj to, *kam uvoľnený čas naozaj šiel* — realizácia prínosov ([benefits-realization.md](../realizácia-prínosov/)) existuje preto, že deklarované zisky kapacity sa pri audite často vyparia.

## Úskalia

- **Vynásobenie minút platom a nazvanie toho úsporami** — kanonický hriech.
- **Oceňovanie uvoľneného času priemernými zaťaženými nákladmi**, keď hraničné využitie toho času má malú hodnotu — pozri [hraničné a priemerné náklady](../hraničné-a-priemerné-náklady/).
- **Dvojité počítanie tej istej hodiny**: ako hotovosť (zmena sa neobsadí) aj ako kapacita (viac ošetrených pacientov).

## Zdroje

- NHS Digital connectivity business case guidance, economic case (benefit categories). <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
