# Analiza vpliva na proračun (BIA)

BIA oceni, kaj uvedba intervencije naredi s **proračunom** določenega plačnika v naslednjih 1–5 letih. Odgovarja na *cenovno dostopnost*; stroškovna učinkovitost odgovarja na *vrednost*. Tehnologija je lahko odlične vrednosti in še vedno nedostopna — ali dostopna in slabe vrednosti. Resne presoje zahtevajo oboje.

## Zakaj je to pomembno

Vprašanje finančnega direktorja ni nikoli „kakšen je ICER?“ — temveč „kaj to naredi s proračunom naslednjega leta?“. Smernice dobre prakse ISPOR (standard stroke) določajo: lastno perspektivo plačnika, horizont 1–5 let, *nediskontirane* letne denarne tokove, realistične krivulje sprejemanja in negotovost po scenarijih (ne verjetnostno). NICE ob stroškovni učinkovitosti zahteva tudi podatke o vplivu na proračun; izdelek z nacionalnim vplivom na proračun nad ~20 milijonov £/leto v Angliji sproži komercialna pogajanja ne glede na ICER.

## Matematika

```
BI_year_t = Cost_scenario_with_new(t) − Cost_scenario_current(t)

Cost_scenario(t) = Σ over patient groups:
   eligible population(t) × uptake(t) × net cost per patient(t)

net cost per patient = intervention cost − displaced care cost + induced care cost
```

Ključne modelske izbire: rast upravičene populacije, krivulja sprejemanja (uvedba ni nikoli takojšnja), kaj nova možnost izrine in kakšno povpraševanje *spodbudi* (lažji dostop → več uporabnikov).

## Praktični primer

Plačnik, ki pokriva 2 milijona ljudi, razmišlja o digitalni terapiji za 300 £/bolnika/leto; upravičenih je 1,5 % zavarovancev (30.000); sprejemanje 20 % → 40 % → 60 % v 3 letih; vsak uporabnik nadomesti 120 £/leto druge oskrbe.

```
Net cost per user = 300 − 120 = £180

Year 1: 30,000 × 0.20 × 180 = £1.08M
Year 2: 30,000 × 0.40 × 180 = £2.16M
Year 3: 30,000 × 0.60 × 180 = £3.24M
```

Tudi če ima izdelek sijajen ICER 8.000 £/QALY, mora plačnik do 3. leta najti 3,24 milijona £ *novega denarja* — nadomeščenih 120 £ je razpršenih po drugih proračunskih postavkah in se ne sprosti kot gotovina (glejte [prihranke, ki sproščajo in ki ne sproščajo denarja](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/)). Zato sta vrednost na enoto in cenovna dostopnost ločeni oviri.

## Povezava s programskim inženirstvom

BIA je natanko dopolnilo trditve o donosnosti na sedež, namenjeno finančnemu direktorju: „na razvijalca je stroškovno učinkovito, a ali si letos lahko privoščimo uvedbo v vsej organizaciji?“ Modelirajte licenčne razrede, krivuljo S sprejemanja, nadomeščeno porabo za orodja, ki se kot gotovina sprosti šele, ko stare pogodbe dejansko potečejo, in spodbujeno rabo (cenejši CI → več CI). Prav triletna tabela vpliva na proračun ob donosnosti naredi predlog podjetniškega orodja verodostojen za finance. Razdelitev objavljenega skupnega vpliva na proračun med lokacije, kohorte ali finančna leta — tako, da se deli natanko ujemajo z objavljenim zneskom — je ravno [razdeljevanje stroškov na cent natančno](../razporeditev-stroškov-na-cent-natančno/); seštevanje številnih postavk, ki ta znesek sploh sestavljajo, je [valutno varno seštevanje stroškov](../valutno-varno-seštevanje-stroškov/).

## Pasti

- **Fantazija takojšnjega sprejema**: vpliv v 1. letu, izračunan pri ustaljenem sprejemu.
- **Štetje nadomeščenega stroška kot gotovine**, čeprav gre za razpršeno zmogljivost.
- **Prezrtje spodbujenega povpraševanja** — boljši dostop poveča rabo v upravičeni populaciji.
- **Mešanje horizontov in diskontiranja BIA in CEA**: BIA ima po zasnovi kratek horizont, je nediskontirana in vezana na plačnika.

## Viri

- Sullivan SD, et al. ISPOR BIA Good Practice II Task Force. Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
- ISPOR good practices: budget impact analysis. <https://www.ispor.org/heor-resources/good-practices/article/principles-of-good-practice-for-budget-impact-analysis-ii>
