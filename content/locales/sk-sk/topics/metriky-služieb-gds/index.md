# Metriky služieb GDS

Servisný manuál britskej Government Digital Service (GDS) predpisuje pre každú vládnu digitálnu službu štyri KPI: **náklady na transakciu, spokojnosť používateľov, mieru dokončenia a digitálne využívanie**. Spolu tvoria minimálnu ekonomiku verejnej digitálnej služby — a šablónu, ktorú preberajú digitálne služby NHS.

## Prečo na tom záleží

Metriky GDS nesú obchodný prípad presunu kanálov, ktorý financoval desaťročie digitalizácie verejnej správy: správa Digital Efficiency Report zistila, že digitálne transakcie sú ~20× lacnejšie než telefonické a ~50× lacnejšie než osobné (údaje samospráv: web 0,15 £, telefón 2,83 £, osobne 8,62 £). Úspory sa však dostavia len vtedy, keď ľudia digitálnu cestu *dokončia* (miera dokončenia) *namiesto* drahého kanála (využívanie) — tie štyri KPI sú jeden ekonomický model, nie štyri panely.

## Matematika

```
Cost per transaction = total service cost / completed transactions
Completion rate      = completed / started transactions × 100
Digital take-up      = digital transactions / all-channel transactions × 100
User satisfaction    = % satisfied+very satisfied (5-point, in-service survey)

Channel-shift saving = volume × take-up shift × (cost_old_channel − cost_digital)
… minus failure demand: (1 − completion rate) × fallback channel cost
```

## Riešený príklad

Služba NHS na správu termínov: 2 milióny transakcií/rok, dnes 70 % telefón (3,20 £/hovor) / 30 % digitálne (0,25 £). Prepracovanie zdvihne digitálne využívanie na 55 % a dokončenie z 84 % na 93 %:

```
Take-up shift saving = 2M × 0.25 × (3.20 − 0.25) = £1,475,000/year

Failure-demand saving: failed digital journeys fall back to phone
  before: 2M × 0.30 × 0.16 × £3.20 = £307,200
  after:  2M × 0.55 × 0.07 × £3.20 = £246,400
  net £60,800/year — completion improvements protect the take-up gains

Satisfaction is the leading indicator: dissatisfied users revert to phone,
so a satisfaction drop forecasts take-up decay before it appears.
```

## Súvislosť so softvérovým inžinierstvom

Tieto štyri KPI sú produkčným príkladom [tabuľky nákladov a dôsledkov](../analýza-nákladov-a-dôsledkov/): jedna nákladová metrika, tri výsledkové, nikdy nezliate do skóre. Prevádzkové poučenia pre produktových inžinierov: **miera dokončenia je problém inštrumentácie lievika** (každé miesto opustenia sa dá nájsť a opraviť); **náklady na transakciu sú [jednotková ekonomika cloudu](../jednotková-ekonomika-cloudu/)** plus náklady kanálov s pomocou personálu; **využívanie je prezlečená metrika rovnosti** — používatelia, ktorí kanál zmeniť nemôžu či nechcú, sú neúmerne často starší, so zdravotným postihnutím a z chudobných pomerov, preto agresívne rušenie kanálov mení „úspory“ na ujmu v prístupe (pozri [dosah a rovnosť](../dosah-a-rovnosť/)). Samotné zverejňovanie KPI (GOV.UK to robí po službách) je mechanizmom: transparentnosť disciplinuje prognózy tak, ako audity [realizácie prínosov](../realizácia-prínosov/).

## Úskalia

- **Využívanie z donútenia**: zrušenie telefónnej linky zdvihne využívanie a presunie dopyt zo zlyhaní na personál v prvej línii; merajte náklady celého systému.
- **Dokončenie merané od 2. stránky**: začať lievik až za bodom odpadu mieru prikrášľuje.
- **Náklady na transakciu bez podpory asistovanej digitalizácie** a bez riešenia dopytu zo zlyhaní.
- **Prieskumy spokojnosti len po úspešnom dokončení** — nespokojní sa k prieskumu väčšinou nikdy nedostanú.

## Zdroje

- GOV.UK Service Manual, measuring success / mandatory KPIs. <https://www.gov.uk/service-manual/measuring-success/data-you-must-publish>
- Digital Efficiency Report. <https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report>
