# Simulácia Markovovej kohorty

Markovov kohortový model je štandardná HTA modelovacia technika pre intervencie, ktorých účinky sa rozvíjajú počas viacerých období (cyklov), nie naraz. Hypotetická kohorta začína celá v jednom zdravotnom stave a v každom cykle pevná sada prechodových pravdepodobností presúva časti kohorty medzi stavmi; náklady a QALY pribúdajú v každom cykle úmerne tomu, aká časť kohorty obsadzuje každý stav, a diskontujú sa na súčasnú hodnotu. Každý softvérový inžinier, ktorý modeluje viacročný obchodný prípad digitálneho zdravotníctva — v ktorom používatelia alebo pacienti prechádzajú v čase medzi stavmi ako „zapojený“, „neaktívny“ či „odídený“ —, stavia tú istú štruktúru.

## Prečo na tom záleží

Väčšina skutočných rozhodnutí o zdravotníckych technológiách nie sú jednorazové porovnania nákladov a výsledku jediného obdobia. Chronické ochorenie počas rokov postupuje, recidivuje, reaguje na liečbu alebo zabíja — a jednoobdobová [analýza nákladovej efektívnosti](../analýza-nákladovej-efektívnosti/) to nedokáže zachytiť. Podania NICE, ICER a CADTH pre intervencie pri chronických chorobách, hodnotené v rámci [hodnotenia zdravotníckych technológií](../hodnotenie-zdravotníckych-technológií/), sú takmer vždy postavené ako Markovove kohortové modely s celoživotným horizontom, lebo alternatíva — modelovať každú možnú individuálnu dráhu pacienta — je vo veľkom nezvládnuteľná. Kohortový Markovov model vymieňa trochu individuálnej realistickosti (nedokáže ľahko zachytiť pamäť minulých stavov, preto „Markov“: budúcnosť závisí len od súčasného stavu) za model priehľadný, auditovateľný a dosť rýchly na tisíce behov v [pravdepodobnostnej analýze citlivosti](../pravdepodobnostná-analýza-citlivosti/).

## Matematika

```
One cycle's cohort update (row-vector x transition matrix):
  new_state[j] = sum_i state[i] * transition_matrix[i][j]

One cycle's cost:
  cycle_cost = sum_s state[s] * cost_per_cycle[s]

One cycle's QALYs:
  cycle_qalys = sum_s state[s] * utility[s] * cycle_length_years

Full simulation over `cycles` cycles, discounted at `discount_rate`:
  total_discounted_cost  = sum_{t=0}^{cycles-1} cycle_cost(state_t)  / (1 + discount_rate)^t
  total_discounted_qalys = sum_{t=0}^{cycles-1} cycle_qalys(state_t) / (1 + discount_rate)^t
  where state_0 = initial_distribution, state_{t+1} = advance_cohort(state_t, transition_matrix)
```

Diskontovanie každého cyklu na súčasnú hodnotu používa presne vzorec [diskontovania a časovej preferencie](../diskontovanie-a-časová-preferencia/), len po cykloch namiesto po rokoch.

## Riešený príklad

**Klinický**: dvojstavový model — `Well` a `Dead` —, kde v každom cykle zomrie 10 % kohorty a `Dead` je pohlcujúci stav (pravdepodobnosť zotrvania je 1,0; vynechanie tejto slučky by spôsobilo, že masa kohorty po jednom cykle v `Dead` zmizne). Kohorta začína celá `Well`, v stave `Well` stojí 1 000 £ za cyklus (0 £ v `Dead`) a získava 0,8 QALY za rok. Simulácia na 3 ročné cykly pri diskontnej sadzbe NICE 3,5 %:

```
Cycle 0: state = [1.00, 0.00] (100% Well)
  cost = £1,000.00, qalys = 0.800, discount factor = 1.000000
  discounted: cost = £1,000.00, qalys = 0.8000

Cycle 1: state = [0.90, 0.10] (90% Well, 10% Dead)
  cost = £900.00, qalys = 0.720, discount factor = 0.966184
  discounted: cost = £869.57, qalys = 0.6957

Cycle 2: state = [0.81, 0.19] (81% Well, 19% Dead)
  cost = £810.00, qalys = 0.648, discount factor = 0.933511
  discounted: cost = £756.14, qalys = 0.6049

Total discounted cost  ≈ £2,625.71
Total discounted QALYs ≈ 2.1006
```

