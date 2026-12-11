# Pacientu ziņotie iznākumi (PROM, PREM, MCID)

PROM ir standartizēti instrumenti, kuros pacienti paši ziņo par savu veselības stāvokli (simptomiem, funkcionēšanu, dzīves kvalitāti); PREM fiksē aprūpes *pieredzi*. **MCID** — minimālā klīniski nozīmīgā atšķirība — ir mazākā punktu izmaiņa, ko pacienti patiešām uztver kā labumu: latiņa, kas jāpārvar katram apgalvotam uzlabojumam.

## Kāpēc tas ir svarīgi

PROM ir digitālās veselības galvenā efektivitātes valūta: lietotnes reti kustina mirstību, bet var ticami kustināt validētus simptomu rādītājus. Nozīmīgo instrumentu ir maz, un tie ir standartizēti — **PHQ-9** (depresija, 0–27; smaguma robežas 5/10/15/20), **GAD-7** (trauksme, 0–21; robežas 5/10/15), **EQ-5D** (lietderība [QALY](../kvalitātei-koriģēts-dzīves-gads/) aprēķinam) —, un regulatori, HTA iestādes un maksātāji tos pieņem tieši tāpēc, ka tie ir salīdzināmi starp produktiem un pētījumiem. MCID ir godīguma vārti: PHQ-9 MCID ≈ 5 punkti, GAD-7 ≈ 4, EQ-5D indeksam parasti ~0,03–0,08 — statistiski nozīmīga 1,5 punktu PHQ-9 izmaiņa lielā izlasē ir *reāla, bet klīniski bezjēdzīga*, un pierādījumu recenzents to pateiks.

## Matemātika

```
PROM scoring: instrument-specific sums (e.g., PHQ-9 = Σ 9 items × 0–3)

MCID estimation:
  anchor-based:      score change among patients who report "somewhat better"
  distribution-based: ≈ 0.5 × SD of baseline scores (rough heuristic)

Response rate framing (for trials and dossiers):
  responder = patient improving ≥ MCID (or ≥50% for PHQ-9 convention)
  NNT = 1 / (responder rate_treatment − responder rate_control)
  — see number-needed-to-treat.md
```

## Izstrādāts piemērs

Depresijas atbalsta lietotne, RCT pret gaidīšanas sarakstu, 12 nedēļas:

```
PHQ-9 change: app −6.2 points, control −2.1 → adjusted difference −4.1
MCID check: 4.1 < 5 → mean difference below MCID; report responders instead:
  responders (≥5-point drop): app 48%, control 22% → ARR 26%
  NNT = 1/0.26 ≈ 4 — four users treated per additional clinical response

Economic bridge: responders' EQ-5D gain 0.06 sustained 6 months
  = 0.03 QALYs; per 1,000 users: 260 extra responders × 0.03 = 7.8 QALYs
  ≈ £156,000–£234,000 of health value at NICE thresholds
```

Atbildētāju/NNT ietvars iztur pārskatu tur, kur vidējā atšķirība zem MCID būtu noraidīta.

## Saistība ar programmatūras inženieriju

PROM ir datu vākšanas problēma, ko programmatūra var atrisināt kā neviens cits: instrumenti lietotnē sasniedz pabeigšanas rādītājus un garengriezuma blīvumu, kādu papīrs nekad nesasniedza, ikdienas produkta telemetriju pārvēršot HTA līmeņa pierādījumos ([EQ-5D](../eq-5d/) ir pieci ekrāni). Inženierijas likumi: lietojiet validēto instrumentu *vārds vārdā* (pārformulēšana to padara nederīgu — attiecas licencēšana); mērījumus plānojiet pēc protokola, nevis iesaistes ērtuma (mērot tikai aktīvos lietotājus, rodas izdzīvojušo nobīde — skatiet [noturēšanu](../noturēšana-un-aiziešana/)); un instrumenta datus versiju fiksējiet kā jebkuru shēmu — formulējuma maiņa pētījuma vidū ir datu bojājums. PREM atbilst CSAT/NPS stila instrumentiem, un der tā pati mācība: kur auditorija ir maksātājs, standartizēts pārspēj paštaisītu. Par darba produktivitātei specifisku instrumentu skatiet [WPAI](../darba-produktivitātes-un-aktivitāšu-traucējumi/).

## Biežākās kļūdas

- **Statistiski nozīmīgs, bet zem MCID**, pasniegts kā klīnisks ieguvums — jomas izplatītākā inflācija.
- **Regresija uz vidējo**: lietotāji pievienojas simptomu maksimumā; vienas grupas pirms/pēc stipri pārspīlē — salīdzinājums nav apspriežams.
- **Instrumentu iepirkšanās**: palaist PHQ-9, GAD-7 un WHO-5 un ziņot to, kurš pakustējās — galveno reģistrējiet iepriekš.
- **Spiediens digitālās aptaujās**: lietotāju pastumšana uz labvēlīgām atbildēm sabojā instrumentu (un recenzenti zina bāzes rādītājus).

## Avoti

- MCID estimation review (EQ-5D). <https://pmc.ncbi.nlm.nih.gov/articles/PMC10526144/>
- PROMs vs PREMs primer. <https://www.forcetherapeutics.com/blog/whats-the-difference-between-pros-proms-pro-pms-and-prems>
- Kroenke K, et al. PHQ-9 validation literature. <https://pubmed.ncbi.nlm.nih.gov/11556941/>
