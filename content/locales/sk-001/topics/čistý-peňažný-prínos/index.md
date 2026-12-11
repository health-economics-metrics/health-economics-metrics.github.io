# Čistý peňažný prínos (NMB)

NMB prevádza výsledok nákladovej efektívnosti na jedinú peňažnú hodnotu: zdravotný zisk ocenený prahom ochoty platiť mínus náklady. Jeho dvojča, čistý zdravotný prínos (NHB), vyjadruje to isté pravidlo v zdravotných jednotkách.

## Prečo na tom záleží

Pomery ([ICER](../prírastkový-pomer-nákladov-a-účinnosti/)) sú nepohodlné: pri takmer nulovom účinku explodujú, nedajú sa priemerovať cez ťahy neistoty a nedokážu čisto zoradiť tri a viac možností. NMB to všetko napraví — je lineárny, takže môžete zoraďovať možnosti, priemerovať ťahy Monte Carlo a rozkladať príspevky. Je to aj tvar zdravotnícko-ekonomickej matematiky, ktorý každý inžinier už pozná: *hodnota mínus náklady*.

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

NMB > 0 ⇔ ICER &lt; λ (keď ΔE > 0), takže obe pravidlá sa zhodujú — NMB sa len správa lepšie.

## Riešený príklad

Tri možnosti pre diabetologickú službu na 1 000 pacientov, λ = 20 000 £/QALY:

```
Option           ΔC          ΔE (QALYs)   NMB = 20,000×ΔE − ΔC
App + coaching   £400,000    30           600,000 − 400,000 = £200,000
App only         £150,000    12           240,000 − 150,000 = £90,000
Extra clinics    £700,000    32           640,000 − 700,000 = −£60,000
```

Ďalšie ambulancie získajú najviac QALY, ale pri tomto prahu ničia hodnotu (NMB &lt; 0). Vyhráva aplikácia + koučing. Všimnite si, že NMB umožňuje *zoradiť všetky tri naraz* — párové ICER by potrebovali postup s hranicou z [dominancie a hranice efektívnosti](../dominancia-a-hranica-efektívnosti/) a došli by k rovnakej odpovedi.

Pohľad NHB na víťaza: 30 − 400 000/20 000 = 30 − 20 = **10 QALY čistého** — zdravie získané nad rámec toho, čo by tie isté peniaze vytvorili inde.

## Súvislosť so softvérovým inžinierstvom

`(hours saved × loaded hourly rate) − tool cost` — každodenný obchodný prípad nástroja — je doslova výpočet NMB s λ = zaťažené náklady inžiniera. Zdravotnícka ekonómia pridáva dve vylepšenia:

- **Urobte z λ premennú, nie konštantu.** Nakreslite NMB v závislosti od λ („hodnota hodiny inžiniera“) a ukážte, kde sa rozhodnutie obráti; rôzni zainteresovaní potom môžu použiť vlastné ocenenie bez prepočítavania vašej matematiky.
- **Myslenie NHB**: „táto platforma ušetrí 5 000 hodín inžinierov, ale spotrebuje rozpočet, za ktorý by sme kúpili 3 000 hodín kapacity dodávateľov — čistých 2 000 hodín“ vynúti porovnanie nákladov príležitosti v jednotkách kapacity. Pozri [náklady príležitosti](../náklady-príležitosti/).

## Úskalia

- **Skrývanie prahu**: NMB nemá zmysel bez uvedenia λ; vykazujte NMB pri 20 tis. £ a 30 tis. £, alebo nakreslite krivku.
- **Používanie NMB na pranie drobných účinkov**: obrovská populácia vynásobená zanedbateľným účinkom na osobu môže dať veľký NMB — uveďte vedľa neho aj účinky na osobu.
- **Zabudnutie, že NMB preberá každú neistotu** v ΔC a ΔE — spájajte s [pravdepodobnostnou analýzou citlivosti](../pravdepodobnostná-analýza-citlivosti/).

## Zdroje

- York Health Economics Consortium glossary: net monetary benefit. <https://yhec.co.uk/glossary/net-monetary-benefit/>
- Stinnett AA, Mullahy J. "Net health benefits: a new framework for the analysis of uncertainty in cost-effectiveness analysis." <https://pmc.ncbi.nlm.nih.gov/articles/PMC2528971/>
