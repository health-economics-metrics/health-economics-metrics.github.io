# Validacija nosljivih naprav

Metrike validacije kvantificirajo, kako dobro se meritve nosljive naprave ujemajo s kliničnim zlatim standardom (EKG za srčni utrip, polisomnografija za spanje): **MAPE**, korelacija skladnosti, ujemanje po Blandu in Altmanu — ter operativni metriki, ki omejujeta kakovost podatkov iz resničnega sveta: **skladnost s časom nošenja** in **popolnost podatkov**.

## Zakaj je to pomembno

Validacija je predpogoj za vse, kar sledi: naprava, ki ne more dokazati ujemanja z referenčno meritvijo, ne more biti sidro za [digitalne končne točke](../digitalne-končne-točke-in-biomarkerji/), podpirati [obračunavanja RPM](../ekonomika-spremljanja-bolnikov-na-daljavo/) ali nositi kliničnih trditev. Sprejeta pragova stroke za srčni utrip: **MAPE ≤5 %** (strog) oziroma **≤10 %** (blag) glede na EKG. Referenčne točke iz literature: utrip v mirovanju pri Oura Gen 3 MAPE 1,67 % (CCC 0,97); Fitbit Charge 6 MAPE ~5,5 % — potrošniške naprave zdaj segajo čez mejo klinične ravni, zato je pomembno meriti po napravah in po stanjih.

## Matematika

```
MAPE = (1/n) Σ |measured_i − reference_i| / reference_i × 100

CCC (concordance correlation) = agreement including both correlation
      and systematic bias (Pearson r penalized by location/scale shift)

Bland–Altman: mean bias ± 1.96 SD limits of agreement — shows whether
      error depends on the value's magnitude

Operational gates:
Wear-time compliance = time worn / protocol time × 100
Data completeness    = observed data points / expected × 100
```

O validaciji je treba poročati **po stanju dejavnosti** (mirovanje, gibanje, spanje) in po populaciji — optično zaznavanje PPG se poslabša z artefakti gibanja, slabim stikom in temnejšo poltjo, kar je dokumentiran način odpovedi, pomemben za enakost.

## Praktični primer

Program virtualnega oddelka izbira nosljivo napravo za spremljanje. Kandidat A: MAPE v mirovanju 2,1 %, med vadbo 11,4 %. Kandidat B: mirovanje 3,8 %, vadba 6,9 %.

```
Use case: deteriorating-patient detection at home — alerts trigger on
sustained elevated HR, often during activity.
Candidate A's headline (2.1%) wins the brochure; candidate B wins the
use case: at the alert-relevant condition (motion), A's 11.4% error
at HR 100 = ±11 bpm — spanning the entire alert threshold band,
generating false escalations (each a nurse callout, ~£40) or misses.

False-alert economics: 500 patients × 2 extra false alerts/week × £40
= £2.08M/year of error cost from choosing the wrong validation number.
```

## Povezava s programskim inženirstvom

Inženirji podatke o validaciji uporabljajo pri izbiri senzorjev in jih *ustvarjajo* pri gradnji merilnih funkcij — obe vlogi potrebujeta isto disciplino: preizkušajte v razmerah uvedbe, ne predstavitve (programska analogija: merjenje zmogljivosti na vaši produkcijski obremenitvi, ne dobaviteljevi). Čas nošenja in popolnost sta izida produktnega inženirstva — udobje, trajanje baterije, zasnova rituala polnjenja in zanesljivost sinhronizacije določajo, ali je dosežen prag obračuna RPM 16 dni od 30 ([ekonomika spremljanja bolnikov na daljavo](../ekonomika-spremljanja-bolnikov-na-daljavo/)) in ali je podatkovne nabore študij mogoče analizirati. Manjkajoče podatke obravnavajte kot zasnovan signal: od prvega dne v shemi razlikujte „ni nošena“, „nošena, a brez signala“ in „sinhronizacija ni uspela“ — strnjeni v ničelno vrednost zastrupijo vsako nadaljnjo analizo.

## Pasti

- **Skupni MAPE, ki skriva odpoved v določenem stanju** — past iz praktičnega primera.
- **Populacija validacije ≠ populacija uvedbe**: starost, polt, tremor in debelost premaknejo napako optičnega senzorja; preverite demografijo študije.
- **Poročana korelacija tam, kjer je potrebno ujemanje**: visok Pearsonov r s sistematično pristranskostjo še vedno napačno razvrsti glede na absolutne pragove — vztrajajte pri CCC oziroma Blandu in Altmanu.
- **Popolnost, napihnjena z imputacijo**: zapolnjene vrzeli, poročane kot opaženi podatki.

## Viri

- Consumer wearable HR validation (Oura Gen 3/4). <https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/>
- Wearable validity thresholds (MAPE standards). <https://formative.jmir.org/2025/1/e70835>
- Multi-device validation studies. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6431828/>
