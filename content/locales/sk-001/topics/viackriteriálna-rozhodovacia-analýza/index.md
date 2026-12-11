# Viackriteriálna rozhodovacia analýza (MCDA)

Viackriteriálna rozhodovacia analýza (MCDA) je bodovací model s váženým súčtom používaný v hodnotení zdravotníckych technológií, keď jediný prah ICER/ochoty platiť nezachytí všetko, na čom rozhodujúcemu záleží: rovnosť, nenaplnenú potrebu, inovatívnosť, dopad na rozpočet, závažnosť ochorenia. Každé kritérium dostane váhu vyjadrujúcu jeho dôležitosť (zistenú od zainteresovaných, váhy dávajú súčet 1), každá možnosť dostane za každé kritérium normalizované skóre (zvyčajne 0–1) a celkové skóre je vážený súčet — rovnaký matematický tvar ako bodovacia karta výberu softvérového dodávateľa.

## Prečo na tom záleží

MCDA sa používa v rámcoch ako EVIDEM a niektoré orgány HTA ju používajú pri hodnotení liekov na zriedkavé choroby, kde sa prísny prah nákladov na QALY považuje za príliš úzky na zachytenie všetkého, na čom pri rozhodnutí záleží. Pracovná skupina ISPOR pre vznikajúce dobré postupy MCDA formalizovala odporúčania, ako obhájiteľne zisťovať váhy a skóre, práve preto, že neformálne vážené rozhodnutie sa ľahko zostaví a ľahko zmanipuluje. Keď má zdravotnícka technológia naozaj rozmery hodnoty, ktoré jediný [prah ochoty platiť](../prahy-ochoty-platiť/) nevyjadrí — závažnosť, inováciu, rovnosť —, MCDA dáva rozhodujúcim výslovnú a auditovateľnú štruktúru na ich spojenie namiesto nevysloveného úsudku.

## Matematika

```
MCDA score = Σ_i (weight_i × score_i)

weights should sum to 1 (elicited via stakeholder methods such as swing
weighting or the Analytic Hierarchy Process)
```

## Riešený príklad

Komisia HTA boduje digitálnu terapeutiku podľa štyroch kritérií:

```
Criterion                          Weight   Score   Weight × Score
Clinical benefit                   0.4      0.8     0.32
Cost impact                        0.3      0.5     0.15
Disease severity / unmet need      0.2      0.9     0.18
Innovation                         0.1      0.6     0.06
                                    ─────                ─────
                                    1.0                  0.71
```

Váhy dávajú súčet 1,0 (0,4 + 0,3 + 0,2 + 0,1) a skóre MCDA je 0,71 (0,32 + 0,15 + 0,18 + 0,06). Komisia porovná 0,71 s vopred dohodnutým prahom alebo ho zaradí do poradia s konkurenčnými technológiami bodovanými rovnako.

## Súvislosť so softvérovým inžinierstvom

Je to presne tá istá matematika ako vážená bodovacia karta výberu dodávateľa, hodnotiaca matica RFP alebo bodovací model prioritizácie funkcií — pozri [kúpiť či vyvinúť](../kúpiť-či-vyvinúť/), klasické použitie váženej karty pri obstarávaní softvéru. Oplatí sa ju postaviť aj oproti [WSJF a CD3](../wsjf-a-cd3/): WSJF/CD3 je prioritizačná metóda založená na *pomere* (náklady oneskorenia delené veľkosťou alebo trvaním práce), kým MCDA je vážený *súčet*. MCDA a WSJF/CD3 sú dve štrukturálne odlišné odpovede na otázku „ako zoradiť súperiace možnosti“ a vedieť, ktorú dané rozhodnutie naozaj vyžaduje — aditívnu hodnotu naprieč nezávislými kritériami, alebo hustotu hodnoty na jednotku vzácnej kapacity —, je dôležitejšie než to, ktorý vzorec vyzerá prísnejšie.

## Úskalia

- **Skreslenie pri zisťovaní váh**: kto nastaví váhy, fakticky vopred určí poradie, takže „vzorec“ môže vyprať politické či obchodné rozhodnutie na objektívny výpočet. Zdokumentujte, kto váhy nastavil a ako.
- **Dvojité započítanie kritéria zachyteného inde**: bodovanie „nákladovej efektívnosti“ ako jedného kritéria a *zároveň* samostatné bodovanie „nákladového dopadu“ nadváži peniaze oproti ostatným kritériám bez toho, aby to niekto zamýšľal.
- **Falošná presnosť**: vážené skóre na dve desatinné miesta (0,71) naznačuje väčšiu prísnosť, než podkladové hodnotenia zainteresovaných na škále 0–10 naozaj unesú, a variabilita medzi hodnotiteľmi sa často vôbec neuvádza.

## Zdroje

- Thokala P, Devlin N, Marsh K, et al. "Multiple Criteria Decision Analysis for Health Care Decision Making — An Introduction: Report 1 of the ISPOR MCDA Emerging Good Practices Task Force." Value Health. 2016;19(1):1-13.
- Goetghebeur MM, Wagner M, Khoury H, et al. "Evidence and Value: Impact on DEcisionMaking — the EVIDEM framework and potential applications." BMC Health Serv Res. 2008;8:270.
