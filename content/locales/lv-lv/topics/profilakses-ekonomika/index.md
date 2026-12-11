# Profilakses ekonomika

Iejaukšanās ekonomika pirms slimība rodas vai progresē. Galvenais atklājums ir pretintuitīvs: **lielākā daļa profilakses naudu neietaupa** — tā pērk veselību par labu cenu. Cohen, Neumann un Weinstein nozīmīgajā NEJM analīzē atrada, ka mazāk nekā 20% profilaktisko intervenču neto ietaupa izmaksas; pārējās labākajā gadījumā ir rentablas.

## Kāpēc tas ir svarīgi

"Profilakse ietaupa naudu" ir visbiežāk atkārtotais nepatiesais apgalvojums veselības politikā, un uz tā būvētus biznesa pamatojumus veselības ekonomisti noārda. Godīgā struktūra: profilakse maksā naudu tagad (veselu populāciju skrīnings, riska faktoru ārstēšana cilvēkiem, kas nekad nebūtu saslimuši) un veselību atdod vēlāk — parasti par *labu* izmaksu par QALY, dažreiz ar ietaupījumu, dažreiz par šausmīgu cenu. Zināt, kurā režīmā esat, ir pati analīze. Atšķirība ir komerciāli svarīga: profilakses produkts, ko pārdod kā "ietaupa NHS naudu", aicina uz revīziju, ko neizturēs; pārdots kā "pērk QALY par £4 000", tas ar tiem pašiem faktiem var uzvarēt. Par ceļa iekšējo versiju skatiet [agrāku iejaukšanos](../agrāka-iejaukšanās/). Pirms profilakses programmas izmaksu aprēķināšanas [populācijai attiecināmā daļa](../populācijai-attiecināmā-daļa/) vispirms atbild uz apjoma jautājumu — cik lielu daļu mērķētā slimību sloga programmas riska faktors varētu ticami novērst.

## Matemātika

```
Net cost of prevention (per person) =
    intervention cost × everyone treated
  − downstream costs avoided × the few who would have progressed
  (both discounted — the avoided costs are years away; see
   discounting-and-time-preference.md)

Cost-saving requires: intervention cost < P(progression) × avoided cost × discount factor
Cost-effective requires only: net cost / QALYs gained < threshold
```

Profilakses paradokss: intervences izmaksas reizinās ar visu populāciju; ieguvumus saņem tikai pretfakta nedaudzie.

## Izstrādāts piemērs

Hipertensijas pārvaldības lietotne, ko piedāvā 100 000 riska grupas pieaugušajiem par £25 cilvēkam gadā. 10 gados tā novērš 400 insultus (katrs diskontēti maksā £45 000 un zaudē 3 QALY).

```
Cost:    100,000 × £25 × 10 yrs (discounted ≈ ×8.3) ≈ £20.8M
Offsets: 400 × £45,000 = £18.0M
Net cost ≈ £2.8M — NOT cost-saving

QALYs gained = 400 × 3 = 1,200
Cost per QALY = 2.8M / 1,200 ≈ £2,300/QALY — outstandingly cost-effective
```

Viena programma, abas patiesības: tā zaudē £2,8 milj. naudā un pērk veselību par desmito daļu no NICE sliekšņa. Finansējiet to pēc otrā skaitļa; nekad nesoliet pirmo.

## Saistība ar programmatūras inženieriju

Kvalitātes "pārbīde pa kreisi" ir profilakses ekonomika, ieskaitot atrunu. Recenzijas, testi un statiskā analīze izmaksas uzliek *katrai* izmaiņai, lai noķertu problēmas tajās nedaudzajās, kas būtu progresējušas līdz produkcijas incidentiem. Defektu izmaksu līkne (10–100 reizes pa posmiem) spēlē insulta izmaksu lomu — un godīgais secinājums atbilst veselībai: pārbīde pa kreisi parasti ir *rentabla*, nevis automātiski *izmaksas ietaupoša*, jo lielākā daļa atzīmēto problēmu nekad nebūtu kļuvušas par incidentiem (pretfakta nedaudzo problēma). Aprēķiniet to: kopējās vārta izmaksas periodā pret faktiski novērstiem incidentiem × incidenta izmaksas — tā pati izstrādātā piemēra struktūra ar [NNT](../ārstējamo-skaits-viena-ieguvumam/) kā viena ķēriena vienību.

## Biežākās kļūdas

- **Izmaksu ietaupījumu apgalvošana, kad pierādījumi atbalsta rentabilitāti** — profilakses aģitācijas noteicošā kļūda abās jomās.
- **Nediskontēti nākotnes kompensējumi**: 15 gadus attāli ieguvumi pēc nominālvērtības.
- **Pārdiagnosticēšanas un pārārstēšanas izmaksu ignorēšana**: profilakse atrod arī šķietamu slimību — skatiet [skrīninga ekonomiku](../skrīninga-ekonomika/).

## Avoti

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- Masters R, et al. "Return on investment of public health interventions." JECH 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
