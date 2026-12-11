# Neatliekamās palīdzības apmeklējumu novēršana

Neatliekamās palīdzības apmeklējumu novēršana skaita neatliekamās palīdzības nodaļas (A&amp;E) apmeklējumus un neatliekamās hospitalizācijas, ko novērš agrīnāka iejaukšanās — šķirošanas lietotnes, attālā uzraudzība, virtuālās palātas, steidzamās aprūpes pārvirzīšana. Tā "mēs to pamanījām agrāk" pārvērš apgalvojumā ar cenu.

## Kāpēc tas ir svarīgi

Neatliekamā aprūpe ir sistēmas dārgākā ikdienas vide (neatliekamās nodaļas apmeklējuma vienības izmaksas £250–£400 diapazonā pēc National Cost Collection / PSSRU datiem; neatliekamā hospitalizācija ir tūkstošos), un neatliekamās nodaļas pārblīvētība kaskādē rada ātrās palīdzības kavējumus un atceltas plānveida operācijas. Viss, kas droši atrisina pieprasījumu agrāk — pašaprūpes padomi, tās pašas dienas primārā aprūpe, kopienas reaģēšana —, nopērk sistēmai jaudu tās visnoslogotākajā punktā. Tā ir standarta ieguvuma rinda simptomu pārbaudītājiem, 111 stila šķirošanas pakalpojumiem un [attālai pacientu uzraudzībai](../attālās-pacientu-uzraudzības-ekonomika/).

## Matemātika

```
Avoided attendances = population × (baseline rate − intervention rate)
Gross saving        = avoided attendances × unit cost per attendance
                      (+ avoided admissions × admission cost, counted separately)

Net saving          = gross saving − intervention cost − cost of new pathway usage
                      (redirected demand isn't free: a 111 call, a GP slot,
                       a virtual-ward day all have unit costs)
```

Cēloņsakarības apgalvojumam vajag salīdzinājumu: apmeklējumu rādītāji mainās ar tendenci un sezonu, tāpēc pirms/pēc vien neko nepierāda.

## Izstrādāts piemērs

HOPS attālās uzraudzības pakalpojums 3 000 augsta riska pacientiem. Saskaņotu kontroļu novērtējums rāda, ka ar paasinājumiem saistītie neatliekamās nodaļas apmeklējumi samazinās no 0,9 līdz 0,7 uz pacientu gadā, bet neatliekamās hospitalizācijas — no 0,5 līdz 0,42.

```
Avoided attendances = 3,000 × 0.2  = 600 × £300   = £180,000
Avoided admissions  = 3,000 × 0.08 = 240 × £3,800 = £912,000
Gross                                              £1,092,000/year

Costs: monitoring service £600,000; extra community-nurse responses £150,000
Net ≈ +£342,000/year — plus the QALY gains of exacerbations treated earlier.
```

Ievērojiet, ka hospitalizāciju rinda dominē: apmeklējumu novēršana vien reti atmaksā uzraudzības pakalpojumu; nauda ir *hospitalizāciju* novēršanā.

## Saistība ar programmatūras inženieriju

Tā ir **incidentu novēršanas ekonomika**. Novērojamības, kanārijputniņa izvietojumu un agrīnās brīdināšanas sistēmu vērtība ir novērsti "neatliekamās palīdzības apmeklējumi" — izsaukumi, kara istabas, sev-1 —, katrs ar pilnām izmaksām (inženiera stundas × likme + ietekme uz klientu). Der tie paši modelēšanas likumi: atskaitiet jaunā agrīnā ceļa izmaksas (brīdinājumu šķirošana nav bez maksas), uzmanieties no aizstāšanas (brīdinājumi, kas rada darbu, bet nenovērš incidentus, ir veselības trauksme, nevis veselība) un pierādiet pretfaktu ar kontroli (komandu incidentu rādītājiem ir tendence un regresija uz vidējo, tieši tāpat kā neatliekamajiem apmeklējumiem).

## Biežākās kļūdas

- **Regresija uz vidējo**: augsta riska kohortas, kas atlasītas sliktā gadā, uzlabojas arī neārstētas; saskaņotas kontroles vai pakāpienveida dizains ir būtiski.
- **Piedāvājuma radīts pieprasījums**: viegla digitālā šķirošana var *palielināt* kopējos kontaktus (zemāks slieksnis meklēt palīdzību), samazinot neatliekamās nodaļas daļu — skaitiet visas sistēmas izmaksas.
- **Apmeklējumu vērtēšana par vidējām izmaksām**, kad neatliekamās nodaļas fiksētās izmaksas nesamazinās — skatiet [robežizmaksas un vidējās izmaksas](../robežizmaksas-un-vidējās-izmaksas/).

## Avoti

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
