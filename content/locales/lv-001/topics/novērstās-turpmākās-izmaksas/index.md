# Novērstās turpmākās izmaksas

Novērstās turpmākās izmaksas (izmaksu kompensējumi) ir nākotnes ārstēšanas izdevumi, ko novērš agrīnāka vai labāka rīcība, pretstatā pašas intervences izmaksām. Kompensējumi ir mehānisms, ar kuru intervence var kļūt *dominējoša* — lētāka **un** labāka —, un tie ir arī visvairāk divreiz skaitītā, pārspīlētā rinda veselības ekonomikā.

## Kāpēc tas ir svarīgi

Gandrīz katrā digitālās veselības vērtības piedāvājumā ir kompensējuma apgalvojums: "mūsu lietotne novērš hospitalizācijas", "mūsu brīdinājumi novērš pasliktināšanos", "mūsu platforma novērš dubultas analīzes". Kad kompensējumi ir reāli, tie pārveido ekonomiku (skatiet [ICER](../inkrementālā-izmaksu-efektivitātes-attiecība/) piemēru, kur £600 tūkst. kompensējums izšķir pamatojumu). Maksātāji to zina — tāpēc kompensējumu apgalvojumi jebkurā novērtējumā saņem visstingrāko pārbaudi. Zemāk esošie ticamības likumi atdala finansējamu modeli no mārketinga.

## Matemātika

```
Net cost = intervention cost − Σ offsets

A valid offset must be:
  Attributable — causally linked to the intervention (comparator evidence)
  Marginal     — the money actually stops being spent, at marginal not
                 average cost (see marginal-vs-average-cost.md)
  Probability- — weighted by P(the downstream event would have occurred)
  weighted
  Discounted   — future avoided costs at present value
  Unique       — counted once, in one benefit line
```

## Izstrādāts piemērs

"Šis migrācijas riska apgalvojums, pareizi veikts": brūču uzraudzības lietotne 5 000 pēcoperācijas pacientiem apgalvo, ka novērš ar infekciju saistītas atkārtotas hospitalizācijas.

```
Baseline readmission for infection: 4.0% ; with app (RCT): 3.1%
Attributable events avoided = 5,000 × 0.009 = 45/year
Cost per readmission spell (marginal, this trust): £3,200
Offset = 45 × 3,200 = £144,000/year
App cost = 5,000 × £20 = £100,000/year
Net cost = −£44,000 → genuinely cost-saving, with:
  attribution from an RCT ✓  marginal costing ✓  probability from trial data ✓
```

Tas pats apgalvojums, būvēts uz "atkārtotas hospitalizācijas maksā vidēji £5 800, mēs novērsīsim daudz", neiztur visus četrus testus un pelna noraidījumu, ko saņem.

## Saistība ar programmatūras inženieriju

"Šī migrācija novērš nākotnes pārrakstīšanu" ir kompensējuma apgalvojums, un veselības ekonomikas likumi to padara godīgu:

- **Pretfakta izmaksas**: cik pārrakstīšana patiesībā maksātu un kā tas pierādīts?
- **Varbūtība**: cik ticama ir šī nākotne? (Ne 100% — produktus aptur, prioritātes mainās.)
- **Diskontēšana**: 4. gadā novērsta pārrakstīšana pie 3,5–10% diskonta ir vērta daudz mazāk par nominālvērtību.
- **Unikalitāte**: neapgalvojiet to pašu novērsto pārrakstīšanu arī tehniskā parāda rindā un noturēšanas rindā.

`Offset value = P(future event) × counterfactual cost × discount factor` — ierakstiet šo rindu priekšlikumā un vērojiet, kā novērtējums kļūst apspriežams, un tā ir jēga.

## Biežākās kļūdas

- **Dubulta uzskaite** — viena un tā pati novērstā hospitalizācija apgalvota kā kompensējums, gultasdienas un QALY ar pievienotām izmaksām.
- **Vidējo izmaksu kompensējumi** notikumiem, kuru fiksētās izmaksas turpinās tāpat.
- **Klusa 100% varbūtība** lejupējiem notikumiem, kas bija tikai iespējami.
- **Citu budžetu kompensējumi**, kas pasniegti kā ietaupījumi maksātājam, kuru lūdz maksāt — skatiet [analīzes perspektīvu](../analīzes-perspektīva/).

## Avoti

- York Health Economics Consortium glossary: cost offset. <https://yhec.co.uk/glossary/cost-offset/>
- Cohen JT, Neumann PJ, Weinstein MC. NEJM 2008 (offsets rarely exceed costs). <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
