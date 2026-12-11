# Economia unitară cloud (FinOps)

Economia unitară cloud traduce cheltuiala brută cloud în **cost pe unitatea de output** — per client, per tranzacție, per caz rezolvat, per token. Este capabilitatea FinOps care transformă „factura noastră AWS este 400 mii £/lună” în „deservirea unui pacient costă 0,83 £”.

## De ce contează

Cifrele de cheltuială totală nu pot răspunde la întrebările care contează: produsul devine mai eficient sau mai puțin? Creșterea îmbunătățește sau distruge marja? Cât ar trebui să taxăm? Costurile unitare răspund la toate trei. Pentru sănătatea digitală în mod specific, „costul per caz rezolvat” *este* un cost unitar al serviciului de sănătate — direct comparabil cu cifrele [National Cost Collection](../tariful-național-și-costurile-unitare/) pe care un comisionar le folosește pentru orice alt serviciu, ceea ce îl face limbajul firesc pentru a evalua traseele digitale față de cele tradiționale.

## Matematica

```
Unit cost = total allocated cost (incl. shared/platform costs) / units delivered

Two families:
  resource-efficiency units: cost/GB stored, cost/vCPU-hour, cost/token,
                             cost/build-minute
  business units:            cost/customer, cost/transaction, cost/consultation,
                             cost/case-resolved

Marginal vs average discipline applies (marginal-vs-average-cost.md):
committed/reserved spend makes marginal unit cost ≈ 0 until the next
commitment step — price expansion decisions at marginal, efficiency
trends at average.
```

## Exemplu lucrat

Un serviciu digital de triaj: cheltuială cloud 62.000 £/lună (calcul 30 mii £, date 18 mii £, alocare din platforma partajată 14 mii £), gestionând 380.000 de episoade de triaj/lună:

```
Average cost per episode = 62,000 / 380,000 ≈ £0.163

Commissioner comparison: telephone triage ≈ £8–12/call, GP consultation ≈ £42
→ digital episode runs at ~2% of the cheapest human alternative — the
channel-shift economics of gds-service-metrics.md, from the cost side.

Trend check: last year £0.21/episode at 240k episodes → improving scale
economics (fixed platform costs amortizing), worth a headline in the QBR.
```

## Legătura cu ingineria software

Economia unitară este locul unde alegerile de inginerie devin inteligibile pentru finanțe: o arhitectură care înjumătățește costul per episod este un avantaj de preț; una care scalează supraliniar este o bombă cu ceas vizibilă doar în această metrică. Practici care se transferă din calculul costurilor în sănătate: **publicați regulile de alocare** (costurile partajate au denaturat cifrele pe unitate până când PLICS a standardizat calculul costurilor la nivel de pacient — alocarea costurilor platformei voastre cere aceeași rigoare); **alegeți unitățile în care gândește cumpărătorul** (comisionarii cumpără episoade, nu vCPU-uri); și introduceți costurile unitare în fiecare model de [ICER](../raportul-incremental-cost-eficacitate/) și [impact bugetar](../analiza-impactului-bugetar/) ca numitor de cost autoritativ. Pentru funcțiile AI, unitatea este tokenul — vedeți [economia unitară a inferenței](../economia-unitară-a-inferenței/).

## Capcane

- **Ignorarea costurilor partajate**: costurile unitare fără alocări de platformă/securitate/gardă subestimează cu 30–50% și se prăbușesc la audit.
- **Numitori de vanitate**: „cost per apel API” flatează; „cost per episod de pacient finalizat” informează.
- **Preț la cost mediu pentru decizii marginale**: taxarea echipelor la costul unitar mediu pentru o utilizare marginal gratuită generează teatru de evitare a risipei (vedeți [tariful național](../tariful-național-și-costurile-unitare/) pentru versiunea NHS a acestei erori de stimulent).

## Surse

- FinOps Foundation, unit economics. <https://www.finops.org/framework/capabilities/unit-economics/>
- FinOps Foundation, introduction to cloud unit economics. <https://www.finops.org/wg/introduction-cloud-unit-economics/>
