# Uzturēšanās ilgums (LOS)

Uzturēšanās ilgums ir dienu skaits no uzņemšanas slimnīcā līdz izrakstīšanai — stacionārās aprūpes plūsmas efektivitātes pamatmetrika. Apvienotās Karalistes akūtie vidējie ir aptuveni 4–5 dienas; katra lieka diena patērē trūcīgu gultu un pakļauj pacientu slimnīcā iegūstamiem riskiem.

## Kāpēc tas ir svarīgi

LOS virza gandrīz visu akūtās slimnīcas ekonomikā: gultu jaudu, plānveida caurlaidi, neatliekamo plūsmu, personālu. Samazinot vidējo LOS pat par dienas daļām mērogā, atbrīvojas milzīga jauda (skatiet [ietaupītās gultasdienas](../ietaupītās-gultasdienas/)). LOS ir arī kvalitātes signāls abos virzienos — pārāk ilgs liecina par procesa neveiksmi (kavēta diagnostika, izrakstīšanas dokumenti, sociālās aprūpes gaidīšana); pārāk īss var nozīmēt priekšlaicīgu izrakstīšanu, kas vēlāk parādās kā [atkārtotas hospitalizācijas](../atkārtotas-hospitalizācijas-rādītājs/).

## Matemātika

```
LOS (per spell)  = discharge date − admission date
Average LOS      = occupied bed days / discharges (report mean AND median;
                   LOS is heavily right-skewed by long-stay outliers)

Comparisons require case-mix adjustment (age, diagnosis, acuity),
or you are measuring who the hospital admits, not how it performs.
```

Litla likums savieno plūsmas mainīgos: `beds occupied = admission rate × average LOS` — tas pats likums, kas pārvalda programmatūras rindas (skatiet [plūsmas metrikas](../plūsmas-metrikas/)).

## Izstrādāts piemērs

Trests dienā uzņem 40 neatliekamās medicīnas pacientus ar vidējo LOS 6,0 dienas: pastāvīgi aizņemtas 240 gultas (40 × 6). Izrakstīšanas koordinācijas programmatūra (uzdevumu izsekošana, aptiekas līdzdodamo zāļu automatizācija, transporta rezervēšana) vidēji saīsina uzturēšanās neklīnisko asti par 0,4 dienām.

```
Beds needed = 40 × 5.6 = 224 → 16 beds freed continuously
            = 16 × 365 = 5,840 bed days/year
```

5 840 gultasdienas vērtējiet pēc mehānisma (aizpildīt/slēgt/rezerve) saskaņā ar [ietaupītajām gultasdienām](../ietaupītās-gultasdienas/). Ievērojiet, kas izkustējās: nevis medicīna, bet *gaidīšana* — pacients bija medicīniski gatavs; sistēma vēl kārtoja papīrus. Tā ir rindošanās problēma, un programmatūra rindošanās problēmas risina labi.

## Saistība ar programmatūras inženieriju

LOS ir slimnīcas cikla laiks, un uzlabošanas rokasgrāmata ir identiska piegādes plūsmas darbam: instrumentējiet posmus (uzņemšana → ārstēšana → medicīniski gatavs → faktiski izrakstīts), atrodiet, kur laiks uzkrājas (tās ir nodošanas), noņemiet gaidīšanas stāvokļus, nevis pievienojiet jaudu. Kohorta "medicīniski gatavs izrakstīšanai, bet joprojām aizņem gultu" ir slimnīcas versija apstiprinātam, bet neapvienotam PR. Tiešās programmatūras iespējas: izrakstīšanas uzdevumu orķestrēšana, diagnostikas izpildes laiks, izrakstīšanas zāļu e-recepšu izrakstīšana, sociālās aprūpes nosūtījumu integrācija.

## Biežākās kļūdas

- **Tikai vidējā ziņošana** — dominē ekstrēmās vērtības; krītošs vidējais var slēpt augošu garo uzturēšanās asti.
- **Nav korekcijas par gadījumu sastāvu** pirms/pēc apgalvojumos: uzņemšanas sliekšņi mainās sezonāli un ilgtermiņā.
- **LOS samazinājums, kas parādās kā atkārtota hospitalizācija** — LOS apgalvojumus vienmēr pārī ar 30 dienu atkārtotas hospitalizācijas datiem.

## Avoti

- OECD, length of hospital stay indicator. <https://www.oecd.org/en/data/indicators/length-of-hospital-stay.html>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
