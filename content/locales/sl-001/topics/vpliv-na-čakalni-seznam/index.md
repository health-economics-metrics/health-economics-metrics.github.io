# Vpliv na čakalni seznam

Vpliv na čakalni seznam pretvori prihranjeno klinično zmogljivost v bolnike, odstranjene s čakalnega seznama (ali hitreje obravnavane). Pretvorba prihranjenih ur v dodatne ambulantne termine neposredno skrajša čakalni seznam zavoda — najbolj otipljiv način, da zdravstvenemu sistemu pokažete, *čemu* služi sproščena zmogljivost.

## Zakaj je to pomembno

Čakalni seznam za elektivne posege je določujoči izziv NHS po pandemiji (njegova velikost je nacionalna politična metrika) in vsak zavod ima program okrevanja elektivne oskrbe. Poslovna utemeljitev, ki pravi „prihrani 2.000 sestrskih ur“, je abstraktna; tista, ki pravi „ustvari 4.000 dodatnih terminov, obravnava 3.800 čakajočih bolnikov in skrajša seznam specialnosti za 9 %“, je zgodba, ki jo lahko operativni direktor nese svoji upravi. Vpliv na čakalni seznam je naravna *obračunska enota* za [zmogljivost, ki ne sprošča denarja](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/).

## Matematika

```
Extra slots        = hours released / slot duration × utilization
Patients seen      = extra slots × (1 − DNA rate)
List reduction     = patients seen − induced new demand
Waiting-time gain  = queueing improvement from higher service rate
                     (for stable queues, cutting the backlog N by ΔN at
                     service rate μ pulls everyone forward ~ΔN/μ)
```

Zdravstvena vrednost krajšega čakanja: bolniki manj tednov preživijo v stanju z nižjo koristnostjo pred zdravljenjem — aritmetika QALY pri [od napotitve do zdravljenja](../od-napotitve-do-zdravljenja/).

## Praktični primer

Programska oprema za samodejno dokumentiranje vsaki od 20 ambulantnih sester prihrani 45 minut/dan. V 250 dneh: 20 × 0,75 × 250 = 3.750 ur/leto.

```
Slots (30 min, 85% usable) = 3,750 / 0.5 × 0.85 = 6,375 slots
Patients seen (7% DNA)     = 6,375 × 0.93       ≈ 5,929/year
```

Za specialnost s seznamom 12.000 bolnikov in 24.000 termini/leto zmogljivosti, usklajene s povpraševanjem, ~5.900 dodatnih terminov skrajša povprečno čakanje za približno četrtino — zavod se brez zaposlovanja bistveno približa 18-tedenskemu standardu. Pri ~160 £ vrednosti sheme na obisk je dejavnost vredna ~949.000 £/leto (glejte [nacionalno tarifo in stroške na enoto](../nacionalna-tarifa-in-stroški-na-enoto/)) — a najprej predstavite okvir *čakalnega seznama*; po njem se sistem upravlja.

## Povezava s programskim inženirstvom

Čakalni seznam je zaostanek in ekonomika njegovega zmanjševanja se prenaša v obe smeri. Od zdravja k programski opremi: zmanjšanje zaostanka vrednotite po tem, kako dolgo na vrednost čakajo *uporabniki*, ne po številu zaprtih postavk ([stroški zamude](../stroški-zamude/) na postavko v vrsti). Od programske opreme k zdravju: Littlov zakon pravi, da se seznam skrajša le, če hitrost obdelave presega hitrost prihodov — prirastki zmogljivosti, ki jih posrkajo vse številnejše napotitve, čakanja ne spremenijo, zato modelirajte tudi prihode. Na obeh področjih pa prioritete določajte po vrednosti, uteženi po resnosti (kategorije klinične nujnosti ↔ [modifikatorji resnosti](../primanjkljaj-qaly-in-modifikatorji-resnosti/)), ne po vrstnem redu prihoda.

## Pasti

- **Termini ≠ bolniki**: pozaba na stopnje neprihodov in neuporabne drobce sproščenega časa.
- **Spodbujeno povpraševanje**: vidna dodatna zmogljivost privablja napotitve; neto učinek na seznam je manjši od bruto.
- **Uveljavljanje gotovine**: vpliv na čakalni seznam je vrednost zmogljivosti; gotovinska trditev (preprečeno oddajanje zaostankov zunanjim izvajalcem) je druga postavka — glejte [preprečljive stroške zunanjega izvajanja](../preprečljivi-stroški-zunanjega-izvajanja/).

## Viri

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
