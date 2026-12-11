# Analýza nákladov a dôsledkov (CCA)

CCA predkladá náklady popri **rozčlenenej tabuľke všetkých výsledkov** — klinických, prevádzkových a zážitkových — bez ich zlievania do jedného pomeru či skóre. Rozhodujúci výslovne zvažuje kompromisy.

## Prečo na tom záleží

CCA je **uprednostňovaný ekonomický formát** NICE pre väčšinu digitálnych zdravotníckych technológií podľa Rámca štandardov dôkazov. Digitálne produkty prinášajú rôznorodé účinky (ušetrený čas, spokojnosť, menej nedostavení sa, malé klinické zisky), ktoré sa bránia poctivému zlúčeniu do jedného čísla QALY. Namiesto vynucovania krehkej zloženiny ukazuje CCA celú účtovnú knihu. Pre väčšinu softvérových obchodných prípadov je zároveň najpoctivejším aj najpresvedčivejším formátom, lebo každý zainteresovaný si nájde svoj rozhodujúci riadok.

## Matematika

Zámerne neexistuje agregačný vzorec. Výstupom je tabuľka:

```
                          Intervention   Comparator   Difference
Costs (annual)            £X             £Y           ΔC
Outcome 1 (natural units) …              …            Δ1
Outcome 2                 …              …            Δ2
Qualitative outcomes      described, not scored
```

Každý riadok si ponecháva vlastné jednotky. Pravidlá: každý dôsledok je stanovený vopred (žiadne vyberanie po výsledkoch); všade rovnaká [perspektíva](../perspektíva-analýzy/) a [horizont](../časový-horizont/); neistota po riadkoch.

## Riešený príklad

Digitálna platforma predoperačného vyšetrenia oproti telefonickému procesu, za rok, jeden trust:

```
                              Digital      Phone       Difference
Running cost                  £180,000     £95,000     +£85,000
Nurse hours on assessments    6,200        11,800      −5,600 hrs
On-day surgery cancellations  92           174         −82
Patient satisfaction (CSAT)   4.5/5        3.9/5       +0.6
Assessments lost/incomplete   1.2%         4.8%        −3.6 pp
```

Žiadne jedno skóre — a predsa sa o rozhodnutí ľahko uvažuje: 85 000 £ kúpi 5 600 hodín sestier (≈ 15 £/hodinu, hlboko pod akýmikoľvek personálnymi nákladmi), 82 odvrátených zrušení (každé zmarí operačný slot v hodnote ~1 200 £) a lepšiu skúsenosť. Výbor zároveň vidí presne, čo *nedostáva*: žiadny tvrdený účinok na QALY ani úmrtnosť.

## Súvislosť so softvérovým inžinierstvom

CCA je formálna verzia vyváženej výsledkovej karty, ktorú dobrý platformový návrh už používa: náklady vedľa metrík DORA, skóre DevEx, počtov incidentov — bez zlučovania. Disciplína zo zdravotníckej ekonómie, ktorú treba pridať: **riadky stanovte vopred** (rozhodnite pred pilotom, čo sa počíta, aby ste nemohli potichu vypustiť zhoršenú metriku) a **ukazujte nepriaznivé riadky** — CCA iba s dobrými správami je marketing. CCA použite, keď neexistuje obhájiteľná zloženina, čo pri vývojárskych nástrojoch platí takmer vždy.

## Úskalia

- **Vyberané dôsledky** — integrita formátu závisí od stanovenia vopred.
- **Prepašovaná agregácia**: farebné kódovanie či „celkové skóre“ znova zavádzajú svojvoľné váhy, ktorým sa má CCA vyhnúť.
- **Rozhodovacia paralýza**: CCA potrebuje rozhodujúceho, ktorý je ochotný vážiť kompromisy; spojte ju s odporúčaním a zdôvodnením.

## Zdroje

- NICE Evidence Standards Framework for digital health technologies (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
