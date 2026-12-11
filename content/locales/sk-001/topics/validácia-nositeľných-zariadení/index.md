# Validácia nositeľných zariadení

Validačné metriky vyčísľujú, ako dobre sa merania nositeľného zariadenia zhodujú s klinickým zlatým štandardom (EKG pre srdcovú frekvenciu, polysomnografia pre spánok): **MAPE**, konkordančná korelácia, Blandova–Altmanova zhoda — plus prevádzkové metriky, ktoré podmieňujú kvalitu údajov v praxi: **dodržiavanie času nosenia** a **úplnosť údajov**.

## Prečo na tom záleží

Validácia je predpoklad všetkého ďalšieho: zariadenie, ktoré nedokáže zhodu s referenčným meraním, nemôže ukotviť [digitálne koncové ukazovatele](../digitálne-koncové-ukazovatele-a-biomarkery/), podporiť [účtovanie RPM](../ekonomika-diaľkového-monitorovania-pacientov/) ani niesť klinické tvrdenia. Prijaté prahy odboru pre srdcovú frekvenciu: **MAPE ≤5 %** (prísny) alebo **≤10 %** (mierny) oproti EKG. Referenčné body z literatúry: pokojová srdcová frekvencia Oura Gen 3 MAPE 1,67 % (CCC 0,97); Fitbit Charge 6 MAPE ~5,5 % — spotrebiteľské zariadenia dnes siahajú cez hranicu klinickej triedy, a práve preto záleží na meraní pre každé zariadenie a každé podmienky.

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

Validáciu treba vykazovať **podľa podmienok aktivity** (pokoj, pohyb, spánok) a podľa populácie — optické snímanie PPG sa zhoršuje pohybovými artefaktmi, zlým kontaktom a tmavšou pleťou, čo je zdokumentovaný spôsob zlyhania relevantný pre rovnosť.

## Riešený príklad

Program virtuálneho oddelenia vyberá monitorovacie nositeľné zariadenie. Kandidát A: MAPE v pokoji 2,1 %, pri záťaži 11,4 %. Kandidát B: v pokoji 3,8 %, pri záťaži 6,9 %.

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

## Súvislosť so softvérovým inžinierstvom

Inžinieri validačné údaje spotrebúvajú, keď vyberajú senzory, a *vytvárajú*, keď stavajú meracie funkcie — obe roly potrebujú rovnakú disciplínu: testujte v podmienkach nasadenia, nie v podmienkach dema (softvérová obdoba: benchmarkovanie na vašej produkčnej záťaži, nie na záťaži dodávateľa). Čas nosenia a úplnosť sú výsledky produktového inžinierstva — pohodlie, výdrž batérie, dizajn rituálu nabíjania a spoľahlivosť synchronizácie rozhodujú, či sa splní účtovacia brána RPM 16 dní z 30 ([ekonomika diaľkového monitorovania pacientov](../ekonomika-diaľkového-monitorovania-pacientov/)) a či sa dajú analyzovať dátové sady štúdií. Chýbajúce údaje berte ako navrhnutý signál: od prvého dňa v schéme rozlíšte „nenosené“, „nosené, ale bez signálu“ a „synchronizácia zlyhala“ — zlúčené do null otravujú každú následnú analýzu.

## Úskalia

- **Súhrnné MAPE skrývajúce zlyhanie v konkrétnych podmienkach** — pasca z riešeného príkladu.
- **Validačná populácia ≠ populácia nasadenia**: vek, odtieň pleti, tremor a obezita posúvajú chybu optického senzora; skontrolujte demografiu štúdie.
- **Vykázaná korelácia tam, kde treba zhodu**: vysoké Pearsonovo r pri systematickom skreslení stále chybne klasifikuje voči absolútnym prahom — trvajte na CCC a Blandovi–Altmanovi.
- **Úplnosť nafúknutá imputáciou**: vyplnené medzery vykázané ako pozorované údaje.

## Zdroje

- Consumer wearable HR validation (Oura Gen 3/4). <https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/>
- Wearable validity thresholds (MAPE standards). <https://formative.jmir.org/2025/1/e70835>
- Multi-device validation studies. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6431828/>
