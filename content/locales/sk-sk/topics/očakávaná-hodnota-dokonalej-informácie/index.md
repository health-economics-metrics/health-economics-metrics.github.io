# Očakávaná hodnota dokonalej informácie (EVPI)

EVPI je najvyššia suma, ktorú by mal rozhodujúci zaplatiť za odstránenie neistoty pred rozhodnutím — formálna cena vety „urobme najprv štúdiu“.

## Prečo na tom záleží

Zdravotné systémy stále čelia voľbe: prijať teraz na základe nedokonalých dôkazov, alebo najprv financovať ďalší výskum. EVPI dáva druhej možnosti číslo. Ak je EVPI 50 000 £ a navrhovaná štúdia stojí 2 milióny £, prijmite teraz. Ak je EVPI 20 miliónov £, štúdia je výhodná kúpa. Tá istá otázka — „nemali by sme pred nasadením urobiť pilot?“ — vzniká pri každom rozhodnutí o podnikovom nástroji a takmer nikto ju neocení. Pre ocenenie možnosti neskôr projekt rozšíriť namiesto možnosti najprv zbierať informácie pozri [oceňovanie reálnych opcií](../oceňovanie-reálnych-opcií/).

## Matematika

EVPI je rozdiel medzi rozhodovaním s dokonalou predvídavosťou a rozhodovaním teraz na základe očakávaní:

```
EVPI = E_θ[ max_j NMB(j, θ) ]  −  max_j E_θ[ NMB(j, θ) ]

θ        = uncertain parameters (with their joint distribution)
NMB(j,θ) = net monetary benefit of option j given θ
```

Prvý člen: priemer výnosu najlepšej voľby v každom možnom svete (vždy vyberiete správne). Druhý člen: výnos jedinej možnosti, ktorá je v priemere najlepšia (musíte sa zaviazať teraz). EVPI ≥ 0 vždy. Populačná EVPI sa násobí počtom dotknutých rozhodnutí. Počíta sa priamo z ťahov [PSA](../pravdepodobnostná-analýza-citlivosti/).

## Riešený príklad

Nasadiť AI asistenta dokumentácie pre 5 000 klinikov, alebo nie. Dva svety:

```
World A (p = 0.6): assistant saves 20 min/day → NMB of rollout = +£8M
World B (p = 0.4): assistant saves ~0 (workflow friction) → NMB of rollout = −£3M
NMB of "don't roll out" = £0 in both worlds.
```

Rozhodnutie teraz: E[NMB nasadenia] = 0,6 × 8 − 0,4 × 3 = **+3,6 mil. £** → nasaďte.

S dokonalou informáciou: vo svete A zvolíte nasadenie (+8 mil. £), vo svete B nič (0 £). Očakávaná hodnota = 0,6 × 8 + 0,4 × 0 = **4,8 mil. £**.

```
EVPI = 4.8M − 3.6M = £1.2M
```

Dôsledný trojmesačný pilot za 150 000 £, ktorý podstatne vyjasní, v ktorom svete ste, sa rozhodne oplatí — a žiaden pilot drahší než 1,2 mil. £ nie, nech je akokoľvek dôkladný.

## Súvislosť so softvérovým inžinierstvom

EVPI je ekonomika prieskumnej úlohy, pilotu, A/B testu a overenia konceptu. Dáva dve praktické pravidlá:

- **Pilot sa oplatí financovať iba vtedy, ak sa rozhodnutie naozaj môže zmeniť.** Ak by ste nasadili bez ohľadu na výsledok pilotu, EVPI = 0 a pilot je divadlo.
- **Výdavky na pilot ohraničte EVPI.** Hodnota informácie je ohraničená hodnotou rozhodnutia, ktoré informuje.

Čiastočná EVPI (EVPPI) to rozširuje na jednotlivé parametre: „akú hodnotu má presne stanoviť práve číslo ušetreného času?“ — čo vám povie, čo má pilot merať. Pre ocenenie *konkrétnej* navrhovanej štúdie namiesto odstránenia všetkej neistoty pozri [EVSI](../očakávaná-hodnota-výberovej-informácie/).

## Úskalia

- **Spúšťanie pilotov bez rozhodovacieho pravidla** — informácia, ktorá nemôže zmeniť voľbu, je z definície bezcenná.
- **Ignorovanie nákladu oneskorenia pri zbere informácií**: 6-mesačný pilot oddiali 6 mesiacov prínosu ([náklady oneskorenia](../náklady-oneskorenia/)); čistá hodnota pilotu = vyriešená EVPI − náklady oneskorenia − náklady pilotu.
- **Považovanie EVPI za predpoveď.** Je to horná hranica hodnoty informácie, nie odhad toho, čo prinesie konkrétna štúdia.

## Zdroje

- Claxton K. "Exploring uncertainty in cost-effectiveness analysis." PharmacoEconomics 2008. <https://pubmed.ncbi.nlm.nih.gov/18279550/>
- York Health Economics Consortium glossary: EVPI. <https://yhec.co.uk/glossary/expected-value-of-perfect-information-evpi/>
