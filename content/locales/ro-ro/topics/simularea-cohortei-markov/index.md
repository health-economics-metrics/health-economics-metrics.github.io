# Simularea cohortei Markov

Un model Markov de cohortă este tehnica standard de modelare HTA pentru intervențiile ale căror efecte se desfășoară pe mai multe perioade (cicluri), nu dintr-odată. O cohortă ipotetică începe integral într-o stare de sănătate, iar în fiecare ciclu un set fix de probabilități de tranziție mută fracțiuni din cohortă între stări; costurile și QALY se acumulează în fiecare ciclu proporțional cu cât din cohortă ocupă fiecare stare și sunt actualizate la valoarea prezentă. Orice inginer software care modelează un studiu de caz de sănătate digitală pe mai mulți ani — în care utilizatorii sau pacienții trec în timp între stări precum „implicat”, „inactiv” sau „pierdut” — construiește aceeași structură.

## De ce contează

Majoritatea deciziilor reale de tehnologie medicală nu sunt comparații punctuale ale costului și rezultatului unei singure perioade. O afecțiune cronică progresează, recidivează, răspunde la tratament sau ucide, de-a lungul anilor — iar o [analiză cost-eficacitate](../analiza-cost-eficacitate/) pe o singură perioadă nu poate reprezenta asta. Dosarele NICE, ICER și CADTH pentru intervenții în boli cronice, evaluate prin [evaluarea tehnologiilor medicale](../evaluarea-tehnologiilor-medicale/), sunt aproape întotdeauna construite ca modele Markov de cohortă cu orizont pe toată viața, deoarece alternativa — modelarea fiecărui traseu individual posibil al pacientului — este de neatins la scară. Modelul Markov la nivel de cohortă schimbă o parte din realismul individual (nu poate reprezenta ușor memoria stărilor trecute, de aici „Markov”: viitorul depinde doar de starea curentă) pe un model transparent, auditabil și suficient de rapid pentru a fi rulat de mii de ori într-o [analiză de sensibilitate probabilistică](../analiza-de-sensibilitate-probabilistică/).

## Matematica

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

Actualizarea fiecărui ciclu la valoarea prezentă folosește exact formula [actualizării și preferinței temporale](../actualizarea-și-preferința-temporală/), aplicată ciclu cu ciclu în loc de an cu an.

## Exemplu lucrat

**Clinic**: un model cu 2 stări — `Well` și `Dead` — în care 10% din cohortă moare în fiecare ciclu, iar `Dead` este absorbantă (probabilitatea de rămânere în ea este 1,0; omiterea acelei bucle ar face ca masa cohortei să dispară după un ciclu în `Dead`). Cohorta începe integral `Well`, costă 1.000 £ pe ciclu cât este `Well` (0 £ după `Dead`) și câștigă 0,8 QALY pe an cât este `Well`. Simulare pe 3 cicluri anuale la rata NICE de actualizare de 3,5%:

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

Starea fiecărui ciclu este starea ciclului precedent trecută prin matricea de tranziție — 90% din cei 90% încă `Well` în ciclul 1 rămân `Well` în ciclul 2 (0,9 × 0,9 = 0,81), în timp ce restul de 19% a murit (0,9 × 0,1 + 0,1 × 1,0 = 0,19). Observați că cohorta nu golește niciodată complet starea `Well`: cu o mortalitate constantă de 10% pe ciclu și fără reintrare, fracția `Well` scade geometric, în loc să ajungă la zero după un număr finit de cicluri.

## Legătura cu ingineria software

Pentru modul în care un model HTA pe mai multe cicluri este folosit într-o evaluare reală, vedeți [evaluarea tehnologiilor medicale](../evaluarea-tehnologiilor-medicale/) — cazul de referință care stabilește ce rată de actualizare, ce sursă de utilitate și ce orizont de timp trebuie să folosească un model Markov depus.

Un model Markov de cohortă este structural o mașină de stări cu tranziții probabiliste, rulată un număr fix de pași, cu actualizarea valorii fiecărui pas. Aceeași formă simulează retenția/tranzițiile de stare ale unei cohorte de utilizatori în timp — vedeți [metricile DORA](../metricile-dora/) pentru versiunea de fiabilitate operațională a întrebării „ce fracțiune din sistem este într-o stare degradată în această perioadă și cât costă”. Concret:

- **Modelarea retenției/abandonului** este un model Markov de cohortă cu stări precum „activ”, „în pericol”, „pierdut”: o matrice fixă de tranziție lunară, rulată pentru 12 sau 24 de cicluri lunare, vă spune numărul așteptat de utilizatori activi (și venitul) în orice lună viitoare, la fel cum `Well`/`Dead` vă spune supraviețuitorii așteptați.
- **Economia fiabilității și incidentelor**: stările unui sistem (sănătos, degradat, căzut) pot fi modelate la fel, cu un „cost pe ciclu” al daunei din indisponibilitate care se acumulează cât timp sistemul ocupă stările degradate/căzute — transformând un argument despre frecvența incidentelor într-un argument de cost actualizat, comparabil cu costul muncii de fiabilitate care ar schimba probabilitățile de tranziție.
- **Stări absorbante ca stări terminale**: `Dead` într-un model clinic este exact o stare de „abonament anulat” sau „offline definitiv” într-un model software — ambele au nevoie de o probabilitate explicită de rămânere de 1,0, altfel simularea pierde masă în tăcere.

## Capcane

- **Probabilități de tranziție care nu însumează 1 pe fiecare rând.** Un rând care însumează mai mult sau mai puțin de 1 face în tăcere cohorta să „curgă” sau să „crească” în masă la fiecare ciclu — verificați întotdeauna sumele pe rânduri înainte de a vă încrede în rezultat, deoarece nimic din structura modelului nu semnalează eroarea.
- **Lungimea ciclului prea mare pentru dinamica reală a bolii.** Un ciclu anual pentru o afecțiune care își schimbă semnificativ starea în câteva săptămâni subestimează tranzițiile de la mijlocul ciclului; alegeți un ciclu scurt în raport cu viteza reală a procesului modelat.
- **Uitarea buclei de rămânere a unei stări absorbante.** O stare absorbantă (deces, întrerupere permanentă) are nevoie de o probabilitate de rămânere de exact 1,0. Omiteți-o și masa cohortei din acea stare se evaporă după un singur ciclu, subestimând costurile cumulate sau pierderea de QALY.
- **Tratarea modelului drept validat pentru că rulează.** Un model Markov de cohortă cu probabilități de tranziție plauzibile poate fi totuși greșit structural (stări lipsă, comportament absorbant greșit); validați față de repere epidemiologice cunoscute (de ex. supraviețuirea modelată la 5 ani corespunde curbelor de supraviețuire publicate?) înainte de a vă încrede în rezultat.

## Surse

- Sonnenberg FA, Beck JR. "Markov models in medical decision making: a practical guide." Medical Decision Making. 1993;13(4):322-38. <https://pubmed.ncbi.nlm.nih.gov/8246705/>
- Briggs A, Sculpher M. "An introduction to Markov modelling for economic evaluation." PharmacoEconomics. 1998;13(4):397-409. <https://pubmed.ncbi.nlm.nih.gov/10178664/>
