# Hodnotenie zdravotníckych technológií (HTA)

HTA je formálny, inštitucionalizovaný proces, ktorým zdravotné systémy rozhodujú, či sa za technológiu — liek, pomôcku či softvér — oplatí platiť. Spája dôkazy o klinickej účinnosti s ekonomickým hodnotením podľa zverejnenej, záväznej metodiky.

## Prečo na tom záleží

Ak predávate národnej zdravotnej službe, orgán HTA môže doslova rozhodnúť o vašom prístupe na trh. Poznať miestny proces znamená poznať svojho skutočného regulátora hodnoty:

- **NICE (Anglicko)**: zákonné hodnotenia podľa definovaného *referenčného prípadu* — QALY z [EQ-5D](../eq-5d/), [perspektíva](../perspektíva-analýzy/) NHS+PSS, [diskontovanie](../diskontovanie-a-časová-preferencia/) 3,5 %, povinná [PSA](../pravdepodobnostná-analýza-citlivosti/) — posudzované voči 20–30 tis. £/QALY s [modifikátormi závažnosti](../deficit-qaly-a-modifikátory-závažnosti/); vysoko špecializované technológie až vyše 100 tis. £ s vážením.
- **ICER (USA, mimovládny)**: správy o dôkazoch s *referenčnou cenou zdravotného prínosu* — cenou, pri ktorej by bol produkt nákladovo efektívny pri 100–150 tis. $ za QALY/evLYG — používanou ako vyjednávacia páka; plus upozornenia na „dostupnosť“ podľa dopadu na rozpočet.
- **Kanada (CADTH → CDA-AMC)**: posúdenia úhrady pri ≈50 tis. CAD$/QALY; historicky žiadali zníženie ceny pri ~95 % podaní.

## Matematika

Sila HTA nie je vzorec, ale **predpísaná metóda**: každé podanie počíta rovnaký [ICER](../prírastkový-pomer-nákladov-a-účinnosti/) podľa rovnakých pravidiel referenčného prípadu, takže výsledky sú porovnateľné medzi produktmi aj rokmi. Referenčný prípad určuje mieru výsledku, nástroj úžitku, perspektívu, výber komparátora, diskontnú sadzbu, časový horizont a analýzu neistoty — a tým odstraňuje každý stupeň voľnosti, ktorý by sponzor mohol zmanipulovať.

## Riešený príklad

Digitálna terapeutika ide na hodnotenie v štýle NICE:

```
Model: ΔC = +£450/patient, ΔE = +0.03 QALYs → ICER = £15,000/QALY ✓ under £20k
Reference-case checks:
  utilities from EQ-5D-5L with UK value set              ✓
  comparator = current care pathway (not "no treatment") ✓
  PSA: 71% probability cost-effective at £20k            ✓ (reported)
  severity modifier: shortfall below ×1.2 bounds         — none claimed
Recommendation: routine commissioning, with real-world data collection.
```

Vlastná preferovaná analýza sponzora ukazovala 9 000 £/QALY; referenčný prípad ju posunul na 15 000 £ tým, že vynútil poctivý komparátor. Ten rozdiel je *dôvod*, prečo referenčné prípady existujú.

## Súvislosť so softvérovým inžinierstvom

Prenosným artefaktom je **vnútorný referenčný prípad**: jedna predpísaná metóda pre všetky obchodné prípady nástrojov/platforiem — priznaný komparátor, štandardné jednotkové náklady (vzor pozri v [národnom sadzobníku a jednotkových nákladoch](../národný-sadzobník-a-jednotkové-náklady/)), pevná diskontná sadzba, povinná analýza citlivosti, štandardná šablóna. „AMCP dokumentácia pre nástroje“ predkladaná platformovej rade robí návrhy porovnateľnými a manipuláciu viditeľnou, presne ako HTA pri liekoch. Začnite menšie než NICE: dvojstranová šablóna plus zverejnený cenník porazí absenciu akéhokoľvek štandardu.

Ako sa viaccyklový model HTA reálne simuluje po kohortách cyklus za cyklom, pozri [simuláciu Markovovej kohorty](../simulácia-markovovej-kohorty/).

## Úskalia

- **Považovanie HTA za formalitu po regulačnom povolení** — povolenie CE/UKCA/FDA hovorí, že produkt je bezpečný; HTA rozhoduje, či sa *oplatí kúpiť*. Iná prekážka, iné dôkazy.
- **Stavanie ekonomického modelu po štúdii** — tvorbu dôkazov treba navrhovať odzadu od požiadaviek referenčného prípadu.
- **Ignorovanie rozdielov jurisdikcií**: ICER financovateľný v USA pri 120 tis. $/QALY neprejde cez NICE pri 30 tis. £; dôkazy aj ceny plánujte po trhoch.

## Zdroje

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER 2023 Value Assessment Framework. <https://icer.org/our-approach/methods-process/value-assessment-framework/>
- Canada's Drug Agency (CDA-AMC). <https://www.cda-amc.ca/>
