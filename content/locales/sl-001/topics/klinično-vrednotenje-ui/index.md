# Klinično vrednotenje UI

Osrednje statistike za vrednotenje klinične UI ali diagnostičnega modela: občutljivost, specifičnost, AUROC, napovedne vrednosti in število potrebnih za presejanje. Osrednji ekonomski nauk: **odličen AUROC še ne pomeni stroškovno učinkovite uvedbe** — vrednost je odvisna od delovne točke, prevalence in tega, kaj se zgodi za vsakim pozitivnim izidom.

## Zakaj je to pomembno

Regulatorji (FDA, MHRA) klinično UI odobrijo pri **zaklenjeni delovni točki** — določenem paru občutljivosti in specifičnosti (npr. prvi sistem FDA za avtonomno zaznavanje diabetične retinopatije: v odločilni študiji občutljivost 87,2 %, specifičnost 90,7 %). Zdravstveni ekonomisti nato vprašajo to, na kar metrike točnosti ne morejo odgovoriti: koliko pri prevalenci vaše ciljne populacije *stane* vsako odkritje in ali se splača po njem ukrepati? Ekonomsko vrednotenje UI za presejanje retinopatije (npj Digital Medicine 2024) je pokazalo, da višja točnost sama po sebi ni zagotovila stroškovne učinkovitosti, ko so šteli stroške napotitev.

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

## Praktični primer

Isti model, dve okolji — občutljivost 90 %, specifičnost 93 %:

```
Specialist clinic (prevalence 20%):
  PPV = (0.9×0.2)/(0.9×0.2 + 0.07×0.8) = 0.18/0.236 ≈ 76%  → 3 in 4 alerts real

Primary care (prevalence 1%):
  PPV = (0.9×0.01)/(0.9×0.01 + 0.07×0.99) = 0.009/0.0783 ≈ 11.5%
  → 8 in 9 alerts false; workup at £350 each:
  cost per true case = (0.009 + 0.0693) × 350 / 0.009 ≈ £3,045 per case found
```

Enak model, korenito drugačna ekonomika — zato je vrednotenje za posamezno lokacijo regulativna tema in zato je „naš model ima AUROC 0,95“ začetek ekonomske utemeljitve, ne njen konec. Za polno matematiko programa glejte [ekonomiko presejanja](../ekonomika-presejanja/).

## Povezava s programskim inženirstvom

Za inženirje, ki klinično UI gradijo ali kupujejo: **dobavite matriko zamenjav pri prevalenci uvedbe**, ne le krivulje ROC; **prag naj bo ekonomska odločitev** — kompromis med občutljivostjo in specifičnostjo naj zmanjša pričakovani strošek (zgrešeni primeri × strošek zgrešitve proti lažnim alarmom × strošek obravnave), ne maksimira statistike merila; in prepoznajte isto matematiko v lastnih orodjih — sistemi opozoril, zaznavalniki anomalij in varnostni pregledovalniki so diagnostični testi nad tokovi dogodkov z nizko prevalenco, utrujenost od opozoril pa je [NNH](../število-potrebnih-za-zdravljenje/). Posodobitve modela, ki premaknejo delovno točko, znova odprejo ekonomiko (in regulativno odobritev — glejte [regulativno vrednotenje UI](../regulativno-vrednotenje-ui/)).

## Pasti

- **Nakupovanje po AUROC**: primerjava modelov po AUROC, ko bodo delovali pri enem pragu — primerjajte na delovni točki.
- **PPV pri prevalenci iz študije, navedena za uvedbo v resničnem svetu** — klasika; vedno preračunajte pri lokalni prevalenci.
- **Pristranskost spektra**: modeli, preverjeni na očitnih primerih proti zdravim kontrolam, se v dvoumni sredini, ki prevladuje v praksi, odrežejo preslabo glede na obljube.
- **Brez obračuna stroškov nadaljnje poti**: vsak pozitiven izid sproži obravnavo; model je intervencija v ekonomiko *celotne poti*.

## Viri

- Diagnostic accuracy measures reference. <https://www.medcalc.org/en/manual/roc-curves.php>
- Economic evaluation of AI retinopathy screening, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01032-9>
- Laupacis et al., NEJM 1988 (NNT foundations). <https://pubmed.ncbi.nlm.nih.gov/3374545/>
