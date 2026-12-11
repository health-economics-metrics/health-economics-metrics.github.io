# Realizácia prínosov

Riadenie realizácie prínosov (BRM) je disciplína, ktorá určuje, stanovuje východiská, sleduje a *dokladá*, že prínosy sľúbené v obchodnom prípade sa po dodaní skutočne dostavili. V britských verejných investíciách žije vnútri **modelu piatich prípadov** (Five Case Model) z Green Book ministerstva financií; v medicíne je jeho príbuzným dohľad po uvedení na trh.

## Prečo na tom záleží

Obchodné prípady sú sľuby; realizácia prínosov je audit. Hodnotenia veľkých digitálnych programov NHS opakovane našli prognózované prínosy, ktoré sa nikdy nedostavili — a keď prínosy neuvoľňovali hotovosť, pre hospodársky výsledok trustu neurobili nič. Odpoveď Green Book: každý výdavkový prípad musí prejsť **piatimi prípadmi** (strategickým, ekonomickým, komerčným, finančným, manažérskym), pričom realizácia prínosov sa plánuje v manažérskom prípade *pred schválením* — vlastníci menovaní, východiská zachytené, termíny merania stanovené. Bez toho zostane „softvér ušetril 30 minút na sestru“ navždy fikciou dodávateľa.

## Matematika

```
Realization rate = benefits realized / benefits forecast   (per benefit, per period)

Mechanics that make it computable:
  baseline captured BEFORE go-live (else the delta is unmeasurable)
  each benefit: owner, metric, data source, measurement schedule
  forecast adjusted for optimism bias at appraisal (Green Book mandate)
  benefits classed cash / non-cash / qualitative and tracked separately
  (see cash-releasing-vs-non-cash-releasing.md)
```

## Riešený príklad

Obchodný prípad elektronických rozpisov sľuboval ročne: zníženie výdavkov na agentúry o 450 tis. £ (hotovosť), 8 000 hodín vedúcich oddelení (kapacita), lepšie plnenie obsadenosti (kvalitatívne). Dvanásť mesiacov po spustení:

```
Benefit           Forecast    Realized    Rate   Evidence
Agency spend      £450,000    £287,000    64%    ledger vs baseline year
Manager hours     8,000       5,100       64%    time-motion sample
Fill compliance   +10pp       +12pp       120%   rostering system data

Actions from the review (the point of BRM):
agency shortfall traced to two wards never onboarded → onboard them;
forecast model's 30%-optimism error logged → applied to the next case.
```

Realizácia 64 % nie je zlyhanie — je to *poznanie*. Nemerané prípady tvrdia 100 % navždy.

## Súvislosť so softvérovým inžinierstvom

Inžinierske organizácie schvaľujú investície do platforiem na základe prognózovaných prínosov a takmer nikdy ich neauditujú — presne tá patológia, ktorú BRM opravuje. Odľahčený prenos: každý návrh nad určitý prah menuje vlastníkov prínosov, východiskové metriky a termín preskúmania o 6 mesiacov (T+6); miery realizácie sa vracajú do toho, ako veľmi organizácia zrazí ďalšiu prognózu toho tímu (alebo dodávateľa). Je to aj odpoveď na skepsu voči nástrojom AI: [zistenie MIT, že ~95 % pilotov generatívnej AI neukázalo merateľný výnos vo výsledovke](../návratnosť-investície-do-ai/), je výsledok realizácie prínosov — piloty, ktoré výnos *mali*, mali sledovateľné prínosové riadky s vlastníkom. Prognóza → meranie → rekalibrácia je tá istá slučka ako piloty ocenené cez [EVPI](../očakávaná-hodnota-dokonalej-informácie/), spustená v mierke portfólia.

## Úskalia

- **Žiadne východisko pred spustením** — fatálne a neopraviteľné opomenutie.
- **Osirelé prínosy**: bez menovaného vlastníka nikto nezbiera údaje a každé preskúmanie hovorí „v zásade podľa plánu“.
- **Dvojito počítané prínosy medzi programami**, ktoré si nárokujú tú istú uvoľnenú kapacitu — veďte register prínosov naprieč portfóliom.
- **Divadlo realizácie**: meranie ľahkých kvalitatívnych víťazstiev, kým hotovostné riadky zostávajú potichu nepreskúmané.

## Zdroje

- HM Treasury, Green Book and Five Case Model guidance. <https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents>
- Global Digital Exemplar programme evaluation (NHS digital benefits lessons). <https://pmc.ncbi.nlm.nih.gov/articles/PMC8685936/>
