# Gatavības maksāt sliekšņi

Gatavības maksāt (WTP) slieksnis ir lielākais, ko lēmuma pieņēmējs maksās par veselības ieguvuma vienību — līnija, kas [ICER](../inkrementālā-izmaksu-efektivitātes-attiecība/) pārvērš pieņemšanas vai noraidīšanas lēmumā.

## Kāpēc tas ir svarīgi

Slieksnis ir vieta, kur veselības ekonomika pārstāj būt mērīšana un kļūst par politiku. Katrai nacionālai sistēmai tāds ir, skaidri vai netieši, un, zinot vietējo skaitli, precīzi zināt, kā novērtēt veselības vērtības apgalvojumu:

| Iestāde | Slieksnis (pēc pētījuma, 2024–2025) |
|---|---|
| NICE (Anglija) | £20 000–£30 000 par QALY; empīriskais vidējais lēmuma slieksnis ≈ £24 400 (2022–24); smaguma modifikatori paaugstina efektīvos griestus līdz ~£36 tūkst.–£51 tūkst.; augsti specializētām tehnoloģijām līdz £100 tūkst. un vairāk |
| ICER (ASV, nevalstisks) | $100 000–$150 000 par QALY/evLYG cenu atskaites punkti; ziņo diapazonu $50 tūkst.–$200 tūkst. |
| Kanāda (CADTH / CDA-AMC) | ≈ CAD$50 000 par QALY darba slieksnis |
| PVO-CHOICE (vēsturisks, globāls) | 1–3× IKP uz iedzīvotāju par novērstu DALY (tagad neiesaka, jo pārāk rupjš) |
| Apvienotās Karalistes empīriskā piedāvājuma puse (Claxton et al.) | ≈ £13 000 par QALY faktiski izspiestu NHS robežā |

## Matemātika

Slieksnis λ ieiet katrā lēmuma likumā:

```
Adopt if ICER = ΔC/ΔE < λ
Equivalently: adopt if NMB = λ×ΔE − ΔC > 0
```

Divas teorijas par to, kas λ *ir*:

- **Pieprasījuma puse**: cik sabiedrība gatava maksāt par veselību (vērtību spriedums).
- **Piedāvājuma puse**: veselība, ko budžets pašlaik saražo robežā (empīrisks lielums — Claxton ~£13 tūkst. par QALY). Ja lēmumiem lietotais λ pārsniedz piedāvājuma puses likmi, jaunu tehnoloģiju apstiprināšana izspiež vairāk veselības, nekā pievieno.

## Izstrādāts piemērs

Jūsu digitālā terapija dod 0,05 QALY uz ārstēto pacientu ar neto izmaksām (cena mīnus kompensācijas) £800.

```
ICER = 800 / 0.05 = £16,000 per QALY
```

- Anglija: zem £20 tūkst. → finansējams. Maksimālā aizstāvamā cena: pie λ = £20 000 price_max = 0,05 × 20 000 + kompensācijas = £1 000 + kompensācijas.
- ASV komerciālais skatījums pie $150 tūkst. par QALY: uz vērtību balstītā cena ir daudz augstāka.
- Valsts ar IKP uz iedzīvotāju slieksni $4 000: tam pašam produktam jāmaksā zem ~$200 neto.

Viens produkts, trīs tirgi, trīs cenas — slieksnis *ir* cenu noteikšanas modelis. Tā ir uz vērtību balstīta cenu noteikšana, palaista atpakaļgaitā no λ.

## Saistība ar programmatūras inženieriju

Katrai inženierijas organizācijai ir netiešs λ: latiņa, pie kuras tā finansē rīkus par ietaupītu inženiera stundu. To izsakot skaidri — "finansējam visu zem £40 par ticamu ietaupītu inženiera stundu" —, var salīdzināt platformu investīcijas līgas tabulā, tieši tāpat kā izmaksas par QALY ranžē veselības izdevumus. Pārnesama arī piedāvājuma puses mācība: jūsu patiesais iekšējais λ ir tas, ko jūsu *pašreizējais* uzkrājums saražo robežā, nevis tas, cik, pēc vadības teiktā, ir vērts laiks.

## Biežākās kļūdas

- **Sliekšņu iepirkšanās** starp jurisdikcijām vai HST griestu citēšana parastam produktam.
- **λ uztveršana par cenas grīdu**: sliekšņa pārsniegšana ir nepieciešama, bet nepietiekama — [budžeta ietekme](../budžeta-ietekmes-analīze/) joprojām var nogremdēt produktu, kas uz vienību ir pieejams.
- **Neievērošana, ka sliekšņi mainās**: NICE smaguma modifikatori (2022) un periodiskās pārskatīšanas maina efektīvo λ; datējiet savus apgalvojumus.
- **ICER salīdzināšana ar slieksni citā valūtā bez konvertēšanas**: skatiet [starpvalūtu ICER salīdzinājumu](../starpvalūtu-icer-salīdzinājums/) — konvertācijas metode (pirktspējas paritāte vai tirgus kurss) ir metodoloģiski būtiska, nevis noapaļošanas sīkums.
- **λ balstītas vērtēšanas jaukšana ar darba tirgus VSL/VPF tradīciju**: tās nāk no atšķirīgām teorētiskām tradīcijām (veselības budžeta ierobežota metodoloģija pret atklāto preferenci no algas un riska kompromisiem) un ne vienmēr ir saskaņojamas — par alternatīvo atklātās preferences pieeju dzīvības vērtēšanai skatiet [statistiskās dzīvības vērtību](../statistiskās-dzīvības-vērtība/).

## Avoti

- NICE: changes to cost-effectiveness thresholds. <https://www.nice.org.uk/news/articles/changes-to-nice-s-cost-effectiveness-thresholds-confirmed>
- Empirical NICE threshold analysis, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- Claxton K, et al. HTA 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
