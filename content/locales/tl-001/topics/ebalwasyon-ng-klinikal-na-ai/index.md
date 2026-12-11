# Ebalwasyon ng Klinikal na AI

Mga pangunahing estadistika sa pag-eebalweyt ng klinikal na AI o modelong diagnostic: sensitivity, specificity, AUROC, predictive value, at bilang na kailangang i-screen. Ang pangunahing aral pang-ekonomiya: **hindi nagbubunga ng sulit na deployment ang mahusay na AUROC** — nakasalalay ang halaga sa punto ng operasyon, pagkalaganap, at kung ano ang mangyayari pagkatapos ng bawat positibo.

## Bakit ito mahalaga

Inaawtorisa ng mga regulator (FDA, MHRA) ang klinikal na AI sa **nakapirming punto ng operasyon** — tiyak na pares ng sensitivity/specificity (hal., ang unang awtonomong sistema sa diabetic retinopathy na pinahintulutan ng FDA: sensitivity 87.2%, specificity 90.7% sa mapagpasyang pagsubok). Saka itinatanong ng mga ekonomista sa kalusugan ang hindi masasagot ng sukatan ng katumpakan: sa pagkalaganap ng populasyong pagde-deployan, magkano ang *gastos* ng bawat pagtuklas, at sulit bang aksiyunan? Ipinakita ng pang-ekonomiyang ebalwasyon ng AI sa screening ng retinopathy (npj Digital Medicine 2024) na hindi ginagarantiya ng mas mataas na katumpakan lang ang pagiging sulit kapag binilang ang gastos ng referral.

## Ang matematika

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

## Halimbawang kinuwenta

Iisang modelo, dalawang setting — sensitivity 90%, specificity 93%:

```
Specialist clinic (prevalence 20%):
  PPV = (0.9×0.2)/(0.9×0.2 + 0.07×0.8) = 0.18/0.236 ≈ 76%  → 3 in 4 alerts real

Primary care (prevalence 1%):
  PPV = (0.9×0.01)/(0.9×0.01 + 0.07×0.99) = 0.009/0.0783 ≈ 11.5%
  → 8 in 9 alerts false; workup at £350 each:
  cost per true case = (0.009 + 0.0693) × 350 / 0.009 ≈ £3,045 per case found
```

Magkaparehong modelo, lubhang magkaibang ekonomiya — kaya tema ng regulasyon ang ebalwasyong partikular sa site at kaya simula, hindi wakas, ng kasong pang-ekonomiya ang "0.95 AUROC ang modelo namin." Tingnan ang [ekonomiya ng screening](../ekonomiya-ng-screening/) para sa buong matematika ng programa.

## Kaugnayan sa software engineering

Para sa mga inhinyerong gumagawa o bumibili ng klinikal na AI: **ipadala ang confusion matrix sa pagkalaganap ng deployment**, hindi ang ROC curve lang; **hayaang pasyang pang-ekonomiya ang hangganan** — dapat paliitin ng palitan ng sens/spec ang inaasahang gastos (napalampas na kaso × gastos ng palampas laban sa maling alarma × gastos ng pagsusuri), hindi palakihin ang estadistika ng benchmark; at kilalanin ang parehong matematika sa sarili mong tool — mga diagnostic test sa daloy ng pangyayaring mababa ang pagkalaganap ang mga sistema ng alerto, anomaly detector, at security scanner, na alert fatigue ang [NNH](../bilang-na-kailangang-gamutin/). Muling binubuksan ng pagbabago ng modelo na naglilipat ng punto ng operasyon ang ekonomiya (at ang clearance ng regulator — tingnan ang [regulatoryong ebalwasyon ng AI](../regulatoryong-ebalwasyon-ng-ai/)).

## Mga patibong

- **Pamimili ng AUROC**: paghahambing ng modelo sa AUROC gayong sa iisang hangganan sila tatakbo — ihambing sa punto ng operasyon.
- **PPV ng pagkalaganap sa pagsubok na binabanggit para sa totoong deployment** — ang klasiko; laging kuwentahin muli sa lokal na pagkalaganap.
- **Spectrum bias**: sobrang galing sa halatang kaso laban sa malulusog ang modelong napatunayan doon, kumpara sa malabong gitna na nangingibabaw sa praktika.
- **Walang pagkuwenta sa daanan pagkatapos**: nagpapasimula ng pagsusuri ang bawat positibo; interbensiyon sa ekonomiya ng *buong daanan* ang modelo.

## Mga sanggunian

- Diagnostic accuracy measures reference. <https://www.medcalc.org/en/manual/roc-curves.php>
- Economic evaluation of AI retinopathy screening, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01032-9>
- Laupacis et al., NEJM 1988 (NNT foundations). <https://pubmed.ncbi.nlm.nih.gov/3374545/>
