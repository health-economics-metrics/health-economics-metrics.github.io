# Izmaksu-ieguvumu analīze (CBA)

CBA naudā novērtē gan izmaksas, *gan* iznākumus. Tā ir vienīgā analīzes forma, kas var atbildēt "vai to vispār ir vērts darīt?" — ne tikai "kurš variants ir labākais?" —, jo naudā izteiktos ieguvumus var tieši salīdzināt ar izmaksām.

## Kāpēc tas ir svarīgi

CBA ir Apvienotās Karalistes HM Treasury **Green Book** standarts visiem publisko izdevumu novērtējumiem, arī veselībā, kad iznākumus var izteikt naudā. Kur [CEA](../izmaksu-efektivitātes-analīze/)/[CUA](../izmaksu-lietderības-analīze/) apstājas pie "izmaksām par veselības vienību", CBA novērtē pašu veselību (QALY × sliekšņa vērtība) un visu pārējo — laiku, ceļošanu, oglekli — un ziņo vienu neto skaitli. Katrā pilnā NHS digitālā biznesa pamatojumā ir CBA veida ekonomiskais pamatojums.

## Matemātika

```
NPV (net present social value) = Σ_t [ (Benefits_t − Costs_t) / (1 + r)^t ]
BCR (benefit-cost ratio)       = PV(benefits) / PV(costs)

Adopt if NPV > 0 (equivalently BCR > 1); rank by NPV, not BCR.
r = 3.5% (Green Book social time preference rate)
```

Veselības efekti var ieiet naudā kā QALY × λ (skatiet [gatavības maksāt sliekšņus](../gatavības-maksāt-sliekšņi/)). Green Book arī prasa **optimisma nobīdes korekcijas** — palielināt izmaksu novērtējumus un apgriezt ieguvumus par pierādījumos balstītiem procentiem, jo novērtējumi sistemātiski ir rožaini.

## Izstrādāts piemērs

E-nosūtījumu sistēma, 5 gadu horizonts, 3,5% diskonts:

```
Costs:    build £1.2M (year 0), run £300k/yr (years 1–5)
Benefits: admin savings £250k/yr, avoided duplicate diagnostics £280k/yr,
          patient time saved 40,000 hrs/yr × £15 = £600k/yr → £1,130k/yr

PV costs    = 1,200k + 300k × 4.515 (annuity factor) = £2,555k
PV benefits = 1,130k × 4.515                          = £5,102k

NPV = 5,102 − 2,555 = +£2,547k     BCR = 2.0
```

Piemērojiet Green Book optimisma nobīdi (teiksim, +40% būvniecības izmaksām, −20% ieguvumiem): PV izmaksas ≈ £3 035k, PV ieguvumi ≈ £4 082k, NPV ≈ **+£1 047k** — joprojām pozitīvs, un tieši tā ir korekcijas jēga: pamatojumiem jāiztur pašu optimisms.

## Saistība ar programmatūras inženieriju

Inženierijas biznesa pamatojumi ir neformālas CBA. Green Book uzlabojumi, ko vērts nozagt:

- **Optimisma nobīde kā standarta uzcenojums** — inženieri migrācijas izmaksas par zemu novērtē tikpat droši, cik ministrijas — infrastruktūras izmaksas; piemērojiet norādītu uzcenojumu, nevis izliecieties, ka šoreiz ir citādi.
- **Dominējošo ieguvumu naudā izsakiet godīgi vai nemaz** — pacienta/lietotāja laiku izsaka ar aizstāvamām likmēm; "zīmola vērtību" — nē.
- **NPV ranžē, BCR ne**: niecīgs projekts ar BCR 5 var nozīmēt mazāk nekā liels ar BCR 1,6.

## Biežākās kļūdas

- **Naudā neizsakāmā izteikšana naudā**, lai uzpūstu ieguvumus (morāle, "stratēģiskā saskaņa") — tos atstājiet kvalitatīvus saskaņā ar [izmaksu-seku analīzi](../izmaksu-seku-analīze/).
- **Pārvedumu skaitīšana kā ieguvumus**: nauda, kas pārvietojas starp publiskām iestādēm, sabiedrības [perspektīvā](../analīzes-perspektīva/) neto ir nulle.
- **Nav pretfakta**: ieguvumus mēra pret minimālās darbības variantu, nevis pret nulli.

## Avoti

- HM Treasury, The Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
- Green Book discounting guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
