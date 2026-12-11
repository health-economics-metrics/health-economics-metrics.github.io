# Klīniskā MI novērtēšana

Klīniskā MI vai diagnostikas modeļa vērtēšanas pamatstatistika: jutība, specifiskums, AUROC, paredzošās vērtības un nepieciešamais skrīninga apjoms. Galvenā ekonomiskā mācība: **izcils AUROC vēl nepadara ieviešanu rentablu** — vērtība atkarīga no darbības punkta, izplatības un tā, kas notiek pēc katra pozitīva.

## Kāpēc tas ir svarīgi

Regulatori (FDA, MHRA) klīnisko MI apstiprina **fiksētā darbības punktā** — konkrētā jutības un specifiskuma pārī (piemēram, pirmā FDA apstiprinātā autonomā diabētiskās retinopātijas sistēma: noslēdzošajā pētījumā jutība 87,2%, specifiskums 90,7%). Tad veselības ekonomisti uzdod jautājumu, uz ko precizitātes metrikas neatbild: pie jūsu ieviešanas populācijas izplatības, cik *maksā* katra atklāšana un vai rīcība pēc tās ir tā vērta? Retinopātijas skrīninga MI ekonomiskais novērtējums (npj Digital Medicine 2024) parādīja, ka augstāka precizitāte vien negarantē rentabilitāti, kad ieskaitītas nosūtījumu izmaksas.

## Matemātika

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

## Izstrādāts piemērs

Viens modelis, divas vides — jutība 90%, specifiskums 93%:

```
Specialist clinic (prevalence 20%):
  PPV = (0.9×0.2)/(0.9×0.2 + 0.07×0.8) = 0.18/0.236 ≈ 76%  → 3 in 4 alerts real

Primary care (prevalence 1%):
  PPV = (0.9×0.01)/(0.9×0.01 + 0.07×0.99) = 0.009/0.0783 ≈ 11.5%
  → 8 in 9 alerts false; workup at £350 each:
  cost per true case = (0.009 + 0.0693) × 350 / 0.009 ≈ £3,045 per case found
```

Identisks modelis, krasi atšķirīga ekonomika — tāpēc vietnei specifiska novērtēšana ir regulatīvs temats un tāpēc "mūsu modelim AUROC ir 0,95" ir ekonomiskā pamatojuma sākums, nevis beigas. Pilnu programmas matemātiku skatiet [skrīninga ekonomikā](../skrīninga-ekonomika/).

## Saistība ar programmatūras inženieriju

Inženieriem, kas būvē vai pērk klīnisko MI: **piegādājiet jaukšanas matricu pie ieviešanas izplatības**, ne tikai ROC līkni; **ļaujiet slieksnim būt ekonomiskam lēmumam** — jutības un specifiskuma kompromisam jāminimizē sagaidāmās izmaksas (palaisti garām gadījumi × to izmaksas pret viltus trauksmēm × izmeklēšanas izmaksas), nevis jāmaksimizē etalona statistika; un atpazīstiet to pašu matemātiku savos rīkos — brīdinājumu sistēmas, anomāliju detektori un drošības skeneri ir diagnostiski testi pār zemas izplatības notikumu plūsmām, kur brīdinājumu nogurums ir [NNH](../ārstējamo-skaits-viena-ieguvumam/). Modeļa atjauninājumi, kas pārbīda darbības punktu, atkal atver ekonomiku (un regulatora apstiprinājumu — skatiet [MI regulatīvo novērtējumu](../mi-regulatīvā-novērtēšana/)).

## Biežākās kļūdas

- **AUROC iepirkšanās**: modeļu salīdzināšana pēc AUROC, kad tie darbosies pie viena sliekšņa — salīdziniet darbības punktā.
- **Pētījuma izplatības PPV citēšana reālai ieviešanai** — klasika; vienmēr pārrēķiniet pie vietējās izplatības.
- **Spektra nobīde**: modeļi, kas validēti uz acīmredzamiem gadījumiem pret veselām kontrolēm, uzrāda pārāk labus rezultātus neskaidrajā vidusdaļā, kas dominē praksē.
- **Nav lejupējā ceļa izmaksu**: katrs pozitīvais izraisa izmeklēšanu; modelis ir intervence *visa ceļa* ekonomikā.

## Avoti

- Diagnostic accuracy measures reference. <https://www.medcalc.org/en/manual/roc-curves.php>
- Economic evaluation of AI retinopathy screening, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01032-9>
- Laupacis et al., NEJM 1988 (NNT foundations). <https://pubmed.ncbi.nlm.nih.gov/3374545/>
