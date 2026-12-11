# Mākoņa vienības ekonomika (FinOps)

Mākoņa vienības ekonomika neapstrādātus mākoņa izdevumus pārvērš **izmaksās par izlaides vienību** — uz klientu, uz transakciju, uz atrisinātu gadījumu, uz token. Tā ir FinOps spēja, kas "mūsu AWS rēķins ir £400 tūkst. mēnesī" pārvērš par "viena pacienta apkalpošana maksā £0,83".

## Kāpēc tas ir svarīgi

Kopējie izdevumu skaitļi nevar atbildēt uz svarīgajiem jautājumiem: vai produkts kļūst efektīvāks vai mazāk efektīvs? Vai izaugsme uzlabo vai sagrauj peļņas normu? Cik mums jāprasa? Vienības izmaksas atbild uz visiem trim. Tieši digitālajā veselībā "izmaksas par atrisinātu gadījumu" *ir* veselības dienesta vienības izmaksas — tieši salīdzināmas ar [National Cost Collection](../nacionālais-tarifs-un-vienības-izmaksas/) skaitļiem, ko pasūtītājs lieto jebkuram citam pakalpojumam, tāpēc tā ir dabiska valoda digitālo ceļu cenu noteikšanai pret tradicionālajiem.

## Matemātika

```
Unit cost = total allocated cost (incl. shared/platform costs) / units delivered

Two families:
  resource-efficiency units: cost/GB stored, cost/vCPU-hour, cost/token,
                             cost/build-minute
  business units:            cost/customer, cost/transaction, cost/consultation,
                             cost/case-resolved

Marginal vs average discipline applies (marginal-vs-average-cost.md):
committed/reserved spend makes marginal unit cost ≈ 0 until the next
commitment step — price expansion decisions at marginal, efficiency
trends at average.
```

## Izstrādāts piemērs

Digitālās šķirošanas pakalpojums: mākoņa izdevumi £62 000 mēnesī (skaitļošana £30 tūkst., dati £18 tūkst., koplietotās platformas piešķīrums £14 tūkst.), 380 000 šķirošanas epizodes mēnesī:

```
Average cost per episode = 62,000 / 380,000 ≈ £0.163

Commissioner comparison: telephone triage ≈ £8–12/call, GP consultation ≈ £42
→ digital episode runs at ~2% of the cheapest human alternative — the
channel-shift economics of gds-service-metrics.md, from the cost side.

Trend check: last year £0.21/episode at 240k episodes → improving scale
economics (fixed platform costs amortizing), worth a headline in the QBR.
```

## Saistība ar programmatūras inženieriju

Vienības ekonomika ir vieta, kur inženierijas izvēles kļūst finansēm saprotamas: arhitektūra, kas uz pusi samazina izmaksas par epizodi, ir cenu priekšrocība; tāda, kas mērogojas superlineāri, ir laika bumba, redzama tikai šajā metrikā. Prakses, kas pārnesamas no veselības izmaksu aprēķiniem: **publicējiet piešķiršanas likumus** (koplietotās izmaksas sagrozīja vienības skaitļus, līdz PLICS standartizēja pacienta līmeņa izmaksu aprēķinu — jūsu platformas izmaksu piešķiršanai vajag tādu pašu stingrību); **izvēlieties vienības, kurās domā pircējs** (pasūtītāji pērk epizodes, nevis vCPU); un vienības izmaksas padodiet katram [ICER](../inkrementālā-izmaksu-efektivitātes-attiecība/) un [budžeta ietekmes](../budžeta-ietekmes-analīze/) modelim kā autoritatīvo izmaksu saucēju. MI funkcijām vienība ir token — skatiet [secinājumu vienības ekonomiku](../secinājumu-vienības-ekonomika/).

## Biežākās kļūdas

- **Koplietoto izmaksu ignorēšana**: vienības izmaksas bez platformas, drošības un dežūru piešķīrumiem novērtē par zemu par 30–50% un revīzijā sabrūk.
- **Iedomības saucēji**: "izmaksas par API izsaukumu" glaimo; "izmaksas par pabeigtu pacienta epizodi" informē.
- **Robežlēmumu cenošana pēc vidējām izmaksām**: komandu aplikšana ar vidējām vienības izmaksām par lietojumu, kas robežā ir bez maksas, rada izšķērdēšanas novēršanas teātri (par NHS versiju šai stimulu kļūdai skatiet [nacionālo tarifu](../nacionālais-tarifs-un-vienības-izmaksas/)).

## Avoti

- FinOps Foundation, unit economics. <https://www.finops.org/framework/capabilities/unit-economics/>
- FinOps Foundation, introduction to cloud unit economics. <https://www.finops.org/wg/introduction-cloud-unit-economics/>
