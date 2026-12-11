# Valkājamo ierīču validācija

Validācijas metrikas kvantificē, cik labi valkājamas ierīces mērījumi sakrīt ar klīnisko zelta standartu (EKG sirds ritmam, polisomnogrāfija miegam): **MAPE**, atbilstības korelācija, Blanda–Altmana saskaņa — plus darbības metrikas, kas vārto reālās pasaules datu kvalitāti: **valkāšanas laika ievērošana** un **datu pilnīgums**.

## Kāpēc tas ir svarīgi

Validācija ir priekšnosacījums visam tālākajam: ierīce, kas nevar pierādīt saskaņu ar etalona mērījumu, nevar noenkurot [digitālos galapunktus](../digitālie-galapunkti-un-biomarķieri/), atbalstīt [RPM norēķinus](../attālās-pacientu-uzraudzības-ekonomika/) vai nest klīniskus apgalvojumus. Nozares pieņemtie sirds ritma sliekšņi: **MAPE ≤5%** (stingrais) vai **≤10%** (mīkstais) pret EKG. Atskaites punkti no literatūras: Oura Gen 3 miera sirds ritma MAPE 1,67% (CCC 0,97); Fitbit Charge 6 MAPE ~5,5% — patērētāju ierīces tagad atrodas abpus klīniskās klases robežai, un tieši tāpēc svarīgs mērījums katrai ierīcei un katram stāvoklim.

## Matemātika

```
MAPE = (1/n) Σ |measured_i − reference_i| / reference_i × 100

CCC (concordance correlation) = agreement including both correlation
      and systematic bias (Pearson r penalized by location/scale shift)

Bland–Altman: mean bias ± 1.96 SD limits of agreement — shows whether
      error depends on the value's magnitude

Operational gates:
Wear-time compliance = time worn / protocol time × 100
Data completeness    = observed data points / expected × 100
```

Validācija jāziņo **pa aktivitātes stāvokļiem** (miers, kustība, miegs) un pa populācijām — PPG optiskā uztveršana pasliktinās no kustības artefaktiem, slikta kontakta un tumšākiem ādas toņiem, dokumentēts ar vienlīdzību saistīts neveiksmes veids.

## Izstrādāts piemērs

Virtuālās palātas programma izvēlas uzraudzības ierīci. Kandidāts A: miera MAPE 2,1%, slodzes MAPE 11,4%. Kandidāts B: miera 3,8%, slodzes 6,9%.

```
Use case: deteriorating-patient detection at home — alerts trigger on
sustained elevated HR, often during activity.
Candidate A's headline (2.1%) wins the brochure; candidate B wins the
use case: at the alert-relevant condition (motion), A's 11.4% error
at HR 100 = ±11 bpm — spanning the entire alert threshold band,
generating false escalations (each a nurse callout, ~£40) or misses.

False-alert economics: 500 patients × 2 extra false alerts/week × £40
= £2.08M/year of error cost from choosing the wrong validation number.
```

## Saistība ar programmatūras inženieriju

Inženieri validācijas datus patērē, izvēloties sensorus, un *rada*, būvējot mērīšanas funkcijas — abām lomām vajag to pašu disciplīnu: testējiet ieviešanas, nevis demonstrācijas apstākļos (programmatūras analogs: etalonmērījumi uz jūsu produkcijas slodzes, nevis piegādātāja). Valkāšanas laiks un pilnīgums ir produkta inženierijas rezultāti — komforts, baterijas ilgums, uzlādes rituāla dizains un sinhronizācijas uzticamība nosaka, vai 16 dienu no 30 RPM norēķinu vārts tiek izpildīts ([attālās pacientu uzraudzības ekonomika](../attālās-pacientu-uzraudzības-ekonomika/)) un vai pētījuma datu kopas var analizēt. Datu trūkumu uztveriet kā projektētu signālu: shēmā no pirmās dienas atšķiriet "nav uzvilkts", "uzvilkts, bet nav signāla" un "sinhronizācija neizdevās" — sakausēti vienā null, tie saindē katru turpmāko analīzi.

## Biežākās kļūdas

- **Kopējais MAPE, kas slēpj konkrēta stāvokļa neveiksmi** — izstrādātā piemēra slazds.
- **Validācijas populācija ≠ ieviešanas populācija**: vecums, ādas tonis, trīce, aptaukošanās visi maina optiskā sensora kļūdu; pārbaudiet pētījuma demogrāfiju.
- **Ziņota korelācija tur, kur vajag saskaņu**: augsts Pīrsona r ar sistemātisku nobīdi joprojām kļūdaini klasificē pret absolūtiem sliekšņiem — uzstājiet uz CCC/Blandu–Altmanu.
- **Pilnīgums, ko uzpūš imputācija**: aizpildīti caurumi, kas ziņoti kā novēroti dati.

## Avoti

- Consumer wearable HR validation (Oura Gen 3/4). <https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/>
- Wearable validity thresholds (MAPE standards). <https://formative.jmir.org/2025/1/e70835>
- Multi-device validation studies. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6431828/>
