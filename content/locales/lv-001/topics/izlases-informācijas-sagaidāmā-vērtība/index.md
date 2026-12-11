# Izlases informācijas sagaidāmā vērtība (EVSI)

EVSI ir *konkrēta piedāvāta pētījuma* vērtība — noteikts dizains, noteikts izlases lielums — pirms tā veikšanas, pretstatā [EVPI](../pilnīgas-informācijas-sagaidāmā-vērtība/), kas novērtē visas nenoteiktības pilnīgu novēršanu. EVSI atbild uz jautājumu, ko pētniecības finansētājs patiešām risina: "vai *šis* pētījums, *šādā* apjomā, ir savu izmaksu vērts?"

## Kāpēc tas ir svarīgi

EVPI pasaka griestus tam, ko jebkurš pētījums varētu būt vērts; tā nekad nepasaka, vai jūsu priekšā esošais pētījums pārsniedz latiņu. Nacionālam pētniecības finansētājam, kas izvēlas starp 50 pacientu pilotpētījumu un 500 pacientu noslēdzošo pētījumu, jāzina, cik vērts ir *katrs konkrētais dizains*, ne tikai viszināšanas vērtība. EVSI dod šo skaitli, un, tā kā tā mērogojas ar izlases lielumu, finansētājs var atrast izlases lielumu, kas maksimizē sagaidāmo neto ieguvumu, nevis minēt.

Tāpēc EVSI vienmēr ir mazāka vai vienāda ar EVPI: galīga izlase var nenoteiktību atrisināt tikai daļēji, un pētījums, kas šķiet vērtāks par pilnīgu informāciju, liecina, ka aprēķins ir nepareizs, nevis par īstu rezultātu.

## Matemātika

```
General:
EVSI(n) = E_data[ max_d E_θ|data[NB(d,θ)] ]  −  max_d E_θ[NB(d,θ)]
  (nested expectation: outer over possible study results, inner over the
  posterior belief about θ after seeing that result — usually estimated by
  nested Monte Carlo / Bayesian updating over probabilistic sensitivity
  analysis draws)

Closed-form normal approximation (single uncertain parameter, conjugate
normal-normal model — a standard shortcut, not exact for every model):
EVSI(n) = EVPI × n / (n + n0)

n  = proposed study's sample size
n0 = "prior-equivalent sample size" — the size of an imaginary sample that
     would carry the same information as the current prior, derived from
     the ratio of data variance to prior variance
ENBS(n) = EVSI(n) − Cost(n)
Population EVSI = per-decision EVSI × decisions affected
```

Vispārējā forma ir ligzdota sagaidāmā vērtība, jo pētījuma nākotnes rezultāts pats ir nenoteikts: jāvidējo pa visām iespējamām datu kopām, ko pētījums varētu radīt, un katrai no jauna jāaprēķina labākais lēmums pēc atjauninātā (aposteriorā) uzskata. Slēgtas formas normālā aproksimācija šo skaitļošanas cenu nomaina pret vienu attiecību, kas der, kad nenoteiktais parametrs un dati ir (aptuveni) normāli sadalīti un konjugēti — ērtība, nevis universāls likums. Pilna ligzdota Montekarlo metode ir vispārējā metode, kad šis pieņēmums nav spēkā. Skatiet [varbūtīgo jutīguma analīzi](../varbūtīgā-jutīguma-analīze/) par PSA izlozēm, no kurām EVSI parasti novērtē.

## Izstrādāts piemērs

Balstoties uz [EVPI](../pilnīgas-informācijas-sagaidāmā-vērtība/) piemēru — MI dokumentēšanas asistenta izvēršanu 5 000 klīnicistiem, kur EVPI bija £1,2 milj. —, izsakām to pašu EVPI veselās mārciņās: **EVPI = £1 200 000**.

Uz galda ir piedāvāts pilotpētījums ar 50 klīnicistiem. No apriorā uzskata dispersijas un pilotpētījuma mērījumu precizitātes attiecības apriorā ekvivalentā izlases lielums sanāk `n0 = 75`:

```
EVSI(50) = 1,200,000 × 50 / (50 + 75)
         = 1,200,000 × 50 / 125
         = 1,200,000 × 0.4
         = £480,000
```

Pilotpētījums maksā £120 000:

```
ENBS = EVSI − Cost = 480,000 − 120,000 = £360,000
```

Skaidri pozitīvs ENBS: finansējiet pilotpētījumu. Ja tas pats iepirkuma lēmums atkārtojas 3 līdzīgos reģionālos trestos, pilotpētījuma vērtība mērogojas:

```
Population EVSI = 480,000 × 3 = £1,440,000
```

## Saistība ar programmatūras inženieriju

EVSI ir ekonomika, kā izvēlēties, *cik lielam* jābūt pilotprojektam vai A/B testam, ne tikai vai to vispār veikt:

- **Izlases lielums kā investīcijas lēmums.** 50 lietotāju beta versija un 5 000 lietotāju pakāpeniska izvēršana ir dažādi "pētījumi" ar atšķirīgu EVSI un izmaksām — EVSI ļauj tos salīdzināt uz vienas bāzes, nevis pēc noklusējuma domāt, ka "vairāk datu vienmēr ir labāk".
- **Pasūtījuma tests ir ENBS, nevis EVSI vien.** Pētījums ar augstu EVSI, bet izmaksām, kas apēd lielāko daļu, ir vājš priekšlikums; lēmuma likums ir sagaidāmais neto ieguvums no izlases, tāpat kā biznesa pamatojumā ieguvumu saskaita pret izmaksām, nevis ziņo tikai ieguvumu.
- **Dilstošā atdeve ir skaidri redzama.** Tā kā EVSI(n) aug kā `n/(n+n0)`, pilotprojekta lieluma dubultošana nekad nedubulto tā vērtību — formāla versija inženiera intuīcijai, ka lielākam eksperimentam informācijas robežvērtība dilst.

## Biežākās kļūdas

- **Normālās aproksimācijas lietošana ārpus pieņēmumiem.** Tā der tikai aptuveni konjugētai viena parametra nenoteiktībai; patiesi nelineāram vai daudzparametru lēmuma modelim vajag pilnu ligzdotu Montekarlo, nevis šo saīsni.
- **EVSI salīdzināšana tikai ar naudas izmaksām.** EVSI jāsver pret *pilnajām* pētījuma izmaksām, ieskaitot paša lēmuma kavēšanas izmaksas — skatiet [kavējuma izmaksas](../kavējuma-izmaksas/) —, ne tikai pētījuma rēķinu.
- **EVSI &gt; EVPI uztveršana par īstu atklājumu.** EVSI pēc konstrukcijas nekad nevar pārsniegt EVPI; aprēķins, kas to rāda, ir modeļa kļūda, nevis atklājums.

## Avoti

- Ades AE, Lu G, Claxton K. "Expected value of sample information calculations in medical decision modeling." Medical Decision Making 2004;24(2):207-27.
- Willan AR, Pinto EM. "The value of information and optimal clinical trial design." Statistics in Medicine 2005;24(12):1791-806.
- Strong M, Oakley JE. "When is a model-based value of information analysis feasible?" Medical Decision Making 2014.
