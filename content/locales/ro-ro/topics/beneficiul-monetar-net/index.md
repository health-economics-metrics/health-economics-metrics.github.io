# Beneficiul monetar net (NMB)

NMB convertește un rezultat de cost-eficacitate într-o singură valoare în bani: câștigul de sănătate evaluat la pragul disponibilității de a plăti, minus costul. Geamănul său, beneficiul de sănătate net (NHB), exprimă aceeași regulă în unități de sănătate.

## De ce contează

Raporturile ([ICER](../raportul-incremental-cost-eficacitate/)) sunt incomode: explodează aproape de efect zero, nu pot fi mediate peste extragerile de incertitudine și nu pot ierarhiza curat trei sau mai multe opțiuni. NMB rezolvă toate acestea — este liniar, așa că puteți ierarhiza opțiuni, media extrageri Monte Carlo și descompune contribuții. Este și forma matematicii de economie a sănătății pe care orice inginer o cunoaște deja: *valoare minus cost*.

## Matematica

```
NMB = (ΔE × λ) − ΔC
NHB = ΔE − (ΔC / λ)

ΔE = incremental effect (e.g., QALYs)
ΔC = incremental cost
λ  = willingness-to-pay threshold (see willingness-to-pay-thresholds.md)

Decision rule: adopt if NMB > 0 (equivalently NHB > 0).
Among alternatives: choose the highest NMB.
```

NMB > 0 ⇔ ICER &lt; λ (când ΔE > 0), deci cele două reguli sunt de acord — NMB doar se comportă mai bine.

## Exemplu lucrat

Trei opțiuni pentru un serviciu de diabet, la 1.000 de pacienți, λ = 20.000 £/QALY:

```
Option           ΔC          ΔE (QALYs)   NMB = 20,000×ΔE − ΔC
App + coaching   £400,000    30           600,000 − 400,000 = £200,000
App only         £150,000    12           240,000 − 150,000 = £90,000
Extra clinics    £700,000    32           640,000 − 700,000 = −£60,000
```

Clinicile suplimentare câștigă cei mai mulți QALY, dar distrug valoare la acest prag (NMB &lt; 0). Aplicația + coaching câștigă. Observați că NMB vă permite să *ierarhizați toate trei deodată* — ICER-urile pe perechi ar avea nevoie de procedura frontierei din [dominanța și frontiera de eficiență](../dominanța-și-frontiera-de-eficiență/) și ar ajunge la același răspuns.

Perspectiva NHB a câștigătorului: 30 − 400.000/20.000 = 30 − 20 = **10 QALY net** — sănătatea câștigată peste ceea ce aceiași bani ar fi produs în altă parte.

## Legătura cu ingineria software

`(hours saved × loaded hourly rate) − tool cost` — studiul de caz cotidian pentru instrumente — este literal un calcul NMB cu λ = costul încărcat al inginerului. Două îmbunătățiri pe care le aduce economia sănătății:

- **Faceți λ o variabilă, nu o constantă.** Reprezentați NMB în funcție de λ („valoarea unei ore de inginer”) și arătați unde se inversează decizia; părțile interesate pot apoi aplica propria evaluare fără a reface matematica.
- **Gândire NHB**: „această platformă economisește 5.000 de ore de inginer, dar consumă buget care ar fi cumpărat 3.000 de ore de capacitate de contractori — net 2.000 de ore” forțează comparația costului de oportunitate în unități de capacitate. Vedeți [costul de oportunitate](../costul-de-oportunitate/).

## Capcane

- **Ascunderea pragului**: un NMB nu are sens fără a declara λ; raportați NMB la 20 mii £ și 30 mii £ sau trasați curba.
- **Folosirea NMB pentru a spăla efecte minuscule**: o populație uriașă înmulțită cu un efect neglijabil per persoană poate produce un NMB mare — raportați alături efectele per persoană.
- **Uitarea că NMB moștenește fiecare incertitudine** din ΔC și ΔE — asociați cu [analiza de sensibilitate probabilistică](../analiza-de-sensibilitate-probabilistică/).

## Surse

- York Health Economics Consortium glossary: net monetary benefit. <https://yhec.co.uk/glossary/net-monetary-benefit/>
- Stinnett AA, Mullahy J. "Net health benefits: a new framework for the analysis of uncertainty in cost-effectiveness analysis." <https://pmc.ncbi.nlm.nih.gov/articles/PMC2528971/>
