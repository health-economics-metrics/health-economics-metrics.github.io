# Ietaupītās gultasdienas

Gultasdiena ir viens pacients vienā slimnīcas gultā vienu dienu. "Ietaupītās gultasdienas" — ar agrāku izrakstīšanu, novērstu hospitalizāciju vai virtuālām palātām — ir NHS digitālo biznesa pamatojumu darba zirga ieguvums un visbiežāk pārvērtētais.

## Kāpēc tas ir svarīgi

Gultas ir akūtās aprūpes galvenais ierobežojums: kad gultas piepildās, atceļ plānveida operācijas, ātrās palīdzības mašīnas stāv rindā un neatliekamās palīdzības nodaļa aizsprostojas. Intervencēm, kas atbrīvo gultasdienas, tāpēc ir reāla vērtība — bet vērtības *veids* pilnībā atkarīgs no tā, kas notiek ar atbrīvoto gultu. Finanšu direktori ir iemācījušies naivus gultasdienu apgalvojumus stipri diskontēt; šīs aritmētikas pareizība ir uzticamības pārbaude.

## Matemātika

```
Bed days saved = patients affected × Δ length of stay (or admissions avoided × avg LOS)

Value depends on the use of the freed capacity:
  refilled with elective activity → value = activity income or waiting-list benefit
  ward closed / flexed down      → value = staffing + running cost released (cash)
  absorbed as slack              → value ≈ marginal (hotel) cost only, £50–£150/day
```

Akūtas gultasdienas vidējās pilnībā absorbētās izmaksas bieži min £400 un vairāk (National Cost Collection vēsturiski ~£350 par pārmērīgām gultasdienām) — bet skatiet [robežizmaksas un vidējās izmaksas](../robežizmaksas-un-vidējās-izmaksas/): vidējais gandrīz nekad nav ietaupījums.

## Izstrādāts piemērs

Attālās uzraudzības "virtuālā palāta" ļauj 600 pacientiem gadā doties mājās 2 dienas agrāk: ietaupītas 1 200 gultasdienas.

- **Naivais apgalvojums**: 1 200 × £400 = £480 000. Nepareizi, ja vien nodaļu neslēdz.
- **Godīgais apgalvojums**: trests gultas aizpilda ar plānveida ortopēdijas pacientiem. 1 200 gultasdienas ÷ 3 dienu vidējā uzturēšanās = 400 papildu plānveida epizodes, katra ar ~£6 000 ienākumiem darbību apmaksā = **£2,4 milj. papildu finansētas darbības** (mīnus šo pacientu ārstēšanas robežizmaksas), *plus* 400 pacienti no gaidīšanas saraksta. Virtuālās palātas darbības izmaksas (£350 000) atskaita no tā.

Atbrīvotā jauda, ko *izmanto no jauna*, bieži ir vērtīgāka par naivo naudas apgalvojumu — bet tā ir cita veida vērtība un par tādu jāapzīmē ([naudu atbrīvojoši un neatbrīvojoši](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/)).

## Saistība ar programmatūras inženieriju

"Ietaupītās serverdienas" uzvedas identiski. Pastāvīgi ieslēgtu vidi izslēdzot, nauda atbrīvojas tikai tad, kad instances izslēdz vai rezervācijas beidzas; kopīgajā kopā atpakaļ uzsūktā jauda ir savu robežizmaksu vērta (apņemtiem izdevumiem ~0). Paralēlā disciplīna: katram apgalvotam ietaupījumam nosauciet *mehānismu* — izslēgts, no jauna aizpildīts ar vērtīgu darbu vai iztvaikojis. Programmatūrai, kas samazina uzturēšanās ilgumu slimnīcā (izrakstīšanas koordinācija, attālā uzraudzība, diagnostikas izpildes laiks), jāmodelē visi trīs scenāriji un jāļauj trestam izvēlēties pa nodaļām.

## Biežākās kļūdas

- **Robežjaudas vērtēšana par vidējām izmaksām** — kanoniskā kļūda.
- **Dubulta uzskaite**: ietaupītās gultasdienas *un* novērstās hospitalizācijas *un* gaidīšanas saraksta samazinājums no vienas atbrīvotās gultas.
- **Pieņēmums, ka ietaupītās dienas ir dārgās**: uzturēšanās beigās ietaupītās dienas ir lētākās (zemas smaguma) dienas.

## Avoti

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- Economics by Design, NHS cost calculator. <https://economicsbydesign.com/tools/nhs-cost-calculator/>
