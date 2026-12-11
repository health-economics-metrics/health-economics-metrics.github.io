# Verjetnostna analiza občutljivosti (PSA)

PSA vsakemu negotovemu parametru priredi verjetnostno porazdelitev, vse hkrati tisočkrat vzorči (Monte Carlo) in poroča *verjetnost*, da je neka možnost najboljša izbira — namesto ene same točkovne ocene.

## Zakaj je to pomembno

Referenčni primer NICE *zahteva* PSA. Deterministična analiza odgovarja na „kaj, če je en vhod napačen?“; PSA odgovarja na „glede na vse, česar hkrati ne vemo, kako verjetno je, da se prav odločamo?“. Njen značilni izhod, **krivulja sprejemljivosti stroškovne učinkovitosti (CEAC)**, prikaže verjetnost, da je možnost stroškovno učinkovita, glede na prag pripravljenosti za plačilo — in „ICER je 24.000 £/QALY“ spremeni v „pri 30.000 £/QALY je to z 78-odstotno verjetnostjo prava izbira“.

## Matematika

```
For each of N draws (N ≈ 10,000):
  sample every parameter θ from its distribution
    (costs ~ Gamma, probabilities ~ Beta, utilities ~ Beta, effects ~ Normal/logNormal)
  compute NMB_j(θ) = λ × Effect_j(θ) − Cost_j(θ) for each option j

CEAC_j(λ) = fraction of draws in which option j has the highest NMB at threshold λ
```

Za NMB glejte [neto denarno korist](../neto-denarna-korist/), za λ pa [pragove pripravljenosti za plačilo](../pragovi-pripravljenosti-za-plačilo/).

## Praktični primer

Poslovna utemeljitev migracije platforme. Trije negotovi vhodi:

```
Migration cost      ~ Gamma,  mean £800k, sd £200k
Annual benefit      ~ Normal, mean £350k, sd £150k
Benefit duration    ~ Uniform, 3–6 years
```

Za vsakega od 10.000 vzorcev izračunajte neto korist = trajanje × letno − strošek (diskontiranje je zaradi jasnosti izpuščeno). Ilustrativni rezultati:

```
Mean net benefit:      £775k
Probability net > 0:   0.86
5th–95th percentile:  −£180k … +£1.9M
```

Točkovna ocena je rekla „očitno da“. PSA pravi „86 % da, s pravim repom, kjer izgubimo 180 tisoč £ in več“ — kar lastnik portfelja dejansko potrebuje, in to ovrednoti argument za predhodni raziskovalni sprint (glejte [EVPI](../pričakovana-vrednost-popolne-informacije/)).

## Povezava s programskim inženirstvom

Inženirji Monte Carlu pri napovedovanju dobav že zaupajo (vzorčenje prepustnosti premaga točkovne ocene). Isto mehaniko razširite na denar: porazdelitve za sprejetost, prihranjeni čas in plačo, nato poročajte „verjetnost, da ima ta naložba v platformo pozitiven neto učinek“, namesto lažno natančnega ROI. Krivulja v slogu CEAC — verjetnost, da je možnost najboljša, v odvisnosti od tega, kako organizacija vrednoti inženirsko uro — je za odbor za financiranje res boljši izdelek od katere koli posamične številke.

## Pasti

- **Porazdelitve iz nič**: PSA z izmišljenimi standardnimi odkloni je deterministična analiza v laboratorijski halji. Razpršitve utemeljite s podatki ali s strukturiranim zbiranjem strokovnih ocen.
- **Prezrtje korelacije** med parametri (visoka sprejetost običajno korelira z velikim prihrankom časa); neodvisno vzorčenje podceni tveganje v repu.
- **Poročanje le povprečja** simulacije — bistvo sta porazdelitev in verjetnost odločitve.

## Viri

- Fenwick E, Claxton K, Sculpher M. "Representing uncertainty: the role of cost-effectiveness acceptability curves." Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11316594/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
