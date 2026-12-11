# Klinické hodnotenie AI

Základné štatistiky na hodnotenie klinického AI či diagnostického modelu: senzitivita, špecificita, AUROC, prediktívne hodnoty a počet potrebných skrínovaných. Hlavné ekonomické poučenie: **skvelé AUROC ešte neznamená nákladovo efektívne nasadenie** — hodnota závisí od pracovného bodu, prevalencie a toho, čo sa deje po každom pozitívnom výsledku.

## Prečo na tom záleží

Regulátori (FDA, MHRA) povoľujú klinické AI pri **uzamknutom pracovnom bode** — konkrétnej dvojici senzitivita/špecificita (napr. prvý autonómny systém na diabetickú retinopatiu povolený FDA: senzitivita 87,2 %, špecificita 90,7 % v kľúčovej štúdii). Zdravotnícki ekonómovia potom kladú otázku, na ktorú metriky presnosti neodpovedia: koľko pri prevalencii vašej cieľovej populácie *stojí* každý nález a oplatí sa podľa neho konať? Ekonomické hodnotenie AI na skríning retinopatie (npj Digital Medicine 2024) ukázalo, že samotná vyššia presnosť po započítaní nákladov odporúčaní nákladovú efektívnosť nezaručila.

## Matematika

```
Sensitivity = TP / (TP + FN)        — of the truly positive, share caught
Specificity = TN / (TN + FP)        — of the truly negative, share cleared
AUROC       = P(model ranks a random positive above a random negative)
              0.5 chance … 1.0 perfect; threshold-independent — and therefore
              deployment-decision-insufficient

PPV = TP / (TP + FP)   ← prevalence-dependent (Bayes); collapses when rare
NPV = TN / (TN + FN)

NNS  ≈ 1 / (prevalence × sensitivity)       — screened per true case found
Cost per true case = programme cost / TP      — the economic bottom line
```

## Riešený príklad

Rovnaký model, dve prostredia — senzitivita 90 %, špecificita 93 %:

```
Specialist clinic (prevalence 20%):
  PPV = (0.9×0.2)/(0.9×0.2 + 0.07×0.8) = 0.18/0.236 ≈ 76%  → 3 in 4 alerts real

Primary care (prevalence 1%):
  PPV = (0.9×0.01)/(0.9×0.01 + 0.07×0.99) = 0.009/0.0783 ≈ 11.5%
  → 8 in 9 alerts false; workup at £350 each:
  cost per true case = (0.009 + 0.0693) × 350 / 0.009 ≈ £3,045 per case found
```

Totožný model, radikálne odlišná ekonomika — preto je hodnotenie na konkrétnom pracovisku regulačnou témou a preto je „náš model má AUROC 0,95“ začiatkom ekonomického argumentu, nie jeho koncom. Úplnú programovú matematiku pozri v [ekonomike skríningu](../ekonomika-skríningu/).

## Súvislosť so softvérovým inžinierstvom

Pre inžinierov, ktorí klinické AI stavajú či kupujú: **dodávajte maticu zámen pri prevalencii nasadenia**, nielen krivku ROC; **nech je prah ekonomickým rozhodnutím** — kompromis senzitivity a špecificity má minimalizovať očakávané náklady (zmeškané prípady × cena zmeškania vs falošné poplachy × cena vyšetrenia), nie maximalizovať benchmarkovú štatistiku; a tú istú matematiku spoznajte vo vlastných nástrojoch — systémy upozornení, detektory anomálií a bezpečnostné skenery sú diagnostické testy nad prúdmi udalostí s nízkou prevalenciou, kde je únava z upozornení [NNH](../počet-potrebných-liečených/). Aktualizácie modelu, ktoré posúvajú pracovný bod, znova otvárajú ekonomiku (aj regulačné povolenie — pozri [regulačné hodnotenie AI](../regulačné-hodnotenie-ai/)).

## Úskalia

- **Nakupovanie podľa AUROC**: porovnávanie modelov podľa AUROC, hoci budú bežať pri jednom prahu — porovnávajte v pracovnom bode.
- **PPV z prevalencie štúdie citované pre reálne nasadenie** — klasika; vždy prepočítajte pri miestnej prevalencii.
- **Skreslenie spektra**: modely validované na zjavných prípadoch oproti zdravým kontrolám podávajú nadmerný výkon v porovnaní s nejednoznačným stredom, ktorý v praxi prevláda.
- **Žiadne ocenenie následnej trasy**: každý pozitívny výsledok spúšťa vyšetrenie; model je intervencia do ekonomiky *celej trasy*.

## Zdroje

- Diagnostic accuracy measures reference. <https://www.medcalc.org/en/manual/roc-curves.php>
- Economic evaluation of AI retinopathy screening, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01032-9>
- Laupacis et al., NEJM 1988 (NNT foundations). <https://pubmed.ncbi.nlm.nih.gov/3374545/>
