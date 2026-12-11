# Produktivnost razvijalcev z UI

Metrike o tem, kaj pomoč UI pri programiranju dejansko naredi z inženirskim izhodom: stopnje sprejemanja predlogov, pospeški v nadzorovanih študijah, prepustnost PR in ohranjanje kode. Dokazna podlaga je resnično protislovna — zato je popolna študija primera za razlikovanje med učinkovitostjo v idealnih in v resničnih razmerah, za obravnavo katerega je bila zgrajena zdravstvena ekonomika.

## Zakaj je to pomembno

Dve najpogosteje navajani nadzorovani študiji kažeta v nasprotni smeri:

- **Peng in sod. 2023 (randomizirana študija GitHub Copilot)**: razvijalci so s Copilotom nalogo strežnika HTTP na zeleni trati dokončali **55,8 % hitreje** (1 h 11 min proti 2 h 41 min, n=95).
- **Randomizirana študija METR 2025**: izkušeni razvijalci odprte kode, ki so delali na *lastnih zrelih repozitorijih*, so bili z orodji UI iz začetka 2025 **19 % počasnejši** (16 razvijalcev, 246 nalog) — hkrati pa so *verjeli*, da so 20 % hitrejši.

Obe študiji sta dobri. Ugotovitev je protislovje samo: učinkovitost pri nalogah na zeleni trati se ne prenese v učinkovitost v zreli kodni bazi in *zaznana* korist ne more nadomestiti izmerjene. Medicina ima imeni za oba pojava (pojasnjevalne proti pragmatičnim študijam; problem placeba) in stroj za njuno obravnavo.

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

## Praktični primer

Organizacija s 500 razvijalci pilotira pomočnika s pravo kontrolo (ujemajoče ekipe, 3 meseci, vnaprej zabeležene metrike):

```
Pilot result: PR cycle time −18%; merged PRs +6%; CFR unchanged;
              self-reported time saved 45 min/day; measured task-level ≈ 15 min/day

Value the MEASURED number: 500 × 0.25h × 220d × £60 × 0.6 utilization
                          ≈ £990,000/year capacity (non-cash-releasing)
Cost: 500 × £39/mo × 12 ≈ £234,000/year
Net capacity ratio ≈ 4:1 — fundable, at one-third the self-reported claim.
```

3-kratna vrzel med zaznanim in izmerjenim je ugotovitev METR v praksi; proračun na podlagi samoporočanja bi postavko koristi potrojil.

## Povezava s programskim inženirstvom

Uvozi iz zdravstvene ekonomike za vsakogar, ki vrednoti orodja UI: izvajajte **pragmatične študije** (vaša kodna baza, vaši inženirji, resnični zahtevki — ne dobaviteljeve predstavitvene naloge); **stopnjo sprejemanja obravnavajte kot nadomestno mero, ne izid** (to je [PPV](../klinično-vrednotenje-ui/) predlogov z vidika razvijalca — visoko sprejemanje z nizkim ohranjanjem je prekomerna diagnostika); vsak prirastek prepustnosti sparite s **preverbo stabilnosti** (DORA 2025: UI dvigne prepustnost in škodi stabilnosti — intervencija s stranskimi učinki potrebuje analizo neto koristi, po [metrikah DORA](../metrike-dora/)); in korist pošteno razvrstite kot zmogljivost ([prihranki, ki sproščajo in ki ne sproščajo denarja](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/)).

## Pasti

- **Presaditev dobaviteljevih študij**: številke randomiziranih študij na zeleni trati, uporabljene pri delu v podedovani kodi — natanko napaka, ki jo je razkrila študija METR.
- **Samoporočanje kot merjenje**: 20-odstotna vrzel v zaznavi je največja znana pristranskost v tej literaturi.
- **Napihovanje dejavnosti**: več PR in več kode je dejavnost, ne izid ([SPACE](../space-in-devex/)); sparite s predelavo in CFR.
- **Prezrtje krivulje učenja**: meritve v 2. tednu zajamejo učinke novosti v obe smeri; merite v ustaljenem stanju ([časovni horizont](../časovni-horizont/)).

## Viri

- Peng S, et al. "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot." 2023. <https://arxiv.org/abs/2302.06590>
- METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." 2025. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
- DORA 2025 report. <https://dora.dev/dora-report-2025/>
