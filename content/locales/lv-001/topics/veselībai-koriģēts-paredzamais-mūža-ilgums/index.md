# Veselībai koriģēts paredzamais mūža ilgums (HALE)

HALE ir populācijas līmeņa kopsavilkums: gadu skaits, ko cilvēks var sagaidīt nodzīvot *pilnīgā veselībā*, atskaitot slimībā vai invaliditātē pavadītos gadus. Globālais HALE dzimšanā bija aptuveni 61,9 gadi pret paredzamo mūža ilgumu 73,3 (PVO, 2019. gada dati) — cilvēce savu pēdējo desmitgadi vidēji nodzīvo nepilnā veselībā.

## Kāpēc tas ir svarīgi

HALE ir nacionālās un globālās veselības politikas ziemeļzvaigznes metrika — "veselīgas novecošanas" mērķu skaitītājs, un atklātā atstarpe (paredzamais mūža ilgums mīnus HALE) ir slogs, ko profilakse, agrīna iejaukšanās un hronisku slimību pārvaldība cenšas aizvērt. Ministrijas līmeņa digitālās veselības stratēģijas pamato HALE izteiksmē; lietotņu, skrīninga pakalpojumu un uzraudzības programmu portfelis galu galā saplūst šeit.

## Matemātika

Standarta aprēķins ir **Salivana metode**:

```
HALE_age_x = Σ (life-table person-years at each age ≥ x × proportion in full health)
             / survivors at age x

"proportion in full health" = 1 − Σ (prevalence_condition × disability weight)
```

Ieejas: standarta dzīvildzes tabula plus veselības stāvokļu izplatība un invaliditātes svari (no Globālā slimību sloga datiem). HALE ir saistīts ar [DALY](../invaliditātei-koriģēts-dzīves-gads/) — populācijas DALY slogs un HALE atstarpe ir divi skatījumi uz to pašu zaudēto veselību.

## Izstrādāts piemērs

Nacionāla digitāla hipertensijas programma: 500 000 reģistrēto, vidējā asinsspiediena kontrole uzlabojas tik daudz, ka insulta sastopamību samazina par 0,2 procentpunktiem gadā. Modelējot kohortas mūžā, novērstie insulti saglabā 15 000 invaliditātes svērtu gadu (YLD ar svaru 0,32 plus YLL no nāvējošiem insultiem).

```
HALE contribution ≈ 15,000 healthy years / 500,000 people
                  ≈ 0.03 years (≈ 11 days) of HALE per enrolled person
```

Vienpadsmit dienas izklausās maz — bet populācijas mērogā tā nacionālās metrikas patiešām kustas: ministrijas pērk miljoniem niecīgu ieguvumu uz cilvēku. Šī aritmētika arī parāda, kāpēc **sasniedzamība dominē**: divreiz efektīvāka intervence ar desmito daļu dalībnieku HALE pakustina piecreiz mazāk. Skatiet [sasniedzamību un vienlīdzību](../sasniedzamība-un-vienlīdzība/).

## Saistība ar programmatūras inženieriju

HALE ir flotes veselības metrikas modelis: **paredzamais kalpošanas laiks × daļa no tā, kas pavadīta veselībā**. Platformas komanda var aprēķināt "paredzamo veselīgo kalpošanas laiku" visā īpašumā — gadus, cik pakalpojumam jādarbojas, atskaitot laiku degradētā, novecinātā vai incidentu stāvoklī (svari no SLO neizpildes). Tas uzticamību pārformulē no punktveida pieejamības uz veselību visā mūžā un virza uzlabojumus uz sistēmām, kas velk īpašuma HALE uz leju.

## Biežākās kļūdas

- **HALE mainās lēni un daudzu cēloņu dēļ** — neviena atsevišķa intervence "nepakustina HALE" izmērāmi; apgalvojiet modelēto ieguldījumu, nevis nacionālo statistiku.
- **Izplatības dati atpaliek** par gadiem; jaunākie ieguvumi oficiālajā HALE neparādīsies.
- **HALE salīdzināšana starp valstīm** ar atšķirīgu veselības stāvokļu mērīšanu ir bīstama; lietojiet to garengriezumā vienā sistēmā.

## Avoti

- WHO indicator registry: HALE. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/66>
- Global Burden of Disease study (IHME). <https://www.healthdata.org/research-analysis/gbd>
