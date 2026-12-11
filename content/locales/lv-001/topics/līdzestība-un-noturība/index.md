# Līdzestība un noturība

Līdzestība ir tas, cik cieši faktiskais lietojums atbilst izrakstītajam (intensitāte); noturība — cik ilgi lietojums turpinās līdz pārtraukšanai (ilgums). Farmācijai ir standartizēti mēri — **MPR** un **PDC**, ar ≥80% kā konvencionālo "līdzestīgs" latiņu — un digitālās terapijas manto gan jēdzienus, gan problēmu: līdzestība ir reizinātājs starp efektivitāti un realizēto vērtību.

## Kāpēc tas ir svarīgi

Maksātāji jau darbojas pēc šiem skaitļiem: PDC ≥80% baro ASV Medicare Star Ratings, kas kustina reālus maksātāju ienākumus — līdzestība ir finansiāli nesoša infrastruktūra, nevis mīksta metrika. Digitālajām terapijām aina atkārtojas: DiGA dati rāda spēcīgu recepšu apjomu ar vāju ilgstošu līdzestību, un uz iznākumiem balstīta DTx cenošana (Vācijā no 2026) maksās pēc līdzestības vārtotiem rezultātiem. Konceptuālais uzlabojums no digitālās veselības pētījumiem: **efektīva iesaiste** — *pietiekama* iesaiste paredzētā iznākuma sasniegšanai — un tās secinājums, **minimālā efektīvā deva**, kas katrai intervencei noteikta empīriski, nevis pieņemta kā "vairāk".

## Matemātika

```
MPR = Σ days' supply dispensed / days in period × 100   (can exceed 100%;
      overestimates via early refills)
PDC = days covered by supply / days in period × 100     (capped at 100%;
      the conservative, CMS-preferred estimator)
Digital adherence = actual usage events / prescribed usage events × 100
Persistence       = days from initiation to discontinuation
                    (report % persistent at N months; survival methods)

Value gating: realized outcome ≈ efficacy × g(adherence)
  where g is the dose-response function; below the minimum effective
  dose, g ≈ 0 — cost incurred, benefit forfeited
```

## Izstrādāts piemērs

Digitāls KBT bezmiegam, izrakstīts kā 6 moduļi 6 nedēļās; pētījuma efektivitāte 0,025 QALY tiem, kas pabeidz ≥4 moduļus (empīriski noteiktā minimālā efektīvā deva):

```
1,000 prescriptions at £250 → £250,000 payer spend
Module completion: ≥4 modules 38%; 1–3 modules 34%; zero modules 28%

QALYs realized = 1,000 × 0.38 × 0.025 = 9.5
Cost per QALY  = 250,000 / 9.5 ≈ £26,300 — marginal at NICE thresholds

Adherence engineering (reminders redesign, session shortening) lifts
≥4-module completion to 50%: 12.5 QALYs → £20,000/QALY. The product
crossed the funding threshold without touching the therapy content.
```

2026. gada stila snieguma cenošanā tā pati pārbīde tieši kustina *ienākumus* — līdzestības inženierija kļūst par komerciālo ceļvedi.

## Saistība ar programmatūras inženieriju

Divas vārdnīcas saplūst vienā jēdzienā: programmatūras analītika ([aktivācija](../aktivācija-un-pārņemšana/), [lipīgums](../iesaistes-metrikas/), [noturēšana](../noturēšana-un-aiziešana/)) un klīniskā farmācija (MPR, PDC, noturība) abas mēra ekspozīciju intervencei — kartējiet produkta notikumus uz klīnisko vārdnīcu, un maksātāji var lasīt jūsu paneļus. Inženierijai pieder līdzestības sviras: atgādinājumu loģika (stulbi ikdienas signāli māca atmest; adaptīvs laiks to nedara), sesijas izmaksas (20 minūšu moduli pabeidz retāk nekā 3×7 minūšu), un berzes telemetrija, kas atrod, *kur* protokolā lietotāji atkrīt. No pirmās dienas instrumentējiet devas un atbildes sakarību — minimālās efektīvās devas analīzei, kas vārto visu ekonomisko modeli, vajag ar iznākumu saistītus lietojuma datus, ko var savākt tikai produkts.

## Biežākās kļūdas

- **MPR/PDC sajaukšana**: MPR uzpūš; norādiet, kurš novērtētājs, un visam, kas iet maksātājam, lietojiet PDC.
- **Līdzestība metrikai, nevis terapijai**: atvēršanas skaitītas kā devas (skatiet [iesaistes metrikas](../iesaistes-metrikas/)).
- **"Vairāk ir labāk" iesaistes mērķi**, kur intervencei ir galīga deva — absolvēšana ir panākums, mūžīgs lietojums nav.
- **Efektivitātes apgalvojumi, kas balstīti izdzīvojušajos**: līdzestīgo iznākumos ir atlases efekti (līdzestīgie atšķiras); godīgam cēloņsakarības novērtējumam vajag randomizāciju vai rūpīgu korekciju.

## Avoti

- MPR vs PDC. <https://phslrx.com/medication-adherence-metrics/>
- Yardley L, et al., effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
- DiGA adherence findings, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