Stav každého cyklu je stav predošlého cyklu prevedený prechodovou maticou — 90 % z 90 %, ktorí sú v 1. cykle stále `Well`, zostane `Well` aj v 2. cykle (0,9 × 0,9 = 0,81), kým ostatných 19 % už zomrelo (0,9 × 0,1 + 0,1 × 1,0 = 0,19). Všimnite si, že stav `Well` sa nikdy celkom nevyprázdni: pri stálej 10 % úmrtnosti na cyklus a bez návratu podiel `Well` klesá geometricky, namiesto toho, aby po konečnom počte cyklov dosiahol nulu.

## Súvislosť so softvérovým inžinierstvom

Ako sa viaccyklový model HTA používa v skutočnom hodnotení, pozri [hodnotenie zdravotníckych technológií](../hodnotenie-zdravotníckych-technológií/) — referenčný prípad, ktorý určuje, akú diskontnú sadzbu, zdroj úžitkov a časový horizont musí predložený Markovov model použiť.

Markovov kohortový model je štrukturálne stavový automat s pravdepodobnostnými prechodmi, spustený na pevný počet krokov s diskontovaním hodnoty každého kroku. Rovnaký tvar simuluje udržanie a prechody stavov kohorty používateľov v čase — pozri [metriky DORA](../metriky-dora/) pre verziu prevádzkovej spoľahlivosti otázky „aká časť systému je v tomto období v zhoršenom stave a koľko to stojí“. Konkrétne:

- **Modelovanie udržania/odchodu** je Markovov kohortový model so stavmi ako „aktívny“, „ohrozený“, „odídený“: pevná mesačná prechodová matica spustená na 12 či 24 mesačných cyklov povie očakávaný počet aktívnych používateľov (a príjem) v ktoromkoľvek budúcom mesiaci, rovnako ako `Well`/`Dead` povie očakávaných prežívajúcich.
- **Ekonomika spoľahlivosti a incidentov**: stavy systému (zdravý, zhoršený, mimo prevádzky) možno modelovať rovnako, s „nákladom na cyklus“ ujmy z výpadku, ktorý narastá, kým je systém v zhoršenom či nefunkčnom stave — a tak sa argument o frekvencii incidentov zmení na argument diskontovaných nákladov porovnateľný s nákladmi práce na spoľahlivosti, ktorá by zmenila prechodové pravdepodobnosti.
- **Pohlcujúce stavy ako koncové stavy**: `Dead` v klinickom modeli je presne ako „zrušené predplatné“ či „natrvalo offline“ v softvérovom modeli — oba potrebujú výslovnú pravdepodobnosť zotrvania 1,0, inak simulácia potichu stráca masu.

## Úskalia

- **Prechodové pravdepodobnosti, ktoré v riadku nedávajú súčet 1.** Riadok so súčtom väčším či menším než 1 spôsobí, že kohorta v každom cykle potichu „presakuje“ alebo „rastie“ — pred dôverou výstupu vždy skontrolujte súčty riadkov, lebo samotná štruktúra modelu chybu nehlási.
- **Príliš hrubá dĺžka cyklu vzhľadom na skutočnú dynamiku choroby.** Ročný cyklus pri stave, ktorý sa zmysluplne mení v priebehu týždňov, podhodnocuje prechody uprostred cyklu; zvoľte cyklus krátky voči rýchlosti modelovaného procesu.
- **Zabudnutá slučka pohlcujúceho stavu.** Pohlcujúci stav (smrť, trvalé ukončenie) potrebuje pravdepodobnosť zotrvania presne 1,0. Ak ju vynecháte, masa kohorty v ňom sa po jednom cykle vyparí a podhodnotí kumulované náklady či stratu QALY.
- **Považovanie modelu za overený, lebo beží.** Markovov kohortový model s vierohodne vyzerajúcimi pravdepodobnosťami môže byť stále štrukturálne chybný (chýbajúce stavy, nesprávne pohlcovanie); pred dôverou výstupu ho overte oproti známym epidemiologickým referenciám (napr. zodpovedá modelované 5-ročné prežitie publikovaným krivkám prežitia?).

## Zdroje

- Sonnenberg FA, Beck JR. "Markov models in medical decision making: a practical guide." Medical Decision Making. 1993;13(4):322-38. <https://pubmed.ncbi.nlm.nih.gov/8246705/>
- Briggs A, Sculpher M. "An introduction to Markov modelling for economic evaluation." PharmacoEconomics. 1998;13(4):397-409. <https://pubmed.ncbi.nlm.nih.gov/10178664/>
