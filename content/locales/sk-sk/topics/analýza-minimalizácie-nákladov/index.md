# Analýza minimalizácie nákladov (CMA)

CMA porovnáva len náklady a vyberá najlacnejšiu možnosť — legitímna je *len* vtedy, keď sa preukázalo, že výsledky alternatív sú rovnocenné.

## Prečo na tom záleží

CMA je najjednoduchšia a najzneužívanejšia analýza. Tvrdenie o rovnocennosti robí všetku prácu: ak sa výsledky naozaj nelíšia (biosimilar oproti originálu; dvaja dodávatelia tej istej služby spĺňajúci rovnakú špecifikáciu), jedinou otázkou sú náklady a CMA je správna. Prísnosť spočíva v tom, že sa rovnocennosť *najprv dokáže* — zvyčajne štúdiou noninferiority s vopred stanovenou hranicou —, a práve tento krok kupujúci obvykle preskakujú.

## Matematika

```
Given evidence that Effect_A ≈ Effect_B (within a pre-specified margin δ):
Choose min(Cost_A, Cost_B)

Costs measured from the same perspective, over the same horizon,
including switching/transition costs.
```

Ak rovnocennosť nemožno doložiť, CMA je neplatná — použite namiesto nej [CEA](../analýza-nákladovej-efektívnosti/)/[CUA](../analýza-nákladov-a-úžitku/).

## Riešený príklad

Trust vyberá medzi dvoma platformami videokonzultácií. Trojmesačný súbežný pilot ukáže mieru dokončenia 94,1 % oproti 93,8 %, spokojnosť pacientov 4,4 oproti 4,4 — rozdiely vnútri vopred dohodnutej δ 2 percentuálne body. Výsledky: rovnocenné. Náklady za 3 roky:

```
                     Platform A     Platform B
Licences             £360,000       £210,000
Integration          £80,000        £150,000
Training/support     £60,000        £90,000
Total                £500,000       £450,000
```

Platforma B vyhráva o 50 000 £ — *vrátane* vyšších nákladov integrácie. Bez pilotu by tvrdenie o rovnocennosti stálo na brožúrach dodávateľov a rozdiel 1 bodu v miere dokončenia (≈ tisíce nevydarených konzultácií/rok) by 50 000 £ hravo prevýšil.

## Súvislosť so softvérovým inžinierstvom

CMA je formálny tvar obstarávania komodity: dvaja dodávatelia CI s rovnakými SLO, dve objektové úložiská s rovnakou špecifikáciou trvanlivosti. Poučením zo zdravotníckej ekonómie je *poradie krokov*: najprv doložte rovnocennosť (benchmark na vašej záťaži, pilot oproti vašim SLO, s hranicou dohodnutou vopred), potom porovnajte celkové náklady vrátane migrácie. „Sú v podstate rovnaké, B je lacnejší“ bez prvého kroku je spôsob, ako organizácie kupujú nástroj o 10 % lacnejší a o 40 % horší. Dôsledok: keď sa dodávateľ háda o cene, nech uzná rovnocennosť — záväzok platí aj v opačnom smere.

## Úskalia

- **Predpokladaná rovnocennosť** — definičný hriech; absencia dôkazu rozdielu nie je dôkazom rovnocennosti (pilot s malou silou „dokáže“ rovnocennosť zadarmo).
- **Vynechanie nákladov na zmenu** — migrácia, preškolenie a súbežný chod patria na nákladovú stranu.
- **Rovnocennosť na nesprávnych výsledkoch**: rovnocenné v meranej metrike, rozdielne v tej, na ktorej záleží (prístupnosť, chvostová latencia, poplatky za prenos dát von).

## Zdroje

- York Health Economics Consortium glossary: cost-minimization analysis. <https://yhec.co.uk/glossary/cost-minimisation-analysis/>
- Briggs AH, O'Brien BJ. "The death of cost-minimization analysis?" Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11288052/>
