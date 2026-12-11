# Evaluarea AI clinic

Statisticile de bază pentru evaluarea unui model AI clinic sau de diagnostic: sensibilitate, specificitate, AUROC, valori predictive și numărul necesar de screenuit. Lecția economică centrală: **un AUROC excelent nu face o implementare cost-eficientă** — valoarea depinde de punctul de operare, de prevalență și de ce se întâmplă în aval de fiecare pozitiv.

## De ce contează

Reglementatorii (FDA, MHRA) autorizează AI clinic la un **punct de operare blocat** — o pereche anume sensibilitate/specificitate (de ex. primul sistem autonom de retinopatie diabetică autorizat de FDA: sensibilitate 87,2%, specificitate 90,7% în studiul pivot). Economiștii sănătății pun apoi întrebarea la care metricile de acuratețe nu pot răspunde: la prevalența populației voastre de implementare, cât *costă* fiecare detecție și merită să acționați? O evaluare economică a AI pentru screeningul retinopatiei (npj Digital Medicine 2024) a arătat că acuratețea mai mare singură nu garanta cost-eficacitatea odată ce se numărau costurile de trimitere.

## Matematica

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

## Exemplu lucrat

Același model, două contexte — sensibilitate 90%, specificitate 93%:

```
Specialist clinic (prevalence 20%):
  PPV = (0.9×0.2)/(0.9×0.2 + 0.07×0.8) = 0.18/0.236 ≈ 76%  → 3 in 4 alerts real

Primary care (prevalence 1%):
  PPV = (0.9×0.01)/(0.9×0.01 + 0.07×0.99) = 0.009/0.0783 ≈ 11.5%
  → 8 in 9 alerts false; workup at £350 each:
  cost per true case = (0.009 + 0.0693) × 350 / 0.009 ≈ £3,045 per case found
```

Model identic, economie radical diferită — de aceea evaluarea specifică locului este o temă de reglementare și de aceea „modelul nostru are AUROC 0,95” este începutul unui argument economic, nu sfârșitul. Vedeți [economia screeningului](../economia-screeningului/) pentru matematica completă a programului.

## Legătura cu ingineria software

Pentru inginerii care construiesc sau cumpără AI clinic: **livrați matricea de confuzie la prevalența de implementare**, nu doar curba ROC; **lăsați pragul să fie o decizie economică** — compromisul sensibilitate/specificitate trebuie să minimizeze costul așteptat (cazuri ratate × costul ratării față de alarme false × costul investigației), nu să maximizeze o statistică de benchmark; și recunoașteți aceeași matematică în propriile instrumente — sistemele de alertă, detectoarele de anomalii și scanerele de securitate sunt teste de diagnostic peste fluxuri de evenimente cu prevalență scăzută, cu oboseala de alerte drept [NNH](../numărul-necesar-de-tratat/). Actualizările modelului care mută punctul de operare redeschid economia (și autorizarea de reglementare — vedeți [evaluarea reglementară a AI](../evaluarea-reglementară-a-ai/)).

## Capcane

- **Cumpărarea AUROC**: compararea modelelor pe AUROC când vor rula la un singur prag — comparați la punctul de operare.
- **PPV la prevalența studiului citat pentru implementarea reală** — clasicul; recalculați întotdeauna la prevalența locală.
- **Bias de spectru**: modelele validate pe cazuri evidente vs controale sănătoase performează excesiv de bine pe zona ambiguă din mijloc care domină practica.
- **Fără calculul costului traseului din aval**: fiecare pozitiv declanșează o investigație; un model este o intervenție asupra economiei *întregului traseu*.

## Surse

- Diagnostic accuracy measures reference. <https://www.medcalc.org/en/manual/roc-curves.php>
- Economic evaluation of AI retinopathy screening, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01032-9>
- Laupacis et al., NEJM 1988 (NNT foundations). <https://pubmed.ncbi.nlm.nih.gov/3374545/>
