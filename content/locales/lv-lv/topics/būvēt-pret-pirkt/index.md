# Būvēt pret pirkt

Būvēt pret pirkt ir strukturēts salīdzinājums starp pašu izstrādi un komerciālu iegādi pēc diskontētām [TCO](../kopējās-īpašumtiesību-izmaksas/), piegādes laika un riska. Empīriskie sākuma pieņēmumi ir vienpusīgi: **faktiskās būvēšanas izmaksas parasti pārsniedz prognozes par 30–40%**, pirktie risinājumi ieviešami par 40–60% ātrāk, un MIT 2025. gada GenAI pētījums atrada, ka pirktie MI rīki izdodas ~67% gadījumu, bet pašu būvētie — apmēram trešdaļu tik bieži.

## Kāpēc tas ir svarīgi

Veselības sistēmas ar šo lēmumu saskaras pastāvīgi (NHS valodā "būvēt vai pasūtīt"), un inženierijas organizācijas to sistemātiski dara nepareizi būvēšanas virzienā — jo būvētāji novērtē būvēšanu, nevis [TCO](../kopējās-īpašumtiesību-izmaksas/), un jo būvēt ir jautrāk. Ekonomiskais ietvars piespiež godīgu salīdzinājumu: abus variantus novērtē vienā horizontā, abus koriģē pēc riska, un *laika atšķirību novērtē kā [kavējuma izmaksas](../kavējuma-izmaksas/)* — loceklis, kas visbiežāk izšķir atbildi un visbiežāk tiek izlaists.

## Matemātika

```
Compare over the same 3–5 year horizon, discounted:

NPV_option = PV(benefits, shifted by time-to-value) − PV(TCO)

Risk adjustments (Green Book "optimism bias" pattern):
  build cost × 1.3–1.4        (overrun prior)
  build time-to-value + 40–60% (deployment delay prior)
  buy: add integration reality-check and exit costs instead

Decision drivers, in the order they usually decide:
  1. differentiation — is this capability your product, or plumbing?
  2. time-to-value × CoD
  3. risk-adjusted TCO
```

## Izstrādāts piemērs

Trestam vajag e-piekrišanas sistēmu. Pirkt: £150 tūkst. gadā SaaS, darbojas pēc 3 mēnešiem. Būvēt: novērtēts £600 tūkst. + £120 tūkst. gadā uzturēšanai, darbojas pēc 12 mēnešiem.

```
Risk-adjusted build: 600k × 1.35 = £810k; time-to-value ≈ 18 months
5-yr TCO:  buy = 150k × 5 = £750k
           build = 810k + 120k × 5 = £1,410k
Delay term: consent digitization saves £25k/month; build arrives 15 months
            later → CoD = 15 × 25k = £375k

Effective comparison: £750k vs £1,785k — buy wins by ~£1M, and the largest
single term after the build itself is the delay cost nobody had priced.
```

Būvēšana joprojām ir pareiza, kad spēja ir atšķirīga (jūsu produkta galvenais algoritms), kad neviens piegādātājs neizpilda stingru ierobežojumu (klīniskā drošība, datu atrašanās vieta) vai kad piesaistes risks ir smags un novērtēts.

## Saistība ar programmatūras inženieriju

Pārnesamā veselības ekonomikas disciplīna ir trīskārša: **uz sākuma pieņēmumiem balstīta riska korekcija** (30–40% pārtēriņa uzcenojums ir programmatūras Green Book optimisma nobīde — piemērojiet to mehāniski, argumentējiet par izņēmumiem, nevis no tiem); **salīdzinājuma godīgums** (alternatīva būvēšanai nav "nekas", tā ir labākais pieejamais pirkums — skatiet [alternatīvās izmaksas](../alternatīvās-izmaksas/)); un **ekvivalences pārbaude pirms izmaksu salīdzinājuma** (ja pirkšana un būvēšana patiešām izpilda vienu specifikāciju, tā ir [izmaksu minimizācijas analīze](../izmaksu-minimizācijas-analīze/) un uzvar lētākā; ja nē, iznākumu atšķirība jānovērtē, nevis jāapgalvo).

## Biežākās kļūdas

- **Piegādātāja kataloga cenas salīdzināšana ar riskam nekoriģētu būvēšanas novērtējumu** — dubulta glaimošana būvēšanai.
- **Nulles cena iekšējam darbaspēkam** ("komanda jau ir šeit").
- **Nenovērtēta piesaiste abos virzienos**: piegādātāja izejas izmaksas, bet arī būvētā risinājuma autobusa faktors un uzturēšanas ilgums.
- **Identitātes virzīta būvēšana**: "tas ir mūsu kodols" apgalvots par santehniku — pārbaudiet atšķirīgumu pēc tā, vai klienti to pamanītu.

## Avoti

- Build-vs-buy TCO analyses. <https://neontri.com/blog/build-vs-buy-software/>
- MIT GenAI divide findings (buy-vs-build success rates). <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- HM Treasury Green Book (optimism bias). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
