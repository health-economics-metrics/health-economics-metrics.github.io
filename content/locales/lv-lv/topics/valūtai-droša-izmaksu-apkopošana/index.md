# Valūtai droša izmaksu apkopošana

Saskaitot daudzas naudas rindas — mēneša rēķinus, izmaksas pa vietnēm, daudzgadu budžeta ietekmes skaitļus — ar parastiem binārā peldošā komata (`f64`) skaitļiem, uzkrājas nelielas attēlojuma kļūdas, jo lielāko daļu decimāldaļu (piemēram, $1 234,56) binārajā peldošā komata formā precīzi attēlot nevar. Katra atsevišķa kļūda ir sīka, bet liels modelis, kas saskaita simtiem vai tūkstošiem rindu vairāku gadu garumā, var aizdreifēt par centa daļām — un dreifs ir atkarīgs no saskaitīšanas *secības*, tāpēc tas nav atkārtojams. Valūtas apkopošana precīzā decimāldaļu (vai veselu mazo vienību) aritmētikā saskaita precīzi, atbilstoši tam, kā grāmatvedības sistēmām un dubultā ieraksta virsgrāmatām jāsakrīt līdz centam.

## Kāpēc tas ir svarīgi

Tā ir labi dokumentēta, pamata programmatūras kļūdu klase: Goldberga 1991. gada ACM Computing Surveys raksts "What Every Computer Scientist Should Know About Floating-Point Arithmetic" ir standarta atsauce, kāpēc binārais peldošais komats vairumu decimālo naudas vērtību nevar attēlot precīzi un kāpēc daudzu saskaitīšana kļūdu uzkrāj. Veselības ekonomikas un NHS finanšu modeļi regulāri saskaita daudzus gadus un izmaksu kategorijas — [kopējās īpašumtiesību izmaksas](../kopējās-īpašumtiesību-izmaksas/) un [budžeta ietekmes analīze](../budžeta-ietekmes-analīze/) abas apkopo lielu skaitu `f64` izmaksu rindu daudzgadu horizontos. Kad modelim jāsakrīt līdz centam — revīzijai, kas ar roku pārrēķina kopsummu, jāiegūst *identisks* skaitlis —, pašai aritmētikai jābūt precīzi decimālai, nevis peldošā komata.

## Matemātika

```
Naive rollup:              total = Σ f64(line_item_i)         — order-dependent drift
Currency-safe rollup:      total = Σ Decimal(line_item_i)      — exact, reproducible

Applying a percentage adjustment (e.g. a contingency buffer):
  adjusted = total × multiplier                — exact Decimal result, may carry
                                                  more decimal places than the
                                                  currency's minor-unit exponent
  rounded  = round(adjusted, currency_exponent, rounding_rule)  — the rounding rule
                                                  (half-up vs half-even/banker's
                                                  rounding) must be stated explicitly
```

Ievērojiet divu soļu disciplīnu: precīzas `Decimal` summas reizināšana ar reizinātāju var radīt vairāk zīmju aiz komata, nekā valūta faktiski izmanto (piemēram, trīs zīmes no divu zīmju summas, reizinātas ar divu zīmju reizinātāju) — šī starpprecizitāte *netiek* automātiski noapaļota; to līdz valūtas patiesajam mazāko vienību eksponentam noved tikai skaidrs noapaļošanas solis ar norādītu noapaļošanas likumu.

## Izstrādāts piemērs

Divpadsmit identiski mēneša rēķini pa $1 234,56, saskaitīti precīzā decimāldaļu aritmētikā: $1 234,56 × 12 = **$14 814,72**, precīzi. Pretstatā — `f64` literāļa `1234.56` saskaitīšana divpadsmit reizes IEEE-754 dubultā precizitātē var aizdreifēt par centa daļām atkarībā no saskaitīšanas secības — reāla, dokumentēta kļūdu klase, nevis problēma modelim, kas būvēts uz precīzas decimālās `Money` aritmētikas.

Tagad šai $14 814,72 kopsummai piemērojiet standarta budžeta ietekmes 5% neparedzēto izdevumu rezervi (reizinātājs 1,05): $14 814,72 × 1,05 = $15 555,456 — trīs zīmes aiz komata, jo reizināšana ir precīza un netiek automātiski noapaļota līdz valūtas divām zīmēm. Skaidri noapaļojot līdz 2 zīmēm ar baņķiera noapaļošanu (uz pāra pusi), iegūst precīzi **$15 555,46**.

## Saistība ar programmatūras inženieriju

Šī ir tiešā, pamata mācība aiz "finanšu programmatūra lieto `Decimal`, nevis `float`" — tā skaidri saistās ar šī repozitorija [kopējo īpašumtiesību izmaksu](../kopējās-īpašumtiesību-izmaksas/) un [budžeta ietekmes analīzes](../budžeta-ietekmes-analīze/) moduļiem, kas abi pašlaik saskaita parastas peldošā komata izmaksas; šeit pareizības arguments neprasa nekavējoties migrēt šos modeļus, bet precīzi pasaka, *kad* sistēmai jāsakrīt līdz centam un tāpēc naudas aritmētikā nedrīkst lietot bināro peldošo komatu. Skatiet arī [precīzu centu izmaksu sadali](../precīza-centu-izmaksu-sadale/) par saistīto problēmu — kopsummu sadalīšanu (nevis saskaitīšanu), nezaudējot centus.

## Biežākās kļūdas

- **Pārveidošana `float` ķēdes vidū**: naudas vērtības izņemšana peldošā komata skaitlī aprēķina vidū (dažas `Money` bibliotēkas pat nosauc šo pārveidošanas metodi par kaut ko līdzīgu "lossy" kā skaidru brīdinājumu) klusi iznīcina precizitātes garantiju visiem turpmākajiem aprēķiniem.
- **"Decimal ir pārāk lēns, lai pūlētos"**: precīzās decimāldaļu aritmētikas noraidīšana kā lieka pieskaitījuma, kad finanšu atskaitēs svarīga pareizība un auditējamība, nevis neapstrādāta caurlaide.
- **Neparedzēto izdevumu procenta piemērošana bez noapaļošanas likuma**: noapaļošana uz augšu vai uz pāra pusi (baņķiera noapaļošana) var mainīt pēdējo centu; noapaļošanas konvencijai jābūt paziņotai, auditējamai izvēlei — par HM Treasury Green Book vadlīnijām neparedzētiem izdevumiem un optimisma nobīdei skatiet [izmaksu-ieguvumu analīzi](../izmaksu-ieguvumu-analīze/), un tieši tādam skaitlim šo noapaļošanas soli piemēro.

## Avoti

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` pattern.
- Goldberg D. "What Every Computer Scientist Should Know About Floating-Point Arithmetic." ACM Computing Surveys, 1991.
- HM Treasury, The Green Book — optimism-bias and contingency guidance for budget-impact modelling. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
