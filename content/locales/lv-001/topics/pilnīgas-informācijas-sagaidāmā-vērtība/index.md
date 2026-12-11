# Pilnīgas informācijas sagaidāmā vērtība (EVPI)

EVPI ir maksimālā summa, ko lēmuma pieņēmējam vajadzētu maksāt, lai pirms lēmuma novērstu nenoteiktību — formāla cena atbildei "vispirms veiksim pētījumu".

## Kāpēc tas ir svarīgi

Veselības sistēmas pastāvīgi saskaras ar izvēli: ieviest tagad ar nepilnīgiem pierādījumiem vai vispirms finansēt papildu pētījumus. EVPI otrajam variantam piešķir skaitli. Ja EVPI ir £50 000 un piedāvātais pētījums maksā £2 miljonus, ieviesiet tagad. Ja EVPI ir £20 miljoni, pētījums ir izdevīgs darījums. Tas pats jautājums — "vai pirms izvēršanas vajag pilotprojektu?" — rodas ikvienā uzņēmuma rīka lēmumā, un gandrīz neviens to nenovērtē. Par iespēju paplašināt projektu vēlāk, nevis iespēju vispirms savākt informāciju, skatiet [reālo iespēju vērtēšanu](../reālo-iespēju-vērtēšana/).

## Matemātika

EVPI ir atstarpe starp lemšanu ar pilnīgu paredzēšanu un lemšanu tagad, balstoties uz sagaidāmo:

```
EVPI = E_θ[ max_j NMB(j, θ) ]  −  max_j E_θ[ NMB(j, θ) ]

θ        = uncertain parameters (with their joint distribution)
NMB(j,θ) = net monetary benefit of option j given θ
```

Pirmais loceklis: labākās izvēles ieguvuma vidējais katrā iespējamajā pasaulē (jūs vienmēr izvēlaties pareizi). Otrais loceklis: tā viena varianta ieguvums, kas vidēji ir labākais (jums jāapņemas tagad). EVPI vienmēr ≥ 0. Populācijas EVPI reizina ar skarto lēmumu skaitu. Aprēķina tieši no [PSA](../varbūtīgā-jutīguma-analīze/) izlozēm.

## Izstrādāts piemērs

Izvērst MI dokumentēšanas asistentu 5 000 klīnicistiem vai nē. Divas pasaules:

```
World A (p = 0.6): assistant saves 20 min/day → NMB of rollout = +£8M
World B (p = 0.4): assistant saves ~0 (workflow friction) → NMB of rollout = −£3M
NMB of "don't roll out" = £0 in both worlds.
```

Lemt tagad: E[NMB izvēršot] = 0,6 × 8 − 0,4 × 3 = **+£3,6 milj.** → izvērst.

Ar pilnīgu informāciju: pasaulē A izvēlas izvēršanu (+£8 milj.), pasaulē B neko (£0). Sagaidāmā vērtība = 0,6 × 8 + 0,4 × 0 = **£4,8 milj.**

```
EVPI = 4.8M − 3.6M = £1.2M
```

Rūpīgs 3 mēnešu pilotprojekts par £150 000, kas būtiski noskaidro, kurā pasaulē esat, ir izteikti tā vērts — un jebkurš pilotprojekts, kas maksā vairāk par £1,2 milj., nav, lai cik pamatīgs.

## Saistība ar programmatūras inženieriju

EVPI ir izpētes sprinta, pilotprojekta, A/B testa un koncepcijas pierādījuma ekonomika. No tās izriet divi praktiski likumi:

- **Pilotprojektu ir vērts finansēt tikai tad, ja lēmums patiešām var mainīties.** Ja izvērstu neatkarīgi no pilotprojekta rezultāta, EVPI = 0 un pilotprojekts ir teātris.
- **Pilotprojekta izdevumus ierobežojiet līdz EVPI.** Informācijas vērtību ierobežo tā lēmuma vērtība, kuru tā informē.

Daļējā EVPI (EVPPI) to paplašina uz atsevišķiem parametriem: "cik vērts ir tieši noskaidrot ietaupītā laika skaitli?" — tas pasaka, ko pilotprojektam jāmēra. Lai novērtētu *konkrētu* piedāvāto pētījumu, nevis visas nenoteiktības novēršanu, skatiet [EVSI](../izlases-informācijas-sagaidāmā-vērtība/).

## Biežākās kļūdas

- **Pilotprojekti bez piesaistīta lēmuma likuma** — informācija, kas nevar mainīt izvēli, pēc definīcijas ir bezvērtīga.
- **Informācijas vākšanas kavējuma izmaksu ignorēšana**: 6 mēnešu pilotprojekts aizkavē 6 mēnešus ieguvuma ([kavējuma izmaksas](../kavējuma-izmaksas/)); pilotprojekta neto vērtība = atrisinātā EVPI − kavējuma izmaksas − pilotprojekta izmaksas.
- **EVPI uztveršana par prognozi.** Tā ir informācijas vērtības augšējā robeža, nevis novērtējums, ko dos konkrēts pētījums.

## Avoti

- Claxton K. "Exploring uncertainty in cost-effectiveness analysis." PharmacoEconomics 2008. <https://pubmed.ncbi.nlm.nih.gov/18279550/>
- York Health Economics Consortium glossary: EVPI. <https://yhec.co.uk/glossary/expected-value-of-perfect-information-evpi/>
