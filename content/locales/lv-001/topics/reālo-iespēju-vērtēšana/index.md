# Reālo iespēju vērtēšana

Reālo iespēju vērtēšana piemēro finanšu iespēju cenu noteikšanas loģiku reāliem (ne finanšu tirgus) investīciju lēmumiem — konkrēti, *iespējai paplašināt* projektu vēlāk, ja tas izdodas, bez pienākuma to darīt. Vienkāršots viena perioda binomiālais modelis (Cox, Ross, Rubinstein, 1979) šo elastību novērtē tieši, pārvēršot "piegādāsim mazu un redzēsim" no nojautas par skaitli ar cenu.

## Kāpēc tas ir svarīgi

Statisks NPV aprēķins projektu novērtē kā "visu vai neko" likmi: finansēt vai nē, šodienas mērogā, uz visiem laikiem. Reālus projektus — un īpaši pakāpeniskas digitālās veselības ieviešanas — reti liek uz spēles šādi: veselības sistēma var finansēt mazu pilotprojektu, vērot, kas notiek, un turpmāko naudu ieguldīt tikai tad, ja tas strādā. Šai elastībai ir reāla vērtība, un tās ignorēšana sistemātiski par zemu novērtē pakāpeniskas investīcijas salīdzinājumā ar vienreizējām — tieši otrādi nekā iepirkuma procesiem, kas atalgo drošāk izskatīgo pakāpenisko priekšlikumu. Reālo iespēju vērtēšana novērtē pašu elastību, lai pakāpenisku priekšlikumu varētu godīgi salīdzināt ar pilnas apņemšanās alternatīvu, nevis sodīt par to, ka tas naivā NPV rindā izskatās mazāks.

## Matemātika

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

Līdz nākamajam lēmuma punktam projekta vērtība vai nu pieaug (`up_factor`), vai krītas (`down_factor`). Paplašināšanu izmanto tikai tad, ja tajā stāvoklī tā ir rentabla — nulles zemākā robeža atdevei padara to par īstu *iespēju*, nevis pienākumu. Par iespēju vispirms savākt informāciju, nevis paplašināt vēlāk, skatiet [pilnīgas informācijas sagaidāmo vērtību](../pilnīgas-informācijas-sagaidāmā-vērtība/). Par gaidīšanas izmaksām, lai pieņemtu šo lēmumu, skatiet [kavējuma izmaksas](../kavējuma-izmaksas/).

## Izstrādāts piemērs

Digitāla pakalpojuma pilotprojekts ar `project_value = £1,000,000`, iespējamu kāpumu 1,5 reizes vai kritumu uz 0,5 reizēm līdz nākamajam lēmuma punktam, 8% bezriska likmi un £600 000 paplašināšanas izmaksām:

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

Pieskaitot iespējas vērtību statiskā NPV bāzei £200 000: paplašinātais NPV = 200 000 + 483 333,33 ≈ **£683 333,33**. Ziņojot tikai £200 000 statisko NPV bez šīs iespējas vērtības, pakāpeniskā projekta patiesā vērtība būtu par zemu vairāk nekā divkārt.

## Saistība ar programmatūras inženieriju

Šī ir formālā versija "piegādāt minimālo versiju tagad, saglabāt iespēju ieguldīt vairāk, ja tā aiziet" — tieši saistīta ar digitālās veselības produkta pakāpenisku ieviešanu, strukturāli paralēla [kavējuma izmaksām](../kavējuma-izmaksas/) un [WSJF/CD3](../wsjf-un-cd3/) secības noteikšanai nenoteiktībā, un papildina [pilnīgas informācijas sagaidāmo vērtību](../pilnīgas-informācijas-sagaidāmā-vērtība/) un [izlases informācijas sagaidāmo vērtību](../izlases-informācijas-sagaidāmā-vērtība/) — visas trīs no dažādiem leņķiem novērtē elastību vai informāciju nenoteiktībā.

## Biežākās kļūdas

- **Riska neitrālas cenu noteikšanas aizņemšanās bez tirgota aktīva pieņēmuma, uz kura tā balstās**: reālo iespēju modeļi aizņemas riska neitrālo varbūtību no finanšu iespēju cenu noteikšanas, kas pieņem, ka pamatā esošā vērtība ir *tirgots* aktīvs — patiesi netirgotam reālam projektam tā ir modelēšanas ērtība, nevis burtisks tirgus fakts.
- **`up_factor`/`down_factor` uztveršana par brīviem parametriem**: binomiālās augšupejas un lejupejas ieejas pašas ir pieņēmumi, kas jāpamato, nevis brīvi parametri, ko izvēlas, lai iegūtu vēlamo atbildi.
- **Tikai iespējas vērtības ziņošana**: reālās iespējas vērtība *pieskaitās* atsevišķā projekta statiskajam NPV — izplatīta kļūda ir ziņot tikai iespējas vērtību un nomest bāzes gadījumu, kas pārspīlē pamatojumu, ja statiskais NPV ir negatīvs, un novērtē to par zemu (kā piemērā iepriekš), ja statisko NPV izlaiž pavisam.

## Avoti

- Cox JC, Ross SA, Rubinstein M. "Option pricing: a simplified approach." J Financ Econ. 1979;7(3):229-63.
- Trigeorgis L. *Real Options: Managerial Flexibility and Strategy in Resource Allocation*. MIT Press. 1996.
- Driffield T, Smith PC. "A real options approach to watchful waiting: theory and an illustration." Med Decis Making. 2007;27(2):178-88 — ties real options directly to a health-economics decision context. <https://pubmed.ncbi.nlm.nih.gov/17395932/>
