# Produktivita vývojárov s AI

Metriky toho, čo pomoc AI pri programovaní naozaj robí s inžinierskym výstupom: miera prijatia návrhov, zrýchlenia v kontrolovaných štúdiách, priepustnosť PR a zotrvanie kódu. Dôkazná základňa je skutočne rozporná — a preto je dokonalou prípadovou štúdiou rozdielu medzi účinnosťou v štúdii a účinnosťou v praxi, na ktorý je zdravotnícka ekonómia stavaná.

## Prečo na tom záleží

Dve najcitovanejšie kontrolované štúdie ukazujú opačným smerom:

- **Peng et al. 2023 (RCT GitHub Copilot)**: vývojári dokončili úlohu postaviť HTTP server na zelenej lúke s Copilotom **o 55,8 % rýchlejšie** (1 h 11 min oproti 2 h 41 min, n=95).
- **METR 2025 RCT**: skúsení vývojári open source pracujúci na *vlastných zrelých repozitároch* boli s nástrojmi AI zo začiatku roka 2025 **o 19 % pomalší** (16 vývojárov, 246 úloh) — pričom *verili*, že sú o 20 % rýchlejší.

Obe sú dobré štúdie. Zistením je práve rozpor: účinnosť pri úlohe na zelenej lúke sa neprenáša na účinnosť v zrelej kódovej základni a *vnímaný* prínos nenahradí nameraný. Medicína má názvy pre oba javy (vysvetľujúce vs pragmatické štúdie; problém placeba) aj mechanizmy, ako s nimi narábať.

## Matematika

```
Acceptance rate  = accepted suggestions / shown suggestions
                   (GitHub telemetry ~30% avg; varies: SQL 45%, Python 35%, JS 28%)
Retention rate   = AI code surviving to merge / accepted AI code (~88% reported)
Speedup          = (t_control − t_AI) / t_control  (from controlled comparison ONLY)
Throughput delta = Δ merged PRs/dev/week (GitHub/Accenture field data: +8.7%)

Value model     = devs × time saved × loaded rate × utilization factor
                  — every term needs local measurement; see the tornado in
                  sensitivity-analysis.md, where time-saved dominates all
                  other parameters combined
```

## Riešený príklad

Organizácia s 500 vývojármi pilotuje asistenta so skutočnou kontrolou (spárované tímy, 3 mesiace, vopred zaregistrované metriky):

```
Pilot result: PR cycle time −18%; merged PRs +6%; CFR unchanged;
              self-reported time saved 45 min/day; measured task-level ≈ 15 min/day

Value the MEASURED number: 500 × 0.25h × 220d × £60 × 0.6 utilization
                          ≈ £990,000/year capacity (non-cash-releasing)
Cost: 500 × £39/mo × 12 ≈ £234,000/year
Net capacity ratio ≈ 4:1 — fundable, at one-third the self-reported claim.
```

Trojnásobná medzera medzi vnímaným a nameraným je zistenie METR v praxi; rozpočtovanie podľa sebahodnotenia by prínosový riadok strojnásobilo.

## Súvislosť so softvérovým inžinierstvom

Dovozy zo zdravotníckej ekonómie pre každého, kto hodnotí nástroje AI: robte **pragmatické štúdie** (vaša kódová základňa, vaši inžinieri, skutočné tikety — nie demonštračné úlohy dodávateľa); **mieru prijatia berte ako zástupný ukazovateľ, nie výsledok** (z pohľadu vývojára je to [PPV](../klinické-hodnotenie-ai/) návrhov — vysoké prijatie s nízkym zotrvaním je naddiagnostika); každý zisk priepustnosti spojte s **kontrolou stability** (DORA 2025: AI zvyšuje priepustnosť, škodí stabilite — intervencia s vedľajšími účinkami potrebuje analýzu čistého prínosu podľa [metrík DORA](../metriky-dora/)); a prínos poctivo zaraďte ako kapacitu ([hotovosť uvoľnená a neuvoľnená](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/)).

## Úskalia

- **Transplantácia štúdií dodávateľa**: čísla z RCT na zelenej lúke uplatnené na prácu so starým kódom — presne chyba, ktorú štúdia METR odhalila.
- **Sebahodnotenie ako meranie**: 20-bodová medzera vo vnímaní je najväčšie známe skreslenie v tejto literatúre.
- **Nafúknutie aktivity**: viac PR a viac kódu je Aktivita, nie výsledky ([SPACE](../space-a-devex/)); spájajte s prerábaním a CFR.
- **Ignorovanie krivky učenia**: merania v 2. týždni zachytávajú efekty novosti oboma smermi; merajte v ustálenom stave ([časový horizont](../časový-horizont/)).

## Zdroje

- Peng S, et al. "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot." 2023. <https://arxiv.org/abs/2302.06590>
- METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." 2025. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
- DORA 2025 report. <https://dora.dev/dora-report-2025/>
