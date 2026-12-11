# L-Evalwazzjoni tal-AI Klinika

L-istatistika ewlenija biex tevalwa mudell tal-AI klinika jew dijanjostiku: sensittività, speċifiċità, AUROC, valuri predittivi, u n-numru meħtieġ biex jiġu skrinjati. Il-lezzjoni ekonomika ċentrali: **AUROC eċċellenti ma tagħmilx implimentazzjoni kosteffettiva** — il-valur jiddependi mill-punt tat-tħaddim, il-prevalenza, u dak li jiġri aktar 'l isfel ta' kull pożittiv.

## Għaliex huwa importanti

Ir-regolaturi (FDA, MHRA) jawtorizzaw l-AI klinika f'**punt tat-tħaddim imsakkar** — par speċifiku ta' sensittività/speċifiċità (eż. l-ewwel sistema awtonoma approvata mill-FDA għar-retinopatija dijabetika: sensittività 87.2%, speċifiċità 90.7% fil-prova ewlenija tagħha). L-ekonomisti tas-saħħa mbagħad jistaqsu l-mistoqsija li l-metriċi tal-preċiżjoni ma jistgħux iwieġbu: bil-prevalenza tal-popolazzjoni tal-implimentazzjoni tiegħek, kemm *tiswa* kull sejba, u jistħoqq taġixxi fuqha? Evalwazzjoni ekonomika ta' AI għall-iscreening tar-retinopatija (npj Digital Medicine 2024) uriet li preċiżjoni ogħla waħdu ma ggarantixxietx kosteffettività ladarba l-kostijiet tar-riferiment ġew magħduda.

## Il-matematika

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

## Eżempju maħdum

L-istess mudell, żewġ ambjenti — sensittività 90%, speċifiċità 93%:

```
Specialist clinic (prevalence 20%):
  PPV = (0.9×0.2)/(0.9×0.2 + 0.07×0.8) = 0.18/0.236 ≈ 76%  → 3 in 4 alerts real

Primary care (prevalence 1%):
  PPV = (0.9×0.01)/(0.9×0.01 + 0.07×0.99) = 0.009/0.0783 ≈ 11.5%
  → 8 in 9 alerts false; workup at £350 each:
  cost per true case = (0.009 + 0.0693) × 350 / 0.009 ≈ £3,045 per case found
```

Mudell identiku, ekonomija radikalment differenti — li hija r-raġuni li l-evalwazzjoni speċifika għas-sit hija tema regolatorja u għaliex "il-mudell tagħna għandu AUROC ta' 0.95" hija l-bidu ta' każ ekonomiku, mhux it-tmiem. Ara [l-ekonomija tal-iscreening](../l-ekonomija-tal-iscreening/) għall-matematika sħiħa tal-programm.

## Rabta mal-inġinerija tas-softwer

Għall-inġiniera li jibnu jew jixtru AI klinika: **ibgħat il-matriċi tal-konfużjoni bil-prevalenza tal-implimentazzjoni**, mhux il-kurva ROC waħedha; **ħalli l-limitu jkun deċiżjoni ekonomika** — il-kompromess sens/spec għandu jnaqqas il-kost mistenni (każijiet mitlufa × kost tat-telf kontra allarmi foloz × kost tal-investigazzjoni), mhux jimmassimizza statistika ta' punt ta' referenza; u agħraf l-istess matematika fl-għodod tiegħek stess — sistemi ta' allarmi, sejbien ta' anomaliji u scanners tas-sigurtà huma testijiet dijanjostiċi fuq flussi ta' avvenimenti bi prevalenza baxxa, bl-għejja tal-allarmi bħala l-[NNH](../in-numru-meħtieġ-biex-jiġu-ttrattati/). Aġġornamenti tal-mudell li jċaqalqu l-punt tat-tħaddim jerġgħu jiftħu l-ekonomija (u l-approvazzjoni regolatorja — ara [il-valutazzjoni regolatorja tal-AI](../il-valutazzjoni-regolatorja-tal-ai/)).

## Nases komuni

- **Xiri tal-AUROC**: tqabbil ta' mudelli fuq AUROC meta se jaħdmu b'limitu wieħed — qabbel fil-punt tat-tħaddim.
- **PPV tal-prevalenza tal-prova kkwotat għal implimentazzjoni fid-dinja reali** — il-klassika; dejjem erġa' kkalkula bil-prevalenza lokali.
- **Preġudizzju tal-ispettru**: mudelli vvalidati fuq każijiet ovvji kontra kontrolli b'saħħithom jirnexxu żżejjed fin-nofs ambigwu li jiddomina l-prattika.
- **L-ebda kostar tal-mogħdija aktar 'l isfel**: kull pożittiv iqajjem investigazzjoni; mudell huwa intervent fuq l-ekonomija tal-*mogħdija kollha*.

## Sorsi

- Diagnostic accuracy measures reference. <https://www.medcalc.org/en/manual/roc-curves.php>
- Economic evaluation of AI retinopathy screening, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01032-9>
- Laupacis et al., NEJM 1988 (NNT foundations). <https://pubmed.ncbi.nlm.nih.gov/3374545/>
