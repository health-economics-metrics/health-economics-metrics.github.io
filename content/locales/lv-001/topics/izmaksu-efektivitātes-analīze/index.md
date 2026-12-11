# Izmaksu efektivitātes analīze (CEA)

CEA salīdzina alternatīvu intervenču izmaksas pret vienu iznākumu, ko mēra **dabiskajās vienībās** — dzīves gados, atklātos gadījumos, novērstās hospitalizācijās, asinsspiediena mmHg samazinājumā. Tās rezultāts ir izmaksas par iznākuma vienību.

## Kāpēc tas ir svarīgi

CEA ir darba zirgs salīdzinājums, kad visi varianti vērsti uz vienu iznākumu. Tā atbild uz jautājumu "kurš no šiem X sasniegšanas veidiem ir naudas labākais izlietojums?" — bet *ne* "vai X vispār ir vērts sasniegt?" (tam vajag [izmaksu-ieguvumu analīzi](../izmaksu-ieguvumu-analīze/)) un *ne* "kā X salīdzinās ar nesaistītām prioritātēm?" (tam vajag [izmaksu-lietderības analīzi](../izmaksu-lietderības-analīze/) un vispārīgu iznākumu kā QALY).

## Matemātika

Salīdzinājuma statistika ir [ICER](../inkrementālā-izmaksu-efektivitātes-attiecība/) dabiskajās vienībās:

```
ICER = (Cost_A − Cost_B) / (Effect_A − Effect_B)
     = £ per additional case detected / admission avoided / etc.
```

Procedūra: definējiet iznākuma vienību; novērtējiet katra varianta izmaksas no vienas [perspektīvas](../analīzes-perspektīva/) vienā [laika horizontā](../laika-horizonts/); izslēdziet dominētos variantus ([efektivitātes robeža](../dominance-un-efektivitātes-robeža/)); aprēķiniet inkrementālās attiecības gar robežu.

## Izstrādāts piemērs

Trīs veidi, kā 100 000 populācijā atrast nediagnosticētu priekškambaru fibrilāciju:

```
Option                    Cost        Cases found
Opportunistic pulse checks £150,000       300
Pharmacy screening events  £400,000       520
Wearable-based screening   £900,000       610

ICER pharmacy vs pulse:  (400k−150k)/(520−300) = £1,136 per additional case
ICER wearable vs pharmacy:(900k−400k)/(610−520) = £5,556 per additional case
```

Vai £5 556 par papildu gadījumu ir "tā vērts", atkarīgs no atrasta gadījuma vērtības (turpmāka insulta novēršana) — CEA variantus ranžē, bet pieņemšanas lēmumam vajag šo ārējo vērtējumu. Ievērojiet, ka valkājamās ierīces varianta *vidējās* izmaksas par gadījumu (900k/610 = £1 475) izskatās labi; paplašināšanas lēmumam godīgais skaitlis ir *inkrementālie* £5 556.

## Saistība ar programmatūras inženieriju

CEA ir pareizais paraugs, kad variantiem ir viens iznākums: izmaksas par novērstu nestabilu testu trīs uzlabošanas pieejās; izmaksas par novērstu incidentu starp novērojamības piegādātājiem; izmaksas par veiksmīgu izvietojumu CI arhitektūrās. Disciplīna, ko tā uzliek — viena paziņota iznākuma vienība, inkrementālas (ne vidējas) attiecības, dominētie varianti izslēgti vispirms —, nogalina lielāko daļu sliktu piegādātāju salīdzinājumu, pirms sākas saruna par cenām.

## Biežākās kļūdas

- **Variantu ar atšķirīgiem iznākumiem salīdzināšana** ("atrastie gadījumi" pret "apmierinātība") vienā CEA — tam vajag [izmaksu-seku analīzi](../izmaksu-seku-analīze/) vai vispārīgu iznākumu.
- **Vidējās rentabilitātes attiecības** tur, kur vajag inkrementālās (valkājamo ierīču piemērs augstāk).
- **Glaimojoši izvēlētas iznākuma vienības**: "ģenerētie brīdinājumi" ir izlaide, nevis iznākums; uzstājiet uz vienībām, kurām ir vērtība.

## Avoti

- CDC POLARIS: cost-effectiveness analysis. <https://www.cdc.gov/policy/polaris/economics/cost-effectiveness/index.html>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/cost-effectiveness-analysis/>
