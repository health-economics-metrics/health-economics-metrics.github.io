# Nemecká rýchla dráha DiGA

DiGA (Digitale Gesundheitsanwendungen) je nemecká zákonná cesta „aplikácií na predpis“ — prvý národný systém na svete, v ktorom lekári predpisujú schválené zdravotné aplikácie a zákonné poistenie ich musí preplácať. Je to hlavný živý experiment platenia za digitálne terapeutiky v národnom meradle.

## Prečo na tom záleží

DiGA odpovedala na otázku, ktorú si kladie každá firma digitálneho zdravotníctva — „kto naozaj zaplatí?“ — zákonom (DVG, 2019). Dizajn je pozoruhodný:

- **Rýchle rozhodnutie**: BfArM (regulátor) musí rozhodnúť do 3 mesiacov.
- **Dočasné zaradenie**: aplikácie môžu byť zaradené na 12 mesiacov, *kým ešte tvoria dôkazy* — a počas kľúčovej štúdie zarábajú.
- **Termín na dôkazy**: preukázať „pozitívny zdravotný účinok“ (zdravotný prínos alebo pre pacienta relevantné štrukturálne či procesné zlepšenie) porovnávacou štúdiou — zvyčajne randomizovanou — alebo vyradenie. Zhruba polovica dočasných zaradení sa nepodarí premeniť.
- **Cena**: výrobca voľne určí cenu prvého roka; potom sa vyjednáva so zväzom poisťovní. Mediánové počiatočné 3-mesačné ceny okolo 500 €; od 2026 pribúdajú prvky ceny podľa výsledkov.

Kontrola reality trhu (výskum do konca 2024): ~68 zaradených aplikácií, vyše 1 milióna predpisov kumulatívne, ~81 % predpisov aktivovaných, ~234 mil. € kumulatívnych výdavkov poisťovní — skutočný trh, ale skromný oproti humbugu, a adherencia po aktivácii zostáva slabinou.

## Matematika

Obchodný model, ktorý si počíta každý zakladateľ DiGA:

```
Revenue = prescriptions × activation rate × price per prescription period
Evidence cost = pivotal RCT (typically €1M–3M) within the 12-month window
Expected value = P(evidence succeeds) × steady-state revenue − evidence cost

With ~50% conversion failure, P must be honestly assessed — half the field
spends the RCT money and loses the listing.
```

## Riešený príklad

Aplikácia na zvládanie depresie sa dočasne zaradí za 450 € za štvrťrok:

```
Year 1: 20,000 prescriptions × 81% activation × €450 ≈ €7.3M revenue
RCT cost: €2M, running concurrently
Outcome A (evidence positive): permanent listing, negotiated price ~€380,
  steady state 60,000 scripts/yr ≈ €18.5M/yr
Outcome B (evidence fails): delisted at month 12; revenue stops.
```

Dočasný rok financuje tvorbu dôkazov — hlavná inovácia dráhy. Porovnajte s tradičným poradím (najprv dôkazy, príjem o roky neskôr), ktoré vyhladuje práve produkty, ktoré chce DiGA umožniť.

## Súvislosť so softvérovým inžinierstvom

Vzor DiGA — **dočasné prijatie s vopred zaregistrovanou metrikou úspechu a automatickým uplynutím** — sa dá priamo kopírovať pre riadenie inžinierskych nástrojov: vypustite nástroj k produkčným používateľom na 12 mesiacov, vopred zaregistrujte metriku (odmeraný ušetrený čas, zníženie incidentov) a nechajte ho automaticky uplynúť, ak dôkazy neprídu. Rieši pilotný paradox (nástroje, ktoré potrebujú rozsah na preukázanie hodnoty, rozsah nikdy nedostanú) bez toho, aby dávali trvalý status neoverenej technológii. Údaje o 81 % aktivácii a nízkej adherencii nesú aj produktové poučenie: predpis (alebo príkaz vedenia) prinesie inštalácie; len kvalita produktu prinesie trvalé používanie — pozri [adherenciu a vytrvalosť](../adherencia-a-vytrvalosť/).

## Úskalia

- **Považovanie zaradenia za cieľovú čiaru** — predpisy vyžadujú dôveru predpisujúceho; mnohé zaradené DiGA majú zanedbateľný objem.
- **Poddimenzovanie kľúčovej štúdie** na úsporu peňazí počas roka s príjmom — falošná úspora, ktorá vysvetľuje veľkú časť 50 % miery neúspechu.
- **Prenášanie modelu bez platiteľa**: DiGA funguje, lebo úhrada je zákonná; kópia bez povinného platenia je len pilotný program.

## Zdroje

- Analysis of the DiGA market, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- DiGA pricing trends, npj Digital Medicine 2025. <https://www.nature.com/articles/s41746-025-01879-6>
- BfArM, Digital Health Applications. <https://www.bfarm.de/EN/Medical-devices/Tasks/DiGA-and-DiPA/Digital-Health-Applications/_node.html>
