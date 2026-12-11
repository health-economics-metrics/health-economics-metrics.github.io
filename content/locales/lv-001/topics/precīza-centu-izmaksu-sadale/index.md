# Precīza centu izmaksu sadale

Kopējas naudas summas — kopīga granta, infrastruktūras rēķina, budžeta ietekmes skaitļa — sadalīšana vairākiem saņēmējiem ar naivu procentu aritmētiku regulāri rada daļas, kas nesummējas atpakaļ sākotnējā kopsummā. Precīzā centu sadale ir zāles: veselu skaitļu vai decimāldaļu metode mazākajās valūtas vienībās (centos), kas garantē, ka daļu summa ir *tieši* vienāda ar veselo, lai cik nevienmērīgi tā dalītos. Jebkuram programmatūras inženierim, kam sadalīta kopsumma jāsaskaņo līdz centam — algas, grantu izmaksa, koplietoto pakalpojumu pārrēķins —, vajag šo modeli, nevis peldošā komata procentus.

## Kāpēc tas ir svarīgi

Tas ir nosaukts, pamata modelis uzņēmumu programmatūras inženierijā: Martin Fowler darbs *Patterns of Enterprise Application Architecture* (2002) dokumentē `Money` un `Allocate` tieši tāpēc, ka "sadalīt $100 trīs daļās" ir problēma, ko naivs kods pastāvīgi dara nepareizi, un klusi — kļūda atklājas tikai tad, kad kāds saskaņo grāmatas un atrod, ka daļas ir par centu mazākas (vai lielākas) par kopsummu. Veselības ekonomikas un NHS finanšu darbā tas nav akadēmiski: budžeta ietekmes kopsummas sadala pa vietnēm, gadiem vai direktorātiem; koplietotās infrastruktūras un licenču izmaksas sadala pa nodaļām pēc darbinieku skaita vai darbības daļas. Katrai šādai sadalei jāsakrīt precīzi, jo finanšu direktors, kam iedod daļas, kas nesummējas kopsummā, pārstāj uzticēties visam modelim.

## Matemātika

```
Naive (broken) method:
  part_i = round(total × share_i / Σ shares)     — rounds each part independently

Exact method (largest remainder / "largest remainder allocation"):
  1. base_i = floor(total_minor_units × share_i / Σ shares)   — whole minor units (cents) only
  2. remainder = total_minor_units − Σ base_i                  — leftover cents, always < number of recipients
  3. distribute 1 extra minor unit each to the `remainder` recipients with the
     largest fractional remainder from step 1, until the leftover is exhausted

Result: Σ part_i == total, always, by construction.
```

Precīzā metode nekad nenoapaļo daļu atsevišķi — tā noapaļo *visu sadali* kā vienu darbību, un tieši tas saglabā summas invariantu.

## Izstrādāts piemērs

Sadaliet $100,00 trīs vienādās daļās (`shares = [1, 1, 1]`).

Naivā metode: $100,00 ÷ 3 = $33,333…, katru atsevišķi noapaļojot līdz tuvākajam centam, katrs saņēmējs iegūst $33,33. Summā: $33,33 × 3 = $99,99 — viens cents pazudis, un neviena atsevišķa rinda nav tik "nepareiza", lai to pamanītu apskatot.

Precīzā metode: `base` = $33,33 visiem trim (9 999 mazās vienības no `floor(10,000 / 3) = 3,333` centiem katram), atlikums 1 cents (10 000 − 9 999). Šo vienu atlikušo centu saņem tas saņēmējs, kuram dalījumā ir lielākā daļskaitļa atlikuma daļa — konkrētais saņēmējs ir iekšēja neizšķirta detaļa, uz ko izsaucējam nevajag paļauties. Diviem saņēmējiem ir $33,33 un vienam $33,34, un trīs daļas summējas tieši $100,00.

Tieši šo aritmētiku vajag [budžeta ietekmes analīzei](../budžeta-ietekmes-analīze/), kad kopējais budžeta ietekmes skaitlis jāsadala pa vietnēm, kohortām vai finanšu gadiem un jāsaskaņo ar publicēto kopsummu — par saistīto problēmu, kā saskaitīt daudzas šādas rindas bez novirzes, skatiet [valūtai drošu izmaksu apkopošanu](../valūtai-droša-izmaksu-apkopošana/).

## Saistība ar programmatūras inženieriju

Tas burtiski ir "Money modelis" no uzņēmumu programmatūras arhitektūras — pamata, nosaukts modelis tieši šai kļūdu klasei, nevis vienreizējs triks. Reālas finanšu saskaņošanas neveiksmes ir piegādātas tieši no šīs kļūdu klases: procentu sadales, rēķinātas `f64`, noapaļotas pa saņēmējiem un nekad nepārbaudītas pret sākotnējo kopsummu. Tas tieši saistās ar šī repozitorija [kopējo īpašumtiesību izmaksu](../kopējās-īpašumtiesību-izmaksas/) moduli, kas pašlaik saskaita parastas peldošā komata izmaksas pa gadiem un variantiem — tā pati precizitātes disciplīna attiecas, kad TCO vai budžeta ietekmes kopsumma jāsadala, nevis tikai jāsaskaita.

## Biežākās kļūdas

- **Procenti un tad noapaļošana, nevis lielākā atlikuma metode**: sadale ar peldošā komata procentiem un katra saņēmēja atsevišķa noapaļošana, kas uzkrāj noapaļošanas kļūdu un reti summējas kopsummā, īpaši daudziem saņēmējiem.
- **Valūtas mazāko vienību eksponentu ignorēšana**: pieņemot, ka katrai valūtai ir 2 zīmes aiz komata — Japānas jēnai ir 0, dažām valūtām 3 —, roku darbā veidota procentu sadale parasti iekodē 2 un klusi salūst citām valūtām; precīzās sadales procedūra eksponentu nolasa no pašas valūtas (ISO 4217).
- **Jau sadalīta atlikuma sadalīšana atkārtoti**: sadales procedūras palaišana vēlreiz uz iepriekšējās sadales atlikumu bez idempotences pārbaudēm, kas var vienu un to pašu centu vienam saņēmējam kreditēt divreiz.

## Avoti

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` and `Allocate` patterns.
- ISO 4217 — currency and funds code standard, which defines each currency's minor-unit exponent.
