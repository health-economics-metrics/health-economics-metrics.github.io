# Robežizmaksas un vidējās izmaksas

Vidējās izmaksas ir kopējās izmaksas, dalītas ar saražotajām vienībām. Robežizmaksas ir vienas *papildu* vienības saražošanas izmaksas. Lēmumi jāpieņem pēc robežizmaksām — bet publicētās vienības izmaksas gandrīz vienmēr ir vidējās.

## Kāpēc tas ir svarīgi

Visbiežākā atsevišķā kļūda digitālās veselības biznesa pamatojumos ir ietaupīta resursa vērtēšana par **vidējām** izmaksām, kad patiesais ietaupījums ir **robežizmaksas**. Slimnīcas gultasdienas vidējās (pilnībā absorbētās) izmaksas ir £400 un vairāk, bet vienas gultasdienas atbrīvošana neietaupa £400 — ēka, apkure un lielākā daļa personāla izmaksu turpinās. Faktiski atbrīvotā nauda var būt £50–£150, ja vien neatbrīvo tik daudz gultu, ka var slēgt nodaļu.

## Matemātika

```
Average cost:  AC = TC / Q
Marginal cost: MC = dTC/dQ   (cost of one more/one fewer unit)

TC = total cost, Q = quantity
```

Fiksētās izmaksas jaudas samazinājumam padara MC &lt; AC, un MC var tuvoties nullei, ja ir brīva jauda. Ietaupījumu apgalvojumos jālieto:

```
True saving = ΔQ × MC          (small changes)
True saving = step change in TC (large changes that cross a capacity threshold, e.g. closing a ward)
```

## Izstrādāts piemērs

Jūsu programmatūra samazina vidējo uzturēšanās ilgumu un trestā atbrīvo 1 000 gultasdienas gadā.

- **Naivais apgalvojums**: 1 000 × £400 vidējās izmaksas = **ietaupīti £400 000**. Nepareizi.
- **Robežapgalvojums**: mainīgās izmaksas par gultasdienu (ēdiens, veļa, materiāli, daļa māsu elastības) ≈ £120. Ietaupījums = 1 000 × £120 = **£120 000**, *plus* atbrīvotās jaudas vērtība, ja gultas aizpilda ar plānveida pacientiem no gaidīšanas rindas (ienākumi pēc darbību apmaksas vai rindas saīsinājums).
- **Pakāpienveida apgalvojums**: ja trests atbrīvo 7 300 gultasdienas gadā (20 gultu nodaļa), nodaļu patiešām var slēgt: personāls un uzturēšana ≈ £1,5 miljoni gadā reālas naudas. Tagad vidējo izmaksu matemātika ir tuvāk patiesībai.

Viena intervence, trīs aizstāvami skaitļi atkarībā no tā, vai izmaiņa šķērso jaudas pakāpienu.

## Saistība ar programmatūras inženieriju

Mākoņa ekonomika dabiski ir robežizmaksu teritorija:

- Vēl viena CI izpildījuma robežizmaksas uz jau rezervētas jaudas ir ≈ £0, kamēr vidējās izmaksas par izpildījumu (kopējie platformas izdevumi ÷ izpildījumi) var būt vairākas mārciņas. Iekšējās norēķinu sistēmas, kas rēķina vidējās izmaksas, liek komandām maz izmantot koplietotu jaudu, kas robežā patiesībā ir bez maksas.
- Un otrādi: "mēs ietaupījām 30% skaitļošanas" atbrīvo naudu tikai tad, ja instances patiešām izslēdz vai rezervācijas samazina — gultasdienas slazda programmatūras versija. Skatiet [naudu atbrīvojošus un naudu neatbrīvojošus ietaupījumus](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/).

## Biežākās kļūdas

- **Jaudas vērtēšana par vidējām izmaksām** un pasniegšana kā naudu (klasika).
- **Pieņēmums, ka robežizmaksas ir nemainīgas.** Tās kāpj pie jaudas robežām (nodaļu slēgšana, licenču līmeņi, rezervētu instanču saistības).
- **Robežizmaksu lietošana paplašināšanas lēmumiem, bet vidējo — samazināšanas** vienā un tajā pašā pamatojumā — izvēlieties pēc faktiskā lēmuma.

## Avoti

- York Health Economics Consortium glossary: marginal cost. <https://yhec.co.uk/glossary/marginal-cost/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
