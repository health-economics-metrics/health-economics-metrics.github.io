# Pravdepodobnostná analýza citlivosti (PSA)

PSA priradí každému neistému parametru rozdelenie pravdepodobnosti, všetky ich naraz tisícky ráz navzorkuje (Monte Carlo) a vykáže *pravdepodobnosť*, že možnosť je najlepšou voľbou — namiesto jediného bodového odhadu.

## Prečo na tom záleží

Referenčný prípad NICE PSA *vyžaduje*. Deterministická analýza odpovedá na „čo ak je jeden vstup chybný?“; PSA odpovedá na „vzhľadom na všetko, čo naraz nevieme, ako pravdepodobné je, že rozhodneme správne?“ Jej typickým výstupom je **krivka prijateľnosti nákladovej efektívnosti (CEAC)**, ktorá zobrazuje pravdepodobnosť, že možnosť je nákladovo efektívna, v závislosti od prahu ochoty platiť — zmení „ICER je 24 000 £/QALY“ na „so 78 % pravdepodobnosťou je to pri 30 000 £/QALY správna voľba“.

## Matematika

```
For each of N draws (N ≈ 10,000):
  sample every parameter θ from its distribution
    (costs ~ Gamma, probabilities ~ Beta, utilities ~ Beta, effects ~ Normal/logNormal)
  compute NMB_j(θ) = λ × Effect_j(θ) − Cost_j(θ) for each option j

CEAC_j(λ) = fraction of draws in which option j has the highest NMB at threshold λ
```

Pozri [čistý peňažný prínos](../čistý-peňažný-prínos/) pre NMB a [prahy ochoty platiť](../prahy-ochoty-platiť/) pre λ.

## Riešený príklad

Obchodný prípad migrácie platformy. Tri neisté vstupy:

```
Migration cost      ~ Gamma,  mean £800k, sd £200k
Annual benefit      ~ Normal, mean £350k, sd £150k
Benefit duration    ~ Uniform, 3–6 years
```

Pre každé z 10 000 ťahov sa vypočíta čistý prínos = trvanie × ročná hodnota − náklady (diskontovanie pre prehľadnosť vynechané). Ilustratívne výsledky:

```
Mean net benefit:      £775k
Probability net > 0:   0.86
5th–95th percentile:  −£180k … +£1.9M
```

Bodový odhad hovoril „jednoznačne áno“. PSA hovorí „86 % áno, so skutočným chvostom, kde prídeme o viac než 180 tis. £“ — presne to potrebuje vlastník portfólia, a zároveň to oceňuje argument pre prieskumnú fázu najskôr (pozri [EVPI](../očakávaná-hodnota-dokonalej-informácie/)).

## Súvislosť so softvérovým inžinierstvom

Inžinieri už Monte Carlu dôverujú pri predpovedaní dodávok (vzorkovanie priepustnosti poráža bodové odhady). Ten istý mechanizmus rozšírte na peniaze: rozdelenia pre prijatie, ušetrený čas a plat, a potom vykážte „pravdepodobnosť, že táto platformová investícia bude čisto kladná“ namiesto falošne presnej návratnosti. Krivka v štýle CEAC — pravdepodobnosť, že ide o najlepšiu možnosť, v závislosti od toho, ako organizácia oceňuje hodinu inžiniera — je pre investičný výbor naozaj lepší artefakt než akékoľvek jedno číslo.

## Úskalia

- **Smetiarske rozdelenia**: PSA s vymyslenými smerodajnými odchýlkami je deterministická analýza v laboratórnom plášti. Rozptyly zakladajte na dátach alebo na štruktúrovanom zisťovaní od expertov.
- **Ignorovanie korelácie** medzi parametrami (vysoké prijatie obvykle koreluje s vysokou úsporou času); nezávislé vzorkovanie podhodnocuje chvostové riziko.
- **Vykazovanie iba priemeru** simulácie — celý zmysel je v rozdelení a pravdepodobnosti rozhodnutia.

## Zdroje

- Fenwick E, Claxton K, Sculpher M. "Representing uncertainty: the role of cost-effectiveness acceptability curves." Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11316594/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
