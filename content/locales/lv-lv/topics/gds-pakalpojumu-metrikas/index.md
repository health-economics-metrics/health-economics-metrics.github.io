# GDS pakalpojumu metrikas

Apvienotās Karalistes Valdības digitālā dienesta (GDS) pakalpojumu rokasgrāmata katram valdības digitālajam pakalpojumam prasa četrus KPI: **izmaksas uz transakciju, lietotāju apmierinātību, pabeigšanas rādītāju un digitālo pārņemšanu**. Kopā tie ir publiska digitāla pakalpojuma minimālā ekonomika — un paraugs, ko manto NHS digitālie pakalpojumi.

## Kāpēc tas ir svarīgi

GDS metrikas kodē kanālu pārbīdes biznesa pamatojumu, kas finansēja valdības digitalizācijas desmitgadi: Digital Efficiency Report konstatēja, ka digitālas transakcijas ir ~20 reizes lētākas par telefonu un ~50 reizes lētākas par klātienes (pašvaldību skaitļi: tīmeklis £0,15, telefons £2,83, klātienē £8,62). Taču ietaupījumi materializējas tikai tad, kad cilvēki digitālo ceļu *pabeidz* (pabeigšanas rādītājs) *dārgā kanāla vietā* (pārņemšana) — četri KPI ir viens ekonomisks modelis, nevis četri paneļi.

## Matemātika

```
Cost per transaction = total service cost / completed transactions
Completion rate      = completed / started transactions × 100
Digital take-up      = digital transactions / all-channel transactions × 100
User satisfaction    = % satisfied+very satisfied (5-point, in-service survey)

Channel-shift saving = volume × take-up shift × (cost_old_channel − cost_digital)
… minus failure demand: (1 − completion rate) × fallback channel cost
```

## Izstrādāts piemērs

NHS pierakstu pārvaldības pakalpojums: 2 milj. transakciju gadā, pašlaik 70% pa telefonu (£3,20 zvans) / 30% digitāli (£0,25). Pārveide digitālo pārņemšanu paaugstina līdz 55% un pabeigšanu no 84% līdz 93%:

```
Take-up shift saving = 2M × 0.25 × (3.20 − 0.25) = £1,475,000/year

Failure-demand saving: failed digital journeys fall back to phone
  before: 2M × 0.30 × 0.16 × £3.20 = £307,200
  after:  2M × 0.55 × 0.07 × £3.20 = £246,400
  net £60,800/year — completion improvements protect the take-up gains

Satisfaction is the leading indicator: dissatisfied users revert to phone,
so a satisfaction drop forecasts take-up decay before it appears.
```

## Saistība ar programmatūras inženieriju

Šie četri KPI ir produkcijas līmeņa [izmaksu-seku tabulas](../izmaksu-seku-analīze/) piemērs: viena izmaksu metrika, trīs iznākumu metrikas, nekad nesabrukušas vienā punktu skaitā. Produkta inženieriem darbības mācības: **pabeigšanas rādītājs ir piltuves instrumentēšanas problēma** (katru pamešanas punktu var atrast un salabot); **izmaksas uz transakciju ir [mākoņa vienības ekonomika](../mākoņa-vienības-ekonomika/)** plus personāla atbalstītā kanāla izmaksas; **pārņemšana ir maskēta vienlīdzības metrika** — lietotāji, kas nevar vai negrib pārslēgt kanālu, nesamērīgi bieži ir veci, ar invaliditāti un trūkumcietēji, tāpēc agresīva kanālu slēgšana "ietaupījumu" pārvērš piekļuves kaitējumā (skatiet [sasniedzamību un vienlīdzību](../sasniedzamība-un-vienlīdzība/)). KPI publicēšana (GOV.UK to dara pa pakalpojumiem) pati ir mehānisms: caurspīdīgums disciplinē prognozes tāpat kā [ieguvumu realizācijas](../ieguvumu-realizācija/) revīzijas.

## Biežākās kļūdas

- **Pārņemšana ar piespiedu**: telefona līnijas slēgšana paaugstina pārņemšanu un uzmet neizdevušos pieprasījumu priekšējās līnijas darbiniekiem; mēriet visas sistēmas izmaksas.
- **Pabeigšanas mērīšana no 2. lapas**: piltuves sākšana pēc aiziešanas punkta glaimo rādītājam.
- **Izmaksas uz transakciju, ignorējot atbalstītā digitālā atbalstu** un neizdevušos pieprasījumu apstrādi.
- **Apmierinātības aptaujas tikai veiksmīgas pabeigšanas brīdī** — neapmierinātie lielākoties aptauju nekad nesasniedz.

## Avoti

- GOV.UK Service Manual, measuring success / mandatory KPIs. <https://www.gov.uk/service-manual/measuring-success/data-you-must-publish>
- Digital Efficiency Report. <https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report>
