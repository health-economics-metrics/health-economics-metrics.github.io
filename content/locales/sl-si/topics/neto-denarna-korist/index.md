# Neto denarna korist (NMB)

NMB pretvori rezultat stroškovne učinkovitosti v eno samo denarno vrednost: zdravstvena pridobitev, ovrednotena po pragu pripravljenosti za plačilo, minus strošek. Njen dvojček, neto zdravstvena korist (NHB), isto pravilo izrazi v zdravstvenih enotah.

## Zakaj je to pomembno

Razmerja ([ICER](../inkrementalno-razmerje-stroškovne-učinkovitosti/)) so nerodna: blizu ničelnega učinka eksplodirajo, po vzorcih negotovosti jih ni mogoče povprečiti in treh ali več možnosti ne morejo čisto razvrstiti. NMB vse to popravi — je linearna, zato lahko razvrščate možnosti, povprečite vzorce Monte Carlo in razčlenjujete prispevke. Je tudi oblika zdravstvenoekonomske matematike, ki jo vsak inženir že pozna: *vrednost minus strošek*.

## Matematika

```
NMB = (ΔE × λ) − ΔC
NHB = ΔE − (ΔC / λ)

ΔE = incremental effect (e.g., QALYs)
ΔC = incremental cost
λ  = willingness-to-pay threshold (see willingness-to-pay-thresholds.md)

Decision rule: adopt if NMB > 0 (equivalently NHB > 0).
Among alternatives: choose the highest NMB.
```

NMB > 0 ⇔ ICER &lt; λ (kadar je ΔE > 0), zato se pravili ujemata — NMB se le bolje obnaša.

## Praktični primer

Tri možnosti za diabetološko službo na 1.000 bolnikov, λ = 20.000 £/QALY:

```
Option           ΔC          ΔE (QALYs)   NMB = 20,000×ΔE − ΔC
App + coaching   £400,000    30           600,000 − 400,000 = £200,000
App only         £150,000    12           240,000 − 150,000 = £90,000
Extra clinics    £700,000    32           640,000 − 700,000 = −£60,000
```

Dodatne ambulante prinesejo največ QALY, a pri tem pragu uničujejo vrednost (NMB &lt; 0). Zmaga aplikacija + svetovanje. Opazite, da NMB omogoča, da *vse tri razvrstite naenkrat* — parni ICER bi potrebovali postopek z mejo iz [dominiranosti in meje učinkovitosti](../dominiranost-in-meja-učinkovitosti/) in bi prišli do istega odgovora.

Zmagovalec po NHB: 30 − 400.000/20.000 = 30 − 20 = **10 QALY neto** — zdravje, pridobljeno prek tega, kar bi isti denar ustvaril drugje.

## Povezava s programskim inženirstvom

`(hours saved × loaded hourly rate) − tool cost` — vsakdanja poslovna utemeljitev orodja — je dobesedno izračun NMB z λ = obremenjeni strošek inženirja. Zdravstvena ekonomika doda dve nadgradnji:

- **λ naj bo spremenljivka, ne konstanta.** Narišite NMB v odvisnosti od λ („vrednost inženirske ure“) in pokažite, kje se odločitev obrne; različni deležniki lahko nato uporabijo svoje vrednotenje, ne da bi znova računali vašo matematiko.
- **Razmišljanje NHB**: „ta platforma prihrani 5.000 inženirskih ur, a porabi proračun, s katerim bi kupili 3.000 ur zmogljivosti pogodbenikov — neto 2.000 ur“ vsili primerjavo oportunitetnih stroškov v enotah zmogljivosti. Glejte [oportunitetne stroške](../oportunitetni-stroški/).

## Pasti

- **Skrivanje praga**: NMB brez navedene λ nima pomena; poročajte NMB pri 20 in 30 tisoč £ ali narišite krivuljo.
- **Uporaba NMB za pranje drobnih učinkov**: ogromna populacija krat zanemarljiv učinek na osebo da lahko veliko NMB — zraven poročajte učinke na osebo.
- **Pozaba, da NMB podeduje vso negotovost** v ΔC in ΔE — združite z [verjetnostno analizo občutljivosti](../verjetnostna-analiza-občutljivosti/).

## Viri

- York Health Economics Consortium glossary: net monetary benefit. <https://yhec.co.uk/glossary/net-monetary-benefit/>
- Stinnett AA, Mullahy J. "Net health benefits: a new framework for the analysis of uncertainty in cost-effectiveness analysis." <https://pmc.ncbi.nlm.nih.gov/articles/PMC2528971/>
