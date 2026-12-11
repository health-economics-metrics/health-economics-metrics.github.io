# Preprečeni poznejši stroški

Preprečeni poznejši stroški (stroškovni odbitki) so prihodnji stroški zdravljenja, preprečeni z zgodnejšim ali boljšim ukrepanjem, pobotani z lastnim stroškom intervencije. Odbitki so mehanizem, po katerem lahko intervencija postane *dominantna* — cenejša **in** boljša —, in so hkrati najpogosteje dvojno šteta in precenjena postavka v zdravstveni ekonomiki.

## Zakaj je to pomembno

Skoraj vsaka vrednostna ponudba digitalnega zdravja vsebuje trditev o odbitku: „naša aplikacija prepreči sprejeme“, „naša opozorila preprečijo poslabšanje“, „naša platforma prepreči podvojene preiskave“. Kadar so odbitki resnični, preobrazijo ekonomiko (glejte praktični primer pri [ICER](../inkrementalno-razmerje-stroškovne-učinkovitosti/), kjer odbitek 600 tisoč £ odloči). Plačniki to vedo — zato trditve o odbitkih v vsaki presoji pritegnejo najostrejši pregled. Spodnja pravila verodostojnosti ločujejo model, ki ga je mogoče financirati, od trženja.

## Matematika

```
Net cost = intervention cost − Σ offsets

A valid offset must be:
  Attributable — causally linked to the intervention (comparator evidence)
  Marginal     — the money actually stops being spent, at marginal not
                 average cost (see marginal-vs-average-cost.md)
  Probability- — weighted by P(the downstream event would have occurred)
  weighted
  Discounted   — future avoided costs at present value
  Unique       — counted once, in one benefit line
```

## Praktični primer

Trditev o odbitku, narejena prav: aplikacija za spremljanje ran za 5.000 pooperativnih bolnikov trdi, da preprečuje ponovne sprejeme zaradi okužb.

```
Baseline readmission for infection: 4.0% ; with app (RCT): 3.1%
Attributable events avoided = 5,000 × 0.009 = 45/year
Cost per readmission spell (marginal, this trust): £3,200
Offset = 45 × 3,200 = £144,000/year
App cost = 5,000 × £20 = £100,000/year
Net cost = −£44,000 → genuinely cost-saving, with:
  attribution from an RCT ✓  marginal costing ✓  probability from trial data ✓
```

Ista trditev, zgrajena na „ponovni sprejemi stanejo povprečno 5.800 £, preprečili jih bomo veliko“, pade na vseh štirih preizkusih in si zasluži zavrnitev, ki jo dobi.

## Povezava s programskim inženirstvom

„Ta migracija prepreči prihodnji prepis“ je trditev o odbitku in pravila zdravstvene ekonomike jo naredijo pošteno:

- **Protidejstveni strošek**: koliko bi prepis dejansko stal in s čim je to dokazano?
- **Verjetnost**: kako verjetna je ta prihodnost? (Ne 100 % — izdelke ukinejo, prioritete se spremenijo.)
- **Diskontiranje**: prepis, preprečen v 4. letu, je pri diskontu 3,5–10 % vreden precej manj od nominalne vrednosti.
- **Enkratnost**: istega preprečenega prepisa ne uveljavljajte še v vrstici tehničnega dolga in v vrstici ohranjanja kadra.

`Offset value = P(future event) × counterfactual cost × discount factor` — napišite to vrstico v predlog in opazujte, kako o oceni lahko razpravljate, kar je tudi namen.

## Pasti

- **Dvojno štetje** — isti preprečeni sprejem, uveljavljan kot odbitek, bolniški dnevi in QALY s pripetim stroškom.
- **Odbitki po povprečnih stroških** pri dogodkih, katerih fiksni stroški tečejo tako ali tako.
- **Tiha 100-odstotna verjetnost** pri poznejših dogodkih, ki so bili le možni.
- **Odbitki v drugih proračunih**, predstavljeni kot prihranek plačniku, od katerega pričakujete plačilo — glejte [perspektivo analize](../perspektiva-analize/).

## Viri

- York Health Economics Consortium glossary: cost offset. <https://yhec.co.uk/glossary/cost-offset/>
- Cohen JT, Neumann PJ, Weinstein MC. NEJM 2008 (offsets rarely exceed costs). <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
