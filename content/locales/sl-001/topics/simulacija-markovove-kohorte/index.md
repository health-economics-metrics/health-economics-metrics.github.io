# Simulacija Markovove kohorte

Markovov kohortni model je standardna modelirna tehnika HTA za intervencije, katerih učinki se razvijajo skozi več časovnih obdobij (ciklov), ne v enem zamahu. Hipotetična kohorta začne v celoti v enem zdravstvenem stanju in v vsakem ciklu nespremenljiv nabor prehodnih verjetnosti premika deleže kohorte med stanji; stroški in QALY se v vsakem ciklu nabirajo sorazmerno z deležem kohorte v posameznem stanju in se diskontirajo na sedanjo vrednost. Vsak programski inženir, ki modelira večletno poslovno utemeljitev digitalnega zdravja — kjer uporabniki ali bolniki skozi čas prehajajo med stanji, kot so „dejaven“, „zastal“ ali „odšel“ —, gradi isto strukturo.

## Zakaj je to pomembno

Večina resničnih odločitev o zdravstvenih tehnologijah ni enkratna primerjava stroška in izida v enem obdobju. Kronična bolezen skozi leta napreduje, se ponovi, odzove na zdravljenje ali ubije — in enoobdobna [analiza stroškovne učinkovitosti](../analiza-stroškovne-učinkovitosti/) tega ne more prikazati. Vloge NICE, ICER in CADTH za intervencije pri kroničnih boleznih, presojane v [vrednotenju zdravstvenih tehnologij](../vrednotenje-zdravstvenih-tehnologij/), so skoraj vedno zgrajene kot Markovovi kohortni modeli z doživljenjskim horizontom, ker je alternativa — modeliranje vsake možne poti posameznega bolnika — v velikem merilu neobvladljiva. Kohortni Markovov model nekaj realizma na ravni posameznika (spomina na pretekla stanja ne more preprosto prikazati, od tod „Markov“: prihodnost je odvisna le od trenutnega stanja) zamenja za model, ki je pregleden, preverljiv in dovolj hiter, da ga v [verjetnostni analizi občutljivosti](../verjetnostna-analiza-občutljivosti/) zaženete tisočkrat.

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

Diskontiranje vsakega cikla na sedanjo vrednost uporablja natanko formulo iz [diskontiranja in časovne preference](../diskontiranje-in-časovna-preferenca/), le da po ciklih namesto po letih.

## Praktični primer

**Klinični**: model z dvema stanjema — `Well` in `Dead` —, kjer v vsakem ciklu umre 10 % kohorte in je `Dead` absorpcijsko stanje (verjetnost ostanka je 1,0; če to zanko izpustite, masa kohorte v `Dead` po enem ciklu izgine). Kohorta začne v celoti v `Well`, v stanju `Well` stane 1.000 £ na cikel (0 £ v `Dead`) in pridobi 0,8 QALY na leto. Simulacija 3 letnih ciklov pri diskontni stopnji NICE 3,5 %:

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

Stanje vsakega cikla je stanje prejšnjega, preneseno skozi prehodno matriko — 90 % od 90 %, ki so v 1. ciklu še `Well`, ostane `Well` tudi v 2. ciklu (0,9 × 0,9 = 0,81), preostalih 19 % pa je zdaj umrlo (0,9 × 0,1 + 0,1 × 1,0 = 0,19). Opazite, da se `Well` nikoli povsem ne izprazni: ob stalni 10-odstotni umrljivosti na cikel in brez vračanja delež `Well` pada geometrijsko, namesto da bi po končnem številu ciklov dosegel nič.

## Povezava s programskim inženirstvom

Kako se večciklični model HTA uporablja v resnični presoji, glejte [vrednotenje zdravstvenih tehnologij](../vrednotenje-zdravstvenih-tehnologij/) — referenčni primer, ki določa, katero diskontno stopnjo, vir koristnosti in časovni horizont mora uporabiti predloženi Markovov model.

Markovov kohortni model je strukturno avtomat stanj z verjetnostnimi prehodi, ki teče nespremenljivo število korakov in diskontira vrednost vsakega koraka. Ista oblika simulira ohranjanje in prehode stanj kohorte uporabnikov skozi čas — za različico operativne zanesljivosti vprašanja „kolikšen del sistema je v tem obdobju v degradiranem stanju in koliko to stane“ glejte [metrike DORA](../metrike-dora/). Konkretno:

- **Modeliranje ohranjanja in odliva** je Markovov kohortni model s stanji, kot so „dejaven“, „ogrožen“, „odšel“: nespremenljiva mesečna prehodna matrika, zagnana za 12 ali 24 mesečnih ciklov, pove pričakovano število dejavnih uporabnikov (in prihodek) v katerem koli prihodnjem mesecu, tako kot `Well`/`Dead` pove pričakovane preživele.
- **Ekonomika zanesljivosti in incidentov**: stanja sistema (zdrav, degradiran, nedelujoč) je mogoče modelirati enako, s „stroškom na cikel“ škode zaradi izpada, ki se nabira, dokler je sistem v degradiranem ali nedelujočem stanju — tako se argument o pogostosti incidentov spremeni v argument o diskontiranem strošku, primerljiv s stroškom dela na zanesljivosti, ki bi spremenilo prehodne verjetnosti.
- **Absorpcijska stanja kot končna stanja**: `Dead` v kliničnem modelu je natanko „odpovedana naročnina“ ali „trajno nedosegljiv“ v programskem — oba potrebujeta izrecno verjetnost ostanka 1,0, sicer simulacija tiho izgublja maso.

## Pasti

- **Prehodne verjetnosti, ki se po vrstici ne seštejejo v 1.** Vrstica z vsoto več ali manj kot 1 povzroči, da kohorta v vsakem ciklu tiho „pušča“ ali „raste“ — preden zaupate izhodu, vedno preverite vsote vrstic, saj sama struktura modela napake ne pokaže.
- **Pregroba dolžina cikla za dejansko dinamiko bolezni.** Letni cikel pri stanju, ki se bistveno spreminja v tednih, podceni prehode sredi cikla; izberite cikel, kratek glede na hitrost modeliranega procesa.
- **Pozabljena zanka absorpcijskega stanja.** Absorpcijsko stanje (smrt, trajna prekinitev) potrebuje verjetnost ostanka natanko 1,0. Brez nje masa kohorte v tem stanju po enem ciklu izpuhti, kar podceni kumulativne stroške ali izgubo QALY.
- **Obravnavanje modela kot validiranega, ker teče.** Markovov kohortni model z verjetno videti prehodnimi verjetnostmi je lahko še vedno strukturno napačen (manjkajoča stanja, napačno absorpcijsko vedenje); preden zaupate izhodu, ga preverite proti znanim epidemiološkim merilom (npr. ali se modelirano 5-letno preživetje ujema z objavljenimi krivuljami preživetja).

## Viri

- Sonnenberg FA, Beck JR. "Markov models in medical decision making: a practical guide." Medical Decision Making. 1993;13(4):322-38. <https://pubmed.ncbi.nlm.nih.gov/8246705/>
- Briggs A, Sculpher M. "An introduction to Markov modelling for economic evaluation." PharmacoEconomics. 1998;13(4):397-409. <https://pubmed.ncbi.nlm.nih.gov/10178664/>
