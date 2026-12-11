# Vācijas DiGA ātrais ceļš

DiGA (Digitale Gesundheitsanwendungen) ir Vācijas likumā noteiktais "lietotņu uz receptes" ceļš — pasaulē pirmā nacionālā sistēma, kurā ārsti izraksta apstiprinātas veselības lietotnes un obligātajai apdrošināšanai tās jāatlīdzina. Tas ir vadošais dzīvais eksperiments, kā nacionālā mērogā maksāt par digitālajām terapijām.

## Kāpēc tas ir svarīgi

DiGA ar likumu (DVG, 2019) atbildēja uz jautājumu, ko uzdod katrs digitālās veselības uzņēmums — "kas patiesībā maksās?". Dizains ir ievērības cienīgs:

- **Ātrs lēmums**: BfArM (regulatoram) jālemj 3 mēnešos.
- **Pagaidu iekļaušana**: lietotnes var būt sarakstā 12 mēnešus, *vēl vācot pierādījumus* — pelnot ienākumus pētījuma laikā.
- **Pierādījumu termiņš**: pierādiet "pozitīvu veselības aprūpes efektu" (medicīnisku ieguvumu vai pacientam nozīmīgu strukturālu/procesuālu uzlabojumu) ar salīdzinošu pētījumu — parasti RCT — vai tiksiet izslēgti. Aptuveni puse pagaidu ierakstu nepāriet pastāvīgajā.
- **Cenu noteikšana**: pirmā gada cenu ražotājs nosaka brīvi; pēc tam to apspriež ar apdrošinātāju federāciju. Mediānā sākotnējā 3 mēnešu cena ap €500; uz veiktspēju balstītas cenu daļas ienāk no 2026. gada.

Tirgus realitātes pārbaude (pētījums līdz 2024. gada beigām): ~68 lietotnes sarakstā, &gt;1 milj. kumulatīvi izrakstītu recepšu, ~81% recepšu aktivētas, ~€234 milj. kumulatīvi apdrošinātāju izdevumi — reāls tirgus, bet pieticīgs pret ažiotāžu, un līdzestība pēc aktivācijas joprojām ir vājā vieta.

## Matemātika

Komerciālais modelis, ko rēķina katrs DiGA dibinātājs:

```
Revenue = prescriptions × activation rate × price per prescription period
Evidence cost = pivotal RCT (typically €1M–3M) within the 12-month window
Expected value = P(evidence succeeds) × steady-state revenue − evidence cost

With ~50% conversion failure, P must be honestly assessed — half the field
spends the RCT money and loses the listing.
```

## Izstrādāts piemērs

Depresijas pārvaldības lietotne pagaidu sarakstā iekļaujas par €450 ceturksnī:

```
Year 1: 20,000 prescriptions × 81% activation × €450 ≈ €7.3M revenue
RCT cost: €2M, running concurrently
Outcome A (evidence positive): permanent listing, negotiated price ~€380,
  steady state 60,000 scripts/yr ≈ €18.5M/yr
Outcome B (evidence fails): delisted at month 12; revenue stops.
```

Pagaidu gads finansē pierādījumu radīšanu — ceļa galveno jauninājumu. Salīdziniet ar tradicionālo secību (vispirms pierādījumi, ienākumi pēc gadiem), kas badina tieši tos produktus, kurus DiGA vēlas redzēt.

## Saistība ar programmatūras inženieriju

DiGA modelis — **pagaidu ieviešana ar iepriekš reģistrētu panākumu metriku un automātisku izbeigšanos** — ir tieši kopējams inženierijas rīku pārvaldībā: piegādājiet rīku produkcijas lietotājiem 12 mēnešus, iepriekš reģistrējiet metriku (izmērīts ietaupītais laiks, incidentu samazinājums), automātiski izbeidziet, ja pierādījumi neparādās. Tas atrisina pilotprojekta paradoksu (rīkiem, kam vērtības pierādīšanai vajag mērogu, mērogu nekad nedod), nepiešķirot nepierādītai tehnoloģijai pastāvīgu vietu. 81% aktivācijas un zemas līdzestības dati nes arī produkta mācību: recepte (vai vadības rīkojums) dabū instalācijas; ilgstošu lietošanu dabū tikai produkta kvalitāte — skatiet [līdzestību un noturību](../līdzestība-un-noturība/).

## Biežākās kļūdas

- **Iekļaušanas uztveršana par finiša līniju** — receptēm vajag izrakstītāju uzticību; daudziem sarakstā esošiem DiGA ir niecīgs apjoms.
- **Pētījuma jaudas par zemu iestatīšana**, lai ietaupītu naudu ienākumu gadā — viltus ekonomija, kas izskaidro lielu daļu 50% neveiksmes rādītāja.
- **Modeļa pārnešana bez maksātāja**: DiGA darbojas, jo atlīdzināšana ir likumā noteikta; kopija bez obligātas samaksas ir tikai pilotprogramma.

## Avoti

- Analysis of the DiGA market, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- DiGA pricing trends, npj Digital Medicine 2025. <https://www.nature.com/articles/s41746-025-01879-6>
- BfArM, Digital Health Applications. <https://www.bfarm.de/EN/Medical-devices/Tasks/DiGA-and-DiPA/Digital-Health-Applications/_node.html>
