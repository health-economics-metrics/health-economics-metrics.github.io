# Ietekme uz gaidīšanas sarakstu

Ietekme uz gaidīšanas sarakstu ietaupīto klīnisko jaudu pārvērš pacientos, kas izņemti no gaidīšanas saraksta (vai pa to virzīti ātrāk). Ietaupītās stundas pārvēršot papildu pieņemšanu laikos, tieši samazinās tresta gaidīšanas saraksts — taustāmākais veids, kā veselības sistēmai parādīt, *kam* atbrīvotā jauda der.

## Kāpēc tas ir svarīgi

Plānveida gaidīšanas saraksts ir NHS noteicošais pēcpandēmijas izaicinājums (tā lielums ir nacionāla politiska metrika), un katrs trests pret to īsteno plānveida aprūpes atjaunošanas programmu. Biznesa pamatojums "ietaupa 2 000 māsu stundas" ir abstrakts; tāds, kas saka "rada 4 000 papildu pieņemšanas laikus, apkalpojot 3 800 gaidošos pacientus un samazinot specialitātes sarakstu par 9%", ir stāsts, ko operāciju direktors var aiznest valdei. Ietekme uz gaidīšanas sarakstu ir [naudu neatbrīvojošas jaudas](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/) dabiskā *uzskaites vienība*.

## Matemātika

```
Extra slots        = hours released / slot duration × utilization
Patients seen      = extra slots × (1 − DNA rate)
List reduction     = patients seen − induced new demand
Waiting-time gain  = queueing improvement from higher service rate
                     (for stable queues, cutting the backlog N by ΔN at
                     service rate μ pulls everyone forward ~ΔN/μ)
```

Īsākas gaidīšanas veselības vērtība: pacienti mazāk nedēļu pavada zemākā pirmsārstēšanas lietderības stāvoklī — QALY aritmētika [no nosūtījuma līdz ārstēšanai](../no-nosūtījuma-līdz-ārstēšanai/).

## Izstrādāts piemērs

Vides dokumentēšanas programmatūra katrai no 20 pieņemšanu māsām ietaupa 45 min dienā. 250 dienās: 20 × 0,75 × 250 = 3 750 stundas gadā.

```
Slots (30 min, 85% usable) = 3,750 / 0.5 × 0.85 = 6,375 slots
Patients seen (7% DNA)     = 6,375 × 0.93       ≈ 5,929/year
```

Specialitātē ar 12 000 pacientu sarakstu un 24 000 pieprasījumam atbilstošu gada pieņemšanu jaudu aptuveni 5 900 papildu pieņemšanas vidējo gaidīšanu saīsina par apmēram ceturtdaļu — trestu būtiski tuvinot 18 nedēļu standartam bez jaunu darbinieku pieņemšanas. Ar ~£160 shēmas vērtību par apmeklējumu darbība ir ~£949 000 gadā vērta (skatiet [nacionālo tarifu un vienības izmaksas](../nacionālais-tarifs-un-vienības-izmaksas/)) — bet vispirms pasniedziet *gaidīšanas saraksta* skatījumu; pēc tā sistēmu vada.

## Saistība ar programmatūras inženieriju

Gaidīšanas saraksts ir uzkrājums, un uzkrājuma samazināšanas ekonomika pārnesama abos virzienos. No veselības uz programmatūru: uzkrājuma samazinājumu vērtējiet pēc tā, cik ilgi *lietotāji* gaida vērtību, nevis pēc aizvērtiem uzdevumiem ([kavējuma izmaksas](../kavējuma-izmaksas/) par katru rindā stāvošu). No programmatūras uz veselību: Litla likums saka, ka saraksts samazinās tikai tad, ja apkalpošanas temps pārsniedz pienākšanas tempu — jaudas ieguvumi, ko uzsūc augošs nosūtījumu skaits, gaidīšanu nemaina, tāpēc modelējiet arī pienākšanas. Un abās jomās prioritizējiet pēc smaguma svērtas vērtības (klīniskās steidzamības kategorijas ↔ [smaguma modifikatori](../qaly-iztrūkums-un-smaguma-modifikatori/)), nevis pēc principa "pirmais ienāca, pirmais izgāja".

## Biežākās kļūdas

- **Laiki ≠ pacienti**: aizmirstot DNA rādītājus un atbrīvotā laika neizmantojamās drumslas.
- **Radītais pieprasījums**: redzama papildu jauda piesaista nosūtījumus; saraksta neto ietekme ir mazāka par bruto.
- **Naudas pieprasīšana**: gaidīšanas saraksta ietekme ir jaudas vērtība; naudas apgalvojums (novērsta uzkrājuma darba nodošana ārpakalpojumā) ir cita rinda — skatiet [novēršamās ārpakalpojumu izmaksas](../novēršamās-ārpakalpojumu-izmaksas/).

## Avoti

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
